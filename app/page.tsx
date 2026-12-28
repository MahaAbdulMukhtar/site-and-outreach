import { projects } from "../projects";

export default function Home() {
  return (
    <main>
      {/* YOUR TURN start home-hero */}
      <h1>
        I am Maha, a developer who builds responsive and functional web apps.
      </h1>
      <p>
        I am looking for a junior MERN stack developer role that starts in
        March.
      </p>
      <a href="mailto:mahaabdulmukhtar@gmail.com">mahaabdulmukhtar@gmail.com</a>
      {/* YOUR TURN end home-hero */}
      {/* YOUR TURN start project-cards */}
      <h2>Projects</h2>
      <ul>
        {projects.map((p) => (
          <li key={p.title}>
            <h3>{p.title}</h3>
            <p>{p.what}</p>
            <p>{p.why}</p>
            <p>{p.result}</p>
            {p.link ? (
              <a href={p.link}>Open {p.title}</a>
            ) : (
              <p>{p.noLinkReason}</p>
            )}
          </li>
        ))}
      </ul>

      {/* YOUR TURN end project-cards */}
    </main>
  );
}
