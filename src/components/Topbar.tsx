import React from 'react';
import { Search, Bell, User } from 'lucide-react';

export function Topbar() {
  return (
    <header className="h-16 border-b border-outline-variant/20 bg-surface-container-lowest/80 backdrop-blur-md flex items-center justify-between px-8 sticky top-0 z-10">
      <div className="flex items-center gap-4 flex-1 max-w-xl">
        <div className="relative w-full group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant group-focus-within:text-primary transition-colors" />
          <input 
            type="text" 
            placeholder="Search architectural patterns..."
            className="w-full bg-surface-container-high border border-outline-variant/30 rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="p-2 text-on-surface-variant hover:text-on-surface transition-colors relative">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full border-2 border-surface-container-lowest"></span>
        </button>
        
        <div className="h-8 w-px bg-outline-variant/20 mx-2"></div>
        
        <div className="flex items-center gap-3 pl-2 cursor-pointer group">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-medium text-on-surface group-hover:text-primary transition-colors">Emerald User</p>
            <p className="text-xs text-on-surface-variant">Senior Architect</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-surface-container-highest border border-outline-variant/30 flex items-center justify-center overflow-hidden group-hover:border-primary/50 transition-all">
            <User className="w-6 h-6 text-on-surface-variant group-hover:text-primary transition-colors" />
          </div>
        </div>
      </div>
    </header>
  );
}
