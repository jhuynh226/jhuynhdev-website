import { motion } from 'framer-motion'
import type { VisitHistoryEntry } from "../StatsPage.tsx";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Label
} from "recharts";

interface VisitHistoryChartProps {
  history: VisitHistoryEntry[];
}

export function VisitLineChart({ history }: VisitHistoryChartProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.40, duration: 0.4 }}
    >
      <LineChart
        width={675}
        height={300}
        data={history}
        margin={{ top: 40, right: 72, left: 0, bottom: 50 }}
      >
        <XAxis
          dataKey="date"
          tickMargin={15}
          axisLine={{ stroke: "#bababaff", strokeWidth: 1 }}
          tickLine={{ stroke: "#bababaff", strokeWidth: 1 }}
          tick={{ fill: "#bababaff", fontSize: 12 }}
        >
        </XAxis>

        <YAxis
          tickMargin={10}
          axisLine={{ stroke: "#bababaff", strokeWidth: 1 }}
          tickLine={{ stroke: "#bababaff", strokeWidth: 1 }}
          tick={{ fill: "#bababaff", fontSize: 12 }}
        >
          <Label
            value="Visits"
            angle={-90}
            position="insideLeft"
            style={{ textAnchor: "middle", fill: "#bababaff", fontSize: 14 }}
          />
        </YAxis>

        <Line type="monotone" dataKey="count" stroke="#bababaff" />
      </LineChart>
    </motion.div>
  )
}