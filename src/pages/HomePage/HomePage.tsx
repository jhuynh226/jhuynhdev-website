import { motion } from "framer-motion"
import { useEffect } from "react";
import { useNavigate } from "react-router";
import { Selector } from "./components/Selector.tsx"
import { AsciiHeader } from "./components/AsciiHeader.tsx";
import { menuItems } from "../../config/menu.ts";
import "./HomePage.css";

export function HomePage() {
  const navigate = useNavigate();

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const pressedKey = event.key.toLowerCase();

      const match = menuItems.find(
        item => item.hotkey.toLowerCase() === pressedKey);
      if (match) {
        navigate(match.route);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [navigate]);

  return (
    <div className="home-page-container">
      <AsciiHeader />

      {menuItems.map((item, index) => {
        return (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.08, duration: 0.4 }}
            className="home-motion-container"
          >
            <Selector
              key={item.id}
              label={item.label}
              hotkey={item.hotkey}
              icon={item.icon}
              route={item.route}
            />
          </motion.div>
        )
      })}

      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.08, duration: 0.4 }}
      >
        <div className="home-built-by-text">built by john :D</div>
      </motion.div>
    </div>
  )
}