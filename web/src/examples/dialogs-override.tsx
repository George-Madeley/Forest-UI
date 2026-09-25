import DialogsProvider from "~/gen/forest-ui/providers/DialogsProvider";
import { DialogProps } from "~/gen/forest-ui/types/dialogs";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
function MyCustomConfirmDialog(props: DialogProps) {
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
