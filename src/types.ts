export type PageRoute =
  | { type: 'home' }
  | { type: 'residential' }
  | { type: 'commercial' }
  | { type: 'about' }
  | { type: 'contact' }
  | { type: 'product'; slug: string }
  | { type: 'industry'; slug: string }
  | { type: 'city'; slug: string }
  | { type: 'service-area' };

export interface FAQItem {
  question: string;
  answer: string;
}

export interface PerformanceSpec {
  metric: string;
  range: string;
  detail: string;
}

export interface ProductData {
  slug: string;
  name: string;
  searchTitle: string; // "Window Tinting" keyword consumer focus unless security
  shortDescription: string;
  heroHeadline: string;
  heroSubheadline: string;
  leadParagraph: string;
  problemStatement: {
    title: string;
    description: string;
    bulletPoints: string[];
  };
  audienceProfile: {
    title: string;
    description: string;
    typicalProperties: string[];
  };
  performanceSpecs: PerformanceSpec[];
  craftProcess: {
    title: string;
    steps: { name: string; detail: string }[];
  };
  faqs: FAQItem[];
  heroImage: string;
  heroImageAlt: string;
  detailImage: string;
  detailImageAlt: string;
  isConsumerTinting: boolean; // false for security / commercial glazing
  metaTitle: string;
  metaDescription: string;
}

export interface IndustryData {
  slug: string;
  name: string;
  headline: string;
  subheadline: string;
  leadParagraph: string;
  architecturalProfile: string;
  keyChallenges: { title: string; description: string }[];
  recommendedFilms: string[];
  caseHighlight: {
    title: string;
    clientType: string;
    scope: string;
    outcome: string;
  };
  faqs: FAQItem[];
  heroImage: string;
  heroImageAlt: string;
  metaTitle: string;
  metaDescription: string;
}

export interface CityData {
  slug: string;
  name: string;
  state: 'NJ' | 'PA';
  subregion: 'Central New Jersey' | 'South Jersey' | 'Philadelphia Suburbs & Metro';
  titlePattern: string; // "Window Tinting in Princeton, NJ"
  heroHeadline: string;
  leadParagraph: string;
  architecturalContext: string;
  surroundingCommunitiesProse: string;
  residentialCommercialFocus: 'predominantly-residential' | 'predominantly-commercial' | 'balanced-estate-commercial';
  primaryApplications: string[];
  localProjectProfile: {
    type: string;
    context: string;
    filmSystem: string;
    result: string;
  };
  faqs: FAQItem[];
  heroImage: string;
  heroImageAlt: string;
  metaTitle: string;
  metaDescription: string;
}

export interface EstimateFormData {
  fullName: string;
  email: string;
  phone: string;
  propertyType: 'Residential Estate' | 'Commercial Office' | 'Retail / Storefront' | 'Healthcare / Clinical' | 'Educational / Institutional' | 'Other';
  cityLocation: string;
  estimatedGlassArea: string;
  filmInterest: string[];
  projectTimeline: string;
  message: string;
}
