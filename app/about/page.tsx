export const metadata = { title: "About" };

export default function About() {
  return (
    <main className="about-page">
      {/* YOUR TURN start about-body */}
      {/* I Choose no-Photo */}
      <h1>About</h1>
      <div className="about-text">
        <p>
          While building my habit tracker, I ran into a problem with the streak.
        </p>
        <p>
          If it counted today, it showed zero every morning before I ticked
          anything.
        </p>
        <p>An unticked day is not a missed day until it is over.</p>
        <p>So I count from yesterday, and add today once it is ticked.</p>

        <p>
          I am looking for a junior MERN stack developer role that starts in
          March.
        </p>
        <nav className="about-links" aria-label="Contact and social links">
          <a href="mailto:mahaabdulmukhtar@gmail.com" target="_blank">
            Email me
          </a>
          <a href="https://github.com/MahaAbdulMukhtar" target="_blank">
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/mahashahzadiabdulmukhtar"
            target="_blank"
          >
            LinkedIn
          </a>
        </nav>
      </div>
      {/* YOUR TURN end about-body */}
    </main>
  );
}
