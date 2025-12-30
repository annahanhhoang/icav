import { Header } from './components/Header.tsx';
import { HeroSection } from './components/HeroSection.tsx';
import { WhoWeAreSection } from './components/WhoWeAreSection.tsx';
import { AdopteeVoicesSection } from './components/AdopteeVoicesSection.tsx';
import { ToolsResourcesSection } from './components/ToolsResourcesSection.tsx';
import { AdvocacySection } from './components/AdvocacySection.tsx';
import { MediaEventsSection } from './components/MediaEventsSection.tsx';
import { SupportSection } from './components/SupportSection.tsx';
import { TestimonialsSection } from './components/TestimonialsSection.tsx';
import { Footer } from './components/Footer.tsx';
import { ThemeProvider } from './components/ThemeProvider.tsx';

export default function App() {
  return (
    <ThemeProvider>
      <div className='min-h-screen bg-background text-foreground'>
        <Header />
        <main>
          <HeroSection />
          <WhoWeAreSection />
          <AdopteeVoicesSection />
          <ToolsResourcesSection />
          <AdvocacySection />
          <MediaEventsSection />
          <SupportSection />
          <TestimonialsSection />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
}
