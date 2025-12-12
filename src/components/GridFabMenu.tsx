import { useState } from "react";
import { NavLink } from "react-router";
import { motion, AnimatePresence } from "framer-motion";
import "./GridFabMenu.css";

export function GridFabMenu() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <motion.div
        className="fab"
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut", delay: 0.1 }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setOpen(prev => !prev)}
      >
        <div className="grid-icon">
          {[...Array(9)].map((_, i) => (
            <span key={i} />
          ))}
        </div>
      </motion.div>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />

            {/* Menu */}
            <motion.div
              className="menu-panel"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.25 }}
            >
              <nav>
                <NavLink to="/">Home</NavLink>
                <NavLink to="/portfolio">Portfolio</NavLink>
                <NavLink to="/resume">Resume</NavLink>
                <NavLink to="/contact">Contact</NavLink>
                <NavLink to="/aim">Aim</NavLink>
                <NavLink to="/updates">Updates</NavLink>
                <NavLink to="/stats">Stats</NavLink>
                <NavLink to="/quit">Quit</NavLink>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
