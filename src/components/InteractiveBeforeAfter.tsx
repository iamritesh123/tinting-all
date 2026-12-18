import React, { useState } from 'react';
import { ARCHITECTURAL_IMAGES } from '../data/images';
import { Sun, ShieldCheck } from 'lucide-react';

export const InteractiveBeforeAfter: React.FC = () => {
  const [sliderPosition, setSliderPosition] = useState(50);

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSliderPosition(Number(e.target.value));
  };

  return (
    <div id="interactive-before-after-slider" className="my-12 border border-[#E5E2DC] bg-[#FAF9F6] p-6 sm:p-10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#E5E2DC]">
        <div>
          <span className="text-[11px] uppercase tracking-[0.25em] text-[#8C7764] font-medium block mb-1">
            Optical & Thermal Comparison
          </span>
          <h3 className="font-serif text-2xl sm:text-3xl text-[#141517] font-normal">
            The Film Disappears. The Difference Doesn’t.
          </h3>
          <p className="text-sm text-[#5A5E66] max-w-xl mt-1">
            Drag the slider to compare untreated high-heat glazing with spectrally selective CoolVu ceramic solar tinting.
          </p>
        </div>

        <div className="flex items-center gap-4 text-xs font-mono text-[#5A5E66]">
          <span className="flex items-center gap-1.5">
            <Sun className="w-3.5 h-3.5 text-amber-500" /> Untreated Glass
          </span>
          <span>vs</span>
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> CoolVu Ceramic
          </span>
        </div>
      </div>

      {/* Stage Container */}
      <div className="relative mt-6 aspect-[16/9] w-full overflow-hidden border border-[#E5E2DC] select-none">
        {/* Right side background (CoolVu Treated - crisp natural light, low heat) */}
        <img
          src={ARCHITECTURAL_IMAGES.solarPrimary.url}
          alt="CoolVu treated architectural glass with clear view and balanced solar heat"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Right HUD info */}
        <div className="absolute top-4 right-4 bg-[#141517]/85 backdrop-blur-md px-3 py-2 text-white text-xs border border-white/10 text-right">
          <div className="font-mono text-[11px] text-emerald-400 font-semibold tracking-wider uppercase">
            CoolVu Ceramic Treated
          </div>
          <div className="text-[11px] text-[#D0D4DC] mt-0.5">
            71°F Ambient | 99.9% UV Blocked | View Intact
          </div>
        </div>

        {/* Left side clipped layer (Untreated - overexposed, simulated glare) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ width: `${sliderPosition}%` }}
        >
          <div className="relative w-full h-full">
            <img
              src={ARCHITECTURAL_IMAGES.solarPrimary.url}
              alt="Untreated architectural window with excessive solar glare and heat"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover filter brightness-125 contrast-110 saturate-125"
              style={{
                width: '100%',
                maxWidth: 'none',
                minWidth: '100%',
              }}
            />
            {/* Simulated glare washout overlay */}
            <div className="absolute inset-0 bg-gradient-to-tr from-amber-100/30 via-white/25 to-amber-200/40 pointer-events-none" />

            {/* Left HUD info */}
            <div className="absolute top-4 left-4 bg-[#141517]/85 backdrop-blur-md px-3 py-2 text-white text-xs border border-white/10 text-left">
              <div className="font-mono text-[11px] text-amber-400 font-semibold tracking-wider uppercase">
                Untreated Window Glass
              </div>
              <div className="text-[11px] text-[#D0D4DC] mt-0.5">
                83°F Radiant Spike | Severe Glare | UV Fading
              </div>
            </div>
          </div>
        </div>

        {/* Vertical Divider Bar */}
        <div
          className="absolute top-0 bottom-0 w-[2px] bg-white shadow-[0_0_10px_rgba(0,0,0,0.5)] z-10 pointer-events-none"
          style={{ left: `${sliderPosition}%` }}
        >
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-[#141517] border-2 border-white flex items-center justify-center text-white text-xs shadow-lg">
            ⇄
          </div>
        </div>

        {/* Invisible Range Input Slider */}
        <input
          id="before-after-range-input"
          type="range"
          min="0"
          max="100"
          value={sliderPosition}
          onChange={handleSliderChange}
          aria-label="Compare untreated glass with CoolVu architectural tinting"
          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
        />
      </div>

      <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#5A5E66]">
        <span>Drag the slider left or right to inspect light transmission and heat suppression.</span>
        <span className="font-medium text-[#141517]">
          Notice: Never dark or mirror-like. True architectural neutral clarity.
        </span>
      </div>
    </div>
  );
};
