
import { useState, useEffect } from 'react'
import { Container, Row, Col, Button } from 'react-bootstrap'
import ResumeViewer from './ResumeViewer'

const roles = [
  'Software Engineer',
  'Developer',
  'Researcher'
]

function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [typedText, setTypedText] = useState(roles[0])
  const [isDeleting, setIsDeleting] = useState(false)

  const [showResume, setShowResume] = useState(false)

  const [reducedMotion, setReducedMotion] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )

  // Respect reduced motion preferences
  useEffect(() => {
    const mediaQuery = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    )

    const handleChange = (event) => {
      setReducedMotion(event.matches)
    }

    mediaQuery.addEventListener('change', handleChange)

    return () => {
      mediaQuery.removeEventListener('change', handleChange)
    }
  }, [])

  // Typing animation for professional roles
  useEffect(() => {
    if (reducedMotion) return

    const currentRole = roles[roleIndex]
    let timeout

    if (!isDeleting && typedText === currentRole) {
      timeout = setTimeout(() => {
        setIsDeleting(true)
      }, 2000)
    } else if (isDeleting && typedText === '') {
      timeout = setTimeout(() => {
        setIsDeleting(false)
        setRoleIndex((previousIndex) =>
          (previousIndex + 1) % roles.length
        )
      }, 300)
    } else {
      timeout = setTimeout(() => {
        setTypedText(
          currentRole.substring(
            0,
            typedText.length + (isDeleting ? -1 : 1)
          )
        )
      }, isDeleting ? 45 : 85)
    }

    return () => clearTimeout(timeout)
  }, [typedText, isDeleting, roleIndex, reducedMotion])

  // Interactive mouse spotlight
  const handleMouseMove = (event) => {
    if (reducedMotion || event.pointerType !== 'mouse') return

    const hero = event.currentTarget
    const rect = hero.getBoundingClientRect()

    hero.style.setProperty(
      '--mouse-x',
      `${event.clientX - rect.left}px`
    )

    hero.style.setProperty(
      '--mouse-y',
      `${event.clientY - rect.top}px`
    )
  }

  // Reset spotlight when the mouse leaves
  const handleMouseLeave = (event) => {
    event.currentTarget.style.setProperty('--mouse-x', '75%')
    event.currentTarget.style.setProperty('--mouse-y', '45%')
  }

  return (
    <>
      <section
        id="home"
        className="hero-section"
        onPointerMove={handleMouseMove}
        onPointerLeave={handleMouseLeave}
      >

        {/* Decorative background */}

        <div className="hero-grid" aria-hidden="true"></div>
        <div className="hero-spotlight" aria-hidden="true"></div>

        {/* Blueprint decorative markers */}

        <span
          className="hero-marker marker-top-left"
          aria-hidden="true"
        >
          +
        </span>

        <span
          className="hero-marker marker-top-right"
          aria-hidden="true"
        >
          +
        </span>

        <span
          className="hero-marker marker-bottom-left"
          aria-hidden="true"
        >
          +
        </span>

        <span
          className="hero-marker marker-bottom-right"
          aria-hidden="true"
        >
          +
        </span>

        {/* Main hero content */}

        <Container className="hero-container">

          <Row className="align-items-center">

            <Col lg={10} xl={9}>

              <div className="hero-content">

                <div className="hero-section-label hero-reveal reveal-1">
                  <span className="hero-label-line"></span>
                  01 / INTRODUCTION
                </div>

                <p className="hero-greeting hero-reveal reveal-2">
                  Hello, I'm
                </p>

                <h1 className="hero-name hero-reveal reveal-3">
                  Mahima Abraham
                  <span className="hero-name-dot">.</span>
                </h1>

                {/* Animated professional roles */}

                <h2 className="hero-role hero-reveal reveal-4">

                  <span className="visually-hidden">
                    Software Engineer, Developer, Researcher
                  </span>

                  <span aria-hidden="true">
                    {reducedMotion
                      ? roles.join(' | ')
                      : typedText}
                  </span>

                  {!reducedMotion && (
                    <span
                      className="typing-cursor"
                      aria-hidden="true"
                    >
                      |
                    </span>
                  )}

                </h2>

                {/* Introduction */}

                <p className="hero-description hero-reveal reveal-5">
                  Passionate about software development, artificial
                  intelligence, research, and innovative technology.
                  I enjoy building user-friendly applications and
                  solving real-world problems through technology.
                </p>

                {/* Action buttons */}

                <div className="hero-buttons hero-reveal reveal-6">

                  <Button
                    variant="dark"
                    href="#projects"
                    className="hero-button hero-button-primary"
                  >
                    <i
                      className="bi bi-code-slash me-2"
                      aria-hidden="true"
                    ></i>
                    View Projects
                  </Button>

                  {/* Open Resume Viewer */}

                  <Button
                    variant="outline-dark"
                    onClick={() => setShowResume(true)}
                    className="hero-button hero-button-secondary"
                    aria-haspopup="dialog"
                  >
                    <i
                      className="bi bi-file-earmark-text me-2"
                      aria-hidden="true"
                    ></i>
                    View Resume
                  </Button>

                  <Button
                    variant="outline-dark"
                    href="#contact"
                    className="hero-button hero-button-secondary"
                  >
                    <i
                      className="bi bi-envelope me-2"
                      aria-hidden="true"
                    ></i>
                    Contact Me
                  </Button>

                </div>

              </div>

            </Col>

          </Row>

        </Container>

        {/* Scroll indicator */}

        <a
          href="#about"
          className="hero-scroll-indicator"
          aria-label="Scroll to About section"
        >
          <div className="scroll-mouse" aria-hidden="true">
            <span className="scroll-wheel"></span>
          </div>

          <span>SCROLL TO EXPLORE</span>

          <i
            className="bi bi-chevron-down"
            aria-hidden="true"
          ></i>
        </a>

      </section>

      {/* Resume Viewer Modal */}

      <ResumeViewer
        show={showResume}
        onHide={() => setShowResume(false)}
      />

    </>
  )
}

export default Hero
