import { Fragment, type ReactNode } from "react";

/**
 * Keeps hyphenated words such as "E-commerce" or "Multi-Vendor" on one line,
 * so headings never break as "E-" / "commerce".
 */
export function keepHyphenated(text: string): ReactNode {
  return text.split(/(\S*-\S*)/g).map((part, i) =>
    part.includes("-") ? (
      <span key={i} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}
