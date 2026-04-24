import { useState } from 'react';
import { Play, FileJson, Trash2, Command } from 'lucide-react';
import { motion } from 'framer-motion';

const EXAMPLE_JSON = `{
  "data": [
    "A->B", "A->C", "B->D", "C->E", "E->F",
    "X->Y", "Y->Z", "Z->X",
    "P->Q", "Q->R",
    "G->H", "G->H", "G->I",
    "hello", "1->2", "A->"
  ]
}`;

const InputCard = ({ onSubmit, loading }) => {
  const [input, setInput] = useState('');

  const handleKeyDown = (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      if (input.trim() && !loading) onSubmit(input);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="glass-card p-6 flex flex-col gap-4"
    >
      <div>
        <h2 className="text-xl font-bold flex items-center gap-2">
          <FileJson className="w-5 h-5 text-primary" />
          Data Input
        </h2>
        <p className="text-sm text-muted-foreground mt-1">
          Provide a JSON array or comma-separated valid edges (e.g. A-&gt;B).
        </p>
      </div>

      <div className="relative group">
        <textarea
          className="glass-input h-64 resize-y font-mono text-sm leading-relaxed"
          placeholder='{"data": ["A->B", "A->C"]}'
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          spellCheck="false"
        />
        <div className="absolute bottom-3 right-3 flex items-center gap-1.5 text-xs text-muted-foreground/50 select-none pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
          <kbd className="px-1.5 py-0.5 rounded-md border border-border bg-background">Ctrl</kbd> + 
          <kbd className="px-1.5 py-0.5 rounded-md border border-border bg-background">Enter</kbd>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mt-2">
        <div className="flex gap-2 w-full sm:w-auto">
          <button 
            className="glass-button glass-button-secondary px-4 flex-1 sm:flex-none" 
            onClick={() => setInput(EXAMPLE_JSON)}
            type="button"
          >
            <FileJson className="w-4 h-4 mr-2" /> Example
          </button>
          <button 
            className="glass-button glass-button-secondary px-4 flex-1 sm:flex-none" 
            onClick={() => setInput('')}
            type="button"
            disabled={!input}
          >
            <Trash2 className="w-4 h-4 mr-2" /> Clear
          </button>
        </div>
        
        <button 
          className="glass-button glass-button-primary px-6 flex-1 sm:ml-auto relative overflow-hidden" 
          onClick={() => onSubmit(input)}
          disabled={loading || !input.trim()}
        >
          {loading ? (
            <motion.div 
              animate={{ rotate: 360 }} 
              transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
              className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
            />
          ) : (
            <><Play className="w-4 h-4 mr-2 fill-current" /> Analyze Data</>
          )}
        </button>
      </div>
    </motion.div>
  );
};

export default InputCard;
