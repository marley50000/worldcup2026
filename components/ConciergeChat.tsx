
import React, { useState, useRef, useEffect } from 'react';
import { getGeminiResponse } from '../services/geminiService';
import { ChatMessage } from '../types';

const ConciergeChat: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: "Welcome! I'm your World Cup 2026 Concierge. Need help with the 50 exclusive slots or the visa process?" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSend = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim() || isLoading) return;

    const userText = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userText }]);
    setIsLoading(true);

    const response = await getGeminiResponse(userText);
    setMessages(prev => [...prev, { role: 'model', text: response }]);
    setIsLoading(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Trigger Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="h-16 w-16 bg-sky-600 rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform duration-300 relative group border-4 border-slate-900"
      >
        <div className="absolute inset-0 rounded-full animate-ping bg-sky-500/30 opacity-75"></div>
        {isOpen ? <i className="fas fa-times text-2xl"></i> : <i className="fas fa-comment-dots text-2xl"></i>}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="absolute bottom-20 right-0 w-[90vw] sm:w-[380px] h-[500px] glass-morphism rounded-3xl shadow-2xl overflow-hidden flex flex-col border border-sky-500/30 animate-in slide-in-from-bottom-5 duration-300">
          <div className="bg-sky-600 p-4 flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-white/20 flex items-center justify-center">
              <i className="fas fa-robot text-white"></i>
            </div>
            <div>
              <h3 className="font-bold text-sm">2026 Concierge</h3>
              <div className="flex items-center gap-1">
                <div className="h-1.5 w-1.5 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-[10px] text-sky-100 uppercase font-bold tracking-widest">Online Assistant</span>
              </div>
            </div>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-950/40">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${m.role === 'user' ? 'bg-sky-600 text-white rounded-tr-none' : 'bg-slate-800 text-slate-200 rounded-tl-none border border-slate-700'}`}>
                  {m.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-slate-800 p-3 rounded-2xl rounded-tl-none flex gap-1">
                  <div className="h-1.5 w-1.5 bg-slate-500 rounded-full animate-bounce"></div>
                  <div className="h-1.5 w-1.5 bg-slate-500 rounded-full animate-bounce delay-75"></div>
                  <div className="h-1.5 w-1.5 bg-slate-500 rounded-full animate-bounce delay-150"></div>
                </div>
              </div>
            )}
          </div>

          <form onSubmit={handleSend} className="p-3 border-t border-white/10 flex gap-2">
            <input 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about fees or slots..."
              className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
            <button 
              type="submit"
              disabled={isLoading}
              className="h-10 w-10 bg-sky-600 rounded-xl flex items-center justify-center hover:bg-sky-500 transition-colors"
            >
              <i className="fas fa-paper-plane"></i>
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default ConciergeChat;
