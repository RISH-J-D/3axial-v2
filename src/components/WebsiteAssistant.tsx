import React, { useEffect, useId, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Mail,
  MessageSquare,
  Phone,
  RotateCcw,
  Send,
  X,
} from 'lucide-react';
import {
  queryWebsiteAssistant,
  STARTER_QUESTIONS,
  type AssistantAction,
  type AssistantReply,
} from '../data/assistantKnowledge';

interface WebsiteAssistantProps {
  onNavigateTab: (tab: string) => void;
  onOpenEnquire: () => void;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  bullets?: string[];
  sources?: string[];
  actions?: AssistantAction[];
  followUps?: string[];
}

const INITIAL_MESSAGE: ChatMessage = {
  id: 'welcome',
  role: 'assistant',
  text: 'Welcome to 3 Axial Steel Detailing. I know every detail on this website — our 6 services, PE/SE connection stamping, 3-Tier QA/QC, AISC/CISC/Eurocode/AS 4100 standards, 1,200+ projects, sample drawings, leadership team, global offices, and open careers.',
  sources: ['Full Site Knowledge'],
  followUps: STARTER_QUESTIONS,
};

export const WebsiteAssistant: React.FC<WebsiteAssistantProps> = ({
  onNavigateTab,
  onOpenEnquire,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);

  const dialogId = useId();
  const titleId = useId();
  const inputId = useId();

  const dialogRef = useRef<HTMLDialogElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const threadEndRef = useRef<HTMLDivElement>(null);
  const msgSeqRef = useRef(0);

  // Sync native <dialog> open/close state cleanly using non-modal .show()
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      if (!dialog.open) {
        dialog.show();
      }
      requestAnimationFrame(() => {
        inputRef.current?.focus();
      });
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  // Auto-scroll to newest message
  useEffect(() => {
    if (isOpen) {
      threadEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }
  }, [messages, isOpen]);

  const closeAssistant = () => {
    setIsOpen(false);
    requestAnimationFrame(() => {
      launcherRef.current?.focus();
    });
  };

  const askQuestion = (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed) return;

    const reply: AssistantReply = queryWebsiteAssistant(trimmed);
    msgSeqRef.current += 1;
    const stamp = msgSeqRef.current;

    setMessages((prev) => [
      ...prev,
      {
        id: `u-${stamp}`,
        role: 'user',
        text: trimmed,
      },
      {
        id: `a-${stamp}`,
        role: 'assistant',
        text: reply.answer,
        bullets: reply.bullets,
        sources: reply.sources,
        actions: reply.actions,
        followUps: reply.followUps,
      },
    ]);
    setInput('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    askQuestion(input);
  };

  const handleReset = () => {
    setMessages([INITIAL_MESSAGE]);
    inputRef.current?.focus();
  };

  const handleAction = (action: AssistantAction) => {
    if (action.type === 'navigate') {
      onNavigateTab(action.tab);
    } else if (action.type === 'enquire') {
      onOpenEnquire();
    }
  };

  return (
    <>
      {/* Floating Assistant Launcher */}
      {!isOpen && (
        <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-[85]">
          <button
            ref={launcherRef}
            type="button"
            aria-label="Open 3 Axial Assistant"
            aria-expanded={isOpen}
            aria-controls={dialogId}
            aria-haspopup="dialog"
            onClick={() => setIsOpen(true)}
            className="group relative flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full bg-transparent p-0 border-0 hover:scale-105 active:scale-95 transition-transform duration-200 cursor-pointer focus-visible:outline-3 focus-visible:outline-[#0099ff] focus-visible:outline-offset-3"
          >
            <img
              src="/assistant-icon.webp"
              alt=""
              className="w-full h-full object-contain drop-shadow-[0_10px_24px_rgba(15,23,42,0.32)]"
            />
          </button>
        </div>
      )}

      {/* Non-Modal Assistant Panel */}
      <dialog
        ref={dialogRef}
        id={dialogId}
        aria-labelledby={titleId}
        onClose={() => setIsOpen(false)}
        onKeyDown={(e) => {
          if (e.key === 'Escape') {
            e.preventDefault();
            closeAssistant();
          }
        }}
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 left-auto top-auto m-0 p-0 z-[85] w-[calc(100vw-2rem)] sm:w-[420px] max-w-[440px] h-[min(620px,calc(100dvh-7.5rem))] rounded-3xl bg-[#fdfdfe] text-slate-900 border border-[#929da7]/45 shadow-[0_24px_64px_rgba(15,23,42,0.26)] overflow-hidden open:flex flex-col"
      >
        {/* Brand Tri-Color Top Stripe */}
        <div className="logo-stripe h-[3px] w-full shrink-0" aria-hidden="true" />

        {/* Header */}
        <div className="bg-slate-950 text-white px-4 py-3.5 sm:px-5 flex items-center justify-between gap-3 shrink-0 border-b border-white/10">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 flex items-center justify-center shrink-0">
              <img
                src="/assistant-icon.webp"
                alt=""
                className="w-full h-full object-contain"
              />
            </div>
            <div className="min-w-0">
              <h2
                id={titleId}
                className="font-display text-sm sm:text-base font-bold text-white leading-tight truncate"
              >
                3 Axial Assistant
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={handleReset}
              aria-label="Reset conversation"
              className="p-2 rounded-full text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={closeAssistant}
              aria-label="Close 3 Axial Assistant"
              className="p-2 rounded-full text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Scrollable Message Thread */}
        <div
          aria-live="polite"
          aria-relevant="additions"
          className="flex-1 overflow-y-auto overscroll-contain px-4 py-4 space-y-4 bg-slate-50/75"
        >
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
            >
              {msg.role === 'user' ? (
                <div className="max-w-[85%] rounded-2xl rounded-br-sm bg-[#0099ff] text-white px-4 py-2.5 text-sm font-medium leading-relaxed shadow-xs">
                  {msg.text}
                </div>
              ) : (
                <div className="w-full max-w-[96%] rounded-2xl rounded-bl-sm bg-white border border-[#929da7]/35 p-3.5 sm:p-4 shadow-xs space-y-3">
                  {msg.sources && msg.sources.length > 0 && (
                    <div className="flex flex-wrap items-center gap-1.5">
                      <MessageSquare className="w-3 h-3 text-[#0099ff]" aria-hidden="true" />
                      {msg.sources.map((src) => (
                        <span
                          key={src}
                          className="font-mono text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-[#0099ff]/10 text-[#007acc]"
                        >
                          {src}
                        </span>
                      ))}
                    </div>
                  )}

                  <p className="text-xs sm:text-[13.5px] text-slate-800 leading-relaxed font-normal">
                    {msg.text}
                  </p>

                  {msg.bullets && msg.bullets.length > 0 && (
                    <ul className="space-y-1.5 border-t border-slate-100 pt-2.5">
                      {msg.bullets.map((b, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 text-xs text-slate-700 leading-relaxed"
                        >
                          <span
                            aria-hidden="true"
                            className="w-1.5 h-1.5 rounded-full bg-[#f47106] mt-1.5 shrink-0"
                          />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {msg.actions && msg.actions.length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-1">
                      {msg.actions.map((act, idx) => {
                        if (act.type === 'tel') {
                          return (
                            <a
                              key={idx}
                              href={act.href}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-mono font-bold bg-slate-100 text-slate-800 hover:bg-[#0099ff] hover:text-white transition-colors"
                            >
                              <Phone className="w-3 h-3" aria-hidden="true" />
                              <span>{act.label}</span>
                            </a>
                          );
                        }
                        if (act.type === 'mailto') {
                          return (
                            <a
                              key={idx}
                              href={act.href}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-mono font-bold bg-slate-100 text-slate-800 hover:bg-[#0099ff] hover:text-white transition-colors"
                            >
                              <Mail className="w-3 h-3" aria-hidden="true" />
                              <span>{act.label}</span>
                            </a>
                          );
                        }
                        if (act.type === 'external') {
                          return (
                            <a
                              key={idx}
                              href={act.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-mono font-bold bg-slate-100 text-slate-800 hover:bg-[#0099ff] hover:text-white transition-colors"
                            >
                              <span>{act.label}</span>
                              <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                            </a>
                          );
                        }
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => handleAction(act)}
                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-sans font-bold transition-colors cursor-pointer ${
                              act.type === 'enquire'
                                ? 'bg-[#f47106] text-white hover:bg-[#dc6000]'
                                : 'bg-slate-900 text-white hover:bg-[#0099ff]'
                            }`}
                          >
                            <span>{act.label}</span>
                            <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {msg.followUps && msg.followUps.length > 0 && (
                    <div className="pt-2 border-t border-slate-100">
                      <span className="block font-mono text-[10px] uppercase tracking-wider text-slate-400 mb-1.5">
                        Suggested Questions
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {msg.followUps.map((q) => (
                          <button
                            key={q}
                            type="button"
                            onClick={() => askQuestion(q)}
                            className="text-left px-2.5 py-1 rounded-xl text-[11px] font-medium bg-slate-50 border border-slate-200 text-slate-700 hover:border-[#0099ff] hover:text-[#0099ff] hover:bg-white transition-colors cursor-pointer"
                          >
                            {q}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
          <div ref={threadEndRef} />
        </div>

        {/* Input Form */}
        <form
          onSubmit={handleSubmit}
          className="p-3 bg-white border-t border-[#929da7]/30 flex items-center gap-2 shrink-0"
        >
          <label htmlFor={inputId} className="sr-only">
            Ask a question about 3 Axial
          </label>
          <input
            ref={inputRef}
            id={inputId}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about services, codes, offices, projects..."
            className="flex-1 min-w-0 px-3.5 py-2.5 rounded-2xl bg-slate-50 border border-[#929da7]/40 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#0099ff] focus:ring-2 focus:ring-[#0099ff]/25 focus:bg-white transition-all"
          />
          <button
            type="submit"
            disabled={!input.trim()}
            aria-label="Send message"
            className="w-10 h-10 rounded-2xl bg-[#f47106] text-white flex items-center justify-center hover:bg-[#dc6000] disabled:opacity-45 disabled:cursor-not-allowed transition-all shrink-0 cursor-pointer"
          >
            <Send className="w-4 h-4" aria-hidden="true" />
          </button>
        </form>
      </dialog>
    </>
  );
};
