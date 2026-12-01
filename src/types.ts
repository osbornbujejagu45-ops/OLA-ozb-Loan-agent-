export type Language = 'en' | 'sw';

export type PageRoute =
  | 'home'
  | 'about'
  | 'services'
  | 'opportunities'
  | 'how-it-works'
  | 'education'
  | 'blog'
  | 'contact'
  | 'apply'
  | 'privacy';

export type BlogCategoryId =
  | 'all'
  | 'understanding-loans'
  | 'business-financing'
  | 'employee-loans'
  | 'car-importation'
  | 'import-duty'
  | 'sme-education'
  | 'financial-planning';

export interface Article {
  id: string;
  slug: string;
  category: Exclude<BlogCategoryId, 'all'>;
  date: string;
  readTimeMinutes: number;
  image: string;
  en: {
    title: string;
    summary: string;
    paragraphs: string[];
    keyTakeaways: string[];
  };
  sw: {
    title: string;
    summary: string;
    paragraphs: string[];
    keyTakeaways: string[];
  };
}

export interface InquiryFormData {
  fullName: string;
  phone: string;
  email: string;
  region: string;
  financingType: string;
  amountRequested: string;
  employmentStatus: string;
  explanation: string;
  preferredContact: string;
  consent: boolean;
}

export interface InquirySuccessResponse {
  ok: true;
  referenceId: string;
  createdAt: string;
  forwardedToWebhook: boolean;
  storageMode: 'server_and_webhook' | 'server_local_log';
}
