"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export function LoadingScreen() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-brand-black"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <motion.h1
              className="font-display text-3xl font-light uppercase tracking-[0.4em] text-brand-white md:text-4xl"
              initial={{ letterSpacing: "0.1em" }}
              animate={{ letterSpacing: "0.4em" }}
              transition={{ duration: 1.2, ease: "easeOut" }}
            >
              Urban
            </motion.h1>
            <motion.p
              className="mt-2 font-display text-xl font-light uppercase tracking-[0.6em] text-accent md:text-2xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              Vision
            </motion.p>
          </motion.div>

          <motion.div
            className="absolute bottom-16 h-px w-32 overflow-hidden bg-brand-white/10"
          >
            <motion.div
              className="h-full bg-accent"
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 2, ease: "easeInOut" }}
            />
          </motion.div>

          <motion.p
            className="absolute bottom-8 text-[10px] uppercase tracking-[0.4em] text-brand-muted"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            Streetwear Premium
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
