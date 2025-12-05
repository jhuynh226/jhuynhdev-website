import "./Peripherals.css"

interface PeripheralsProps {
  label: string;
  name: string;
}

export function Peripherals({ label, name }: PeripheralsProps) {
  return (
    <div>
      <div className="peripheral-container">
        <div className="peripheral-label">{label}</div>
        <div className="name">{name}</div>
      </div>
    </div>
  )
}