import React, { useState } from 'react';
import { 
  Wand2, 
  Terminal, 
  Code2, 
  Sparkles,
  ChevronDown,
  ArrowRight,
  Cpu,
  RotateCcw,
  Copy,
  Check
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import { generateLogicFlow, GeneratedSolution } from '../services/gemini';

export function GeneratorPage() {
  const [prompt, setPrompt] = useState('');
  const [language, setLanguage] = useState('JavaScript (ES6+)');
  const [optimization, setOptimization] = useState('Balanced Architecture');
  const [isGenerating, setIsGenerating] = useState(false);
  const [solution, setSolution] = useState<GeneratedSolution | null>(null);
  const [copied, setCopied] = useState(false);
  const [recentSyntheses, setRecentSyntheses] = useState([
    { title: 'LRU Cache Architecture', date: '2 hours ago', type: 'System Design' },
    { title: 'Red-Black Tree Balancing', date: '5 hours ago', type: 'Data Structure' },
  ]);

  const handleGenerate = async () => {
    if (!prompt) return;
    setIsGenerating(true);
    try {
      const result = await generateLogicFlow(prompt, language, optimization);
      setSolution(result);
      // Add to recent
      setRecentSyntheses(prev => [{
        title: prompt.slice(0, 30) + (prompt.length > 30 ? '...' : ''),
        date: 'Just now',
        type: 'Algorithm'
      }, ...prev.slice(0, 4)]);
    } catch (error) {
      console.error("Generation failed:", error);
      alert("Failed to synthesize logic. Please check your connection and try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopy = () => {
    if (solution) {
      navigator.clipboard.writeText(solution.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const reset = () => {
    setPrompt('');
    setSolution(null);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest">
          <Sparkles className="w-3 h-3" />
          Neural Logic Engine
        </div>
        <h1 className="text-4xl font-headline font-bold text-on-surface">Logic Flow Generator</h1>
        <p className="text-on-surface-variant max-w-xl mx-auto">
          Input your architectural challenge and our engine will synthesize a comprehensive logic flow and solution structure.
        </p>
      </div>

      {!solution ? (
        <div className="glass-panel rounded-[2rem] p-8 space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant ml-2">Problem Architecture</label>
            <div className="relative">
              <Terminal className="absolute left-4 top-4 w-5 h-5 text-primary" />
              <textarea 
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Describe the algorithm or system design problem..."
                className="w-full h-40 bg-surface-container-lowest border border-outline-variant/30 rounded-2xl p-4 pl-12 text-on-surface focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all resize-none font-mono text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant ml-2">Target Language</label>
              <div className="relative">
                <select 
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="w-full bg-surface-container-lowest border border-outline-variant/30 rounded-xl px-4 py-3 appearance-none focus:outline-none focus:border-primary/50 transition-all text-sm"
                >
                  <option>JavaScript (ES6+)</option>
                  <option>Python (PEP8)</option>
                  <option>C++ (Modern)</option>
                  <option>C (Standard)</option>
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant pointer-events-none" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant ml-2">Optimization Level</label>
              <div className="relative">
                <select 
                  value={optimization}
                  onChange={(e) => setOptimization(e.target.value)}
                  className="w-full bg-surface-container-lowest border border-outline-variant/30 rounded-xl px-4 py-3 appearance-none focus:outline-none focus:border-primary/50 transition-all text-sm"
                >
                  <option>O(1) Space Priority</option>
                  <option>O(n) Time Priority</option>
                  <option>Balanced Architecture</option>
                  <option>Recursive Synthesis</option>
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant pointer-events-none" />
              </div>
            </div>
          </div>

          <button 
            onClick={handleGenerate}
            disabled={!prompt || isGenerating}
            className={cn(
              "w-full py-4 rounded-2xl font-bold text-lg transition-all flex items-center justify-center gap-3 relative overflow-hidden group",
              isGenerating 
                ? "bg-surface-container-highest text-on-surface-variant cursor-wait" 
                : "bg-primary text-on-primary hover:bg-primary-container shadow-lg shadow-primary/20"
            )}
          >
            {isGenerating ? (
              <>
                <div className="w-5 h-5 border-2 border-on-surface-variant border-t-transparent rounded-full animate-spin" />
                Synthesizing Logic...
              </>
            ) : (
              <>
                <Wand2 className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                Generate Solution Architecture
              </>
            )}
            
            {!isGenerating && (
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            )}
          </button>
        </div>
      ) : (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-headline font-bold text-on-surface">Architectural Synthesis</h2>
            <button 
              onClick={reset}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-surface-container-high text-on-surface hover:bg-surface-container-highest transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              New Synthesis
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <div className="glass-panel rounded-3xl p-8 space-y-4">
                <h3 className="text-xl font-headline font-bold text-primary">Logic Analysis</h3>
                <p className="text-on-surface-variant leading-relaxed">
                  {solution.analysis}
                </p>
              </div>

              <div className="code-block rounded-3xl p-6 font-mono text-sm relative group">
                <div className="flex items-center justify-between mb-4 border-b border-outline-variant/20 pb-2">
                  <span className="text-on-surface-variant text-xs uppercase tracking-widest">Synthesized Source</span>
                  <button 
                    onClick={handleCopy}
                    className="p-2 rounded-lg hover:bg-white/5 transition-colors text-on-surface-variant hover:text-primary"
                  >
                    {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
                <pre className="text-on-surface/90 overflow-x-auto whitespace-pre-wrap">
                  {solution.code}
                </pre>
              </div>
            </div>

            <div className="space-y-6">
              <div className="glass-panel rounded-3xl p-6 space-y-4">
                <h4 className="font-headline font-bold text-sm uppercase tracking-widest text-primary">Complexity Analysis</h4>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-3 bg-surface-container-lowest rounded-xl border border-outline-variant/20">
                    <span className="text-sm text-on-surface-variant">Time Complexity</span>
                    <span className="font-mono text-primary">{solution.timeComplexity}</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-surface-container-lowest rounded-xl border border-outline-variant/20">
                    <span className="text-sm text-on-surface-variant">Space Complexity</span>
                    <span className="font-mono text-primary">{solution.spaceComplexity}</span>
                  </div>
                </div>
              </div>

              <div className="glass-panel rounded-3xl p-6 space-y-4">
                <h4 className="font-headline font-bold text-sm uppercase tracking-widest text-primary">Parameters</h4>
                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-on-surface-variant">Language</span>
                    <span className="text-on-surface font-medium">{language}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-on-surface-variant">Optimization</span>
                    <span className="text-on-surface font-medium">{optimization}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Recent Syntheses */}
      <div className="space-y-4">
        <h3 className="text-xl font-headline font-bold text-on-surface flex items-center gap-2">
          <Terminal className="w-5 h-5 text-primary" />
          Recent Syntheses
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {recentSyntheses.map((item, i) => (
            <div key={i} className="glass-panel p-4 rounded-2xl flex items-center justify-between group cursor-pointer hover:bg-surface-container-highest/60 transition-all">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-surface-container-lowest flex items-center justify-center border border-outline-variant/20">
                  <Cpu className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-medium text-on-surface">{item.title}</h4>
                  <p className="text-xs text-on-surface-variant">{item.type} • {item.date}</p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-on-surface-variant group-hover:text-primary group-hover:translate-x-1 transition-all" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
