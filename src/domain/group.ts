import type { Ticket } from "./board";

export type Column = { status: string; tickets: Ticket[]; count: number };

/**
 * One column per status, in the order the statuses are listed.
 * A ticket whose status is not in the list gets its own column at the end,
 * so every ticket appears on the board.
 * Each column carries the count of its tickets; an empty column counts 0.
 */
export function groupByStatus(statuses: string[], tickets: Ticket[]): Column[] {
  const columns = new Map<string, Ticket[]>();
  for (const status of statuses) columns.set(status, []);
  for (const ticket of tickets) {
    const column = columns.get(ticket.status);
    if (column) column.push(ticket);
    else columns.set(ticket.status, [ticket]);
  }
  return [...columns].map(([status, tickets]) => ({ status, tickets, count: tickets.length }));
}
