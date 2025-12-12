import { useState } from "react";
import { motion } from "framer-motion";
import "./ResumePDF.css";

export function ResumePDF() {
  const [loading, setLoading] = useState(true);

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8, duration: 0.4 }}
    >
      <div className="resume-page">
        {loading && (<div></div>)}

        <iframe
          src="https://firebasestorage.googleapis.com/v0/b/personal-website-stats-383fe.firebasestorage.app/o/resume%2FResume%20John%20Huynh.pdf?alt=media&token=7e8834e4-177c-4a63-a7ad-0cacc49cad3a"
          className={`resume-iframe ${loading ? "hidden" : ""}`}
          title="Resume PDF"
          onLoad={() => setLoading(false)}
        />
      </div>
    </motion.div>
  );
}