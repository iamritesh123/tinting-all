import React, { useState } from 'react';
import { IndustryData, PageRoute } from '../types';
import { INDUSTRIES } from '../data/industries';
import { PRODUCTS } from '../data/products';
import { SEOHead } from '../components/SEOHead';
import { EstimateForm } from '../components/EstimateForm';
import {
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  ChevronDown,
  Building2,
  Lock,
  Layers,
  ArrowLeft,
} from 'lucide-react';

interface IndustryPageProps {
  industry: IndustryData;
  onNavigate: (route: PageRoute) => void;
  onOpenEstimate: () => void;
}

export const IndustryPage: React.FC<IndustryPageProps> = ({
  industry,
  onNavigate,
  onOpenEstimate,
}) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Relevant products mapped from recommendedSolutions
  const mappedProducts = PRODUCTS.filter((p) =>
    industry.recommendedSolutions.some(
      (sol) => p.name.toLowerCase().includes(sol.toLowerCase()) || sol.toLowerCase().includes(p.name.toLowerCase())
    )
  ).slice(0, 4);

  // Fallback to top products if empty
  const displayProducts = mappedProducts.length > 0 ? mappedProducts : PRODUCTS.slice(0, 4);

  const otherIndustries = INDUSTRIES.filter((ind) => ind.slug !== industry.slug);

  return (
    <div className="bg-[#FAF9F6] text-[#141517]">
      <SEOHead
        title={`${industry.name} Window Film & Surface Finishes | CoolVu`}
        description={industry.headline}
        schemaType="Service"
        serviceName={`${industry.name} Architectural Glass Solutions`}
        faqs={industry.faqs}
      />

      {/* Top Breadcrumb */}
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
              onClick={() => onNavigate({ type: 'commercial' })}
              className="hover:text-[#141517] transition-colors"
            >
              Commercial
            </button>
            <span>/</span>
            <span className="text-[#141517] font-medium">{industry.name}</span>
          </div>

          <button
            type="button"
            onClick={() => onNavigate({ type: 'commercial' })}
            className="flex items-center gap-1 hover:text-[#141517] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Commercial Overview</span>
          </button>
        </div>
      </div>

      {/* Sector Hero Section */}
      <section className="py-16 sm:py-24 px-4 sm:px-8 lg:px-12 border-b border-[#EBE7DF]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Copy */}
            <div className="lg:col-span-7 space-y-6">
              <span className="inline-block py-1 px-3 bg-[#EFECE6] border border-[#DDD9D0] text-[11px] uppercase tracking-[0.2em] text-[#5A5E66] font-mono">
                Industry Sector
              </span>

              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#141517] font-normal leading-[1.15]">
                {industry.headline}
              </h1>

              <p className="text-base text-[#5A5E66] leading-relaxed">
                {industry.description}
              </p>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <button
                  id="industry-btn-request-estimate"
                  type="button"
                  onClick={onOpenEstimate}
                  className="py-4 px-8 bg-[#141517] hover:bg-[#2B2E33] text-white text-xs uppercase tracking-[0.2em] font-medium transition-colors shadow-sm flex items-center justify-center gap-3 cursor-pointer"
                >
                  <span>Request Facilities Survey</span>
                  <ArrowRight className="w-4 h-4 text-[#8C7764]" />
                </button>

                <button
                  id="industry-btn-jump-challenges"
                  type="button"
                  onClick={() => {
                    const el = document.getElementById('sector-challenges');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="py-4 px-6 border border-[#DDD9D0] hover:border-[#141517] text-xs uppercase tracking-[0.2em] text-[#4A4E57] hover:text-[#141517] transition-colors text-center"
                >
                  Sector Challenges
                </button>
              </div>

              {/* Key Pain Points */}
              <div className="pt-6 border-t border-[#EBE7DF]">
                <h3 className="text-xs uppercase tracking-wider text-[#8C7764] font-medium mb-3">
                  Critical Facility Priorities
                </h3>
                <div className="space-y-2.5">
                  {industry.keyChallenges.map((challenge, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs text-[#4A4E57]">
                      <CheckCircle2 className="w-4 h-4 text-[#8C7764] shrink-0 mt-0.5" />
                      <span>{challenge}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Photographic Feature */}
            <div className="lg:col-span-5">
              <div className="aspect-[4/3] sm:aspect-[4/5] w-full overflow-hidden border border-[#E5E2DC] shadow-md bg-[#EFECE6]">
                <img
                  src={industry.image.url}
                  alt={industry.image.alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="mt-3 p-3 bg-[#F4F2ED] border border-[#E5E2DC] text-xs text-[#5A5E66] font-mono">
                <span className="font-semibold text-[#141517] block mb-0.5">Commercial Installation:</span>
                {industry.image.caption}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Deep Problem Analysis Section */}
      <section id="sector-challenges" className="py-20 px-4 sm:px-8 lg:px-12 bg-[#F4F2ED] border-b border-[#EBE7DF]">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-12">
            <span className="text-[11px] uppercase tracking-[0.25em] text-[#8C7764] font-medium block mb-2">
              Operational Realities
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#141517] font-normal">
              Addressing {industry.name} Requirements
            </h2>
            <p className="text-sm text-[#5A5E66] mt-2">
              From regulatory compliance and privacy mandates (such as HIPAA in clinical spaces) to LEED energy targets and asset protection against vandalism.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {industry.recommendedSolutions.map((solution, i) => (
              <div
                key={i}
                className="p-6 bg-[#FAF9F6] border border-[#E5E2DC] flex flex-col justify-between"
              >
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#8C7764] block mb-1">
                    Standard Specification
                  </span>
                  <h3 className="font-serif text-xl text-[#141517] mb-2">
                    {solution}
                  </h3>
                  <p className="text-xs text-[#5A5E66] leading-relaxed">
                    Custom specified to meet building codes, tenant comfort requirements, and facility management budgets.
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recommended Solutions for this Industry */}
      <section className="py-20 px-4 sm:px-8 lg:px-12 border-b border-[#EBE7DF]">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <span className="text-[11px] uppercase tracking-[0.25em] text-[#8C7764] font-medium block mb-2">
              Technical Deployments
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#141517] font-normal">
              Applied Technologies for {industry.name}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {displayProducts.map((prod) => (
              <div
                key={prod.slug}
                className="p-6 bg-[#FAF9F6] border border-[#E5E2DC] flex flex-col justify-between"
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

      {/* Industry FAQs */}
      <section className="py-20 px-4 sm:px-8 lg:px-12 bg-[#F4F2ED] border-b border-[#EBE7DF]">
        <div className="max-w-4xl mx-auto">
          <div className="mb-12">
            <span className="text-[11px] uppercase tracking-[0.25em] text-[#8C7764] font-medium block mb-2">
              Sector Q&A
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#141517] font-normal">
              {industry.name} Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {industry.faqs.map((faq, index) => {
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

      {/* Other Industry Sectors */}
      <section className="py-16 px-4 sm:px-8 lg:px-12 border-b border-[#EBE7DF]">
        <div className="max-w-7xl mx-auto">
          <h3 className="font-serif text-2xl text-[#141517] mb-6">
            Explore Other Commercial Sectors
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {otherIndustries.map((ind) => (
              <button
                key={ind.slug}
                type="button"
                onClick={() => onNavigate({ type: 'industry', slug: ind.slug })}
                className="p-4 bg-[#FAF9F6] border border-[#E5E2DC] hover:border-[#141517] text-left transition-all group"
              >
                <div className="font-serif text-base text-[#141517] group-hover:text-[#8C7764]">
                  {ind.name}
                </div>
                <div className="text-[11px] text-[#7A7E85] line-clamp-1 mt-1">
                  {ind.headline}
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* On-Site Commercial Facilities Survey */}
      <section className="py-24 px-4 sm:px-8 lg:px-12 bg-[#FAF9F6]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-[11px] uppercase tracking-[0.25em] text-[#8C7764] font-medium block mb-2">
              Commercial Glazing Diagnostics
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#141517] font-normal">
              Request a Facilities Survey for {industry.name}
            </h2>
            <p className="text-sm text-[#5A5E66] max-w-xl mx-auto mt-2">
              Our commercial engineering specialists provide on-site glazing audits, solar heat gain coefficient calculations, and comprehensive bid documentation.
            </p>
          </div>

          <div className="p-8 sm:p-12 border border-[#E5E2DC] bg-[#FAF9F6] shadow-sm">
            <EstimateForm defaultPropertyType="Commercial Office" />
          </div>
        </div>
      </section>
    </div>
  );
};
