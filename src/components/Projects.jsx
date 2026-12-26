import { useState } from 'react'
import {
  Container,
  Row,
  Col,
  Card,
  Badge,
  Button,
  Modal
} from 'react-bootstrap'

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
  const [selectedProject, setSelectedProject] = useState(null)

  const handleClose = () => {
    setSelectedProject(null)
  }

  return (
    <section id="projects" className="bg-light py-5">
      <Container className="py-4">

        <h2 className="fw-bold mb-4">Projects</h2>

        <Row className="g-4">

          {projects.map((project) => (
            <Col key={project.id} md={6} lg={4}>

              <Card className="h-100 shadow-sm">
                <Card.Body className="p-4 d-flex flex-column">

                  <i className={`bi ${project.icon} fs-1 mb-3`}></i>

                  <Card.Title className="fw-bold">
                    {project.title}
                  </Card.Title>

                  <Card.Subtitle className="text-secondary mb-3">
                    {project.category}
                  </Card.Subtitle>

                  <p className="fw-semibold mb-1">
                    {project.role}
                  </p>

                  <p className="small text-secondary">
                    {project.date}
                  </p>

                  <Card.Text>
                    {project.description}
                  </Card.Text>

                  <div className="d-flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((technology) => (
                      <Badge key={technology} bg="secondary">
                        {technology}
                      </Badge>
                    ))}
                  </div>

                  <div className="mt-auto d-flex flex-wrap gap-2">

                    <Button
                      variant="dark"
                      onClick={() => setSelectedProject(project)}
                    >
                      View Details
                    </Button>

                    {project.liveDemo && (
                      <Button
                        variant="outline-dark"
                        href={project.liveDemo}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <i className="bi bi-box-arrow-up-right me-2"></i>
                        Live Demo
                      </Button>
                    )}

                  </div>

                </Card.Body>
              </Card>

            </Col>
          ))}

        </Row>

        {/* Project Details Modal */}
        <Modal
          show={selectedProject !== null}
          onHide={handleClose}
          size="lg"
          centered
        >

          {selectedProject && (
            <>
              <Modal.Header closeButton>
                <Modal.Title>
                  {selectedProject.title}
                </Modal.Title>
              </Modal.Header>

              <Modal.Body>

                <h6 className="text-secondary">
                  {selectedProject.category}
                </h6>

                <p className="fw-semibold mb-1">
                  {selectedProject.role}
                </p>

                <p className="text-secondary">
                  {selectedProject.date}
                </p>

                <p>{selectedProject.description}</p>

                <h5 className="fw-bold mt-4">
                  Key Contributions
                </h5>

                <ul>
                  {selectedProject.details.map((detail, index) => (
                    <li key={index} className="mb-2">
                      {detail}
                    </li>
                  ))}
                </ul>

                <h5 className="fw-bold mt-4">
                  Technologies & Skills
                </h5>

                <div className="d-flex flex-wrap gap-2">
                  {selectedProject.technologies.map((technology) => (
                    <Badge key={technology} bg="secondary">
                      {technology}
                    </Badge>
                  ))}
                </div>

              </Modal.Body>

              <Modal.Footer>

                {selectedProject.liveDemo && (
                  <Button
                    variant="outline-dark"
                    href={selectedProject.liveDemo}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Live Demo
                  </Button>
                )}

                <Button variant="dark" onClick={handleClose}>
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
