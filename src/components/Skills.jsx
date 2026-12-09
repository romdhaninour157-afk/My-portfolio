import { Code2, Globe, Server, Database, Wrench, Cpu } from 'lucide-react'

const groups = [
  { title:'Programming Languages', icon:<Code2 size={20}/>, items:['Java','Python','C#'] },
  { title:'Frontend', icon:<Globe size={20}/>, items:['HTML','CSS','JavaScript','React'] },
  { title:'Backend', icon:<Server size={20}/>, items:['Node.js','Spring Boot'] },
  { title:'Databases', icon:<Database size={20}/>, items:['MongoDB','PostgreSQL','MySQL'] },
  { title:'Tools', icon:<Wrench size={20}/>, items:['Git','GitHub','Docker','VS Code'] },
  { title:'Other Technologies', icon:<Cpu size={20}/>, items:['REST API','gRPC','SOAP','Machine Learning'] },
]

export default function Skills() {
  return (
    <section id="skills" className="section">
      <h2 className="section-title">Technical Skills</h2>
      <div className="skills-grid">
        {groups.map(g => (
          <div className="skill-card" key={g.title}>
            <div className="skill-head">{g.icon}<h3>{g.title}</h3></div>
            <div className="skill-tags">{g.items.map(i => <span key={i}>{i}</span>)}</div>
          </div>
        ))}
      </div>
    </section>
  )
}