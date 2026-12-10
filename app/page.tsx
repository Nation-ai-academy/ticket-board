import { loadBoard } from "../src/domain/board";
import { groupByStatus } from "../src/domain/group";

export default function Page() {
  const { settings, data } = loadBoard();
  const columns = groupByStatus(data.statuses, data.tickets);
  const companyNames = new Map(data.companies.map(company => [company.id, company.name]));

  return (
    <main>
      <h1>{settings.name}</h1>

      <section aria-labelledby="categories-heading">
        <h2 id="categories-heading">Categories</h2>
        <ul className="categories">
          {settings.categories.map(category => <li key={category}>{category}</li>)}
        </ul>
      </section>

      <div className="columns">
        {columns.map(column => (
          <section className="column" key={column.status} aria-label={column.status}>
            <h2>
              {column.status} <span className="count">{column.count}</span>
            </h2>
            {column.tickets.length === 0 ? (
              <p className="empty">No tickets here.</p>
            ) : (
              <ul className="tickets">
                {column.tickets.map(ticket => (
                  <li className="ticket" key={ticket.id}>
                    <p className="ticket-id">{ticket.id}</p>
                    <p className="ticket-subject">{ticket.subject}</p>
                    <p className="ticket-detail">{companyNames.get(ticket.company) ?? ticket.company}</p>
                    <p className="ticket-detail">{ticket.category}</p>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>
    </main>
  );
}
