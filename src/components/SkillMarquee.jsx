import { motion } from "framer-motion";
import { HIGHLIGHT_SKILLS } from "@/data/skills";

const SkillMarquee = () => {
  const items = [...HIGHLIGHT_SKILLS, ...HIGHLIGHT_SKILLS];

  return (
    <div className="w-full overflow-hidden py-3.5">
      <motion.div
        className="flex items-center gap-6 w-max"
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          x: { repeat: Infinity, repeatType: "loop", duration: 36, ease: "linear" },
        }}
      >
        {items.map((skill, index) => (
          <span
            key={`${skill}-${index}`}
            className="shrink-0 inline-flex items-center gap-6 font-mono-meta text-xs sm:text-sm theme-text-muted tracking-wide"
          >
            <span>{skill}</span>
            <span className="theme-accent" aria-hidden="true">/</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
};

export default SkillMarquee;
