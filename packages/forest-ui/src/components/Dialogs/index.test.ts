import { describe, expect, it } from "vitest";

import * as components from "..";
import * as dialogs from ".";

// Apps still import these from the old path: dropping one is breaking.
describe("components/Dialogs", () => {
  it("re-exports the dialogs it had before they moved", () => {
    expect(dialogs.AlertDialog).toBe(components.AlertDialog);
    expect(dialogs.ConfirmDialog).toBe(components.ConfirmDialog);
    expect(dialogs.PromptDialog).toBe(components.PromptDialog);
  });
});
