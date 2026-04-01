import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Cpu, 
  Code2, 
  Settings, 
  LogOut,
  ChevronRight
} from 'lucide-react';
import { cn } from '../lib/utils';

const navItems = [
  { icon: LayoutDashboard, label: 'Logic Flow', path: '/' },
  { icon: Cpu, label: 'Flow Generator', path: '/generator' },
  { icon: Code2, label: 'Practice Lab', path: '/practice' },
  { icon: Settings, label: 'Parameters', path: '/settings' },
];

export function Sidebar() {
  return (
    <aside className="w-64 border-r border-outline-variant/20 bg-surface-container-lowest flex flex-col h-screen sticky top-0">
      <div className="p-6 flex items-center gap-3">
        <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
          <Cpu className="text-on-primary w-5 h-5" />
        </div>
        <span className="font-headline font-bold text-lg tracking-tight text-primary">
          Architectural Scholar
        </span>
      </div>

      <nav className="flex-1 px-4 space-y-2 mt-4">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => cn(
              "flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200 group",
              isActive 
                ? "bg-primary/10 text-primary" 
                : "text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface"
            )}
          >
            <div className="flex items-center gap-3">
              <item.icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </div>
            <ChevronRight className={cn(
              "w-4 h-4 transition-transform duration-200",
              "group-hover:translate-x-1"
            )} />
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-outline-variant/20">
        <button className="w-full flex items-center gap-3 px-4 py-3 text-on-surface-variant hover:text-error transition-colors rounded-xl hover:bg-error/10">
          <LogOut className="w-5 h-5" />
          <span className="font-medium">Terminate Session</span>
        </button>
      </div>
    </aside>
  );
}
