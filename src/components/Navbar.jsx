import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'

const links = ['Home','About','Skills','Projects','Education','Contact']

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('Home')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id) })
    }, { rootMargin: '-40% 0px -55% 0px' })
    links.forEach(l => { const el = document.getElementById(l.toLowerCase()); if (el) obs.observe(el) })
    return () => obs.disconnect()
  }, [])

  const go = (id) => { document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); setOpen(false) }

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-logo" onClick={() => go('home')}>Nour<span>.</span></div>
      <ul className={`nav-links ${open ? 'open' : ''}`}>
        {links.map(l => (
          <li key={l}><a className={active === l ? 'active' : ''} onClick={() => go(l.toLowerCase())}>{l}</a></li>
        ))}
      </ul>
      <button className="nav-toggle" onClick={() => setOpen(!open)} aria-label="menu">
        {open ? <X size={22} /> : <Menu size={22} />}
      </button>
    </nav>
  )
}