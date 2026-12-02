/**
 * A tile saved for offline use.
 */
export interface GeoMapStoredTile {
  /** `layer/z/x/y`. */
  key: string;
  /** Name of the layer the tile belongs to. */
  layer: string;
  /** Zoom level. */
  z: number;
  /** Column. */
  x: number;
  /** Row. */
  y: number;
  /** URL the tile was downloaded from. */
  url: string;
  /** Tile data. */
  data: Blob;
  /** Size of `data` in bytes. */
  size: number;
  /** When the tile was saved, in milliseconds since the epoch. */
  createdAt: number;
}

/**
 * Summary of the tiles saved for one layer.
 */
export interface GeoMapStoredLayer {
  /** Name of the layer. */
  layer: string;
  /** Number of tiles. */
  count: number;
  /** Total size in bytes. */
  size: number;
  /** Lowest zoom level saved. */
  minZoom: number;
  /** Highest zoom level saved. */
  maxZoom: number;
  /** When the newest tile was saved. */
  updatedAt: number;
}

/** Name of the IndexedDB database. */
const databaseName = "forest-geomap";
/** Name of the tile object store. */
const storeName = "tiles";

/** The open database, shared by every caller. */
let database: Promise<IDBDatabase> | null = null;
/** Called after tiles are saved or deleted. */
const listeners = new Set<() => void>();
/** Pending notification, so a download notifies a few times, not per tile. */
let notifyTimer: ReturnType<typeof setTimeout> | null = null;

/**
 * Opens the tile database, creating it on first use.
 * @returns The database.
 */
function open(): Promise<IDBDatabase> {
  database ??= new Promise((resolve, reject) => {
    /** The open request. */
    const request = indexedDB.open(databaseName, 1);
    /** Creates the tile store on first use. */
    request.onupgradeneeded = () => {
      request.result
        .createObjectStore(storeName, { keyPath: "key" })
        .createIndex("layer", "layer");
    };
    /** Resolves with the result. */
    request.onsuccess = () => resolve(request.result);
    /** Forgets the failed database so the next call retries. */
    request.onerror = () => {
      database = null;
      reject(request.error);
    };
  });
  return database;
}

/**
 * Wraps an IndexedDB request in a promise.
 * @param request - The request.
 * @returns The request's result.
 */
function settle<T>(request: IDBRequest<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    /** Resolves with the result. */
    request.onsuccess = () => resolve(request.result);
    /** Rejects with the error. */
    request.onerror = () => reject(request.error);
  });
}

/**
 * Waits for a transaction to commit.
 * @param transaction - The transaction.
 * @returns Resolves once committed; rejects if it aborts or fails, such as when
 * storage is full.
 */
function committed(transaction: IDBTransaction): Promise<void> {
  return new Promise((resolve, reject) => {
    /** Resolves once committed. */
    transaction.oncomplete = () => resolve();
    /** Rejects with the error. */
    transaction.onerror = () => reject(transaction.error);
    /** Rejects with the abort reason. */
    transaction.onabort = () =>
      reject(transaction.error ?? new DOMException("Aborted", "AbortError"));
  });
}

/**
 * Runs an operation on the tile store.
 * @param mode - Transaction mode.
 * @param operation - Receives the store and returns a request.
 * @returns The request's result, once a `readwrite` transaction has committed.
 */
async function withStore<T>(
  mode: IDBTransactionMode,
  operation: (store: IDBObjectStore) => IDBRequest<T>
): Promise<T> {
  /** The database. */
  const db = await open();
  /** The transaction. */
  const transaction = db.transaction(storeName, mode);
  /** The request's result. */
  const result = settle(operation(transaction.objectStore(storeName)));
  if (mode === "readonly") return result;
  /** Resolves once the write has committed. */
  const done = committed(transaction);
  // Both settle on failure; await both so neither rejection goes unhandled.
  /** The request's result, once committed. */
  const [value] = await Promise.all([result, done]);
  return value;
}

/** Notifies listeners that the store changed, at most every 250 ms. */
function notify() {
  notifyTimer ??= setTimeout(() => {
    notifyTimer = null;
    listeners.forEach((listener) => listener());
  }, 250);
}

/**
 * Returns the key a tile is stored under.
 * @param layer - Layer name.
 * @param z - Zoom level.
 * @param x - Column.
 * @param y - Row.
 * @returns The key.
 */
export function tileKey(layer: string, z: number, x: number, y: number) {
  return `${layer}/${z}/${x}/${y}`;
}

/**
 * Reads a saved tile.
 * @param layer - Layer name.
 * @param z - Zoom level.
 * @param x - Column.
 * @param y - Row.
 * @returns The tile, or `undefined` if it isn't saved.
 */
export function getTile(
  layer: string,
  z: number,
  x: number,
  y: number
): Promise<GeoMapStoredTile | undefined> {
  return withStore("readonly", (store) =>
    store.get(tileKey(layer, z, x, y))
  ).catch(() => undefined);
}

/**
 * Checks whether a tile is saved, without reading its data.
 * @param layer - Layer name.
 * @param z - Zoom level.
 * @param x - Column.
 * @param y - Row.
 * @returns `true` if the tile is saved.
 */
export async function hasTile(
  layer: string,
  z: number,
  x: number,
  y: number
): Promise<boolean> {
  return (
    (await withStore("readonly", (store) =>
      store.count(tileKey(layer, z, x, y))
    )) > 0
  );
}

/** A tile to save, without the fields derived from it. */
export type GeoMapNewTile = Omit<
  GeoMapStoredTile,
  "key" | "size" | "createdAt"
>;

/**
 * Saves a tile, replacing any saved copy.
 * @param tile - The tile, without its key and size.
 * @returns Resolves once the tile is committed.
 */
export function putTile(tile: GeoMapNewTile): Promise<void> {
  return putTiles([tile]);
}

/**
 * Saves tiles in one transaction, replacing any saved copies. Either every
 * tile is saved or, if the transaction aborts (for example, when storage is
 * full), none are.
 * @param tiles - The tiles, without their keys and sizes.
 * @returns Resolves once the tiles are committed.
 */
export async function putTiles(tiles: GeoMapNewTile[]): Promise<void> {
  if (!tiles.length) return;
  /** The database. */
  const db = await open();
  /** The write transaction. */
  const transaction = db.transaction(storeName, "readwrite");
  /** Resolves once every tile is committed. */
  const done = committed(transaction);
  /** The tile store. */
  const store = transaction.objectStore(storeName);
  /** When the tiles were saved. */
  const createdAt = Date.now();
  for (const tile of tiles)
    store.put({
      ...tile,
      key: tileKey(tile.layer, tile.z, tile.x, tile.y),
      size: tile.data.size,
      createdAt,
    } satisfies GeoMapStoredTile);
  await done;
  notify();
}

/**
 * Lists the keys of a layer's saved tiles at one zoom level, without reading
 * their data.
 * @param layer - Layer name.
 * @param z - Zoom level.
 * @returns The saved tiles' keys, as returned by {@link tileKey}.
 */
export async function storedTileKeys(
  layer: string,
  z: number
): Promise<Set<string>> {
  /** Every key at this zoom level starts with this. */
  const prefix = `${layer}/${z}/`;
  /** Keys in the prefix's range. */
  const keys = await withStore("readonly", (store) =>
    store.getAllKeys(IDBKeyRange.bound(prefix, `${prefix}\uffff`))
  );
  // A layer whose name continues past this prefix (e.g. "a/1" for layer "a",
  // zoom 1) has more than two segments left.
  return new Set(
    (keys as string[]).filter((key) =>
      /^\d+\/\d+$/.test(key.slice(prefix.length))
    )
  );
}

/**
 * Counts saved tiles.
 * @param layer - Only count this layer's tiles.
 * @returns The number of tiles.
 */
export function countTiles(layer?: string): Promise<number> {
  return withStore("readonly", (store) =>
    layer === undefined ? store.count() : store.index("layer").count(layer)
  );
}

/**
 * Summarises the saved tiles of every layer.
 * @returns One summary per layer.
 */
export async function listStoredLayers(): Promise<GeoMapStoredLayer[]> {
  /** The database. */
  const db = await open();
  /** Summaries by layer name. */
  const layers = new Map<string, GeoMapStoredLayer>();
  return new Promise((resolve, reject) => {
    /** Cursor over every tile. */
    const request = db
      .transaction(storeName, "readonly")
      .objectStore(storeName)
      .openCursor();
    /** Rejects with the error. */
    request.onerror = () => reject(request.error);
    /** Handles the next cursor position. */
    request.onsuccess = () => {
      /** The current position. */
      const cursor = request.result;
      if (!cursor) {
        resolve([...layers.values()]);
        return;
      }
      /** The current tile. */
      const tile = cursor.value as GeoMapStoredTile;
      /** The tile's layer summary. */
      const summary = layers.get(tile.layer) ?? {
        layer: tile.layer,
        count: 0,
        size: 0,
        minZoom: tile.z,
        maxZoom: tile.z,
        updatedAt: 0,
      };
      summary.count++;
      summary.size += tile.size;
      summary.minZoom = Math.min(summary.minZoom, tile.z);
      summary.maxZoom = Math.max(summary.maxZoom, tile.z);
      summary.updatedAt = Math.max(summary.updatedAt, tile.createdAt);
      layers.set(tile.layer, summary);
      cursor.continue();
    };
  });
}

/**
 * Deletes every saved tile of a layer.
 * @param layer - Layer name.
 */
export async function deleteLayerTiles(layer: string): Promise<void> {
  /** The database. */
  const db = await open();
  await new Promise<void>((resolve, reject) => {
    /** The delete transaction. */
    const transaction = db.transaction(storeName, "readwrite");
    /** Cursor over the layer's keys. */
    const request = transaction
      .objectStore(storeName)
      .index("layer")
      .openKeyCursor(IDBKeyRange.only(layer));
    /** Handles the next cursor position. */
    request.onsuccess = () => {
      /** The current position. */
      const cursor = request.result;
      if (!cursor) return;
      transaction.objectStore(storeName).delete(cursor.primaryKey);
      cursor.continue();
    };
    /** Resolves once every delete has been committed. */
    transaction.oncomplete = () => resolve();
    /** Rejects with the error. */
    transaction.onerror = () => reject(transaction.error);
  });
  notify();
}

/**
 * Deletes every saved tile of every layer.
 */
export async function clearTiles(): Promise<void> {
  await withStore("readwrite", (store) => store.clear());
  notify();
}

/**
 * Listens for tiles being saved or deleted.
 * @param listener - Called after each change.
 * @returns A function that stops listening.
 */
export function subscribeTiles(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/**
 * Returns how much storage the site uses and may use, if the browser reports
 * it.
 * @returns Usage and quota in bytes, or `null`.
 */
export async function estimateStorage(): Promise<{
  usage: number;
  quota: number;
} | null> {
  /** The browser's estimate. */
  const estimate = await navigator.storage?.estimate?.();
  return estimate
    ? { usage: estimate.usage ?? 0, quota: estimate.quota ?? 0 }
    : null;
}
