
import { useEffect, useRef, useState } from 'react'
import { Container, Row, Col, Button } from 'react-bootstrap'
import ResumeViewer from './ResumeViewer'

const contactMethods = [
  {
    id: 1,
    title: 'Email',
    icon: 'bi-envelope',
    description: 'mahima200016@gmail.com',
    buttonText: 'Send Email',
    buttonIcon: 'bi-arrow-up-right',
    href: 'mailto:mahima200016@gmail.com'
  },
  {
    id: 2,
    title: 'LinkedIn',
    icon: 'bi-linkedin',
    description: 'Connect with me professionally.',
    buttonText: 'View Profile',
    buttonIcon: 'bi-arrow-up-right',
    href: 'https://www.linkedin.com/in/mahima-abraham-98a23b359',
    external: true
  },
  {
    id: 3,
    title: 'Resume',
    icon: 'bi-file-earmark-person',
    description: 'View or download a copy of my professional resume.',
    href: '/resume.pdf',
    isResume: true
  }
]

function Contact() {
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)
  const [showResume, setShowResume] = useState(false)

  // Reveal the section when it enters the viewport
  useEffect(() => {
    const section = sectionRef.current

    if (!section) return

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    if (reducedMotion || !('IntersectionObserver' in window)) {
      setIsVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.unobserve(section)
        }
      },
      {
        threshold: 0.1
      }
    )

    observer.observe(section)

    return () => observer.disconnect()
  }, [])

  return (
    <>

      {/* Contact Section */}

      <section
        id="contact"
        ref={sectionRef}
        className={`contact-section ${
          isVisible ? 'contact-visible' : ''
        }`}
      >

        {/* Decorative blueprint background */}

        <div
          className="contact-background"
          aria-hidden="true"
        ></div>

        <Container className="contact-container">

          {/* Section heading */}

          <div className="contact-heading">

            <div className="contact-section-label">

              <span className="contact-label-line"></span>

              07 / CONTACT

              <span className="contact-label-line"></span>

            </div>

            <h2 className="contact-title">
              Let's Connect
              <span className="contact-title-dot">.</span>
            </h2>

            {/* Availability indicator */}

            <div className="contact-availability">

              <span
                className="availability-dot"
                aria-hidden="true"
              ></span>

              <span>Open to full-time opportunities</span>

            </div>

            <p className="contact-description">
              I am currently seeking full-time opportunities and
              am always open to connecting, collaborating, and
              discussing new opportunities.
            </p>

          </div>

          {/* Contact cards */}

          <Row className="g-4 justify-content-center">

            {contactMethods.map((method, index) => (

              <Col key={method.id} md={6} lg={4}>

                <article
                  className="contact-card"
                  style={{
                    '--card-delay': `${0.15 + index * 0.15}s`
                  }}
                >

                  {/* Card number */}

                  <span
                    className="contact-card-number"
                    aria-hidden="true"
                  >
                    {String(method.id).padStart(2, '0')} /
                  </span>

                  {/* Contact icon */}

                  <div className="contact-card-icon">

                    <i
                      className={`bi ${method.icon}`}
                      aria-hidden="true"
                    ></i>

                  </div>

                  {/* Contact information */}

                  <h3 className="contact-card-title">
                    {method.title}
                  </h3>

                  <p className="contact-card-description">
                    {method.description}
                  </p>

                  {/* Contact actions */}

                  <div className="contact-card-actions">

                    {method.isResume ? (

                      <>

                        {/* View Resume */}

                        <Button
                          variant="dark"
                          onClick={() => setShowResume(true)}
                          className="contact-button"
                          aria-haspopup="dialog"
                        >

                          <span>View Resume</span>

                          <i
                            className="bi bi-eye"
                            aria-hidden="true"
                          ></i>

                        </Button>

                        {/* Download Resume */}

                        <Button
                          variant="outline-dark"
                          href={method.href}
                          download="Mahima_Abraham_Resume.pdf"
                          className="contact-button contact-button-outline"
                        >

                          <span>Download Resume</span>

                          <i
                            className="bi bi-download"
                            aria-hidden="true"
                          ></i>

                        </Button>

                      </>

                    ) : (

                      /* Email and LinkedIn actions */

                      <Button
                        variant="dark"
                        href={method.href}
                        target={
                          method.external ? '_blank' : undefined
                        }
                        rel={
                          method.external
                            ? 'noopener noreferrer'
                            : undefined
                        }
                        className="contact-button"
                      >

                        <span>{method.buttonText}</span>

                        <i
                          className={`bi ${method.buttonIcon}`}
                          aria-hidden="true"
                        ></i>

                      </Button>

                    )}

                  </div>

                </article>

              </Col>

            ))}

          </Row>

          {/* Back to Top */}

          <div className="contact-bottom-navigation">

            <a
              href="#home"
              className="back-to-top"
              aria-label="Back to top of portfolio"
            >

              <span className="back-to-top-icon">

                <i
                  className="bi bi-arrow-up"
                  aria-hidden="true"
                ></i>

              </span>

              <span>BACK TO TOP</span>

            </a>

          </div>

        </Container>

      </section>

      {/* Portfolio Footer */}

      <footer className="portfolio-footer">

        <div
          className="footer-background"
          aria-hidden="true"
        ></div>

        <Container className="footer-container">

          <div className="footer-main">

            {/* Footer identity */}

            <div className="footer-identity">

              <a href="#home" className="footer-brand">

                Mahima Abraham
                <span className="footer-brand-dot">.</span>

              </a>

              <p className="footer-role">
                Software Engineer | Developer | Researcher
              </p>

            </div>

            {/* Footer contact links */}

            <div className="footer-social-links">

              <a
                href="mailto:mahima200016@gmail.com"
                className="footer-social-link"
                aria-label="Email"
              >

                <i
                  className="bi bi-envelope"
                  aria-hidden="true"
                ></i>

              </a>

              <a
                href="https://www.linkedin.com/in/mahima-abraham-98a23b359"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-link"
                aria-label="LinkedIn"
              >

                <i
                  className="bi bi-linkedin"
                  aria-hidden="true"
                ></i>

              </a>

              {/* Open Resume Viewer from Footer */}

              <button
                type="button"
                onClick={() => setShowResume(true)}
                className="footer-social-link footer-resume-button"
                aria-label="View Resume"
                aria-haspopup="dialog"
                title="View Resume"
              >

                <i
                  className="bi bi-file-earmark-text"
                  aria-hidden="true"
                ></i>

              </button>

            </div>

          </div>

          <div className="footer-divider"></div>

          {/* Copyright and development credit */}

          <div className="footer-bottom">

            <p className="footer-copyright">
              © {new Date().getFullYear()} Mahima Abraham.
              All rights reserved.
            </p>

            <p className="footer-credit">

              <i
                className="bi bi-code-slash"
                aria-hidden="true"
              ></i>

              Designed & Developed by Mahima Abraham

            </p>

          </div>

        </Container>

      </footer>

      {/* Shared Resume Viewer for Contact and Footer */}

      <ResumeViewer
        show={showResume}
        onHide={() => setShowResume(false)}
      />

    </>
  )
}

export default Contact
