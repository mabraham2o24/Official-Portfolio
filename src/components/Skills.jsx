import { Container, Row, Col, Card, Badge } from 'react-bootstrap'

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
      'Responsive Design'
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
      'REST APIs'
    ]
  },
  {
    id: 4,
    title: 'Databases',
    icon: 'bi-database',
    skills: [
      'MongoDB Atlas',
      'SQL'
    ]
  },
  {
    id: 5,
    title: 'Development Tools & Platforms',
    icon: 'bi-tools',
    skills: [
      'Git',
      'GitHub',
      'Vercel',
      'Render',
      'Postman',
      'UptimeRobot'
    ]
  },
  {
    id: 6,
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
  return (
    <section id="skills" className="py-5">
      <Container className="py-4">

        <h2 className="fw-bold mb-3">
          Technical Skills
        </h2>

        <p className="text-secondary mb-4">
          Technologies, frameworks, and tools I have worked with
          throughout my academic, professional, and personal projects.
        </p>

        <Row className="g-4">

          {skillCategories.map((category) => (
            <Col key={category.id} md={6} lg={4}>

              <Card className="h-100 shadow-sm">
                <Card.Body className="p-4">

                  <i className={`bi ${category.icon} fs-1`}></i>

                  <Card.Title className="fw-bold mt-3 mb-3">
                    {category.title}
                  </Card.Title>

                  <div className="d-flex flex-wrap gap-2">

                    {category.skills.map((skill) => (
                      <Badge
                        key={skill}
                        bg="secondary"
                        className="p-2"
                      >
                        {skill}
                      </Badge>
                    ))}

                  </div>

                </Card.Body>
              </Card>

            </Col>
          ))}

        </Row>

      </Container>
    </section>
  )
}

export default Skills
