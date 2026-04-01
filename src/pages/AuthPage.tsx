import React, { useState } from 'react';
import { 
  Cpu, 
  Mail, 
  Lock, 
  ArrowRight, 
  Github, 
  Chrome,
  ShieldCheck
} from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

export function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden opacity-20">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[120px]"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-px h-full bg-gradient-to-b from-transparent via-primary/30 to-transparent"></div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md relative z-10"
      >
        <div className="text-center mb-8 space-y-2">
          <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl shadow-primary/20">
            <Cpu className="text-on-primary w-10 h-10" />
          </div>
          <h1 className="text-3xl font-headline font-bold text-on-surface">Emerald Terminal</h1>
          <p className="text-on-surface-variant">Initialize your architectural session</p>
        </div>

        <div className="glass-panel rounded-[2.5rem] p-8 space-y-6">
          <div className="flex p-1 bg-surface-container-lowest rounded-2xl border border-outline-variant/30">
            <button 
              onClick={() => setIsLogin(true)}
              className={cn(
                "flex-1 py-2 rounded-xl text-sm font-bold transition-all",
                isLogin ? "bg-primary text-on-primary shadow-md" : "text-on-surface-variant hover:text-on-surface"
              )}
            >
              Login
            </button>
            <button 
              onClick={() => setIsLogin(false)}
              className={cn(
                "flex-1 py-2 rounded-xl text-sm font-bold transition-all",
                !isLogin ? "bg-primary text-on-primary shadow-md" : "text-on-surface-variant hover:text-on-surface"
              )}
            >
              Register
            </button>
          </div>

          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant ml-2">Access Email</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant" />
                <input 
                  type="email" 
                  placeholder="architect@emerald.io"
                  className="w-full bg-surface-container-lowest border border-outline-variant/30 rounded-xl py-3 pl-12 pr-4 text-sm focus:outline-none focus:border-primary/50 transition-all"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant ml-2">Security Key</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant" />
                <input 
                  type="password" 
                  placeholder="••••••••••••"
                  className="w-full bg-surface-container-lowest border border-outline-variant/30 rounded-xl py-3 pl-12 pr-4 text-sm focus:outline-none focus:border-primary/50 transition-all"
                />
              </div>
            </div>

            {isLogin && (
              <div className="flex justify-end">
                <button className="text-xs text-primary hover:underline font-medium">Forgot Access Key?</button>
              </div>
            )}

            <button className="w-full py-4 rounded-2xl bg-primary text-on-primary font-bold text-lg hover:bg-primary-container transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-2 group">
              {isLogin ? 'Initialize Session' : 'Create Identity'}
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </form>

          <div className="relative py-4">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-outline-variant/20"></div>
            </div>
            <div className="relative flex justify-center text-xs uppercase tracking-widest font-bold">
              <span className="bg-surface-container-highest px-4 text-on-surface-variant">Or Connect Via</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button className="flex items-center justify-center gap-2 py-3 rounded-xl bg-surface-container-lowest border border-outline-variant/30 hover:bg-surface-container-high transition-all text-sm font-medium">
              <Github className="w-4 h-4" />
              GitHub
            </button>
            <button className="flex items-center justify-center gap-2 py-3 rounded-xl bg-surface-container-lowest border border-outline-variant/30 hover:bg-surface-container-high transition-all text-sm font-medium">
              <Chrome className="w-4 h-4" />
              Google
            </button>
          </div>
        </div>

        <div className="mt-8 flex items-center justify-center gap-2 text-on-surface-variant text-xs">
          <ShieldCheck className="w-4 h-4 text-primary" />
          End-to-End Encrypted Architectural Tunnel
        </div>
      </motion.div>
    </div>
  );
}
