import React, { useState } from 'react';
import { PageRoute } from '../types';
import { PRODUCTS } from '../data/products';
import { ARCHITECTURAL_IMAGES } from '../data/images';
import { SEOHead } from '../components/SEOHead';
import { InteractiveBeforeAfter } from '../components/InteractiveBeforeAfter';
import { EstimateForm } from '../components/EstimateForm';
import {
  Sun,
  ShieldCheck,
  CheckCircle2,
  ChevronDown,
  ArrowRight,
  Eye,
  Lock,
  Sparkles,
} from 'lucide-react';

interface ResidentialPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenEstimate: () => void;
}

const RESIDENTIAL_FAQS = [
  {
    question: 'Will window tinting change the exterior appearance of our home or look shiny/reflective?',
    answer:
      'No. We exclusively install architectural spectrally selective ceramic films. They have a completely non-reflective, natural appearance that maintains the authentic look of historical divided-light windows and modern black-mullion steel glazing alike. Your HOA and historical preservation boards will approve, as the exterior glass reflectivity is virtually identical to untreated clear glass (under 12%).',
  },
  {
    question: 'How does CoolVu protect hardwood floors, Persian rugs, and fine artwork from sun damage?',
    answer:
      'Fading is caused by three primary vectors: Ultraviolet radiation (40%), solar heat / infrared (25%), and intense visible light (25%). Standard clear glass only stops around 25% of UV. CoolVu museum-grade films block 99.9% of UV rays across both UVA and UVB spectrums, reject up to 84% of solar heat, and soften harsh glare, extending the life of your interior furnishings by years.',
  },
  {
    question: 'Can film be safely applied to double-pane, triple-pane, and Low-E glass units?',
    answer:
      'Yes. However, it requires precise thermal stress analysis. Inexperienced contractors applying automotive film or high-absorption dark films can cause insulated glass units (IGUs) to experience thermal shock and crack. Our team performs thermal calculations on your specific glass thickness, Low-E coating placement, and frame type before recommending manufacturer-approved films that are backed by comprehensive glass breakage warranties.',
  },
  {
    question: 'What is your white-glove protocol for clean living spaces?',
    answer:
      'Our installers arrive in branded uniforms, wear surgical boot covers, lay down heavy neoprene drop-runners across all flooring, and mask surrounding millwork. We utilize deionized, non-staining mounting solutions and leave windows spotless. There is zero chemical odor and zero disruption to your household routine.',
  },
];

export const ResidentialPage: React.FC<ResidentialPageProps> = ({
  onNavigate,
  onOpenEstimate,
}) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const residentialProducts = PRODUCTS.filter((p) =>
    [
      'solar-heat-control-film',
      'security-safety-film',
      'decorative-privacy-film',
      'anti-fade-museum-film',
      'bird-friendly-film',
      'switchable-smart-glass',
    ].includes(p.slug)
  );

  return (
    <div className="bg-[#FAF9F6] text-[#141517]">
      <SEOHead
        title="Residential Window Tinting & Glass Fortification | CoolVu"
        description="Spectrally selective solar control, museum-grade UV protection, and forced-entry security film for luxury residences and historic estates across Central NJ, South NJ, and Greater Philadelphia."
        schemaType="Service"
        serviceName="Residential Architectural Window Film"
        faqs={RESIDENTIAL_FAQS}
      />

      {/* Hero Section */}
      <section className="py-16 sm:py-24 px-4 sm:px-8 lg:px-12 border-b border-[#EBE7DF]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Copy */}
            <div className="lg:col-span-7 space-y-6">
              <span className="inline-block py-1 px-3 bg-[#EFECE6] border border-[#DDD9D0] text-[11px] uppercase tracking-[0.2em] text-[#5A5E66] font-mono">
                Private Residences & Estates
              </span>

              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#141517] font-normal leading-[1.15]">
                Preserve your view. Protect your interiors. Regain thermal comfort.
              </h1>

              <p className="text-base text-[#5A5E66] leading-relaxed">
                Large expanses of glass connect your home to the landscape, but they also turn rooms into greenhouse hot-boxes, wash out television and computer screens with blinding glare, and irreversibly fade valuable European oak floors, fine rugs, and artwork.
              </p>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <button
                  id="residential-btn-request-estimate"
                  type="button"
                  onClick={onOpenEstimate}
                  className="py-4 px-8 bg-[#141517] hover:bg-[#2B2E33] text-white text-xs uppercase tracking-[0.2em] font-medium transition-colors shadow-sm flex items-center justify-center gap-3 cursor-pointer"
                >
                  <span>Request In-Home Consultation</span>
                  <ArrowRight className="w-4 h-4 text-[#8C7764]" />
                </button>

                <button
                  id="residential-btn-jump-solutions"
                  type="button"
                  onClick={() => {
                    const el = document.getElementById('residential-solutions');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="py-4 px-6 border border-[#DDD9D0] hover:border-[#141517] text-xs uppercase tracking-[0.2em] text-[#4A4E57] hover:text-[#141517] transition-colors text-center"
                >
                  Residential Technologies
                </button>
              </div>

              {/* Key Architectural Guarantees */}
              <div className="pt-6 border-t border-[#EBE7DF] grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-[#5A5E66]">
                <div className="p-3 bg-[#F4F2ED] border border-[#E5E2DC]">
                  <div className="font-serif text-base text-[#141517] font-medium">99.9% UV Block</div>
                  <div className="text-[11px] text-[#7A7E85] mt-0.5">Museum-grade protection</div>
                </div>
                <div className="p-3 bg-[#F4F2ED] border border-[#E5E2DC]">
                  <div className="font-serif text-base text-[#141517] font-medium">Zero Dark Tint</div>
                  <div className="text-[11px] text-[#7A7E85] mt-0.5">Crystal clear natural light</div>
                </div>
                <div className="p-3 bg-[#F4F2ED] border border-[#E5E2DC]">
                  <div className="font-serif text-base text-[#141517] font-medium">Lifetime Warranty</div>
                  <div className="text-[11px] text-[#7A7E85] mt-0.5">Transferable coverage</div>
                </div>
              </div>
            </div>

            {/* Right Photographic Feature */}
            <div className="lg:col-span-5">
              <div className="aspect-[4/3] sm:aspect-[4/5] w-full overflow-hidden border border-[#E5E2DC] shadow-md bg-[#EFECE6]">
                <img
                  src={ARCHITECTURAL_IMAGES.heroMain.url}
                  alt={ARCHITECTURAL_IMAGES.heroMain.alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="mt-3 p-3 bg-[#F4F2ED] border border-[#E5E2DC] text-xs text-[#5A5E66] font-mono">
                <span className="font-semibold text-[#141517] block mb-0.5">Estate Application:</span>
                Floor-to-ceiling estate glazing retrofitted with CoolVu spectrally selective ceramic film.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Visual Comparison */}
      <section className="py-20 px-4 sm:px-8 lg:px-12 border-b border-[#EBE7DF] bg-[#F4F2ED]">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mb-8">
            <span className="text-[11px] uppercase tracking-[0.25em] text-[#8C7764] font-medium block mb-2">
              Visual Clarity
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#141517] font-normal">
              Keep the View. Eliminate the Heat.
            </h2>
            <p className="text-sm text-[#5A5E66] mt-2">
              Unlike dark aftermarket tints, CoolVu ceramic films maintain genuine architectural transparency from both inside and outside your residence.
            </p>
          </div>

          <InteractiveBeforeAfter />
        </div>
      </section>

      {/* Residential Solutions Grid */}
      <section id="residential-solutions" className="py-24 px-4 sm:px-8 lg:px-12 border-b border-[#EBE7DF]">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mb-16">
            <span className="text-[11px] uppercase tracking-[0.25em] text-[#8C7764] font-medium block mb-2">
              Curated Technologies
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#141517] font-normal">
              Residential Film Categories
            </h2>
            <p className="text-sm text-[#5A5E66] mt-2">
              Tailored solutions engineered for luxury single-family homes, historic properties, and contemporary architectural estates.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {residentialProducts.map((prod) => (
              <div
                key={prod.slug}
                className="bg-[#FAF9F6] border border-[#E5E2DC] hover:border-[#141517] transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#EFECE6] border-b border-[#E5E2DC]">
                    <img
                      src={prod.heroImage}
                      alt={prod.heroImageAlt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[#8C7764] block mb-1">
                      {prod.searchTitle}
                    </span>
                    <h3 className="font-serif text-xl text-[#141517] mb-2">
                      {prod.name}
                    </h3>
                    <p className="text-xs text-[#5A5E66] leading-relaxed mb-4">
                      {prod.shortDescription}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0">
                  <button
                    type="button"
                    onClick={() => onNavigate({ type: 'product', slug: prod.slug })}
                    className="w-full py-2.5 px-4 border border-[#DDD9D0] hover:border-[#141517] hover:bg-[#141517] hover:text-white text-xs uppercase tracking-wider text-[#4A4E57] font-medium flex items-center justify-center gap-2 transition-all"
                  >
                    <span>View Specifications</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#8C7764]" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Residential FAQs */}
      <section className="py-20 px-4 sm:px-8 lg:px-12 bg-[#F4F2ED] border-b border-[#EBE7DF]">
        <div className="max-w-4xl mx-auto">
          <div className="mb-12">
            <span className="text-[11px] uppercase tracking-[0.25em] text-[#8C7764] font-medium block mb-2">
              Estate Homeowner Inquiries
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#141517] font-normal">
              Residential Window Tinting FAQs
            </h2>
          </div>

          <div className="space-y-3">
            {RESIDENTIAL_FAQS.map((faq, index) => {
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

      {/* In-Home Consultation Request */}
      <section className="py-24 px-4 sm:px-8 lg:px-12 bg-[#FAF9F6]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-[11px] uppercase tracking-[0.25em] text-[#8C7764] font-medium block mb-2">
              Complimentary In-Home Survey
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#141517] font-normal">
              Request an On-Site Residential Estimate
            </h2>
            <p className="text-sm text-[#5A5E66] max-w-xl mx-auto mt-2">
              Our architectural field consultants measure solar angles, test existing glass specifications, and demonstrate physical material samples directly in your home.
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
