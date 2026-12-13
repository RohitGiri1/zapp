import { PresentationShell } from './components/presentation/PresentationShell';
import { AppDemoSection } from './sections/AppDemoSection';
import { BigIdeaSection } from './sections/BigIdeaSection';
import { BusinessIntelligenceSection } from './sections/BusinessIntelligenceSection';
import { CardToDigitalSection } from './sections/CardToDigitalSection';
import { CustomerExperienceSection } from './sections/CustomerExperienceSection';
import { HeroSection } from './sections/HeroSection';
import { NextChapterSection } from './sections/NextChapterSection';
import { RepeatVisitSection } from './sections/RepeatVisitSection';
import { UntappedOpportunitySection } from './sections/UntappedOpportunitySection';

export function App() {
  return (
    <PresentationShell>
      <HeroSection />
      <CustomerExperienceSection />
      <UntappedOpportunitySection />
      <RepeatVisitSection />
      <CardToDigitalSection />
      <BigIdeaSection />
      <AppDemoSection />
      <BusinessIntelligenceSection />
      <NextChapterSection />
    </PresentationShell>
  );
}

export default App;
