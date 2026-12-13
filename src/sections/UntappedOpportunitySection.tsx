import { BellRing, CalendarCheck2, HeartHandshake, Users } from 'lucide-react';
import { SectionWrapper } from '../components/layout/SectionWrapper';
import { FeatureCard } from '../components/ui/FeatureCard';
import { SectionHeading } from '../components/ui/SectionHeading';

const OPPORTUNITY_PILLARS = [
  {
    eyebrow: '01 · Loyalty & Revisit',
    title: 'Customer Retention',
    description:
      'Customers who have already experienced ZAPP could receive personalized offers, loyalty rewards and reasons to revisit.',
    tag: 'Repeat Visits',
    accent: 'purple' as const,
    icon: <HeartHandshake className="h-5 w-5" />,
  },
  {
    eyebrow: '02 · Always-On Channel',
    title: 'Direct Customer Engagement',
    description:
      'Create a direct communication channel through mobile push notifications, personalized promotions and event updates.',
    tag: 'Push & Promos',
    accent: 'cyan' as const,
    icon: <BellRing className="h-5 w-5" />,
  },
  {
    eyebrow: '03 · Digital Pre-Spend',
    title: 'Advance Revenue',
    description:
      'Allow customers to recharge their ZAPP accounts, explore packages, pre-book attractions and reserve celebrations digitally.',
    tag: 'Pre-Booking',
    accent: 'orange' as const,
    icon: <CalendarCheck2 className="h-5 w-5" />,
  },
  {
    eyebrow: '04 · Social Amplification',
    title: 'Customer-Powered Growth',
    description:
      'Enable referral rewards that encourage existing visitors to bring friends, colleagues and family members.',
    tag: 'Referrals',
    accent: 'yellow' as const,
    icon: <Users className="h-5 w-5" />,
  },
];

/**
 * Chapter 02: Highlights the four commercial growth channels unlocked by
 * nurturing ZAPP India's existing visitor base.
 */
export function UntappedOpportunitySection() {
  return (
    <SectionWrapper
      id="untapped-opportunity"
      chapterNumber="02"
      surface="abyss"
      ambientGlow="orange"
    >
      <div className="flex flex-col gap-10 sm:gap-12">
        <SectionHeading
          chapterNumber="02"
          eyebrow="The Untapped Opportunity"
          title="Your Next Customer Might Already"
          highlight="Know ZAPP."
          description="Acquiring a new customer is important. But creating reasons for existing customers to return can unlock another powerful growth channel."
          accentColor="orange"
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
          {OPPORTUNITY_PILLARS.map((pillar) => (
            <FeatureCard
              key={pillar.title}
              eyebrow={pillar.eyebrow}
              title={pillar.title}
              description={pillar.description}
              tag={pillar.tag}
              accent={pillar.accent}
              icon={pillar.icon}
            />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
