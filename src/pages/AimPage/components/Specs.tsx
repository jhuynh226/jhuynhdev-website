import "./Specs.css"

interface SpecsProps {
  spec: string;
  value: string
}

export function Specs({ spec, value }: SpecsProps) {
  return (
    <div>
      <div className="aim-spec-container">
        <div className="aim-spec">{spec}</div>
        <div className="aim-value">{value}</div>
      </div>
    </div>
  )
}
