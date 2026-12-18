import { useState, useRef, useEffect } from 'react';

// Point this to your Cloudflare Worker or Mini-PC Cloudflare Tunnel endpoint.
// Expected contract: POST JSON { messages: [{ role, content }] } -> returns { reply: "..." }
// Leave as '' to run in built-in local demo mode.
const CHAT_API_URL = '';

const INITIAL_MESSAGES = [
  {
    role: 'assistant',
    content:
      "Hi! I'm PBesstDev's portfolio assistant. Ask me about my SNHU capstone enhancements, StudyApp, or the Android Inventory App.",
  },
];

function getDemoReply(text) {
  const q = text.toLowerCase();
  if (q.includes('studyapp') || q.includes('flashcard')) {
    return 'StudyApp is a React flashcard app with draggable swipe-to-study cards, semantic AI search, and save/load support. Check it out on the Projects tab!';
  }
  if (q.includes('android') || q.includes('inventory')) {
    return 'The Android Inventory App is a native mobile app using SQLite for CRUD persistence, user authentication, and low-stock SMS notifications.';
  }
  if (q.includes('capstone') || q.includes('artifact')) {
    return 'The capstone covers Software Design & Engineering, Algorithms & Data Structures, and Databases—all accessible under the Capstone Artifacts tab.';
  }
  return 'Demo mode is active! Set CHAT_API_URL in src/components/AiChatDrawer.jsx to connect this drawer to your Mini-PC Ollama tunnel or serverless LLM API.';
}

export default function AiChatDrawer() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  async function handleSubmit(e) {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || isLoading) return;

    const updated = [...messages, { role: 'user', content: trimmed }];
    setMessages(updated);
    setInput('');
    setIsLoading(true);

    try {
      if (!CHAT_API_URL) {
        await new Promise((r) => setTimeout(r, 350));
        setMessages([...updated, { role: 'assistant', content: getDemoReply(trimmed) }]);
      } else {
        const res = await fetch(CHAT_API_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ messages: updated }),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        setMessages([
          ...updated,
          { role: 'assistant', content: data.reply || 'No response received.' },
        ]);
      }
    } catch (err) {
      console.error('Chat API error:', err);
      setMessages([
        ...updated,
        {
          role: 'assistant',
          content: 'The AI assistant is currently offline. Feel free to explore the portfolio tabs or check out my GitHub repos!',
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <>
      {isOpen && (
        <aside className="chat-drawer" aria-label="Portfolio AI Assistant">
          <div className="chat-header">
            <div className="chat-title">
              <span className="chat-status" />
              <strong>Portfolio Assistant</strong>
            </div>
            <button
              type="button"
              className="chat-close"
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
            >
              ✕
            </button>
          </div>

          <div className="chat-messages">
            {messages.map((msg, idx) => (
              <div key={idx} className={`chat-bubble ${msg.role}`}>
                {msg.content}
              </div>
            ))}
            {isLoading && <div className="chat-bubble assistant">Thinking...</div>}
            <div ref={endRef} />
          </div>

          <form className="chat-form" onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Ask about my projects..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={isLoading}
            />
            <button type="submit" disabled={isLoading || !input.trim()}>
              Send
            </button>
          </form>
        </aside>
      )}

      <button
        type="button"
        className="ai-chat-fab"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? 'Close AI chat assistant' : 'Open AI chat assistant'}
        title="Ask my AI Portfolio Assistant"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2l2.2 6.8L21 11l-6.8 2.2L12 20l-2.2-6.8L3 11l6.8-2.2L12 2z" />
          <circle className="spark" cx="19" cy="5" r="1.5" />
          <circle className="spark" cx="5" cy="19" r="1.2" />
        </svg>
      </button>
    </>
  );
}
