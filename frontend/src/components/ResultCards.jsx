import { motion } from 'framer-motion';
import { Network, AlertCircle, AlertTriangle, ShieldCheck } from 'lucide-react';

const ResultCards = ({ summary, invalid = [], duplicate = [] }) => {
  if (!summary) return null;

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const item = {
    hidden: { opacity: 0, scale: 0.95 },
    show: { opacity: 1, scale: 1 }
  };

  return (
    <div className="space-y-4">
      <motion.div variants={container} initial="hidden" animate="show" className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        <motion.div variants={item} className="glass-card p-4 flex flex-col items-center text-center group">
          <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
            <Network className="w-5 h-5 text-primary" />
          </div>
          <p className="text-3xl font-bold text-foreground">{summary.total_trees}</p>
          <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold mt-1">Valid Trees</p>
        </motion.div>

        <motion.div variants={item} className="glass-card p-4 flex flex-col items-center text-center group">
          <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-3 group-hover:scale-110 transition-transform ${summary.total_cycles > 0 ? 'bg-red-500/20 text-red-500' : 'bg-emerald-500/20 text-emerald-500'}`}>
            {summary.total_cycles > 0 ? <AlertCircle className="w-5 h-5" /> : <ShieldCheck className="w-5 h-5" />}
          </div>
          <p className={`text-3xl font-bold ${summary.total_cycles > 0 ? 'text-red-500' : 'text-emerald-500'}`}>
            {summary.total_cycles}
          </p>
          <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold mt-1">Cycles</p>
        </motion.div>

        <motion.div variants={item} className="glass-card p-4 flex flex-col items-center text-center col-span-2 lg:col-span-1 group">
          <div className="w-10 h-10 rounded-full bg-indigo-500/20 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
            <span className="text-indigo-400 font-bold text-lg">
              {summary.largest_tree_root || '-'}
            </span>
          </div>
          <p className="text-3xl font-bold text-foreground">{summary.largest_tree_root || 'N/A'}</p>
          <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold mt-1">Largest Root</p>
        </motion.div>
      </motion.div>

      {/* Warnings & Invalids */}
      {(invalid.length > 0 || duplicate.length > 0) && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="glass-card p-4 space-y-3"
        >
          {invalid.length > 0 && (
            <div>
              <p className="text-sm font-semibold flex items-center gap-1.5 text-red-400 mb-2">
                <AlertCircle className="w-4 h-4" /> Invalid Entries Skipped
              </p>
              <div className="flex flex-wrap gap-2">
                {invalid.map((inv, idx) => (
                  <span key={idx} className="px-2.5 py-1 text-xs font-medium bg-red-500/10 text-red-400 border border-red-500/20 rounded-lg">
                    {inv}
                  </span>
                ))}
              </div>
            </div>
          )}

          {duplicate.length > 0 && (
            <div>
              <p className="text-sm font-semibold flex items-center gap-1.5 text-amber-400 mb-2 mt-3">
                <AlertTriangle className="w-4 h-4" /> Duplicate Edges Ignored
              </p>
              <div className="flex flex-wrap gap-2">
                {duplicate.map((dup, idx) => (
                  <span key={idx} className="px-2.5 py-1 text-xs font-medium bg-amber-500/10 text-amber-400 border border-amber-500/20 rounded-lg">
                    {dup}
                  </span>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      )}
    </div>
  );
};

export default ResultCards;
