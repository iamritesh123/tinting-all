import React, { useState } from 'react';
import { EstimateFormData } from '../types';
import { PRODUCTS } from '../data/products';
import { CITIES } from '../data/cities';
import { CheckCircle2, ArrowRight } from 'lucide-react';

interface EstimateFormProps {
  defaultPropertyType?: EstimateFormData['propertyType'];
  defaultCity?: string;
  defaultProduct?: string;
  onSuccess?: () => void;
}

export const EstimateForm: React.FC<EstimateFormProps> = ({
  defaultPropertyType = 'Residential Estate',
  defaultCity = '',
  defaultProduct = '',
  onSuccess,
}) => {
  const [formData, setFormData] = useState<EstimateFormData>({
    fullName: '',
    email: '',
    phone: '',
    propertyType: defaultPropertyType,
    cityLocation: defaultCity,
    estimatedGlassArea: 'Medium (100 - 300 sq. ft. / 10-20 windows)',
    filmInterest: defaultProduct ? [defaultProduct] : ['Solar & Heat Control Film'],
    projectTimeline: 'Within 2 to 4 weeks',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInterestToggle = (productName: string) => {
    setFormData((prev) => {
      const exists = prev.filmInterest.includes(productName);
      if (exists) {
        return {
          ...prev,
          filmInterest: prev.filmInterest.filter((p) => p !== productName),
        };
      } else {
        return {
          ...prev,
          filmInterest: [...prev.filmInterest, productName],
        };
      }
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate consultation scheduling
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      if (onSuccess) onSuccess();
    }, 800);
  };

  if (isSubmitted) {
    return (
      <div id="estimate-success-box" className="p-8 sm:p-12 text-center bg-[#FAF9F6] border border-[#E5E2DC]">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#141517] text-white mb-6">
          <CheckCircle2 className="w-7 h-7" />
        </div>
        <h3 className="font-serif text-3xl text-[#141517] mb-3">
          On-Site Consultation Requested
        </h3>
        <p className="text-[#5A5E66] max-w-md mx-auto text-sm leading-relaxed mb-6">
          Thank you, <span className="font-semibold text-[#141517]">{formData.fullName}</span>. An architectural glass specialist from our regional team will contact you within 2 business hours to confirm your glass survey in {formData.cityLocation || 'your area'}.
        </p>
        <div className="bg-[#EFECE6] p-4 text-xs text-[#5A5E66] max-w-md mx-auto border border-[#DDD9D0] text-left space-y-1">
          <div><strong>Consultation Scope:</strong> Comprehensive glass diagnostics, UV & infrared radiometer readings, and physical hand samples.</div>
          <div><strong>Contact Email:</strong> {formData.email}</div>
          <div><strong>Phone:</strong> {formData.phone}</div>
        </div>
        <button
          id="btn-reset-estimate"
          type="button"
          onClick={() => {
            setIsSubmitted(false);
            setFormData({
              fullName: '',
              email: '',
              phone: '',
              propertyType: defaultPropertyType,
              cityLocation: '',
              estimatedGlassArea: 'Medium (100 - 300 sq. ft. / 10-20 windows)',
              filmInterest: ['Solar & Heat Control Film'],
              projectTimeline: 'Within 2 to 4 weeks',
              message: '',
            });
          }}
          className="mt-8 text-xs uppercase tracking-widest text-[#8C7764] hover:text-[#141517] underline underline-offset-4"
        >
          Submit Another Request
        </button>
      </div>
    );
  }

  return (
    <form id="estimate-request-form" onSubmit={handleSubmit} className="space-y-6">
      {/* Property Type Selection */}
      <div>
        <label className="block text-xs uppercase tracking-wider text-[#5A5E66] font-medium mb-2">
          Property Classification *
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {(
            [
              'Residential Estate',
              'Commercial Office',
              'Retail / Storefront',
              'Healthcare / Clinical',
              'Educational / Institutional',
              'Other',
            ] as const
          ).map((type) => (
            <button
              key={type}
              id={`prop-type-${type.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
              type="button"
              onClick={() => setFormData({ ...formData, propertyType: type })}
              className={`p-3 text-left text-xs font-medium border transition-all ${
                formData.propertyType === type
                  ? 'border-[#141517] bg-[#141517] text-white shadow-sm'
                  : 'border-[#E5E2DC] bg-[#FAF9F6] text-[#4A4E57] hover:border-[#141517]'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Name, Email, Phone */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label htmlFor="input-full-name" className="block text-xs uppercase tracking-wider text-[#5A5E66] font-medium mb-1.5">
            Full Name *
          </label>
          <input
            id="input-full-name"
            type="text"
            required
            value={formData.fullName}
            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
            placeholder="Eleanor Vance"
            className="w-full bg-[#FAF9F6] border border-[#DDD9D0] px-3.5 py-2.5 text-sm text-[#141517] focus:outline-none focus:border-[#141517] transition-colors"
          />
        </div>

        <div>
          <label htmlFor="input-email" className="block text-xs uppercase tracking-wider text-[#5A5E66] font-medium mb-1.5">
            Email Address *
          </label>
          <input
            id="input-email"
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="vance@residence.com"
            className="w-full bg-[#FAF9F6] border border-[#DDD9D0] px-3.5 py-2.5 text-sm text-[#141517] focus:outline-none focus:border-[#141517] transition-colors"
          />
        </div>

        <div>
          <label htmlFor="input-phone" className="block text-xs uppercase tracking-wider text-[#5A5E66] font-medium mb-1.5">
            Telephone *
          </label>
          <input
            id="input-phone"
            type="tel"
            required
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            placeholder="(609) 555-0182"
            className="w-full bg-[#FAF9F6] border border-[#DDD9D0] px-3.5 py-2.5 text-sm text-[#141517] focus:outline-none focus:border-[#141517] transition-colors"
          />
        </div>
      </div>

      {/* City Location & Estimated Glass Area */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="select-city-location" className="block text-xs uppercase tracking-wider text-[#5A5E66] font-medium mb-1.5">
            City / Municipality *
          </label>
          <select
            id="select-city-location"
            required
            value={formData.cityLocation}
            onChange={(e) => setFormData({ ...formData, cityLocation: e.target.value })}
            className="w-full bg-[#FAF9F6] border border-[#DDD9D0] px-3.5 py-2.5 text-sm text-[#141517] focus:outline-none focus:border-[#141517] transition-colors"
          >
            <option value="">Select your city or municipality...</option>
            <optgroup label="Central New Jersey">
              {CITIES.filter((c) => c.subregion === 'Central New Jersey').map((c) => (
                <option key={c.slug} value={`${c.name}, NJ`}>
                  {c.name}, NJ
                </option>
              ))}
            </optgroup>
            <optgroup label="South Jersey">
              {CITIES.filter((c) => c.subregion === 'South Jersey').map((c) => (
                <option key={c.slug} value={`${c.name}, NJ`}>
                  {c.name}, NJ
                </option>
              ))}
            </optgroup>
            <optgroup label="Pennsylvania Suburbs & Metro">
              {CITIES.filter((c) => c.subregion === 'Philadelphia Suburbs & Metro').map((c) => (
                <option key={c.slug} value={`${c.name}, PA`}>
                  {c.name}, PA
                </option>
              ))}
            </optgroup>
            <option value="Other Regional Community">Other Regional Community</option>
          </select>
        </div>

        <div>
          <label htmlFor="select-estimated-glass" className="block text-xs uppercase tracking-wider text-[#5A5E66] font-medium mb-1.5">
            Estimated Glass Scope
          </label>
          <select
            id="select-estimated-glass"
            value={formData.estimatedGlassArea}
            onChange={(e) => setFormData({ ...formData, estimatedGlassArea: e.target.value })}
            className="w-full bg-[#FAF9F6] border border-[#DDD9D0] px-3.5 py-2.5 text-sm text-[#141517] focus:outline-none focus:border-[#141517] transition-colors"
          >
            <option value="Select Rooms / 5-10 windows (< 100 sq. ft.)">Select Rooms / 5-10 windows (&lt; 100 sq. ft.)</option>
            <option value="Medium (100 - 300 sq. ft. / 10-20 windows)">Medium (100 - 300 sq. ft. / 10-20 windows)</option>
            <option value="Large Estate (300 - 800 sq. ft. / Full Floor or Wing)">Large Estate (300 - 800 sq. ft. / Full Floor or Wing)</option>
            <option value="Entire Residence / Building Envelope (800+ sq. ft.)">Entire Residence / Building Envelope (800+ sq. ft.)</option>
            <option value="Commercial Multi-Story Glazing / Curtain Wall">Commercial Multi-Story Glazing / Curtain Wall</option>
          </select>
        </div>
      </div>

      {/* Film Categories of Interest */}
      <div>
        <label className="block text-xs uppercase tracking-wider text-[#5A5E66] font-medium mb-2">
          Architectural Film Solutions of Interest (Select All That Apply)
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {PRODUCTS.map((p) => {
            const isSelected = formData.filmInterest.includes(p.name);
            return (
              <button
                key={p.slug}
                type="button"
                id={`interest-${p.slug}`}
                onClick={() => handleInterestToggle(p.name)}
                className={`p-2.5 text-left text-xs border transition-all ${
                  isSelected
                    ? 'border-[#141517] bg-[#141517] text-white font-medium'
                    : 'border-[#E5E2DC] bg-[#FAF9F6] text-[#5A5E66] hover:border-[#141517]'
                }`}
              >
                {p.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Project Notes / Message */}
      <div>
        <label htmlFor="textarea-notes" className="block text-xs uppercase tracking-wider text-[#5A5E66] font-medium mb-1.5">
          Project Notes or Architectural Requirements (Optional)
        </label>
        <textarea
          id="textarea-notes"
          rows={3}
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          placeholder="e.g., South-facing solarium with heat buildup, historic divided-light colonial windows, or corporate conference room privacy..."
          className="w-full bg-[#FAF9F6] border border-[#DDD9D0] px-3.5 py-2.5 text-sm text-[#141517] focus:outline-none focus:border-[#141517] transition-colors resize-none"
        />
      </div>

      {/* Submit Button */}
      <button
        id="btn-submit-estimate-form"
        type="submit"
        disabled={isSubmitting}
        className="w-full py-4 px-6 bg-[#141517] hover:bg-[#2B2E33] text-white text-xs uppercase tracking-[0.2em] font-medium flex items-center justify-center gap-3 transition-colors cursor-pointer"
      >
        {isSubmitting ? (
          <span>Scheduling Consultation...</span>
        ) : (
          <>
            <span>Request Free On-Site Estimate</span>
            <ArrowRight className="w-4 h-4 text-[#8C7764]" />
          </>
        )}
      </button>

      <p className="text-[11px] text-[#7A7E85] text-center">
        * Complimentary on-site surveys include glass thickness diagnostics, UV/IR light meter readings, and physical material strike-offs across our entire unified Central NJ, South NJ, and Philadelphia service region.
      </p>
    </form>
  );
};
