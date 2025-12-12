import { NavLink } from "react-router";
import { motion, easeOut } from "framer-motion";
import "./Selector.css";

interface SelectorProps {
  label: string;
  hotkey: string;
  icon: string;
  route: string;
}

export function Selector({ label, hotkey, icon, route }: SelectorProps) {
  return (
    <div>
      <motion.div
        whileHover={{ scale: 1.05 }}
        transition={{ type: "tween", duration: 0.15, ease: easeOut }}
      >
        <NavLink to={route} className="home-selector-container">
          <div className="home-selector-item">
            <div className="home-selector-icon">
              <span className="homepage-icon">{icon}</span>
            </div>
            <div className="home-selector-name">{label}</div>
          </div>

          <div className="home-selector-key">{hotkey}</div>
        </NavLink>
      </motion.div>
    </div>
  );
}