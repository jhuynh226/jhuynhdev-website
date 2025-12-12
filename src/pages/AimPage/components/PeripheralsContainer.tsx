import * as aimData from "../../../config/aim"
import { motion } from "framer-motion"
import { Peripherals } from "./Peripherals"
import "./PeripheralsContainer.css"

export function PeripheralsContainer() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.32, duration: 0.4 }}
    >
      <div className="aim-content-container">
        <div className="aim-label-container">
          <div className="aim-label">PERIPHERALS</div>
        </div>

        <div className="aim-list-container">
          {aimData.peripherals.map((peripheral, index) => (
            <motion.div
              key={peripheral.id}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + index * 0.05 }}
            >
              <Peripherals
                label={peripheral.label}
                name={peripheral.name}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}