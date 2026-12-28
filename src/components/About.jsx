
import { useEffect, useRef, useState } from 'react'
import { Container, Row, Col } from 'react-bootstrap'
import SectionNavigator from './SectionNavigator'

const interests = [
  {
    number: '01',
    icon: 'bi-code-slash',
    title: 'Software Engineering',
    description:
      'Software design, front-end and full-stack development, and software testing.'
  },
  {
    number: '02',
    icon: 'bi-cpu',
    title: 'AI & Research',
    description:
      'Artificial intelligence, requirements engineering, and research-driven innovation.'
  },
  {
    number: '03',
    icon: 'bi-lightbulb',
    title: 'Continuous Learning',
    description:
      'Exploring emerging technologies, learning new frameworks, and solving real-world problems.'
  }
]

function About() {
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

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
    <section
      id="about"
      ref={sectionRef}
      className={`about-section ${
        isVisible ? 'about-visible' : ''
      }`}
    >

      {/* Decorative background */}

      <div
        className="about-background"
        aria-hidden="true"
      ></div>

      <Container className="about-container">

        {/* Section heading */}

        <div className="about-heading about-reveal">

          <div className="about-section-label">
            <span className="about-label-line"></span>
            02 / ABOUT
          </div>

          <h2 className="about-title">
            About Me
            <span className="about-title-dot">.</span>
          </h2>

        </div>

        <Row className="align-items-start g-5">

          {/* Personal introduction */}

          <Col lg={7}>

            <div className="about-text about-reveal">

              <p>
                I am a software engineering graduate from The
                Pennsylvania State University, with a Master's
                degree in Software Engineering and a Bachelor's
                degree in Computer Science.
              </p>

              <p>
                My background includes front-end and full-stack
                development, software testing, requirements
                engineering, artificial intelligence, and
                research. Through my academic projects and
                research positions, I have gained experience
                developing interactive web applications,
                collaborating with development teams, and
                solving real-world problems.
              </p>

              <p>
                I am particularly interested in web development,
                software design, and emerging technologies.
                I enjoy learning new tools and frameworks,
                improving my technical skills, and creating
                applications that provide meaningful and
                user-friendly experiences.
              </p>

              <p>
                Outside of technology, I enjoy sports and reading.
                I am currently seeking full-time opportunities
                where I can apply my technical knowledge,
                creativity, and problem-solving skills while
                continuing to grow professionally.
              </p>

            </div>

          </Col>

          {/* Professional interest cards */}

          <Col lg={5}>

            <div className="about-interests">

              {interests.map((interest, index) => (

                <article
                  key={interest.number}
                  className="about-interest-card about-reveal"
                  style={{
                    '--card-delay': `${0.2 + index * 0.15}s`
                  }}
                >

                  <div className="about-card-header">

                    <div className="about-card-icon">
                      <i
                        className={`bi ${interest.icon}`}
                        aria-hidden="true"
                      ></i>
                    </div>

                    <span
                      className="about-card-number"
                      aria-hidden="true"
                    >
                      {interest.number} /
                    </span>

                  </div>

                  <h3 className="about-card-title">
                    {interest.title}
                  </h3>

                  <p className="about-card-description">
                    {interest.description}
                  </p>

                </article>

              ))}

            </div>

          </Col>

        </Row>

        {/* Navigate to Education section */}

        <SectionNavigator
          target="#education"
          label="NEXT / EDUCATION"
        />

      </Container>

    </section>
  )
}

export default About
