import React, { useState } from 'react';
import { PageRoute } from '../types';
import { CITIES } from '../data/cities';
import { SEOHead } from '../components/SEOHead';
import { EstimateForm } from '../components/EstimateForm';
import {
  MapPin,
  Search,
  ArrowRight,
  ShieldCheck,
  Building2,
  Home,
  Clock,
} from 'lucide-react';

interface ServiceAreaPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenEstimate: () => void;
}

export const ServiceAreaPage: React.FC<ServiceAreaPageProps> = ({
  onNavigate,
  onOpenEstimate,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRegion, setSelectedRegion] = useState<string>('All');

  const filteredCities = CITIES.filter((city) => {
    const matchesSearch =
      city.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      city.surroundingCommunitiesProse.toLowerCase().includes(searchTerm.toLowerCase()) ||
      city.architecturalContext.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRegion =
      selectedRegion === 'All' || city.subregion === selectedRegion;
    return matchesSearch && matchesRegion;
  });

  return (
    <div className="bg-[#FAF9F6] text-[#141517]">
      <SEOHead
        title="Unified Service Region | Central NJ, South NJ & Greater Philadelphia | CoolVu"
        description="CoolVu operates across Central New Jersey, South Jersey, and Greater Philadelphia as one unified architectural service region, serving 39 dedicated municipalities."
        schemaType="LocalBusiness"
      />

      {/* Hero Section */}
      <section className="py-20 sm:py-28 px-4 sm:px-8 lg:px-12 border-b border-[#EBE7DF]">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <span className="inline-block py-1 px-3 bg-[#EFECE6] border border-[#DDD9D0] text-[11px] uppercase tracking-[0.25em] text-[#8C7764] font-mono">
            Unified Regional Service
          </span>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#141517] font-normal leading-[1.12]">
            Central New Jersey, South Jersey & Greater Philadelphia
          </h1>

          <p className="text-base sm:text-lg text-[#5A5E66] font-light leading-relaxed max-w-2xl mx-auto">
            We do not treat our service area as fragmented territories. We deploy daily field crews across the entire Delaware Valley and Central Jersey corridor as one cohesive, responsive architectural unit.
          </p>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-6 text-xs font-mono text-[#5A5E66]">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-600" />
              39 Dedicated Municipal Pages
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#8C7764]" />
              Rapid On-Site Consultations
            </span>
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#8C7764]" />
              Licensed in NJ & PA
            </span>
          </div>
        </div>
      </section>

      {/* Directory & Search Section */}
      <section className="py-20 px-4 sm:px-8 lg:px-12 border-b border-[#EBE7DF]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 pb-6 border-b border-[#EBE7DF]">
            <div>
              <span className="text-[11px] uppercase tracking-[0.25em] text-[#8C7764] font-medium block mb-2">
                Municipal Directory
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#141517] font-normal">
                Explore All 39 Dedicated Community Pages
              </h2>
              <p className="text-sm text-[#5A5E66] mt-1.5">
                Every city page features specific architectural profiles, local glazing challenges, and custom film recommendations.
              </p>
            </div>

            {/* Filter Pills */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0">
              {['All', 'Central New Jersey', 'South Jersey', 'Philadelphia Suburbs & Metro'].map((reg) => (
                <button
                  key={reg}
                  type="button"
                  onClick={() => setSelectedRegion(reg)}
                  className={`px-3 py-2 text-xs uppercase tracking-wider whitespace-nowrap transition-colors border ${
                    selectedRegion === reg
                      ? 'border-[#141517] bg-[#141517] text-white'
                      : 'border-[#E5E2DC] bg-[#FAF9F6] text-[#5A5E66] hover:text-[#141517]'
                  }`}
                >
                  {reg === 'All' ? 'All 39 Cities' : reg.replace('Philadelphia Suburbs & Metro', 'Philadelphia Metro')}
                </button>
              ))}
            </div>
          </div>

          {/* Search Input Bar */}
          <div className="relative max-w-xl mb-10">
            <Search className="w-4 h-4 text-[#7A7E85] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              id="search-all-39-cities"
              type="text"
              placeholder="Search by city name, architecture, or neighborhood (e.g. Princeton, Main Line, Marlton)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-[#F4F2ED] border border-[#DDD9D0] text-sm text-[#141517] focus:outline-none focus:border-[#141517]"
            />
          </div>

          {/* 39 Cities Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCities.map((c) => (
              <button
                key={c.slug}
                type="button"
                onClick={() => onNavigate({ type: 'city', slug: c.slug })}
                className="p-6 bg-[#FAF9F6] hover:bg-[#F4F2ED] border border-[#E5E2DC] hover:border-[#141517] text-left transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[#8C7764]">
                      {c.subregion}
                    </span>
                    <span className="text-[11px] font-mono text-[#7A7E85]">
                      {c.state}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl text-[#141517] group-hover:text-[#8C7764] transition-colors mb-2">
                    {c.name}
                  </h3>

                  <p className="text-xs text-[#5A5E66] line-clamp-2 leading-relaxed mb-4">
                    {c.heroHeadline}
                  </p>

                  <div className="text-[11px] text-[#7A7E85] border-t border-[#EFECE6] pt-3">
                    <span className="font-medium text-[#141517]">Architectural Character:</span> {c.architecturalContext}
                  </div>
                </div>

                <div className="mt-6 pt-3 border-t border-[#EFECE6] flex items-center justify-between text-xs text-[#8C7764]">
                  <span>View Dedicated {c.name} Page</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </button>
            ))}
          </div>

          {filteredCities.length === 0 && (
            <div className="py-16 text-center text-[#7A7E85] text-sm border border-[#E5E2DC] bg-[#F4F2ED]">
              No municipalities found matching "{searchTerm}". We serve all communities across Central New Jersey, South Jersey, and Greater Philadelphia.
            </div>
          )}
        </div>
      </section>

      {/* Regional Consultation Form */}
      <section className="py-24 px-4 sm:px-8 lg:px-12 bg-[#FAF9F6]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-[11px] uppercase tracking-[0.25em] text-[#8C7764] font-medium block mb-2">
              Unified Regional Dispatch
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#141517] font-normal">
              Request a Free On-Site Estimate in Any of Our 39 Municipalities
            </h2>
            <p className="text-sm text-[#5A5E66] max-w-xl mx-auto mt-2">
              Our regional field estimators will visit your property with comprehensive glass diagnostics, light transmission meters, and physical strike-offs.
            </p>
          </div>

          <div className="p-8 sm:p-12 border border-[#E5E2DC] bg-[#FAF9F6] shadow-sm">
            <EstimateForm />
          </div>
        </div>
      </section>
    </div>
  );
};
