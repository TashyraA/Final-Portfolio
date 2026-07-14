import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const Loader = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => (p < 100 ? p + 4 : 100));
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      className="loader"
      initial={{ y: 0 }}
      animate={{ y: progress === 100 ? "-100%" : 0 }}
      transition={{ duration: 1, ease: "easeInOut" }}
    >
      <h1 className="loader-title">Tashyra.IO</h1>
      <p className="loader-subtitle">Portfolio loading</p>
      <p className="loader-progress">{progress}%</p>
      <div className="loader-bar">
        <motion.div
          className="loader-fill"
          animate={{ width: `${progress}%` }}
        />
      </div>
    </motion.div>
  );
};

export default Loader;
