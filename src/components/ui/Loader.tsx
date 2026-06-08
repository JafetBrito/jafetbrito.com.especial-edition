import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const MESSAGES = [
  "Initializing systems...",
  "Encrypting reality...",
  "Loading portfolio...",
  "Deploying experience...",
  "System online.",
];

interface Props {
  onDone: () => void;
}

export default function Loader({ onDone }: Props) {
  const [progress, setProgress] = useState(0);
  const [msg, setMsg] = useState(MESSAGES[0]);
  const [visible, setVisible] = useState(true);
  const interval = useRef<ReturnType<typeof setInterval> | undefined>(undefined);

  useEffect(() => {
    interval.current = setInterval(() => {
      setProgress(prev => {
        const next = Math.min(prev + Math.random() * 18 + 5, 100);
        const idx = Math.min(Math.floor((next / 100) * MESSAGES.length), MESSAGES.length - 1);
        setMsg(MESSAGES[idx]);
        if (next >= 100) {
          clearInterval(interval.current);
          setTimeout(() => {
            setVisible(false);
            setTimeout(onDone, 500);
          }, 300);
        }
        return next;
      });
    }, 80);
    return () => clearInterval(interval.current);
  }, [onDone]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[8000] bg-black flex items-center justify-center"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="w-72 text-center">
            <div className="w-full h-[2px] bg-white/10 rounded-full overflow-hidden mb-4">
              <motion.div
                className="h-full rounded-full"
                style={{
                  background: "linear-gradient(90deg, #A78BFA, #22D3EE)",
                  boxShadow: "0 0 12px #22D3EE",
                }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.08 }}
              />
            </div>
            <p className="font-mono text-[11px] tracking-widest text-glow-cyan/70">{msg}</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
