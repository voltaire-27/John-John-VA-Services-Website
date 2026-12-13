export default function LeadJourney({ label, title, steps }) {
  return (
    <aside className="lead-journey" aria-label={label}>
      <span className="journey-label">{label}</span>
      <p className="journey-title">{title}</p>
      <ol className="journey-steps">
        {steps.map(([step, detail]) => (
          <li key={step}>
            <span className="journey-step">{step}</span>
            <span className="journey-detail">{detail}</span>
          </li>
        ))}
      </ol>
    </aside>
  )
}
