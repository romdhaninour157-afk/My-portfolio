import { useEffect, useState } from 'react'
import { GitBranch, Link, Download, ArrowRight } from 'lucide-react'

const titles = ['Software Engineering Student','Full-Stack Developer','AI & Machine Learning Enthusiast']

export default function Hero() {
  const [text, setText] = useState('')
  const [ti, setTi] = useState(0)
  const [del, setDel] = useState(false)

  useEffect(() => {
    const current = titles[ti]
    let timeout
    if (!del && text.length < current.length) timeout = setTimeout(() => setText(current.slice(0, text.length+1)), 90)
    else if (!del && text.length === current.length) timeout = setTimeout(() => setDel(true), 1500)
    else if (del && text.length > 0) timeout = setTimeout(() => setText(current.slice(0, text.length-1)), 45)
    else { setDel(false); setTi((ti+1)%titles.length) }
    return () => clearTimeout(timeout)
  }, [text, del, ti])

  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <p className="hero-greet">Hello, I'm</p>
        <h1>Nour El Houda Romdhani</h1>
        <h2 className="hero-title">{text}<span className="cursor">|</span></h2>
        <p className="hero-desc">
          I am a passionate Software Engineering student interested in building innovative software solutions, modern web applications, and intelligent systems.
          I enjoy solving problems, learning new technologies, and transforming ideas into practical applications.
        </p>
        <div className="hero-actions">
          <a href="#projects" className="btn btn-primary" onClick={e=>{e.preventDefault();document.getElementById('projects')?.scrollIntoView({behavior:'smooth'})}}>View My Projects <ArrowRight size={18}/></a>
          <a href="/cv.pdf" className="btn btn-outline" download><Download size={18}/> Download CV</a>
        </div>
        <div className="hero-socials">
          <a href="https://GitBranch.com/" target="_blank" rel="noreferrer" aria-label="GitBranch"><GitBranch size={22}/></a>
          <a href="https://Link.com/" target="_blank" rel="noreferrer" aria-label="Link"><Link size={22}/></a>
        </div>
      </div>
      <div className="hero-image">
        <img src="/images/profile.jpg.jpg" alt="Nour El Houda Romdhani" className="profile-img" onError={(e)=>{e.target.style.display='none';e.target.nextSibling.style.display='flex'}} />
        <div className="avatar-placeholder" style={{display:'none'}}>NR</div>
      </div>
    </section>
  )
}
