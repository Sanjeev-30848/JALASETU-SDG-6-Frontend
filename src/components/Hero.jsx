export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero-grid">
        <div>
          <p className="eyebrow">KL University · Project 06 · SDG 6</p>
          <h1>
            Spot a leak? <br />
            <span className="accent">Report it in under a minute.</span>
          </h1>
          <p className="lead">
            JALASETU bridges the person who notices a water problem and the
            person responsible for fixing it. Every report gets a reference ID,
            an owner, a due date and a full history, so nothing silently
            disappears.
          </p>
          <div className="hero-actions">
            <a href="#report" className="btn btn-primary">Report an issue</a>
            <a href="#track" className="btn btn-outline">Track my issue</a>
          </div>
          <p className="small muted">No login needed to report. Works on any phone.</p>
        </div>

        <div className="hero-card" aria-label="Sample issue">
          <div className="hero-card-head">
            <span className="mono">JLS-2026-000142</span>
            <span className="badge badge-green">CLOSED</span>
          </div>
          <p className="hero-card-title">Leak – continuous drip</p>
          <p className="muted small">Asset HB3-F2-TAP-04 · Hostel Block 3, 2nd floor</p>
          <ol className="timeline">
            <li><b>Submitted</b> Mon 07:40</li>
            <li><b>Assigned</b> Mon 09:15 · priority HIGH</li>
            <li><b>In progress</b> Mon 14:05</li>
            <li><b>Resolved</b> Mon 14:40 · washer replaced</li>
            <li><b>Closed</b> Tue 10:00 · verified</li>
          </ol>
          <p className="tiny muted">Sample data for demonstration only.</p>
        </div>
      </div>
    </section>
  );
}
