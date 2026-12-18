import React, { useState } from 'react';
import { CityData, PageRoute } from '../types';
import { CITIES } from '../data/cities';
import { PRODUCTS } from '../data/products';
import { SEOHead } from '../components/SEOHead';
import { EstimateForm } from '../components/EstimateForm';
import {
  MapPin,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  ChevronDown,
  Building2,
  Home,
  Sun,
  Lock,
} from 'lucide-react';

interface CityPageProps {
  city: CityData;
  onNavigate: (route: PageRoute) => void;
  onOpenEstimate: () => void;
  onOpenCityDirectory: () => void;
}

export const CityPage: React.FC<CityPageProps> = ({
  city,
  onNavigate,
  onOpenEstimate,
  onOpenCityDirectory,
}) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Relevant architectural solutions
  const topSolutions = PRODUCTS.filter((p) =>
    [
      'solar-heat-control-film',
      'security-safety-film',
      'decorative-privacy-film',
      'switchable-smart-glass',
    ].includes(p.slug)
  );

  // Other nearby cities in the same subregion
  const nearbyCities = CITIES.filter(
    (c) => c.subregion === city.subregion && c.slug !== city.slug
  ).slice(0, 4);

  return (
    <div className="bg-[#FAF9F6] text-[#141517]">
      <SEOHead
        title={city.title}
        description={city.metaDescription}
        schemaType="City"
        cityName={city.name}
        faqs={city.faqs}
      />

      {/* Top Breadcrumb & Regional Context */}
      <div className="border-b border-[#EBE7DF] py-3 px-4 sm:px-8 lg:px-12 bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-xs text-[#7A7E85]">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onNavigate({ type: 'home' })}
              className="hover:text-[#141517] transition-colors"
            >
              Home
            </button>
            <span>/</span>
            <button
              type="button"
              onClick={() => onNavigate({ type: 'service-area' })}
              className="hover:text-[#141517] transition-colors"
            >
              Unified Service Region
            </button>
            <span>/</span>
            <span className="text-[#8C7764]">{city.subregion}</span>
            <span>/</span>
            <span className="text-[#141517] font-medium">{city.name}</span>
          </div>

          <button
            type="button"
            onClick={onOpenCityDirectory}
            className="flex items-center gap-1.5 text-[#8C7764] hover:text-[#141517] transition-colors"
          >
            <MapPin className="w-3.5 h-3.5" />
            <span>All 39 Municipalities</span>
          </button>
        </div>
      </div>

      {/* City Hero Section */}
      <section className="py-16 sm:py-24 px-4 sm:px-8 lg:px-12 border-b border-[#EBE7DF]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Narrative */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 py-1 px-3 bg-[#EFECE6] border border-[#DDD9D0] text-[11px] uppercase tracking-[0.2em] text-[#5A5E66] font-mono">
                <MapPin className="w-3 h-3 text-[#8C7764]" />
                {city.subregion} Dedicated Glazing Team
              </div>

              {/* H1 strictly adheres to prompt rule */}
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#141517] font-normal leading-[1.15]">
                {city.title}
              </h1>

              <p className="text-xl font-serif text-[#4A4E57] italic leading-relaxed">
                {city.heroHeadline}
              </p>

              <div className="space-y-4 text-sm sm:text-base text-[#5A5E66] leading-relaxed">
                <p>{city.architecturalContext}</p>
                <p>{city.localNeeds}</p>
              </div>

              {/* Surrounding Communities - Woven into narrative prose */}
              <div className="p-5 bg-[#F4F2ED] border border-[#E5E2DC] text-xs text-[#5A5E66] leading-relaxed">
                <span className="font-semibold text-[#141517] block mb-1">
                  Regional Field Service & Adjoining Communities:
                </span>
                {city.surroundingCommunitiesProse}
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <button
                  id="city-btn-request-estimate"
                  type="button"
                  onClick={onOpenEstimate}
                  className="py-4 px-8 bg-[#141517] hover:bg-[#2B2E33] text-white text-xs uppercase tracking-[0.2em] font-medium transition-colors shadow-sm flex items-center justify-center gap-3 cursor-pointer"
                >
                  <span>Request Free On-Site Estimate in {city.name}</span>
                  <ArrowRight className="w-4 h-4 text-[#8C7764]" />
                </button>

                <button
                  id="city-btn-jump-faqs"
                  type="button"
                  onClick={() => {
                    const el = document.getElementById('city-faqs-section');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="py-4 px-6 border border-[#DDD9D0] hover:border-[#141517] text-xs uppercase tracking-[0.2em] text-[#4A4E57] hover:text-[#141517] transition-colors text-center"
                >
                  Local FAQs
                </button>
              </div>
            </div>

            {/* Right Architectural Glazing Profile */}
            <div className="lg:col-span-5 space-y-6">
              <div className="border border-[#E5E2DC] bg-[#FAF9F6] p-6 sm:p-8 space-y-6 shadow-sm">
                <div className="border-b border-[#EBE7DF] pb-4">
                  <span className="text-[10px] uppercase font-mono tracking-widest text-[#8C7764] font-medium block mb-1">
                    Local Architectural Profile
                  </span>
                  <h3 className="font-serif text-2xl text-[#141517]">
                    {city.name} Glazing Standards
                  </h3>
                </div>

                <div className="space-y-4 text-xs">
                  <div>
                    <span className="text-[#8C7764] font-mono uppercase tracking-wider block mb-1">
                      Predominant Architectural Styles
                    </span>
                    <p className="text-[#33373E] font-medium">
                      {city.propertyTypes}
                    </p>
                  </div>

                  <div>
                    <span className="text-[#8C7764] font-mono uppercase tracking-wider block mb-1">
                      Primary Solar & Security Challenges
                    </span>
                    <p className="text-[#33373E]">
                      {city.solarChallenges}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-[#EFECE6] flex items-center justify-between text-[11px] text-[#7A7E85]">
                    <span>Dispatch: Daily Field Crews</span>
                    <span className="font-semibold text-emerald-700">Available For Consultations</span>
                  </div>
                </div>
              </div>

              {/* Regional Guarantee Box */}
              <div className="p-6 bg-[#EFECE6] border border-[#DDD9D0] text-xs text-[#5A5E66] space-y-2">
                <div className="flex items-center gap-2 text-[#141517] font-serif text-base">
                  <ShieldCheck className="w-4 h-4 text-[#8C7764]" />
                  <span>The CoolVu Standard in {city.name}</span>
                </div>
                <p>
                  All residential projects carry lifetime manufacturer warranty protection. Commercial projects carry 10–15 year warranties. Clean white-glove site protocols with zero disruption to household or enterprise operations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Solutions Recommended For This Municipality */}
      <section className="py-20 px-4 sm:px-8 lg:px-12 bg-[#F4F2ED] border-b border-[#EBE7DF]">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <span className="text-[11px] uppercase tracking-[0.25em] text-[#8C7764] font-medium block mb-2">
              Tailored Architecture
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#141517] font-normal">
              Window Film Technologies Recommended for {city.name}
            </h2>
            <p className="text-sm text-[#5A5E66] mt-1.5">
              Configured specifically for the property styles and orientation conditions of {city.name}, {city.state}.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {topSolutions.map((prod) => (
              <div
                key={prod.slug}
                className="bg-[#FAF9F6] border border-[#E5E2DC] p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#8C7764] block mb-1">
                    {prod.searchTitle}
                  </span>
                  <h3 className="font-serif text-lg text-[#141517] mb-2">
                    {prod.name}
                  </h3>
                  <p className="text-xs text-[#5A5E66] line-clamp-3 mb-4">
                    {prod.shortDescription}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate({ type: 'product', slug: prod.slug })}
                  className="w-full py-2 border border-[#DDD9D0] hover:border-[#141517] text-xs uppercase tracking-wider text-[#141517] font-medium transition-colors text-center"
                >
                  View Solution &rarr;
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Local City FAQs */}
      <section id="city-faqs-section" className="py-20 px-4 sm:px-8 lg:px-12 border-b border-[#EBE7DF]">
        <div className="max-w-4xl mx-auto">
          <div className="mb-12">
            <span className="text-[11px] uppercase tracking-[0.25em] text-[#8C7764] font-medium block mb-2">
              Local Guidance
            </span>
            <h2 className="font-serif text-3xl text-[#141517] font-normal">
              {city.name} Architectural Glazing FAQs
            </h2>
          </div>

          <div className="space-y-3">
            {city.faqs.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div
                  key={index}
                  className="bg-[#FAF9F6] border border-[#E5E2DC]"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                    className="w-full p-6 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="font-serif text-lg text-[#141517]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#8C7764] transition-transform duration-200 shrink-0 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 pt-1 text-xs sm:text-sm text-[#5A5E66] leading-relaxed border-t border-[#EFECE6]">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Nearby Municipalities in this Subregion */}
      <section className="py-16 px-4 sm:px-8 lg:px-12 bg-[#F4F2ED] border-b border-[#EBE7DF]">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-[#DDD9D0]">
            <div>
              <span className="text-[11px] uppercase tracking-[0.25em] text-[#8C7764] font-medium block mb-1">
                Unified Regional Dispatch
              </span>
              <h3 className="font-serif text-xl text-[#141517]">
                Adjacent Communities Served in {city.subregion}
              </h3>
            </div>
            <button
              type="button"
              onClick={onOpenCityDirectory}
              className="text-xs uppercase tracking-wider text-[#8C7764] hover:text-[#141517]"
            >
              Explore Full 39-City Directory &rarr;
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {nearbyCities.map((c) => (
              <button
                key={c.slug}
                type="button"
                onClick={() => onNavigate({ type: 'city', slug: c.slug })}
                className="p-4 bg-[#FAF9F6] border border-[#E5E2DC] hover:border-[#141517] text-left transition-all group"
              >
                <div className="font-serif text-base text-[#141517] group-hover:text-[#8C7764]">
                  {c.name}, {c.state}
                </div>
                <div className="text-[11px] text-[#7A7E85] line-clamp-1 mt-1">
                  {c.heroHeadline}
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Local On-Site Estimate Request Form */}
      <section className="py-24 px-4 sm:px-8 lg:px-12 bg-[#FAF9F6]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-[11px] uppercase tracking-[0.25em] text-[#8C7764] font-medium block mb-2">
              On-Site Precision Glass Survey
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#141517] font-normal">
              Schedule Your Free Consultation in {city.name}
            </h2>
            <p className="text-sm text-[#5A5E66] max-w-xl mx-auto mt-2">
              Our regional field estimators evaluate glass thermal stress, measure UV exposure, and provide physical material samples directly at your property.
            </p>
          </div>

          <div className="p-8 sm:p-12 border border-[#E5E2DC] bg-[#FAF9F6] shadow-sm">
            <EstimateForm defaultCity={`${city.name}, ${city.state}`} />
          </div>
        </div>
      </section>
    </div>
  );
};
