import { motion } from 'framer-motion';
import "./UpdateEntry.css";


interface UpdateEntryProps {
  index: number;
  author: string;
  version: string;
  timestamp: string;
  description: string[];
}

export function UpdateEntry({ index, author, version, timestamp, description }: UpdateEntryProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.4 }}
    >
      <div className="update-entry-container">
        <div className="update-version-container">
          Version: {version}
        </div>

        <ul className="update-description-container">
          {description.map((bulletpoint, i) => (
            <li
              key={i}
              className="update-description-text"
            >
              {bulletpoint}
            </li>
          ))}
        </ul>

        <div className="update-author-container">
          <div className="update-date">{timestamp}</div>
          <span className="update-author-text">Author: {author}</span>
        </div>
      </div>
    </ motion.div>
  )
}