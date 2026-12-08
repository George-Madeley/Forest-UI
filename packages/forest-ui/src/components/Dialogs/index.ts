/**
 * The dialogs' old import path, kept so existing imports still work.
 *
 * @deprecated Import each dialog from its own path instead, e.g.
 * `@forest/ui/components/AlertDialog`, or from `@forest/ui/components`.
 * @module
 */

export {
  /**
   * The AlertDialog, at its old path.
   *
   * @deprecated Import from `@forest/ui/components/AlertDialog` instead.
   */
  default as AlertDialog,
} from "../AlertDialog";
export * from "../AlertDialog";
export {
  /**
   * The ConfirmDialog, at its old path.
   *
   * @deprecated Import from `@forest/ui/components/ConfirmDialog` instead.
   */
  default as ConfirmDialog,
} from "../ConfirmDialog";
export * from "../ConfirmDialog";
export {
  /**
   * The PromptDialog, at its old path.
   *
   * @deprecated Import from `@forest/ui/components/PromptDialog` instead.
   */
  default as PromptDialog,
} from "../PromptDialog";
export * from "../PromptDialog";
