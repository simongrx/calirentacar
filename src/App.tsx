import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { StickyWhatsApp } from './components/layout/StickyWhatsApp';
import { ScrollIndicator } from './components/layout/ScrollIndicator';
import { ScrollToTop } from './components/layout/ScrollToTop';
import { PageBackground } from './components/ui/PageBackground';
import { Hero } from './components/sections/Hero';
import { SocialProof } from './components/sections/SocialProof';
import { HowItWorks } from './components/sections/HowItWorks';
import { CarCatalog } from './components/sections/CarCatalog';
import { Testimonials } from './components/sections/Testimonials';
import { Requirements } from './components/sections/Requirements';
import { FAQ } from './components/sections/FAQ';
import { FinalCTA } from './components/sections/FinalCTA';

// Sections in conversion-funnel order (see spec.md).
export default function App() {
  return (
    <>
      <PageBackground />
      <Navbar />
      <main>
        <Hero />
        <SocialProof />
        <HowItWorks />
        <CarCatalog />
        <Requirements />
        <Testimonials />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <StickyWhatsApp />
      <ScrollIndicator />
      <ScrollToTop />
    </>
  );
}
