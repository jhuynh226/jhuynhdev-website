import { techStack } from "../../../config/portfolio"
import { aboutMeInfo } from "../../../config/portfolio-data"
import { motion } from "framer-motion"
import "./AboutmeTech.css"

export function AboutmeTech() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.16, duration: 0.4 }}
    >
      <div className="portfolio-aboutme-tech-container">

        <div className="portfolio-tech-container">
          <div className="portfolio-section">Tech</div>
          <div className="portfolio-tech-list">
            {techStack.map((stack) => {
              return (
                <div className="portfolio-tech-section">
                  <div className="portfolio-tech-label">
                    {stack.category}:
                  </div>

                  <div className="portfolio-tech-items">
                    {stack.tech}
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <div className="portfolio-aboutme-container">
          <div className="portfolio-section">About me</div>

          <div className="portfolio-aboutme-paragraph">
            {aboutMeInfo}
          </div>
        </div>

      </div>
    </motion.div>
  )
}