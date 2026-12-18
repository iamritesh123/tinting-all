import React from 'react';
import { PageRoute } from '../types';
import { PRODUCTS } from '../data/products';
import { INDUSTRIES } from '../data/industries';
import { CITIES } from '../data/cities';
import { ArrowRight, ShieldCheck, MapPin } from 'lucide-react';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
  onOpenEstimate: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenEstimate }) => {
  const centralNjCities = CITIES.filter((c) => c.subregion === 'Central New Jersey');
  const southNjCities = CITIES.filter((c) => c.subregion === 'South Jersey');
  const paCities = CITIES.filter((c) => c.subregion === 'Philadelphia Suburbs & Metro');

  return (
    <footer className="bg-[#141517] text-[#FAF9F6] pt-20 pb-12 border-t border-[#25282F]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        {/* Top Philosophy & Estimate Banner */}
        <div className="pb-16 border-b border-[#25282F] flex flex-col lg:flex-row items-start lg:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <span className="text-[11px] uppercase tracking-[0.25em] text-[#8C7764] font-medium block mb-2">
              The Architecture of Applied Glass Science
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#FAF9F6] font-normal leading-tight">
              Solar control, glass fortification, and surface finishes executed with microscopic tolerance.
            </h2>
            <p className="text-sm text-[#9FA4B0] mt-3 leading-relaxed">
              We engineer flat-glass performance for historic stone colonials, contemporary glass estates, corporate headquarters, and institutional campuses throughout Central New Jersey, South Jersey, and Greater Philadelphia. We do not do automotive work.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full lg:w-auto">
            <button
              id="footer-btn-estimate"
              type="button"
              onClick={onOpenEstimate}
              className="py-4 px-8 bg-[#FAF9F6] hover:bg-white text-[#141517] text-xs uppercase tracking-[0.2em] font-medium transition-colors shadow-sm flex items-center justify-center gap-2.5 cursor-pointer"
            >
              <span>Request On-Site Estimate</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#8C7764]" />
            </button>
            <button
              id="footer-btn-contact-page"
              type="button"
              onClick={() => onNavigate({ type: 'contact' })}
              className="py-4 px-6 border border-[#3E424B] hover:border-white text-xs uppercase tracking-[0.2em] text-[#D0D4DC] hover:text-white transition-colors text-center"
            >
              Direct Consultation
            </button>
          </div>
        </div>

        {/* Site Map Multi-Column Grid */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 border-b border-[#25282F]">
          {/* Col 1: Wordmark & Philosophy */}
          <div className="lg:col-span-1 space-y-4">
            <div className="flex items-baseline gap-1.5">
              <span className="font-serif text-2xl tracking-[0.18em] uppercase font-light text-[#FAF9F6]">
                COOLVU
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#8C7764]" />
            </div>
            <p className="text-xs text-[#9FA4B0] leading-relaxed">
              Architectural window film, switchable smart glass, and architectural surface finishes. Exclusively for flat architectural glass and commercial interior casework.
            </p>
            <div className="pt-2 text-xs font-mono text-[#7A7E85] space-y-1">
              <div>New Jersey: Licensed & Insured</div>
              <div>Pennsylvania: Registered Contractor</div>
              <div>Fully Bonded • OSHA 30 Certified</div>
              <div>Factory-Trained Installers</div>
            </div>
          </div>

          {/* Col 2: All 12 Architectural Solutions */}
          <div className="space-y-3">
            <h3 className="text-xs font-serif uppercase tracking-[0.18em] text-[#FAF9F6] pb-1 border-b border-[#25282F]">
              Solutions (12)
            </h3>
            <ul className="space-y-2 text-xs text-[#9FA4B0]">
              {PRODUCTS.map((p) => (
                <li key={p.slug}>
                  <button
                    id={`footer-product-${p.slug}`}
                    type="button"
                    onClick={() => onNavigate({ type: 'product', slug: p.slug })}
                    className="hover:text-white transition-colors text-left"
                  >
                    {p.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Sectors & Properties */}
          <div className="space-y-3">
            <h3 className="text-xs font-serif uppercase tracking-[0.18em] text-[#FAF9F6] pb-1 border-b border-[#25282F]">
              Sectors & Scope
            </h3>
            <ul className="space-y-2 text-xs text-[#9FA4B0]">
              <li>
                <button
                  id="footer-nav-residential"
                  type="button"
                  onClick={() => onNavigate({ type: 'residential' })}
                  className="hover:text-white transition-colors text-left"
                >
                  Residential Estates & Living
                </button>
              </li>
              <li>
                <button
                  id="footer-nav-commercial"
                  type="button"
                  onClick={() => onNavigate({ type: 'commercial' })}
                  className="hover:text-white transition-colors text-left"
                >
                  Commercial & Facilities
                </button>
              </li>
              {INDUSTRIES.map((ind) => (
                <li key={ind.slug}>
                  <button
                    id={`footer-industry-${ind.slug}`}
                    type="button"
                    onClick={() => onNavigate({ type: 'industry', slug: ind.slug })}
                    className="hover:text-white transition-colors text-left"
                  >
                    {ind.name}
                  </button>
                </li>
              ))}
              <li className="pt-2">
                <button
                  id="footer-nav-about"
                  type="button"
                  onClick={() => onNavigate({ type: 'about' })}
                  className="text-[#8C7764] hover:text-white transition-colors text-left font-medium"
                >
                  Craft & Installation Standards &rarr;
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4 & 5: Service Area Directory (All 39 Cities grouped by subregion) */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between pb-1 border-b border-[#25282F]">
              <h3 className="text-xs font-serif uppercase tracking-[0.18em] text-[#FAF9F6] flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#8C7764]" />
                One Unified Service Region (39 Cities)
              </h3>
              <button
                type="button"
                onClick={() => onNavigate({ type: 'service-area' })}
                className="text-[11px] text-[#8C7764] hover:text-white transition-colors underline underline-offset-2"
              >
                Region Overview &rarr;
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-[#9FA4B0]">
              {/* Central NJ */}
              <div>
                <span className="text-[10px] uppercase font-mono tracking-wider text-[#8C7764] block mb-2 font-medium">
                  Central New Jersey ({centralNjCities.length})
                </span>
                <div className="flex flex-wrap gap-x-2.5 gap-y-1.5">
                  {centralNjCities.map((c) => (
                    <button
                      key={c.slug}
                      id={`footer-city-${c.slug}`}
                      type="button"
                      onClick={() => onNavigate({ type: 'city', slug: c.slug })}
                      className="hover:text-white transition-colors"
                    >
                      {c.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* South NJ & PA */}
              <div className="space-y-4">
                <div>
                  <span className="text-[10px] uppercase font-mono tracking-wider text-[#8C7764] block mb-2 font-medium">
                    South Jersey ({southNjCities.length})
                  </span>
                  <div className="flex flex-wrap gap-x-2.5 gap-y-1.5">
                    {southNjCities.map((c) => (
                      <button
                        key={c.slug}
                        id={`footer-city-${c.slug}`}
                        type="button"
                        onClick={() => onNavigate({ type: 'city', slug: c.slug })}
                        className="hover:text-white transition-colors"
                      >
                        {c.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="text-[10px] uppercase font-mono tracking-wider text-[#8C7764] block mb-2 font-medium">
                    Philadelphia Suburbs & Metro ({paCities.length})
                  </span>
                  <div className="flex flex-wrap gap-x-2.5 gap-y-1.5">
                    {paCities.map((c) => (
                      <button
                        key={c.slug}
                        id={`footer-city-${c.slug}`}
                        type="button"
                        onClick={() => onNavigate({ type: 'city', slug: c.slug })}
                        className="hover:text-white transition-colors"
                      >
                        {c.name}, PA
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Warranty Guarantee Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#7A7E85]">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-4 h-4 text-[#8C7764]" />
            <span>
              Backed by Manufacturer Lifetime Residential Warranty & 10–15 Year Commercial Warranty Coverage.
            </span>
          </div>
          <div className="flex items-center gap-6">
            <span>&copy; {new Date().getFullYear()} CoolVu Architectural Glass Solutions.</span>
            <span>All Rights Reserved.</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
