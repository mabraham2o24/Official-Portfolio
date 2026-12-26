import { Container, Row, Col } from 'react-bootstrap'

function About() {
  return (
    <section id="about" className="py-5">
      <Container className="py-4">

        <h2 className="fw-bold mb-4">About Me</h2>

        <Row>
          <Col lg={10}>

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

          </Col>
        </Row>

      </Container>
    </section>
  )
}

export default About
