import React from 'react';
import { EstimateForm } from './EstimateForm';
import { X } from 'lucide-react';

interface EstimateModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultPropertyType?: 'Residential Estate' | 'Commercial Office' | 'Retail / Storefront' | 'Healthcare / Clinical' | 'Educational / Institutional' | 'Other';
  defaultCity?: string;
  defaultProduct?: string;
}

export const EstimateModal: React.FC<EstimateModalProps> = ({
  isOpen,
  onClose,
  defaultPropertyType,
  defaultCity,
  defaultProduct,
}) => {
  if (!isOpen) return null;

  return (
    <div
      id="estimate-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#141517]/70 backdrop-blur-md overflow-y-auto"
      onClick={onClose}
    >
      <div
        id="estimate-modal-card"
        className="relative w-full max-w-3xl bg-[#FAF9F6] border border-[#E5E2DC] shadow-2xl p-6 sm:p-10 my-8 text-[#141517]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          id="btn-close-estimate-modal"
          type="button"
          onClick={onClose}
          className="absolute top-6 right-6 p-2 text-[#5A5E66] hover:text-[#141517] transition-colors"
          aria-label="Close estimate dialog"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="mb-8 pr-8">
          <span className="text-[11px] uppercase tracking-[0.25em] text-[#8C7764] font-medium block mb-1">
            Complimentary Architectural Consultation
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#141517]">
            Request a Free On-Site Estimate
          </h2>
          <p className="text-sm text-[#5A5E66] mt-1.5">
            Serving Central New Jersey, South Jersey, and the Philadelphia Suburbs as one cohesive region.
          </p>
        </div>

        {/* Body Form */}
        <EstimateForm
          defaultPropertyType={defaultPropertyType}
          defaultCity={defaultCity}
          defaultProduct={defaultProduct}
        />
      </div>
    </div>
  );
};
