const targets = [
  { id: "6.4", title: "Water-use efficiency", text: "Faster repair of leaks and overflows reduces avoidable water loss at the pilot site." },
  { id: "6.b", title: "Community participation", text: "Students and residents get a structured channel to report and follow up." },
  { id: "6.1 / 6.2", title: "Drinking water & sanitation", text: "Faults in coolers, purifiers and washrooms are tracked to closure." },
];

export default function SdgImpact() {
  return (
    <section className="section" id="sdg">
      <div className="container">
        <h2>Contribution to SDG 6</h2>
        <p className="section-lead">Clean Water and Sanitation: what JALASETU supports, measured rather than assumed.</p>
        <div className="grid-3">
          {targets.map((t) => (
            <div className="card sdg" key={t.id}>
              <span className="sdg-id">Target {t.id}</span>
              <h3>{t.title}</h3>
              <p>{t.text}</p>
            </div>
          ))}
        </div>
        <p className="disclaimer">
          JALASETU is a maintenance-reporting tool. It does <b>not</b> test or certify
          water quality or safety, and litres saved are not claimed unless measured.
        </p>
      </div>
    </section>
  );
}
