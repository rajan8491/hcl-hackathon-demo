

const stats = [
  { label: "Total users", value: "1,284" },
  { label: "Revenue", value: "$8,420" },
  { label: "Active projects", value: "12" },
];

const projects = [
  { name: "Website redesign", status: "In progress" },
  { name: "Mobile app", status: "Planning" },
  { name: "Analytics dashboard", status: "Complete" },
];

export default function App() {
  return (
    <div className="dashboard">
      <aside className="sidebar">
        <h2 className="brand">Your are Dashboard</h2>
        <nav>
          <a className="active" href="/">Overview</a>
          <a href="/">Projects</a>
          <a href="/">Reports</a>
          <a href="/">Settings</a>
        </nav>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            <h1>Overview</h1>
            <p>Welcome back! Here’s what’s happening.</p>
          </div>
          <button className="profile">LK</button>
        </header>

        <section className="stats">
          {stats.map((stat) => (
            <article className="card" key={stat.label}>
              <p>{stat.label}</p>
              <h2>{stat.value}</h2>
            </article>
          ))}
        </section>

        <section className="card projects">
          <h2>Recent projects</h2>
          {projects.map((project) => (
            <div className="project-row" key={project.name}>
              <span>{project.name}</span>
              <span className="status">{project.status}</span>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}