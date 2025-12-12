import { motion } from "framer-motion"
import johnAscii from '../../../assets/john-huynh.txt?raw';
import "./AsciiHeader.css"

export function AsciiHeader() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.08, duration: 0.4 }}
    >
      <div className="home-ascii-header">
        <pre style={{ fontFamily: 'monospace', color: 'white' }}>
          {johnAscii}
        </pre>
      </div>
    </motion.div>
  )
}