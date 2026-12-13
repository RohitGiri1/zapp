import { useState } from 'react';
import {
  ArrowDownLeft,
  ArrowUpRight,
  CheckCircle2,
  CreditCard,
  Gift,
  Sparkles,
  Wallet,
} from 'lucide-react';
import {
  RECHARGE_PLANS,
  type DemoTransaction,
  type RechargePlan,
} from '../../../data/appDemoData';

export interface WalletScreenProps {
  balance: number;
  points: number;
  transactions: DemoTransaction[];
  onCompleteRecharge: (plan: RechargePlan) => void;
}

type WalletStep = 'overview' | 'plans' | 'confirm' | 'success';

/**
 * Screen 2: Digital ZAPP Smart Wallet with interactive simulated recharge flow.
 */
export function WalletScreen({
  balance,
  points,
  transactions,
  onCompleteRecharge,
}: WalletScreenProps) {
  const [step, setStep] = useState<WalletStep>('overview');
  const [selectedPlan, setSelectedPlan] = useState<RechargePlan | null>(null);

  const handleSelectPlan = (plan: RechargePlan) => {
    setSelectedPlan(plan);
    setStep('confirm');
  };

  const handleConfirmSimulatedPayment = () => {
    if (!selectedPlan) return;
    onCompleteRecharge(selectedPlan);
    setStep('success');
  };

  return (
    <div className="flex flex-col gap-4 pb-2">
      <div>
        <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--zapp-yellow)]">
          Smart Wallet · Demo Simulation
        </span>
        <h4 className="mt-0.5 font-[family-name:var(--font-display)] text-lg font-bold leading-tight text-white">
          Your ZAPP Card, Now Digital.
        </h4>
      </div>

      {/* Balance Card */}
      <div className="rounded-2xl border border-white/15 bg-gradient-to-br from-[#3d1680] via-[#6e1cb3] to-[#1f88c9]/80 p-4">
        <div className="flex items-start justify-between">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-wider text-white/80">
              Available Balance
            </span>
            <div className="mt-0.5 font-[family-name:var(--font-display)] text-2xl font-bold text-white">
              ₹{balance.toLocaleString('en-IN')}
            </div>
          </div>
          <div className="rounded-xl bg-black/25 px-2.5 py-1.5 text-right">
            <div className="font-mono text-[9px] text-white/75">BONUS POINTS</div>
            <div className="font-mono text-xs font-bold text-[var(--zapp-yellow)]">
              {points} pts
            </div>
          </div>
        </div>

        {step === 'overview' && (
          <button
            type="button"
            onClick={() => setStep('plans')}
            className="mt-3.5 inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-full bg-[var(--zapp-orange)] px-4 py-2 text-xs font-bold text-white shadow-md transition-colors hover:bg-[var(--zapp-orange-soft)] cursor-pointer"
          >
            <Wallet className="h-4 w-4" aria-hidden="true" />
            <span>Recharge Wallet</span>
          </button>
        )}
      </div>

      {/* Step Views */}
      {step === 'plans' && (
        <div className="flex flex-col gap-2.5 rounded-2xl border border-white/12 bg-[#141732] p-3.5">
          <div className="flex items-center justify-between">
            <h5 className="text-xs font-bold uppercase tracking-wider text-white">
              Select a Recharge Plan
            </h5>
            <button
              type="button"
              onClick={() => setStep('overview')}
              className="text-[11px] font-semibold text-[var(--color-text-muted)] hover:text-white cursor-pointer"
            >
              Cancel
            </button>
          </div>

          {RECHARGE_PLANS.map((plan) => (
            <button
              key={plan.id}
              type="button"
              onClick={() => handleSelectPlan(plan)}
              className="flex w-full flex-col gap-1.5 rounded-xl border border-white/10 bg-[#0b0d1f] p-3 text-left transition-colors hover:border-[var(--zapp-orange)] cursor-pointer"
            >
              <div className="flex w-full items-center justify-between gap-2">
                <span className="text-sm font-bold text-white">
                  ₹{plan.amount.toLocaleString('en-IN')} Recharge
                </span>
                <span className="rounded-full bg-[var(--zapp-purple)]/25 px-2 py-0.5 font-mono text-[9px] font-semibold text-[var(--zapp-yellow)]">
                  {plan.planSource}
                </span>
              </div>
              <div className="text-xs text-[var(--color-text-secondary)]">
                ₹{plan.gameCredit.toLocaleString('en-IN')} game credit
                {plan.bonusPoints > 0 ? ` + ${plan.bonusPoints} bonus pts` : ''} ·{' '}
                <strong className="text-white">
                  ₹{plan.totalValue.toLocaleString('en-IN')} value
                </strong>
              </div>
            </button>
          ))}
        </div>
      )}

      {step === 'confirm' && selectedPlan && (
        <div className="flex flex-col gap-3 rounded-2xl border border-[var(--zapp-orange)]/45 bg-[#161533] p-4">
          <div className="flex items-center gap-2 text-xs font-bold text-white">
            <CreditCard className="h-4 w-4 text-[var(--zapp-orange)]" aria-hidden="true" />
            <span>Confirm Simulated Recharge</span>
          </div>

          <div className="flex flex-col gap-1.5 rounded-xl bg-black/30 p-3 text-xs">
            <div className="flex justify-between text-[var(--color-text-secondary)]">
              <span>Selected Plan</span>
              <span className="font-bold text-white">
                ₹{selectedPlan.amount.toLocaleString('en-IN')}
              </span>
            </div>
            <div className="flex justify-between text-[var(--color-text-secondary)]">
              <span>Credited to Wallet</span>
              <span className="font-bold text-emerald-300">
                +₹{selectedPlan.totalValue.toLocaleString('en-IN')}
              </span>
            </div>
            {selectedPlan.bonusPoints > 0 && (
              <div className="flex justify-between text-[var(--color-text-secondary)]">
                <span>Bonus Points</span>
                <span className="font-bold text-[var(--zapp-yellow)]">
                  +{selectedPlan.bonusPoints} pts
                </span>
              </div>
            )}
          </div>

          <p className="text-[11px] leading-snug text-[var(--color-text-muted)]">
            Demo simulation only — no payment details are collected and no real charge occurs.
          </p>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setStep('plans')}
              className="min-h-10 flex-1 rounded-full border border-white/15 px-3 py-2 text-xs font-semibold text-white hover:bg-white/10 cursor-pointer"
            >
              Change
            </button>
            <button
              type="button"
              onClick={handleConfirmSimulatedPayment}
              className="min-h-10 flex-[1.6] rounded-full bg-[var(--zapp-orange)] px-3 py-2 text-xs font-bold text-white hover:bg-[var(--zapp-orange-soft)] cursor-pointer"
            >
              Simulate Success
            </button>
          </div>
        </div>
      )}

      {step === 'success' && selectedPlan && (
        <div className="flex flex-col items-center gap-2.5 rounded-2xl border border-emerald-400/40 bg-emerald-500/10 p-4 text-center">
          <CheckCircle2 className="h-8 w-8 text-emerald-300" aria-hidden="true" />
          <div className="text-sm font-bold text-white">
            Simulated Recharge Complete!
          </div>
          <p className="text-xs text-[var(--color-text-secondary)]">
            Added ₹{selectedPlan.totalValue.toLocaleString('en-IN')} demo value to your ZAPP balance.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedPlan(null);
              setStep('overview');
            }}
            className="mt-1 min-h-9 rounded-full bg-white px-4 py-1.5 text-xs font-bold text-[#070815] cursor-pointer"
          >
            Done
          </button>
        </div>
      )}

      {/* Verified & Proposed Recharge Offers Preview */}
      {step === 'overview' && (
        <>
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <h5 className="text-xs font-bold uppercase tracking-wider text-white">
                Recharge Offers
              </h5>
              <span className="font-mono text-[10px] text-[var(--zapp-yellow)]">
                Ref: zappindia.in
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {RECHARGE_PLANS.slice(0, 2).map((plan) => (
                <button
                  key={plan.id}
                  type="button"
                  onClick={() => handleSelectPlan(plan)}
                  className="flex flex-col items-start gap-1 rounded-xl border border-white/10 bg-[#141732] p-3 text-left transition-colors hover:border-[var(--zapp-purple)] cursor-pointer"
                >
                  <span className="font-mono text-[9px] uppercase text-[var(--zapp-yellow)]">
                    {plan.planSource === 'Verified Official Plan' ? 'Official Offer' : 'Starter'}
                  </span>
                  <span className="text-sm font-bold text-white">
                    ₹{plan.amount.toLocaleString('en-IN')}
                  </span>
                  <span className="text-[11px] text-[var(--color-text-secondary)]">
                    {plan.bonusPoints > 0
                      ? `₹${plan.gameCredit} + ${plan.bonusPoints} bonus`
                      : `₹${plan.gameCredit} game credit`}
                  </span>
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-[var(--zapp-purple)]/35 bg-[var(--zapp-purple)]/12 px-3 py-2 text-[11px] text-[var(--color-text-secondary)]">
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-[var(--zapp-yellow)]" aria-hidden="true" />
              <span>Bonus credits apply automatically in the ZAPP wallet.</span>
            </div>
          </div>

          {/* Transaction History */}
          <div className="flex flex-col gap-2">
            <h5 className="text-xs font-bold uppercase tracking-wider text-white">
              Transaction History
            </h5>
            <div className="flex flex-col gap-2">
              {transactions.map((tx) => (
                <div
                  key={tx.id}
                  className="flex items-center justify-between gap-2 rounded-xl border border-white/8 bg-[#141732] px-3 py-2.5"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/5">
                      {tx.type === 'credit' && (
                        <ArrowDownLeft className="h-4 w-4 text-emerald-300" aria-hidden="true" />
                      )}
                      {tx.type === 'debit' && (
                        <ArrowUpRight className="h-4 w-4 text-[var(--zapp-orange)]" aria-hidden="true" />
                      )}
                      {tx.type === 'bonus' && (
                        <Gift className="h-4 w-4 text-[var(--zapp-yellow)]" aria-hidden="true" />
                      )}
                    </span>
                    <div className="min-w-0">
                      <div className="truncate text-xs font-semibold text-white">{tx.title}</div>
                      <div className="text-[10px] text-[var(--color-text-muted)]">{tx.date}</div>
                    </div>
                  </div>
                  <span
                    className={[
                      'shrink-0 font-mono text-xs font-bold',
                      tx.type === 'debit' ? 'text-white/80' : 'text-emerald-300',
                    ].join(' ')}
                  >
                    {tx.amountLabel}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
