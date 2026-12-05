import { DocText } from "@/features/design-docs/components/doc-text";

export interface ApiRow {
  prop: string;
  type: string;
  defaultValue: string;
  description: string;
}

export interface ApiTableProps {
  title?: string;
  description?: string;
  rows: readonly ApiRow[];
}

export function ApiTable({ title, description, rows }: ApiTableProps) {
  return (
    <div className="flex flex-col gap-2.5">
      {title ? (
        <div className="flex flex-col gap-1">
          <h3 className="font-mono text-sm font-semibold text-foreground">{title}</h3>
          {description ? (
            <p className="text-xs leading-relaxed text-muted-foreground">
              <DocText text={description} />
            </p>
          ) : null}
        </div>
      ) : null}

      <div className="surface-raised overflow-x-auto rounded-[var(--radius-card)]">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-border bg-foreground/[0.025] text-xs font-medium text-subtle-foreground">
              <th className="px-4 py-2.5">Prop</th>
              <th className="px-4 py-2.5">Type</th>
              <th className="px-4 py-2.5">Default</th>
              <th className="px-4 py-2.5">Description</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {rows.map((row) => (
              <tr key={row.prop} className="align-top transition-colors hover:bg-surface-muted/30">
                <td className="whitespace-nowrap px-4 py-3">
                  <code className="rounded-[5px] bg-accent-subtle/60 px-1.5 py-0.5 font-mono text-xs font-medium text-accent-text">
                    {row.prop}
                  </code>
                </td>
                <td className="px-4 py-3 font-mono text-xs leading-relaxed text-foreground">
                  {row.type}
                </td>
                <td className="whitespace-nowrap px-4 py-3 font-mono text-xs text-muted-foreground">
                  {row.defaultValue === "—" ? (
                    <span className="text-subtle-foreground">—</span>
                  ) : (
                    <code className="rounded-[5px] bg-foreground/[0.05] px-1.5 py-0.5">
                      {row.defaultValue}
                    </code>
                  )}
                </td>
                <td className="px-4 py-3 text-xs leading-relaxed text-muted-foreground">
                  <DocText text={row.description} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
