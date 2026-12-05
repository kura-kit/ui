"use client";

import { Button } from "@kura-kit/ui/button";
import { cn } from "@kura-kit/ui/cn";
import { toast } from "@kura-kit/ui/toast";
import { Highlight, type PrismTheme } from "prism-react-renderer";
import { useState } from "react";

export interface CodeBlockProps {
  code: string;
  language?: string;
  /** Optional inline file label integrated at the top of the card without a separate divider bar */
  title?: string;
  showLineNumbers?: boolean;
  /** Collapses by default with a bottom gradient fade and expand button when exceeding the line threshold */
  collapsible?: boolean;
  className?: string;
}

const COLLAPSE_LINE_THRESHOLD = 14;

const CODE_THEME: PrismTheme = {
  plain: {
    color: "var(--foreground)",
    backgroundColor: "transparent",
  },
  styles: [
    {
      types: ["comment", "prolog", "doctype", "cdata"],
      style: { color: "var(--code-comment)", fontStyle: "italic" },
    },
    {
      types: ["keyword", "atrule", "important"],
      style: { color: "var(--code-keyword)" },
    },
    {
      types: ["function", "class-name", "maybe-class-name"],
      style: { color: "var(--code-function)" },
    },
    {
      types: ["tag", "selector", "builtin", "namespace"],
      style: { color: "var(--code-tag)" },
    },
    {
      types: ["attr-name", "property", "symbol"],
      style: { color: "var(--code-attr)" },
    },
    {
      types: ["string", "attr-value", "char", "template-string", "regex"],
      style: { color: "var(--code-string)" },
    },
    {
      types: ["number", "boolean", "constant"],
      style: { color: "var(--code-number)" },
    },
    {
      types: ["operator", "arrow", "entity", "url"],
      style: { color: "var(--code-operator)" },
    },
    {
      types: ["punctuation"],
      style: { color: "var(--code-punctuation)" },
    },
  ],
};

function CodeLines({
  code,
  language,
  showLineNumbers,
  scrollable,
  paddedBottom,
}: {
  code: string;
  language: string;
  showLineNumbers: boolean;
  scrollable: boolean;
  paddedBottom: boolean;
}) {
  return (
    <Highlight theme={CODE_THEME} code={code} language={language}>
      {({ tokens, getLineProps, getTokenProps }) => {
        const digits = String(tokens.length).length;
        return (
          <pre
            className={cn(
              "overflow-x-auto py-3.5 font-mono text-[13px] leading-6 text-foreground",
              scrollable && "max-h-[440px] overflow-y-auto",
              paddedBottom && "pb-12",
            )}
          >
            <code className="grid min-w-max">
              {tokens.map((line, lineIndex) => {
                const lineProps = getLineProps({ line });
                const isEmptyLine = line.length === 1 && line[0]?.empty === true;
                return (
                  <span
                    key={lineIndex}
                    {...lineProps}
                    className={cn(
                      lineProps.className,
                      "flex pr-12 pl-4 transition-colors duration-150 hover:bg-surface-muted/45",
                    )}
                  >
                    {showLineNumbers ? (
                      <span
                        aria-hidden="true"
                        style={{ width: `${Math.max(digits, 2)}ch` }}
                        className="mr-4 shrink-0 text-right text-xs leading-6 text-subtle-foreground/55 tabular-nums select-none"
                      >
                        {lineIndex + 1}
                      </span>
                    ) : null}
                    <span className="min-w-0 flex-1">
                      {isEmptyLine
                        ? "\n"
                        : line.map((token, tokenIndex) => {
                            const tokenProps = getTokenProps({ token });
                            return <span key={tokenIndex} {...tokenProps} />;
                          })}
                    </span>
                  </span>
                );
              })}
            </code>
          </pre>
        );
      }}
    </Highlight>
  );
}

export function CodeBlock({
  code,
  language = "tsx",
  title,
  showLineNumbers,
  collapsible = false,
  className,
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const trimmedCode = code.replace(/\n$/, "");
  const lineCount = trimmedCode.split("\n").length;
  const isShell = language === "bash" || language === "sh";
  const resolvedLineNumbers = showLineNumbers ?? !isShell;
  const canCollapse = collapsible && lineCount > COLLAPSE_LINE_THRESHOLD;
  const isCollapsed = canCollapse && !expanded;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(trimmedCode);
      setCopied(true);
      toast.success("Code copied");
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard unavailable in insecure context
    }
  };

  return (
    <figure
      className={cn(
        "surface-raised group/code relative overflow-hidden rounded-[var(--radius-card)]",
        isCollapsed && "max-h-64",
        className,
      )}
    >
      {title ? (
        <figcaption className="flex items-center gap-2 px-4 pt-3 pb-0 font-mono text-xs text-subtle-foreground">
          <span
            className="icon-[material-symbols--code-blocks-outline-rounded] size-3.5 shrink-0 opacity-75"
            aria-hidden="true"
          />
          <span className="truncate pr-12">{title}</span>
        </figcaption>
      ) : null}

      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute top-3 right-3.5 z-10 font-mono text-[11px] leading-6 uppercase tracking-wider text-subtle-foreground/65 select-none",
          "transition-opacity duration-150 motion-reduce:transition-none",
          "group-hover/code:opacity-0 group-focus-within/code:opacity-0 pointer-coarse:opacity-0",
          copied && "opacity-0",
        )}
      >
        {language}
      </span>

      <Button
        variant="outline"
        size="icon-xs"
        onClick={handleCopy}
        aria-label={copied ? "Copied" : "Copy code"}
        title={copied ? "Copied" : "Copy code"}
        className={cn(
          "pointer-events-none absolute top-2.5 right-2.5 z-20 opacity-0",
          "group-hover/code:pointer-events-auto group-hover/code:opacity-100",
          "group-focus-within/code:pointer-events-auto group-focus-within/code:opacity-100",
          "pointer-coarse:pointer-events-auto pointer-coarse:opacity-100",
          copied && "pointer-events-auto opacity-100",
        )}
      >
        <span
          className={cn(
            copied
              ? "icon-[material-symbols--check-rounded] text-success-text"
              : "icon-[material-symbols--content-copy-outline-rounded]",
            "size-3.5",
          )}
          aria-hidden="true"
        />
      </Button>

      <CodeLines
        code={trimmedCode}
        language={language}
        showLineNumbers={resolvedLineNumbers}
        scrollable={!canCollapse}
        paddedBottom={canCollapse && expanded}
      />

      {canCollapse ? (
        <div
          className={cn(
            "inset-x-[var(--hairline)] bottom-[var(--hairline)] z-10 flex items-end justify-center rounded-b-[calc(var(--radius-card)-1px)]",
            expanded
              ? "absolute py-2.5"
              : "absolute h-24 bg-gradient-to-t from-surface via-surface/90 to-transparent pb-3",
          )}
        >
          <Button
            variant="outline"
            size="xs"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
          >
            {expanded ? "Collapse code" : "Expand full code"}
          </Button>
        </div>
      ) : null}
    </figure>
  );
}
