"use client";
// One table style for every list: sortable headers, numbers right-aligned in tabular figures, a row that opens its
// record, and loading and empty states built in. Below 768 px it becomes a list of rows (no sideways scrolling):
// the `primary` column leads, `secondary` sits under it and `aside` (a status, an amount) on the right.
import { useMemo, useState, type ReactNode } from "react";
import { ArrowDown, ArrowUp, ChevronRight } from "lucide-react";
import { cn } from "../lib/cn";
import { Skeleton } from "./Skeleton";

export type Column<T> = {
  key: string;
  header: ReactNode;
  cell: (row: T) => ReactNode;
  /** Gives the column a sort button */
  sortValue?: (row: T) => string | number;
  align?: "left" | "right";
  width?: string;
  /** Hide on tablets (768–1023 px) to keep the table readable */
  hideOnTablet?: boolean;
  /** Its place in the phone row */
  phone?: "primary" | "secondary" | "aside" | "hidden";
};

export function Table<T>({
  rows,
  columns,
  rowKey,
  onRowClick,
  rowLabel,
  selectedKey,
  loading,
  empty,
  caption,
  defaultSort,
  className,
}: {
  rows: T[];
  columns: Column<T>[];
  rowKey: (row: T) => string;
  onRowClick?: (row: T) => void;
  /** What a click on the row does, for screen readers: "Open Ana's appointment" */
  rowLabel?: (row: T) => string;
  selectedKey?: string | null;
  loading?: boolean;
  /** Shown when there are no rows (an <EmptyState />) */
  empty?: ReactNode;
  caption?: string;
  defaultSort?: { key: string; dir: "asc" | "desc" };
  className?: string;
}) {
  const [sort, setSort] = useState(defaultSort ?? null);
  const sorted = useMemo(() => {
    const col = sort && columns.find((c) => c.key === sort.key);
    if (!col?.sortValue) return rows;
    const v = col.sortValue;
    return [...rows].sort((a, b) => {
      const x = v(a), y = v(b);
      const r = typeof x === "number" && typeof y === "number" ? x - y : String(x).localeCompare(String(y));
      return sort!.dir === "asc" ? r : -r;
    });
  }, [rows, columns, sort]);

  const toggle = (key: string) => setSort((s) => (s?.key === key ? { key, dir: s.dir === "asc" ? "desc" : "asc" } : { key, dir: "asc" }));
  const primary = columns.find((c) => c.phone === "primary") ?? columns[0]!;
  const secondary = columns.filter((c) => c.phone === "secondary");
  const aside = columns.filter((c) => c.phone === "aside");

  if (!loading && rows.length === 0 && empty) return <div className={className}>{empty}</div>;

  return (
    <div className={cn("min-w-0", className)}>
      {/* Tablet and desktop */}
      <table className="hidden w-full border-collapse text-ui md:table">
        {caption && <caption className="sr-only">{caption}</caption>}
        <thead>
          <tr className="border-b border-line">
            {columns.map((c) => (
              <th
                key={c.key}
                scope="col"
                style={{ width: c.width }}
                aria-sort={sort?.key === c.key ? (sort.dir === "asc" ? "ascending" : "descending") : undefined}
                className={cn(
                  "h-10 whitespace-nowrap px-4 text-caption font-medium text-muted first:pl-5 last:pr-5",
                  c.align === "right" ? "text-right" : "text-left",
                  c.hideOnTablet && "md:hidden lg:table-cell",
                )}
              >
                {c.sortValue ? (
                  <button type="button" onClick={() => toggle(c.key)} className={cn("inline-flex items-center gap-1 rounded-[6px] hover:text-ink", sort?.key === c.key && "text-ink")}>
                    {c.header}
                    {sort?.key === c.key ? sort.dir === "asc" ? <ArrowUp size={12} aria-hidden /> : <ArrowDown size={12} aria-hidden /> : null}
                  </button>
                ) : (
                  c.header
                )}
              </th>
            ))}
            {onRowClick && <th aria-hidden className="w-10 pr-5" />}
          </tr>
        </thead>
        <tbody>
          {loading
            ? Array.from({ length: 6 }, (_, i) => (
                <tr key={i} className="border-b border-line last:border-0">
                  {columns.map((c) => (
                    <td key={c.key} className={cn("h-14 px-4 first:pl-5 last:pr-5", c.hideOnTablet && "md:hidden lg:table-cell")}>
                      <Skeleton className={cn("h-3", c.align === "right" ? "ml-auto w-14" : "w-[70%]")} />
                    </td>
                  ))}
                  {onRowClick && <td />}
                </tr>
              ))
            : sorted.map((row) => {
                const k = rowKey(row);
                const sel = selectedKey === k;
                return (
                  <tr
                    key={k}
                    onClick={onRowClick ? () => onRowClick(row) : undefined}
                    className={cn("group border-b border-line transition-colors last:border-0", onRowClick && "cursor-pointer hover:bg-canvas", sel && "bg-accent-tint hover:bg-accent-tint")}
                  >
                    {columns.map((c, i) => (
                      <td key={c.key} className={cn("h-14 px-4 align-middle first:pl-5 last:pr-5", c.align === "right" && "num text-right", c.hideOnTablet && "md:hidden lg:table-cell")}>
                        {i === 0 && onRowClick ? (
                          <button
                            type="button"
                            onClick={(e) => (e.stopPropagation(), onRowClick(row))}
                            aria-label={rowLabel?.(row)}
                            className="-mx-1 rounded-[6px] px-1 text-left focus-visible:outline-2"
                          >
                            {c.cell(row)}
                          </button>
                        ) : (
                          c.cell(row)
                        )}
                      </td>
                    ))}
                    {onRowClick && (
                      <td className="pr-4 text-right text-muted">
                        <ChevronRight size={16} className="inline transition-transform group-hover:translate-x-0.5" aria-hidden />
                      </td>
                    )}
                  </tr>
                );
              })}
        </tbody>
      </table>

      {/* Phones: rows */}
      <ul className="divide-y divide-line md:hidden" aria-label={caption}>
        {loading
          ? Array.from({ length: 5 }, (_, i) => (
              <li key={i} className="flex items-center gap-3 px-4 py-3.5">
                <span className="grid flex-1 gap-2">
                  <Skeleton className="h-3.5 w-1/2" />
                  <Skeleton className="h-3 w-3/4" />
                </span>
                <Skeleton className="h-6 w-16 rounded-full" />
              </li>
            ))
          : sorted.map((row) => {
              const k = rowKey(row);
              const body = (
                <>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-ui font-medium text-ink">{primary.cell(row)}</span>
                    {secondary.length > 0 && (
                      <span className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-small text-muted">
                        {secondary.map((c) => (
                          <span key={c.key} className="min-w-0">{c.cell(row)}</span>
                        ))}
                      </span>
                    )}
                  </span>
                  {aside.length > 0 && <span className="flex shrink-0 flex-col items-end gap-1">{aside.map((c) => <span key={c.key}>{c.cell(row)}</span>)}</span>}
                  {onRowClick && <ChevronRight size={16} className="shrink-0 text-muted" aria-hidden />}
                </>
              );
              return (
                <li key={k} className={cn(selectedKey === k && "bg-accent-tint")}>
                  {onRowClick ? (
                    <button type="button" onClick={() => onRowClick(row)} aria-label={rowLabel?.(row)} className="flex min-h-14 w-full items-center gap-3 px-4 py-3 text-left active:bg-canvas">
                      {body}
                    </button>
                  ) : (
                    <div className="flex min-h-14 items-center gap-3 px-4 py-3">{body}</div>
                  )}
                </li>
              );
            })}
      </ul>
    </div>
  );
}
