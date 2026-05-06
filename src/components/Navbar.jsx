import { Link } from "react-router-dom"
import { useState, useEffect, useRef } from "react"

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const navRef = useRef(null)

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (navRef.current && !navRef.current.contains(event.target) && menuOpen) {
        setMenuOpen(false)
      }
    }

    const handleEscapeKey = (event) => {
      if (event.key === 'Escape' && menuOpen) {
        setMenuOpen(false)
      }
    }

    if (menuOpen) {
      document.addEventListener('mousedown', handleClickOutside)
      document.addEventListener('keydown', handleEscapeKey)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleEscapeKey)
    }
  }, [menuOpen])

  return (
    <nav className="navbar" ref={navRef}>

      <div className="logoIT">
<div className="logo">
  <img src={`${import.meta.env.BASE_URL}img/logo.jfif`} alt="Logo" />
  </div><div className="logo1">Fitness Zero KM</div>
</div>

      <button className="menu-toggle" onClick={() => setMenuOpen(prev => !prev)} aria-label="Toggle navigation menu">
        <span className="menu-icon"></span>
      </button>

      <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
        <li><Link to="/" onClick={() => setMenuOpen(false)}>Home</Link></li>
        <li><Link to="/about" onClick={() => setMenuOpen(false)}>About</Link></li>
        <li><Link to="/services" onClick={() => setMenuOpen(false)}>Services</Link></li>
        <li><Link to="/results" onClick={() => setMenuOpen(false)}>Results</Link></li>
        {/* <li><Link to="/blog" onClick={() => setMenuOpen(false)}>Blog</Link></li> */}
        <li><Link to="/contact" onClick={() => setMenuOpen(false)}>Contact</Link></li>
      </ul>

    </nav>
  )
}

export default Navbar