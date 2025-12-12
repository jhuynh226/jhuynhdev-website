import { NavLink } from "react-router";
import { easeOut, motion } from "framer-motion";
import "./ContactLink.css";

interface ContactProps {
  icon: string;
  label: string;
  link: string;
  hotkey: string;
  external: boolean;
}

export function ContactLink({ icon, label, link, hotkey, external }: ContactProps) {
  return (
    <div>
      <motion.div
        whileHover={{ scale: 1.05 }}
        transition={{ type: "tween", duration: 0.15, ease: easeOut }}
      >
        <NavLink
          to={link}
          target={external ? "_blank" : ""}
          className="contact-link-container"
        >
          <div className="contact-item">
            <div className="contact-icon-container">
              <span className="contact-icon">{icon}</span>
            </div>
            <div className="contact-label">{label}</div>
          </div>

          <div className="contact-key">{hotkey}</div>
        </NavLink>
      </motion.div>
    </div>
  )
}