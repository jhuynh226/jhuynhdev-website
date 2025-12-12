import { motion } from 'framer-motion'
import shweggy from '../../../assets/shweggy.txt?raw'
import "./AimHeader.css"

export function AimHeader() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.08, duration: 0.4, }}
    >
      <div className="aim-header-container">
        <img
          src="steam-pfp.jpg"
          className="aim-profile-picture"
        />

        <div className="aim-header-right-container">
          <pre className="aim-name-container">
            {shweggy}
          </pre>

          <div className="aim-flags-container">
            <img
              src="/american-flag.png"
              className="aim-flag"
            />

            <img
              src="/vietnam-flag.png"
              className="aim-flag"
            />
          </div>

          <div className="aim-cm-container">
            cm/360: 35-75
          </div>
        </div>
      </div>
    </motion.div>
  )
}