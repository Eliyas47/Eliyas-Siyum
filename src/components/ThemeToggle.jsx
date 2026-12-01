import { motion } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <motion.button
      type="button"
      onClick={toggleTheme}
      className="theme-toggle p-2 rounded-md"
      whileTap={{ scale: 0.96 }}
      aria-label={theme === "dark" ? "Switch to editorial ivory theme" : "Switch to deep blue dark theme"}
      title={theme === "dark" ? "Editorial Ivory" : "Deep Blue Dark"}
    >
      {theme === "dark" ? (
        <Sun className="w-4 h-4" aria-hidden="true" />
      ) : (
        <Moon className="w-4 h-4" aria-hidden="true" />
      )}
    </motion.button>
  );
};

export default ThemeToggle;
