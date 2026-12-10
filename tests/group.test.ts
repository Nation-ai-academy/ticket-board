import { expect, it } from "vitest";
import { groupByStatus } from "../src/domain/group";

function ticket(id: string, status: string) {
  return {
    id,
    company: "juniper",
    subject: "Subject " + id,
    status,
    category: "Question",
    customer: { name: "A Customer", email: "a.customer@example.com" },
    opened: "2026-10-03T08:30:00Z",
    updated: "2026-10-03T11:45:00Z",
    message: "A message.",
  };
}

const ids = (tickets: { id: string }[]) => tickets.map(t => t.id);

it("makes one column per status, in the listed order, with tickets in file order", () => {
  const columns = groupByStatus(
    ["new", "open", "closed"],
    [ticket("T-1", "open"), ticket("T-2", "new"), ticket("T-3", "open")],
  );
  expect(columns.map(c => c.status)).toEqual(["new", "open", "closed"]);
  expect(ids(columns[0].tickets)).toEqual(["T-2"]);
  expect(ids(columns[1].tickets)).toEqual(["T-1", "T-3"]);
});

it("keeps a column for a status that has no tickets", () => {
  const columns = groupByStatus(["new", "closed"], [ticket("T-1", "new")]);
  expect(columns[1]).toEqual({ status: "closed", tickets: [], count: 0 });
});

it("adds a column at the end for a status that is not in the list, so no ticket is dropped", () => {
  const columns = groupByStatus(["new"], [ticket("T-1", "paused"), ticket("T-2", "new")]);
  expect(columns.map(c => c.status)).toEqual(["new", "paused"]);
  expect(ids(columns[1].tickets)).toEqual(["T-1"]);
});

it("counts the tickets in each column, with 0 for an empty column", () => {
  const columns = groupByStatus(
    ["new", "open", "closed"],
    [ticket("T-1", "open"), ticket("T-2", "new"), ticket("T-3", "open"), ticket("T-4", "paused")],
  );
  expect(columns.map(c => [c.status, c.count])).toEqual([
    ["new", 1],
    ["open", 2],
    ["closed", 0],
    ["paused", 1],
  ]);
});
