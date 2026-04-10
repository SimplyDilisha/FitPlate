import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Send, Bot, User, Sparkles, Loader2 } from 'lucide-react';
import { sendMessage } from '../services/groqApi';

export default function ChatPanel({ userProfile }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Send initial greeting
  useEffect(() => {
    const initChat = async () => {
      setIsLoading(true);
      try {
        const greeting = await sendMessage(
          [{ role: 'user', content: 'Greet me based on the current time and give me one personalized nutrition tip based on my profile, the current season, and time of day. Keep it warm and brief.' }],
          userProfile
        );
        setMessages([{ role: 'assistant', content: greeting, id: Date.now() }]);
      } catch (err) {
        setMessages([{
          role: 'assistant',
          content: `Welcome to NutriSense AI! 🌿 I'm your personal nutrition coach. Ask me anything about food, nutrition, meal planning, or healthy eating. I'll tailor all my advice to your profile!`,
          id: Date.now()
        }]);
      }
      setIsLoading(false);
    };
    initChat();
  }, []);

  const handleSend = async () => {
    const text = input.trim();
    if (!text || isLoading) return;

    const userMsg = { role: 'user', content: text, id: Date.now() };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput('');
    setIsLoading(true);

    try {
      const apiMessages = newMessages.map(m => ({ role: m.role, content: m.content }));
      const response = await sendMessage(apiMessages, userProfile);
      setMessages(prev => [...prev, { role: 'assistant', content: response, id: Date.now() }]);
    } catch (err) {
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: `Sorry, I had trouble connecting. Please try again. (${err.message})`,
        id: Date.now(),
        isError: true
      }]);
    }
    setIsLoading(false);
    inputRef.current?.focus();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const quickPrompts = [
    "What should I eat right now?",
    "I'm craving something sweet",
    "Rate my lunch: dal rice sabzi",
    "I'm feeling stressed today",
    "Seasonal fruits for this month",
    "Quick breakfast ideas",
  ];

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="p-4 flex items-center gap-3" style={{ borderBottom: '1px solid #f1f5f9' }}>
        <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #16a34a, #22c55e)' }}>
          <Bot className="w-5 h-5 text-white" />
        </div>
        <div>
          <h3 className="font-bold text-sm" style={{ color: '#0f172a' }}>NutriSense Assistant</h3>
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full" style={{ background: '#22c55e' }} />
            <span className="text-xs" style={{ color: '#94a3b8' }}>Powered by AI</span>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4" style={{ background: '#fafbfc' }}>
        {messages.length === 0 && !isLoading && (
          <div className="text-center py-8">
            <Sparkles className="w-10 h-10 mx-auto mb-4" style={{ color: '#16a34a' }} />
            <p className="font-semibold" style={{ color: '#334155' }}>Your AI Nutrition Coach</p>
            <p className="text-sm mt-1" style={{ color: '#94a3b8' }}>Ask me anything about food & nutrition</p>
          </div>
        )}

        {messages.map((msg) => (
          <motion.div
            key={msg.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            {msg.role === 'assistant' && (
              <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-1" style={{ background: '#dcfce7' }}>
                <Bot className="w-4 h-4" style={{ color: '#16a34a' }} />
              </div>
            )}
            <div className="max-w-[80%] p-3 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap" style={{
              background: msg.role === 'user' ? 'linear-gradient(135deg, #16a34a, #15803d)' : msg.isError ? '#fef2f2' : 'white',
              color: msg.role === 'user' ? 'white' : msg.isError ? '#dc2626' : '#334155',
              borderTopRightRadius: msg.role === 'user' ? '4px' : '16px',
              borderTopLeftRadius: msg.role === 'assistant' ? '4px' : '16px',
              boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
            }}>
              {msg.content}
            </div>
            {msg.role === 'user' && (
              <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-1" style={{ background: '#e2e8f0' }}>
                <User className="w-4 h-4" style={{ color: '#64748b' }} />
              </div>
            )}
          </motion.div>
        ))}

        {isLoading && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-3">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0" style={{ background: '#dcfce7' }}>
              <Bot className="w-4 h-4" style={{ color: '#16a34a' }} />
            </div>
            <div className="p-3 rounded-2xl flex items-center gap-2" style={{ background: 'white', borderTopLeftRadius: '4px' }}>
              <Loader2 className="w-4 h-4 animate-spin" style={{ color: '#16a34a' }} />
              <span className="text-sm" style={{ color: '#94a3b8' }}>Thinking...</span>
            </div>
          </motion.div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Prompts */}
      {messages.length <= 1 && (
        <div className="px-4 pb-2 flex gap-2 overflow-x-auto" style={{ scrollbarWidth: 'none' }}>
          {quickPrompts.map((prompt, i) => (
            <button key={i} onClick={() => { setInput(prompt); }}
              className="shrink-0 px-3 py-1.5 rounded-full text-xs font-medium transition-all hover:scale-105"
              style={{ background: '#f0fdf4', color: '#15803d', border: '1px solid #dcfce7' }}>
              {prompt}
            </button>
          ))}
        </div>
      )}

      {/* Input */}
      <div className="p-4" style={{ borderTop: '1px solid #f1f5f9' }}>
        <div className="flex gap-2 items-end">
          <textarea
            ref={inputRef}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask about food, nutrition, meals..."
            rows={1}
            className="flex-1 resize-none text-sm"
            style={{
              padding: '12px 16px',
              background: '#f8fafc',
              border: '1px solid #e2e8f0',
              borderRadius: '14px',
              outline: 'none',
              fontFamily: 'Inter, sans-serif',
              maxHeight: '120px',
            }}
            onFocus={e => e.target.style.borderColor = '#16a34a'}
            onBlur={e => e.target.style.borderColor = '#e2e8f0'}
          />
          <button onClick={handleSend} disabled={!input.trim() || isLoading}
            className="p-3 rounded-xl transition-all"
            style={{
              background: input.trim() ? 'linear-gradient(135deg, #16a34a, #15803d)' : '#e2e8f0',
              color: input.trim() ? 'white' : '#94a3b8',
              cursor: input.trim() ? 'pointer' : 'not-allowed',
            }}>
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
