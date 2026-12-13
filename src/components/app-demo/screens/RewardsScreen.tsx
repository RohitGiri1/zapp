import { useState } from 'react';
import { Award, Check, Copy, Gift, Share2, Sparkles, Trophy } from 'lucide-react';
import {
  ACHIEVEMENT_BADGES,
  PROPOSED_REWARDS_CATALOGUE,
  SAMPLE_REFERRAL_ACTIVITY,
} from '../../../data/appDemoData';

export interface RewardsScreenProps {
  points: number;
  onRedeemProposedReward: (rewardId: string, cost: number) => void;
  redeemedRewardIds: string[];
}

const REFERRAL_CODE = 'ALEXZAPP';

/**
 * Screen 5: Gamified Loyalty, Achievements, Proposed Rewards & Referral Sharing.
 */
export function RewardsScreen({
  points,
  onRedeemProposedReward,
  redeemedRewardIds,
}: RewardsScreenProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyCode = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(REFERRAL_CODE);
      }
    } catch {
      // Clipboard API fallback handled visually
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const progressPct = Math.min(100, Math.round((points / 500) * 100));

  return (
    <div className="flex flex-col gap-4 pb-2">
      <div>
        <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--zapp-yellow)]">
          Loyalty &amp; Referrals
        </span>
        <h4 className="mt-0.5 font-[family-name:var(--font-display)] text-lg font-bold leading-tight text-white">
          Every Visit Gets More Rewarding.
        </h4>
      </div>

      {/* Points & Loyalty Progress */}
      <div className="rounded-2xl border border-[var(--zapp-purple)]/50 bg-gradient-to-br from-[#2a144b] via-[#171636] to-[#121329] p-4">
        <div className="flex items-center justify-between gap-2">
          <div>
            <div className="font-mono text-xs font-bold tracking-wider text-[var(--zapp-yellow)]">
              {points} ZAPP POINTS
            </div>
            <p className="mt-0.5 text-xs text-[var(--color-text-secondary)]">
              Invite your friends and unlock exciting rewards.
            </p>
          </div>
          <Trophy className="h-7 w-7 shrink-0 text-[var(--zapp-yellow)]" aria-hidden="true" />
        </div>

        <div className="mt-3">
          <div className="mb-1 flex justify-between font-mono text-[10px] text-[var(--color-text-muted)]">
            <span>Weekend Explorer</span>
            <span>{points} / 500 to Adventure Regular</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[var(--zapp-orange)] to-[var(--zapp-yellow)] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Referral Code Interaction */}
      <div className="flex flex-col gap-2.5 rounded-2xl border border-[var(--zapp-orange)]/40 bg-[#141732] p-3.5">
        <div className="flex items-center gap-2 text-xs font-bold text-white">
          <Share2 className="h-4 w-4 text-[var(--zapp-orange)]" aria-hidden="true" />
          <span>Share Your Referral Code</span>
        </div>

        <div className="flex items-center justify-between gap-2 rounded-xl border border-dashed border-[var(--zapp-yellow)]/50 bg-[#0b0d1f] px-3 py-2">
          <span className="font-mono text-sm font-bold tracking-[0.16em] text-white">
            {REFERRAL_CODE}
          </span>
          <button
            type="button"
            onClick={handleCopyCode}
            className="inline-flex min-h-8 items-center gap-1.5 rounded-full bg-[var(--zapp-orange)] px-3 py-1 text-[11px] font-bold text-white transition-colors hover:bg-[var(--zapp-orange-soft)] cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Copied!</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Copy Code</span>
              </>
            )}
          </button>
        </div>

        <p className="text-[11px] leading-snug text-[var(--color-text-secondary)]">
          Proposed referral concept: Friends get welcome credits on their first park visit, and you earn bonus ZAPP points.
        </p>

        {/* Simulated Referral Activity */}
        <div className="flex flex-col gap-1.5 pt-1">
          <span className="font-mono text-[9px] uppercase tracking-wider text-[var(--color-text-muted)]">
            Simulated Referral Activity
          </span>
          {SAMPLE_REFERRAL_ACTIVITY.map((act) => (
            <div
              key={act.name}
              className="flex items-center justify-between rounded-lg bg-white/[0.03] px-2.5 py-1.5 text-[11px]"
            >
              <div>
                <span className="font-semibold text-white">{act.name}</span>{' '}
                <span className="text-[var(--color-text-muted)]">· {act.status}</span>
              </div>
              <span className="font-mono font-semibold text-[var(--zapp-yellow)]">
                {act.reward}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Achievement Badges */}
      <div className="flex flex-col gap-2">
        <h5 className="text-xs font-bold uppercase tracking-wider text-white">
          Achievements &amp; Milestones
        </h5>
        <div className="grid grid-cols-2 gap-2">
          {ACHIEVEMENT_BADGES.map((badge) => {
            const unlocked = badge.status === 'Unlocked';
            return (
              <div
                key={badge.id}
                className={[
                  'flex flex-col gap-1 rounded-xl border p-2.5',
                  unlocked
                    ? 'border-[var(--zapp-yellow)]/45 bg-[#1b1734]'
                    : 'border-white/8 bg-[#141732]/70 opacity-80',
                ].join(' ')}
              >
                <div className="flex items-center justify-between">
                  <Award
                    className={`h-4 w-4 ${
                      unlocked ? 'text-[var(--zapp-yellow)]' : 'text-[var(--color-text-muted)]'
                    }`}
                    aria-hidden="true"
                  />
                  <span className="font-mono text-[9px] uppercase text-[var(--color-text-muted)]">
                    {badge.status}
                  </span>
                </div>
                <div className="text-xs font-bold text-white">{badge.name}</div>
                <div className="text-[10px] leading-snug text-[var(--color-text-secondary)]">
                  {badge.desc}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Proposed Rewards Catalogue */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <h5 className="text-xs font-bold uppercase tracking-wider text-white">
            Rewards Catalogue
          </h5>
          <span className="font-mono text-[9px] text-[var(--zapp-yellow)]">
            PROPOSED REWARDS
          </span>
        </div>

        {PROPOSED_REWARDS_CATALOGUE.map((rew) => {
          const isRedeemed = redeemedRewardIds.includes(rew.id);
          const canAfford = points >= rew.cost;

          return (
            <div
              key={rew.id}
              className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#141732] p-3"
            >
              <div className="flex items-start gap-2.5 min-w-0">
                <Gift className="mt-0.5 h-4 w-4 shrink-0 text-[var(--zapp-purple-bright)]" aria-hidden="true" />
                <div className="min-w-0">
                  <div className="text-xs font-bold text-white">{rew.title}</div>
                  <div className="text-[10px] text-[var(--color-text-muted)]">{rew.note}</div>
                </div>
              </div>

              <button
                type="button"
                disabled={isRedeemed || !canAfford}
                onClick={() => onRedeemProposedReward(rew.id, rew.cost)}
                className={[
                  'min-h-8 shrink-0 rounded-full px-3 py-1 font-mono text-[10px] font-bold transition-colors',
                  isRedeemed
                    ? 'bg-emerald-500/20 text-emerald-300 cursor-default'
                    : canAfford
                      ? 'bg-[var(--zapp-purple)] text-white hover:bg-[var(--zapp-purple-bright)] cursor-pointer'
                      : 'bg-white/5 text-[var(--color-text-muted)] cursor-not-allowed',
                ].join(' ')}
              >
                {isRedeemed ? 'Unlocked' : `${rew.cost} pts`}
              </button>
            </div>
          );
        })}

        <div className="flex items-center gap-1.5 text-[10px] text-[var(--color-text-muted)]">
          <Sparkles className="h-3 w-3 shrink-0 text-[var(--zapp-yellow)]" aria-hidden="true" />
          <span>Sample loyalty mechanics proposed for Phase 3 evaluation.</span>
        </div>
      </div>
    </div>
  );
}
