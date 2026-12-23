import { motion, AnimatePresence } from 'framer-motion';

export default function LoadingScreen({ isVisible }) {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: 'easeInOut' } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050508]"
          aria-label="Loading portfolio"
        >
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-violet-500/30 bg-[#0B0B14]"
          >
            <span className="font-display text-3xl font-bold gradient-text">S</span>
            <motion.span
              className="absolute inset-0 rounded-2xl border border-sky-400/60"
              animate={{ scale: [1, 1.22, 1], opacity: [0.6, 0, 0.6] }}
              transition={{ duration: 1.4, repeat: Infinity }}
            />
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="mt-5 font-mono text-xs uppercase tracking-[0.28em] text-slate-400"
          >
            Saktheeswaran
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
