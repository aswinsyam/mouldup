import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { faqData, fallbackFaqResponse } from '../../data/faq';
import { Bot, User, Send, RotateCcw, Sparkles, ArrowRight } from 'lucide-react';

export const FAQAssistant = ({ initialQuestionId = null }) => {
  const [inputQuery, setInputQuery] = useState('');
  const messagesContainerRef = useRef(null);

  const autoItem = initialQuestionId ? faqData.find((item) => item.id === Number(initialQuestionId)) : null;

  const welcomeMsg = {
    id: 'welcome',
    sender: 'bot',
    text: 'Welcome to MOULD UP Assistant! I can help answer common questions regarding coaching protocols, pricing, e-books, or fitness tools. Click any question below to see its exact answer.',
    action: null,
    time: 'Just now'
  };

  // Seed welcome message (plus the auto-selected answer when linked from another page).
  // Seeding during render avoids setState inside an effect.
  const [messages, setMessages] = useState(() => {
    const msgs = [welcomeMsg];
    if (autoItem) {
      msgs.push(
        { id: `user-auto-${autoItem.id}`, sender: 'user', text: autoItem.question, time: 'Just now' },
        { id: `bot-auto-${autoItem.id}`, sender: 'bot', text: autoItem.answer, action: autoItem.action, time: 'Just now' }
      );
    }
    return msgs;
  });

  // Auto-scroll messages container only when new messages are added
  useEffect(() => {
    if (messages.length > 1 && messagesContainerRef.current) {
      messagesContainerRef.current.scrollTo({
        top: messagesContainerRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [messages]);

  const handleSelectQuestion = useCallback((faqItem) => {
    const userMsg = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: faqItem.question,
      time: 'Just now'
    };

    const botMsg = {
      id: `bot-${Date.now() + 1}`,
      sender: 'bot',
      text: faqItem.answer,
      action: faqItem.action,
      time: 'Just now'
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
  }, []);

  const handleFreeTextSubmit = (e) => {
    e.preventDefault();
    if (!inputQuery.trim()) return;

    const query = inputQuery.trim().toLowerCase();
    const userMsg = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: inputQuery,
      time: 'Just now'
    };

    // Find match in predefined questions or answers
    const match = faqData.find(
      (item) =>
        item.question.toLowerCase().includes(query) ||
        item.answer.toLowerCase().includes(query) ||
        query.includes(item.category.toLowerCase())
    );

    let botMsg;
    if (match) {
      botMsg = {
        id: `bot-${Date.now() + 1}`,
        sender: 'bot',
        text: match.answer,
        action: match.action,
        time: 'Just now'
      };
    } else {
      botMsg = {
        id: `bot-${Date.now() + 1}`,
        sender: 'bot',
        text: `"${inputQuery}" is outside our predefined FAQ library. ${fallbackFaqResponse.answer}`,
        action: fallbackFaqResponse.action,
        time: 'Just now'
      };
    }

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInputQuery('');
  };

  const handleReset = () => {
    setMessages([
      {
        id: 'welcome',
        sender: 'bot',
        text: 'Conversation reset. Please select a question below or search our knowledge base.',
        action: null,
        time: 'Just now'
      }
    ]);
  };

  return (
    <div className="rounded bg-[#111111] border border-[#292929] overflow-hidden flex flex-col h-[650px] shadow-2xl">
      {/* Header bar */}
      <div className="p-4 bg-[#0B0B0B] border-b border-[#292929] flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-[#E50924]/20 border border-[#E50924] flex items-center justify-center text-[#E50924]">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h4 className="text-base font-barlow font-bold uppercase text-white tracking-wide">
                MOULD UP Assistant
              </h4>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            </div>
            <p className="text-[11px] text-[#A6A6A6]">Predefined Protocol & Knowledge Assistant</p>
          </div>
        </div>

        <button
          onClick={handleReset}
          className="p-2 rounded bg-[#171717] border border-[#292929] text-[#A6A6A6] hover:text-white hover:border-[#E50924] transition-colors flex items-center gap-1.5 text-xs font-barlow uppercase"
          title="Reset Conversation"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Reset</span>
        </button>
      </div>

      {/* Messages Scroll Area */}
      <div ref={messagesContainerRef} className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4 bg-[#0E0E0E]">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex items-start gap-2.5 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            {msg.sender === 'bot' && (
              <div className="w-7 h-7 rounded-full bg-[#171717] border border-[#292929] flex items-center justify-center text-[#E50924] shrink-0 mt-1">
                <Bot className="w-4 h-4" />
              </div>
            )}

            <div
              className={`max-w-[85%] sm:max-w-[75%] rounded p-3.5 sm:p-4 text-xs sm:text-sm leading-relaxed ${
                msg.sender === 'user'
                  ? 'bg-[#E50924] text-white rounded-tr-none font-medium'
                  : 'bg-[#171717] border border-[#292929] text-[#E5E2E1] rounded-tl-none'
              }`}
            >
              <p className="whitespace-pre-line">{msg.text}</p>

              {msg.action && (
                <div className="mt-3 pt-3 border-t border-[#292929]">
                  <Link
                    to={msg.action.path}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#E50924] hover:bg-[#A8071C] text-white text-xs font-barlow font-bold uppercase tracking-wider transition-colors"
                  >
                    <span>{msg.action.label}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              )}
            </div>

            {msg.sender === 'user' && (
              <div className="w-7 h-7 rounded-full bg-[#292929] flex items-center justify-center text-white shrink-0 mt-1">
                <User className="w-4 h-4" />
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Suggested Questions Carousel / Chip Tray */}
      <div className="p-3 bg-[#0B0B0B] border-t border-[#292929]">
        <div className="flex items-center gap-1.5 mb-2 text-[10px] font-barlow font-bold uppercase tracking-wider text-[#A6A6A6]">
          <Sparkles className="w-3 h-3 text-[#E50924]" />
          <span>Click a frequently asked question:</span>
        </div>
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          {faqData.map((item) => (
            <button
              key={item.id}
              onClick={() => handleSelectQuestion(item)}
              className="shrink-0 px-3 py-1.5 rounded bg-[#171717] hover:bg-[#201f1f] border border-[#292929] hover:border-[#E50924] text-[11px] text-[#C5C7CA] hover:text-white transition-colors text-left"
            >
              {item.question}
            </button>
          ))}
        </div>
      </div>

      {/* Free-text input */}
      <form onSubmit={handleFreeTextSubmit} className="p-3 bg-[#111111] border-t border-[#292929] flex items-center gap-2">
        <input
          type="text"
          value={inputQuery}
          onChange={(e) => setInputQuery(e.target.value)}
          placeholder="Ask a question or select from above..."
          className="flex-1 px-4 py-2.5 rounded bg-[#0B0B0B] border border-[#292929] text-white text-xs sm:text-sm focus:outline-none focus:border-[#C5C7CA] transition-colors"
        />
        <button
          type="submit"
          className="p-2.5 rounded bg-[#E50924] hover:bg-[#A8071C] text-white transition-colors flex items-center justify-center shrink-0"
          aria-label="Send message"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
};
