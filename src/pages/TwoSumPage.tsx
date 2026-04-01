import React, { useState } from 'react';
import { 
  Play, 
  RotateCcw, 
  ChevronRight, 
  ChevronLeft,
  Hash,
  Target,
  ArrowRight,
  Cpu
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

const steps = [
  {
    title: "Initialize Hash Map",
    description: "Create an empty hash map to store values and their indices. This allows for O(1) average time complexity lookups.",
    code: "const map = new Map();",
    highlight: "Map"
  },
  {
    title: "Iterate Through Array",
    description: "Start a loop to examine each number in the input array one by one.",
    code: "for (let i = 0; i < nums.length; i++) {",
    highlight: "for"
  },
  {
    title: "Calculate Complement",
    description: "For each number 'nums[i]', calculate the complement needed to reach the target.",
    code: "  const complement = target - nums[i];",
    highlight: "complement"
  },
  {
    title: "Check Map for Complement",
    description: "Check if the complement already exists in our hash map. If it does, we've found our pair!",
    code: "  if (map.has(complement)) {",
    highlight: "map.has"
  },
  {
    title: "Return Result",
    description: "If the complement exists, return the index of the complement and the current index.",
    code: "    return [map.get(complement), i];",
    highlight: "return"
  },
  {
    title: "Store Current Value",
    description: "If the complement wasn't found, store the current number and its index in the map for future checks.",
    code: "  map.set(nums[i], i);\n}",
    highlight: "map.set"
  }
];

export function TwoSumPage() {
  const [currentStep, setCurrentStep] = useState(0);

  const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, steps.length - 1));
  const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 0));
  const reset = () => setCurrentStep(0);

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-headline font-bold text-on-surface">Two Sum Walkthrough</h1>
          <p className="text-on-surface-variant mt-1">Interactive architectural logic flow for array hashing.</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={reset}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-surface-container-high text-on-surface hover:bg-surface-container-highest transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            Reset
          </button>
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-on-primary hover:bg-primary-container transition-colors">
            <Play className="w-4 h-4" />
            Execute
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Logic Visualization */}
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-panel rounded-3xl p-8 min-h-[400px] flex flex-col">
            <div className="flex items-center gap-4 mb-8">
              <div className="flex items-center gap-2 px-3 py-1 bg-surface-container-lowest rounded-full border border-outline-variant/30">
                <Hash className="w-3 h-3 text-primary" />
                <span className="text-xs font-mono">nums: [2, 7, 11, 15]</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-1 bg-surface-container-lowest rounded-full border border-outline-variant/30">
                <Target className="w-3 h-3 text-primary" />
                <span className="text-xs font-mono">target: 9</span>
              </div>
            </div>

            <div className="flex-1 flex items-center justify-center relative">
              <AnimatePresence mode="wait">
                <motion.div 
                  key={currentStep}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.05 }}
                  className="text-center space-y-4"
                >
                  <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center mx-auto border border-primary/30">
                    <Cpu className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-headline font-semibold">{steps[currentStep].title}</h3>
                  <p className="text-on-surface-variant max-w-md mx-auto leading-relaxed">
                    {steps[currentStep].description}
                  </p>
                </motion.div>
              </AnimatePresence>

              {/* Decorative Flow Lines */}
              <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-10">
                <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary to-transparent"></div>
                <div className="absolute top-0 left-1/2 w-px h-full bg-gradient-to-b from-transparent via-primary to-transparent"></div>
              </div>
            </div>

            <div className="flex items-center justify-between mt-8">
              <div className="flex gap-2">
                {steps.map((_, i) => (
                  <div 
                    key={i}
                    className={cn(
                      "h-1.5 rounded-full transition-all duration-300",
                      i === currentStep ? "w-8 bg-primary" : "w-1.5 bg-outline-variant/30"
                    )}
                  />
                ))}
              </div>
              <div className="flex gap-4">
                <button 
                  onClick={prevStep}
                  disabled={currentStep === 0}
                  className="p-2 rounded-full bg-surface-container-high text-on-surface disabled:opacity-30 hover:bg-surface-container-highest transition-colors"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button 
                  onClick={nextStep}
                  disabled={currentStep === steps.length - 1}
                  className="p-2 rounded-full bg-primary text-on-primary disabled:opacity-30 hover:bg-primary-container transition-colors"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </div>
            </div>
          </div>

          <div className="code-block rounded-2xl p-6 font-mono text-sm leading-relaxed">
            <div className="flex items-center justify-between mb-4 border-b border-outline-variant/20 pb-2">
              <span className="text-on-surface-variant text-xs uppercase tracking-widest">Architectural Implementation</span>
              <span className="text-primary text-xs">JavaScript (ES6+)</span>
            </div>
            <pre className="text-on-surface/90">
              {steps.map((step, i) => (
                <div 
                  key={i}
                  className={cn(
                    "transition-colors duration-300 px-2 rounded",
                    i === currentStep ? "bg-primary/10 text-primary" : "opacity-50"
                  )}
                >
                  {step.code}
                </div>
              ))}
            </pre>
          </div>
        </div>

        {/* Sidebar Info */}
        <div className="space-y-6">
          <div className="glass-panel rounded-3xl p-6 space-y-4">
            <h4 className="font-headline font-bold text-sm uppercase tracking-widest text-primary">Complexity Analysis</h4>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-3 bg-surface-container-lowest rounded-xl border border-outline-variant/20">
                <span className="text-sm text-on-surface-variant">Time Complexity</span>
                <span className="font-mono text-primary">O(n)</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-surface-container-lowest rounded-xl border border-outline-variant/20">
                <span className="text-sm text-on-surface-variant">Space Complexity</span>
                <span className="font-mono text-primary">O(n)</span>
              </div>
            </div>
          </div>

          <div className="glass-panel rounded-3xl p-6 space-y-4">
            <h4 className="font-headline font-bold text-sm uppercase tracking-widest text-primary">Memory State</h4>
            <div className="space-y-2">
              <div className="p-3 bg-surface-container-lowest rounded-xl border border-outline-variant/20 font-mono text-xs">
                <div className="flex justify-between text-on-surface-variant mb-1">
                  <span>Key</span>
                  <span>Value</span>
                </div>
                <div className="h-px bg-outline-variant/20 my-2"></div>
                <div className="space-y-1">
                  <div className="flex justify-between text-primary">
                    <span>2</span>
                    <span>0</span>
                  </div>
                  <div className="flex justify-between opacity-50">
                    <span>7</span>
                    <span>1</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <button className="w-full py-4 rounded-2xl bg-surface-container-highest text-on-surface font-semibold hover:bg-surface-container-highest/80 transition-all flex items-center justify-center gap-2 group">
            Next Challenge
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
}
