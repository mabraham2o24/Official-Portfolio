
import { Modal, Button } from 'react-bootstrap'

function ResumeViewer({ show, onHide }) {
  return (
    <Modal
      show={show}
      onHide={onHide}
      size="xl"
      centered
      fullscreen="md-down"
      dialogClassName="resume-viewer-modal"
      aria-labelledby="resume-viewer-title"
    >

      {/* Resume viewer heading */}

      <Modal.Header closeButton>

        <div className="resume-viewer-heading">

          <div className="resume-viewer-label">
            <span className="resume-viewer-label-line"></span>
            PROFESSIONAL RESUME
          </div>

          <Modal.Title id="resume-viewer-title">
            Mahima Abraham
            <span className="resume-viewer-title-dot">.</span>
          </Modal.Title>

        </div>

      </Modal.Header>

      {/* Resume toolbar */}

      <div className="resume-viewer-toolbar">

        <div className="resume-file-info">

          <i
            className="bi bi-file-earmark-pdf"
            aria-hidden="true"
          ></i>

          <span>Resume.pdf</span>

        </div>

        <div className="resume-viewer-actions">

          <Button
            variant="outline-dark"
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="resume-open-button"
          >
            <i
              className="bi bi-box-arrow-up-right me-2"
              aria-hidden="true"
            ></i>
            Open in New Tab
          </Button>

          <Button
            variant="dark"
            href="/resume.pdf"
            download="Mahima_Abraham_Resume.pdf"
            className="resume-download-button"
          >
            <i
              className="bi bi-download me-2"
              aria-hidden="true"
            ></i>
            Download PDF
          </Button>

        </div>

      </div>

      {/* Embedded resume PDF */}

      <Modal.Body className="resume-viewer-body">

        <iframe
          src="/resume.pdf"
          title="Mahima Abraham Professional Resume"
          className="resume-pdf-frame"
        ></iframe>

      </Modal.Body>

      {/* Resume viewer footer */}

      <Modal.Footer className="resume-viewer-footer">

        <p className="resume-viewer-note">
          Having trouble viewing the resume? Open it in a new
          tab or download the PDF.
        </p>

        <Button
          variant="outline-dark"
          onClick={onHide}
          className="resume-close-button"
        >
          Close Viewer
        </Button>

      </Modal.Footer>

    </Modal>
  )
}

export default ResumeViewer
