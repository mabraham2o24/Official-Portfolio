import { Container, Row, Col, Button } from 'react-bootstrap'

function Hero() {
  return (
    <section id="home" className="bg-light py-5">
      <Container className="py-5">
        <Row className="align-items-center">
          <Col lg={8}>

            <p className="text-secondary mb-2">
              Hello, I'm
            </p>

            <h1 className="display-3 fw-bold">
              Mahima Abraham
            </h1>

            <h2 className="h4 text-secondary mb-4">
              Software Engineer | Developer | Researcher
            </h2>

            <p className="lead mb-4">
              Passionate about software development, artificial
              intelligence, research, and innovative technology.
              I enjoy building user-friendly applications and
              solving real-world problems through technology.
            </p>

            <div className="d-flex flex-wrap gap-3">

              <Button variant="dark" href="#projects">
                <i className="bi bi-code-slash me-2"></i>
                View Projects
              </Button>

              <Button
                variant="outline-dark"
                href="/resume.pdf"
                download
              >
                <i className="bi bi-download me-2"></i>
                Download Resume
              </Button>

              <Button variant="outline-dark" href="#contact">
                <i className="bi bi-envelope me-2"></i>
                Contact Me
              </Button>

            </div>

          </Col>
        </Row>
      </Container>
    </section>
  )
}

export default Hero
