import { RequestForm } from "./components/RequestForm";
import { RequestList } from "./components/RequestList";
import { useRequests } from "./hooks/useRequests";
import "./App.css";

function App() {
  const { requests, loading, error, addRequest } = useRequests();

  return (
    <main className="app">
      <section className="hero">
        <p className="eyebrow">Full-stack interview project</p>
        <h1>Customer Support Portal</h1>
        <p>
          A React and Express app that validates a form, submits data to a REST
          API, stores it in a database, and updates the UI.
        </p>
      </section>

      <RequestForm onSubmitRequest={addRequest} />

      {loading && <p>Loading requests...</p>}
      {error && <p className="error">{error}</p>}

      {!loading && !error && <RequestList requests={requests} />}
    </main>
  );
}

export default App;