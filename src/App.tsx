import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { FeaturedBuildsSection } from './components/FeaturedBuildsSection';
import { PortfolioGallerySection } from './components/PortfolioGallerySection';
import { HowIWorkSection } from './components/HowIWorkSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import type { ScopeCategory } from './data/site';

export function App() {
  const [selectedCategory, setSelectedCategory] = useState<ScopeCategory>(
    'Networks & Rural Wireless',
  );

  const handleSelectService = (category: ScopeCategory) => {
    setSelectedCategory(category);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0b0f17] text-slate-100">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-amber-500 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-slate-950"
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main-content">
        <Hero />
        <ServicesSection onSelectService={handleSelectService} />
        <FeaturedBuildsSection onSelectService={handleSelectService} />
        <PortfolioGallerySection />
        <HowIWorkSection />
        <ContactSection
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
        />
      </main>

      <Footer />
    </div>
  );
}

export default App;
