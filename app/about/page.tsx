export const metadata = { title: "About" };

export default function About() {
  return (
    <main>
      {/* YOUR TURN start about-body */}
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
      </div>
      {/* YOUR TURN end about-body */}
    </main>
  );
}
