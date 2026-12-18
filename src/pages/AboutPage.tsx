import React from 'react';
import { PageRoute } from '../types';
import { ARCHITECTURAL_IMAGES } from '../data/images';
import { SEOHead } from '../components/SEOHead';
import {
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Layers,
  Award,
} from 'lucide-react';

interface AboutPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenEstimate: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({
  onNavigate,
  onOpenEstimate,
}) => {
  return (
    <div className="bg-[#FAF9F6] text-[#141517]">
      <SEOHead
        title="Craft & Installation Standards | CoolVu Architectural Glass"
        description="Our installation philosophy, surgical glass preparation tolerances, and warranty standards for luxury residential and commercial flat glass across Central NJ, South NJ, and Greater Philadelphia."
        schemaType="LocalBusiness"
      />

      {/* Hero Section */}
      <section className="py-20 sm:py-28 px-4 sm:px-8 lg:px-12 border-b border-[#EBE7DF]">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <span className="inline-block py-1 px-3 bg-[#EFECE6] border border-[#DDD9D0] text-[11px] uppercase tracking-[0.25em] text-[#8C7764] font-mono">
            Craft & Philosophy
          </span>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#141517] font-normal leading-[1.12]">
            Flat glass treated with the precision of fine cabinetry.
          </h1>

          <p className="text-base sm:text-lg text-[#5A5E66] font-light leading-relaxed max-w-2xl mx-auto">
            We are architectural glass and surface finish specialists. We do not work on cars. Our singular focus is the engineering and microscopic tolerance required for flat architectural glazing.
          </p>
        </div>
      </section>

      {/* 2-Column Core Philosophy */}
      <section className="py-24 px-4 sm:px-8 lg:px-12 border-b border-[#EBE7DF]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Photographic Craft Detail */}
            <div className="lg:col-span-5 space-y-3">
              <div className="aspect-[4/5] w-full overflow-hidden border border-[#E5E2DC] shadow-md bg-[#EFECE6]">
                <img
                  src={ARCHITECTURAL_IMAGES.installationHandsSqueegee.url}
                  alt={ARCHITECTURAL_IMAGES.installationHandsSqueegee.alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-xs text-[#7A7E85] font-mono">
                {ARCHITECTURAL_IMAGES.installationHandsSqueegee.caption}
              </p>
            </div>

            {/* Prose Content */}
            <div className="lg:col-span-7 space-y-8">
              <div>
                <span className="text-[11px] uppercase tracking-[0.25em] text-[#8C7764] font-medium block mb-2">
                  The Singular Focus
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl text-[#141517] font-normal leading-tight">
                  Why We Exclusively Install Flat Architectural Glass
                </h2>
                <p className="text-sm text-[#5A5E66] leading-relaxed mt-4">
                  Automotive window tinting uses heat guns to shrink curved film onto soft automotive glass in a rapid, volume-driven environment. Architectural flat glass is completely different.
                </p>
                <p className="text-sm text-[#5A5E66] leading-relaxed mt-3">
                  Architectural glass involves heavy structural double- and triple-pane insulated units (IGUs), argon gas cavities, soft-coat Low-E sputter layers, and framed thermal expansion dynamics. Installing the wrong film on an architectural IGU can induce thermal shock that shatters the glass. We calculate thermal stress, solar absorption percentages, and edge clearance for every single pane.
                </p>
              </div>

              {/* Pillars */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-[#EBE7DF]">
                <div>
                  <h4 className="font-serif text-lg text-[#141517] mb-1">
                    Microscopic Prep
                  </h4>
                  <p className="text-xs text-[#5A5E66] leading-relaxed">
                    Three-phase surface de-calcification and filtration purging ensure zero dust particles trapped beneath the optical layer.
                  </p>
                </div>
                <div>
                  <h4 className="font-serif text-lg text-[#141517] mb-1">
                    1/16" Edge Tolerances
                  </h4>
                  <p className="text-xs text-[#5A5E66] leading-relaxed">
                    Surgical trimming along the glazing bead guarantees full thermal coverage without light gaps or perimeter bubbling.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Surface Preparation & Tools Grid */}
      <section className="py-24 px-4 sm:px-8 lg:px-12 bg-[#F4F2ED] border-b border-[#EBE7DF]">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mb-16">
            <span className="text-[11px] uppercase tracking-[0.25em] text-[#8C7764] font-medium block mb-2">
              Installation Rigor
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#141517] font-normal">
              Our Five-Step Architectural Protocol
            </h2>
            <p className="text-sm text-[#5A5E66] mt-2">
              Every CoolVu field project adheres to a standardized clinical installation sequence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {[
              {
                step: '01',
                title: 'Thermal Assessment',
                desc: 'Glass thickness, Low-E layer position, and frame expansion analysis to prevent thermal stress fractures.',
              },
              {
                step: '02',
                title: 'De-Ionized Wash',
                desc: 'Multi-stage mechanical scrubbing with stainless surgical blades and edge perimeter vacuum purging.',
              },
              {
                step: '03',
                title: 'Slip Application',
                desc: 'Purified mounting solution calibrated for the precise ambient humidity and temperature of the room.',
              },
              {
                step: '04',
                title: 'Dual-Durometer Squeegee',
                desc: 'Multi-pass extraction removing 98%+ of moisture for rapid optical curing and crystal transparency.',
              },
              {
                step: '05',
                title: 'Perimeter Sealing',
                desc: 'Structural wet-glaze silicone tooling or edge inspection for museum-grade durability.',
              },
            ].map((item) => (
              <div
                key={item.step}
                className="p-6 bg-[#FAF9F6] border border-[#E5E2DC] flex flex-col justify-between"
              >
                <div className="font-mono text-xs text-[#8C7764] font-medium mb-3">
                  Step {item.step}
                </div>
                <div>
                  <h3 className="font-serif text-lg text-[#141517] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#5A5E66] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Warranty & Licensing Commitments */}
      <section className="py-24 px-4 sm:px-8 lg:px-12 border-b border-[#EBE7DF]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="text-[11px] uppercase tracking-[0.25em] text-[#8C7764] font-medium block">
                Warranty & Accountability
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#141517] font-normal leading-tight">
                Backed by Comprehensive Manufacturer Guarantees
              </h2>
              <p className="text-sm text-[#5A5E66] leading-relaxed">
                We do not cut corners or use off-brand uncertified films. Every roll is serialized, tracked, and registered with the manufacturer to ensure complete warranty protection.
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-3 p-4 bg-[#FAF9F6] border border-[#E5E2DC]">
                  <Award className="w-5 h-5 text-[#8C7764] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-serif text-base text-[#141517]">
                      Lifetime Residential Warranty
                    </h4>
                    <p className="text-xs text-[#5A5E66] mt-0.5">
                      Covers bubbling, peeling, delaminating, cracking, and discoloration for as long as you own the home.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-4 bg-[#FAF9F6] border border-[#E5E2DC]">
                  <ShieldCheck className="w-5 h-5 text-[#8C7764]" />
                  <div>
                    <h4 className="font-serif text-base text-[#141517]">
                      10–15 Year Commercial Warranty
                    </h4>
                    <p className="text-xs text-[#5A5E66] mt-0.5">
                      Comprehensive commercial coverage including thermal glass breakage and seal failure backing for qualifying IGUs.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 p-8 sm:p-10 bg-[#FAF9F6] border border-[#E5E2DC] space-y-6">
              <h3 className="font-serif text-2xl text-[#141517] pb-3 border-b border-[#EBE7DF]">
                Credentials & Licensing
              </h3>
              <div className="space-y-3 text-xs text-[#4A4E57]">
                <div className="flex justify-between py-2 border-b border-[#EFECE6]">
                  <span className="font-mono text-[#7A7E85]">New Jersey Licensing:</span>
                  <span className="font-medium text-[#141517]">NJ Home Improvement Contractor Licensed</span>
                </div>
                <div className="flex justify-between py-2 border-b border-[#EFECE6]">
                  <span className="font-mono text-[#7A7E85]">Pennsylvania Licensing:</span>
                  <span className="font-medium text-[#141517]">PA Home Improvement Contractor Registered</span>
                </div>
                <div className="flex justify-between py-2 border-b border-[#EFECE6]">
                  <span className="font-mono text-[#7A7E85]">Insurance & Bonding:</span>
                  <span className="font-medium text-[#141517]">$5M Commercial General Liability & Umbrella</span>
                </div>
                <div className="flex justify-between py-2 border-b border-[#EFECE6]">
                  <span className="font-mono text-[#7A7E85]">Safety Standards:</span>
                  <span className="font-medium text-[#141517]">OSHA 30 Certified Project Supervisors</span>
                </div>
                <div className="flex justify-between py-2 border-b border-[#EFECE6]">
                  <span className="font-mono text-[#7A7E85]">Training:</span>
                  <span className="font-medium text-[#141517]">Factory Certified Master Film Installers</span>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={onOpenEstimate}
                  className="w-full py-3.5 bg-[#141517] hover:bg-[#2B2E33] text-white text-xs uppercase tracking-[0.18em] font-medium transition-colors text-center"
                >
                  Schedule an On-Site Survey
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
