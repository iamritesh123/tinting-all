import React, { useState, useEffect } from 'react';
import { PageRoute } from './types';
import { PRODUCTS } from './data/products';
import { INDUSTRIES } from './data/industries';
import { CITIES } from './data/cities';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { EstimateModal } from './components/EstimateModal';
import { CityDirectoryModal } from './components/CityDirectoryModal';
import { HomePage } from './pages/HomePage';
import { ProductPage } from './pages/ProductPage';
import { IndustryPage } from './pages/IndustryPage';
import { CityPage } from './pages/CityPage';
import { ResidentialPage } from './pages/ResidentialPage';
import { CommercialPage } from './pages/CommercialPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { ServiceAreaPage } from './pages/ServiceAreaPage';

export default function App() {
  // Read initial route from URL hash if present
  const getInitialRoute = (): PageRoute => {
    const hash = window.location.hash.replace(/^#\/?/, '');
    if (!hash) return { type: 'home' };

    const parts = hash.split('/');
    const routeType = parts[0];
    const slug = parts[1];

    if (routeType === 'product' && slug) {
      const exists = PRODUCTS.some((p) => p.slug === slug);
      if (exists) return { type: 'product', slug };
    }

    if (routeType === 'industry' && slug) {
      const exists = INDUSTRIES.some((ind) => ind.slug === slug);
      if (exists) return { type: 'industry', slug };
    }

    if (routeType === 'city' && slug) {
      const exists = CITIES.some((c) => c.slug === slug);
      if (exists) return { type: 'city', slug };
    }

    if (routeType === 'residential') return { type: 'residential' };
    if (routeType === 'commercial') return { type: 'commercial' };
    if (routeType === 'about') return { type: 'about' };
    if (routeType === 'contact') return { type: 'contact' };
    if (routeType === 'service-area') return { type: 'service-area' };

    return { type: 'home' };
  };

  const [currentRoute, setCurrentRoute] = useState<PageRoute>(getInitialRoute);
  const [isEstimateModalOpen, setIsEstimateModalOpen] = useState(false);
  const [isCityDirectoryOpen, setIsCityDirectoryOpen] = useState(false);
  const [estimateModalConfig, setEstimateModalConfig] = useState<{
    defaultPropertyType?: any;
    defaultCity?: string;
    defaultProduct?: string;
  }>({});

  // Sync route changes to URL hash and scroll to top
  const handleNavigate = (newRoute: PageRoute) => {
    setCurrentRoute(newRoute);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    let hash = '';
    if (newRoute.type === 'home') hash = '';
    else if (newRoute.type === 'product') hash = `#product/${newRoute.slug}`;
    else if (newRoute.type === 'industry') hash = `#industry/${newRoute.slug}`;
    else if (newRoute.type === 'city') hash = `#city/${newRoute.slug}`;
    else hash = `#${newRoute.type}`;

    if (window.location.hash !== hash) {
      window.history.pushState(null, '', hash || window.location.pathname);
    }
  };

  // Listen for browser back/forward buttons
  useEffect(() => {
    const handleHashChange = () => {
      setCurrentRoute(getInitialRoute());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleOpenEstimate = (config?: {
    defaultPropertyType?: any;
    defaultCity?: string;
    defaultProduct?: string;
  }) => {
    if (config) setEstimateModalConfig(config);
    setIsEstimateModalOpen(true);
  };

  // Render current active page
  const renderCurrentPage = () => {
    switch (currentRoute.type) {
      case 'home':
        return (
          <HomePage
            onNavigate={handleNavigate}
            onOpenEstimate={() => handleOpenEstimate()}
            onOpenCityDirectory={() => setIsCityDirectoryOpen(true)}
          />
        );

      case 'product': {
        const product = PRODUCTS.find((p) => p.slug === currentRoute.slug) || PRODUCTS[0];
        return (
          <ProductPage
            product={product}
            onNavigate={handleNavigate}
            onOpenEstimate={() =>
              handleOpenEstimate({ defaultProduct: product.name })
            }
          />
        );
      }

      case 'industry': {
        const industry =
          INDUSTRIES.find((ind) => ind.slug === currentRoute.slug) || INDUSTRIES[0];
        return (
          <IndustryPage
            industry={industry}
            onNavigate={handleNavigate}
            onOpenEstimate={() =>
              handleOpenEstimate({ defaultPropertyType: 'Commercial Office' })
            }
          />
        );
      }

      case 'city': {
        const city = CITIES.find((c) => c.slug === currentRoute.slug) || CITIES[0];
        return (
          <CityPage
            city={city}
            onNavigate={handleNavigate}
            onOpenEstimate={() =>
              handleOpenEstimate({ defaultCity: `${city.name}, ${city.state}` })
            }
            onOpenCityDirectory={() => setIsCityDirectoryOpen(true)}
          />
        );
      }

      case 'residential':
        return (
          <ResidentialPage
            onNavigate={handleNavigate}
            onOpenEstimate={() =>
              handleOpenEstimate({ defaultPropertyType: 'Residential Estate' })
            }
          />
        );

      case 'commercial':
        return (
          <CommercialPage
            onNavigate={handleNavigate}
            onOpenEstimate={() =>
              handleOpenEstimate({ defaultPropertyType: 'Commercial Office' })
            }
          />
        );

      case 'about':
        return (
          <AboutPage
            onNavigate={handleNavigate}
            onOpenEstimate={() => handleOpenEstimate()}
          />
        );

      case 'contact':
        return <ContactPage onNavigate={handleNavigate} />;

      case 'service-area':
        return (
          <ServiceAreaPage
            onNavigate={handleNavigate}
            onOpenEstimate={() => handleOpenEstimate()}
          />
        );

      default:
        return (
          <HomePage
            onNavigate={handleNavigate}
            onOpenEstimate={() => handleOpenEstimate()}
            onOpenCityDirectory={() => setIsCityDirectoryOpen(true)}
          />
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#141517] selection:bg-[#141517] selection:text-[#FAF9F6]">
      {/* Top Header & Navigation */}
      <Navbar
        currentRoute={currentRoute}
        onNavigate={handleNavigate}
        onOpenEstimate={() => handleOpenEstimate()}
        onOpenCityDirectory={() => setIsCityDirectoryOpen(true)}
      />

      {/* Main Page Content */}
      <main className="flex-1">
        {renderCurrentPage()}
      </main>

      {/* Site Map & Regional Footer */}
      <Footer
        onNavigate={handleNavigate}
        onOpenEstimate={() => handleOpenEstimate()}
      />

      {/* Global Estimate Request Modal */}
      <EstimateModal
        isOpen={isEstimateModalOpen}
        onClose={() => setIsEstimateModalOpen(false)}
        defaultPropertyType={estimateModalConfig.defaultPropertyType}
        defaultCity={estimateModalConfig.defaultCity}
        defaultProduct={estimateModalConfig.defaultProduct}
      />

      {/* Global 39 Municipalities Explorer Modal */}
      <CityDirectoryModal
        isOpen={isCityDirectoryOpen}
        onClose={() => setIsCityDirectoryOpen(false)}
        onNavigate={handleNavigate}
      />
    </div>
  );
}
