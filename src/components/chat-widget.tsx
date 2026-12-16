import { useEffect, useRef, useState, type FormEvent } from 'react';
import { MessageCircle, Send, X } from 'lucide-react';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

const API_URL: string = import.meta.env.VITE_CHATBOT_API_URL || '';

const suggestions = ["What are Glenson's skills?", 'Tell me about his projects', 'How can I contact him?'];

function Chat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: 'nearest' });
  }, [messages]);

  const send = async (text: string) => {
    const message = text.trim();
    if (!message || busy) return;

    const history = messages.map(({ role, content }) => ({ role, content }));
    const replyId = crypto.randomUUID();
    const setReply = (content: string) =>
      setMessages((prev) => prev.map((m) => (m.id === replyId ? { ...m, content } : m)));

    setMessages((prev) => [
      ...prev,
      { id: crypto.randomUUID(), role: 'user', content: message },
      { id: replyId, role: 'assistant', content: '' },
    ]);
    setInput('');
    setBusy(true);

    try {
      const response = await fetch(`${API_URL}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message, history }),
      });
      if (!response.ok || !response.body) throw new Error(`Chat request failed: ${response.status}`);

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let reply = '';
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        reply += decoder.decode(value, { stream: true });
        setReply(reply);
      }
    } catch {
      setReply('The assistant is unavailable right now. You can email Glenson from the contact section.');
    } finally {
      setBusy(false);
    }
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    send(input);
  };

  return (
    <>
      <button
        type="button"
        popoverTarget="chat"
        className="btn btn-solid fixed right-4 bottom-4 z-30 shadow-lg sm:right-6 sm:bottom-6"
      >
        <MessageCircle size={18} aria-hidden />
        Ask about me
      </button>

      <div
        id="chat"
        popover="auto"
        role="dialog"
        aria-label="Portfolio assistant"
        className="fixed inset-auto right-4 bottom-4 m-0 h-[min(34rem,calc(100dvh-6rem))] w-[min(24rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-3xl border border-line bg-panel text-ink shadow-2xl open:flex sm:right-6 sm:bottom-6"
      >
        <div className="flex items-center justify-between border-b border-line py-3 pr-3 pl-5">
          <p className="font-display text-lg font-semibold">Ask about Glenson</p>
          <button type="button" popoverTarget="chat" popoverTargetAction="hide" aria-label="Close chat" className="btn w-11 px-0">
            <X size={18} aria-hidden />
          </button>
        </div>

        <div className="flex-1 space-y-3 overflow-y-auto p-4" aria-live="polite">
          {messages.length === 0 &&
            suggestions.map((question) => (
              <button
                key={question}
                type="button"
                onClick={() => send(question)}
                className="block w-full rounded-2xl border border-line px-4 py-3 text-left hover:border-ink"
              >
                {question}
              </button>
            ))}
          {messages.map((m) => (
            <p
              key={m.id}
              className={`w-fit max-w-[85%] rounded-2xl px-4 py-2.5 break-words whitespace-pre-wrap ${
                m.role === 'user' ? 'ml-auto bg-accent text-on-accent' : 'bg-bg'
              }`}
            >
              {m.content || 'Thinking…'}
            </p>
          ))}
          <div ref={endRef} />
        </div>

        <form onSubmit={submit} className="flex gap-2 border-t border-line p-3">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            aria-label="Your question"
            placeholder="Type a question"
            className="min-w-0 flex-1 rounded-full border border-line bg-bg px-4"
          />
          <button type="submit" disabled={busy || !input.trim()} aria-label="Send" className="btn btn-solid w-11 px-0 disabled:opacity-40">
            <Send size={17} aria-hidden />
          </button>
        </form>
      </div>
    </>
  );
}

export function ChatWidget() {
  // without a configured backend every question would fail, so the widget stays hidden
  return API_URL ? <Chat /> : null;
}
