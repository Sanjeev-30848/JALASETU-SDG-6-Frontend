const steps = [
  { n: 1, title: "Report", text: "Scan the QR sticker or enter the asset code, pick a category, describe the fault and add up to 3 photos." },
  { n: 2, title: "Get a reference", text: "You receive a reference like JLS-2026-000142 and a private tracking code." },
  { n: 3, title: "Assign & fix", text: "The service owner sets priority and a due date and assigns an operator, who logs the repair with evidence." },
  { n: 4, title: "Verify & close", text: "A reviewer checks the closure evidence before closing. You see the outcome on the status page." },
];

export default function HowItWorks() {
  return (
    <section className="section" id="how">
      <div className="container">
        <h2>How it works</h2>
        <p className="section-lead">Four steps from “I noticed it” to “it's fixed and verified”.</p>
        <div className="steps">
          {steps.map((s) => (
            <div className="step" key={s.n}>
              <span className="step-num">{s.n}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
        <div className="states" aria-label="Issue states">
          {["SUBMITTED", "ASSIGNED", "IN PROGRESS", "RESOLVED", "CLOSED"].map((s, i, arr) => (
            <span key={s}>
              <span className="state">{s}</span>
              {i < arr.length - 1 && <span className="arrow">→</span>}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
