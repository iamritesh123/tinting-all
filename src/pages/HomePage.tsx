import React, { useState } from 'react';
import { PageRoute } from '../types';
import { PRODUCTS } from '../data/products';
import { CITIES } from '../data/cities';
import { ARCHITECTURAL_IMAGES } from '../data/images';
import { SEOHead } from '../components/SEOHead';
import { InteractiveBeforeAfter } from '../components/InteractiveBeforeAfter';
import { InteractiveSmartGlass } from '../components/InteractiveSmartGlass';
import { EstimateForm } from '../components/EstimateForm';
import {
  ArrowRight,
  Sun,
  Lock,
  Layers,
  ChevronDown,
  Check,
  MapPin,
} from 'lucide-react';

interface HomePageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenEstimate: () => void;
  onOpenCityDirectory: () => void;
}

const HOME_FAQS = [
  {
    question: 'Will architectural window film make our home or building look dark from the inside?',
    answer:
      'No. CoolVu installs spectrally selective ceramic window films that reject up to 84% of invisible infrared solar heat while allowing up to 72% of natural visible light to pass freely. Your rooms remain bright, natural views remain uncolored, and there is zero dark "limousine tint" or mirrored exterior look.',
  },
  {
    question: 'How does safety and security film prevent break-ins and smash-and-grab entry?',
    answer:
      'Security film is composed of micro-layered, heavy-gauge polyester (8 to 14 mils thick) bonded to glass with high-tensile mounting adhesives. Combined with our structural silicone wet-glaze attachment systems (such as Dow Corning 995), when an intruder strikes the glass with a crowbar or sledgehammer, the glass fractures but remains firmly anchored within the frame, delaying or preventing entry.',
  },
  {
    question: 'What is the lifespan and warranty coverage of your architectural installations?',
    answer:
      'Residential architectural installations carry a comprehensive lifetime manufacturer warranty against bubbling, peeling, cracking, demetallizing, and discoloration. Commercial installations carry a 10- to 15-year warranty, backed by CoolVu national manufacturing guarantees.',
  },
  {
    question: 'Do you work on automotive glass?',
    answer:
      'No. CoolVu is strictly an architectural glass and interior surface company. We specialize entirely in residential flat glass, commercial building envelopes, interior glass partitions, and architectural finishes. This singular focus ensures factory-trained expertise and museum-grade installation tolerances.',
  },
  {
    question: 'How do you schedule on-site consultations across Central NJ, South NJ, and Greater Philadelphia?',
    answer:
      'We operate across Central New Jersey, South Jersey, and the Philadelphia suburbs as one unified region. Our architectural field specialists arrive at your property with precision light transmission and solar radiometer meters, glass thickness gauges, and large physical sample books for a complimentary on-site evaluation.',
  },
];

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onOpenEstimate,
  onOpenCityDirectory,
}) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <div className="bg-[#FAF9F6] text-[#141517]">
      <SEOHead
        title="CoolVu Architectural Window Film | Central NJ, South NJ & Greater Philadelphia"
        description="Premium architectural window film, solar heat control, security glazing, switchable smart glass, and surface finishes for luxury residences and commercial properties across Central New Jersey, South Jersey, and Greater Philadelphia."
        schemaType="LocalBusiness"
        faqs={HOME_FAQS}
      />

      {/* Hero Section */}
      <section className="relative pt-12 pb-24 sm:pt-16 sm:pb-32 px-4 sm:px-8 lg:px-12 border-b border-[#EBE7DF]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Hero Copy */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 py-1 px-3 bg-[#EFECE6] border border-[#DDD9D0] text-[11px] uppercase tracking-[0.2em] text-[#5A5E66] font-mono">
                <span className="w-1.5 h-1.5 rounded-full bg-[#8C7764]" />
                Flat Architectural Glass & Surface Finishes
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#141517] font-normal leading-[1.12] tracking-tight">
                Quiet climate control and glass protection. Engineered for architectural glass.
              </h1>

              <p className="text-base sm:text-lg text-[#5A5E66] leading-relaxed max-w-2xl font-light">
                We install spectrally selective solar films, forced-entry security glazing, switchable smart glass, and architectural finishes across Central New Jersey, South Jersey, and the Philadelphia suburbs. No automotive work. Only flat glass executed with museum-grade precision.
              </p>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <button
                  id="hero-btn-request-estimate"
                  type="button"
                  onClick={onOpenEstimate}
                  className="py-4 px-8 bg-[#141517] hover:bg-[#2B2E33] text-white text-xs uppercase tracking-[0.2em] font-medium transition-colors shadow-sm flex items-center justify-center gap-3 cursor-pointer"
                >
                  <span>Request Free On-Site Estimate</span>
                  <ArrowRight className="w-4 h-4 text-[#8C7764]" />
                </button>

                <button
                  id="hero-btn-explore-solutions"
                  type="button"
                  onClick={() => {
                    const el = document.getElementById('solutions-grid');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="py-4 px-6 border border-[#DDD9D0] hover:border-[#141517] text-xs uppercase tracking-[0.2em] text-[#4A4E57] hover:text-[#141517] transition-colors text-center"
                >
                  Explore 12 Film Technologies
                </button>
              </div>

              {/* Micro proof line */}
              <div className="pt-4 grid grid-cols-3 gap-4 border-t border-[#EBE7DF] text-xs text-[#5A5E66]">
                <div>
                  <div className="font-serif text-lg text-[#141517]">99.9%</div>
                  <div className="text-[11px] text-[#7A7E85]">UV Fade Rejection</div>
                </div>
                <div>
                  <div className="font-serif text-lg text-[#141517]">Up to 78%</div>
                  <div className="text-[11px] text-[#7A7E85]">Total Solar Heat Block</div>
                </div>
                <div>
                  <div className="font-serif text-lg text-[#141517]">Lifetime</div>
                  <div className="text-[11px] text-[#7A7E85]">Residential Warranty</div>
                </div>
              </div>
            </div>

            {/* Hero Architectural Image */}
            <div className="lg:col-span-5 relative">
              <div className="relative aspect-[4/5] w-full overflow-hidden border border-[#E5E2DC] shadow-lg bg-[#EFECE6]">
                <img
                  src={ARCHITECTURAL_IMAGES.heroMain.url}
                  alt={ARCHITECTURAL_IMAGES.heroMain.alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#141517]/90 via-[#141517]/40 to-transparent p-6 text-white">
                  <span className="text-[10px] uppercase font-mono tracking-widest text-[#D0D4DC] block">
                    {ARCHITECTURAL_IMAGES.heroMain.caption}
                  </span>
                  <p className="text-xs text-[#E5E2DC] mt-1">
                    Spectrally selective ceramic solar film on custom estate glazing.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Core Architectural Problems We Solve */}
      <section className="py-20 px-4 sm:px-8 lg:px-12 bg-[#F4F2ED] border-b border-[#EBE7DF]">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mb-12">
            <span className="text-[11px] uppercase tracking-[0.25em] text-[#8C7764] font-medium block mb-2">
              Performance Diagnostics
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#141517] font-normal">
              Glass is the most vulnerable component of your building envelope.
            </h2>
            <p className="text-sm text-[#5A5E66] mt-2">
              Standard insulated glass units allow solar radiation to pour into living spaces, subject artwork and hardwood to UV degradation, and shatter instantly under impact.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Problem 1 */}
            <div className="p-8 bg-[#FAF9F6] border border-[#E5E2DC] space-y-4">
              <div className="w-10 h-10 rounded-full bg-[#EFECE6] flex items-center justify-center text-[#141517]">
                <Sun className="w-5 h-5 text-[#8C7764]" />
              </div>
              <h3 className="font-serif text-xl text-[#141517]">
                Unbearable Solar Heat & UV Fading
              </h3>
              <p className="text-xs text-[#5A5E66] leading-relaxed">
                Direct sunlight heats room temperatures by 15 degrees and degrades custom millwork, curated furnishings, and European oak floors within months. Our ceramic films reject infrared heat at the glass surface without darkening your rooms.
              </p>
            </div>

            {/* Problem 2 */}
            <div className="p-8 bg-[#FAF9F6] border border-[#E5E2DC] space-y-4">
              <div className="w-10 h-10 rounded-full bg-[#EFECE6] flex items-center justify-center text-[#141517]">
                <Lock className="w-5 h-5 text-[#8C7764]" />
              </div>
              <h3 className="font-serif text-xl text-[#141517]">
                Vulnerable Storefronts & Ground-Floor Glass
              </h3>
              <p className="text-xs text-[#5A5E66] leading-relaxed">
                Tempered glass crumbles under a single strike from a pry bar. Our 8–14 mil heavy-gauge safety films anchored by wet-glaze silicone keep glass shards bound together, delaying forced entry by critical minutes.
              </p>
            </div>

            {/* Problem 3 */}
            <div className="p-8 bg-[#FAF9F6] border border-[#E5E2DC] space-y-4">
              <div className="w-10 h-10 rounded-full bg-[#EFECE6] flex items-center justify-center text-[#141517]">
                <Layers className="w-5 h-5 text-[#8C7764]" />
              </div>
              <h3 className="font-serif text-xl text-[#141517]">
                Loss of Privacy in Dense Environments
              </h3>
              <p className="text-xs text-[#5A5E66] leading-relaxed">
                From executive boardrooms to street-facing bathrooms, frosted and switchable smart glass provide instant visual privacy while letting 70%+ of natural diffused illumination wash through the room.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Optical Comparison Section */}
      <section className="py-20 px-4 sm:px-8 lg:px-12 border-b border-[#EBE7DF]">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-8">
            <span className="text-[11px] uppercase tracking-[0.25em] text-[#8C7764] font-medium block mb-2">
              Optical Engineering
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#141517] font-normal">
              Spectrally Selective. High Heat Rejection. Natural Clarity.
            </h2>
            <p className="text-sm text-[#5A5E66] mt-2">
              Traditional dyed films darken windows like sunglasses. CoolVu nano-ceramic technology targets invisible infrared radiation specifically, preserving crystal-clear outward visibility and architectural character.
            </p>
          </div>

          <InteractiveBeforeAfter />
        </div>
      </section>

      {/* 12 Architectural Product Categories Grid */}
      <section id="solutions-grid" className="py-24 px-4 sm:px-8 lg:px-12 bg-[#FAF9F6] border-b border-[#EBE7DF]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 pb-6 border-b border-[#EBE7DF]">
            <div>
              <span className="text-[11px] uppercase tracking-[0.25em] text-[#8C7764] font-medium block mb-2">
                Applied Solutions
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#141517] font-normal">
                12 Specialized Film & Surface Technologies
              </h2>
              <p className="text-sm text-[#5A5E66] max-w-xl mt-1.5">
                Every architectural project has distinct glass tolerances, solar orientations, and thermal expansion dynamics. We calibrate the ideal film chemistry to your exact glazing specifications.
              </p>
            </div>

            <button
              id="btn-all-solutions-estimate"
              type="button"
              onClick={onOpenEstimate}
              className="self-start md:self-auto py-3 px-6 bg-[#141517] text-white text-xs uppercase tracking-[0.16em] font-medium hover:bg-[#2B2E33] transition-colors"
            >
              Get Product Recommendations
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PRODUCTS.map((prod) => (
              <div
                key={prod.slug}
                id={`product-card-${prod.slug}`}
                className="group bg-[#FAF9F6] border border-[#E5E2DC] hover:border-[#141517] transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#EFECE6] border-b border-[#E5E2DC] relative">
                    <img
                      src={prod.heroImage}
                      alt={prod.heroImageAlt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 bg-[#141517]/80 backdrop-blur-sm px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider text-white">
                      {prod.searchTitle}
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="font-serif text-xl text-[#141517] group-hover:text-[#8C7764] transition-colors">
                      {prod.name}
                    </h3>
                    <p className="text-xs text-[#5A5E66] mt-2 leading-relaxed">
                      {prod.shortDescription}
                    </p>

                    {/* Quick Specs Highlight */}
                    <div className="mt-4 pt-4 border-t border-[#EFECE6] space-y-1 text-[11px] font-mono text-[#7A7E85]">
                      {prod.performanceSpecs.slice(0, 2).map((spec, i) => (
                        <div key={i} className="flex justify-between">
                          <span>{spec.metric}:</span>
                          <span className="text-[#141517] font-medium">{spec.range}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-6 pt-0">
                  <button
                    type="button"
                    onClick={() => onNavigate({ type: 'product', slug: prod.slug })}
                    className="w-full py-2.5 px-4 border border-[#DDD9D0] group-hover:border-[#141517] group-hover:bg-[#141517] group-hover:text-white text-xs uppercase tracking-wider text-[#4A4E57] font-medium flex items-center justify-center gap-2 transition-all"
                  >
                    <span>View Technical Specifications</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#8C7764] group-hover:text-white" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Switchable Smart Glass Interactive Demo */}
      <section className="py-20 px-4 sm:px-8 lg:px-12 bg-[#F4F2ED] border-b border-[#EBE7DF]">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-8">
            <span className="text-[11px] uppercase tracking-[0.25em] text-[#8C7764] font-medium block mb-2">
              Next-Generation Glazing
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#141517] font-normal">
              Switchable Smart Glass (PDLC). Privacy on Command.
            </h2>
            <p className="text-sm text-[#5A5E66] mt-2">
              Retrofit onto existing interior glass walls and exterior glazing without replacing frames. Liquid crystal polymer aligns when energized, turning glass from clear to 100% private in 20 milliseconds.
            </p>
          </div>

          <InteractiveSmartGlass />
        </div>
      </section>

      {/* Residential vs Commercial Dual Pathway */}
      <section className="py-24 px-4 sm:px-8 lg:px-12 border-b border-[#EBE7DF]">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mb-16">
            <span className="text-[11px] uppercase tracking-[0.25em] text-[#8C7764] font-medium block mb-2">
              Tailored Deployments
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#141517] font-normal">
              Residential Estates & Commercial Envelopes
            </h2>
            <p className="text-sm text-[#5A5E66] mt-2">
              Distinct property types demand distinct engineering standards, crew sizing, and installation timelines.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Residential Card */}
            <div className="border border-[#E5E2DC] bg-[#FAF9F6] p-8 sm:p-10 flex flex-col justify-between">
              <div>
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#EFECE6] border border-[#E5E2DC] mb-6">
                  <img
                    src={ARCHITECTURAL_IMAGES.heroMain.url}
                    alt="Luxury residential estate with large glass windows treated with solar tint"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="text-[11px] uppercase font-mono tracking-widest text-[#8C7764] font-medium">
                  Private Residences & Historic Properties
                </span>
                <h3 className="font-serif text-2xl text-[#141517] mt-1 mb-3">
                  Residential Glass Solutions
                </h3>
                <p className="text-xs text-[#5A5E66] leading-relaxed mb-6">
                  Preserve panoramic garden and water views while protecting bespoke hardwood floors, fine art collections, and upholstery from catastrophic UV damage. We work cleanly in white-glove living spaces with zero disruption.
                </p>
                <ul className="space-y-2.5 text-xs text-[#4A4E57] border-t border-[#EFECE6] pt-4 mb-6">
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#8C7764]" />
                    <span>Spectrally selective ceramic heat control without dark tint</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#8C7764]" />
                    <span>Museum-grade UV protection for curated art and fine rugs</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#8C7764]" />
                    <span>Shatter-resistant safety film on accessible ground-level glass</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#8C7764]" />
                    <span>Lifetime residential manufacturer warranty</span>
                  </li>
                </ul>
              </div>
              <button
                id="btn-nav-residential-path"
                type="button"
                onClick={() => onNavigate({ type: 'residential' })}
                className="py-3 px-6 bg-[#141517] text-white text-xs uppercase tracking-wider font-medium hover:bg-[#2B2E33] transition-colors flex items-center justify-between"
              >
                <span>Explore Residential Capabilities</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#8C7764]" />
              </button>
            </div>

            {/* Commercial Card */}
            <div className="border border-[#E5E2DC] bg-[#FAF9F6] p-8 sm:p-10 flex flex-col justify-between">
              <div>
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#EFECE6] border border-[#E5E2DC] mb-6">
                  <img
                    src={ARCHITECTURAL_IMAGES.heroCommercial.url}
                    alt="Modern commercial corporate headquarters with architectural solar glazing"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="text-[11px] uppercase font-mono tracking-widest text-[#8C7764] font-medium">
                  Corporate, Healthcare, Education & Retail
                </span>
                <h3 className="font-serif text-2xl text-[#141517] mt-1 mb-3">
                  Commercial Glass & Surface Solutions
                </h3>
                <p className="text-xs text-[#5A5E66] leading-relaxed mb-6">
                  Reduce cooling loads across multi-story curtain walls, meet LEED energy mandates, protect storefronts with sacrificial anti-graffiti film, and fortify perimeter glass against forced entry.
                </p>
                <ul className="space-y-2.5 text-xs text-[#4A4E57] border-t border-[#EFECE6] pt-4 mb-6">
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#8C7764]" />
                    <span>Curtain wall HVAC load mitigation & energy model compliance</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#8C7764]" />
                    <span>Wet-glaze security anchorage systems (Dow 995 structural silicone)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#8C7764]" />
                    <span>Architectural surface finishes for fast lobby casework revitalization</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#8C7764]" />
                    <span>Off-hours, night, and weekend union/non-union installation crews</span>
                  </li>
                </ul>
              </div>
              <button
                id="btn-nav-commercial-path"
                type="button"
                onClick={() => onNavigate({ type: 'commercial' })}
                className="py-3 px-6 bg-[#141517] text-white text-xs uppercase tracking-wider font-medium hover:bg-[#2B2E33] transition-colors flex items-center justify-between"
              >
                <span>Explore Commercial Capabilities</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#8C7764]" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Installation Craft & Technical Rigor */}
      <section className="py-24 px-4 sm:px-8 lg:px-12 bg-[#F4F2ED] border-b border-[#EBE7DF]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <div className="aspect-[4/5] w-full overflow-hidden border border-[#E5E2DC] shadow-md">
                <img
                  src={ARCHITECTURAL_IMAGES.installationHandsSqueegee.url}
                  alt={ARCHITECTURAL_IMAGES.installationHandsSqueegee.alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-[11px] font-mono text-[#7A7E85] mt-2">
                {ARCHITECTURAL_IMAGES.installationHandsSqueegee.caption}
              </p>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <span className="text-[11px] uppercase tracking-[0.25em] text-[#8C7764] font-medium block">
                Workmanship & Standards
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#141517] font-normal leading-tight">
                Architectural film performance depends 100% on the installer’s hands.
              </h2>
              <p className="text-sm text-[#5A5E66] leading-relaxed">
                Even the most advanced ceramic and security films fail if installed over microscopic airborne contaminants, cut with uneven margins, or improperly cured. Our installation protocol treats flat glass as fine cabinetry.
              </p>

              <div className="space-y-4 pt-4">
                <div className="p-4 bg-[#FAF9F6] border border-[#E5E2DC]">
                  <h4 className="font-serif text-base text-[#141517]">
                    1. Three-Stage Glass Decontamination
                  </h4>
                  <p className="text-xs text-[#5A5E66] mt-1">
                    Every pane is razor-scraped with stainless surgical blades, scrubbed with non-abrasive white pads, and edge-purged with high-pressure deionized filtration to prevent dust entrapment.
                  </p>
                </div>

                <div className="p-4 bg-[#FAF9F6] border border-[#E5E2DC]">
                  <h4 className="font-serif text-base text-[#141517]">
                    2. Surgical Edge Tolerance
                  </h4>
                  <p className="text-xs text-[#5A5E66] mt-1">
                    We cut films within 1/16th of an inch from the glazing gasket or frame, ensuring complete thermal absorption without daylight light gaps or edge lift.
                  </p>
                </div>

                <div className="p-4 bg-[#FAF9F6] border border-[#E5E2DC]">
                  <h4 className="font-serif text-base text-[#141517]">
                    3. Dual-Durometer Moisture Evacuation
                  </h4>
                  <p className="text-xs text-[#5A5E66] mt-1">
                    Multi-pass squeegee cycles extract 98%+ of mounting solution on day one, accelerating optical curing and preventing haze.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Area Spotlight: Unified Region */}
      <section className="py-24 px-4 sm:px-8 lg:px-12 border-b border-[#EBE7DF]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16 pb-6 border-b border-[#EBE7DF]">
            <div>
              <span className="text-[11px] uppercase tracking-[0.25em] text-[#8C7764] font-medium block mb-2">
                One Unified Service Region
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#141517] font-normal">
                Serving Central New Jersey, South Jersey & Greater Philadelphia
              </h2>
              <p className="text-sm text-[#5A5E66] max-w-2xl mt-1.5">
                We operate as one seamless architectural regional service, deploying factory-trained estimators and installers to 39 dedicated communities.
              </p>
            </div>

            <button
              id="btn-home-open-directory"
              type="button"
              onClick={onOpenCityDirectory}
              className="py-3 px-6 border border-[#141517] text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#141517] hover:text-white transition-all flex items-center gap-2 self-start lg:self-auto"
            >
              <MapPin className="w-3.5 h-3.5 text-[#8C7764]" />
              <span>Browse All 39 Cities</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Central NJ */}
            <div className="p-6 bg-[#FAF9F6] border border-[#E5E2DC]">
              <span className="text-[10px] uppercase font-mono tracking-widest text-[#8C7764] font-medium block mb-1">
                Subregion 1
              </span>
              <h3 className="font-serif text-xl text-[#141517] mb-2">
                Central New Jersey
              </h3>
              <p className="text-xs text-[#5A5E66] mb-4">
                Historic university estates, horse country farms, corporate research campuses, and pharmaceutical corridors.
              </p>
              <div className="flex flex-wrap gap-1.5 text-[11px]">
                {CITIES.filter((c) => c.subregion === 'Central New Jersey')
                  .slice(0, 9)
                  .map((c) => (
                    <button
                      key={c.slug}
                      type="button"
                      onClick={() => onNavigate({ type: 'city', slug: c.slug })}
                      className="px-2.5 py-1 bg-[#F4F2ED] hover:bg-[#141517] hover:text-white transition-colors text-[#4A4E57]"
                    >
                      {c.name}
                    </button>
                  ))}
                <button
                  type="button"
                  onClick={onOpenCityDirectory}
                  className="px-2.5 py-1 text-[#8C7764] hover:underline"
                >
                  + 9 More &rarr;
                </button>
              </div>
            </div>

            {/* South Jersey */}
            <div className="p-6 bg-[#FAF9F6] border border-[#E5E2DC]">
              <span className="text-[10px] uppercase font-mono tracking-widest text-[#8C7764] font-medium block mb-1">
                Subregion 2
              </span>
              <h3 className="font-serif text-xl text-[#141517] mb-2">
                South Jersey
              </h3>
              <p className="text-xs text-[#5A5E66] mb-4">
                Established tree-lined suburban estates, medical centers, commercial corridors, and executive golf communities.
              </p>
              <div className="flex flex-wrap gap-1.5 text-[11px]">
                {CITIES.filter((c) => c.subregion === 'South Jersey')
                  .slice(0, 9)
                  .map((c) => (
                    <button
                      key={c.slug}
                      type="button"
                      onClick={() => onNavigate({ type: 'city', slug: c.slug })}
                      className="px-2.5 py-1 bg-[#F4F2ED] hover:bg-[#141517] hover:text-white transition-colors text-[#4A4E57]"
                    >
                      {c.name}
                    </button>
                  ))}
                <button
                  type="button"
                  onClick={onOpenCityDirectory}
                  className="px-2.5 py-1 text-[#8C7764] hover:underline"
                >
                  + 7 More &rarr;
                </button>
              </div>
            </div>

            {/* Philadelphia Suburbs & Metro */}
            <div className="p-6 bg-[#FAF9F6] border border-[#E5E2DC]">
              <span className="text-[10px] uppercase font-mono tracking-widest text-[#8C7764] font-medium block mb-1">
                Subregion 3
              </span>
              <h3 className="font-serif text-xl text-[#141517] mb-2">
                Greater Philadelphia & Main Line
              </h3>
              <p className="text-xs text-[#5A5E66] mb-4">
                Grand Gilded Age stone manors, Center City high-rise residences, commercial headquarters, and Schuylkill tech campuses.
              </p>
              <div className="flex flex-wrap gap-1.5 text-[11px]">
                {CITIES.filter((c) => c.subregion === 'Philadelphia Suburbs & Metro').map(
                  (c) => (
                    <button
                      key={c.slug}
                      type="button"
                      onClick={() => onNavigate({ type: 'city', slug: c.slug })}
                      className="px-2.5 py-1 bg-[#F4F2ED] hover:bg-[#141517] hover:text-white transition-colors text-[#4A4E57]"
                    >
                      {c.name}
                    </button>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Accordion Section */}
      <section className="py-24 px-4 sm:px-8 lg:px-12 bg-[#F4F2ED] border-b border-[#EBE7DF]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-[11px] uppercase tracking-[0.25em] text-[#8C7764] font-medium block mb-2">
              Common Inquiries
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#141517] font-normal">
              Frequently Asked Questions
            </h2>
            <p className="text-sm text-[#5A5E66] mt-2">
              Clear answers regarding solar heat rejection, security performance, optical clarity, and warranty terms.
            </p>
          </div>

          <div className="space-y-3">
            {HOME_FAQS.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div
                  key={index}
                  id={`faq-item-${index}`}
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

      {/* Primary Conversion Section: On-Site Estimate Request */}
      <section id="consultation-section" className="py-24 px-4 sm:px-8 lg:px-12 bg-[#FAF9F6]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-[11px] uppercase tracking-[0.25em] text-[#8C7764] font-medium block mb-2">
              Direct Architectural Consultation
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#141517] font-normal">
              Request a Free On-Site Estimate
            </h2>
            <p className="text-sm text-[#5A5E66] max-w-xl mx-auto mt-2">
              We provide comprehensive glass diagnostics, light transmission meter readings, and physical hand samples at your estate or commercial facility.
            </p>
          </div>

          <div className="p-8 sm:p-12 border border-[#E5E2DC] bg-[#FAF9F6] shadow-sm">
            <EstimateForm defaultPropertyType="Residential Estate" />
          </div>
        </div>
      </section>
    </div>
  );
};
