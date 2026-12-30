import React, { useState, useRef, useEffect } from 'react'
import DashboardLayout from '../Components/layout/DashboardLayout'

const quickQuestions = [
  "How can I save more money monthly?",
  "Where am I wasting money?",
  "Suggest a budget plan for ₹85,000 income",
  "How to control shopping expenses?",
];

const cannedReplies = {
  "How can I save more money monthly?":
    "Start by paying yourself first: move 15–20% of your salary into savings the day it arrives, before you spend anything. Then trim food delivery, pause low-value subscriptions, and set a weekly cap on discretionary spending. Even small, consistent cuts add up to a meaningful amount over a few months.",
  "Where am I wasting money?":
    "The most common leaks are recurring subscriptions you rarely use, frequent impulse UPI payments, food delivery orders, and small repeated cash withdrawals that go untracked. Review your last month's transactions in these four areas and cancel or limit whatever doesn't add real value.",
  "Suggest a budget plan for ₹85,000 income":
    "A balanced split for ₹85,000 could look like this: Housing ₹25,000, Food & Dining ₹10,000, Transport ₹5,000, Shopping ₹6,000, Entertainment ₹4,000, Utilities & bills ₹5,000, and Savings & investments ₹25,000 (about 30%). Adjust the numbers to match your actual fixed costs.",
  "How to control shopping expenses?":
    "Set a weekly shopping cap and stick to it. Wait 24–48 hours before buying non-essential items, remove saved cards from shopping apps, and unsubscribe from promotional emails. Tracking each purchase for a month will also show you where the impulse buys are happening.",
};

const defaultReply =
  "That's a good question. A solid approach is to track your income and expenses, set clear limits for each category, save a fixed portion of your income first, and review your spending every week. If you share more details, I can give you more specific suggestions.";

function AiChat() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      role: 'assistant',
      text: "Hello there! I am your AI Financial Advisor. Ask me anything about savings, budgeting, money waste, expense planning or financial discipline.",
    },
  ]);
  const [input, setInput] = useState('');
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const reply = cannedReplies[trimmed] || defaultReply;

    setMessages((prev) => [
      ...prev,
      { id: prev.length + 1, role: 'user', text: trimmed },
      { id: prev.length + 2, role: 'assistant', text: reply },
    ]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
    setInput('');
  };

  return (
    <DashboardLayout title={"AI Chat Advisor"}>
      <div className='grid grid-cols-1 lg:grid-cols-12 gap-5 w-full'>
        {/* Quick Financial Questions */}
        <div className='lg:col-span-4 bg-white dark:bg-[#111827] rounded-2xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6 h-fit'>
          <h3 className='text-lg sm:text-xl font-semibold text-slate-900 dark:text-slate-100 mb-4'>
            Quick Financial Questions
          </h3>
          <div className='space-y-3'>
            {quickQuestions.map((question) => (
              <button
                key={question}
                type='button'
                onClick={() => sendMessage(question)}
                className='w-full text-left px-4 py-3.5 rounded-xl border border-indigo-100 dark:border-slate-700 bg-indigo-50/70 dark:bg-slate-800/70 text-sm text-slate-600 dark:text-slate-200 leading-6 hover:bg-indigo-100/70 dark:hover:bg-slate-800 hover:border-indigo-200 dark:hover:border-slate-600 transition cursor-pointer'
              >
                {question}
              </button>
            ))}
          </div>
        </div>

        {/* Chat Conversation */}
        <div className='lg:col-span-8 bg-white dark:bg-[#111827] rounded-2xl border border-slate-200 dark:border-slate-800 flex flex-col h-[70vh] min-h-[480px] overflow-hidden'>
          <div className='flex-1 overflow-y-auto p-5 sm:p-6 space-y-4'>
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] sm:max-w-[75%] px-4 py-3 rounded-2xl text-sm leading-6 sm:leading-7 ${
                    message.role === 'user'
                      ? 'bg-[#5b3df5] text-white rounded-br-md'
                      : 'bg-slate-100 dark:bg-slate-800/70 text-slate-700 dark:text-slate-200 rounded-bl-md'
                  }`}
                >
                  {message.text}
                </div>
              </div>
            ))}
            <div ref={bottomRef} />
          </div>

          <form
            onSubmit={handleSubmit}
            className='border-t border-slate-200 dark:border-slate-800 p-4 flex items-center gap-3'
          >
            <input
              type='text'
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder='Ask your financial question...'
              className='flex-1 min-w-0 px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/70 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 outline-none focus:border-[#5b3df5] transition'
            />
            <button
              type='submit'
              className='px-5 sm:px-6 py-3 bg-[#5b3df5] text-white rounded-xl text-sm font-medium hover:bg-[#4c30d9] active:bg-[#4329c4] transition cursor-pointer shrink-0'
            >
              Send
            </button>
          </form>
        </div>
      </div>
    </DashboardLayout>
  )
}

export default AiChat;