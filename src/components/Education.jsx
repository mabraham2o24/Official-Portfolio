
import { useEffect, useRef, useState } from 'react'
import { Container, Row, Col } from 'react-bootstrap'
import SectionNavigator from './SectionNavigator'

const education = [
  {
    number: '01',
    level: 'GRADUATE',
    degree: 'Master of Software Engineering',
    university: 'The Pennsylvania State University',
    location: 'Malvern, PA',
    date: 'December 2026',
    gpa: '3.78',
    honors: [],
    coursework: [
      'Project Management',
      'Requirements Engineering',
      'Quantitative Methods',
      'Software Architecture',
      'Software Testing',
      'Software Design',
      'Deep Learning'
    ]
  },
  {
    number: '02',
    level: 'UNDERGRADUATE',
    degree: 'Bachelor of Science in Computer Science',
    university: 'The Pennsylvania State University',
    location: 'Abington, PA',
    date: 'May 2024',
    gpa: '3.6',
    honors: [
      'Academic Achievement Award Scholarship',
      "Dean's List"
    ],
    coursework: [
      'Software Engineering',
      'Artificial Intelligence',
      'Machine Learning',
      'Database Design',
      'Advanced Programming',
      'Object-Oriented Programming'
    ]
  }
]

function Education() {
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
      id="education"
      ref={sectionRef}
      className={`education-section ${
        isVisible ? 'education-visible' : ''
      }`}
    >

      {/* Decorative background */}

      <div
        className="education-background"
        aria-hidden="true"
      ></div>

      <Container className="education-container">

        {/* Section heading */}

        <div className="education-heading">

          <div className="education-section-label">
            <span className="education-label-line"></span>
            03 / EDUCATION
          </div>

          <h2 className="education-title">
            Education
            <span className="education-title-dot">.</span>
          </h2>

        </div>

        {/* Education cards */}

        <Row className="g-4">

          {education.map((item, index) => (

            <Col md={6} key={item.number}>

              <article
                className="education-card"
                style={{
                  '--card-delay': `${0.15 + index * 0.2}s`
                }}
              >

                {/* Card header */}

                <div className="education-card-header">

                  <div className="education-card-icon">
                    <i
                      className="bi bi-mortarboard"
                      aria-hidden="true"
                    ></i>
                  </div>

                  <div className="education-card-label">

                    <span className="education-card-number">
                      {item.number} /
                    </span>

                    <span className="education-card-level">
                      {item.level}
                    </span>

                  </div>

                </div>

                {/* Degree information */}

                <h3 className="education-degree">
                  {item.degree}
                </h3>

                <p className="education-university">
                  {item.university}
                </p>

                <div className="education-details">

                  <div className="education-detail">
                    <i
                      className="bi bi-geo-alt"
                      aria-hidden="true"
                    ></i>
                    <span>{item.location}</span>
                  </div>

                  <div className="education-detail">
                    <i
                      className="bi bi-calendar"
                      aria-hidden="true"
                    ></i>
                    <span>{item.date}</span>
                  </div>

                </div>

                <span className="education-gpa">
                  GPA: {item.gpa}
                </span>

                <div className="education-divider"></div>

                {/* Honors and achievements */}

                {item.honors.length > 0 && (

                  <div className="education-honors">

                    <h4 className="education-subheading">
                      <i
                        className="bi bi-award"
                        aria-hidden="true"
                      ></i>
                      Honors and Achievements
                    </h4>

                    <ul className="education-honors-list">

                      {item.honors.map((honor) => (
                        <li key={honor}>{honor}</li>
                      ))}

                    </ul>

                  </div>

                )}

                {/* Relevant coursework */}

                <div className="education-coursework">

                  <h4 className="education-subheading">
                    <i
                      className="bi bi-journal-code"
                      aria-hidden="true"
                    ></i>
                    Relevant Coursework
                  </h4>

                  <ul className="education-course-tags">

                    {item.coursework.map((course) => (

                      <li
                        key={course}
                        className="education-course-tag"
                      >
                        {course}
                      </li>

                    ))}

                  </ul>

                </div>

              </article>

            </Col>

          ))}

        </Row>

        {/* Navigate to Experience section */}

        <SectionNavigator
          target="#experience"
          label="NEXT / EXPERIENCE"
        />

      </Container>

    </section>
  )
}

export default Education
