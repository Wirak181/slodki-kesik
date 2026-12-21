import { useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MarqueeStrip } from './components/MarqueeStrip';
import { AboutSection } from './components/AboutSection';
import { LookbookSection } from './components/LookbookSection';
import { FlavorMenuSection } from './components/FlavorMenuSection';
import { OrderAndContactSection } from './components/OrderAndContactSection';
import { Footer } from './components/Footer';

export function App() {
  const [selectedInspiration, setSelectedInspiration] = useState('');

  return (
    <div className="min-h-screen bg-[#4D3D3D]">
      <Navbar />
      <main>
        <Hero />
        <MarqueeStrip />
        <AboutSection />
        <LookbookSection onSelectInspiration={setSelectedInspiration} />
        <FlavorMenuSection />
        <OrderAndContactSection selectedInspiration={selectedInspiration} />
      </main>
      <Footer />
      <Analytics />
    </div>
  );
}

export default App;
