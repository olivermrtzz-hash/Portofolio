import Link from "next/link"

const links = [
  { href: "/#projects", label: "Projects" },
  { href: "/#experience", label: "Experience" },
  { href: "/#skills", label: "Skills" },
  { href: "/#about", label: "About Me" },
]

export function EditorialNav() {
  return (
    <header className="site-nav">
      <div className="site-nav-inner">
        <Link className="site-brand" href="/" aria-label="Oliver Martinez, home">
          <span className="site-brand-name">Oliver Martinez</span>
          <span className="site-brand-role">Software Engineer</span>
        </Link>
        <div className="site-nav-actions">
          <nav className="site-nav-links" aria-label="Main navigation">
            {links.map(({ href, label }) => (
              <Link className="site-nav-link" href={href} key={href}>{label}</Link>
            ))}
          </nav>
          <Link className="site-nav-cta" href="/#contact">Contact Me</Link>
        </div>
      </div>
    </header>
  )
}
