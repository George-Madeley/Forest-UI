"use client";
import { ConfirmDialogProps } from "@forest/ui/components/Dialogs";
import DialogsProvider from "@forest/ui/providers/DialogsProvider";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
function MyCustomConfirmDialog(props: ConfirmDialogProps) {
  return null;
}

export default function App() {
  return (
    <DialogsProvider
      Components={{
        Confirm: MyCustomConfirmDialog,
      }}
    >
      <App />
    </DialogsProvider>
  );
}
