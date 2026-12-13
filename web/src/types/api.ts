import type { Route } from "next";

/**
 * Route of an API page, e.g. `/docs/forest-ui/api/components/PlateButton`. Next's
 * `Route` excludes dynamic routes unless given a literal, so API hrefs are
 * typed separately.
 */
export type ApiHref =
  | `/docs/forest-ui/api/${string}`
  | `/docs/forest-geomap/api/${string}`
  | `/docs/forest-form/api/${string}`;

/**
 * Route of any docs page.
 */
export type DocsRoute = Route | ApiHref;

/**
 * Kind of an exported library symbol.
 */
export type ApiKind =
  | "component"
  | "hook"
  | "function"
  | "class"
  | "const"
  | "context"
  | "interface"
  | "type"
  | "enum";

/**
 * An exported library symbol and where it is documented.
 */
export interface ApiSymbol {
  name: string;
  kind: ApiKind;
  /**
   * Source layout path grouping the symbol, e.g. `components/PlateButton` or
   * `hooks/useToggle`.
   */
  module: string;
  /**
   * The symbol's section on its module's API page.
   */
  href: ApiHref;
  /**
   * The guide page covering the symbol, if any.
   */
  guideHref?: Route;
  /**
   * Declaring file relative to the library `src`.
   */
  source: string;
  /**
   * Package the symbol is imported from, e.g. `@forest/ui`.
   */
  packageName: string;
  /**
   * Shortest public import path, relative to `packageName`.
   */
  importPath: string;
  /**
   * Name to import; `default` for a default import.
   */
  importName: string;
}

/**
 * A prop or property of an object type.
 */
export interface ApiMember {
  name: string;
  type: string;
  required: boolean;
  defaultValue?: string;
  /**
   * TSDoc summary. Inline code and `{@link}` targets are wrapped in backticks.
   */
  description: string;
  /**
   * Deprecation message; an empty string when deprecated without one.
   */
  deprecated?: string;
}

/**
 * A type an interface or type alias builds on.
 */
export interface ApiExtends {
  /**
   * Name of the base type, e.g. `ButtonProps` for `Omit<ButtonProps, "color">`.
   */
  name: string;
  /**
   * The clause as written in source.
   */
  text: string;
  href?: string;
}

interface ApiParameter {
  name: string;
  type: string;
  required: boolean;
  description: string;
}

export interface ApiSignature {
  text: string;
  parameters: ApiParameter[];
  returns: { type: string; description: string };
}

export interface ApiCssClass {
  name: string;
  description: string;
}

/**
 * Generated reference documentation of a single symbol.
 */
export interface ApiDoc {
  description: string;
  deprecated?: string;
  /**
   * Type as written (type aliases) or inferred (values without signatures).
   */
  typeText?: string;
  signatures?: ApiSignature[];
  /**
   * Name of the type whose members are listed, e.g. `PlateButtonProps`.
   */
  membersOf?: string;
  members?: ApiMember[];
  extends?: ApiExtends[];
  cssClasses?: { prefix: string; classes: ApiCssClass[] };
  /**
   * The component's key in the theme's `components`, e.g. `ForestPlateButton`.
   */
  themeName?: string;
  /**
   * Whether the component's theme key takes `styleOverrides`, besides
   * `defaultProps`.
   */
  themeStyleOverrides?: boolean;
}
