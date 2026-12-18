import React from 'react';
import { PageRoute } from '../types';
import { SEOHead } from '../components/SEOHead';
import { EstimateForm } from '../components/EstimateForm';
import { Phone, Mail, Clock, MapPin, ShieldCheck, CheckCircle2 } from 'lucide-react';

interface ContactPageProps {
  onNavigate: (route: PageRoute) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate }) => {
  return (
    <div className="bg-[#FAF9F6] text-[#141517]">
      <SEOHead
        title="Contact Architectural Consultation | CoolVu Architectural Glass"
        description="Schedule a complimentary on-site architectural glass consultation across Central New Jersey, South Jersey, and Greater Philadelphia. Light meter diagnostics, glass thickness analysis, and physical samples."
        schemaType="LocalBusiness"
      />

      {/* Hero Section */}
      <section className="py-20 sm:py-28 px-4 sm:px-8 lg:px-12 border-b border-[#EBE7DF]">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <span className="inline-block py-1 px-3 bg-[#EFECE6] border border-[#DDD9D0] text-[11px] uppercase tracking-[0.25em] text-[#8C7764] font-mono">
            Direct Consultation
          </span>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#141517] font-normal leading-[1.12]">
            Request a Free On-Site Estimate
          </h1>

          <p className="text-base sm:text-lg text-[#5A5E66] font-light leading-relaxed max-w-2xl mx-auto">
            Schedule an on-site glass audit and sample consultation at your estate or commercial facility. We respond to all inquiries within two business hours.
          </p>
        </div>
      </section>

      {/* 2-Column Content: Details & Form */}
      <section className="py-20 px-4 sm:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Column: Direct Info & Consultation Protocol */}
            <div className="lg:col-span-5 space-y-8">
              <div className="p-8 bg-[#F4F2ED] border border-[#E5E2DC] space-y-6">
                <h3 className="font-serif text-2xl text-[#141517] border-b border-[#DDD9D0] pb-4">
                  Direct Inquiries
                </h3>

                <div className="space-y-4 text-xs">
                  <div className="flex items-start gap-3">
                    <Phone className="w-4 h-4 text-[#8C7764] shrink-0 mt-0.5" />
                    <div>
                      <span className="font-mono text-[#7A7E85] block uppercase">Direct Architectural Line</span>
                      <span className="text-base font-serif text-[#141517] font-medium">1-800-COOLVU-1</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="w-4 h-4 text-[#8C7764] shrink-0 mt-0.5" />
                    <div>
                      <span className="font-mono text-[#7A7E85] block uppercase">Architectural Specifications</span>
                      <span className="text-sm text-[#141517]">specs@coolvu-nj-pa.com</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-[#8C7764] shrink-0 mt-0.5" />
                    <div>
                      <span className="font-mono text-[#7A7E85] block uppercase">Operating Hours</span>
                      <span className="text-xs text-[#141517]">Monday – Friday: 7:30 AM – 6:30 PM EST</span>
                      <span className="block text-[11px] text-[#7A7E85]">Commercial night/weekend installations by appointment</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[#8C7764] shrink-0 mt-0.5" />
                    <div>
                      <span className="font-mono text-[#7A7E85] block uppercase">Unified Regional Dispatch</span>
                      <span className="text-xs text-[#141517]">Central NJ • South Jersey • Philadelphia Suburbs</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* What happens on-site */}
              <div className="p-8 bg-[#FAF9F6] border border-[#E5E2DC] space-y-4">
                <h4 className="font-serif text-xl text-[#141517]">
                  What to Expect During Your On-Site Survey
                </h4>
                <ul className="space-y-3 text-xs text-[#5A5E66] leading-relaxed">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#8C7764] shrink-0 mt-0.5" />
                    <span><strong>Glass Thermal Stress Analysis:</strong> We identify Low-E coatings, glass thickness, and frame thermal expansion tolerances.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#8C7764] shrink-0 mt-0.5" />
                    <span><strong>Optical & Radiometer Testing:</strong> We measure exact UV and infrared solar radiation penetration through your existing glass.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#8C7764] shrink-0 mt-0.5" />
                    <span><strong>Physical Material Samples:</strong> We place large architectural film samples on your actual windows so you can evaluate light clarity under your specific interior lighting.</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Right Column: Interactive Estimate Form */}
            <div className="lg:col-span-7 p-8 sm:p-12 border border-[#E5E2DC] bg-[#FAF9F6] shadow-sm">
              <div className="mb-8">
                <span className="text-[11px] uppercase tracking-[0.25em] text-[#8C7764] font-medium block mb-1">
                  Complimentary Consultation
                </span>
                <h2 className="font-serif text-3xl text-[#141517]">
                  Schedule Your Evaluation
                </h2>
                <p className="text-xs text-[#5A5E66] mt-1">
                  Complete this form and an architectural specialist will contact you within two business hours.
                </p>
              </div>

              <EstimateForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
