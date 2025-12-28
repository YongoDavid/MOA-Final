import Hero from '@/components/sections/Hero';
import MissionStatement from '@/components/sections/MissionStatement';
import ProgramPreview from '@/components/sections/ProgramPreview';
import CTASection from '@/components/sections/CTASection';

export default function Home() {
  return (
    <div>
      <Hero />
      <MissionStatement />
      <ProgramPreview />
      <CTASection />
    </div>
  );
}