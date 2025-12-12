import { motion, easeOut } from "framer-motion"
import { NavLink } from "react-router"
import "./PortfolioHeader.css"

export function PortfolioHeader() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.08, duration: 0.4 }}
    >
      <div className="portfolio-header-container">
        <div className="portfolio-header-left-container">
          <img 
            className="portfolio-profile-picture"
            src="/tomomi-nomiya.jpg">
          </img>  
        </div>

        <div className="portfolio-header-right-container">
          <div className="portfolio-welcome-text">
            Hello, My name is John.
          </div>

          <div className="portfolio-short-aboutme">
            <div>I'm a new grad based in Atlanta, GA.</div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ type: "tween", duration: 0.15, ease: easeOut }}
            >
              <NavLink
                to={"/contact"}
                target="_blank"
                className="portfolio-contact-navlink"
              >
                <div className="portfolio-contact-container">
                  <div className="portfolio-contact-icon">
                    <span className="portfolio-contact-icon">󰛋</span>
                  </div>
                  <div className="portfolio-contact-label">Contact</div>
                </div>
              </NavLink>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}