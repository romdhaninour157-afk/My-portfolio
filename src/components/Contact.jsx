import { Mail, GitBranch, MapPin, Send } from 'lucide-react'
import { useState } from 'react'

export default function Contact() {
  const [form, setForm] = useState({ name:'', email:'', subject:'', message:'' })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Valid email required'
    if (!form.subject.trim()) e.subject = 'Subject is required'
    if (form.message.trim().length < 10) e.message = 'Message must be at least 10 characters'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const submit = (ev) => {
    ev.preventDefault()
    if (!validate()) return
    setSent(true)
    setTimeout(() => setSent(false), 4000)
  }

  return (
    <section id="contact" className="section">
      <h2 className="section-title">Contact</h2>
      <div className="contact-grid">
        <div className="contact-info">
          <a href="mailto:romdhaninour157@gmail.com"><Mail size={18}/> romdhaninour157@gmail.com</a>
          <a href="https://github.com/romdhaninour157-afk" target="_blank" rel="noreferrer"><GitBranch size={18}/> GitHub Profile</a>
          <p><MapPin size={18}/> Sousse, Tunisia</p>
        </div>
        <form className="contact-form" onSubmit={submit} noValidate>
          <input placeholder="Full Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} aria-invalid={!!errors.name} />
          {errors.name && <span className="err">{errors.name}</span>}
          <input type="email" placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} aria-invalid={!!errors.email} />
          {errors.email && <span className="err">{errors.email}</span>}
          <input placeholder="Subject" value={form.subject} onChange={e=>setForm({...form,subject:e.target.value})} aria-invalid={!!errors.subject} />
          {errors.subject && <span className="err">{errors.subject}</span>}
          <textarea placeholder="Message" rows={5} value={form.message} onChange={e=>setForm({...form,message:e.target.value})} aria-invalid={!!errors.message} />
          {errors.message && <span className="err">{errors.message}</span>}
          <button type="submit" className="btn btn-primary"><Send size={18}/> Send Message</button>
          {sent && <p className="sent-msg">Message validated locally. No email service is configured, so it was not actually sent.</p>}
        </form>
      </div>
    </section>
  )
}