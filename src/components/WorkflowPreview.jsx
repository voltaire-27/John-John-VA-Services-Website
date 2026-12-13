export default function WorkflowPreview({ title, steps }) {
  return (
    <div className="workflow-preview" role="img" aria-label={`${title}: ${steps.join(', then ')}`}>
      <span className="workflow-caption">Workflow preview</span>
      <div className="workflow-track" aria-hidden="true">
        {steps.map((step, index) => (
          <span className="workflow-node" key={step}>
            {step}
            {index < steps.length - 1 && <span className="workflow-arrow">→</span>}
          </span>
        ))}
      </div>
    </div>
  )
}
