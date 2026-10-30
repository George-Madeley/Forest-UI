/**
 * Checks if a given string contains RAW HTML.
 * @param input - The string to check
 * @returns True fi the string contains HTML, false otherwise
 */
export default function isHtml(input: string): boolean {
  if (!input) return false;

  /** The input without surrounding whitespace. */
  const s = input.trim();

  // quick rejection: no angle brackets => almost certainly not HTML
  if (!/[<>]/.test(s)) return false;

  // Parse as HTML document
  /** Detached document parsed from the input; scripts are not executed. */
  const doc = new DOMParser().parseFromString(s, "text/html");

  // If it contains one or more actual elements, it's probably HTML.
  // (doc.body will always exist; we're checking for element nodes inside it)
  /** Number of element nodes the parser produced inside `<body>`. */
  const elementCount = doc.body.querySelectorAll("*").length;

  if (elementCount === 0) return false;

  // Optional: reduce false positives for strings like "a < b and c > d"
  // by requiring at least one "common" tag or doctype/html/body/head presence.
  /** Whether at least one well-known HTML tag was parsed. */
  const hasCommonTag = !!doc.body.querySelector(
    "html,head,body,div,span,p,a,br,pre,code,ul,ol,li,table,tr,td,h1,h2,h3"
  );

  return hasCommonTag || elementCount >= 3;
}
