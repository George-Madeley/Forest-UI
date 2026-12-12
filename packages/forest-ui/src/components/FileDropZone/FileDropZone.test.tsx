import { createTheme } from "@mui/material/styles";
import TextField from "@mui/material/TextField";
import { createRef } from "react";
import { describe, expect, it, vi } from "vitest";

import { expectNoA11yViolations } from "../../../tests/utils/axe";
import {
  fireEvent,
  renderWithProviders,
  screen,
  userEvent,
  waitFor,
} from "../../../tests/utils/render";
import FileDropZone, { acceptsFile } from "./FileDropZone";
import fileDropZoneClasses, { fileDropZoneName } from "./fileDropZoneClasses";

/** A JSON file. */
const config = new File(['{"a":1}'], "config.json", {
  type: "application/json",
});
/** A text file. */
const notes = new File(["hello"], "notes.txt", { type: "text/plain" });
/** A PNG image. */
const photo = new File([new Uint8Array([137, 80, 78, 71])], "photo.png", {
  type: "image/png",
});

/**
 * Builds the `dataTransfer` of a drag carrying files.
 *
 * @param files - The dragged files.
 * @returns The drag's data.
 */
const dragging = (files: File[] = []) => ({
  dataTransfer: { types: ["Files"], files, dropEffect: "none" },
});

/**
 * Gets the drop zone's root.
 *
 * @returns The root.
 */
const zone = () =>
  document.querySelector<HTMLElement>(`.${fileDropZoneClasses.root}`)!;

/**
 * Drops files onto the drop zone, as a drag entering then dropping.
 *
 * @param files - The dropped files.
 */
const drop = (files: File[]) => {
  fireEvent.dragEnter(zone(), dragging(files));
  fireEvent.dragOver(zone(), dragging(files));
  fireEvent.drop(zone(), dragging(files));
};

describe("acceptsFile", () => {
  it("accepts every file without a list", () => {
    expect(acceptsFile(config)).toBe(true);
    expect(acceptsFile(config, " , ")).toBe(true);
  });

  it("matches extensions, MIME types and wildcards, ignoring case", () => {
    expect(acceptsFile(config, ".JSON")).toBe(true);
    expect(acceptsFile(config, "application/json")).toBe(true);
    expect(acceptsFile(photo, "image/*")).toBe(true);
    expect(acceptsFile(notes, ".json, image/*")).toBe(false);
  });
});

describe("FileDropZone", () => {
  it("renders a tile with a button that picks files", async () => {
    /** Called with the accepted files. */
    const onFiles = vi.fn();
    renderWithProviders(<FileDropZone onFiles={onFiles} />);

    expect(screen.getByText("Drag a file here, or")).toBeInTheDocument();
    expect(zone()).toHaveClass(fileDropZoneClasses.tile);
    await userEvent.upload(
      document.querySelector<HTMLInputElement>("input[type=file]")!,
      config
    );

    expect(onFiles).toHaveBeenCalledWith([config]);
  });

  it("words the tile for several files when multiple", () => {
    renderWithProviders(<FileDropZone multiple />);

    expect(screen.getByText("Drag files here, or")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Choose files" })
    ).toBeInTheDocument();
  });

  it("opens the picker with Enter or Space on the tile's button", async () => {
    renderWithProviders(<FileDropZone />);
    /** The input's `click`, which opens the picker. */
    const click = vi.spyOn(
      document.querySelector<HTMLInputElement>("input[type=file]")!,
      "click"
    );

    await userEvent.tab();
    expect(screen.getByRole("button", { name: "Choose a file" })).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await userEvent.keyboard(" ");

    expect(click).toHaveBeenCalledTimes(2);
  });

  it("outlines the tile while files are dragged over it", () => {
    renderWithProviders(<FileDropZone />);

    fireEvent.dragEnter(zone(), dragging());
    expect(zone()).toHaveClass(fileDropZoneClasses.dragOver);
    fireEvent.dragLeave(zone(), { dataTransfer: { types: ["text/plain"] } });
    expect(zone()).toHaveClass(fileDropZoneClasses.dragOver);
    fireEvent.dragLeave(zone(), dragging());

    expect(zone()).not.toHaveClass(fileDropZoneClasses.dragOver);
  });

  it("stays outlined while the drag moves between its children", () => {
    renderWithProviders(<FileDropZone />);

    fireEvent.dragEnter(zone(), dragging());
    fireEvent.dragEnter(screen.getByText("Drag a file here, or"), dragging());
    fireEvent.dragLeave(zone(), dragging());
    expect(zone()).toHaveClass(fileDropZoneClasses.dragOver);
    fireEvent.dragLeave(screen.getByText("Drag a file here, or"), dragging());

    expect(zone()).not.toHaveClass(fileDropZoneClasses.dragOver);
  });

  it("ignores drags that carry no files", () => {
    /** Called with the accepted files. */
    const onFiles = vi.fn();
    renderWithProviders(<FileDropZone onFiles={onFiles} />);
    /** A drag of text. */
    const text = { dataTransfer: { types: ["text/plain"], files: [config] } };

    fireEvent.dragEnter(zone(), text);
    fireEvent.dragEnter(zone());
    expect(zone()).not.toHaveClass(fileDropZoneClasses.dragOver);
    fireEvent.dragOver(zone(), text);
    fireEvent.drop(zone(), text);

    expect(onFiles).not.toHaveBeenCalled();
  });

  it("allows the drop as a copy", () => {
    renderWithProviders(<FileDropZone />);
    /** The drag's data, which the handler updates. */
    const data = dragging();

    fireEvent.dragOver(zone(), data);

    expect(data.dataTransfer.dropEffect).toBe("copy");
  });

  it("reports the dropped files and clears the outline", () => {
    /** Called with the accepted files. */
    const onFiles = vi.fn();
    renderWithProviders(<FileDropZone multiple onFiles={onFiles} />);

    drop([config, notes]);

    expect(onFiles).toHaveBeenCalledWith([config, notes]);
    expect(zone()).not.toHaveClass(fileDropZoneClasses.dragOver);
  });

  it("rejects files that don't match accept", () => {
    /** Called with the accepted files. */
    const onFiles = vi.fn();
    /** Called with the rejected files. */
    const onReject = vi.fn();
    renderWithProviders(
      <FileDropZone
        accept=".json"
        multiple
        onFiles={onFiles}
        onReject={onReject}
      />
    );

    drop([config, photo]);

    expect(onFiles).toHaveBeenCalledWith([config]);
    expect(onReject).toHaveBeenCalledWith([photo]);
  });

  it("calls only onReject when no file matches", () => {
    /** Called with the accepted files. */
    const onFiles = vi.fn();
    /** Called with the rejected files. */
    const onReject = vi.fn();
    renderWithProviders(
      <FileDropZone accept="image/*" onFiles={onFiles} onReject={onReject} />
    );

    drop([config]);

    expect(onFiles).not.toHaveBeenCalled();
    expect(onReject).toHaveBeenCalledWith([config]);
  });

  it("keeps only the first file without multiple", () => {
    /** Called with the accepted files. */
    const onFiles = vi.fn();
    /** Called with the rejected files. */
    const onReject = vi.fn();
    renderWithProviders(<FileDropZone onFiles={onFiles} onReject={onReject} />);

    drop([config, notes]);

    expect(onFiles).toHaveBeenCalledWith([config]);
    expect(onReject).toHaveBeenCalledWith([notes]);
  });

  it("checks picked files against accept too", async () => {
    /** Called with the rejected files. */
    const onReject = vi.fn();
    renderWithProviders(<FileDropZone accept=".json" onReject={onReject} />);

    await userEvent.upload(
      document.querySelector<HTMLInputElement>("input[type=file]")!,
      notes,
      { applyAccept: false }
    );

    expect(onReject).toHaveBeenCalledWith([notes]);
  });

  it("ignores drops when disabled", () => {
    /** Called with the accepted files. */
    const onFiles = vi.fn();
    renderWithProviders(<FileDropZone disabled onFiles={onFiles} />);
    /** The drag's data, which the handler updates. */
    const data = dragging([config]);

    fireEvent.dragEnter(zone(), data);
    expect(zone()).not.toHaveClass(fileDropZoneClasses.dragOver);
    fireEvent.dragOver(zone(), data);
    fireEvent.drop(zone(), data);

    expect(data.dataTransfer.dropEffect).toBe("none");
    expect(onFiles).not.toHaveBeenCalled();
    expect(zone()).toHaveClass(fileDropZoneClasses.disabled);
    expect(zone()).toHaveAttribute("aria-disabled", "true");
    expect(
      screen.getByRole("button", { name: "Choose a file" })
    ).toBeDisabled();
  });

  it("reads the files as text", async () => {
    /** Called with the files' contents. */
    const onRead = vi.fn();
    renderWithProviders(<FileDropZone multiple onRead={onRead} read="text" />);

    drop([config, notes]);

    await waitFor(() =>
      expect(onRead).toHaveBeenCalledWith([
        { file: config, data: '{"a":1}' },
        { file: notes, data: "hello" },
      ])
    );
  });

  it("reads the files as bytes", async () => {
    /** Called with the files' contents. */
    const onRead = vi.fn();
    renderWithProviders(<FileDropZone onRead={onRead} read="arrayBuffer" />);

    drop([photo]);

    await waitFor(() => expect(onRead).toHaveBeenCalled());
    expect([...new Uint8Array(onRead.mock.calls[0][0][0].data)]).toEqual([
      137, 80, 78, 71,
    ]);
  });

  it("reads the files as data URLs", async () => {
    /** Called with the files' contents. */
    const onRead = vi.fn();
    renderWithProviders(<FileDropZone onRead={onRead} read="dataUrl" />);

    drop([notes]);

    await waitFor(() =>
      expect(onRead).toHaveBeenCalledWith([
        { file: notes, data: "data:text/plain;base64,aGVsbG8=" },
      ])
    );
  });

  it("reports a failed read", async () => {
    /** Called with the files' contents. */
    const onRead = vi.fn();
    /** Called when reading fails. */
    const onReadError = vi.fn();
    /** A file that can't be read. */
    const broken = new File(["x"], "broken.txt", { type: "text/plain" });
    /** Why reading fails. */
    const error = new Error("unreadable");
    vi.spyOn(broken, "text").mockRejectedValue(error);
    renderWithProviders(
      <FileDropZone onRead={onRead} onReadError={onReadError} read="text" />
    );

    drop([broken]);

    await waitFor(() => expect(onReadError).toHaveBeenCalledWith(error));
    expect(onRead).not.toHaveBeenCalled();
  });

  it("wraps its children, overlaying them while files are dragged over", () => {
    /** Called with the accepted files. */
    const onFiles = vi.fn();
    renderWithProviders(
      <FileDropZone onFiles={onFiles}>
        <TextField label="Config" multiline />
      </FileDropZone>
    );

    expect(zone()).not.toHaveClass(fileDropZoneClasses.tile);
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
    fireEvent.dragEnter(zone(), dragging());
    expect(screen.getByText("Drop the file here")).toHaveClass(
      fileDropZoneClasses.overlay
    );
    fireEvent.drop(zone(), dragging([config]));

    expect(onFiles).toHaveBeenCalledWith([config]);
    expect(screen.queryByText("Drop the file here")).not.toBeInTheDocument();
  });

  it("leaves the focus to its children", async () => {
    renderWithProviders(
      <FileDropZone>
        <TextField label="Config" multiline />
      </FileDropZone>
    );

    await userEvent.tab();

    expect(screen.getByRole("textbox", { name: "Config" })).toHaveFocus();
    expect(zone()).not.toHaveAttribute("tabindex");
  });

  it("uses the given texts, icon and button props", () => {
    renderWithProviders(
      <FileDropZone
        buttonText="Browse"
        className="my-zone"
        icon={<span data-testid="icon" />}
        label="Drop a CSV, or"
        slotProps={{ button: { className: "my-button", variant: "text" } }}
      />
    );

    expect(zone()).toHaveClass("my-zone");
    expect(screen.getByTestId("icon").parentElement).toHaveClass(
      fileDropZoneClasses.icon
    );
    expect(screen.getByText("Drop a CSV, or")).toHaveClass(
      fileDropZoneClasses.label
    );
    expect(screen.getByRole("button", { name: "Browse" })).toHaveClass(
      fileDropZoneClasses.button,
      "my-button",
      "MuiButton-text"
    );
  });

  it("reads default props from the theme", () => {
    renderWithProviders(<FileDropZone />, {
      theme: createTheme({
        components: {
          [fileDropZoneName]: { defaultProps: { buttonText: "Browse" } },
        },
      }),
    });

    expect(screen.getByRole("button", { name: "Browse" })).toBeInTheDocument();
  });

  it("passes other props and the ref to the root", () => {
    /** Ref to the root. */
    const ref = createRef<HTMLDivElement>();
    /** The consumer's drop handler. */
    const onDrop = vi.fn();
    /** Called with the accepted files. */
    const onFiles = vi.fn();
    renderWithProviders(
      <FileDropZone
        className="mine"
        id="zone"
        onDrop={onDrop}
        onFiles={onFiles}
        ref={ref}
      />
    );

    expect(zone()).toHaveClass(fileDropZoneClasses.root, "mine");
    expect(zone()).toHaveAttribute("id", "zone");
    expect(ref.current).toBe(zone());

    drop([config]);

    expect(onDrop).toHaveBeenCalledOnce();
    expect(onFiles).toHaveBeenCalledWith([config]);
  });

  it("adds classes to its slots", () => {
    renderWithProviders(
      <FileDropZone
        classes={{ root: "mine", label: "other" }}
        onFiles={vi.fn()}
      />
    );

    expect(document.querySelector(`.${fileDropZoneClasses.root}`)).toHaveClass(
      "mine"
    );
    expect(document.querySelector(`.${fileDropZoneClasses.label}`)).toHaveClass(
      "other"
    );
  });
});

describe("FileDropZone accessibility", () => {
  it("has no violations as a tile", async () => {
    renderWithProviders(<FileDropZone />);

    await expectNoA11yViolations();
  });

  it("has no violations while files are dragged over the tile", async () => {
    renderWithProviders(<FileDropZone />);

    fireEvent.dragEnter(zone(), dragging());

    await expectNoA11yViolations();
  });

  it("has no violations when disabled", async () => {
    renderWithProviders(<FileDropZone disabled />);

    await expectNoA11yViolations();
  });

  it("has no violations wrapping a field", async () => {
    renderWithProviders(
      <FileDropZone>
        <TextField label="Config" multiline />
      </FileDropZone>
    );

    await expectNoA11yViolations();
  });

  it("has no violations with the overlay over the field", async () => {
    renderWithProviders(
      <FileDropZone>
        <TextField label="Config" multiline />
      </FileDropZone>
    );

    fireEvent.dragEnter(zone(), dragging());

    await expectNoA11yViolations();
  });
});
