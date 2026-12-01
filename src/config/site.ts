export interface SocialChannelConfig {
  id: string;
  label: string;
  /**
   * Set to the official full profile URL (e.g., "https://instagram.com/yourhandle")
   * once verified. Leave as null until the official account URL is confirmed.
   */
  url: string | null;
}

export const SITE_CONFIG = {
  businessName: 'OLA – OZB Loan Agent',
  shortBrand: 'OLA',
  subBrand: 'OZB Loan Agent',
  whatsappNumberDisplay: '+255 602 610 585',
  whatsappNumberRaw: '255602610585',
  whatsappUrl: 'https://wa.me/255602610585',
  /**
   * Replace with your official business email address when provisioned.
   * Keep isEmailPlaceholder as true until an active inbox is connected.
   */
  emailPlaceholder: 'inquiries@ola-ozbloanagent.co.tz',
  isEmailPlaceholder: true,
  illustrativeRange: {
    minTzs: 1_000_000,
    maxTzs: 1_000_000_000,
    minFormatted: 'TSh 1,000,000',
    maxFormatted: 'TSh 1,000,000,000',
  },
  images: {
    hero: '/src/assets/images/hero_tanzania_fintech_1796131487762.jpg',
    businessSme: '/src/assets/images/service_business_sme_1796131486089.jpg',
    carImport: '/src/assets/images/service_car_import_1796131486241.jpg',
    portCargo: '/src/assets/images/service_port_cargo_1796131486951.jpg',
    financialPlanning: '/src/assets/images/blog_financial_planning_1796131487028.jpg',
  },
  socialChannels: [
    { id: 'facebook', label: 'Facebook', url: null },
    { id: 'instagram', label: 'Instagram', url: null },
    { id: 'tiktok', label: 'TikTok', url: null },
    { id: 'youtube', label: 'YouTube', url: null },
    { id: 'linkedin', label: 'LinkedIn', url: null },
    { id: 'x', label: 'X (Twitter)', url: null },
    { id: 'jamiiforums', label: 'JamiiForums', url: null },
  ] as SocialChannelConfig[],
  tanzaniaRegions: [
    'Dar es Salaam',
    'Arusha',
    'Mwanza',
    'Dodoma',
    'Mbeya',
    'Morogoro',
    'Tanga',
    'Kilimanjaro',
    'Zanzibar',
    'Iringa',
    'Mtwara',
    'Kagera',
    'Tabora',
    'Shinyanga',
    'Mara',
    'Kigoma',
    'Ruvuma',
    'Manyara',
    'Pwani',
    'Singida',
    'Lindi',
    'Rukwa',
    'Njombe',
    'Geita',
    'Simiyu',
    'Songwe',
    'Katavi',
    'Other / Outside Tanzania',
  ],
};
