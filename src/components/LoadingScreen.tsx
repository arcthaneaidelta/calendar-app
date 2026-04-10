import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export const LoadingScreen = ({ onFinished }: { onFinished: () => void }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((oldProgress) => {
        if (oldProgress >= 100) {
          clearInterval(timer);
          setTimeout(onFinished, 500);
          return 100;
        }
        const diff = Math.random() * 10;
        return Math.min(oldProgress + diff, 100);
      });
    }, 150);

    return () => clearInterval(timer);
  }, [onFinished]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#09090b]"
    >
      <div className="relative flex flex-col items-center">
        {/* Abstract Premium Logo Animation */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="relative mb-12"
        >
          <div className="h-20 w-20 relative">
            <motion.div
              animate={{ 
                rotate: [0, 90, 180, 270, 360],
                borderRadius: ["30%", "50%", "30%", "50%", "30%"]
              }}
              transition={{ 
                duration: 4, 
                repeat: Infinity, 
                ease: "linear" 
              }}
              className="absolute inset-0 bg-gradient-to-tr from-zinc-100 to-zinc-500 opacity-20 blur-xl"
            />
            <motion.div
               animate={{ 
                rotate: [0, -90, -180, -270, -360],
              }}
              transition={{ 
                duration: 6, 
                repeat: Infinity, 
                ease: "linear" 
              }}
              className="absolute inset-2 border border-white/20 rounded-xl"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-3xl font-bold tracking-tighter text-white">V</span>
            </div>
          </div>
        </motion.div>

        {/* Progress Text */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-col items-center gap-4"
        >
          <div className="text-xs font-medium tracking-[0.2em] uppercase text-zinc-500">
            Initializing Vantage
          </div>
          
          {/* Progress Bar Container */}
          <div className="h-[2px] w-48 bg-zinc-800 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-white shadow-[0_0_15px_rgba(255,255,255,0.5)]"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ ease: "easeInOut" }}
            />
          </div>
          
          <div className="text-[10px] tabular-nums font-mono text-zinc-600">
            {Math.round(progress)}%
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};
