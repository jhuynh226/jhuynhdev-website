import { motion } from "framer-motion";
import { projects } from "../../../config/portfolio";
import "./Projects.css";

export function Projects() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.32, duration: 0.4 }}
    >
      <div className="portfolio-projects-container">

        <div className="portfolio-section">Projects</div>

        {projects.map((project) => (
          <div key={project.id} className="portfolio-project-container">

            <a href={project.githubUrl} target="_blank">
              <img
                className="portfolio-project-image"
                src={project.image}
                alt={project.name}
              />
            </a>

            <div className="portfolio-project-wrapper">
              <div className="portfolio-project-details">

                <div className="portfolio-project-title">
                  {project.name}
                </div>

                <div className="portfolio-project-tools">
                  {project.tools.map((tool) => (
                    <div className="portfolio-project-tool" key={tool.name}>
                      <div className="portfolio-project-tool-icon">
                        {tool.icon}
                      </div>
                      <div className="portfolio-project-tool-name">
                        {tool.name}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}

      </div>
    </motion.div>
  );
}