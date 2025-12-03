import { NavLink } from "react-router";
import "./ContactLink.css";

interface ContactProps {
  key: string;
  icon: string;
  label: string;
  link: string;
  hotkey: string;
}

export function ContactLink({ icon, label, link, hotkey }: ContactProps) {
  return (
    <NavLink to={link} className="contact-link-container">
      <div className="contact-item">
        <div className="contact-icon">
          <span className="icon">{icon}</span>
        </div>
        <div className="contact-label">{label}</div>
      </div>

      <div className="contact-key">{hotkey}</div>
    </NavLink>
  )
}