import Stack from "@mui/material/Stack";

import ContentsSection from "~/components/contents/ContentsSection";

import { componentsNavItem } from "./components/item";
import { dialogsNavItem } from "./dialogs/item";
import { fieldsNavItem } from "./fields/item";
import { hooksNavItem } from "./hooks/item";
import { modulesNavItem } from "./modules/item";
import { reportCardsNavItem } from "./report-cards/item";
import { stylesNavItem } from "./styles/item";
import { utilsNavItem } from "./utils/item";

export default function Page() {
  return (
    <Stack spacing={6}>
      {[
        componentsNavItem,
        fieldsNavItem,
        reportCardsNavItem,
        dialogsNavItem,
        hooksNavItem,
        modulesNavItem,
        stylesNavItem,
        utilsNavItem,
      ].map((section) => (
        <ContentsSection key={section.href} section={section} />
      ))}
    </Stack>
  );
}
