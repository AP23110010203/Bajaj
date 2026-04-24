import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Toaster, toast } from 'react-hot-toast';
import Header from './components/Header';
import InputCard from './components/InputCard';
import ResultCards from './components/ResultCards';
import TreeView from './components/TreeView';
import JsonViewer from './components/JsonViewer';

function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('visualizer');
  
  // Set dark mode default
  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  const handleSubmit = async (inputStr) => {
    setLoading(true);
    setData(null);
    try {
      let parsedData = [];
      try {
        const parsed = JSON.parse(inputStr);
        if (parsed.data && Array.isArray(parsed.data)) {
          parsedData = parsed.data;
        } else if (Array.isArray(parsed)) {
          parsedData = parsed;
        } else {
          throw new Error('Invalid JSON structure');
        }
      } catch {
        parsedData = inputStr.split(',').map((s) => s.trim()).filter(Boolean);
      }

      if (parsedData.length === 0) {
        toast.error('Please provide some data');
        setLoading(false);
        return;
      }

      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const response = await fetch(`${apiUrl}/bfhl`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ data: parsedData }),
      });

      if (!response.ok) {
        throw new Error(`API Error: ${response.statusText}`);
      }

      const result = await response.json();
      setData(result);
      toast.success('Analysis complete!');
    } catch (err) {
      toast.error(err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30">
      <Toaster 
        position="bottom-center"
        toastOptions={{
          className: '!bg-card !text-foreground !border !border-border !backdrop-blur-xl',
          style: { borderRadius: '1rem' }
        }} 
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
        <Header />

        <main className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Input Section */}
          <div className="lg:col-span-4 space-y-6">
            <InputCard onSubmit={handleSubmit} loading={loading} />
            
            {data && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <ResultCards summary={data.summary} invalid={data.invalid_entries} duplicate={data.duplicate_edges} />
              </motion.div>
            )}
          </div>

          {/* Results Section */}
          <div className="lg:col-span-8">
            <motion.div 
              layout
              className="glass-card flex flex-col h-[calc(100vh-12rem)] min-h-[600px] overflow-hidden"
            >
              {data ? (
                <>
                  <div className="flex border-b border-border p-4 gap-4">
                    <button 
                      onClick={() => setActiveTab('visualizer')}
                      className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${activeTab === 'visualizer' ? 'bg-primary/20 text-primary' : 'text-muted-foreground hover:bg-muted'}`}
                    >
                      Tree Visualization
                    </button>
                    <button 
                      onClick={() => setActiveTab('json')}
                      className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${activeTab === 'json' ? 'bg-primary/20 text-primary' : 'text-muted-foreground hover:bg-muted'}`}
                    >
                      Raw JSON
                    </button>
                  </div>
                  
                  <div className="flex-1 relative overflow-hidden bg-black/5 dark:bg-black/20">
                    {activeTab === 'visualizer' ? (
                      <TreeView data={data} />
                    ) : (
                      <JsonViewer data={data} />
                    )}
                  </div>
                </>
              ) : (
                <div className="flex-1 flex flex-col items-center justify-center text-muted-foreground p-8 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center animate-pulse">
                    <svg className="w-8 h-8 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                    </svg>
                  </div>
                  <p className="text-lg font-medium">Awaiting Data</p>
                  <p className="text-sm max-w-sm">Enter your node edges in the input panel and click analyze to visualize the hierarchical structures.</p>
                </div>
              )}
            </motion.div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
