import { Fragment } from "react";

const INLINE_CODE_SPLIT = /(`[^`]+`)/g;

export interface DocTextProps {
  text: string;
}

/** Parses inline backtick spans in copy and renders them as monospace code badges */
export function DocText({ text }: DocTextProps) {
  const parts = text.split(INLINE_CODE_SPLIT);

  return (
    <>
      {parts.map((part, index) => {
        if (part.length > 2 && part.startsWith("`") && part.endsWith("`")) {
          return (
            <code
              key={index}
              className="mx-0.5 rounded-[5px] border-[length:var(--hairline)] border-border bg-foreground/[0.05] px-1.5 py-0.5 font-mono text-[0.85em] font-medium text-foreground"
            >
              {part.slice(1, -1)}
            </code>
          );
        }
        return <Fragment key={index}>{part}</Fragment>;
      })}
    </>
  );
}
