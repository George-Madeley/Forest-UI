"use client";

import {
  PropsWithChildren,
  RefObject,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import tocContext, { Heading, tocRegistryContext } from "~/contexts/tocContext";

interface TocProviderProps extends PropsWithChildren {
  /** The scrolling element the headings are in; the window when unset. */
  rootRef?: RefObject<HTMLElement | null>;
}

/**
 * Distance below the top of the scrolling area that a heading must pass to
 * make its section the active one. Larger than the headings' scroll margin,
 * so a heading scrolled to becomes active.
 */
const ACTIVATION_OFFSET = 96;

interface RegisteredHeading {
  heading: Required<Heading>;
  element: HTMLElement;
}

/**
 * Picks the section being read: the last heading above the activation line,
 * or the last heading once the page can't scroll further.
 *
 * @param entries - The headings, in document order.
 * @param root - The scrolling element, or null for the window.
 * @returns The active heading's id.
 */
function findActiveId(
  entries: RegisteredHeading[],
  root: HTMLElement | null
): string | undefined {
  if (!entries.length) return undefined;
  const top = root ? root.getBoundingClientRect().top : 0;
  const { scrollTop, scrollHeight, clientHeight } =
    root ?? document.documentElement;
  if (scrollTop > 0 && scrollTop + clientHeight >= scrollHeight - 2) {
    return entries.at(-1)?.heading.id;
  }
  const line = top + ACTIVATION_OFFSET;
  let active = entries[0];
  for (const entry of entries) {
    if (entry.element.getBoundingClientRect().top > line) break;
    active = entry;
  }
  return active.heading.id;
}

export default function TocProvider({ rootRef, children }: TocProviderProps) {
  const registry = useRef(new Map<string, RegisteredHeading>());
  const ordered = useRef<RegisteredHeading[]>([]);
  const [state, setState] = useState<{
    headings: Required<Heading>[];
    ready: boolean;
  }>({ headings: [], ready: false });
  const [activeId, setActiveId] = useState<string>();

  const updateActive = useCallback(() => {
    setActiveId(findActiveId(ordered.current, rootRef?.current ?? null));
  }, [rootRef]);

  // Headings register in effect order, which isn't document order, and many
  // at once on load, so they are sorted in one pass after the batch.
  const syncQueued = useRef(false);
  const sync = useCallback(() => {
    if (syncQueued.current) return;
    syncQueued.current = true;
    queueMicrotask(() => {
      syncQueued.current = false;
      ordered.current = [...registry.current.values()]
        .filter(({ element }) => element.isConnected)
        .sort((a, b) =>
          a.element.compareDocumentPosition(b.element) &
          Node.DOCUMENT_POSITION_FOLLOWING
            ? -1
            : 1
        );
      setState({
        headings: ordered.current.map(({ heading }) => heading),
        ready: true,
      });
      updateActive();
    });
  }, [updateActive]);

  const registerHeading = useCallback(
    (heading: Required<Heading>, element: HTMLElement) => {
      registry.current.set(heading.id, { heading, element });
      sync();
      return () => {
        if (registry.current.get(heading.id)?.element !== element) return;
        registry.current.delete(heading.id);
        sync();
      };
    },
    [sync]
  );

  useEffect(() => {
    sync();
    const target = rootRef?.current ?? window;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(updateActive);
    };
    target.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      target.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [rootRef, sync, updateActive]);

  const scrollToHeading = useCallback((id: string) => {
    const element = registry.current.get(id)?.element;
    if (!element) return;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    element.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start",
    });
    history.replaceState(history.state, "", `#${id}`);
  }, []);

  const value = useMemo(
    () => ({ ...state, activeId, scrollToHeading }),
    [state, activeId, scrollToHeading]
  );

  return (
    <tocRegistryContext.Provider value={registerHeading}>
      <tocContext.Provider value={value}>{children}</tocContext.Provider>
    </tocRegistryContext.Provider>
  );
}
