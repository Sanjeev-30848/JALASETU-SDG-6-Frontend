const roles = [
  { title: "Students & visitors", goal: "Report a problem quickly and check its status." },
  { title: "Contributors", goal: "Follow several issues and see your own report history." },
  { title: "Maintenance operators", goal: "See assigned work, update progress and log repairs." },
  { title: "Service owners", goal: "Triage, assign, verify closures and review performance." },
  { title: "Administrators", goal: "Manage accounts, roles, settings and backups." },
];

export default function Roles() {
  return (
    <section className="section" id="roles">
      <div className="container">
        <h2>Who it's for</h2>
        <p className="section-lead">One system, five roles, each seeing only what it needs.</p>
        <div className="roles">
          {roles.map((r) => (
            <div className="role" key={r.title}>
              <h3>{r.title}</h3>
              <p>{r.goal}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
