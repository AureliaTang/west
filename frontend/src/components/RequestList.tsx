import { type SupportRequest } from "../api/requestsApi";

type Props = {
  requests: SupportRequest[];
};

export function RequestList({ requests }: Props) {
  if (requests.length === 0) {
    return <p>No support requests yet.</p>;
  }

  return (
    <section>
      <h2>Existing Requests</h2>

      <div className="request-list">
        {requests.map((request) => (
          <article key={request.id} className="request-card">
            <div className="request-card-header">
              <h3>{request.customerName}</h3>
              <span>{request.status}</span>
            </div>

            <p>
              <strong>Email:</strong> {request.email}
            </p>

            <p>
              <strong>Category:</strong> {request.category}
            </p>

            <p>
              <strong>Message:</strong> {request.message}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}