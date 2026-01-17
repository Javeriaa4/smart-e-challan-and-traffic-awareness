
import React, { useState, useRef, useEffect } from 'react';
import { getTrafficAdvice } from '../services/geminiService';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

interface ChatbotProps {
  onBack: () => void;
}

const ChatbotScreen: React.FC<ChatbotProps> = ({ onBack }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Asalam-o-Alaikum! I am Sarak Dost. How can I assist you with Pakistani traffic rules or E-Challans today?",
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom whenever messages change
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      text: input,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    const botResponse = await getTrafficAdvice(input);
    
    const botMsg: Message = {
      id: (Date.now() + 1).toString(),
      text: botResponse,
      sender: 'bot',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, botMsg]);
    setLoading(false);
  };

  const suggestions = ["What is e-challan?", "How to pay fine?", "Helmet rule?"];

  return (
    <div className="flex-1 flex flex-col bg-gray-50 h-full max-h-screen overflow-hidden">
      {/* Header */}
      <div className="bg-emerald-900 p-4 flex items-center shadow-md shrink-0">
        <button onClick={onBack} className="text-white text-2xl mr-4">←</button>
        <div className="flex items-center">
          <div className="w-10 h-10 bg-emerald-800 rounded-full flex items-center justify-center text-xl mr-3 border border-emerald-700">🤖</div>
          <div>
            <h1 className="text-white text-lg font-bold leading-tight">Sarak Dost AI</h1>
            <p className="text-emerald-300 text-[10px] uppercase font-bold tracking-widest">Active Traffic Assistant</p>
          </div>
        </div>
      </div>

      {/* Messages Area */}
      <div 
        ref={scrollRef} 
        className="flex-1 overflow-y-auto p-4 space-y-4 bg-emerald-50/30 scroll-smooth"
      >
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[80%] p-4 rounded-2xl text-sm shadow-sm ${
                msg.sender === 'user'
                  ? 'bg-emerald-600 text-white rounded-tr-none'
                  : 'bg-white text-gray-800 border border-gray-100 rounded-tl-none'
              }`}
            >
              {msg.text}
              <p className={`text-[10px] mt-1 opacity-60 ${msg.sender === 'user' ? 'text-right' : 'text-left'}`}>
                {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-white p-3 rounded-2xl rounded-tl-none border border-gray-100 flex items-center space-x-1">
              <div className="w-2 h-2 bg-emerald-300 rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-emerald-400 rounded-full animate-bounce delay-75"></div>
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce delay-150"></div>
            </div>
          </div>
        )}
      </div>

      {/* Input Section */}
      <div className="shrink-0 bg-white border-t border-gray-100 pb-safe">
        {messages.length < 5 && !loading && (
          <div className="p-3 flex gap-2 overflow-x-auto whitespace-nowrap no-scrollbar">
            {suggestions.map(s => (
              <button
                key={s}
                onClick={() => setInput(s)}
                className="bg-white px-4 py-2 rounded-full text-xs font-semibold text-emerald-700 border border-emerald-100 shadow-sm active:bg-emerald-50"
              >
                {s}
              </button>
            ))}
          </div>
        )}

        <div className="p-4 flex items-center space-x-2">
          <input
            type="text"
            placeholder="Type your question here..."
            className="flex-1 p-4 bg-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500 border-none text-sm transition-all text-emerald-700 font-medium"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          />
          <button
            onClick={handleSend}
            disabled={loading || !input.trim()}
            className="bg-emerald-900 text-white w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg active:scale-95 transition-transform disabled:opacity-50"
          >
            <span className="text-xl font-bold">→</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatbotScreen;
