import { useState } from 'react'
import { ExternalLink, GitBranch, X } from 'lucide-react'

const projects = [
  { title:'GreenMind', status:'Completed', desc:'An intelligent agricultural platform designed to help farmers monitor agricultural fields and improve decision-making using connected technologies and artificial intelligence.', tech:['React','Node.js','MongoDB','TensorFlow.js','JWT','Recharts'], features:['Agricultural field management.','Sensor data monitoring.','AI-based plant analysis.','Interactive dashboard.','AI agricultural assistant.'] },
  { title:'TicketFlow', status:'Completed', desc:'A distributed ticket booking system based on Service-Oriented Architecture and microservices.', tech:['Java','Spring Boot','REST','gRPC','SOAP','Redis','PostgreSQL','Docker'], features:['Event management.','Seat inventory management.','Pricing service.','Payment service.','Communication between services.'] },
  { title:'Car Price Prediction', status:'Completed', desc:'A Machine Learning project that predicts used car prices based on vehicle characteristics.', tech:['Python','Pandas','NumPy','Scikit-learn','Matplotlib'], features:['Data preprocessing.','Exploratory Data Analysis.','Model training.','Model comparison.','Price prediction.'] },
  { title:'SafeWalk', status:'In Development', desc:'An Android application concept designed to support safer journeys.', tech:['Android Studio','Java/Kotlin','Firebase'], features:['Project in development. Unfinished features are not yet implemented.'] },
]

export default function Projects() {
  const [sel, setSel] = useState(null)
  return (
    <section id="projects" className="section">
      <h2 className="section-title">Featured Projects</h2>
      <div className="projects-grid">
        {projects.map(p => (
          <div className="project-card" key={p.title}>
            <div className="project-head">
              <h3>{p.title}</h3>
              <span className={`badge ${p.status==='Completed'?'done':'dev'}`}>{p.status}</span>
            </div>
            <p>{p.desc}</p>
            <div className="tech-tags">{p.tech.map(t => <span key={t}>{t}</span>)}</div>
            <div className="project-actions">
              <button className="btn btn-sm" onClick={() => setSel(p)}>View Details</button>
              <a className="btn btn-sm btn-outline" href="https://GitBranch.com/" target="_blank" rel="noreferrer"><GitBranch size={16}/> GitBranch</a>
            </div>
          </div>
        ))}
      </div>
      {sel && (
        <div className="modal-overlay" onClick={() => setSel(null)}>
          <div className="modal" onClick={e=>e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSel(null)}><X size={20}/></button>
            <h3>{sel.title}</h3>
            <span className={`badge ${sel.status==='Completed'?'done':'dev'}`}>{sel.status}</span>
            <p>{sel.desc}</p>
            <h4>Technologies</h4>
            <div className="tech-tags">{sel.tech.map(t => <span key={t}>{t}</span>)}</div>
            <h4>Features</h4>
            <ul>{sel.features.map(f => <li key={f}>{f}</li>)}</ul>
            <a className="btn btn-primary" href="https://GitBranch.com/" target="_blank" rel="noreferrer"><GitBranch size={16}/> GitBranch Repository <ExternalLink size={14}/></a>
          </div>
        </div>
      )}
    </section>
  )
}
