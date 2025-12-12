import * as aimData from "../../../config/aim"
import { motion } from "framer-motion"
import { Scores } from "./Scores"
import "./ScoresContainer.css"

export function ScoresContainer() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.16, duration: 0.4 }}
    >
      <a
        className="aim-content-container aim-high-scores-container"
        target="_blank"
        href="https://app.voltaic.gg/shweggy"
      >
        <div className="aim-label-container">
          <div className="aim-label">{aimData.rank}</div>
          <img className="aim-gm-icon" src="/voltaic-gm.svg" />
        </div>

        <div className="aim-scores-container">
          {aimData.scores.map((score, index) => (
            <motion.div
              key={score.id}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.05 }}
            >
              <Scores
                scenario={score.scenario}
                rank={score.rank}
              />
            </motion.div>
          ))}
        </div>
      </a>
    </motion.div>
  )
}