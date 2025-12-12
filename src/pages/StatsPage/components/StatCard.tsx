import { motion } from 'framer-motion';
import "./StatCard.css"

interface Stats {
  totalVisits: number | null;
  proteinShakes: number | null;
  iWasHere: number | null;
}

interface StatCardProps {
  statKey: keyof Stats;
  label: string;
  delay: number;
  onClick: (() => void) | undefined;
  stats: Stats;
}

export function StatCard({ statKey, label, delay, onClick, stats }: StatCardProps) {
  return (
    <motion.div
      className="stat-motion-div"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
    >
      <div
        className={
          `stat-total-container 
          ${onClick ? "stat-here-container" : ""}`
        }
        onClick={onClick}
      >
        <div className="stat-label">{label}</div>
        <div className="stat">{stats[statKey as keyof Stats]}</div>
      </div>
    </motion.div>
  )
}