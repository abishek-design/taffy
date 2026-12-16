import {
  ArrowUp,
  ChevronLeft,
  ChevronRight,
  Loader2,
  MessageSquare,
  RotateCcw,
  Sparkles,
  X,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import type { AssistantChatMessage } from '../../utils/assistantPrompt';

type WidgetStep = 'welcome' | 'form' | 'chat';

const QUICK_PROMPTS = [
  'Suggest a birthday dress for 5-6 Years',
  'How does Buy 2 Get 40% Off work?',
  'Track or return my order',
];

function renderMessageContent(text: string, onNavigate: () => void) {
  const tokenRegex = /(\*\*[^*]+\*\*|\[[^\]]+\]\(\/[^)]+\))/g;
  const parts = text.split(tokenRegex);

  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={i} className="font-semibold text-neutral-950">
          {part.slice(2, -2)}
        </strong>
      );
    }
    const linkMatch = /^\[([^\]]+)\]\((\/[^)]+)\)$/.exec(part);
    if (linkMatch) {
      return (
        <Link
          key={i}
          to={linkMatch[2]}
          onClick={onNavigate}
          className="font-semibold text-[#D82E6F] underline underline-offset-2 hover:text-[#BE185D]"
        >
          {linkMatch[1]}
        </Link>
      );
    }
    return <span key={i}>{part}</span>;
  });
}

export function ChatAssistantWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState<WidgetStep>('welcome');
  const [email, setEmail] = useState('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [initialMessage, setInitialMessage] = useState('');
  const [formError, setFormError] = useState('');

  const [messages, setMessages] = useState<AssistantChatMessage[]>([]);
  const [draft, setDraft] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [apiError, setApiError] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (step === 'chat' && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isSending, step]);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const sendConversationToAgent = async (
    nextMessages: AssistantChatMessage[]
  ) => {
    setIsSending(true);
    setApiError('');

    try {
      const response = await fetch('/api/assistant/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: nextMessages,
          customer: {
            name: fullName.trim() || undefined,
            email: email.trim() || undefined,
            phone: phone.trim() || undefined,
          },
        }),
      });

      const data = (await response.json()) as { reply?: string; error?: string };
      if (!response.ok || !data.reply) {
        setApiError(
          data.error || 'Unable to reach Taffykids Assistant. Please try again.'
        );
        return;
      }

      setMessages((prev) => [
        ...prev,
        { role: 'assistant', text: data.reply as string },
      ]);
    } catch {
      setApiError('Network error while connecting to Taffykids Assistant.');
    } finally {
      setIsSending(false);
    }
  };

  const handleStartConversationSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = initialMessage.trim();
    if (!trimmed) {
      setFormError('Please enter your message to start chatting.');
      return;
    }
    setFormError('');
    const opening: AssistantChatMessage[] = [{ role: 'user', text: trimmed }];
    setMessages(opening);
    setInitialMessage('');
    setStep('chat');
    await sendConversationToAgent(opening);
  };

  const handleSendFollowUp = async (textToSend?: string) => {
    const clean = (textToSend ?? draft).trim();
    if (!clean || isSending) {
      return;
    }
    if (!textToSend) {
      setDraft('');
    }
    const nextMessages: AssistantChatMessage[] = [
      ...messages,
      { role: 'user', text: clean },
    ];
    setMessages(nextMessages);
    await sendConversationToAgent(nextMessages);
  };

  const handleResetChat = () => {
    setMessages([]);
    setApiError('');
    setDraft('');
    setStep('welcome');
  };

  return (
    <>
      {isOpen && (
        <section
          aria-label="Taffykids assistant message box"
          className="fixed bottom-20 right-4 sm:right-5 z-40 w-[calc(100vw-2rem)] max-w-[360px] bg-white rounded-2xl shadow-2xl border border-neutral-200 overflow-hidden flex flex-col"
        >
          {step === 'welcome' && (
            <div className="flex flex-col">
              <div className="px-6 pt-7 pb-10 min-h-[205px] bg-white">
                <h2 className="font-display text-xl font-bold text-neutral-950">
                  Chat with Taffykids
                </h2>
                <p className="mt-2 text-xs sm:text-[13px] text-neutral-600 leading-relaxed">
                  Need help with sizing, outfit picks, order tracking, return or
                  exchange? Start a chat with our assistant.
                </p>
              </div>

              <div className="mx-4 mb-3.5 rounded-xl border border-neutral-200 bg-white p-4 shadow-xs">
                <p className="text-xs font-semibold text-neutral-900">
                  We are online
                </p>
                <p className="mt-0.5 text-xs text-neutral-500">
                  Typically replies in seconds
                </p>
                <button
                  type="button"
                  onClick={() => setStep('form')}
                  className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#D82E6F] hover:text-[#BE185D] cursor-pointer focus-visible:outline-2 focus-visible:outline-black"
                >
                  <span>Start Conversation</span>
                  <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}

          {step === 'form' && (
            <div className="flex flex-col">
              <div className="px-4 py-3 border-b border-neutral-100 flex items-center gap-2.5 bg-white">
                <button
                  type="button"
                  onClick={() => setStep('welcome')}
                  aria-label="Back to chat welcome"
                  className="w-7 h-7 flex items-center justify-center rounded-md text-neutral-700 hover:bg-neutral-100 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                </button>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-neutral-950 truncate">
                    Taffykids Website
                  </p>
                  <p className="text-[11px] text-neutral-500 truncate">
                    Typically replies in seconds
                  </p>
                </div>
              </div>

              <form
                onSubmit={handleStartConversationSubmit}
                className="px-5 py-4 space-y-3 max-h-[420px] overflow-y-auto"
              >
                <p className="text-xs text-neutral-800">
                  Share your queries or comments here.
                </p>

                <div>
                  <label
                    htmlFor="assistant-email"
                    className="block text-[11px] font-medium text-neutral-700 mb-1"
                  >
                    Email Id
                  </label>
                  <input
                    id="assistant-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="emailAddress"
                    className="w-full h-9 px-3 rounded-md border border-neutral-300 text-xs text-neutral-900 placeholder:text-neutral-400 focus:outline-2 focus:outline-black"
                  />
                </div>

                <div>
                  <label
                    htmlFor="assistant-name"
                    className="block text-[11px] font-medium text-neutral-700 mb-1"
                  >
                    Full Name
                  </label>
                  <input
                    id="assistant-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="fullName"
                    className="w-full h-9 px-3 rounded-md border border-neutral-300 text-xs text-neutral-900 placeholder:text-neutral-400 focus:outline-2 focus:outline-black"
                  />
                </div>

                <div>
                  <label
                    htmlFor="assistant-phone"
                    className="block text-[11px] font-medium text-neutral-700 mb-1"
                  >
                    Phone Number
                  </label>
                  <div className="flex items-center h-9 rounded-md border border-neutral-300 overflow-hidden focus-within:outline-2 focus-within:outline-black">
                    <span className="px-2.5 h-full inline-flex items-center text-[11px] font-medium text-neutral-700 bg-neutral-50 border-r border-neutral-200 select-none">
                      IN +91
                    </span>
                    <input
                      id="assistant-phone"
                      type="tel"
                      inputMode="numeric"
                      maxLength={10}
                      value={phone}
                      onChange={(e) =>
                        setPhone(e.target.value.replace(/[^\d]/g, ''))
                      }
                      placeholder="phoneNumber"
                      className="flex-1 h-full px-2.5 text-xs text-neutral-900 placeholder:text-neutral-400 focus:outline-none tabular-nums"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="assistant-message"
                    className="block text-[11px] font-medium text-neutral-700 mb-1"
                  >
                    Message
                  </label>
                  <textarea
                    id="assistant-message"
                    rows={3}
                    value={initialMessage}
                    onChange={(e) => setInitialMessage(e.target.value)}
                    placeholder="Please enter your message"
                    className="w-full px-3 py-2 rounded-md border border-neutral-300 text-xs text-neutral-900 placeholder:text-neutral-400 focus:outline-2 focus:outline-black resize-none"
                  />
                </div>

                {formError && (
                  <p className="text-[11px] text-rose-600 font-medium">
                    {formError}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full h-9 rounded-md bg-[#D82E6F] hover:bg-[#BE185D] text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  Start Conversation
                </button>
              </form>
            </div>
          )}

          {step === 'chat' && (
            <div className="flex flex-col">
              <div className="px-4 py-3 border-b border-neutral-100 flex items-center justify-between gap-2 bg-white">
                <div className="flex items-center gap-2 min-w-0">
                  <button
                    type="button"
                    onClick={() => setStep('welcome')}
                    aria-label="Back to chat menu"
                    className="w-7 h-7 flex items-center justify-center rounded-md text-neutral-700 hover:bg-neutral-100 cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-neutral-950 inline-flex items-center gap-1">
                      <Sparkles
                        className="w-3.5 h-3.5 text-[#D82E6F]"
                        aria-hidden="true"
                      />
                      <span>Taffykids AI Assistant</span>
                    </p>
                    <p className="text-[11px] text-neutral-500 truncate">
                      Styling, sizing &amp; order support
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleResetChat}
                  aria-label="Reset conversation"
                  title="New conversation"
                  className="w-7 h-7 flex items-center justify-center rounded-md text-neutral-500 hover:bg-neutral-100 hover:text-black cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>

              <div
                ref={scrollRef}
                className="p-4 space-y-3 h-[310px] overflow-y-auto bg-neutral-50/70"
              >
                {messages.map((msg, idx) => (
                  <div
                    key={idx}
                    className={`flex ${
                      msg.role === 'user' ? 'justify-end' : 'justify-start'
                    }`}
                  >
                    <div
                      className={`max-w-[85%] rounded-xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-wrap ${
                        msg.role === 'user'
                          ? 'bg-[#D82E6F] text-white'
                          : 'bg-white border border-neutral-200 text-neutral-800 shadow-2xs'
                      }`}
                    >
                      {msg.role === 'assistant'
                        ? renderMessageContent(msg.text, () => setIsOpen(false))
                        : msg.text}
                    </div>
                  </div>
                ))}

                {isSending && (
                  <div className="flex justify-start">
                    <div className="inline-flex items-center gap-2 rounded-xl px-3.5 py-2 bg-white border border-neutral-200 text-xs text-neutral-500">
                      <Loader2
                        className="w-3.5 h-3.5 animate-spin text-[#D82E6F]"
                        aria-hidden="true"
                      />
                      <span>Taffy is thinking...</span>
                    </div>
                  </div>
                )}

                {apiError && (
                  <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-[11px] text-rose-800 space-y-2">
                    <p>{apiError}</p>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => sendConversationToAgent(messages)}
                        className="font-semibold text-[#D82E6F] hover:underline cursor-pointer"
                      >
                        Retry
                      </button>
                      <Link
                        to="/orders"
                        onClick={() => setIsOpen(false)}
                        className="font-medium text-neutral-700 hover:underline"
                      >
                        Open Orders Portal
                      </Link>
                    </div>
                  </div>
                )}

                {!isSending && messages.length > 0 && (
                  <div className="pt-1 flex flex-wrap gap-1.5">
                    {QUICK_PROMPTS.map((q) => (
                      <button
                        key={q}
                        type="button"
                        onClick={() => handleSendFollowUp(q)}
                        className="px-2.5 py-1 rounded-full bg-white border border-neutral-200 hover:border-neutral-400 text-[10px] text-neutral-700 cursor-pointer"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  void handleSendFollowUp();
                }}
                className="p-2.5 border-t border-neutral-200 bg-white flex items-center gap-2"
              >
                <label htmlFor="assistant-chat-input" className="sr-only">
                  Ask Taffykids Assistant
                </label>
                <input
                  id="assistant-chat-input"
                  type="text"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder="Write a message..."
                  disabled={isSending}
                  className="flex-1 h-9 px-3 rounded-lg border border-neutral-200 text-xs text-neutral-900 placeholder:text-neutral-400 focus:outline-2 focus:outline-black"
                />
                <button
                  type="submit"
                  disabled={isSending || !draft.trim()}
                  aria-label="Send message"
                  className="w-9 h-9 rounded-lg bg-[#D82E6F] hover:bg-[#BE185D] disabled:opacity-50 text-white flex items-center justify-center shrink-0 cursor-pointer"
                >
                  <ArrowUp className="w-4 h-4" aria-hidden="true" />
                </button>
              </form>
            </div>
          )}

          <div className="py-2 px-4 border-t border-neutral-100 bg-white flex items-center justify-center gap-1.5 text-[10px] text-neutral-500">
            <Sparkles className="w-3 h-3 text-[#D82E6F]" aria-hidden="true" />
            <span>Taffykids AI Assistant</span>
          </div>
        </section>
      )}

      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? 'Close Taffykids chat' : 'Chat with Taffykids'}
        aria-expanded={isOpen}
        title="Chat with Taffykids"
        className="fixed bottom-5 right-5 z-40 w-12 h-12 rounded-full bg-[#D82E6F] hover:bg-[#BE185D] text-white shadow-lg flex items-center justify-center transition-transform hover:scale-105 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
      >
        {isOpen ? (
          <X className="w-5 h-5" aria-hidden="true" />
        ) : (
          <MessageSquare className="w-5 h-5 fill-white" aria-hidden="true" />
        )}
      </button>
    </>
  );
}
