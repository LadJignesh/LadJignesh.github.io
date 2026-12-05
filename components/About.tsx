const steps = [
  {
    title: 'Follow the work',
    description: 'Sit with the people doing it. Trace the systems they use, where they hand work off, and what they have to do by hand.',
  },
  {
    title: 'Build one workflow end to end',
    description: 'Pick a specific job, connect it to the systems already in use, and agree with the team on what a good result looks like.',
  },
  {
    title: 'Make it operable',
    description: 'Set permissions, give people a way to review or override actions, and make failures visible so the team can recover.',
  },
]

export default function About() {
  return (
    <section className="section approach-section" id="about" aria-labelledby="about-title">
      <div className="shell approach-layout">
        <div>
          <h2 id="about-title">How I work</h2>
          <p className="section-lead">
            I like being close enough to the work to see where a tool helps and where it gets in the way.
            That&apos;s what draws me to forward-deployed engineering.
          </p>
          <p>
            I work on financial reconciliation infrastructure as a contract senior software engineer
            at Fidelity Investments. My background also includes e-commerce pricing and promotions,
            government self-service applications, and document workflows.
          </p>
        </div>
        <ol className="approach-steps">
          {steps.map(({ title, description }) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
