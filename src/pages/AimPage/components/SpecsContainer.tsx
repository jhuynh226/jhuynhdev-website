import { motion } from "framer-motion"
import { Specs } from "./Specs"
import * as aimData from "../../../config/aim"

export function SpecsContainer() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.24, duration: 0.4 }}
    >
      <div className="aim-content-container">
        <div className="aim-label-container">
          <div className="aim-label">SPECS</div>
        </div>

        <div className="aim-list-container">
          {aimData.pcSpecs.map((spec, index) => (
            <motion.div
              key={spec.id}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + index * 0.05 }}
            >
              <Specs
                spec={spec.spec}
                value={spec.value}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}