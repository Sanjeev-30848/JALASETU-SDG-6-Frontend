import { useState } from "react";

// Demo only: replace with a call to GET /api/public/issues/{reference}
// (sending the tracking code) once the Spring Boot backend is ready.
const DEMO = {
  reference: "JLS-2026-000142",
  code: "K7Q2-9MXA",
  status: "CLOSED",
  message: "Closed – repaired on 2 Nov 2026",
};

const REF_PATTERN = /^JLS-\d{4}-\d{6}$/;

export default function TrackIssue() {
  const [reference, setReference] = useState("");
  const [code, setCode] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    setResult(null);
    const ref = reference.trim().toUpperCase();

    if (!REF_PATTERN.test(ref)) {
      setError("Reference should look like JLS-2026-000142.");
      return;
    }
    if (ref === DEMO.reference && code.trim().toUpperCase() === DEMO.code) {
      setError("");
      setResult(DEMO);
    } else {
      setError("We couldn't find an issue with that reference and tracking code.");
    }
  }

  return (
    <section className="section section-alt" id="track">
      <div className="container track">
        <div>
          <h2>Track your issue</h2>
          <p className="section-lead">
            Enter the reference and tracking code you got when you reported.
          </p>
          <p className="small muted">
            Try the demo: <span className="mono">JLS-2026-000142</span> with code{" "}
            <span className="mono">K7Q2-9MXA</span>
          </p>
        </div>

        <form className="card track-form" onSubmit={handleSubmit} noValidate>
          <label htmlFor="ref">Reference ID</label>
          <input
            id="ref"
            placeholder="JLS-2026-000142"
            value={reference}
            onChange={(e) => setReference(e.target.value)}
          />
          <label htmlFor="code">Tracking code</label>
          <input
            id="code"
            placeholder="XXXX-XXXX"
            value={code}
            onChange={(e) => setCode(e.target.value)}
          />
          <button type="submit" className="btn btn-primary">Check status</button>

          {error && <p className="error" role="alert">{error}</p>}
          {result && (
            <div className="result" role="status">
              <span className="badge badge-green">{result.status}</span>
              <p>{result.message}</p>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
