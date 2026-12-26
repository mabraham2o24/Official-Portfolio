import { Container, Row, Col, Card, Button } from 'react-bootstrap'

function Contact() {
  return (
    <>
      <section id="contact" className="bg-light py-5">
        <Container className="py-4">

          <h2 className="fw-bold mb-3 text-center">
            Get in Touch
          </h2>

          <p className="text-secondary text-center mb-5">
            I am currently seeking full-time opportunities and
            am always open to connecting, collaborating, and
            discussing new opportunities.
          </p>

          <Row className="g-4 justify-content-center">

            {/* Email */}
            <Col md={6} lg={4}>
              <Card className="h-100 shadow-sm text-center">
                <Card.Body className="p-4 d-flex flex-column">

                  <i className="bi bi-envelope fs-1 mb-3"></i>

                  <Card.Title className="fw-bold">
                    Email
                  </Card.Title>

                  <Card.Text className="text-break">
                    mahima200016@gmail.com
                  </Card.Text>

                  <Button
                    variant="dark"
                    href="mailto:mahima200016@gmail.com"
                    className="mt-auto"
                  >
                    Send Email
                  </Button>

                </Card.Body>
              </Card>
            </Col>

            {/* LinkedIn */}
            <Col md={6} lg={4}>
              <Card className="h-100 shadow-sm text-center">
                <Card.Body className="p-4 d-flex flex-column">

                  <i className="bi bi-linkedin fs-1 mb-3"></i>

                  <Card.Title className="fw-bold">
                    LinkedIn
                  </Card.Title>

                  <Card.Text>
                    Connect with me professionally.
                  </Card.Text>

                  <Button
                    variant="dark"
                    href="https://www.linkedin.com/in/mahima-abraham-98a23b359"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto"
                  >
                    View Profile
                  </Button>

                </Card.Body>
              </Card>
            </Col>

            {/* Resume */}
            <Col md={6} lg={4}>
              <Card className="h-100 shadow-sm text-center">
                <Card.Body className="p-4 d-flex flex-column">

                  <i className="bi bi-file-earmark-person fs-1 mb-3"></i>

                  <Card.Title className="fw-bold">
                    Resume
                  </Card.Title>

                  <Card.Text>
                    Download a copy of my professional resume.
                  </Card.Text>

                  <Button
                    variant="dark"
                    href="/resume.pdf"
                    download
                    className="mt-auto"
                  >
                    Download Resume
                  </Button>

                </Card.Body>
              </Card>
            </Col>

          </Row>

        </Container>
      </section>

      {/* Footer */}
      <footer className="bg-dark text-white py-4">
        <Container className="text-center">

          <h5 className="fw-bold">
            Mahima Abraham
          </h5>

          <p className="small text-white-50 mb-3">
            Software Engineer | Developer | Researcher
          </p>

          <div className="d-flex justify-content-center gap-4 mb-3">

            <a
              href="mailto:mahima200016@gmail.com"
              className="text-white fs-5"
              aria-label="Email"
            >
              <i className="bi bi-envelope"></i>
            </a>

            <a
              href="https://www.linkedin.com/in/mahima-abraham-98a23b359"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white fs-5"
              aria-label="LinkedIn"
            >
              <i className="bi bi-linkedin"></i>
            </a>

            <a
              href="/resume.pdf"
              download
              className="text-white fs-5"
              aria-label="Download Resume"
            >
              <i className="bi bi-file-earmark-text"></i>
            </a>

          </div>

          <hr />

          <p className="small mb-0">
            © {new Date().getFullYear()} Mahima Abraham.
            All rights reserved.
          </p>

        </Container>
      </footer>
    </>
  )
}

export default Contact
