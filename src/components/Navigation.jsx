import { useState, useEffect } from 'react'
import { Navbar, Nav, Container } from 'react-bootstrap'

import ThemeToggle from './ThemeToggle'

function Navigation() {
  const [activeSection, setActiveSection] = useState('home')
  const [expanded, setExpanded] = useState(false)

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'education', label: 'Education' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Skills' },
    { id: 'contact', label: 'Contact' }
  ]

  // Track the active section while scrolling
  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll(
        '#home, #about, #education, #experience, #projects, #skills, #contact'
      )

      let currentSection = 'home'

      sections.forEach((section) => {
        const sectionTop = section.getBoundingClientRect().top

        if (sectionTop <= 150) {
          currentSection = section.id
        }
      })

      // Highlight Contact when reaching the bottom
      if (
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 5
      ) {
        currentSection = 'contact'
      }

      setActiveSection(currentSection)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  // Handle navigation clicks
  const handleNavClick = (sectionId) => {
    setActiveSection(sectionId)
    setExpanded(false)
  }

  return (
    <Navbar
      expand="lg"
      sticky="top"
      expanded={expanded}
      onToggle={setExpanded}
      className="portfolio-navbar"
      aria-label="Main navigation"
    >
      <Container className="glass-nav-container">

        <Navbar.Brand
          href="#home"
          className="portfolio-brand"
          onClick={() => handleNavClick('home')}
        >
          Mahima Abraham
        </Navbar.Brand>

        {/* Mobile theme toggle and navigation menu */}

        <div className="mobile-nav-controls d-lg-none">

          <ThemeToggle />

          <Navbar.Toggle
            aria-controls="portfolio-navbar"
            aria-label="Toggle navigation"
            className="portfolio-toggle"
          />

        </div>

        <Navbar.Collapse id="portfolio-navbar">

          <Nav className="ms-auto portfolio-nav-links">

            {navLinks
              .filter((link) => link.id !== 'contact')
              .map((link) => (
                <Nav.Link
                  key={link.id}
                  href={`#${link.id}`}
                  active={activeSection === link.id}
                  aria-current={
                    activeSection === link.id ? 'location' : undefined
                  }
                  onClick={() => handleNavClick(link.id)}
                  className="portfolio-nav-link"
                >
                  {link.label}
                </Nav.Link>
              ))}

            {/* Desktop theme toggle */}

            <div className="desktop-theme-toggle d-none d-lg-flex">
              <ThemeToggle />
            </div>

            {/* Contact button */}

            <Nav.Link
              href="#contact"
              active={activeSection === 'contact'}
              aria-current={
                activeSection === 'contact' ? 'location' : undefined
              }
              onClick={() => handleNavClick('contact')}
              className="portfolio-nav-link nav-contact"
            >
              Contact
            </Nav.Link>

          </Nav>

        </Navbar.Collapse>

      </Container>
    </Navbar>
  )
}

export default Navigation