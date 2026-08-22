import React, { useState, useRef, useEffect } from 'react';
import { useEcoStore } from '../../store/useEcoStore';
import { 
  Bot, 
  Send, 
  Sparkles, 
  Trash2, 
  PlusCircle, 
  MapPin, 
  Camera, 
  HelpCircle, 
  User, 
  RefreshCw 
} from 'lucide-react';
import { sound } from '../../utils/soundEngine';

export const EcoAiChat: React.FC = () => {
  const { aiMessages, isAiThinking, sendAiMessage, clearAiChat, setActiveTab } = useEcoStore();
  const [inputQuery, setInputQuery] = useState('');
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [aiMessages, isAiThinking]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputQuery.trim() || isAiThinking) return;
    const q = inputQuery;
    setInputQuery('');
    sendAiMessage(q);
  };

  const handlePromptChipClick = (prompt: string) => {
    sendAiMessage(prompt);
  };

  return (
    <section className="relative py-12 bg-[#05080d] min-h-[90vh]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono font-bold mb-2">
              <Bot className="w-3.5 h-3.5" />
              <span>PLANETARY CONVERSATIONAL CORE</span>
            </div>
            <h2 className="text-3xl font-black text-white font-heading">
              Eco AI Intelligence Assistant
            </h2>
          </div>

          <button
            onClick={clearAiChat}
            className="px-3.5 py-1.5 rounded-xl bg-slate-900 border border-white/10 text-slate-400 hover:text-white text-xs font-mono flex items-center gap-1.5 transition-all self-start sm:self-auto"
          >
            <RefreshCw className="w-3 h-3" />
            <span>Reset Chat</span>
          </button>
        </div>

        {/* Chat Workstation Container */}
        <div className="glass-panel-glow rounded-3xl overflow-hidden border border-emerald-500/30 bg-slate-950/95 shadow-2xl flex flex-col h-[640px]">
          
          {/* Top Status Strip */}
          <div className="px-6 py-3 bg-slate-900/80 border-b border-white/5 flex items-center justify-between text-xs font-mono text-slate-400">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping inline-block" />
              <span className="text-emerald-400 font-bold">ECO AI v3.8 ACTIVE</span>
            </div>
            <div className="hidden sm:block text-slate-500">
              UN SDGs & Municipal Environmental Directives Grounded
            </div>
          </div>

          {/* Messages Scroll Area */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {aiMessages.map((msg) => {
              const isUser = msg.sender === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex gap-3.5 ${isUser ? 'justify-end' : 'justify-start'}`}
                >
                  {!isUser && (
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-cyan-500 p-0.5 shadow-md shrink-0">
                      <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center text-emerald-400">
                        <Bot className="w-5 h-5" />
                      </div>
                    </div>
                  )}

                  <div className={`max-w-2xl space-y-2 ${isUser ? 'items-end' : 'items-start'}`}>
                    <div
                      className={`p-5 rounded-2xl text-sm leading-relaxed ${
                        isUser
                          ? 'bg-emerald-600 text-slate-950 font-medium rounded-tr-none shadow-lg'
                          : 'glass-panel border border-white/10 text-slate-200 rounded-tl-none bg-slate-900/90 shadow-xl'
                      }`}
                    >
                      <div className="prose prose-invert prose-sm max-w-none space-y-2">
                        {msg.content.split('\n\n').map((para, i) => (
                          <div key={i} className="whitespace-pre-line">
                            {para}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="text-[10px] font-mono text-slate-500 px-1">
                      {msg.timestamp}
                    </div>

                    {/* Suggested Prompt Chips */}
                    {!isUser && msg.suggestedPrompts && msg.suggestedPrompts.length > 0 && (
                      <div className="pt-2 flex flex-wrap gap-1.5">
                        {msg.suggestedPrompts.map((chip, cidx) => (
                          <button
                            key={cidx}
                            onClick={() => handlePromptChipClick(chip)}
                            className="px-3 py-1 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-mono transition-all text-left"
                          >
                            + {chip}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {isUser && (
                    <div className="w-9 h-9 rounded-xl bg-slate-800 border border-white/10 flex items-center justify-center text-slate-300 shrink-0">
                      <User className="w-4 h-4" />
                    </div>
                  )}
                </div>
              );
            })}

            {/* AI Thinking Animation */}
            {isAiThinking && (
              <div className="flex gap-3.5 justify-start animate-in fade-in duration-200">
                <div className="w-9 h-9 rounded-xl bg-slate-900 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                  <Bot className="w-5 h-5 animate-pulse" />
                </div>
                <div className="glass-panel p-4 rounded-2xl border border-emerald-500/20 text-xs font-mono text-emerald-400 flex items-center gap-2 bg-slate-900/80">
                  <Sparkles className="w-4 h-4 animate-spin" />
                  <span>Synthesizing environmental blueprint...</span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Prompt Input Form */}
          <div className="p-4 bg-slate-900/90 border-t border-white/10">
            <form onSubmit={handleSend} className="flex items-center gap-2">
              <input
                type="text"
                placeholder="Ask Eco AI about waste reduction, recycling laws, cleanups, or 30-day eco plan..."
                value={inputQuery}
                onChange={(e) => setInputQuery(e.target.value)}
                className="flex-1 px-4 py-3 rounded-2xl bg-slate-950 border border-white/10 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-500/50 font-sans"
              />
              <button
                type="submit"
                disabled={!inputQuery.trim() || isAiThinking}
                className="p-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-slate-950 transition-all shadow-[0_0_15px_rgba(16,185,129,0.3)] shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
};
