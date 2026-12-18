import React, { useState } from 'react';
import { ProductData, PageRoute } from '../types';
import { PRODUCTS } from '../data/products';
import { SEOHead } from '../components/SEOHead';
import { InteractiveBeforeAfter } from '../components/InteractiveBeforeAfter';
import { InteractiveSmartGlass } from '../components/InteractiveSmartGlass';
import { EstimateForm } from '../components/EstimateForm';
import {
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  ChevronDown,
  ArrowLeft,
} from 'lucide-react';

interface ProductPageProps {
  product: ProductData;
  onNavigate: (route: PageRoute) => void;
  onOpenEstimate: () => void;
}

export const ProductPage: React.FC<ProductPageProps> = ({
  product,
  onNavigate,
  onOpenEstimate,
}) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Other related products
  const relatedProducts = PRODUCTS.filter((p) => p.slug !== product.slug).slice(0, 3);

  return (
    <div className="bg-[#FAF9F6] text-[#141517]">
      <SEOHead
        title={`${product.name} | CoolVu Architectural Window Film`}
        description={product.shortDescription}
        schemaType="Service"
        serviceName={product.name}
        faqs={product.faqs}
      />

      {/* Top Breadcrumb & Category Bar */}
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
            <span className="text-[#8C7764]">{product.searchTitle}</span>
            <span>/</span>
            <span className="text-[#141517] font-medium">{product.name}</span>
          </div>

          <button
            type="button"
            onClick={() => onNavigate({ type: 'home' })}
            className="flex items-center gap-1 hover:text-[#141517] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Solutions</span>
          </button>
        </div>
      </div>

      {/* Product Hero Section */}
      <section className="py-16 sm:py-24 px-4 sm:px-8 lg:px-12 border-b border-[#EBE7DF]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Copy */}
            <div className="lg:col-span-7 space-y-6">
              <span className="inline-block py-1 px-3 bg-[#EFECE6] border border-[#DDD9D0] text-[11px] uppercase tracking-[0.2em] text-[#5A5E66] font-mono">
                {product.searchTitle}
              </span>

              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#141517] font-normal leading-[1.15]">
                {product.heroHeadline}
              </h1>

              <p className="text-base text-[#5A5E66] leading-relaxed">
                {product.leadParagraph}
              </p>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <button
                  id="product-btn-request-estimate"
                  type="button"
                  onClick={onOpenEstimate}
                  className="py-4 px-8 bg-[#141517] hover:bg-[#2B2E33] text-white text-xs uppercase tracking-[0.2em] font-medium transition-colors shadow-sm flex items-center justify-center gap-3 cursor-pointer"
                >
                  <span>Request On-Site Estimate</span>
                  <ArrowRight className="w-4 h-4 text-[#8C7764]" />
                </button>

                <button
                  id="product-btn-jump-specs"
                  type="button"
                  onClick={() => {
                    const el = document.getElementById('technical-specifications');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="py-4 px-6 border border-[#DDD9D0] hover:border-[#141517] text-xs uppercase tracking-[0.2em] text-[#4A4E57] hover:text-[#141517] transition-colors text-center"
                >
                  Technical Data
                </button>
              </div>

              {/* Key Problem Statement Bullet Points */}
              <div className="pt-6 border-t border-[#EBE7DF]">
                <h3 className="text-xs uppercase tracking-wider text-[#8C7764] font-medium mb-3">
                  {product.problemStatement.title}
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-[#4A4E57]">
                  {product.problemStatement.bulletPoints.map((bullet, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#8C7764] shrink-0 mt-0.5" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Architectural Image & Caption */}
            <div className="lg:col-span-5">
              <div className="aspect-[4/3] sm:aspect-[4/5] w-full overflow-hidden border border-[#E5E2DC] shadow-md bg-[#EFECE6]">
                <img
                  src={product.heroImage}
                  alt={product.heroImageAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="mt-3 p-3 bg-[#F4F2ED] border border-[#E5E2DC] text-xs text-[#5A5E66] font-mono">
                <span className="font-semibold text-[#141517] block mb-0.5">Glazing Application:</span>
                {product.heroImageAlt}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Tool Embed (Conditional on Product Type) */}
      {product.slug === 'smart-glass' && (
        <section className="py-16 px-4 sm:px-8 lg:px-12 bg-[#F4F2ED] border-b border-[#EBE7DF]">
          <div className="max-w-7xl mx-auto">
            <InteractiveSmartGlass />
          </div>
        </section>
      )}

      {product.slug === 'solar-heat-control' && (
        <section className="py-16 px-4 sm:px-8 lg:px-12 bg-[#F4F2ED] border-b border-[#EBE7DF]">
          <div className="max-w-7xl mx-auto">
            <InteractiveBeforeAfter />
          </div>
        </section>
      )}

      {/* Technical Specifications Section */}
      <section id="technical-specifications" className="py-20 px-4 sm:px-8 lg:px-12 border-b border-[#EBE7DF]">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mb-12">
            <span className="text-[11px] uppercase tracking-[0.25em] text-[#8C7764] font-medium block mb-2">
              Engineering Tolerances
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#141517] font-normal">
              Technical Data & Certified Ratings
            </h2>
            <p className="text-sm text-[#5A5E66] mt-2">
              Laboratory-certified performance metrics measured according to NFRC and ASTM international testing standards.
            </p>
          </div>

          {/* Specifications Table */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {product.performanceSpecs.map((spec, i) => (
              <div
                key={i}
                className="p-6 bg-[#FAF9F6] border border-[#E5E2DC] flex flex-col justify-between"
              >
                <div className="text-[11px] uppercase font-mono tracking-wider text-[#8C7764] mb-1">
                  {spec.metric}
                </div>
                <div className="font-serif text-2xl text-[#141517] font-normal mb-1">
                  {spec.range}
                </div>
                <div className="text-[11px] text-[#7A7E85]">
                  {spec.detail}
                </div>
              </div>
            ))}
          </div>

          {/* Applications Environments */}
          <div className="mt-12 p-8 bg-[#F4F2ED] border border-[#E5E2DC]">
            <h3 className="font-serif text-xl text-[#141517] mb-3">
              {product.audienceProfile.title}
            </h3>
            <p className="text-xs text-[#5A5E66] mb-4">
              {product.audienceProfile.description}
            </p>
            <div className="flex flex-wrap gap-2">
              {product.audienceProfile.typicalProperties.map((prop, i) => (
                <span
                  key={i}
                  className="px-3 py-1.5 bg-[#FAF9F6] border border-[#DDD9D0] text-xs text-[#4A4E57]"
                >
                  {prop}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQs for this Product */}
      <section className="py-20 px-4 sm:px-8 lg:px-12 bg-[#F4F2ED] border-b border-[#EBE7DF]">
        <div className="max-w-4xl mx-auto">
          <div className="mb-12">
            <span className="text-[11px] uppercase tracking-[0.25em] text-[#8C7764] font-medium block mb-2">
              Technical Inquiries
            </span>
            <h2 className="font-serif text-3xl text-[#141517] font-normal">
              {product.name} Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {product.faqs.map((faq, index) => {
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

      {/* Related Products */}
      <section className="py-20 px-4 sm:px-8 lg:px-12 border-b border-[#EBE7DF]">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-10 pb-4 border-b border-[#EBE7DF]">
            <div>
              <span className="text-[11px] uppercase tracking-[0.25em] text-[#8C7764] font-medium block mb-1">
                Complementary Solutions
              </span>
              <h3 className="font-serif text-2xl text-[#141517]">
                Related Architectural Technologies
              </h3>
            </div>
            <button
              type="button"
              onClick={() => onNavigate({ type: 'home' })}
              className="text-xs uppercase tracking-wider text-[#8C7764] hover:text-[#141517]"
            >
              All 12 Solutions &rarr;
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedProducts.map((rel) => (
              <button
                key={rel.slug}
                type="button"
                onClick={() => onNavigate({ type: 'product', slug: rel.slug })}
                className="group p-6 bg-[#FAF9F6] hover:bg-[#F4F2ED] border border-[#E5E2DC] hover:border-[#141517] text-left transition-all flex flex-col justify-between"
              >
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#8C7764] block mb-1">
                    {rel.searchTitle}
                  </span>
                  <h4 className="font-serif text-lg text-[#141517] group-hover:text-[#8C7764] transition-colors">
                    {rel.name}
                  </h4>
                  <p className="text-xs text-[#5A5E66] line-clamp-2 mt-2">
                    {rel.shortDescription}
                  </p>
                </div>
                <div className="mt-6 pt-3 border-t border-[#EFECE6] flex items-center justify-between text-xs text-[#8C7764]">
                  <span>View Specifications</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Embedded Estimate Request for this Product */}
      <section className="py-24 px-4 sm:px-8 lg:px-12 bg-[#FAF9F6]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-[11px] uppercase tracking-[0.25em] text-[#8C7764] font-medium block mb-2">
              On-Site Precision Glass Survey
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#141517] font-normal">
              Request a Free Estimate for {product.name}
            </h2>
            <p className="text-sm text-[#5A5E66] max-w-xl mx-auto mt-2">
              Our regional specialists will survey your glazing, measure solar transmission angles, and provide exact cut specifications.
            </p>
          </div>

          <div className="p-8 sm:p-12 border border-[#E5E2DC] bg-[#FAF9F6] shadow-sm">
            <EstimateForm defaultProduct={product.name} />
          </div>
        </div>
      </section>
    </div>
  );
};
