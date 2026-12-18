import React, { useState } from 'react';
import { ARCHITECTURAL_IMAGES } from '../data/images';
import { Power, ShieldCheck, Eye, EyeOff } from 'lucide-react';

export const InteractiveSmartGlass: React.FC = () => {
  const [isOpaque, setIsOpaque] = useState(false);

  return (
    <div id="interactive-smart-glass-container" className="my-12 border border-[#E5E2DC] bg-[#FAF9F6] p-6 sm:p-10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#E5E2DC]">
        <div>
          <span className="text-[11px] uppercase tracking-[0.25em] text-[#8C7764] font-medium block mb-1">
            PDLC Polymer Dispersed Liquid Crystal
          </span>
          <h3 className="font-serif text-2xl sm:text-3xl text-[#141517] font-normal">
            Interactive Switchable Glass Controller
          </h3>
          <p className="text-sm text-[#5A5E66] max-w-xl mt-1">
            Click to toggle electrical current across the conductive membrane. Transitions in under 20 milliseconds.
          </p>
        </div>

        {/* State Toggle Buttons */}
        <div className="flex items-center gap-2 bg-[#EFECE6] p-1 border border-[#DDD9D0]">
          <button
            id="toggle-smartglass-clear"
            type="button"
            onClick={() => setIsOpaque(false)}
            className={`flex items-center gap-2 px-4 py-2 text-xs uppercase tracking-wider font-medium transition-all ${
              !isOpaque
                ? 'bg-[#141517] text-white shadow-sm'
                : 'text-[#4A4E57] hover:text-[#141517]'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            Clear (Powered)
          </button>
          <button
            id="toggle-smartglass-opaque"
            type="button"
            onClick={() => setIsOpaque(true)}
            className={`flex items-center gap-2 px-4 py-2 text-xs uppercase tracking-wider font-medium transition-all ${
              isOpaque
                ? 'bg-[#141517] text-white shadow-sm'
                : 'text-[#4A4E57] hover:text-[#141517]'
            }`}
          >
            <EyeOff className="w-3.5 h-3.5" />
            Frosted (Private)
          </button>
        </div>
      </div>

      {/* Visual Display Stage */}
      <div className="relative mt-6 aspect-[16/9] w-full overflow-hidden bg-[#1B1D22] border border-[#E5E2DC]">
        {/* Clear State Image */}
        <img
          src={ARCHITECTURAL_IMAGES.smartGlassClear.url}
          alt={ARCHITECTURAL_IMAGES.smartGlassClear.alt}
          referrerPolicy="no-referrer"
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ease-in-out ${
            isOpaque ? 'opacity-0' : 'opacity-100'
          }`}
        />

        {/* Opaque State Image */}
        <img
          src={ARCHITECTURAL_IMAGES.smartGlassOpaque.url}
          alt={ARCHITECTURAL_IMAGES.smartGlassOpaque.alt}
          referrerPolicy="no-referrer"
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ease-in-out ${
            isOpaque ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Status Overlay HUD */}
        <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-3 bg-[#141517]/85 backdrop-blur-md px-4 py-3 text-white text-xs border border-white/10">
          <div className="flex items-center gap-3">
            <span
              className={`inline-block w-2.5 h-2.5 rounded-full ${
                isOpaque ? 'bg-amber-400 animate-pulse' : 'bg-emerald-400'
              }`}
            />
            <span className="font-mono uppercase tracking-widest text-[11px]">
              {isOpaque ? 'State: 100% Visual Privacy (OFF)' : 'State: 100% Optical Transparency (ON)'}
            </span>
          </div>

          <div className="flex items-center gap-6 text-[11px] font-mono text-[#D0D4DC] hidden sm:flex">
            <span>Latency: &lt; 20ms</span>
            <span>Operating Voltage: 48V AC</span>
            <span>Power Draw: 4W/m²</span>
          </div>

          <button
            id="quick-toggle-smartglass"
            type="button"
            onClick={() => setIsOpaque(!isOpaque)}
            className="flex items-center gap-1.5 px-3 py-1 bg-white/15 hover:bg-white/25 text-white text-[11px] uppercase tracking-wider transition-colors"
          >
            <Power className="w-3 h-3" />
            Switch Mode
          </button>
        </div>
      </div>

      <p className="mt-4 text-xs text-[#7A7E85] italic">
        * Demonstrated on architectural demountable glass partitions. Retrofitted to existing flat glass with concealed low-voltage wiring.
      </p>
    </div>
  );
};
