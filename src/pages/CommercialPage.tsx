import React, { useState } from 'react';
import { PageRoute } from '../types';
import { INDUSTRIES } from '../data/industries';
import { PRODUCTS } from '../data/products';
import { ARCHITECTURAL_IMAGES } from '../data/images';
import { SEOHead } from '../components/SEOHead';
import { EstimateForm } from '../components/EstimateForm';
import {
  Building2,
  ShieldCheck,
  CheckCircle2,
  ChevronDown,
  ArrowRight,
  Zap,
  Lock,
  Layers,
} from 'lucide-react';

interface CommercialPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenEstimate: () => void;
}

const COMMERCIAL_FAQS = [
  {
    question: 'How do CoolVu commercial solar films impact building HVAC loads and energy benchmarking?',
    answer:
      'Commercial curtain walls and large south/west-facing window lines account for up to 40% of building cooling loads. CoolVu spectrally selective ceramic films reduce solar heat gain coefficients (SHGC) from typical ~0.70 down to ~0.35, resulting in 10–25% reduction in chiller energy consumption, reduced peak demand charges, and accelerated ROI (typically 2 to 4 years). We provide full eQUEST and DOE-2 energy modeling data for utility rebate qualification.',
  },
  {
    question: 'What attachment systems are required for security film to withstand smash-and-grab attacks?',
    answer:
      'Applying security film to the glass surface alone is only half the system ("daylight application"). For maximum forced-entry delay, we install structural silicone wet-glaze anchoring systems (specifically Dow Corning 995 structural silicone) or mechanical aluminum profile clamping systems that mechanically bond the heavy-gauge 8–14 mil film directly to the architectural window mullion.',
  },
  {
    question: 'Can commercial installations be executed after-hours without disrupting tenants or retail operations?',
    answer:
      'Yes. The majority of our commercial glazing and surface finish installations are scheduled during evening shifts (6:00 PM to 2:00 AM) or over weekends. Our crews are fully insured, OSHA 30 certified, background-checked, and trained to leave client desks and workstations pristine before morning business hours.',
  },
  {
    question: 'What are architectural surface finishes and how do they compare to replacement?',
    answer:
      'Architectural surface finishes (such as 3M DI-NOC and Belbien) are commercial-grade, multi-layer cast vinyl films engineered to authentically replicate warm architectural woods, brushed metals, micro-cement, and polished marble. Rather than demolishing existing elevator cabs, reception desks, and lobby wall panels at exorbitant cost, we resurface them in place in days with zero construction dust or landfill waste.',
  },
];

export const CommercialPage: React.FC<CommercialPageProps> = ({
  onNavigate,
  onOpenEstimate,
}) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const commercialProducts = PRODUCTS.filter((p) =>
    [
      'solar-heat-control-film',
      'security-safety-film',
      'decorative-privacy-film',
      'switchable-smart-glass',
      'anti-graffiti-film',
      'architectural-surface-finishes',
      'bird-friendly-film',
      'antimicrobial-surface-film',
    ].includes(p.slug)
  );

  return (
    <div className="bg-[#FAF9F6] text-[#141517]">
      <SEOHead
        title="Commercial Window Film & Architectural Finishes | CoolVu"
        description="Commercial solar control, forced-entry security glazing, sacrificial anti-graffiti film, and architectural surface finishes for corporate facilities, healthcare, retail, and education across Central NJ, South NJ, and Greater Philadelphia."
        schemaType="Service"
        serviceName="Commercial Architectural Window Film & Surfaces"
        faqs={COMMERCIAL_FAQS}
      />

      {/* Hero Section */}
      <section className="py-16 sm:py-24 px-4 sm:px-8 lg:px-12 border-b border-[#EBE7DF]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Copy */}
            <div className="lg:col-span-7 space-y-6">
              <span className="inline-block py-1 px-3 bg-[#EFECE6] border border-[#DDD9D0] text-[11px] uppercase tracking-[0.2em] text-[#5A5E66] font-mono">
                Commercial Glazing & Surface Architecture
              </span>

              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#141517] font-normal leading-[1.15]">
                Curtain wall performance, perimeter fortification, and rapid interior revitalization.
              </h1>

              <p className="text-base text-[#5A5E66] leading-relaxed">
                CoolVu engineers commercial building envelopes and interior glass for facility managers, general contractors, commercial property owners, and architects across Central New Jersey, South Jersey, and Greater Philadelphia.
              </p>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <button
                  id="commercial-btn-request-estimate"
                  type="button"
                  onClick={onOpenEstimate}
                  className="py-4 px-8 bg-[#141517] hover:bg-[#2B2E33] text-white text-xs uppercase tracking-[0.2em] font-medium transition-colors shadow-sm flex items-center justify-center gap-3 cursor-pointer"
                >
                  <span>Request Facilities Survey</span>
                  <ArrowRight className="w-4 h-4 text-[#8C7764]" />
                </button>

                <button
                  id="commercial-btn-jump-sectors"
                  type="button"
                  onClick={() => {
                    const el = document.getElementById('commercial-sectors');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="py-4 px-6 border border-[#DDD9D0] hover:border-[#141517] text-xs uppercase tracking-[0.2em] text-[#4A4E57] hover:text-[#141517] transition-colors text-center"
                >
                  Commercial Sectors
                </button>
              </div>

              {/* Key Commercial Metrics */}
              <div className="pt-6 border-t border-[#EBE7DF] grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-[#5A5E66]">
                <div className="p-3 bg-[#F4F2ED] border border-[#E5E2DC]">
                  <div className="font-serif text-base text-[#141517] font-medium">10–25% Reduction</div>
                  <div className="text-[11px] text-[#7A7E85] mt-0.5">Peak HVAC chiller loads</div>
                </div>
                <div className="p-3 bg-[#F4F2ED] border border-[#E5E2DC]">
                  <div className="font-serif text-base text-[#141517] font-medium">Dow 995 Wet-Glaze</div>
                  <div className="text-[11px] text-[#7A7E85] mt-0.5">Structural silicone anchor</div>
                </div>
                <div className="p-3 bg-[#F4F2ED] border border-[#E5E2DC]">
                  <div className="font-serif text-base text-[#141517] font-medium">Off-Hours Shifts</div>
                  <div className="text-[11px] text-[#7A7E85] mt-0.5">Night & weekend schedules</div>
                </div>
              </div>
            </div>

            {/* Right Photographic Feature */}
            <div className="lg:col-span-5">
              <div className="aspect-[4/3] sm:aspect-[4/5] w-full overflow-hidden border border-[#E5E2DC] shadow-md bg-[#EFECE6]">
                <img
                  src={ARCHITECTURAL_IMAGES.heroCommercial.url}
                  alt={ARCHITECTURAL_IMAGES.heroCommercial.alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="mt-3 p-3 bg-[#F4F2ED] border border-[#E5E2DC] text-xs text-[#5A5E66] font-mono">
                <span className="font-semibold text-[#141517] block mb-0.5">Corporate Installation:</span>
                Multi-story commercial curtain wall retrofitted with CoolVu high-efficiency solar control film.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6 Industry Sectors Directory */}
      <section id="commercial-sectors" className="py-24 px-4 sm:px-8 lg:px-12 bg-[#F4F2ED] border-b border-[#EBE7DF]">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mb-16">
            <span className="text-[11px] uppercase tracking-[0.25em] text-[#8C7764] font-medium block mb-2">
              Sector Expertise
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#141517] font-normal">
              Specialized Solutions by Industry
            </h2>
            <p className="text-sm text-[#5A5E66] mt-2">
              Every facility type presents distinct operational, aesthetic, and regulatory challenges. Explore our dedicated commercial sector protocols.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {INDUSTRIES.map((ind) => (
              <div
                key={ind.slug}
                className="bg-[#FAF9F6] border border-[#E5E2DC] hover:border-[#141517] transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#EFECE6] border-b border-[#E5E2DC]">
                    <img
                      src={ind.heroImage}
                      alt={ind.heroImageAlt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="font-serif text-2xl text-[#141517] mb-2">
                      {ind.name}
                    </h3>
                    <p className="text-xs text-[#5A5E66] leading-relaxed mb-4">
                      {ind.headline}
                    </p>
                    <ul className="space-y-1.5 text-xs text-[#4A4E57]">
                      {ind.keyChallenges.slice(0, 2).map((c, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#8C7764] shrink-0 mt-0.5" />
                          <span className="line-clamp-1">{c.title}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="p-6 pt-0">
                  <button
                    type="button"
                    onClick={() => onNavigate({ type: 'industry', slug: ind.slug })}
                    className="w-full py-2.5 px-4 border border-[#DDD9D0] hover:border-[#141517] hover:bg-[#141517] hover:text-white text-xs uppercase tracking-wider text-[#4A4E57] font-medium flex items-center justify-center gap-2 transition-all"
                  >
                    <span>Explore {ind.name} Standards</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#8C7764]" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Commercial Technical Solutions */}
      <section className="py-24 px-4 sm:px-8 lg:px-12 border-b border-[#EBE7DF]">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mb-16">
            <span className="text-[11px] uppercase tracking-[0.25em] text-[#8C7764] font-medium block mb-2">
              Commercial Deployments
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#141517] font-normal">
              Commercial Technologies & Glazing Systems
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {commercialProducts.map((prod) => (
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

      {/* Commercial FAQs */}
      <section className="py-20 px-4 sm:px-8 lg:px-12 bg-[#F4F2ED] border-b border-[#EBE7DF]">
        <div className="max-w-4xl mx-auto">
          <div className="mb-12">
            <span className="text-[11px] uppercase tracking-[0.25em] text-[#8C7764] font-medium block mb-2">
              Facilities Management Q&A
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#141517] font-normal">
              Commercial Window Film FAQs
            </h2>
          </div>

          <div className="space-y-3">
            {COMMERCIAL_FAQS.map((faq, index) => {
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

      {/* Commercial Facilities Survey Request */}
      <section className="py-24 px-4 sm:px-8 lg:px-12 bg-[#FAF9F6]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-[11px] uppercase tracking-[0.25em] text-[#8C7764] font-medium block mb-2">
              Glazing Audits & Bid Specifications
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#141517] font-normal">
              Request a Commercial Facilities Survey
            </h2>
            <p className="text-sm text-[#5A5E66] max-w-xl mx-auto mt-2">
              Our commercial engineering specialists provide on-site glazing audits, glass thickness gauges, and comprehensive project take-offs.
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
