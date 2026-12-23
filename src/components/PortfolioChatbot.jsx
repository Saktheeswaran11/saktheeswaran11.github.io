import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  MessageSquare,
  X,
  Send,
  Sparkles,
  Trash2,
  ArrowUpRight,
  Download,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { QUICK_PROMPTS, getPortfolioReply } from '../data/chatbotEngine';

const INITIAL_MESSAGE = {
  id: 'welcome',
  role: 'bot',
  text: `Hi! I'm ${PROFILE.name}'s portfolio assistant. Ask me anything about his skills, internships, projects, education, or how to get in touch.`,
  action: null,
};

function renderFormattedText(text) {
  return text.split('\n').map((line, i) => {
    const parts = line.split(/(\*\*[^*]+\*\*)/g);
    return (
      <p key={i} className={i > 0 ? 'mt-1.5' : ''}>
        {parts.map((part, j) =>
          part.startsWith('**') && part.endsWith('**') ? (
            <strong key={j} className="font-semibold text-white">
              {part.slice(2, -2)}
            </strong>
          ) : (
            <span key={j}>{part}</span>
          )
        )}
      </p>
    );
  });
}

export default function PortfolioChatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typing, open]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' && open) setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const sendQuestion = (question) => {
    const clean = question.trim();
    if (!clean) return;

    const userMsg = { id: `u-${Date.now()}`, role: 'user', text: clean };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setTyping(true);

    setTimeout(() => {
      const reply = getPortfolioReply(clean);
      setMessages((prev) => [
        ...prev,
        { id: `b-${Date.now()}`, role: 'bot', text: reply.text, action: reply.action },
      ]);
      setTyping(false);
    }, 320);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendQuestion(input);
  };

  const handleAction = (action) => {
    if (!action) return;
    if (action.type === 'download') {
      const a = document.createElement('a');
      a.href = PROFILE.resumeUrl;
      a.download = PROFILE.resumeFileName;
      document.body.appendChild(a);
      a.click();
      a.remove();
    } else if (action.type === 'scroll' && action.target) {
      document.querySelector(action.target)?.scrollIntoView({ behavior: 'smooth' });
      setOpen(false);
    }
  };

  return (
    <div className="fixed bottom-6 left-6 z-50">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            className="glass-card mb-3 flex h-[480px] max-h-[75vh] w-[calc(100vw-3rem)] max-w-sm flex-col overflow-hidden rounded-3xl border border-violet-400/35 bg-[#07070F]/95 shadow-2xl shadow-violet-900/30 backdrop-blur-2xl"
            role="dialog"
            aria-label="Portfolio Assistant Chatbot"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-4 py-3.5">
              <div className="flex items-center gap-3">
                <div className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-violet-400/35 bg-gradient-to-br from-violet-600/30 to-sky-500/20 font-display text-sm font-bold text-white">
                  {PROFILE.initials}
                  <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#07070F] bg-emerald-400" />
                </div>
                <div>
                  <p className="font-display text-sm font-semibold text-white leading-tight">
                    Ask {PROFILE.name}
                  </p>
                  <p className="inline-flex items-center gap-1 font-mono text-[10px] text-sky-300">
                    <Sparkles className="h-2.5 w-2.5" /> Portfolio Q&amp;A Assistant
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setMessages([INITIAL_MESSAGE])}
                  aria-label="Clear chat"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-white/5 hover:text-white"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close chat"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-white/5 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4 text-xs leading-relaxed">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 ${
                      msg.role === 'user'
                        ? 'rounded-br-sm bg-gradient-to-r from-violet-600 to-sky-500 text-white'
                        : 'rounded-bl-sm border border-white/10 bg-white/[0.04] text-slate-200'
                    }`}
                  >
                    {renderFormattedText(msg.text)}
                    {msg.action && (
                      <button
                        type="button"
                        onClick={() => handleAction(msg.action)}
                        className="mt-2.5 inline-flex items-center gap-1.5 rounded-full border border-sky-400/35 bg-sky-500/10 px-3 py-1 font-mono text-[10px] font-medium text-sky-200 transition hover:bg-sky-500/20 hover:text-white"
                      >
                        {msg.action.type === 'download' ? (
                          <Download className="h-3 w-3" />
                        ) : (
                          <ArrowUpRight className="h-3 w-3" />
                        )}
                        {msg.action.label}
                      </button>
                    )}
                  </div>
                </div>
              ))}
              {typing && (
                <div className="flex items-start">
                  <div className="rounded-2xl rounded-bl-sm border border-white/10 bg-white/[0.04] px-3.5 py-2.5">
                    <span className="inline-flex gap-1">
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-violet-400" />
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-purple-400 [animation-delay:0.12s]" />
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-sky-400 [animation-delay:0.24s]" />
                    </span>
                  </div>
                </div>
              )}
              <div ref={endRef} />
            </div>

            {/* Quick Prompts */}
            <div className="flex gap-1.5 overflow-x-auto border-t border-white/5 px-3 py-2">
              {QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => sendQuestion(prompt)}
                  className="shrink-0 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[10px] text-slate-300 transition hover:border-violet-400/50 hover:text-white"
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Input */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t border-white/10 bg-[#050508]/90 px-3 py-2.5"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about skills, projects..."
                aria-label="Ask a question about Saktheeswaran"
                className="flex-1 bg-transparent px-2 text-xs text-white placeholder:text-slate-500 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Send message"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-r from-violet-600 to-sky-500 text-white transition hover:scale-105"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? 'Close portfolio assistant' : 'Open portfolio assistant'}
        className="inline-flex items-center gap-2 rounded-full border border-violet-400/45 bg-gradient-to-r from-violet-600/90 to-sky-500/90 px-4 py-3 text-xs font-medium text-white shadow-lg shadow-violet-600/30 backdrop-blur-xl transition hover:from-violet-500 hover:to-sky-400"
      >
        {open ? <X className="h-4 w-4" /> : <MessageSquare className="h-4 w-4" />}
        <span className="hidden sm:inline">{open ? 'Close Chat' : 'Ask Portfolio AI'}</span>
      </motion.button>
    </div>
  );
}
