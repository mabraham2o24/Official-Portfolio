
import { useEffect, useRef, useState } from 'react'
import { Container } from 'react-bootstrap'
import SectionNavigator from './SectionNavigator'

const experiences = [
  {
    number: '01',
    category: 'RESEARCH',
    position: 'Research Assistant',
    organization: 'Canvas2Req – LLM-Assisted Requirements Elicitation',
    location: 'Penn State Great Valley, Malvern, PA',
    date: 'Oct 2026 – Dec 2026',
    responsibilities: [
      'Co-developed a canvas-based approach to generate software requirements using Large Language Models (LLMs) and Agent Skills.',
      'Designed a validation framework assessing requirement quality, source support, reference coverage, and acceptance.',
      'Developed an Excel evaluation prototype to support independent scoring, team review, and automated metrics.',
      'Contributed to research paper development, experimental design, and presentation of the Canvas2Req research poster.'
    ],
    skills: [
      'LLMs',
      'Agent Skills',
      'Requirements Engineering',
      'Research',
      'Microsoft Excel'
    ]
  },
  {
    number: '02',
    category: 'RESEARCH',
    position: 'Part-Time Research Assistant',
    organization: 'Sustainable Communities Lab',
    location: 'Penn State University, PA',
    date: 'May 2026 – Jun 2026',
    responsibilities: [
      'Conducted interdisciplinary research supporting projects in nuclear energy, rural economic development, substance-use recovery, and bankruptcy data analysis.',
      'Researched Pennsylvania state and local nuclear-energy policies and evaluated how findings on reactor proximity, residential property values, and community economic impacts could inform future policy decisions.',
      'Supported a rural Pennsylvania grant proposal by reviewing peer-reviewed literature on naloxone and long-term addiction recovery, drafting evidence-based content, and reformatting and condensing proposal materials to meet submission requirements.',
      'Reviewed and executed Jupyter notebooks and codebooks for a bankruptcy research project, examining data-processing workflows, gender-classification functions, and preparation steps for empirical analysis.',
      'Assessed CSV and Parquet datasets, generated and validated summary statistics, documented data quality and remaining gaps, and contributed to grant reporting on work completed and next steps.'
    ],
    skills: [
      'Python',
      'Jupyter Notebook',
      'Data Analysis',
      'Policy Research',
      'Literature Review'
    ]
  }
]

function Experience() {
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
      id="experience"
      ref={sectionRef}
      className={`experience-section ${
        isVisible ? 'experience-visible' : ''
      }`}
    >

      {/* Decorative background */}

      <div
        className="experience-background"
        aria-hidden="true"
      ></div>

      <Container className="experience-container">

        {/* Section heading */}

        <div className="experience-heading">

          <div className="experience-section-label">
            <span className="experience-label-line"></span>
            04 / EXPERIENCE
          </div>

          <h2 className="experience-title">
            Experience
            <span className="experience-title-dot">.</span>
          </h2>

        </div>

        {/* Professional timeline */}

        <div className="experience-timeline">

          {experiences.map((item, index) => (

            <div
              key={item.number}
              className="experience-timeline-item"
              style={{
                '--card-delay': `${0.15 + index * 0.2}s`
              }}
            >

              {/* Timeline marker */}

              <div
                className="experience-timeline-marker"
                aria-hidden="true"
              >

                <i className="bi bi-briefcase"></i>

              </div>

              {/* Experience card */}

              <article className="experience-card">

                {/* Card metadata */}

                <div className="experience-card-header">

                  <span className="experience-card-number">
                    {item.number} / {item.category}
                  </span>

                  <span className="experience-date">

                    <i
                      className="bi bi-calendar"
                      aria-hidden="true"
                    ></i>

                    {item.date}

                  </span>

                </div>

                {/* Position information */}

                <h3 className="experience-position">
                  {item.position}
                </h3>

                <h4 className="experience-organization">
                  {item.organization}
                </h4>

                <div className="experience-location">

                  <i
                    className="bi bi-geo-alt"
                    aria-hidden="true"
                  ></i>

                  <span>{item.location}</span>

                </div>

                <div className="experience-divider"></div>

                {/* Responsibilities */}

                <ul className="experience-responsibilities">

                  {item.responsibilities.map((responsibility) => (

                    <li key={responsibility}>

                      <i
                        className="bi bi-chevron-right"
                        aria-hidden="true"
                      ></i>

                      <span>{responsibility}</span>

                    </li>

                  ))}

                </ul>

                {/* Skills and technologies */}

                <div className="experience-skills">

                  {item.skills.map((skill) => (

                    <span
                      key={skill}
                      className="experience-skill-tag"
                    >
                      {skill}
                    </span>

                  ))}

                </div>

              </article>

            </div>

          ))}

        </div>

        {/* Navigate to Projects section */}

        <SectionNavigator
          target="#projects"
          label="NEXT / PROJECTS"
        />

      </Container>

    </section>
  )
}

export default Experience
