/**
 * Capitalises the first character of every whitespace-separated word. The rest of each word is
 * left unchanged, so `"hELLO"` becomes `"HELLO"`.
 *
 * @param str - The string to title-case.
 * @returns The title-cased string.
 */
export function toTitleCase(str: string): string {
  return str.replace(
    /\w\S*/g,
    (word) => word.charAt(0).toUpperCase() + word.slice(1)
  );
}
