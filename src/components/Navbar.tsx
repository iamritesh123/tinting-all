import React, { useState } from 'react';
import { PageRoute } from '../types';
import { PRODUCTS } from '../data/products';
import { INDUSTRIES } from '../data/industries';
import { ChevronDown, MapPin, Menu, X, ArrowRight } from 'lucide-react';

interface NavbarProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  onOpenEstimate: () => void;
  onOpenCityDirectory: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentRoute,
  onNavigate,
  onOpenEstimate,
  onOpenCityDirectory,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [industriesOpen, setIndustriesOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#FAF9F6]/95 backdrop-blur-md border-b border-[#EBE7DF] transition-all">
      {/* Top micro bar for Region & Direct Architectural Line */}
      <div className="hidden lg:block border-b border-[#EBE7DF]/60 py-1.5 px-6 sm:px-12 text-[11px] text-[#5A5E66] font-mono tracking-wider">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 inline-block" />
              Serving Central NJ, South NJ & Greater Philadelphia as One Unified Region
            </span>
            <button
              type="button"
              onClick={onOpenCityDirectory}
              className="text-[#8C7764] hover:text-[#141517] underline underline-offset-2 transition-colors"
            >
              39 Regional Municipalities &rarr;
            </button>
          </div>
          <div className="flex items-center gap-6">
            <span>Non-Automotive Architectural Glazing & Surface Finishes</span>
            <span className="text-[#141517] font-semibold">Toll-Free: 1-800-COOLVU-1</span>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 h-20 flex items-center justify-between">
        {/* Brand Logotype / Wordmark */}
        <button
          id="nav-logo-brand"
          type="button"
          onClick={() => {
            onNavigate({ type: 'home' });
            setMobileMenuOpen(false);
          }}
          className="text-left group cursor-pointer focus:outline-none"
        >
          <div className="flex items-baseline gap-1.5">
            <span className="font-serif text-2xl sm:text-3xl tracking-[0.18em] uppercase font-light text-[#141517] group-hover:text-[#8C7764] transition-colors">
              COOLVU
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#8C7764]" />
          </div>
          <span className="block text-[9px] uppercase tracking-[0.28em] text-[#7A7E85] font-sans -mt-0.5 font-medium">
            Architectural Glass & Surfaces
          </span>
        </button>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-7 text-xs uppercase tracking-[0.14em] font-medium text-[#4A4E57]">
          {/* Products Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setProductsOpen(true)}
            onMouseLeave={() => setProductsOpen(false)}
          >
            <button
              type="button"
              id="nav-btn-products"
              onClick={() => setProductsOpen(!productsOpen)}
              className="flex items-center gap-1.5 py-4 hover:text-[#141517] transition-colors cursor-pointer"
            >
              <span>Solutions</span>
              <ChevronDown className="w-3 h-3 text-[#8C7764]" />
            </button>

            {productsOpen && (
              <div
                id="products-dropdown-menu"
                className="absolute top-full -left-20 w-[680px] bg-[#FAF9F6] border border-[#E5E2DC] shadow-xl p-6 grid grid-cols-2 gap-4 animate-in fade-in slide-in-from-top-2 duration-150"
              >
                {PRODUCTS.map((prod) => (
                  <button
                    key={prod.slug}
                    type="button"
                    id={`dropdown-product-${prod.slug}`}
                    onClick={() => {
                      onNavigate({ type: 'product', slug: prod.slug });
                      setProductsOpen(false);
                    }}
                    className="p-2.5 text-left rounded-none hover:bg-[#F4F2ED] transition-colors group"
                  >
                    <div className="text-xs font-serif text-[#141517] group-hover:text-[#8C7764] transition-colors font-medium">
                      {prod.name}
                    </div>
                    <div className="text-[11px] text-[#7A7E85] normal-case tracking-normal line-clamp-1 mt-0.5">
                      {prod.shortDescription}
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Sectors Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setIndustriesOpen(true)}
            onMouseLeave={() => setIndustriesOpen(false)}
          >
            <button
              type="button"
              id="nav-btn-sectors"
              onClick={() => setIndustriesOpen(!industriesOpen)}
              className="flex items-center gap-1.5 py-4 hover:text-[#141517] transition-colors cursor-pointer"
            >
              <span>Sectors</span>
              <ChevronDown className="w-3 h-3 text-[#8C7764]" />
            </button>

            {industriesOpen && (
              <div
                id="sectors-dropdown-menu"
                className="absolute top-full -left-10 w-[380px] bg-[#FAF9F6] border border-[#E5E2DC] shadow-xl p-4 flex flex-col gap-1 animate-in fade-in slide-in-from-top-2 duration-150"
              >
                {INDUSTRIES.map((ind) => (
                  <button
                    key={ind.slug}
                    type="button"
                    id={`dropdown-industry-${ind.slug}`}
                    onClick={() => {
                      onNavigate({ type: 'industry', slug: ind.slug });
                      setIndustriesOpen(false);
                    }}
                    className="p-2.5 text-left rounded-none hover:bg-[#F4F2ED] transition-colors group"
                  >
                    <div className="text-xs font-serif text-[#141517] group-hover:text-[#8C7764] transition-colors font-medium">
                      {ind.name}
                    </div>
                    <div className="text-[11px] text-[#7A7E85] normal-case tracking-normal line-clamp-1 mt-0.5">
                      {ind.headline}
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            id="nav-link-residential"
            type="button"
            onClick={() => onNavigate({ type: 'residential' })}
            className={`py-4 hover:text-[#141517] transition-colors ${
              currentRoute.type === 'residential' ? 'text-[#141517] font-semibold' : ''
            }`}
          >
            Residential
          </button>

          <button
            id="nav-link-commercial"
            type="button"
            onClick={() => onNavigate({ type: 'commercial' })}
            className={`py-4 hover:text-[#141517] transition-colors ${
              currentRoute.type === 'commercial' ? 'text-[#141517] font-semibold' : ''
            }`}
          >
            Commercial
          </button>

          <button
            id="nav-link-service-area"
            type="button"
            onClick={() => onNavigate({ type: 'service-area' })}
            className={`py-4 hover:text-[#141517] transition-colors ${
              currentRoute.type === 'service-area' ? 'text-[#141517] font-semibold' : ''
            }`}
          >
            Service Region
          </button>

          <button
            id="nav-link-about"
            type="button"
            onClick={() => onNavigate({ type: 'about' })}
            className={`py-4 hover:text-[#141517] transition-colors ${
              currentRoute.type === 'about' ? 'text-[#141517] font-semibold' : ''
            }`}
          >
            Craft & Standards
          </button>
        </nav>

        {/* Action Controls */}
        <div className="hidden lg:flex items-center gap-4">
          <button
            id="nav-btn-open-cities"
            type="button"
            onClick={onOpenCityDirectory}
            className="flex items-center gap-1.5 text-xs text-[#4A4E57] hover:text-[#141517] py-2 px-3 border border-[#E5E2DC] hover:border-[#141517] transition-all uppercase tracking-wider"
          >
            <MapPin className="w-3.5 h-3.5 text-[#8C7764]" />
            <span>39 Cities</span>
          </button>

          <button
            id="nav-btn-request-estimate"
            type="button"
            onClick={onOpenEstimate}
            className="py-3 px-6 bg-[#141517] hover:bg-[#2B2E33] text-white text-xs uppercase tracking-[0.18em] font-medium transition-colors shadow-sm cursor-pointer"
          >
            Request Estimate
          </button>
        </div>

        {/* Mobile Hamburger Toggle */}
        <div className="flex items-center gap-3 lg:hidden">
          <button
            id="mobile-btn-request-estimate"
            type="button"
            onClick={onOpenEstimate}
            className="py-2 px-3.5 bg-[#141517] text-white text-[11px] uppercase tracking-wider font-medium"
          >
            Estimate
          </button>

          <button
            id="btn-mobile-menu-toggle"
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-[#141517] hover:bg-[#F4F2ED] transition-colors"
            aria-label="Toggle mobile menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden border-t border-[#E5E2DC] bg-[#FAF9F6] p-6 max-h-[85vh] overflow-y-auto space-y-6 animate-in slide-in-from-top-4 duration-200"
        >
          <div className="space-y-4 text-sm font-medium uppercase tracking-wider text-[#141517]">
            <button
              type="button"
              onClick={() => {
                onNavigate({ type: 'home' });
                setMobileMenuOpen(false);
              }}
              className="block w-full text-left py-2 border-b border-[#EFECE6]"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => {
                onNavigate({ type: 'residential' });
                setMobileMenuOpen(false);
              }}
              className="block w-full text-left py-2 border-b border-[#EFECE6]"
            >
              Residential Estates
            </button>
            <button
              type="button"
              onClick={() => {
                onNavigate({ type: 'commercial' });
                setMobileMenuOpen(false);
              }}
              className="block w-full text-left py-2 border-b border-[#EFECE6]"
            >
              Commercial Facilities
            </button>
            <button
              type="button"
              onClick={() => {
                onNavigate({ type: 'service-area' });
                setMobileMenuOpen(false);
              }}
              className="block w-full text-left py-2 border-b border-[#EFECE6]"
            >
              One Unified Service Region (39 Cities)
            </button>
            <button
              type="button"
              onClick={() => {
                onNavigate({ type: 'about' });
                setMobileMenuOpen(false);
              }}
              className="block w-full text-left py-2 border-b border-[#EFECE6]"
            >
              Craft & Standards
            </button>
            <button
              type="button"
              onClick={() => {
                onNavigate({ type: 'contact' });
                setMobileMenuOpen(false);
              }}
              className="block w-full text-left py-2 border-b border-[#EFECE6]"
            >
              Contact Consultation
            </button>
          </div>

          {/* Mobile Products List */}
          <div className="pt-2">
            <span className="text-[11px] uppercase tracking-[0.25em] text-[#8C7764] font-medium block mb-3">
              12 Architectural Solutions
            </span>
            <div className="grid grid-cols-1 gap-2">
              {PRODUCTS.map((prod) => (
                <button
                  key={prod.slug}
                  type="button"
                  onClick={() => {
                    onNavigate({ type: 'product', slug: prod.slug });
                    setMobileMenuOpen(false);
                  }}
                  className="text-left text-xs py-1.5 text-[#4A4E57] hover:text-[#141517] flex items-center justify-between"
                >
                  <span>{prod.name}</span>
                  <ArrowRight className="w-3 h-3 text-[#8C7764]" />
                </button>
              ))}
            </div>
          </div>

          {/* Quick 39 Cities Trigger in Mobile */}
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenCityDirectory();
            }}
            className="w-full py-3 border border-[#141517] text-xs uppercase tracking-widest text-[#141517] flex items-center justify-center gap-2"
          >
            <MapPin className="w-4 h-4 text-[#8C7764]" />
            Browse All 39 City Pages
          </button>
        </div>
      )}
    </header>
  );
};
