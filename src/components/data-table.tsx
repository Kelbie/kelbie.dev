// Many things with the same fields, to scan, sort and filter: the table with sortable headers and
// a filter over every column. Built on TanStack Table; columns say how each cell draws.

import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef,
  type SortingState,
} from "@tanstack/react-table";
import { ArrowDown, ArrowUp, ArrowUpDown, Search } from "lucide-react";
import { useState } from "react";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { cn } from "@/lib/utils";

export type { ColumnDef };

type Props<T> = {
  data: T[];
  columns: ColumnDef<T>[];
  /** Placeholder for the filter; no filter when absent. */
  filter?: string;
  /** Shown when nothing matches. */
  empty?: string;
  initialSort?: SortingState;
  className?: string;
};

export function DataTable<T>({ data, columns, filter, empty = "Nothing matches.", initialSort = [], className }: Props<T>) {
  const [sorting, setSorting] = useState<SortingState>(initialSort);
  const [query, setQuery] = useState("");
  const table = useReactTable({
    data,
    columns,
    state: { sorting, globalFilter: query },
    onSortingChange: setSorting,
    onGlobalFilterChange: setQuery,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
  });
  const rows = table.getRowModel().rows;

  return (
    <div className={cn("grid gap-3", className)}>
      {filter && (
        <InputGroup className="max-w-xs max-sm:max-w-none">
          <InputGroupAddon>
            <Search />
          </InputGroupAddon>
          <InputGroupInput value={query} onChange={(e) => setQuery(e.target.value)} placeholder={filter} aria-label={filter} />
        </InputGroup>
      )}
      <Table className="[&_td:first-child]:pl-0 [&_td:last-child]:pr-0 [&_th:first-child]:pl-0 [&_th:last-child]:pr-0">
        <TableHeader>
          {table.getHeaderGroups().map((group) => (
            <TableRow key={group.id} className="hover:bg-transparent">
              {group.headers.map((header) => {
                const sorted = header.column.getIsSorted();
                const label = flexRender(header.column.columnDef.header, header.getContext());
                const align = (header.column.columnDef.meta as { align?: "right" } | undefined)?.align;
                return (
                  <TableHead key={header.id} className={cn(align === "right" && "text-right")} aria-sort={sorted === "asc" ? "ascending" : sorted === "desc" ? "descending" : undefined}>
                    {header.column.getCanSort() ? (
                      <button
                        type="button"
                        onClick={header.column.getToggleSortingHandler()}
                        className={cn("-mx-1 inline-flex items-center gap-1 rounded-md px-1 hover:text-foreground", sorted && "text-foreground", align === "right" && "flex-row-reverse")}
                      >
                        {label}
                        {sorted === "asc" ? <ArrowUp className="size-3" /> : sorted === "desc" ? <ArrowDown className="size-3" /> : <ArrowUpDown className="size-3 opacity-50" />}
                      </button>
                    ) : (
                      label
                    )}
                  </TableHead>
                );
              })}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {rows.length ? (
            rows.map((row) => (
              <TableRow key={row.id}>
                {row.getVisibleCells().map((cell) => {
                  const align = (cell.column.columnDef.meta as { align?: "right" } | undefined)?.align;
                  return (
                    <TableCell key={cell.id} className={cn("whitespace-normal", align === "right" && "text-right tabular-nums")}>
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                  );
                })}
              </TableRow>
            ))
          ) : (
            <TableRow className="hover:bg-transparent">
              <TableCell colSpan={columns.length} className="py-8 text-center text-muted-foreground">
                {empty}
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
}
