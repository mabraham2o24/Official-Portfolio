
function SectionNavigator({
  target,
  label,
  direction = 'down'
}) {
  return (
    <div className="section-navigator">

      <a
        href={target}
        className="section-navigator-link"
      >

        <span
          className="section-navigator-line"
          aria-hidden="true"
        ></span>

        <span className="section-navigator-label">
          {label}
        </span>

        <i
          className={`bi bi-chevron-${direction}
            section-navigator-arrow`}
          aria-hidden="true"
        ></i>

      </a>

    </div>
  )
}

export default SectionNavigator
