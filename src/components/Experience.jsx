import { Container, Row, Col, Card, Badge } from 'react-bootstrap'

function Experience() {
  return (
    <section id="experience" className="py-5">
      <Container className="py-4">

        <h2 className="fw-bold mb-4">Experience</h2>

        <Row className="g-4">

          {/* Canvas2Req Research */}
          <Col xs={12}>
            <Card className="shadow-sm">
              <Card.Body className="p-4">

                <div className="d-flex flex-wrap justify-content-between align-items-center mb-2">
                  <h4 className="fw-bold mb-0">
                    Research Assistant
                  </h4>

                  <Badge bg="dark">
                    Oct 2026 – Dec 2026
                  </Badge>
                </div>

                <h5>
                  Canvas2Req – LLM-Assisted Requirements Elicitation
                </h5>

                <p className="text-secondary">
                  <i className="bi bi-geo-alt me-2"></i>
                  Penn State Great Valley, Malvern, PA
                </p>

                <ul>
                  <li>
                    Co-developed a canvas-based approach to generate
                    software requirements using Large Language Models
                    (LLMs) and Agent Skills.
                  </li>

                  <li>
                    Designed a validation framework assessing requirement
                    quality, source support, reference coverage, and
                    acceptance.
                  </li>

                  <li>
                    Developed an Excel evaluation prototype to support
                    independent scoring, team review, and automated metrics.
                  </li>

                  <li>
                    Contributed to research paper development, experimental
                    design, and presentation of the Canvas2Req research poster.
                  </li>
                </ul>

                <div className="d-flex flex-wrap gap-2">
                  <Badge bg="secondary">LLMs</Badge>
                  <Badge bg="secondary">Agent Skills</Badge>
                  <Badge bg="secondary">Requirements Engineering</Badge>
                  <Badge bg="secondary">Research</Badge>
                  <Badge bg="secondary">Microsoft Excel</Badge>
                </div>

              </Card.Body>
            </Card>
          </Col>

          {/* Sustainable Communities Lab */}
          <Col xs={12}>
            <Card className="shadow-sm">
              <Card.Body className="p-4">

                <div className="d-flex flex-wrap justify-content-between align-items-center mb-2">
                  <h4 className="fw-bold mb-0">
                    Part-Time Research Assistant
                  </h4>

                  <Badge bg="dark">
                    May 2026 – Jun 2026
                  </Badge>
                </div>

                <h5>Sustainable Communities Lab</h5>

                <p className="text-secondary">
                  <i className="bi bi-geo-alt me-2"></i>
                  Penn State University, PA
                </p>

                <ul>
                  <li>
                    Conducted interdisciplinary research supporting projects
                    in nuclear energy, rural economic development,
                    substance-use recovery, and bankruptcy data analysis.
                  </li>

                  <li>
                    Researched Pennsylvania state and local nuclear-energy
                    policies and evaluated how findings on reactor proximity,
                    residential property values, and community economic
                    impacts could inform future policy decisions.
                  </li>

                  <li>
                    Supported a rural Pennsylvania grant proposal by reviewing
                    peer-reviewed literature on naloxone and long-term
                    addiction recovery, drafting evidence-based content,
                    and reformatting and condensing proposal materials to
                    meet submission requirements.
                  </li>

                  <li>
                    Reviewed and executed Jupyter notebooks and codebooks
                    for a bankruptcy research project, examining
                    data-processing workflows, gender-classification
                    functions, and preparation steps for empirical analysis.
                  </li>

                  <li>
                    Assessed CSV and Parquet datasets, generated and validated
                    summary statistics, documented data quality and remaining
                    gaps, and contributed to grant reporting on work completed
                    and next steps.
                  </li>
                </ul>

                <div className="d-flex flex-wrap gap-2">
                  <Badge bg="secondary">Python</Badge>
                  <Badge bg="secondary">Jupyter Notebook</Badge>
                  <Badge bg="secondary">Data Analysis</Badge>
                  <Badge bg="secondary">Policy Research</Badge>
                  <Badge bg="secondary">Literature Review</Badge>
                </div>

              </Card.Body>
            </Card>
          </Col>

        </Row>
      </Container>
    </section>
  )
}

export default Experience
