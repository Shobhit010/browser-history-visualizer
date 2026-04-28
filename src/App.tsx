import React, { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeft, 
  ArrowRight, 
  RotateCcw, 
  Plus, 
  Info, 
  Layers, 
  History as HistoryIcon,
  MousePointer2,
  ExternalLink,
  ChevronRight,
  Database
} from 'lucide-react';
import { Page, NavigationState } from './types';
import { MOCK_PAGES } from './constants';

// --- Components ---

const Header = () => (
  <header className="h-16 border-b border-slate-800 flex items-center justify-between px-8 bg-slate-950/50 backdrop-blur-md sticky top-0 z-50">
    <div className="flex items-center gap-3">
      <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
        <HistoryIcon className="w-5 h-5 text-white" />
      </div>
      <div>
        <h1 className="font-display font-bold text-xl tracking-tight">Browser History Visualizer</h1>
        <p className="text-[10px] text-slate-500 font-mono uppercase tracking-[0.2em] leading-none">System Design Simulation v1.0</p>
      </div>
    </div>
    <div className="flex items-center gap-4">
      <div className="flex items-center px-3 py-1.5 rounded-full bg-slate-900 border border-slate-800 gap-2">
        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
        <span className="text-[11px] font-medium text-slate-400 font-mono">LIVE_LOGIC_ENGINE: ACTIVE</span>
      </div>
    </div>
  </header>
);

const NavigationStack = ({ history, currentIndex }: { history: Page[], currentIndex: number }) => {
  return (
    <div className="flex flex-col gap-2 relative">
      <div className="flex items-center gap-2 mb-4">
        <Database className="w-4 h-4 text-blue-500" />
        <h3 className="font-display font-medium text-sm text-slate-300">Navigation Stack</h3>
      </div>
      <div className="relative min-h-[400px] flex flex-col-reverse justify-end pr-4">
        <AnimatePresence mode="popLayout">
          {history.map((page, index) => {
            const isCurrent = index === currentIndex;
            const isBack = index < currentIndex;
            const isForward = index > currentIndex;
            
            return (
              <motion.div
                key={`${page.id}-${index}`}
                layout
                initial={{ opacity: 0, x: -20, scale: 0.9 }}
                animate={{ 
                  opacity: 1, 
                  x: 0, 
                  scale: isCurrent ? 1 : 0.95,
                  zIndex: history.length - index 
                }}
                exit={{ opacity: 0, scale: 0.8, x: 20 }}
                className={`
                  relative group cursor-default p-3 rounded-xl border transition-all duration-300 mb-[-12px]
                  ${isCurrent 
                    ? 'bg-slate-800 border-blue-500/50 shadow-[0_0_20px_rgba(59,130,246,0.1)]' 
                    : isBack 
                      ? 'bg-slate-900/50 border-slate-800 opacity-60 grayscale-[0.5]' 
                      : 'bg-slate-900 border-dashed border-slate-700 opacity-40'}
                `}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div 
                      className="w-2 h-2 rounded-full" 
                      style={{ backgroundColor: page.color, boxShadow: `0 0 8px ${page.color}` }} 
                    />
                    <div>
                      <span className={`text-xs font-medium ${isCurrent ? 'text-white' : 'text-slate-400'}`}>
                        {page.title}
                      </span>
                      {isCurrent && (
                        <motion.span 
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="block text-[9px] text-blue-400 font-mono mt-0.5"
                        >
                          ACTIVE_POINTER
                        </motion.span>
                      )}
                    </div>
                  </div>
                  <span className="text-[10px] font-mono text-slate-600">[{index}]</span>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
        
        {history.length === 0 && (
          <div className="flex flex-col items-center justify-center h-64 text-slate-600 border-2 border-dashed border-slate-800 rounded-2xl">
            <Layers className="w-8 h-8 mb-2 opacity-20" />
            <p className="text-xs font-mono">STACK_EMPTY</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default function App() {
  const [state, setState] = useState<NavigationState>({
    history: [MOCK_PAGES[0]],
    currentIndex: 0,
  });

  const [lastAction, setLastAction] = useState<{ type: string; details: string } | null>({
    type: 'INITIALIZE',
    details: 'Stack core loaded. Current pointer at Index 0.'
  });

  const navigateTo = useCallback((page: Page) => {
    setState(prev => {
      // Logic for branching: Clear forward history if not at the tail
      const newHistory = prev.history.slice(0, prev.currentIndex + 1);
      const isBranching = prev.currentIndex < prev.history.length - 1;
      
      setLastAction({
        type: isBranching ? 'BRANCH / PUSH' : 'PUSH',
        details: isBranching 
          ? `Cleared ${prev.history.length - 1 - prev.currentIndex} forward nodes. Pushed "${page.title}".`
          : `Added "${page.title}" to top of stack.`
      });

      return {
        history: [...newHistory, page],
        currentIndex: newHistory.length,
      };
    });
  }, []);

  const goBack = useCallback(() => {
    if (state.currentIndex > 0) {
      setState(prev => ({ ...prev, currentIndex: prev.currentIndex - 1 }));
      setLastAction({
        type: 'POP (Back)',
        details: `Pointer moved from Index ${state.currentIndex} to ${state.currentIndex - 1}.`
      });
    }
  }, [state.currentIndex]);

  const goForward = useCallback(() => {
    if (state.currentIndex < state.history.length - 1) {
      setState(prev => ({ ...prev, currentIndex: prev.currentIndex + 1 }));
      setLastAction({
        type: 'RESTORE (Forward)',
        details: `Pointer restored from Index ${state.currentIndex} to ${state.currentIndex + 1}.`
      });
    }
  }, [state.currentIndex, state.history.length]);

  const reset = useCallback(() => {
    setState({
      history: [MOCK_PAGES[0]],
      currentIndex: 0,
    });
    setLastAction({
      type: 'RESET',
      details: 'Wiping entire stack to initial state.'
    });
  }, []);

  const currentPage = state.history[state.currentIndex];

  return (
    <div id="app-root" className="min-h-screen flex flex-col font-sans select-none overflow-hidden bg-slate-950">
      <Header />
      
      <main className="flex-1 flex gap-0 h-[calc(100vh-64px)]">
        {/* Left Sidebar: Logic & Stack */}
        <aside className="w-80 border-r border-slate-900 bg-slate-950 p-6 flex flex-col gap-8 overflow-y-auto">
          <section>
            <div className="flex items-center gap-2 mb-4">
              <Info className="w-4 h-4 text-purple-400" />
              <h3 className="font-display font-medium text-sm text-slate-300">Live Engine Ops</h3>
            </div>
            <div className="bg-slate-900/50 rounded-xl border border-slate-800 p-4 font-mono">
              <AnimatePresence mode="wait">
                <motion.div
                  key={lastAction?.type}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] text-slate-500">OPERATION</span>
                    <span className="text-[10px] font-bold text-purple-400 bg-purple-400/10 px-1.5 py-0.5 rounded">
                      {lastAction?.type}
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-300 leading-relaxed">
                    {lastAction?.details}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </section>

          <section className="flex-1">
            <NavigationStack history={state.history} currentIndex={state.currentIndex} />
          </section>

          <button 
            onClick={reset}
            className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl border border-slate-800 bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white transition-all text-xs font-medium"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            RESET_SIMULATION
          </button>
        </aside>

        {/* Center: Interactive Area */}
        <div className="flex-1 flex flex-col bg-slate-900/20">
          {/* Navigation Bar Simulation */}
          <div className="p-6 border-b border-slate-900 flex items-center justify-between bg-slate-950/20 backdrop-blur-sm">
            <div className="flex items-center gap-2">
              <button 
                onClick={goBack}
                disabled={state.currentIndex === 0}
                className="p-2 rounded-lg bg-slate-800/50 hover:bg-slate-700 disabled:opacity-20 disabled:cursor-not-allowed transition-colors"
                id="back-btn"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button 
                onClick={goForward}
                disabled={state.currentIndex === state.history.length - 1}
                className="p-2 rounded-lg bg-slate-800/50 hover:bg-slate-700 disabled:opacity-20 disabled:cursor-not-allowed transition-colors"
                id="forward-btn"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 max-w-2xl mx-8 relative">
              <div className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2 flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-slate-700" />
                <span className="text-xs font-mono text-slate-400 overflow-hidden text-ellipsis whitespace-nowrap">
                  {currentPage.url}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="text-[10px] text-slate-500 font-mono text-right mr-2">
                PAGES: {state.history.length}<br/>
                INDEX: {state.currentIndex}
              </div>
            </div>
          </div>

          {/* Subview: Timeline (Horizontal) */}
          <div className="h-40 border-b border-slate-900/50 flex items-center px-8 relative overflow-hidden bg-slate-950/40">
             <div className="absolute top-4 left-8 flex items-center gap-2 pointer-events-none">
                <MousePointer2 className="w-3 h-3 text-slate-500" />
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Navigation_Flow</span>
             </div>
             
             <div className="flex items-center gap-4 py-4 overflow-x-auto overflow-y-hidden no-scrollbar w-full">
                {state.history.map((page, idx) => (
                  <React.Fragment key={`${page.id}-timeline-${idx}`}>
                    <motion.div
                      layoutId={`timeline-${page.id}-${idx}`}
                      onClick={() => {
                        setState(prev => ({ ...prev, currentIndex: idx }));
                        setLastAction({
                          type: 'JUMP',
                          details: `Navigated directly to temporal index ${idx}.`
                        });
                      }}
                      className={`
                        shrink-0 flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all hover:scale-105
                        ${idx === state.currentIndex 
                          ? 'bg-blue-600/10 border-blue-500 text-blue-100 shadow-[0_0_15px_rgba(59,130,246,0.15)] underline decoration-blue-500 underline-offset-4' 
                          : 'bg-slate-900 border-slate-800 text-slate-400 opacity-60 hover:opacity-100'}
                      `}
                    >
                      <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: page.color }} />
                      <span className="text-xs font-medium whitespace-nowrap">{page.title}</span>
                    </motion.div>
                    {idx < state.history.length - 1 && (
                      <ChevronRight className="shrink-0 w-3 h-3 text-slate-800" />
                    )}
                  </React.Fragment>
                ))}
             </div>
          </div>

          {/* Page Preview Simulation */}
          <div className="flex-1 p-12 overflow-y-auto flex items-center justify-center bg-[radial-gradient(circle_at_center,rgba(15,23,42,0.5)_0%,rgba(2,6,23,1)_100%)]">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentPage.id}
                initial={{ opacity: 0, scale: 0.98, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 1.02, y: -10 }}
                className="max-w-3xl w-full"
              >
                <div className="mb-2">
                   <span className="text-[10px] font-mono text-blue-500 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20 uppercase tracking-tighter">
                     {currentPage.category} Simulation
                   </span>
                </div>
                <h2 className="text-6xl font-display font-bold text-white mb-6 tracking-tight">
                  {currentPage.title}
                </h2>
                <p className="text-xl text-slate-400 mb-12 leading-relaxed">
                  {currentPage.description}
                </p>

                <div className="grid grid-cols-2 gap-4">
                  {MOCK_PAGES.filter(p => p.id !== currentPage.id).slice(0, 4).map((page) => (
                    <button
                      key={page.id}
                      onClick={() => navigateTo(page)}
                      className="group flex flex-col p-6 rounded-2xl border border-slate-800 bg-slate-900/40 hover:bg-slate-800/80 transition-all hover:border-slate-700 text-left"
                    >
                      <div className="flex items-center justify-between mb-4">
                        <div className="p-2 rounded-lg bg-slate-950 group-hover:bg-slate-900 transition-colors">
                          <ExternalLink className="w-4 h-4 text-slate-400" />
                        </div>
                        <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: page.color }} />
                      </div>
                      <span className="text-lg font-display font-semibold text-white mb-1">
                        Go to {page.title}
                      </span>
                      <span className="text-[11px] text-slate-500 font-mono uppercase tracking-wide">
                        Target_{page.id}.simualtion
                      </span>
                    </button>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </main>

      {/* Instructional Layer (Overlay hint) */}
      <div className="fixed bottom-6 right-6 z-50">
        <div className="bg-slate-900 border border-slate-800 px-4 py-3 rounded-2xl shadow-2xl flex items-center gap-4 max-w-sm">
           <div className="w-10 h-10 rounded-full bg-blue-600/10 flex items-center justify-center shrink-0">
              <Plus className="w-5 h-5 text-blue-400" />
           </div>
           <div>
              <p className="text-xs text-white font-medium mb-0.5">Understanding Branching</p>
              <p className="text-[11px] text-slate-400 leading-tight">
                Click a link while viewing a historical page to see the forward stack clear.
              </p>
           </div>
        </div>
      </div>
    </div>
  );
}
