import DOMPurify from "dompurify";
import { ReactNode } from "react";

/**
 * Render stringified HTML
 * @param input - The serialized/stringified HTML
 * @returns Teh React/JSX element
 */
export default function toHTML(input: string): ReactNode {
  const sanitized = DOMPurify.sanitize(input, { USE_PROFILES: { html: true } });
  return <div dangerouslySetInnerHTML={{ __html: sanitized }} />;
}
