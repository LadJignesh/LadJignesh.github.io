import { skills } from '@/lib/data'

export default function Skills() {
  return (
    <section className="section capabilities-section" id="capabilities" aria-labelledby="capabilities-title">
      <div className="shell capabilities-layout">
        <div className="section-heading">
          <h2 id="capabilities-title">Capabilities</h2>
          <p>What I can take on from discovery through delivery.</p>
        </div>
        <ul className="capability-list">
          {skills.map(({ category, summary, items }) => (
            <li key={category}>
              <h3>{category}</h3>
              <p>{summary}</p>
              <p className="tool-list">{items.join(', ')}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
