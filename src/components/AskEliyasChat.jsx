import { useEffect, useRef, useState } from "react";
import {
  MessageSquareText,
  X,
  Send,
  RotateCcw,
  Copy,
  Check,
  AlertCircle,
  RefreshCw,
} from "lucide-react";
import ProfileAvatar from "./ProfileAvatar";
import ChatMessageText from "./ChatMessageText";
import AiIntegrationWatermark from "./AiIntegrationSymbol";

const SUGGESTED_QUESTIONS = [
  "Who is Eliyas?",
  "What projects has Eliyas built?",
  "What technologies does he use?",
  "Tell me about his education.",
  "Does he have backend development experience?",
  "What is his experience with AI?",
  "What is his experience with Laravel?",
  "Is he available for opportunities?",
  "How can I contact him?",
];

const MAX_MESSAGE_CHARS = 800;

const AskEliyasChat = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorState, setErrorState] = useState(null);
  const [copiedId, setCopiedId] = useState(null);

  const launcherRef = useRef(null);
  const inputRef = useRef(null);
  const messagesScrollRef = useRef(null);
  const messagesEndRef = useRef(null);
  const abortControllerRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      const timer = window.setTimeout(() => {
        inputRef.current?.focus();
      }, 60);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsOpen(false);
        launcherRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading, errorState]);

  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
    };
  }, []);

  const sendMessage = async (rawText, { isRetry = false } = {}) => {
    const trimmed = rawText.trim();
    if (!trimmed || isLoading) return;

    const historyForApi = messages.slice(-10).map((m) => ({
      role: m.role,
      content: m.content,
    }));

    if (!isRetry) {
      const userMessage = {
        id: `u-${Date.now()}`,
        role: "user",
        content: trimmed,
      };
      setMessages((prev) => [...prev, userMessage]);
      setInput("");
    }

    setErrorState(null);
    setIsLoading(true);

    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: trimmed,
          history: isRetry ? historyForApi.slice(0, -1) : historyForApi,
        }),
        signal: controller.signal,
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        const message =
          data?.error ||
          "The assistant is temporarily unavailable. Please try again.";
        setErrorState({ message, lastPrompt: trimmed });
        return;
      }

      const replyText =
        typeof data?.reply === "string" && data.reply.trim()
          ? data.reply.trim()
          : "I could not generate a response right now. Please try again.";

      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          content: replyText,
        },
      ]);
    } catch (err) {
      if (err?.name === "AbortError") return;
      setErrorState({
        message:
          "Network error reaching Ask Eliyas. Please check your connection and try again.",
        lastPrompt: trimmed,
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleTextareaKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  const handleNewChat = () => {
    abortControllerRef.current?.abort();
    setMessages([]);
    setErrorState(null);
    setIsLoading(false);
    setInput("");
    if (messagesScrollRef.current) {
      messagesScrollRef.current.scrollTop = 0;
    }
    inputRef.current?.focus();
  };

  const handleCopy = async (id, content) => {
    try {
      await navigator.clipboard.writeText(content);
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((current) => (current === id ? null : current));
      }, 2000);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  return (
    <>
      {/* Floating launcher button */}
      {!isOpen && (
        <button
          ref={launcherRef}
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Open Ask Eliyas AI Portfolio Assistant"
          aria-expanded={isOpen}
          aria-controls="ask-eliyas-dialog"
          className="fixed right-4 sm:right-6 bottom-[max(1rem,env(safe-area-inset-bottom))] sm:bottom-6 z-40 inline-flex items-center gap-2.5 px-4 py-2.5 rounded-md border border-[var(--color-primary)] bg-[var(--color-primary)] text-[var(--color-on-primary)] hover:bg-[var(--color-primary-hover)] transition-colors text-sm font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
        >
          <span
            className="w-2 h-2 rounded-full bg-[var(--color-accent)] shrink-0"
            aria-hidden="true"
          />
          <MessageSquareText className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Ask Eliyas</span>
        </button>
      )}

      {/* Responsive Chat Panel */}
      {isOpen && (
        <section
          id="ask-eliyas-dialog"
          role="dialog"
          aria-label="Ask Eliyas AI Portfolio Assistant"
          className="fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] top-[4.5rem] sm:inset-auto sm:right-6 sm:bottom-6 sm:w-[min(420px,calc(100vw-3rem))] sm:h-[min(600px,calc(100dvh-6rem))] z-50 flex flex-col rounded-md border border-[var(--color-border-strong)] bg-[var(--color-bg)] overflow-hidden"
        >
          {/* Header */}
          <header className="flex items-center justify-between gap-3 px-4 py-3 border-b border-[var(--color-border)] bg-[var(--color-bg-elevated)] shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <ProfileAvatar size="nav" />
              <div className="min-w-0">
                <h2 className="font-editorial text-base font-semibold theme-text leading-tight truncate">
                  Ask Eliyas
                </h2>
                <p className="font-mono-meta text-[11px] uppercase tracking-wider theme-text-subtle truncate">
                  AI Portfolio Assistant
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={handleNewChat}
                disabled={messages.length === 0 && !errorState && !isLoading}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded border border-[var(--color-border)] text-xs font-mono-meta theme-text-muted hover:theme-text hover:border-[var(--color-border-strong)] disabled:opacity-40 disabled:pointer-events-none transition-colors"
                aria-label="Start a new conversation"
                title="New conversation"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">New</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  launcherRef.current?.focus();
                }}
                className="p-1.5 rounded border border-[var(--color-border)] theme-text-muted hover:theme-text hover:border-[var(--color-border-strong)] transition-colors"
                aria-label="Close Ask Eliyas assistant"
                title="Close (Esc)"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </header>

          {/* Messages Viewport with subtle AI integration background symbol */}
          <div className="relative flex-1 min-h-0 flex flex-col">
            <div
              aria-hidden="true"
              className="pointer-events-none select-none absolute inset-0 flex items-center justify-center overflow-hidden"
            >
              <AiIntegrationWatermark className="w-56 h-56 theme-primary opacity-[0.06]" />
            </div>

            <div
              ref={messagesScrollRef}
              className="relative z-10 flex-1 overflow-y-auto px-4 py-4 space-y-4"
              aria-live="polite"
              aria-relevant="additions"
            >
            {/* First-open greeting & suggested prompts */}
            {messages.length === 0 && (
              <div className="space-y-4">
                <div className="p-3.5 rounded-md border border-[var(--color-border)] bg-[var(--color-surface)]">
                  <p className="font-mono-meta text-[11px] uppercase tracking-wider theme-accent mb-1.5">
                    Portfolio Guide
                  </p>
                  <p className="text-[13.5px] theme-text-muted leading-relaxed">
                    Hello — I&apos;m <strong className="theme-text font-semibold">Ask Eliyas</strong>, an AI assistant representing Eliyas Siyum Biratu&apos;s portfolio and CV. Ask about his backend engineering experience, projects, technical stack, education, or contact details.
                  </p>
                </div>

                <div>
                  <p className="font-mono-meta text-[11px] uppercase tracking-wider theme-text-subtle mb-2">
                    Suggested Questions
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {SUGGESTED_QUESTIONS.map((question) => (
                      <button
                        key={question}
                        type="button"
                        onClick={() => sendMessage(question)}
                        disabled={isLoading}
                        className="text-left text-xs px-3 py-2 rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] theme-text-muted hover:theme-text hover:border-[var(--color-primary)] hover:bg-[var(--color-accent-soft)] transition-colors disabled:opacity-50"
                      >
                        {question}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Conversation Messages */}
            {messages.map((msg) => {
              const isUser = msg.role === "user";
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isUser ? "items-end" : "items-start"}`}
                >
                  <div
                    className={`max-w-[90%] rounded-md px-3.5 py-2.5 border ${
                      isUser
                        ? "bg-[var(--color-primary)] text-[var(--color-on-primary)] border-[var(--color-primary)]"
                        : "bg-[var(--color-surface)] theme-text border-[var(--color-border)] border-l-2 border-l-[var(--color-accent)]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3 mb-1">
                      <span
                        className={`font-mono-meta text-[10px] uppercase tracking-wider ${
                          isUser ? "opacity-80" : "theme-text-subtle"
                        }`}
                      >
                        {isUser ? "You" : "Ask Eliyas · AI"}
                      </span>

                      {!isUser && (
                        <button
                          type="button"
                          onClick={() => handleCopy(msg.id, msg.content)}
                          className="inline-flex items-center gap-1 font-mono-meta text-[10px] uppercase tracking-wider theme-text-subtle hover:theme-accent transition-colors"
                          aria-label="Copy response"
                          title="Copy response"
                        >
                          {copiedId === msg.id ? (
                            <>
                              <Check className="w-3 h-3 theme-accent" aria-hidden="true" />
                              <span className="theme-accent">Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3" aria-hidden="true" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      )}
                    </div>

                    <ChatMessageText content={msg.content} />
                  </div>
                </div>
              );
            })}

            {/* Typing / Loading indicator */}
            {isLoading && (
              <div className="flex items-start">
                <div
                  className="rounded-md px-3.5 py-2.5 border border-[var(--color-border)] border-l-2 border-l-[var(--color-accent)] bg-[var(--color-surface)]"
                  role="status"
                  aria-label="Ask Eliyas is generating a response"
                >
                  <span className="block font-mono-meta text-[10px] uppercase tracking-wider theme-text-subtle mb-1.5">
                    Ask Eliyas · AI
                  </span>
                  <div className="flex items-center gap-2 text-xs theme-text-muted">
                    <span className="inline-flex items-center gap-1" aria-hidden="true">
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)] animate-pulse" />
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)] animate-pulse"
                        style={{ animationDelay: "150ms" }}
                      />
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)] animate-pulse"
                        style={{ animationDelay: "300ms" }}
                      />
                    </span>
                    <span className="font-mono-meta text-[11px]">
                      Reviewing portfolio...
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Error State */}
            {errorState && (
              <div
                role="alert"
                className="p-3 rounded-md border border-[var(--color-accent)] bg-[var(--color-orange-soft)] text-xs space-y-2"
              >
                <div className="flex items-start gap-2 theme-text">
                  <AlertCircle
                    className="w-4 h-4 theme-accent shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <p className="leading-relaxed">{errorState.message}</p>
                </div>
                {errorState.lastPrompt && (
                  <button
                    type="button"
                    onClick={() =>
                      sendMessage(errorState.lastPrompt, { isRetry: true })
                    }
                    disabled={isLoading}
                    className="inline-flex items-center gap-1.5 font-mono-meta text-[11px] uppercase tracking-wider theme-accent hover:underline"
                  >
                    <RefreshCw className="w-3 h-3" aria-hidden="true" />
                    <span>Retry last question</span>
                  </button>
                )}
              </div>
            )}

            <div ref={messagesEndRef} />
            </div>
          </div>

          {/* Input Form & Disclaimer */}
          <footer className="border-t border-[var(--color-border)] bg-[var(--color-bg-elevated)] px-3.5 py-3 shrink-0">
            <form onSubmit={handleSubmit} className="flex items-end gap-2">
              <label htmlFor="ask-eliyas-input" className="sr-only">
                Ask a question about Eliyas Siyum
              </label>
              <textarea
                ref={inputRef}
                id="ask-eliyas-input"
                rows={1}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleTextareaKeyDown}
                maxLength={MAX_MESSAGE_CHARS}
                disabled={isLoading}
                placeholder="Ask about Eliyas's work..."
                className="flex-1 min-h-[42px] max-h-28 resize-none px-3 py-2.5 rounded-md bg-[var(--color-surface)] border border-[var(--color-border-strong)] focus:border-[var(--color-primary)] outline-none text-sm leading-snug theme-text placeholder:text-[var(--color-text-subtle)] disabled:opacity-60"
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                aria-label="Send message"
                className="h-10 px-3.5 rounded-md bg-[var(--color-primary)] text-[var(--color-on-primary)] hover:bg-[var(--color-primary-hover)] disabled:opacity-45 disabled:pointer-events-none transition-colors inline-flex items-center justify-center shrink-0"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
              </button>
            </form>

            <div className="mt-2 flex items-center justify-between gap-2 text-[11px] theme-text-subtle">
              <p className="leading-snug">
                AI-generated from Eliyas&apos;s portfolio &amp; CV. Verify details directly with Eliyas.
              </p>
              {input.length >= 650 && (
                <span className="font-mono-meta shrink-0">
                  {input.length}/{MAX_MESSAGE_CHARS}
                </span>
              )}
            </div>
          </footer>
        </section>
      )}
    </>
  );
};

export default AskEliyasChat;
