import { motion } from "framer-motion";

const Loading = () => {
  return (
    <div className="fixed inset-0 bg-[var(--color-bg)] z-50 flex flex-col items-center justify-center gap-6">
      <motion.div
        className="relative w-12 h-12"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.25 }}
      >
        <div className="absolute inset-0 rounded-full border-2 border-[var(--color-border)]" />
        <motion.div
          className="absolute inset-0 rounded-full border-2 border-transparent border-t-[var(--color-accent)]"
          animate={{ rotate: 360 }}
          transition={{ duration: 0.85, repeat: Infinity, ease: "linear" }}
        />
      </motion.div>
      <p className="font-mono-meta text-xs uppercase tracking-[0.2em] theme-text-muted">
        Loading
      </p>
    </div>
  );
};

export default Loading;
