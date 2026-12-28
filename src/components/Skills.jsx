
import { useEffect, useRef, useState } from 'react'
import { Container, Row, Col } from 'react-bootstrap'
import SectionNavigator from './SectionNavigator'

const skillCategories = [
  {
    id: 1,
    title: 'Programming Languages',
    icon: 'bi-code-slash',
    skills: [
      'Python',
      'Java',
      'C++',
      'JavaScript',
      'SQL',
      'HTML',
      'CSS'
    ]
  },
  {
    id: 2,
    title: 'Front-End Development',
    icon: 'bi-window',
    skills: [
      'React.js',
      'Vite',
      'Bootstrap',
      'Responsive Design',
      'OpenSheetMusicDisplay'
    ]
  },
  {
    id: 3,
    title: 'Back-End Development',
    icon: 'bi-server',
    skills: [
      'Node.js',
      'Express.js',
      'Flask',
      'FastAPI',
      'REST APIs',
      'Google OAuth'
    ]
  },
  {
    id: 4,
    title: 'Databases',
    icon: 'bi-database',
    skills: [
      'MongoDB Atlas',
      'MySQL',
      'PostgreSQL',
      'SQL'
    ]
  },
  {
    id: 5,
    title: 'AI & Machine Learning',
    icon: 'bi-cpu',
    skills: [
      'TensorFlow',
      'PyTorch',
      'Keras',
      'Scikit-learn',
      'Deep Learning',
      'Computer Vision',
      'LLMs'
    ]
  },
  {
    id: 6,
    title: 'Data Analysis & Research',
    icon: 'bi-bar-chart-line',
    skills: [
      'NumPy',
      'Pandas',
      'Jupyter Notebook',
      'Data Preprocessing',
      'Data Visualization',
      'Agent Skills'
    ]
  },
  {
    id: 7,
    title: 'Software Engineering & Testing',
    icon: 'bi-clipboard-check',
    skills: [
      'Agile',
      'Scrum',
      'Requirements Engineering',
      'Software Design',
      'Software Testing',
      'Integration Testing',
      'End-to-End Testing',
      'BDD'
    ]
  },
  {
    id: 8,
    title: 'Development Tools & Platforms',
    icon: 'bi-tools',
    skills: [
      'Git',
      'GitHub',
      'VS Code',
      'Docker',
      'Vercel',
      'Render',
      'Netlify',
      'Postman',
      'UptimeRobot',
      'AWS',
      'Google Cloud'
    ]
  },
  {
    id: 9,
    title: 'Design & Productivity Tools',
    icon: 'bi-palette',
    skills: [
      'Figma',
      'Canva',
      'Microsoft Office',
      'Google Workspace',
      'Markdown',
      'LaTeX'
    ]
  }
]

function Skills() {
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
      id="skills"
      ref={sectionRef}
      className={`skills-section ${
        isVisible ? 'skills-visible' : ''
      }`}
    >

      {/* Decorative blueprint background */}

      <div
        className="skills-background"
        aria-hidden="true"
      ></div>

      <Container className="skills-container">

        {/* Section heading */}

        <div className="skills-heading">

          <div className="skills-section-label">
            <span className="skills-label-line"></span>
            06 / SKILLS
          </div>

          <h2 className="skills-title">
            Technical Skills
            <span className="skills-title-dot">.</span>
          </h2>

          <p className="skills-description">
            Technologies, frameworks, and tools I have worked with
            throughout my academic, professional, and personal projects.
          </p>

        </div>

        {/* Technical toolkit cards */}

        <Row className="g-4">

          {skillCategories.map((category, index) => (

            <Col key={category.id} md={6} lg={4}>

              <article
                className="skill-card"
                style={{
                  '--card-delay': `${0.1 + index * 0.08}s`
                }}
              >

                {/* Card header */}

                <div className="skill-card-header">

                  <div className="skill-card-icon">

                    <i
                      className={`bi ${category.icon}`}
                      aria-hidden="true"
                    ></i>

                  </div>

                  <div className="skill-card-metadata">

                    <span
                      className="skill-card-number"
                      aria-hidden="true"
                    >
                      {String(category.id).padStart(2, '0')} /
                    </span>

                    <span className="skill-card-count">
                      {String(category.skills.length).padStart(2, '0')}
                      {' '}SKILLS
                    </span>

                  </div>

                </div>

                {/* Category title */}

                <h3 className="skill-card-title">
                  {category.title}
                </h3>

                <div className="skill-card-divider"></div>

                {/* Individual skill tags */}

                <div className="skill-tags">

                  {category.skills.map((skill) => (

                    <span
                      key={skill}
                      className="skill-tag"
                    >
                      {skill}
                    </span>

                  ))}

                </div>

              </article>

            </Col>

          ))}

        </Row>

        {/* Navigate to Contact section */}

        <SectionNavigator
          target="#contact"
          label="NEXT / CONTACT"
        />

      </Container>

    </section>
  )
}

export default Skills
