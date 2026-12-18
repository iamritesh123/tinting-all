import { IndustryData } from '../types';
import { ARCHITECTURAL_IMAGES } from './images';

export const INDUSTRIES: IndustryData[] = [
  {
    slug: 'offices',
    name: 'Corporate Offices & Workplaces',
    headline: 'West-facing offices are unusable after two in the afternoon.',
    subheadline: 'Eliminate screen glare, balance uneven floor-plate temperatures, and ensure boardroom privacy in high-density office environments.',
    leadParagraph: 'Modern workplace design embraces glass perimeter walls and demountable interior partitions to celebrate daylight and spatial fluidity. However, unmitigated solar heat turns executive perimeter offices into hot boxes, screen glare triggers eye fatigue, and transparent conference rooms compromise intellectual property. CoolVu delivers turnkey architectural solutions for corporate office environments—from spectrally selective solar films that drop cooling demand by 25% to Casper™ monitor-cloaking films and custom frosted privacy bands.',
    architecturalProfile: 'Urban office towers in Philadelphia and Central New Jersey corporate corridors, featuring expansive curtain wall glazing, open-plan workstations, and floor-to-ceiling glass conference suites.',
    keyChallenges: [
      {
        title: 'Thermal Imbalance Between Perimeter & Core',
        description: 'Offices directly adjacent to south- and west-facing glass experience severe temperature spikes while interior desks freeze under overtaxed chillers.'
      },
      {
        title: 'Screen Glare on Digital Displays',
        description: 'Direct and indirect sunlight reflects off computer monitors, forcing blinds closed and negating the view and natural daylight investment.'
      },
      {
        title: 'Confidentiality in Glass Boardrooms',
        description: 'Boardrooms facing corridors expose sensitive metrics, merger discussions, and executive presentations to hallway foot traffic.'
      }
    ],
    recommendedFilms: [
      'Solar & Heat Control Film (Ceramic & Dual-Reflective)',
      'Decorative & Frosted Privacy Film with Custom Brand Cutouts',
      'Casper™ Screen Cloaking Technology for Boardroom Displays',
      'Architectural Surface Finishes for Elevator Lobby & Millwork Renewal'
    ],
    caseHighlight: {
      title: 'Corporate Regional Headquarters — Central New Jersey',
      clientType: 'Fortune 500 Technology Campus',
      scope: '42,000 sq. ft. south- and west-facing perimeter curtain wall glazing plus 48 glass conference rooms',
      outcome: 'Reduced peak summer afternoon room temperatures by 9.4°F, achieved 18% annual cooling kilowatt savings, and eliminated glare complaints without darkening tenant views.'
    },
    faqs: [
      {
        question: 'Can installation be conducted without disrupting employees during working hours?',
        answer: 'Yes. Over 80% of our corporate office work is executed during evening shifts and weekends. Our crews leave spaces spotless and ready for full operations every morning.'
      },
      {
        question: 'How does window film impact corporate ESG and LEED certifications?',
        answer: 'Window film contributes directly toward LEED points in Optimize Energy Performance (EA Credit 1) and Daylight & Quality Views (IEQ Credit 8.1), lowering overall building carbon emissions.'
      },
      {
        question: 'Can you match custom corporate branding and Pantone colors for privacy glass?',
        answer: 'Yes. We utilize precision wide-format plotting and multi-layer UV inks to match Pantone colors, architectural brand standards, and specific vector graphics.'
      }
    ],
    heroImage: ARCHITECTURAL_IMAGES.decorativePrimary.url,
    heroImageAlt: ARCHITECTURAL_IMAGES.decorativePrimary.alt,
    metaTitle: 'Window Tinting & Film for Corporate Offices | CoolVu',
    metaDescription: 'Eliminate solar glare, cut cooling costs, and secure conference room confidentiality with high-performance office window film in NJ and Philadelphia.'
  },
  {
    slug: 'healthcare',
    name: 'Healthcare & Clinical Suites',
    headline: 'Sanitary surfaces and restorative patient comfort.',
    subheadline: 'Enhance patient thermal well-being, protect patient visual privacy, and maintain continuous antimicrobial defense across critical medical spaces.',
    leadParagraph: 'Healthcare facilities must adhere to rigorous standards of hygiene, acoustic and visual privacy under HIPAA, and energy efficiency. Glare and overheating in patient recovery rooms disrupt healing circadian rhythms, while ground-floor clinical suites require non-porous visual shielding. CoolVu supplies specialized healthcare glazing solutions including antimicrobial surface films that inhibit microbial proliferation, soothing frosted privacy treatments for consultation bays, and solar films that stabilize clinical room temperatures.',
    architecturalProfile: 'Regional hospital complexes, ambulatory surgical centers, outpatient medical office buildings, pediatric facilities, and private specialized clinics throughout South and Central New Jersey.',
    keyChallenges: [
      {
        title: 'Strict Patient Privacy & HIPAA Compliance',
        description: 'Glass consultation rooms, examination suites, and registration desks must shield sensitive patient encounters from sight.'
      },
      {
        title: 'Surface Contamination on High-Touch Zones',
        description: 'Shared touchscreens, door handles, and entrance push plates require continuous 24/7 antimicrobial suppression between cleaning cycles.'
      },
      {
        title: 'Thermal Stress in Patient Recovery Rooms',
        description: 'Sun-drenched patient rooms become uncomfortable, creating erratic temperature swings that interfere with medical recuperation.'
      }
    ],
    recommendedFilms: [
      'Antimicrobial Ionic Silver Surface Films for Hardware & Glass',
      'Decorative Frosted & Gradient Privacy Films for Exam Rooms',
      'Switchable Smart Glass (PDLC) for Intensive Care & Surgery Suites',
      'Solar Control Films for Patient Room Glare & Climate Stabilization'
    ],
    caseHighlight: {
      title: 'Regional Ambulatory Surgical Pavilion — Cherry Hill Corridor',
      clientType: 'Outpatient Specialty Medical Group',
      scope: '28 patient consult suites, primary entrance curtain wall, and elevator touchpoints',
      outcome: 'Achieved 100% visual privacy compliance without losing natural ambient daylight, lowered cooling energy spikes, and introduced antimicrobial surface shields across all primary access points.'
    },
    faqs: [
      {
        question: 'Are your healthcare films resistant to hospital-grade disinfectants?',
        answer: 'Yes. Our clinical films are engineered with non-porous fluoropolymer topcoats that withstand quaternary ammonium, hydrogen peroxide, and bleach-based hospital sterilants.'
      },
      {
        question: 'How does switchable smart glass benefit intensive care or surgery suites?',
        answer: 'Unlike hospital curtains that harbor pathogens and require constant laundering, PDLC smart glass switches from clear to opaque electronically, creating an easily sanitized, sterile barrier.'
      },
      {
        question: 'Is installation performed under dust-containment protocols?',
        answer: 'Yes. In active clinical environments, our crews employ HEPA air scrubbers and negative-pressure clean containment protocols to prevent particulate migration into patient areas.'
      }
    ],
    heroImage: ARCHITECTURAL_IMAGES.antimicrobialPrimary.url,
    heroImageAlt: ARCHITECTURAL_IMAGES.antimicrobialPrimary.alt,
    metaTitle: 'Healthcare & Hospital Window Film Solutions | CoolVu',
    metaDescription: 'HIPAA-compliant privacy films, antimicrobial surface shields, and solar heat control for hospitals, medical clinics, and dental suites in NJ and Philadelphia.'
  },
  {
    slug: 'retail',
    name: 'Retail Boutiques & Showrooms',
    headline: 'Display your collection without sacrificing it to the sun.',
    subheadline: 'Defend luxury merchandise from UV fading, safeguard storefront glass from smash-and-grab theft, and present flawless window vitrines.',
    leadParagraph: 'Retail success depends on pristine visual clarity: prospective clients must see apparel, jewelry, and luxury furnishings in true, unadulterated color. Yet street-level retail faces severe threats from solar UV photodegradation, heat buildup, and smash-and-grab burglary attempts. CoolVu equips premier retail brands with optically clear security films that resist violent forced entry, 99.9% museum-grade UV films that protect expensive merchandise from fading, and anti-graffiti sacrificial shields that absorb acid tags.',
    architecturalProfile: 'Luxury retail storefronts in Center City Philadelphia (Rittenhouse Square, Walnut Street), high-end shopping avenues in Princeton, and regional retail destinations.',
    keyChallenges: [
      {
        title: 'UV Bleaching of Inventory & Displays',
        description: 'Unprotected storefront glass bleaches high-end fabrics, leathers, artwork, and packaging within weeks of window display exposure.'
      },
      {
        title: 'Smash-and-Grab Theft Vulnerabilities',
        description: 'Perimeter plate glass can be shattered in seconds, leaving high-value jewelry and electronics vulnerable before security arrives.'
      },
      {
        title: 'Acid Etching & Scratch Vandalism',
        description: 'Vandals score and tag storefront panes, forcing expensive glass replacement cycles that disrupt storefront appeal.'
      }
    ],
    recommendedFilms: [
      'High-Tensile 14-Mil Security Film with Frame Anchoring',
      'Optically Clear Museum-Grade UV Protection Film',
      'Anti-Graffiti Sacrificial Exterior Glass Films',
      'Rear-Projection Video Display Films for Evening Merchandising'
    ],
    caseHighlight: {
      title: 'Flagship Luxury Jeweler — Center City Philadelphia',
      clientType: 'High-End Retailer',
      scope: 'Six street-level display vitrines and primary entrance glass',
      outcome: 'Installed 14-mil clear security film with wet-glaze structural anchoring and 99.9% UV defense, resisting a forced-entry attempt and saving over $180,000 in showroom inventory.'
    },
    faqs: [
      {
        question: 'Will UV film alter the color rendering of clothing or jewelry displayed in our windows?',
        answer: 'Not at all. CoolVu uses water-clear, non-tinted museum-grade films with Color Rendering Indices (CRI) exceeding 98. Daylight remains clean and true, showing exact fabric and gemstone colors.'
      },
      {
        question: 'How does anti-graffiti film protect our investment?',
        answer: 'When vandals scratch or spray acid onto the glass, only the removable film is damaged. Our technicians peel it off and install a new sheet in hours, avoiding expensive storefront glass replacement.'
      }
    ],
    heroImage: ARCHITECTURAL_IMAGES.antiGraffitiPrimary.url,
    heroImageAlt: ARCHITECTURAL_IMAGES.antiGraffitiPrimary.alt,
    metaTitle: 'Retail Storefront Window Film & Security | CoolVu',
    metaDescription: 'Protect retail merchandise from solar fading and secure storefront glass against smash-and-grab burglary with optical security and UV films in NJ and PA.'
  },
  {
    slug: 'schools',
    name: 'Schools & Educational Campuses',
    headline: 'Hardening campus glass while keeping classrooms open and bright.',
    subheadline: 'Protect students and faculty by delaying active threats at vulnerable entry points, and reduce classroom glare to enhance learning focus.',
    leadParagraph: 'Educational facilities must strike a critical balance: hardening perimeters against security threats while fostering bright, daylight-rich environments that support student focus and emotional well-being. CoolVu partners with school boards, private academies, and university campus architects across New Jersey and Pennsylvania to fortify entrance vestibules, ground-floor classroom glazing, and library atriums with shatter-resistant security film systems that delay intruders and meet strict safety standards.',
    architecturalProfile: 'Public K-12 school districts, private preparatory academies in the Princeton and Main Line corridors, and higher-education collegiate campuses.',
    keyChallenges: [
      {
        title: 'Vulnerable Glass Entry Vestibules',
        description: 'Main school entrances and ground-floor sidelights provide an easy target for forced breach during an active threat.'
      },
      {
        title: 'Severe Afternoon Classroom Glare',
        description: 'Direct sunlight washes out interactive smart boards and overheats perimeter classrooms, hindering student concentration.'
      },
      {
        title: 'Energy Loss Across Vast Educational Facilities',
        description: 'Vast arrays of single-pane or older dual-pane institutional glazing burden municipal school district utility budgets.'
      }
    ],
    recommendedFilms: [
      'Heavy-Gauge 8-to-14 Mil Security Film with Structural Frame Anchoring',
      'Bird-Friendly Glazing Film for Campus Green Buildings',
      'Glare & Heat Reduction Solar Window Tinting for Classrooms',
      'Antimicrobial Push-Plate Surface Protectors for Cafeterias & Gyms'
    ],
    caseHighlight: {
      title: 'Preparatory Academy Campus — Greater Princeton Region',
      clientType: 'Independent K-12 Academy',
      scope: 'Main entrance security vestibule, 64 ground-floor perimeter classroom windows, and library skylight array',
      outcome: 'Fortified all ground-floor glazing with 14-mil shatter-resistant safety film anchored with structural silicone, while lowering summer library temperatures by 11°F.'
    },
    faqs: [
      {
        question: 'Does your security film comply with state school safety and security grant guidelines?',
        answer: 'Yes. CoolVu security installations meet ASTM F1233 and GSA security requirements and qualify under New Jersey and Pennsylvania school safety grant funding programs.'
      },
      {
        question: 'Can security film be installed on internal classroom door vision panels?',
        answer: 'Yes. Vision panels on interior classroom doors are a critical vulnerability; reinforcing them with security film prevents an intruder from breaking the glass to reach the lock mechanism inside.'
      }
    ],
    heroImage: ARCHITECTURAL_IMAGES.securityPrimary.url,
    heroImageAlt: ARCHITECTURAL_IMAGES.securityPrimary.alt,
    metaTitle: 'School Security Window Film & Glazing Safety | CoolVu',
    metaDescription: 'Reinforce school entrance vestibules, classroom glazing, and campus doors against forced entry with heavy-gauge shatter-resistant safety film systems in NJ and PA.'
  },
  {
    slug: 'hospitality',
    name: 'Hospitality, Dining & Private Clubs',
    headline: 'Uncompromising guest comfort with unobstructed views.',
    subheadline: 'Eliminate unbearable heat in solariums and dining rooms, maintain scenic views, and deliver privacy in luxury guest suites and spas.',
    leadParagraph: 'In premier dining rooms, country clubs, and boutique hotels, scenery is a key part of the guest experience. Drawing thick curtains to block blinding afternoon sun ruins the ambiance and obscures scenic golf courses, gardens, or skyline vistas. CoolVu architectural films provide invisible climate defense. Solariums and veranda dining rooms stay pleasantly cool even in high summer, guest room bathrooms receive bespoke frosted privacy, and historic millwork is protected from UV bleaching.',
    architecturalProfile: 'Historic boutique hotels, private country clubs across Somerset, Mercer, and Montgomery counties, fine dining establishments, and urban hospitality suites.',
    keyChallenges: [
      {
        title: 'Unusable Perimeter Dining Tables at Sunset',
        description: 'Tables with prime window views become too hot and glaring between 4:00 PM and 7:30 PM, forcing staff to pull blinds and block the view.'
      },
      {
        title: 'Guest Suite Bathroom Privacy',
        description: 'Modern luxury bathrooms require privacy while maximizing soft daylighting and maintaining high-end aesthetics.'
      },
      {
        title: 'Fading of Heirloom Furnishings & Carpeting',
        description: 'Sunlight passing through high-ceilinged ballrooms and club lounges destroys valuable antique carpets and velvet furnishings.'
      }
    ],
    recommendedFilms: [
      'Spectrally Selective High-Light Transmission Solar Tinting',
      'Decorative Frosted & Rice Paper Finishes for Spas and Suites',
      '99.9% Museum-Grade UV Protection for Historical Lounges',
      'Architectural Surface Finishes for Bar Fronts & Casework Revitalization'
    ],
    caseHighlight: {
      title: 'Private Country Club Clubhouse — Main Line Corridor',
      clientType: 'Historic Golf & Tennis Club',
      scope: 'Main ballroom, veranda dining room (92 linear feet of west-facing glass), and pro shop displays',
      outcome: 'Eliminated radiant heat gain by 68%, allowed dinner seating along the glass without drawn blinds, and preserved historic club memorabilia.'
    },
    faqs: [
      {
        question: 'Can solar film be installed without creating a mirror look from the terrace?',
        answer: 'Yes. We specifically install low-reflectivity ceramic architectural films for hospitality clients. The glass looks clear and natural from both inside and outside.'
      },
      {
        question: 'Are privacy films durable enough for hotel spa steam rooms and showers?',
        answer: 'Yes. Our specialized moisture-resistant architectural films are designed for wet and high-humidity areas, guaranteed against peeling or discoloration.'
      }
    ],
    heroImage: ARCHITECTURAL_IMAGES.solarPrimary.url,
    heroImageAlt: ARCHITECTURAL_IMAGES.solarPrimary.alt,
    metaTitle: 'Hospitality Window Tinting & Architectural Films | CoolVu',
    metaDescription: 'Maintain panoramic views while stopping heat and glare in country club dining rooms, boutique hotels, and spas across NJ and Greater Philadelphia.'
  },
  {
    slug: 'government-institutional',
    name: 'Government & Institutional Facilities',
    headline: 'Glass is the weakest link in public architecture.',
    subheadline: 'GSA blast mitigation, perimeter security fortification, and civic building energy optimization engineered to strict government specifications.',
    leadParagraph: 'Government facilities, consulates, courthouses, and municipal utility headquarters face heightened physical security threats alongside strict mandates for energy reduction. Standard architectural glass must be fortified against explosive blast pressure, physical breaches, and environmental damage without transforming civic buildings into concrete bunkers. CoolVu engineers certified security glazing systems adhering to GSA and DoD blast criteria, backed by extensive experience across municipal and institutional properties.',
    architecturalProfile: 'Courthouses, municipal administration complexes, civic libraries, public utility control centers, and regional consulates throughout New Jersey and Pennsylvania.',
    keyChallenges: [
      {
        title: 'Blast Hazard Mitigation & Glass Fragment Containment',
        description: 'In explosive events, over 80% of secondary casualties result from airborne glass shards. Film must hold glass inside frames.'
      },
      {
        title: 'Public Sector Energy Conservation Mandates',
        description: 'State and federal guidelines require systematic reductions in building energy consumption and carbon emissions.'
      },
      {
        title: 'Secure Access & Anti-Vandalism Defense',
        description: 'Ground-floor public contact windows and council chambers require physical hardening against forced intrusion.'
      }
    ],
    recommendedFilms: [
      'GSA Level 2 & 3 Blast Mitigation Film with Wet-Glaze Structural Anchoring',
      'Heavy-Gauge Smash-and-Grab Protective Films',
      'Exterior Solar Control Films for Civic Atriums and Curtain Walls',
      'Anti-Graffiti Sacrificial Shields for Public Transit & Exterior Glazing'
    ],
    caseHighlight: {
      title: 'Municipal Justice Complex — South Jersey',
      clientType: 'County Administrative Center',
      scope: 'Ground-level security windows, court chambers, and perimeter curtain wall',
      outcome: 'Upgraded glass to meet federal blast mitigation standards, prevented forced entry vulnerabilities, and reduced summer cooling costs across four stories.'
    },
    faqs: [
      {
        question: 'Do CoolVu security films meet GSA blast mitigation criteria?',
        answer: 'Yes. Our 8-to-14 mil security films, when installed with structural silicone anchoring systems (Dow 995), meet GSA Blast Mitigation Performance Criteria Levels 1 through 3B.'
      },
      {
        question: 'Can you provide prevailing wage and municipal procurement compliance?',
        answer: 'Yes. CoolVu routinely handles municipal, county, and state projects requiring certified payroll, prevailing wage compliance, and rigorous background-cleared installation personnel.'
      }
    ],
    heroImage: ARCHITECTURAL_IMAGES.commercialGlazingPrimary.url,
    heroImageAlt: ARCHITECTURAL_IMAGES.commercialGlazingPrimary.alt,
    metaTitle: 'Government & Institutional Window Film & Blast Defense | CoolVu',
    metaDescription: 'GSA blast-mitigation security films, forced-entry defense, and commercial energy reduction for courthouses, municipal centers, and civic buildings in NJ and PA.'
  }
];
