import { useState } from 'react';
import { Bot, Send, Sparkles, User } from 'lucide-react';
import {
  AI_SUGGESTED_PROMPTS,
  BRANCH_OPTIONS,
  DATE_RANGE_OPTIONS,
  type AiPromptItem,
  type BranchId,
  type DateRangeId,
} from '../../data/biDemoData';

interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  actions?: string[];
}

/**
 * ZAPP INTELLIGENCE: Interactive chat-style AI Business Assistant prototype.
 */
export function AiAssistantPanel({
  branchId,
  dateRange,
}: {
  branchId: BranchId;
  dateRange: DateRangeId;
}) {
  const branchName =
    BRANCH_OPTIONS.find((b) => b.id === branchId)?.shortName ?? 'All Locations';
  const rangeLabel =
    DATE_RANGE_OPTIONS.find((d) => d.id === dateRange)?.label ?? 'Last 30 Days';

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'init-user',
      sender: 'user',
      text: 'Which customers should receive comeback offers?',
    },
    {
      id: 'init-ai',
      sender: 'ai',
      text: `Based on the illustrative demo data (${branchName} · ${rangeLabel}), inactive customers represent a strong potential re-engagement opportunity.`,
      actions: AI_SUGGESTED_PROMPTS[2].actions,
    },
  ]);

  const handleAskPrompt = (prompt: AiPromptItem) => {
    const stamp = Date.now();
    setMessages((prev) => [
      ...prev,
      { id: `u-${stamp}`, sender: 'user', text: prompt.question },
      {
        id: `a-${stamp}`,
        sender: 'ai',
        text: `[${branchName} · ${rangeLabel}] ${prompt.summary}`,
        actions: prompt.actions,
      },
    ]);
  };

  return (
    <div className="flex flex-col gap-5">
      <div>
        <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--zapp-purple-bright)]">
          ZAPP INTELLIGENCE · Concept Demonstration
        </span>
        <h4 className="mt-1 font-[family-name:var(--font-display)] text-lg font-bold text-white sm:text-xl">
          Your Business Data. One Intelligent Assistant.
        </h4>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Suggested Prompts */}
        <div className="flex flex-col gap-2.5 lg:col-span-5">
          <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
            Tap a Question to Query Demo Insights
          </div>
          <div className="flex flex-col gap-2">
            {AI_SUGGESTED_PROMPTS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleAskPrompt(item)}
                className="flex min-h-11 items-center justify-between gap-2.5 rounded-xl border border-white/10 bg-[#0d0e26] px-3.5 py-2.5 text-left text-xs font-medium text-[var(--color-text-secondary)] transition-colors hover:border-[var(--zapp-orange)]/70 hover:text-white cursor-pointer"
              >
                <span>{item.question}</span>
                <Send className="h-3.5 w-3.5 shrink-0 text-[var(--zapp-orange)]" aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>

        {/* Simulated Chat Interface */}
        <div className="flex flex-col justify-between gap-3 rounded-2xl border border-[var(--zapp-purple)]/45 bg-[#090a19] p-4 lg:col-span-7">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--zapp-purple)]/25 text-[var(--zapp-yellow)]">
                <Bot className="h-4 w-4" aria-hidden="true" />
              </div>
              <div>
                <div className="text-xs font-bold tracking-wider text-white">
                  ZAPP INTELLIGENCE
                </div>
                <div className="font-mono text-[10px] text-[var(--color-text-muted)]">
                  Scope: {branchName} · {rangeLabel}
                </div>
              </div>
            </div>
            <span className="rounded-full border border-[var(--zapp-yellow)]/35 bg-[var(--zapp-yellow)]/10 px-2.5 py-0.5 font-mono text-[9px] font-semibold text-[var(--zapp-yellow)]">
              SIMULATED AI
            </span>
          </div>

          <div className="flex max-h-80 flex-col gap-3 overflow-y-auto pr-1">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={[
                  'flex gap-2.5 rounded-2xl p-3 text-xs leading-relaxed',
                  msg.sender === 'user'
                    ? 'ml-auto max-w-[88%] border border-[var(--zapp-orange)]/35 bg-[var(--zapp-orange)]/15 text-white'
                    : 'mr-auto max-w-[94%] border border-white/10 bg-[#141732] text-[var(--color-text-secondary)]',
                ].join(' ')}
              >
                <span className="mt-0.5 shrink-0" aria-hidden="true">
                  {msg.sender === 'user' ? (
                    <User className="h-3.5 w-3.5 text-[var(--zapp-orange)]" />
                  ) : (
                    <Sparkles className="h-3.5 w-3.5 text-[var(--zapp-yellow)]" />
                  )}
                </span>
                <div className="flex flex-col gap-2">
                  <p className="text-white/95">{msg.text}</p>
                  {msg.actions && (
                    <div className="flex flex-col gap-1 border-t border-white/10 pt-2">
                      <span className="font-mono text-[9px] font-semibold uppercase tracking-wider text-[var(--zapp-yellow)]">
                        Recommended Actions (Demo)
                      </span>
                      <ol className="flex flex-col gap-1">
                        {msg.actions.map((act, i) => (
                          <li key={act} className="text-[11px] text-[var(--color-text-secondary)]">
                            {i + 1}. {act}
                          </li>
                        ))}
                      </ol>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          <p className="border-t border-white/10 pt-2.5 font-mono text-[10px] text-[var(--color-text-muted)]">
            Concept demonstration. AI insights depend on connected business data and implementation.
          </p>
        </div>
      </div>
    </div>
  );
}
