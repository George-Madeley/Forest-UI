import { ComponentType } from "react";

import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * Another page's illustration as a form field: a label above it and a helper
 * text under it.
 *
 * @param props - The illustration to frame.
 * @param props.input - The input's illustration.
 * @returns The illustration.
 */
export function FormFieldIllustration({
  input: Input,
}: {
  /** The input's illustration. */
  input: ComponentType;
}) {
  return (
    <ContentsIllustration>
      <rect fill={ink.strong} height="8" rx="4" width="64" x="52" y="30" />
      <circle cx="132" cy="34" fill={ink.primary} r="5" />
      <svg height="112" width="256" x="32" y="38">
        <Input />
      </svg>
      <rect fill={ink.muted} height="6" rx="3" width="120" x="52" y="146" />
    </ContentsIllustration>
  );
}

/**
 * A form field's illustration offering an enum's labels: a row of label
 * pills above it, one of them chosen.
 *
 * @param props - The illustration to mark.
 * @param props.field - The field's illustration.
 * @returns The illustration.
 */
export function EnumFieldIllustration({
  field: Field,
}: {
  /** The field's illustration. */
  field: ComponentType;
}) {
  return (
    <ContentsIllustration>
      <svg height="144" width="256" x="32" y="36">
        <Field />
      </svg>
      {[0, 1, 2].map((index) => (
        <rect
          fill={index === 1 ? ink.primarySoft : ink.paper}
          height="16"
          key={index}
          rx="8"
          stroke={index === 1 ? ink.primary : ink.line}
          strokeWidth="2"
          width="56"
          x={88 + index * 52 + index * 4}
          y="18"
        />
      ))}
    </ContentsIllustration>
  );
}
