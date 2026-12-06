const features = [
  { icon: "🗂️", title: "Asset register", text: "Taps, coolers, purifiers, tanks and pipelines with codes, locations and status." },
  { icon: "📱", title: "Mobile-first reporting", text: "A short form with photo upload that works on any phone browser." },
  { icon: "🔎", title: "Public status lookup", text: "Check progress with your reference ID and tracking code. No staff names shown." },
  { icon: "🛠️", title: "Controlled workflow", text: "Triage, priority, due dates and role-restricted status changes." },
  { icon: "📝", title: "Maintenance log", text: "Every repair recorded with closure codes and photo evidence." },
  { icon: "📊", title: "Analytics dashboard", text: "Resolution time, backlog and repeat-fault assets, with CSV export." },
  { icon: "🌱", title: "Water-saving guidance", text: "Conservation tips with their source and review date." },
  { icon: "🔐", title: "Secure & auditable", text: "Server-side role checks and an audit log of who changed what, and when." },
];

export default function Features() {
  return (
    <section className="section section-alt" id="features">
      <div className="container">
        <h2>Features</h2>
        <p className="section-lead">Everything in the software-only MVP. No sensors or special hardware needed.</p>
        <div className="grid-4">
          {features.map((f) => (
            <div className="card feature" key={f.title}>
              <span className="feature-icon" aria-hidden="true">{f.icon}</span>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
