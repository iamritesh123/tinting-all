import React, { useState } from 'react';
import { CITIES } from '../data/cities';
import { PageRoute } from '../types';
import { Search, MapPin, X, ArrowRight } from 'lucide-react';

interface CityDirectoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (route: PageRoute) => void;
}

export const CityDirectoryModal: React.FC<CityDirectoryModalProps> = ({
  isOpen,
  onClose,
  onNavigate,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSubregion, setSelectedSubregion] = useState<string>('All');

  if (!isOpen) return null;

  const filteredCities = CITIES.filter((city) => {
    const matchesSearch =
      city.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      city.surroundingCommunitiesProse.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRegion =
      selectedSubregion === 'All' || city.subregion === selectedSubregion;
    return matchesSearch && matchesRegion;
  });

  return (
    <div
      id="city-directory-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#141517]/75 backdrop-blur-md overflow-y-auto"
      onClick={onClose}
    >
      <div
        id="city-directory-modal-card"
        className="relative w-full max-w-4xl bg-[#FAF9F6] border border-[#E5E2DC] shadow-2xl p-6 sm:p-10 my-8 text-[#141517] max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          id="btn-close-city-directory"
          type="button"
          onClick={onClose}
          className="absolute top-6 right-6 p-2 text-[#5A5E66] hover:text-[#141517] transition-colors"
          aria-label="Close directory"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="mb-6 pr-8">
          <span className="text-[11px] uppercase tracking-[0.25em] text-[#8C7764] font-medium block mb-1">
            One Unified Service Region
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#141517]">
            39 Dedicated Regional Communities
          </h2>
          <p className="text-sm text-[#5A5E66] mt-1">
            Serving Central New Jersey, South Jersey, and the Philadelphia Suburbs with dedicated local architectural teams.
          </p>
        </div>

        {/* Search & Filter Controls */}
        <div className="flex flex-col sm:flex-row gap-3 pb-6 border-b border-[#E5E2DC]">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#7A7E85] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              id="input-city-directory-search"
              type="text"
              placeholder="Search by city or community (e.g., Princeton, Main Line, Cherry Hill)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-[#F4F2ED] border border-[#DDD9D0] text-sm text-[#141517] focus:outline-none focus:border-[#141517]"
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
            {['All', 'Central New Jersey', 'South Jersey', 'Philadelphia Suburbs & Metro'].map((sub) => (
              <button
                key={sub}
                type="button"
                onClick={() => setSelectedSubregion(sub)}
                className={`px-3 py-2 text-xs uppercase tracking-wider whitespace-nowrap transition-colors border ${
                  selectedSubregion === sub
                    ? 'border-[#141517] bg-[#141517] text-white'
                    : 'border-[#E5E2DC] bg-[#FAF9F6] text-[#5A5E66] hover:text-[#141517]'
                }`}
              >
                {sub === 'All' ? 'All (39)' : sub.replace('Philadelphia Suburbs & Metro', 'Greater Philadelphia')}
              </button>
            ))}
          </div>
        </div>

        {/* Cities Grid Scroll Area */}
        <div className="overflow-y-auto py-4 flex-1 pr-1 space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {filteredCities.map((city) => (
              <button
                key={city.slug}
                id={`city-nav-${city.slug}`}
                type="button"
                onClick={() => {
                  onNavigate({ type: 'city', slug: city.slug });
                  onClose();
                }}
                className="group p-4 bg-[#FAF9F6] hover:bg-[#F4F2ED] border border-[#E5E2DC] hover:border-[#141517] text-left transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-serif text-lg text-[#141517] group-hover:text-[#8C7764] transition-colors">
                      {city.name}, {city.state}
                    </h4>
                    <span className="text-[10px] uppercase font-mono tracking-wider text-[#7A7E85]">
                      {city.state}
                    </span>
                  </div>
                  <p className="text-xs text-[#5A5E66] line-clamp-2 mt-1">
                    {city.heroHeadline}
                  </p>
                </div>
                <div className="mt-3 pt-2 border-t border-[#EFECE6] flex items-center justify-between text-[11px] text-[#8C7764]">
                  <span>Dedicated Page</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </button>
            ))}
          </div>

          {filteredCities.length === 0 && (
            <div className="py-12 text-center text-[#7A7E85] text-sm">
              No matching city found. We serve all surrounding communities across Central NJ, South NJ, and Greater Philadelphia.
            </div>
          )}
        </div>

        {/* Footer Note */}
        <div className="pt-4 border-t border-[#E5E2DC] flex items-center justify-between text-xs text-[#5A5E66]">
          <div className="flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-[#8C7764]" />
            <span>One seamless service dispatch across all 39 municipalities.</span>
          </div>
          <button
            id="view-full-service-area-page"
            type="button"
            onClick={() => {
              onNavigate({ type: 'service-area' });
              onClose();
            }}
            className="text-[#141517] hover:text-[#8C7764] font-medium underline underline-offset-4"
          >
            Explore Unified Service Region Overview &rarr;
          </button>
        </div>
      </div>
    </div>
  );
};
