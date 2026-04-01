import React from 'react';
import { 
  User, 
  Shield, 
  Bell, 
  Monitor, 
  Cpu, 
  ChevronRight,
  Save
} from 'lucide-react';

export function SettingsPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-headline font-bold text-on-surface">Account Parameters</h1>
        <p className="text-on-surface-variant mt-1">Configure your architectural environment and credentials.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar Tabs */}
        <div className="lg:col-span-1 space-y-2">
          {[
            { icon: User, label: 'Profile', active: true },
            { icon: Shield, label: 'Security', active: false },
            { icon: Bell, label: 'Notifications', active: false },
            { icon: Monitor, label: 'Appearance', active: false },
            { icon: Cpu, label: 'API Access', active: false },
          ].map((item, i) => (
            <button 
              key={i}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                item.active 
                  ? 'bg-primary/10 text-primary border border-primary/20' 
                  : 'text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'
              }`}
            >
              <item.icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="lg:col-span-3 space-y-6">
          <div className="glass-panel rounded-3xl p-8 space-y-8">
            <div className="flex items-center gap-6">
              <div className="w-24 h-24 rounded-full bg-surface-container-highest border-2 border-primary/30 flex items-center justify-center relative group cursor-pointer">
                <User className="w-12 h-12 text-on-surface-variant group-hover:text-primary transition-colors" />
                <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-[10px] font-bold text-white uppercase tracking-widest">Change</span>
                </div>
              </div>
              <div>
                <h3 className="text-xl font-headline font-bold">Emerald Architect</h3>
                <p className="text-on-surface-variant">Senior System Designer • Level 42</p>
                <div className="flex gap-2 mt-2">
                  <span className="px-2 py-0.5 bg-primary/10 text-primary text-[10px] font-bold rounded border border-primary/20 uppercase tracking-widest">Pro</span>
                  <span className="px-2 py-0.5 bg-surface-container-highest text-on-surface-variant text-[10px] font-bold rounded border border-outline-variant/30 uppercase tracking-widest">Verified</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant ml-2">Display Name</label>
                <input 
                  type="text" 
                  defaultValue="Emerald Architect"
                  className="w-full bg-surface-container-lowest border border-outline-variant/30 rounded-xl px-4 py-3 text-on-surface focus:outline-none focus:border-primary/50 transition-all text-sm"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant ml-2">Email Address</label>
                <input 
                  type="email" 
                  defaultValue="architect@emerald.io"
                  className="w-full bg-surface-container-lowest border border-outline-variant/30 rounded-xl px-4 py-3 text-on-surface focus:outline-none focus:border-primary/50 transition-all text-sm"
                />
              </div>
              <div className="space-y-2 md:col-span-2">
                <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant ml-2">Architectural Bio</label>
                <textarea 
                  defaultValue="Specializing in distributed systems and high-performance algorithm synthesis."
                  className="w-full h-24 bg-surface-container-lowest border border-outline-variant/30 rounded-xl p-4 text-on-surface focus:outline-none focus:border-primary/50 transition-all text-sm resize-none"
                />
              </div>
            </div>

            <div className="pt-6 border-t border-outline-variant/20 flex justify-end">
              <button className="flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-on-primary hover:bg-primary-container transition-all font-bold shadow-lg shadow-primary/20">
                <Save className="w-4 h-4" />
                Synchronize Parameters
              </button>
            </div>
          </div>

          <div className="glass-panel rounded-3xl p-8 border-error/20">
            <h4 className="text-error font-headline font-bold text-lg mb-2">Danger Zone</h4>
            <p className="text-on-surface-variant text-sm mb-6">Once you terminate your architectural identity, all logic flows and practice data will be permanently purged.</p>
            <button className="px-6 py-3 rounded-xl border border-error/30 text-error hover:bg-error/10 transition-all font-bold text-sm">
              Purge Identity
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
