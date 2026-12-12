import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";

import CodeBlock from "~/components/code/CodeBlock";
import SectionHeading from "~/components/layout/SectionHeading";
import { ApiSymbol } from "~/types/api";
import { allApiDocs } from "~/utils/api";

import CssClassesTable from "./CssClassesTable";
import DocComment from "./DocComment";
import FunctionSignature from "./FunctionSignature";
import PropertiesTable from "./PropertiesTable";
import ThemeSection from "./ThemeSection";

interface ExportSectionProps {
  symbol: ApiSymbol;
}

/**
 * Reference documentation of a single library export: description, import,
 * and, depending on its kind, its signature, type, props/properties, and CSS
 * classes. The heading ID is the export name, matching `symbol.href`.
 */
export default function ExportSection({ symbol }: ExportSectionProps) {
  const doc = allApiDocs[symbol.href];
  const id = symbol.name;

  const importText =
    symbol.importName === "default"
      ? `import ${symbol.name} from "${symbol.packageName}/${symbol.importPath}";`
      : `import { ${symbol.importName} } from "${symbol.packageName}/${symbol.importPath}";`;

  return (
    <Stack spacing={2}>
      <SectionHeading id={id}>{symbol.name}</SectionHeading>
      <Stack direction="row" spacing={1}>
        <Chip label={symbol.kind} size="small" variant="outlined" />
        {doc.deprecated !== undefined && (
          <Chip color="warning" label="Deprecated" size="small" />
        )}
      </Stack>
      {doc.deprecated && <DocComment text={doc.deprecated} />}
      <DocComment text={doc.description} variant="body1" />
      <CodeBlock language="typescript">{importText}</CodeBlock>

      {doc.signatures && doc.signatures.length > 0 && (
        <FunctionSignature
          id={`${id}-signature`}
          level={1}
          signatures={doc.signatures}
        />
      )}

      {doc.typeText && (
        <CodeBlock language="typescript">
          {symbol.kind === "type"
            ? `type ${symbol.name} = ${doc.typeText};`
            : `const ${symbol.name}: ${doc.typeText};`}
        </CodeBlock>
      )}

      {doc.members && doc.membersOf && (
        <PropertiesTable
          extends={doc.extends}
          id={`${id}-${symbol.kind === "component" ? "props" : "properties"}`}
          level={1}
          members={doc.members}
          membersOf={doc.membersOf}
          title={symbol.kind === "component" ? "Props" : "Properties"}
        />
      )}

      {doc.themeName && (
        <ThemeSection
          id={`${id}-theme`}
          level={1}
          slots={
            doc.themeStyleOverrides
              ? (doc.cssClasses?.classes.map((cssClass) => cssClass.name) ?? [])
              : []
          }
          themeName={doc.themeName}
        />
      )}

      {doc.cssClasses && (
        <CssClassesTable
          componentName={doc.cssClasses.prefix}
          cssClasses={doc.cssClasses.classes.map((cssClass) => ({
            name: cssClass.name,
            description: <DocComment text={cssClass.description} />,
          }))}
          id={`${id}-css-classes`}
          level={1}
        />
      )}
    </Stack>
  );
}
