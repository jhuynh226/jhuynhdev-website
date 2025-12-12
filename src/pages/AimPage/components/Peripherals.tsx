import "./Peripherals.css"

interface PeripheralsProps {
  label: string;
  name: string;
}

export function Peripherals({ label, name }: PeripheralsProps) {
  return (
    <div>
      <div className="aim-peripheral-container">
        <div className="aim-peripheral-label">{label}</div>
        <div className="aim-peripheral-name">{name}</div>
      </div>
    </div>
  )
}