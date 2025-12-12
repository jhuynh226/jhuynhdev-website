import { motion, easeOut } from "framer-motion"
import type { Repo } from "../PortfolioPage"
import "./GithubCard.css"

interface GithubCardProps {
  repo: Repo;
  index: number;
}

export function GithubCard({ repo, index }: GithubCardProps) {
  return (
    <motion.a
      key={repo.id}
      href={repo.url}
      target="_blank"
      rel="noopener noreferrer"
      className="portfolio-repo-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        delay: 0.24 + (index * 0.08),
        duration: 0.4,
        scale: { duration: 0.15, ease: easeOut }
      }}
      whileTap={{ scale: 0.98 }}
      whileHover={{ scale: 1.02 }}
    >
      <div className="portfolio-repo-header">
        <img className="portfolio-repo-pfp" src={repo.owner.avatarUrl} />
        <h3 className="portfolio-repo-name">{repo.owner.login}/{repo.name}</h3>
      </div>

      <p className="portfolio-repo-description">
        {repo.description || "No description available"}
      </p>

      <div className="portfolio-repo-languages">
        {repo.languages.nodes.slice(0, 10).map((lang) => (
          <span
            key={lang.name}
            className="portfolio-language-tag"
            style={{
              backgroundColor: `${lang.color}20`,
              borderColor: lang.color
            }}
          >
            <span
              className="portfolio-language-dot"
              style={{ backgroundColor: lang.color }}
            />
            {lang.name}
          </span>
        ))}
      </div>
    </motion.a>
  )
}