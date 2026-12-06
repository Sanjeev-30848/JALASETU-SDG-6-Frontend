const points = [
  { title: "Noticed by many, reported by few", text: "Dripping taps, broken coolers and overflowing tanks are seen every day but rarely reported formally." },
  { title: "Lost in chats and registers", text: "Verbal complaints, WhatsApp messages and register books have no owner, no due date and no history." },
  { title: "No proof of what was fixed", text: "Without records, repeat faults and slow repairs stay anecdotal instead of measurable." },
];

export default function Problem() {
  return (
    <section className="section section-alt">
      <div className="container">
        <h2>The problem</h2>
        <p className="section-lead">Small water faults waste water when they wait. The usual ways of reporting them don't keep track.</p>
        <div className="grid-3">
          {points.map((p) => (
            <div className="card" key={p.title}>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
