import "./Specs.css"

interface SpecsProps {
  spec: string;
  value: string
}

export function Specs({ spec, value }: SpecsProps) {
  return (
    <div>
      <div className="spec-container">
        <div className="spec">{spec}</div>
        <div className="value">{value}</div>
      </div>
    </div>
  )
}
