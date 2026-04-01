import React from 'react';
import { 
  Code2, 
  Timer, 
  Database, 
  ChevronRight,
  Filter,
  Search,
  Trophy
} from 'lucide-react';
import { PROBLEMS } from '../constants';
import { cn } from '../lib/utils';

export function PracticePage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-headline font-bold text-on-surface">Practice Lab</h1>
          <p className="text-on-surface-variant mt-1">Hone your architectural skills with curated challenges.</p>
        </div>
        <div className="flex gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant" />
            <input 
              type="text" 
              placeholder="Find challenge..."
              className="bg-surface-container-high border border-outline-variant/30 rounded-xl py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-primary/50 transition-all"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-surface-container-high text-on-surface hover:bg-surface-container-highest transition-colors border border-outline-variant/30">
            <Filter className="w-4 h-4" />
            Filter
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {PROBLEMS.map((problem) => (
          <div 
            key={problem.id}
            className="glass-panel p-6 rounded-[2rem] flex flex-col space-y-6 group hover:border-primary/30 transition-all cursor-pointer"
          >
            <div className="flex justify-between items-start">
              <div className={cn(
                "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border",
                problem.difficulty === 'Easy' ? "bg-primary/10 text-primary border-primary/20" :
                problem.difficulty === 'Medium' ? "bg-yellow-500/10 text-yellow-500 border-yellow-500/20" :
                "bg-error/10 text-error border-error/20"
              )}>
                {problem.difficulty}
              </div>
              <div className="flex items-center gap-1 text-on-surface-variant">
                <Trophy className="w-3 h-3" />
                <span className="text-[10px] font-bold uppercase tracking-widest">450 XP</span>
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="text-xl font-headline font-bold text-on-surface group-hover:text-primary transition-colors">
                {problem.title}
              </h3>
              <p className="text-sm text-on-surface-variant line-clamp-2 leading-relaxed">
                {problem.description}
              </p>
            </div>

            <div className="flex items-center gap-4 pt-4 border-t border-outline-variant/20">
              <div className="flex items-center gap-2 text-xs text-on-surface-variant">
                <Database className="w-3 h-3" />
                {problem.category}
              </div>
              {problem.executionTime && (
                <div className="flex items-center gap-2 text-xs text-on-surface-variant">
                  <Timer className="w-3 h-3" />
                  {problem.executionTime}
                </div>
              )}
            </div>

            <button className="w-full py-3 rounded-xl bg-surface-container-lowest text-on-surface font-semibold group-hover:bg-primary group-hover:text-on-primary transition-all flex items-center justify-center gap-2">
              Initialize Flow
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
