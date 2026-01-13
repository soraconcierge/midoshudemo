
import React, { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, User, Bot, Loader2 } from 'lucide-react';
import { getGeminiResponse } from '../services/gemini';
import { ChatMessage } from '../types';

const AIDemo: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: 'こんにちは！Nexus AIへようこそ。どのようなお手伝いが必要ですか？' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    // Initial model message placeholder
    setMessages(prev => [...prev, { role: 'model', text: '' }]);

    await getGeminiResponse(userMessage, (chunk) => {
      setMessages(prev => {
        const last = prev[prev.length - 1];
        if (last.role === 'model') {
          const newMessages = [...prev];
          newMessages[newMessages.length - 1] = { ...last, text: chunk };
          return newMessages;
        }
        return prev;
      });
    });

    setIsLoading(false);
  };

  return (
    <div className="w-full max-w-2xl mx-auto glass rounded-3xl border-slate-800 shadow-2xl overflow-hidden flex flex-col h-[500px]">
      <div className="bg-slate-800/50 p-4 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
          <span className="text-sm font-bold tracking-wider text-slate-300 uppercase">Interactive Lab</span>
        </div>
        <Sparkles className="w-4 h-4 text-sky-400" />
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 scroll-smooth">
        {messages.map((msg, i) => (
          <div key={i} className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
              msg.role === 'user' ? 'bg-sky-500' : 'bg-slate-800 border border-slate-700'
            }`}>
              {msg.role === 'user' ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5 text-sky-400" />}
            </div>
            <div className={`max-w-[80%] p-4 rounded-2xl text-sm leading-relaxed ${
              msg.role === 'user' 
                ? 'bg-sky-500 text-white rounded-tr-none' 
                : 'glass border-slate-800 text-slate-200 rounded-tl-none'
            }`}>
              {msg.text || (isLoading && i === messages.length - 1 ? (
                <Loader2 className="w-4 h-4 animate-spin text-sky-400" />
              ) : '')}
            </div>
          </div>
        ))}
      </div>

      <div className="p-4 border-t border-slate-800 bg-slate-900/30">
        <div className="relative flex items-center">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="AIに質問する..."
            className="w-full bg-slate-800 border border-slate-700 rounded-full py-3 px-6 pr-12 focus:outline-none focus:border-sky-500 transition-colors text-sm"
          />
          <button 
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            className="absolute right-2 p-2 bg-sky-500 hover:bg-sky-600 disabled:bg-slate-700 disabled:opacity-50 text-white rounded-full transition-all"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
        <p className="text-[10px] text-center text-slate-500 mt-3 uppercase tracking-widest">
          Powered by Gemini 3 Flash-Preview
        </p>
      </div>
    </div>
  );
};

export default AIDemo;
