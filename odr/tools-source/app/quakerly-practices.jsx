export default function QuakerlyPractices() {
  return (
    <div style={{ maxWidth: 920, margin: "0 auto", padding: "24px 16px 56px", lineHeight: 1.6, color: "#14213a" }}>
      <p style={{ textTransform: "uppercase", letterSpacing: ".12em", fontSize: 12, fontWeight: 700, color: "#8a6d3b", marginBottom: 4 }}>White Knight Law ODR · Quakerly layer</p>
      <h1 style={{ fontFamily: "Georgia, serif", fontSize: "clamp(2rem, 5vw, 3rem)", lineHeight: 1.1, margin: "0 0 12px" }}>Quakerly practices for ODR.</h1>
      <p style={{ fontSize: 18, color: "#4b5568", maxWidth: 760 }}>The standards-based ODR tools come first: safety, consent, conflicts, confidentiality, technology, and fair process. This layer names the older discipline we bring on top—the clearness committee—without replacing mediation, arbitration, or a court.</p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: 14, margin: "28px 0" }}>
        {[
          ["Simplicity", "One question at a time. Plain words. No dark patterns, no urgency engineered to make you click."],
          ["Peace", "No one is pushed to settle. Pauses, breaks, and the right to stop are built in."],
          ["Integrity", "Say what the process is and what it cannot do. No hidden fees, no disguised AI, no pretending a court is a conversation."],
          ["Community", "The people touched by a decision are not background noise. Their relationships and safety are part of the question."],
          ["Equality", "No side gets a better process because it can pay more. Plain language and access are not premium features."],
          ["Stewardship", "Collect less. Explain where words go. Leave people more able to act, not more dependent on us."],
        ].map(([title, text]) => (
          <article key={title} style={{ border: "1px solid #ddd8ce", borderTop: "4px solid #c5a880", borderRadius: 4, padding: 18, background: "#fff" }}>
            <h2 style={{ fontFamily: "Georgia, serif", fontSize: 20, margin: "0 0 6px" }}>{title}</h2>
            <p style={{ margin: 0, color: "#4b5568", fontSize: 14 }}>{text}</p>
          </article>
        ))}
      </div>

      <h2 style={{ fontFamily: "Georgia, serif", fontSize: 28, marginTop: 34 }}>The Quakerly protocol</h2>
      <ol style={{ paddingLeft: 22, maxWidth: 780 }}>
        <li><b>Begin with a safety screen.</b> Check for danger, capacity, power imbalance, and whether a process is appropriate at all.</li>
        <li><b>Make the process plain.</b> Say who is here, what each person can see, what is confidential (and what is not), and who decides.</li>
        <li><b>One honest, open question at a time.</b> No rapid-fire, no advice, no taking sides, no “what if you.” Silence is allowed.</li>
        <li><b>Pause and break are part of the process.</b> The person can pass, sit with a question, take a break, or stop. No penalty.</li>
        <li><b>Choose helpers impartially.</b> A neutral clerk screens conflicts, draws from an eligible pool where appropriate, discloses names, allows challenges for cause, and records recusals.</li>
        <li><b>Keep the decision with the right decision-maker.</b> In clearness, the person decides. In mediation, the parties decide. In arbitration or court, the proper decision-maker decides. No AI decides rights.</li>
        <li><b>Leave a plain record.</b> Write what was agreed, what was not, and what happens next. Make correction easy.</li>
      </ol>

      <div style={{ margin: "26px 0", padding: "16px 18px", background: "#f1eee7", borderLeft: "4px solid #c5a880" }}>
        <b>Where Clearness fits.</b> Clearness is preparation for a hard conversation, not a court or mediation. Use it before a mediation, when deciding whether to negotiate, or when a dispute is affecting a relationship you need to preserve.{" "}
        <a href="https://whiteknightlaw.org/clearness" style={{ fontWeight: 700 }}>Open Clearness →</a>
      </div>

      <p style={{ fontSize: 13, color: "#4b5568", borderTop: "1px solid #ddd8ce", paddingTop: 14 }}>
        Not a court, not legal advice, not a clearness committee. Quakerly is a practice rooted in the Quaker clearness tradition and open to anyone of any faith or none. The standards-based tools in this gallery are adapted from <a href="https://github.com/dougdevitre/mediation" target="_blank" rel="noopener noreferrer">Access to Mediation</a> (MIT); see the open-source notice for attribution and modifications.
      </p>
    </div>
  );
}
