import { useState } from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { Copy, CheckCircle2, Download } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { motion } from 'framer-motion';

const JsonViewer = ({ data }) => {
  const [copied, setCopied] = useState(false);

  if (!data) return null;

  const jsonString = JSON.stringify(data, null, 2);

  const handleCopy = () => {
    navigator.clipboard.writeText(jsonString);
    setCopied(true);
    toast.success('Copied to clipboard!');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'hierarchy-results.json';
    a.click();
    URL.revokeObjectURL(url);
    toast.success('Download started!');
  };

  return (
    <div className="absolute inset-0 flex flex-col p-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold flex items-center gap-2">
          API Response
          <span className="px-2 py-0.5 rounded text-xs font-mono bg-primary/20 text-primary border border-primary/30">
            200 OK
          </span>
        </h3>
        
        <div className="flex items-center gap-2">
          <button 
            className="glass-button glass-button-secondary py-1.5 px-3 text-sm" 
            onClick={handleDownload}
            title="Download JSON"
          >
            <Download className="w-4 h-4" />
          </button>
          <button 
            className="glass-button glass-button-secondary py-1.5 px-3 text-sm min-w-[100px]" 
            onClick={handleCopy}
          >
            <motion.div initial={false} animate={{ opacity: 1 }} className="flex items-center justify-center gap-1.5">
              {copied ? <><CheckCircle2 className="w-4 h-4 text-emerald-500" /> Copied</> : <><Copy className="w-4 h-4" /> Copy JSON</>}
            </motion.div>
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-auto rounded-xl border border-border shadow-inner bg-[#1e1e1e]">
        <SyntaxHighlighter 
          language="json" 
          style={vscDarkPlus} 
          customStyle={{ 
            margin: 0, 
            padding: '1.5rem', 
            background: 'transparent',
            fontSize: '0.9rem',
            fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace'
          }}
          wrapLines={true}
        >
          {jsonString}
        </SyntaxHighlighter>
      </div>
    </div>
  );
};

export default JsonViewer;
