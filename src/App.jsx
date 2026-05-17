import { useState, useRef, useEffect } from "react";
import ReactMarkdown from "react-markdown";

const WEBHOOK_URL =
  "https://omar-elsheikh9.app.n8n.cloud/webhook/7f34b2a4-c921-4eef-b442-3cb45e63296b";

const suggestedQuestions = [
  "What is binary search?",
  "Explain Big O notation",
  "What is a linked list?",
  "How does quicksort work?",
  "What is a hash table?",
  "What is recursion?",
];

function TypingDots() {
  return (
    <div className="flex items-center gap-1 px-2 py-1">
      <span className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
      <span className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
      <span className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
    </div>
  );
}

function Message({ msg }) {
  const isUser = msg.role === "user";
  return (
    <div className={`flex gap-3 ${isUser ? "flex-row-reverse" : "flex-row"} items-end`}>
      <div className={`w-9 h-9 rounded-full flex items-center justify-center text-lg flex-shrink-0 ${isUser ? "bg-primary text-primary-content" : "bg-base-300 text-base-content"}`}>
        {isUser ? "👤" : "📖"}
      </div>
      <div className={`max-w-[75%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm ${isUser ? "bg-primary text-primary-content rounded-br-none" : "bg-base-200 text-base-content rounded-bl-none"}`}>
        {isUser ? (
          msg.content
        ) : (
          <ReactMarkdown
            components={{
              h1: ({children}) => <h1 className="text-lg font-bold mb-2">{children}</h1>,
              h2: ({children}) => <h2 className="text-base font-bold mb-2 mt-3">{children}</h2>,
              h3: ({children}) => <h3 className="text-sm font-bold mb-1 mt-2">{children}</h3>,
              strong: ({children}) => <strong className="font-bold text-primary">{children}</strong>,
              ul: ({children}) => <ul className="list-disc list-inside space-y-1 my-2">{children}</ul>,
              ol: ({children}) => <ol className="list-decimal list-inside space-y-1 my-2">{children}</ol>,
              li: ({children}) => <li className="text-sm">{children}</li>,
              p: ({children}) => <p className="mb-2 last:mb-0">{children}</p>,
              code: ({children}) => <code className="bg-base-300 px-1 rounded text-xs font-mono">{children}</code>,
            }}
          >
            {msg.content}
          </ReactMarkdown>
        )}
      </div>
    </div>
  );
}

export default function App() {
  const [messages, setMessages] = useState([
    {
      role: "bot",
      content: "👋 Hello! I'm your Grokking Algorithms assistant. Ask me anything from the book — binary search, sorting algorithms, data structures, and more!",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [theme, setTheme] = useState("light");
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const sendQuestion = async (question) => {
    if (!question.trim() || loading) return;
    const userMsg = { role: "user", content: question };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch(WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question }),
      });
      const data = await response.json();
      const answer = data.output || data.answer || JSON.stringify(data);
      setMessages((prev) => [...prev, { role: "bot", content: answer }]);
    } catch {
      setMessages((prev) => [...prev, { role: "bot", content: "❌ Something went wrong. Please try again." }]);
    }
    setLoading(false);
    inputRef.current?.focus();
  };

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
  };

  return (
    <div className="min-h-screen bg-base-100 flex flex-col items-center justify-start py-8 px-4" data-theme={theme}>
      
      {/* Header */}
      <div className="w-full max-w-2xl mb-4">
        <div className="card bg-base-200 shadow-lg">
          <div className="card-body py-4 px-6 flex flex-row items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center text-2xl shadow">
                📖
              </div>
              <div>
                <h1 className="font-bold text-lg text-base-content leading-tight">Grokking Algorithms</h1>
                <p className="text-xs text-base-content/60">AI-powered book assistant</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-base-content/50">{theme === "light" ? "🌙" : "☀️"}</span>
              <input
                type="checkbox"
                className="toggle toggle-primary toggle-sm"
                onChange={toggleTheme}
                checked={theme === "dark"}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Chat Window */}
      <div className="w-full max-w-2xl flex flex-col gap-4">
        <div className="card bg-base-200 shadow-lg">
          <div className="card-body p-4 h-[440px] overflow-y-auto flex flex-col gap-4">
            {messages.map((msg, i) => (
              <Message key={i} msg={msg} />
            ))}
            {loading && (
              <div className="flex gap-3 items-end">
                <div className="w-9 h-9 rounded-full bg-base-300 flex items-center justify-center text-lg">📖</div>
                <div className="bg-base-300 rounded-2xl rounded-bl-none px-4 py-3 shadow-sm">
                  <TypingDots />
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>
        </div>

        {/* Suggested Questions */}
        <div className="flex flex-wrap gap-2">
          {suggestedQuestions.map((q, i) => (
            <button
              key={i}
              className="btn btn-outline btn-xs rounded-full text-xs"
              onClick={() => sendQuestion(q)}
              disabled={loading}
            >
              {q}
            </button>
          ))}
        </div>

        {/* Input */}
        <div className="card bg-base-200 shadow-lg">
          <div className="card-body p-3">
            <div className="flex gap-2 items-center">
              <input
                ref={inputRef}
                type="text"
                className="input input-bordered flex-1 text-sm"
                placeholder="Ask anything about the book..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && sendQuestion(input)}
                disabled={loading}
              />
              <button
                className="btn btn-primary px-5"
                onClick={() => sendQuestion(input)}
                disabled={loading || !input.trim()}
              >
                {loading ? <span className="loading loading-spinner loading-sm" /> : "Send ➤"}
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-base-content/40">
          Powered by n8n · Groq AI · Grokking Algorithms
        </p>
      </div>
    </div>
  );
}