
import { useEffect, useRef, useState } from 'react'
import {
  Container,
  Row,
  Col,
  Button,
  Modal
} from 'react-bootstrap'
import SectionNavigator from './SectionNavigator'

const projects = [
  {
    id: 1,
    title: 'Virtual Music Instructor',
    category: 'Graduate Capstone Project',
    role: 'Front-End Developer',
    date: 'Aug 2026 – Dec 2026',
    icon: 'bi-music-note-beamed',

    description:
      'An interactive web-based music practice application that analyzes musical performances and provides detailed performance feedback.',

    technologies: [
      'React',
      'FastAPI',
      'REST APIs',
      'MusicXML',
      'OpenSheetMusicDisplay',
      'AI'
    ],

    details: [
      'Developed React-based interfaces for score uploads, measure selection, performance recording, and audio uploads.',
      'Integrated FastAPI REST endpoints for score processing, performance analysis, and AI-generated feedback.',
      'Implemented interactive MusicXML sheet music using OpenSheetMusicDisplay (OSMD), with color-coded pitch, timing, and duration errors.',
      'Built practice history and session detail views to retrieve performance metrics, annotated scores, and AI feedback.',
      'Conducted functional, integration, end-to-end, and network-condition testing to validate workflows and identify defects.',
      'Collaborated across four Agile sprints and contributed to technical documentation, testing reports, and final deliverables.'
    ],

    liveDemo: null
  },

  {
    id: 2,
    title: 'What To-Do Web App',
    category: 'Course & Independent Project',
    role: 'Full-Stack Developer',
    date: 'Sep 2025 – Present',
    icon: 'bi-list-task',

    description:
      'A full-stack task management application that helps users organize their tasks, manage priorities, and track deadlines.',

    technologies: [
      'React',
      'Node.js',
      'Express',
      'MongoDB Atlas',
      'Google OAuth',
      'Vercel',
      'Render'
    ],

    details: [
      'Developed and deployed a full-stack task management application using React, Node.js, Express, and MongoDB Atlas.',
      'Integrated Google OAuth for secure authentication and session-based access control.',
      'Built features including task prioritization, due dates, dark mode, and calendar tracking.',
      'Deployed using Vercel and Render and improved reliability through debugging and uptime monitoring.'
    ],

    liveDemo: 'https://to-do-web-app-swart.vercel.app/'
  },

  {
    id: 3,
    title: 'Smart Home System',
    category: 'Capstone Project',
    role: 'Front-End Developer',
    date: 'Jan 2024 – Present',
    icon: 'bi-house-door',

    description:
      'A Raspberry Pi-based smart home system developed collaboratively with a focus on front-end usability and design.',

    technologies: [
      'Raspberry Pi',
      'Web Development',
      'Front-End Design',
      'Team Collaboration'
    ],

    details: [
      'Collaborated with a 15-member team to develop a Raspberry Pi-based smart home system.',
      'Led front-end website development, focusing on usability and design.',
      'Managed documentation and ensured deliverables met project standards.'
    ],

    liveDemo: null
  }
]

function Projects() {
  const sectionRef = useRef(null)

  const [isVisible, setIsVisible] = useState(false)
  const [selectedProject, setSelectedProject] = useState(null)

  const handleClose = () => {
    setSelectedProject(null)
  }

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
      id="projects"
      ref={sectionRef}
      className={`projects-section ${
        isVisible ? 'projects-visible' : ''
      }`}
    >

      {/* Decorative section background */}

      <div
        className="projects-background"
        aria-hidden="true"
      ></div>

      <Container className="projects-container">

        {/* Section heading */}

        <div className="projects-heading">

          <div className="projects-section-label">
            <span className="projects-label-line"></span>
            05 / PROJECTS
          </div>

          <h2 className="projects-title">
            Projects
            <span className="projects-title-dot">.</span>
          </h2>

        </div>

        {/* Project cards */}

        <Row className="g-4">

          {projects.map((project, index) => (

            <Col key={project.id} md={6} lg={4}>

              <article
                className="project-card"
                style={{
                  '--card-delay': `${0.15 + index * 0.15}s`
                }}
              >

                {/* Blueprint project header */}

                <div className="project-blueprint">

                  <div
                    className="project-blueprint-grid"
                    aria-hidden="true"
                  ></div>

                  <span className="project-number">
                    PROJECT / {String(project.id).padStart(2, '0')}
                  </span>

                  <span
                    className="project-marker project-marker-top"
                    aria-hidden="true"
                  >
                    +
                  </span>

                  <span
                    className="project-marker project-marker-bottom"
                    aria-hidden="true"
                  >
                    +
                  </span>

                  <div
                    className="project-orbit"
                    aria-hidden="true"
                  ></div>

                  <div
                    className="project-orbit-inner"
                    aria-hidden="true"
                  ></div>

                  <div className="project-icon">

                    <i
                      className={`bi ${project.icon}`}
                      aria-hidden="true"
                    ></i>

                  </div>

                  <span
                    className="project-system-label"
                    aria-hidden="true"
                  >
                    {String(project.id).padStart(2, '0')} / SYSTEM
                  </span>

                </div>

                {/* Project content */}

                <div className="project-content">

                  <h3 className="project-title">
                    {project.title}
                  </h3>

                  <p className="project-category">
                    {project.category}
                  </p>

                  <div className="project-divider"></div>

                  {/* Role and date */}

                  <div className="project-metadata">

                    <div className="project-role">

                      <i
                        className="bi bi-person-workspace"
                        aria-hidden="true"
                      ></i>

                      <span>{project.role}</span>

                    </div>

                    <div className="project-date">

                      <i
                        className="bi bi-calendar"
                        aria-hidden="true"
                      ></i>

                      <span>{project.date}</span>

                    </div>

                  </div>

                  {/* Description */}

                  <p className="project-description">
                    {project.description}
                  </p>

                  {/* Technologies */}

                  <div className="project-technologies">

                    {project.technologies.map((technology) => (

                      <span
                        key={technology}
                        className="project-tech-tag"
                      >
                        {technology}
                      </span>

                    ))}

                  </div>

                  {/* Project actions */}

                  <div className="project-actions">

                    <Button
                      variant="dark"
                      className="project-button project-button-primary"
                      onClick={() => setSelectedProject(project)}
                    >

                      View Details

                      <i
                        className="bi bi-arrow-up-right"
                        aria-hidden="true"
                      ></i>

                    </Button>

                    {project.liveDemo && (

                      <Button
                        variant="outline-dark"
                        className="project-button project-button-secondary"
                        href={project.liveDemo}
                        target="_blank"
                        rel="noopener noreferrer"
                      >

                        <i
                          className="bi bi-box-arrow-up-right"
                          aria-hidden="true"
                        ></i>

                        Live Demo

                      </Button>

                    )}

                  </div>

                </div>

              </article>

            </Col>

          ))}

        </Row>

        {/* Navigate to Skills section */}

        <SectionNavigator
          target="#skills"
          label="NEXT / SKILLS"
        />

        {/* Project Details Modal */}

        <Modal
          show={selectedProject !== null}
          onHide={handleClose}
          size="lg"
          centered
          scrollable
          className="project-details-modal"
          aria-labelledby="project-modal-title"
        >

          {selectedProject && (

            <>

              <Modal.Header closeButton>

                <div className="project-modal-heading">

                  <div className="project-modal-icon">

                    <i
                      className={`bi ${selectedProject.icon}`}
                      aria-hidden="true"
                    ></i>

                  </div>

                  <div>

                    <div className="project-modal-label">
                      PROJECT / {String(selectedProject.id).padStart(2, '0')}
                    </div>

                    <Modal.Title id="project-modal-title">
                      {selectedProject.title}
                    </Modal.Title>

                  </div>

                </div>

              </Modal.Header>

              <Modal.Body>

                <p className="project-modal-category">
                  {selectedProject.category}
                </p>

                <div className="project-modal-metadata">

                  <div className="project-role">

                    <i
                      className="bi bi-person-workspace"
                      aria-hidden="true"
                    ></i>

                    <span>{selectedProject.role}</span>

                  </div>

                  <div className="project-date">

                    <i
                      className="bi bi-calendar"
                      aria-hidden="true"
                    ></i>

                    <span>{selectedProject.date}</span>

                  </div>

                </div>

                <p className="project-modal-description">
                  {selectedProject.description}
                </p>

                <div className="project-divider"></div>

                {/* Key contributions */}

                <h3 className="project-modal-subheading">

                  <i
                    className="bi bi-code-slash"
                    aria-hidden="true"
                  ></i>

                  Key Contributions

                </h3>

                <ul className="project-modal-contributions">

                  {selectedProject.details.map((detail) => (

                    <li key={detail}>

                      <i
                        className="bi bi-chevron-right"
                        aria-hidden="true"
                      ></i>

                      <span>{detail}</span>

                    </li>

                  ))}

                </ul>

                {/* Technologies and skills */}

                <h3 className="project-modal-subheading">

                  <i
                    className="bi bi-layers"
                    aria-hidden="true"
                  ></i>

                  Technologies & Skills

                </h3>

                <div className="project-technologies">

                  {selectedProject.technologies.map((technology) => (

                    <span
                      key={technology}
                      className="project-tech-tag"
                    >
                      {technology}
                    </span>

                  ))}

                </div>

              </Modal.Body>

              <Modal.Footer>

                {selectedProject.liveDemo && (

                  <Button
                    variant="outline-dark"
                    className="project-button project-button-secondary"
                    href={selectedProject.liveDemo}
                    target="_blank"
                    rel="noopener noreferrer"
                  >

                    <i
                      className="bi bi-box-arrow-up-right"
                      aria-hidden="true"
                    ></i>

                    Live Demo

                  </Button>

                )}

                <Button
                  variant="dark"
                  className="project-button project-button-primary"
                  onClick={handleClose}
                >
                  Close
                </Button>

              </Modal.Footer>

            </>

          )}

        </Modal>

      </Container>

    </section>
  )
}

export default Projects
