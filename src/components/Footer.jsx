import { GitBranch, Link } from 'lucide-react'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <div>
        <h3>Nour El Houda Romdhani</h3>
        <p>Software Engineering Student</p>
      </div>
      <div className="footer-socials">
        <a href="https://github.com/" target="_blank" rel="noreferrer"><GitBranch size={20}/></a>
        <a href="https://linkedin.com/" target="_blank" rel="noreferrer"><Link size={20}/></a>
      </div>
      <p className="copyright">© {year} Nour El Houda Romdhani. All rights reserved.</p>
    </footer>
  )
}