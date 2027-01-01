import { projects } from "../projects";

export default function Home() {
  return (
    <main className="home-page">
      {/* YOUR TURN start home-hero */}
      <section className="home-hero" aria-labelledby="home-heading">
        <h1 id="home-heading">
          I am Maha, a developer who builds responsive and functional web apps.
        </h1>
        <p>
          I am looking for a junior MERN stack developer role that starts in
          March.
        </p>
        <a href="mailto:mahaabdulmukhtar@gmail.com" target="_blank">
          mahaabdulmukhtar@gmail.com
        </a>
      </section>
      {/* YOUR TURN end home-hero */}
      {/* YOUR TURN start project-cards */}
      <section className="projects" aria-labelledby="projects-heading">
        <h2 id="projects-heading">Projects</h2>
        <ul className="project-list">
          {projects.map((p) => (
            <li className="project-card" key={p.title}>
              <h3>{p.title}</h3>
              <p>{p.what}</p>
              <p>{p.why}</p>
              <p>{p.result}</p>
              {p.link ? (
                <a href={p.link} target="_blank">
                  Open {p.title}
                </a>
              ) : (
                <p>{p.noLinkReason}</p>
              )}
            </li>
          ))}
        </ul>
      </section>
      {/* YOUR TURN end project-cards */}
    </main>
  );
}
