import { Moon, Sun, Globe } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Header = () => {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  return (
    <motion.header 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
    >
      <div>
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight bg-gradient-to-br from-primary via-purple-500 to-pink-500 bg-clip-text text-transparent">
          Hierarchical Engine
        </h1>
        <p className="text-muted-foreground font-medium mt-1">
          SRM Full Stack Challenge &bull; Interactive Visualization
        </p>
      </div>
      
      <div className="flex items-center gap-3">
        <a 
          href="https://github.com" 
          target="_blank" 
          rel="noreferrer"
          className="p-2.5 rounded-full bg-card border border-border hover:bg-muted text-muted-foreground hover:text-foreground transition-colors shadow-sm"
        >
          <Globe className="w-5 h-5" />
        </a>
        <button 
          onClick={() => setIsDark(!isDark)}
          className="p-2.5 rounded-full bg-card border border-border hover:bg-muted text-muted-foreground hover:text-foreground transition-colors shadow-sm relative overflow-hidden"
        >
          <motion.div
            initial={false}
            animate={{ rotate: isDark ? 0 : 90, opacity: isDark ? 1 : 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <Moon className="w-5 h-5" />
          </motion.div>
          <motion.div
            initial={false}
            animate={{ rotate: isDark ? -90 : 0, opacity: isDark ? 0 : 1 }}
            transition={{ duration: 0.2 }}
            className="flex items-center justify-center"
          >
            <Sun className="w-5 h-5" />
          </motion.div>
        </button>
      </div>
    </motion.header>
  );
};

export default Header;
