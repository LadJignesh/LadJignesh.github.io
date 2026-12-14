import { Compass, Workflow, CodeXml } from 'lucide-react'

const services = [
  {
    icon: Compass,
    title: 'Technology strategy',
    description: 'I review your systems with the people who use them and compare the costs of buying, building or improving a tool. You get a prioritised plan and a clear first step.',
  },
  {
    icon: Workflow,
    title: 'AI & workflow automation',
    description: 'I test one task against real examples, such as finding answers in internal documents or routing incoming requests. We agree on accuracy targets and which decisions need human review.',
  },
  {
    icon: CodeXml,
    title: 'Software delivery',
    description: 'I build the application, connect it to your existing systems and roll it out with your team. I leave you with tests, monitoring and a guide to running it.',
  },
]

export default function Skills() {
  return (
    <section className="section capabilities-section" id="capabilities" aria-labelledby="capabilities-title">
      <div className="shell capabilities-layout">
        <div>
          <p className="eyebrow">Consulting services</p>
          <h2 id="capabilities-title">Where I can help</h2>
          <a className="text-link" href="#projects">See selected work ↓</a>
        </div>
        <ul className="capability-list">
          {services.map(({ icon: Icon, title, description }) => (
            <li key={title}>
              <Icon size={28} strokeWidth={1.5} aria-hidden="true" />
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
