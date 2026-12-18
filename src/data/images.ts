/**
 * Curated Architectural Photography for CoolVu
 * Strictly adheres to architectural guidelines:
 * - Clear intact views, no dark limousine tints
 * - High-end estate and commercial contexts
 * - Hands-only craft installation shots
 * - Exact category-accurate visual depictions
 */

export interface ArchitecturalImage {
  url: string;
  alt: string;
  caption: string;
  category: string;
}

export const ARCHITECTURAL_IMAGES = {
  // Hero & Brand Core
  heroMain: {
    url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=85",
    alt: "Luxury residence with floor-to-ceiling architectural glazing overlooking manicured grounds",
    caption: "High-performance solar and UV control installed on floor-to-ceiling architectural glazing in a Princeton corridor estate.",
    category: "residential-estate"
  },
  heroCommercial: {
    url: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2000&q=85",
    alt: "Architectural curtain wall glass exterior of contemporary commercial tower in Philadelphia",
    caption: "High-spec architectural glazing film engineered for corporate curtain walls and large commercial glazed elevations.",
    category: "commercial-glazing"
  },
  installationHandsSqueegee: {
    url: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1600&q=85",
    alt: "Technician hands using precision architectural squeegee along clean window gasket edge",
    caption: "Micro-tolerance hand trimming and clean-room installation protocol executed along architectural mullion gaskets.",
    category: "craft"
  },
  installationPrecisionEdge: {
    url: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1600&q=85",
    alt: "Specialist hands inspecting finished perimeter margin and optical clarity on architectural flat glass",
    caption: "Zero-gap edge alignment on bespoke interior architectural glazing.",
    category: "craft"
  },

  // 1. Solar and Heat Control (Natural light, preserved view, no dark tint)
  solarPrimary: {
    url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=85",
    alt: "Sunlit modern living room with large architectural windows and unaltered natural landscape view",
    caption: "Solar control film rejects up to 74% of infrared solar heat while preserving 100% of visible light and natural daylighting.",
    category: "solar"
  },
  solarDetail: {
    url: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1600&q=85",
    alt: "High-ceiling architectural estate interior with sun streaming across hardwood floors without harsh glare",
    caption: "Intact optical clarity with significant radiant heat suppression in west-facing living spaces.",
    category: "solar"
  },

  // 2. Security and Safety (Visually clear, storefronts, schools, impact-resistant)
  securityPrimary: {
    url: "https://images.unsplash.com/photo-1577495508048-b635879837f1?auto=format&fit=crop&w=1800&q=85",
    alt: "Pristine clear architectural glass storefront entrance with invisible shatter-resistant glazing",
    caption: "Heavy-gauge 8–14 mil optical clear security film anchored to frames to repel forced entry and mitigate blast hazards.",
    category: "security"
  },
  securityDetail: {
    url: "https://images.unsplash.com/photo-1541888946425-d0fbb186c5f7?auto=format&fit=crop&w=1600&q=85",
    alt: "Clean perimeter framing and structural silicone attachment system holding heavy glass",
    caption: "Engineered wet-glaze anchoring system locking optical safety film into structural aluminum window frames.",
    category: "security"
  },

  // 3. Decorative and Privacy (Frosted, etched, banded, geometric)
  decorativePrimary: {
    url: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1800&q=85",
    alt: "Contemporary corporate boardroom with custom frosted architectural privacy film banding",
    caption: "Precision-etched matte privacy gradients on interior demountable glass partition walls.",
    category: "decorative"
  },
  decorativeDetail: {
    url: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1600&q=85",
    alt: "Minimalist executive suite with translucent decorative glass bands and diffuse natural illumination",
    caption: "Custom frosted patterns balancing visual confidentiality with expansive open-plan interior illumination.",
    category: "decorative"
  },

  // 4. Switchable Smart Glass (Clear & Frosted Opaque dual states)
  smartGlassClear: {
    url: "https://images.unsplash.com/photo-1497215842964-222b430dc094?auto=format&fit=crop&w=1800&q=85",
    alt: "Modern executive conference room with switchable smart glass in fully transparent clear state",
    caption: "Smart Glass in powered state: optically transparent, allowing uninterrupted sightlines.",
    category: "smart-glass"
  },
  smartGlassOpaque: {
    url: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1800&q=85",
    alt: "Modern executive conference room with switchable smart glass in frosted opaque privacy state",
    caption: "Smart Glass in unpowered state: liquid crystals align instantaneously into 100% visual privacy.",
    category: "smart-glass"
  },

  // 5. Anti-Graffiti (Spotless urban storefront glass)
  antiGraffitiPrimary: {
    url: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1800&q=85",
    alt: "Spotless high-end retail boutique storefront glass in metropolitan commercial corridor",
    caption: "Sacrificial 6 mil optical shield defending ground-floor retail glass from gouging, acid etch, and spray paint.",
    category: "anti-graffiti"
  },

  // 6. Bird-Friendly (Visible dot pattern on large architectural glazing)
  birdFriendlyPrimary: {
    url: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1800&q=85",
    alt: "Large architectural glass facade showing regular dot matrix visual markers against outdoor reflection",
    caption: "Exterior ceramic dot matrix film adhering to the 2x4 avian rule, eliminating reflective glass collisions.",
    category: "bird-friendly"
  },

  // 7. Antimicrobial (High touch glass & hardware)
  antimicrobialPrimary: {
    url: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1800&q=85",
    alt: "Architectural glass door handle and polished entrance in pristine medical clinic setting",
    caption: "Continuously active silver-ion surface protection film applied to entrance glass and touchpoints.",
    category: "antimicrobial"
  },

  // 8. UV Protection (Museum-grade protection for fine art, hardwoods, textiles)
  uvProtectionPrimary: {
    url: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1800&q=85",
    alt: "Sunlit art gallery interior with fine oil paintings, hardwood flooring and custom upholstered seating",
    caption: "Invisible 99.9% museum-grade UV rejection halting irremediable photodegradation of fine art and bespoke finishes.",
    category: "uv-protection"
  },

  // 9. Projection & Cloaking (Rear projection and screen shielding)
  projectionPrimary: {
    url: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1800&q=85",
    alt: "Dimly lit modern corporate boardroom with rear-projected presentation luminous on glass divider",
    caption: "Optical diffusion film turning exterior or interior architectural glass into an active ultra-HD projection plane.",
    category: "projection"
  },

  // 10. Wall Murals & Printed Graphics
  wallMuralsPrimary: {
    url: "https://images.unsplash.com/photo-1497366412874-3415097a27e7?auto=format&fit=crop&w=1800&q=85",
    alt: "Expansive custom architectural wall graphic and printed glass surface in corporate atrium",
    caption: "High-definition architectural wall murals and multi-layer UV inks printed on structural glass and feature walls.",
    category: "wall-murals"
  },

  // 11. Surface Finishes (Architectural vinyl refinishing millwork, stone, brushed metal)
  surfaceFinishesPrimary: {
    url: "https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1800&q=85",
    alt: "Bespoke architectural cabinetry and island resurfaced with textured natural rift-cut oak and stone finish",
    caption: "Architectural surface vinyl replicating the authentic tactile grain of natural stone, millwork, and blackened steel.",
    category: "surface-finishes"
  },

  // 12. Commercial Glazing
  commercialGlazingPrimary: {
    url: "https://images.unsplash.com/photo-1554469384-e58fac16e23a?auto=format&fit=crop&w=1800&q=85",
    alt: "High-rise modern architectural glass facade reflecting morning light with balanced thermal performance",
    caption: "Curtain wall solar insulation films lowering tenant HVAC loads and modernizing building envelope performance.",
    category: "commercial-glazing"
  },

  // Regional Architectural Context Images
  princetonColonial: {
    url: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1800&q=85",
    alt: "Classic historic estate residence with multi-pane windows and manicured landscaped grounds",
    caption: "Architectural film calibrated specifically for historical divided-light muntin sashes and modern sunroom additions.",
    category: "princeton"
  },
  mainLineStone: {
    url: "https://images.unsplash.com/photo-1600585154363-67eb9e2e2099?auto=format&fit=crop&w=1800&q=85",
    alt: "Historic Pennsylvania stone and slate estate manor with expansive south-facing glazing",
    caption: "Preserving irreplaceable interiors and antique heart-pine floors across Pennsylvania Main Line estates.",
    category: "main-line"
  },
  commercialCorridor: {
    url: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1800&q=85",
    alt: "Modern commercial office complex in Central New Jersey corporate corridor",
    caption: "High-performance solar and security film installations across Central New Jersey corporate facilities.",
    category: "corporate-park"
  }
};
