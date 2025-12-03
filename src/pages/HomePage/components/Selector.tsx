import { NavLink } from "react-router";
import "./Selector.css";

interface SelectorProps {
  label: string;
  hotkey: string;
  icon: string;
  route: string;
}

export function Selector({ label, hotkey, icon, route }: SelectorProps) {
  return (
    <NavLink to={route} className="selector-container">
      <div className="selector-item">
        <div className="selector-icon">
          <span className="icon">{icon}</span>
        </div>
        <div className="selector-name">{label}</div>
      </div>

      <div className="selector-key">{hotkey}</div>
    </NavLink>
  );
}