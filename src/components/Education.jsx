import { Container, Row, Col, Card, Badge } from 'react-bootstrap'

function Education() {
  return (
    <section id="education" className="bg-light py-5">
      <Container className="py-4">

        <h2 className="fw-bold mb-4">Education</h2>

        <Row className="g-4">

          {/* Master's Degree */}
          <Col md={6}>
            <Card className="h-100 shadow-sm">
              <Card.Body className="p-4">

                <i className="bi bi-mortarboard fs-1"></i>

                <Card.Title className="fw-bold mt-3">
                  Master of Software Engineering
                </Card.Title>

                <Card.Subtitle className="text-secondary mb-3">
                  The Pennsylvania State University
                </Card.Subtitle>

                <p className="mb-2">
                  <i className="bi bi-geo-alt me-2"></i>
                  Malvern, PA
                </p>

                <p className="mb-2">
                  <i className="bi bi-calendar me-2"></i>
                  December 2026
                </p>

                <Badge bg="dark" className="mb-3">
                  GPA: 3.78
                </Badge>

                <h6 className="fw-bold">Relevant Coursework</h6>

                <ul className="mb-0">
                  <li>Project Management</li>
                  <li>Requirements Engineering</li>
                  <li>Quantitative Methods</li>
                  <li>Software Architecture</li>
                  <li>Software Testing</li>
                  <li>Software Design</li>
                  <li>Deep Learning</li>
                </ul>

              </Card.Body>
            </Card>
          </Col>

          {/* Bachelor's Degree */}
          <Col md={6}>
            <Card className="h-100 shadow-sm">
              <Card.Body className="p-4">

                <i className="bi bi-mortarboard fs-1"></i>

                <Card.Title className="fw-bold mt-3">
                  Bachelor of Science in Computer Science
                </Card.Title>

                <Card.Subtitle className="text-secondary mb-3">
                  The Pennsylvania State University
                </Card.Subtitle>

                <p className="mb-2">
                  <i className="bi bi-geo-alt me-2"></i>
                  Abington, PA
                </p>

                <p className="mb-2">
                  <i className="bi bi-calendar me-2"></i>
                  May 2024
                </p>

                <Badge bg="dark" className="mb-3">
                  GPA: 3.6
                </Badge>

                <h6 className="fw-bold">Honors and Achievements</h6>

                <ul>
                  <li>Academic Achievement Award Scholarship</li>
                  <li>Dean's List</li>
                </ul>

                <h6 className="fw-bold">Relevant Coursework</h6>

                <ul className="mb-0">
                  <li>Software Engineering</li>
                  <li>Artificial Intelligence</li>
                  <li>Machine Learning</li>
                  <li>Database Design</li>
                  <li>Advanced Programming</li>
                  <li>Object-Oriented Programming</li>
                </ul>

              </Card.Body>
            </Card>
          </Col>

        </Row>
      </Container>
    </section>
  )
}

export default Education
