'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, BrainCircuit } from 'lucide-react';

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'আমি জাস্টিন সাং-এর শেখানোর পদ্ধতি অনুসরণ করি। আপনি কী শিখতে চান বা কোন সমস্যায় পড়েছেন তা আমাকে জানান।' }
  ]);
  const [input, setInput] = useState('');
  const [isThinking, setIsThinking] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = input.trim();
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setInput('');
    setIsThinking(true);

    // Mock API response implementing Socratic questioning
    setTimeout(() => {
      setIsThinking(false);
      let botReply = '';
      if (userMessage.includes('মুখস্থ') || userMessage.includes('memorize')) {
        botReply = 'তুমি কেন এটি মুখস্থ করার চেষ্টা করছ, এর পেছনের কারণটা বোঝার বদলে? মনে রেখো, প্যাসিভ রিডিং আমাদের কেবল শেখার বিভ্রম দেয়।';
      } else {
        botReply = 'আপনার শেখার প্রক্রিয়ায় এটি কীভাবে ফিট করে? এর সাথে আপনি আগে যা শিখেছেন তার কোনো সম্পর্ক কি আপনি দেখতে পাচ্ছেন?';
      }
      setMessages(prev => [...prev, { role: 'assistant', content: botReply }]);
    }, 1500);
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 p-4 rounded-full bg-cyber-purple text-white shadow-[0_0_20px_#9d4edd] hover:scale-110 transition-transform z-50 flex items-center justify-center"
      >
        <MessageCircle size={28} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className="fixed bottom-24 right-6 w-[350px] sm:w-[400px] h-[500px] bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl z-50 flex flex-col overflow-hidden"
          >
            <div className="p-4 bg-slate-800 flex justify-between items-center border-b border-slate-700">
              <div className="flex items-center gap-2">
                <BrainCircuit className="text-electric-blue" />
                <h3 className="font-bold text-lg">সক্রেটিক টিউটর (Socratic Tutor)</h3>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-white">
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 p-4 overflow-y-auto flex flex-col gap-4">
              {messages.map((msg, idx) => (
                <div key={idx} className={`max-w-[80%] p-3 rounded-2xl ${msg.role === 'assistant' ? 'bg-slate-800 text-slate-200 self-start rounded-tl-none' : 'bg-cyber-purple text-white self-end rounded-tr-none'}`}>
                  {msg.content}
                </div>
              ))}
              {isThinking && (
                <div className="max-w-[80%] p-3 rounded-2xl bg-slate-800 text-slate-400 self-start rounded-tl-none flex items-center gap-2">
                  <BrainCircuit size={16} className="animate-pulse text-neon-pink" />
                  <span className="text-sm">শিক্ষার্থীর জ্ঞানীয় চাপ বিশ্লেষণ করছি...</span>
                </div>
              )}
            </div>

            <form onSubmit={handleSubmit} className="p-4 bg-slate-800 border-t border-slate-700 flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="আপনার প্রশ্ন এখানে লিখুন..."
                className="flex-1 bg-slate-900 border border-slate-700 rounded-full px-4 py-2 text-sm focus:outline-none focus:border-cyber-purple text-white"
              />
              <button type="submit" className="p-2 bg-cyber-purple rounded-full text-white hover:bg-purple-600 transition-colors">
                <Send size={20} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
