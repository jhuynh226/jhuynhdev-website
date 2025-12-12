import { motion } from "framer-motion"
import type { Repo } from "../PortfolioPage";
import { GithubCard } from "./GithubCard";
import "./Github.css"

type GithubProps = {
  repos: Repo[];
  loading: boolean;
  error: string | null;
};

export function Github({ repos, loading, error }: GithubProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.32, duration: 0.4 }}
    >
      <div className="portfolio-code-container">
        <div className="portfolio-section">Pinned Repos</div>
        <div className="portfolio-github-grid">
          {!loading && !error && repos.map((repo, index) => (
            <GithubCard
              repo={repo}
              index={index}
            />
          ))}
        </div>
      </div>
    </motion.div>
  )
}