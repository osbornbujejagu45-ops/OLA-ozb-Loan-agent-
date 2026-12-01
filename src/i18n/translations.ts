import type { Language, PageRoute } from '../types';

export const ROUTE_SEO: Record<
  Language,
  Record<PageRoute, { title: string; description: string }>
> = {
  en: {
    home: {
      title: 'OLA – OZB Loan Agent | Your Bridge to Financing Opportunities',
      description:
        'Independent loan marketing and facilitation in Tanzania. Explore business, employee, vehicle importation, port clearance, and SME financing opportunities.',
    },
    about: {
      title: 'About OLA – OZB Loan Agent | Mission, Vision & Facilitation Model',
      description:
        'Learn how OLA operates as an independent loan marketing and facilitation agent connecting individuals and businesses in Tanzania with suitable lending institutions.',
    },
    services: {
      title: 'Our Services | OLA – OZB Loan Agent Tanzania',
      description:
        'Business loans, employee loan guidance, car importation financing, import duty and port clearance financing, SME financing, and financial education.',
    },
    opportunities: {
      title: 'Loan Opportunities (TSh 1M – 1B) | OLA – OZB Loan Agent',
      description:
        'Explore illustrative financing opportunities ranging from TSh 1,000,000 to TSh 1,000,000,000 across Tanzania, subject to lender eligibility and assessment.',
    },
    'how-it-works': {
      title: 'How It Works | 5-Step Loan Facilitation Process | OLA',
      description:
        'See how OLA guides you in five structured steps from identifying a financing need to preparing information for evaluation by lending institutions.',
    },
    education: {
      title: 'Financial Education & FAQs | OLA – OZB Loan Agent',
      description:
        'Understand loan fundamentals, lender assessment criteria, transparent service terms, and answers to frequently asked questions about OLA.',
    },
    blog: {
      title: 'Financial Education Blog | OLA – OZB Loan Agent',
      description:
        'Practical articles on business financing, employee loans, vehicle importation, port clearance, SME readiness, and personal financial planning in Tanzania.',
    },
    contact: {
      title: 'Contact Us | OLA – OZB Loan Agent (+255 602 610 585)',
      description:
        'Reach OLA – OZB Loan Agent via WhatsApp on +255 602 610 585 or submit a customer financing inquiry online.',
    },
    apply: {
      title: 'Apply / Make an Inquiry | OLA – OZB Loan Agent',
      description:
        'Submit a secure financing inquiry to OLA – OZB Loan Agent. No passwords, PINs, or bank login credentials are ever requested.',
    },
    privacy: {
      title: 'Privacy Policy & Trust Disclosures | OLA – OZB Loan Agent',
      description:
        'Read how OLA collects, uses, and protects your customer inquiry details and review our independent facilitation disclosures.',
    },
  },
  sw: {
    home: {
      title: 'OLA – OZB Loan Agent | Daraja Lako la Fursa za Mikopo Tanzania',
      description:
        'Wakala huru wa masoko na uwezeshaji wa mikopo Tanzania. Gundua fursa za mikopo ya biashara, waajiriwa, uagizaji magari, forodha na SME.',
    },
    about: {
      title: 'Kuhusu OLA – OZB Loan Agent | Dhamira, Maono na Maadili',
      description:
        'Fahamu mfumo huru wa OLA wa uwezeshaji na elimu ya mikopo unaowaunganisha watu binafsi na biashara Tanzania na taasisi zinazotoa mikopo.',
    },
    services: {
      title: 'Huduma Zetu | OLA – OZB Loan Agent Tanzania',
      description:
        'Uwezeshaji wa mikopo ya biashara, fursa za mikopo ya waajiriwa, ufadhili wa uagizaji magari, ushuru wa bandari, SME na elimu ya kifedha.',
    },
    opportunities: {
      title: 'Fursa za Mikopo (TSh 1M – 1B) | OLA – OZB Loan Agent',
      description:
        'Angalia wigo wa mfano wa fursa za ufadhili kuanzia TSh 1,000,000 hadi TSh 1,000,000,000 kulingana na vigezo vya mkopeshaji.',
    },
    'how-it-works': {
      title: 'Jinsi Inavyofanya Kazi | Hatua 5 za OLA',
      description:
        'Elewa hatua tano za jinsi OLA inavyokuelekeza kuanzia kutambua hitaji la ufadhili hadi kuwasilisha maombi kwa taasisi ya mikopo.',
    },
    education: {
      title: 'Elimu ya Kifedha na Maswali | OLA – OZB Loan Agent',
      description:
        'Jifunze misingi ya mikopo, vigezo vya wakopeshaji, uwazi wa masharti na majibu ya maswali yanayoulizwa mara kwa mara.',
    },
    blog: {
      title: 'Blogu ya Elimu ya Kifedha | OLA – OZB Loan Agent',
      description:
        'Makala za vitendo kuhusu mikopo ya biashara, waajiriwa, uagizaji magari, ushuru wa forodha, SME na mipango ya kifedha Tanzania.',
    },
    contact: {
      title: 'Wasiliana Nasi | OLA – OZB Loan Agent (+255 602 610 585)',
      description:
        'Wasiliana na OLA – OZB Loan Agent kupitia WhatsApp +255 602 610 585 au tuma maulizo ya ufadhili mtandaoni.',
    },
    apply: {
      title: 'Omba / Tuma Maulizo | OLA – OZB Loan Agent',
      description:
        'Tuma maulizo ya ufadhili kwa OLA – OZB Loan Agent. Hatuhitaji nywila, PIN wala taarifa za siri za benki.',
    },
    privacy: {
      title: 'Sera ya Faragha na Uwazi | OLA – OZB Loan Agent',
      description:
        'Soma jinsi OLA inavyokusanya, kutumia na kulinda taarifa za maulizo yako pamoja na maelezo muhimu ya kisheria.',
    },
  },
};

export interface Translations {
  brand: {
    fullName: string;
    tagline: string;
    regionNote: string;
  };
  nav: {
    home: string;
    about: string;
    services: string;
    opportunities: string;
    howItWorks: string;
    education: string;
    blog: string;
    contact: string;
    applyCta: string;
    menuOpen: string;
    menuClose: string;
  };
  disclaimer: {
    label: string;
    text: string;
    short: string;
  };
  hero: {
    kicker: string;
    headline: string;
    supporting: string;
    primaryCta: string;
    whatsappCta: string;
    highlights: Array<{ label: string; value: string; note: string }>;
  };
  homeSections: {
    servicesKicker: string;
    servicesTitle: string;
    servicesSubtitle: string;
    viewAllServices: string;
    opportunitiesKicker: string;
    opportunitiesTitle: string;
    opportunitiesSubtitle: string;
    rangeLabel: string;
    rangeValue: string;
    rangeFootnote: string;
    exploreOpportunitiesCta: string;
    whoWeServeKicker: string;
    whoWeServeTitle: string;
    whoWeServeItems: Array<{ title: string; description: string }>;
    processKicker: string;
    processTitle: string;
    processSubtitle: string;
    learnProcessCta: string;
    whyOlaKicker: string;
    whyOlaTitle: string;
    whyOlaItems: Array<{ title: string; description: string }>;
    blogKicker: string;
    blogTitle: string;
    blogSubtitle: string;
    viewAllArticles: string;
    ctaKicker: string;
    ctaTitle: string;
    ctaBody: string;
    ctaApplyBtn: string;
    ctaWhatsappBtn: string;
  };
  about: {
    kicker: string;
    title: string;
    lead: string;
    modelTitle: string;
    modelParagraphs: string[];
    whatWeDoTitle: string;
    whatWeDoList: string[];
    whatWeDoNotTitle: string;
    whatWeDoNotList: string[];
    missionLabel: string;
    missionText: string;
    visionLabel: string;
    visionText: string;
    valuesTitle: string;
    valuesSubtitle: string;
    values: Array<{ name: string; description: string }>;
    expansionTitle: string;
    expansionText: string;
  };
  servicesPage: {
    kicker: string;
    title: string;
    subtitle: string;
    purposeLabel: string;
    assistanceLabel: string;
    inquireServiceBtn: string;
    services: Array<{
      code: string;
      id: string;
      title: string;
      purpose: string;
      howOlaAssists: string;
      typicalPreparation: string;
      imageKey: 'businessSme' | 'carImport' | 'portCargo' | 'financialPlanning';
    }>;
  };
  opportunitiesPage: {
    kicker: string;
    title: string;
    subtitle: string;
    rangeTitle: string;
    rangeAmount: string;
    rangeCaveat: string;
    categoriesTitle: string;
    categories: Array<{
      id: string;
      title: string;
      summary: string;
      typicalRange: string;
      audience: string;
      readinessFocus: string;
    }>;
    explorerTitle: string;
    explorerSubtitle: string;
    explorerCategoryLabel: string;
    explorerAmountLabel: string;
    explorerResultTitle: string;
    explorerDisclaimer: string;
    inquireCategoryBtn: string;
  };
  howItWorksPage: {
    kicker: string;
    title: string;
    subtitle: string;
    steps: Array<{
      stepNumber: string;
      title: string;
      description: string;
      detail: string;
    }>;
    decisionNoticeTitle: string;
    decisionNoticeText: string;
    checklistTitle: string;
    checklistSubtitle: string;
    checklistItems: string[];
    securityWarning: string;
    startInquiryBtn: string;
  };
  educationPage: {
    kicker: string;
    title: string;
    subtitle: string;
    pillarsTitle: string;
    pillars: Array<{ title: string; summary: string; actionLabel: string }>;
    faqKicker: string;
    faqTitle: string;
    faqSubtitle: string;
    faqs: Array<{ question: string; answer: string }>;
  };
  blogPage: {
    kicker: string;
    title: string;
    subtitle: string;
    allCategories: string;
    categories: Record<
      | 'understanding-loans'
      | 'business-financing'
      | 'employee-loans'
      | 'car-importation'
      | 'import-duty'
      | 'sme-education'
      | 'financial-planning',
      string
    >;
    readMore: string;
    backToBlog: string;
    minRead: string;
    keyTakeawaysTitle: string;
    articleCtaTitle: string;
    articleCtaText: string;
    articleCtaBtn: string;
    extensibilityNote: string;
    emptyCategory: string;
  };
  contactPage: {
    kicker: string;
    title: string;
    subtitle: string;
    directChannelsTitle: string;
    whatsappLabel: string;
    whatsappDesc: string;
    whatsappBtn: string;
    emailLabel: string;
    emailPlaceholderNotice: string;
    emailBtn: string;
    socialTitle: string;
    socialSubtitle: string;
    socialPendingLabel: string;
    inquirySectionTitle: string;
    inquirySectionSubtitle: string;
  };
  inquiryForm: {
    title: string;
    subtitle: string;
    securityBanner: string;
    fields: {
      fullName: { label: string; placeholder: string };
      phone: { label: string; placeholder: string };
      email: { label: string; placeholder: string; optional: string };
      region: { label: string; placeholder: string };
      financingType: { label: string; placeholder: string };
      amountRequested: { label: string; placeholder: string };
      employmentStatus: { label: string; placeholder: string };
      explanation: { label: string; placeholder: string };
      preferredContact: { label: string };
      consent: { label: string; privacyLink: string };
    };
    financingOptions: string[];
    employmentOptions: string[];
    contactMethods: string[];
    submitBtn: string;
    submittingBtn: string;
    validationErrors: {
      fullName: string;
      phone: string;
      email: string;
      region: string;
      financingType: string;
      amountRequested: string;
      employmentStatus: string;
      explanation: string;
      preferredContact: string;
      consent: string;
    };
    serverErrorFallback: string;
    confirmation: {
      title: string;
      subtitle: string;
      referenceLabel: string;
      storageNoteLocal: string;
      storageNoteWebhook: string;
      whatsappFollowUpBtn: string;
      newInquiryBtn: string;
      summaryTitle: string;
    };
  };
  privacyPage: {
    kicker: string;
    title: string;
    lastUpdated: string;
    sections: Array<{ heading: string; body: string[] }>;
  };
  footer: {
    description: string;
    navigationTitle: string;
    servicesTitle: string;
    contactTitle: string;
    privacyPolicy: string;
    applyInquiry: string;
    emailNotice: string;
    copyright: string;
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  en: {
    brand: {
      fullName: 'OLA – OZB Loan Agent',
      tagline: 'Your Bridge to Financing Opportunities.',
      regionNote: 'Serving Individuals & Businesses Across Tanzania',
    },
    nav: {
      home: 'Home',
      about: 'About OLA',
      services: 'Our Services',
      opportunities: 'Loan Opportunities',
      howItWorks: 'How It Works',
      education: 'Financial Education',
      blog: 'Blog',
      contact: 'Contact Us',
      applyCta: 'APPLY / MAKE AN INQUIRY',
      menuOpen: 'Open navigation menu',
      menuClose: 'Close navigation menu',
    },
    disclaimer: {
      label: 'Important Legal & Trust Disclosure',
      text: 'OLA – OZB Loan Agent is an independent loan marketing and facilitation service. OLA is not a bank or direct lender. Loan approval, interest rates, repayment terms and disbursement are determined solely by the respective lending institutions. Financing opportunities are subject to eligibility and lender assessment.',
      short:
        'Independent loan marketing and facilitation service. Not a bank or direct lender. All lending decisions rest solely with lending institutions.',
    },
    hero: {
      kicker: 'Independent Loan Marketing & Financial Facilitation · Tanzania',
      headline: 'Unlock Financing Opportunities with OLA.',
      supporting:
        'Your trusted guide to financing opportunities for individuals and businesses across Tanzania. We help you explore suitable financing options and navigate the loan application journey.',
      primaryCta: 'Explore Loan Opportunities',
      whatsappCta: 'Talk to OLA on WhatsApp',
      highlights: [
        {
          label: 'Illustrative Opportunity Range',
          value: 'TSh 1M – 1B',
          note: 'Subject to lender products & eligibility',
        },
        {
          label: 'Facilitation Categories',
          value: '6 Core Areas',
          note: 'Business, Employee, Vehicle, Port & SME',
        },
        {
          label: 'Coverage',
          value: 'All Tanzania',
          note: 'Dar es Salaam & nationwide regions',
        },
        {
          label: 'Direct Advisory Line',
          value: '+255 602 610 585',
          note: 'WhatsApp & structured inquiry support',
        },
      ],
    },
    homeSections: {
      servicesKicker: 'Our Facilitation Services',
      servicesTitle: 'Structured Guidance Across Six Core Financing Areas',
      servicesSubtitle:
        'We simplify complex lender requirements so you know what to prepare, which institutions fit your profile, and how to proceed with confidence.',
      viewAllServices: 'Explore All Six Services',
      opportunitiesKicker: 'Financing Opportunities',
      opportunitiesTitle: 'Tailored Paths from Working Capital to Port Clearance',
      opportunitiesSubtitle:
        'Whether expanding an enterprise, clearing imported cargo at Dar es Salaam port, or exploring personal employee loans, OLA helps you evaluate viable options.',
      rangeLabel: 'Illustrative Financing Opportunity Range',
      rangeValue: 'TSh 1,000,000 – TSh 1,000,000,000',
      rangeFootnote:
        'Indicative range only; actual loan amounts, interest rates, and terms depend strictly on individual lender eligibility assessments.',
      exploreOpportunitiesCta: 'View All Loan Opportunities',
      whoWeServeKicker: 'Who We Serve',
      whoWeServeTitle: 'Built for Tanzanian Professionals, Importers & Enterprises',
      whoWeServeItems: [
        {
          title: 'Established & Growing Businesses',
          description:
            'Registered companies seeking working capital, trade expansion, or structured asset finance from institutional lenders.',
        },
        {
          title: 'Salaried Employees',
          description:
            'Public and private sector employees looking to understand payroll-backed or personal institutional lending criteria.',
        },
        {
          title: 'Vehicle & Cargo Importers',
          description:
            'Individuals and dealers navigating vehicle importation financing, customs duty, and port clearance timelines.',
        },
        {
          title: 'Small & Medium Enterprises (SMEs)',
          description:
            'Merchants, contractors, and service providers preparing documentation to qualify for formal SME credit lines.',
        },
      ],
      processKicker: 'How OLA Works',
      processTitle: 'Five Clear Steps from Need to Institutional Evaluation',
      processSubtitle:
        'Every step is transparent. OLA prepares and guides you; the lending institution independently evaluates and makes the final credit decision.',
      learnProcessCta: 'See Full Process & Readiness Checklist',
      whyOlaKicker: 'Why Customers Choose OLA',
      whyOlaTitle: 'Independent Guidance Grounded in Integrity & Clarity',
      whyOlaItems: [
        {
          title: 'Independent Perspective',
          description:
            'We are not tied to a single product pitch. We focus on matching your financing objective with appropriate institutional criteria.',
        },
        {
          title: 'Clear Requirement Mapping',
          description:
            'Avoid wasted trips and incomplete files. Understand documentation, collateral expectations, and cashflow records upfront.',
        },
        {
          title: 'Tanzania Market Context',
          description:
            'Practical familiarity with local business registration, TRA tax clearance context, port duty timelines, and regional coverage.',
        },
        {
          title: 'Education-First Approach',
          description:
            'We explain loan structures, repayment responsibilities, and risk considerations plainly before you submit any formal application.',
        },
      ],
      blogKicker: 'Financial Education & Insights',
      blogTitle: 'Latest Practical Guides for Borrowers',
      blogSubtitle:
        'Bilingual educational resources to help you make informed borrowing and business financing decisions.',
      viewAllArticles: 'Browse All Articles',
      ctaKicker: 'Start Your Journey',
      ctaTitle: 'Ready to Explore Suitable Financing Options?',
      ctaBody:
        'Share your financing objective with OLA – OZB Loan Agent. Our team will review your inquiry and guide you on relevant opportunities and preparation steps.',
      ctaApplyBtn: 'APPLY / MAKE AN INQUIRY',
      ctaWhatsappBtn: 'Chat on WhatsApp',
    },
    about: {
      kicker: 'About OLA – OZB Loan Agent',
      title: 'Your Bridge to Financing Opportunities Across Tanzania',
      lead: 'OLA – OZB Loan Agent is an independent loan marketing and facilitation service dedicated to closing the information gap between borrowers and formal lending institutions.',
      modelTitle: 'Understanding Our Independent Facilitation Model',
      modelParagraphs: [
        'Many qualified individuals and viable Tanzanian businesses struggle to access financing not because opportunities do not exist, but because lender requirements, documentation standards, and product criteria vary widely across institutions.',
        'OLA acts as an independent bridge. We do not accept deposits, issue loans from our own balance sheet, or make credit approval decisions. Instead, we educate customers, clarify financing needs, identify potentially suitable institutional options, and assist with organized application readiness.',
      ],
      whatWeDoTitle: 'How OLA Supports You',
      whatWeDoList: [
        'Explains financing categories and typical institutional eligibility criteria in plain language.',
        'Assesses your stated financing objective to identify potentially suitable lender categories.',
        'Guides you on organizing business, employment, or importation records prior to formal submission.',
        'Facilitates introductions and navigation through the loan application journey.',
      ],
      whatWeDoNotTitle: 'Important Boundaries',
      whatWeDoNotList: [
        'OLA is not a bank, microfinance institution, or direct money lender.',
        'OLA does not guarantee loan approval, interest rates, or disbursement timelines.',
        'OLA never asks for your bank login details, mobile money PINs, or account passwords.',
        'Final credit evaluation, pricing, and disbursement decisions rest solely with the lending institution.',
      ],
      missionLabel: 'Our Mission',
      missionText:
        'To simplify access to financing opportunities by educating, guiding and connecting individuals and businesses with suitable lending institutions.',
      visionLabel: 'Our Vision',
      visionText:
        'To become a trusted African financial services facilitation brand that bridges the gap between borrowers and lending institutions through technology, education and innovation.',
      valuesTitle: 'Our Core Values',
      valuesSubtitle: 'Six principles governing every customer interaction and lender introduction.',
      values: [
        {
          name: 'Integrity',
          description:
            'We represent lender opportunities honestly, protect customer information, and never make false approval promises.',
        },
        {
          name: 'Transparency',
          description:
            'We communicate our role, process steps, and any applicable service terms clearly from the very first conversation.',
        },
        {
          name: 'Professionalism',
          description:
            'We uphold disciplined standards in documentation guidance, responsiveness, and respectful conduct across Tanzania.',
        },
        {
          name: 'Customer Focus',
          description:
            'Every inquiry is evaluated around the customer’s real financing goal, repayment capacity, and timeline.',
        },
        {
          name: 'Innovation',
          description:
            'We use accessible digital channels, bilingual resources, and streamlined inquiry workflows to reach clients anywhere.',
        },
        {
          name: 'Financial Education',
          description:
            'Informed borrowers build stronger businesses. Education sits at the center of our facilitation model.',
        },
      ],
      expansionTitle: 'Rooted in Tanzania, Built for Africa',
      expansionText:
        'While our initial operations focus on serving individuals, importers, employees, and SMEs across Tanzania, OLA’s structured digital education and facilitation framework is designed to scale across East Africa and the broader continent.',
    },
    servicesPage: {
      kicker: 'Our Services',
      title: 'Comprehensive Loan Marketing & Facilitation Services',
      subtitle:
        'Explore how OLA guides individuals and enterprises across six specialized financing categories. All facilitation is subject to institutional lender assessment.',
      purposeLabel: 'Purpose of This Service',
      assistanceLabel: 'How OLA Assists You',
      inquireServiceBtn: 'Make an Inquiry for This Service',
      services: [
        {
          code: 'A',
          id: 'Business Loan Facilitation',
          title: 'Business Loan Facilitation',
          purpose:
            'Supports registered enterprises seeking structured capital for expansion, inventory procurement, contract execution, equipment acquisition, or operational liquidity.',
          howOlaAssists:
            'OLA reviews your business profile and capital objective, explains institutional documentation norms (such as registration records, bank statements, and financial summaries), and connects you with potentially suitable business lending options.',
          typicalPreparation: 'Business registration, TIN/tax compliance records, bank transaction history, purpose summary.',
          imageKey: 'businessSme',
        },
        {
          code: 'B',
          id: 'Employee Loan Opportunities',
          title: 'Employee Loan Opportunities',
          purpose:
            'Helps salaried public and private sector employees explore personal, education, medical, housing-related, or emergency financing options offered by lending institutions.',
          howOlaAssists:
            'We clarify typical lender criteria—such as employment confirmation, net pay affordability ratios, and employer check-off or bank salary routing requirements—so you understand viable options before applying.',
          typicalPreparation: 'Employment letter, recent payslips, national identification, salary account statements.',
          imageKey: 'financialPlanning',
        },
        {
          code: 'C',
          id: 'Car Importation Financing',
          title: 'Car Importation Financing',
          purpose:
            'Assists individuals and commercial fleet buyers looking to finance the purchase and shipment of imported personal or business vehicles into Tanzania.',
          howOlaAssists:
            'OLA helps you understand asset-backed financing structures, pro-forma invoice requirements, equity contribution expectations, and insurance conditions commonly assessed by vehicle financing lenders.',
          typicalPreparation: 'Pro-forma invoice, vehicle specifications, proof of income or business cashflow, deposit readiness.',
          imageKey: 'carImport',
        },
        {
          code: 'D',
          id: 'Import Duty and Port Clearance Financing',
          title: 'Import Duty and Port Clearance Financing',
          purpose:
            'Addresses time-sensitive liquidity needs for importers facing customs duty, port storage charges, and clearing obligations for arriving cargo or vehicles.',
          howOlaAssists:
            'Because port demurrage escalates quickly, OLA helps importers organize Bill of Lading, TRA assessment notices, and clearing agent documentation promptly to explore short-term institutional clearance financing.',
          typicalPreparation: 'Bill of Lading, customs assessment notice, clearing agent details, repayment source proof.',
          imageKey: 'portCargo',
        },
        {
          code: 'E',
          id: 'SME Financing',
          title: 'SME Financing',
          purpose:
            'Tailored for small and medium enterprises—retailers, wholesalers, agribusinesses, and service providers—seeking accessible working capital to bridge cashflow cycles.',
          howOlaAssists:
            'OLA helps SME founders translate daily sales and operations into clear lender-ready profiles, identifies SME-friendly institutional programs, and guides applicants through step-by-step preparation.',
          typicalPreparation: 'Business licence, sales/purchase records, mobile or bank statements, owner identification.',
          imageKey: 'businessSme',
        },
        {
          code: 'F',
          id: 'Financial Education and Loan Guidance',
          title: 'Financial Education and Loan Guidance',
          purpose:
            'Empowers prospective borrowers with practical knowledge on interest structures, total cost of borrowing, debt-to-income balance, and lender evaluation standards.',
          howOlaAssists:
            'Through one-on-one inquiry guidance and bilingual educational articles, OLA ensures customers understand both the opportunity and the obligation of any loan before committing.',
          typicalPreparation: 'No formal documents needed to start—simply share your questions or financing goals.',
          imageKey: 'financialPlanning',
        },
      ],
    },
    opportunitiesPage: {
      kicker: 'Financing Opportunities',
      title: 'Explore Potential Lending Categories in Tanzania',
      subtitle:
        'OLA connects qualified inquiries with institutional financing channels across five primary categories. Every application is independently assessed by the respective lender.',
      rangeTitle: 'Illustrative Financing Opportunity Range',
      rangeAmount: 'TSh 1,000,000 to TSh 1,000,000,000',
      rangeCaveat:
        'Illustrative range only, subject to individual lender products, collateral or cashflow eligibility, and formal credit assessment. OLA does not guarantee loan approval, interest rates, or disbursement.',
      categoriesTitle: 'Potential Financing Categories',
      categories: [
        {
          id: 'Business Loan Facilitation',
          title: 'Business Financing',
          summary:
            'Working capital, inventory restocking, contract financing, and expansion facilities for established enterprises.',
          typicalRange: 'TSh 10,000,000 – TSh 1,000,000,000',
          audience: 'Registered companies, established traders & corporate entities',
          readinessFocus: 'Financial statements, bank turnover, tax compliance & collateral/guarantees',
        },
        {
          id: 'Employee Loan Opportunities',
          title: 'Personal & Employee Financing',
          summary:
            'Structured personal credit options aligned with verifiable monthly salary and employer standing.',
          typicalRange: 'TSh 1,000,000 – TSh 150,000,000',
          audience: 'Confirmed salaried employees (public & private sectors)',
          readinessFocus: 'Employment contract, recent payslips & salary bank statements',
        },
        {
          id: 'Car Importation Financing',
          title: 'Vehicle Importation Financing',
          summary:
            'Asset-backed financing paths for importing passenger cars, commercial vans, or operational fleet vehicles.',
          typicalRange: 'TSh 15,000,000 – TSh 300,000,000',
          audience: 'Salaried professionals, executives & commercial transport operators',
          readinessFocus: 'Pro-forma invoice, contribution readiness & comprehensive insurance alignment',
        },
        {
          id: 'Import Duty and Port Clearance Financing',
          title: 'Import Duty Financing',
          summary:
            'Focused short-term facilitation to settle customs assessments and clear goods or vehicles through Tanzanian ports.',
          typicalRange: 'TSh 5,000,000 – TSh 400,000,000',
          audience: 'Active importers, clearing partners & commercial consignees',
          readinessFocus: 'Bill of Lading, TRA duty assessment & verifiable exit/repayment plan',
        },
        {
          id: 'SME Financing',
          title: 'SME Financing',
          summary:
            'Growth and working capital bridges designed for small and medium businesses scaling operations.',
          typicalRange: 'TSh 1,000,000 – TSh 250,000,000',
          audience: 'SMEs, retail traders, distributors & local contractors',
          readinessFocus: 'Business licence, consistent transaction logs & cashflow visibility',
        },
      ],
      explorerTitle: 'Educational Financing Readiness Explorer',
      explorerSubtitle:
        'Select a category and illustrative target amount to review typical institutional readiness considerations before speaking with OLA.',
      explorerCategoryLabel: 'Financing Category',
      explorerAmountLabel: 'Illustrative Target Amount (TSh)',
      explorerResultTitle: 'Typical Institutional Readiness Focus',
      explorerDisclaimer:
        'Educational guide only. Selecting an amount here is not a loan application, pre-approval, or rate quote.',
      inquireCategoryBtn: 'Inquire About This Category',
    },
    howItWorksPage: {
      kicker: 'The Facilitation Process',
      title: 'How OLA Works in Five Clear Steps',
      subtitle:
        'From initial clarity to institutional submission, our structured process keeps you informed at every stage.',
      steps: [
        {
          stepNumber: '01',
          title: 'Customer identifies a financing need',
          description:
            'You determine your objective—whether scaling business inventory, securing an employee facility, importing a vehicle, or clearing port cargo.',
          detail: 'Clarity on the purpose and approximate amount helps frame the right lender search.',
        },
        {
          stepNumber: '02',
          title: 'Customer contacts OLA or submits an inquiry',
          description:
            'You reach out via our online inquiry form or directly through WhatsApp (+255 602 610 585) with basic, non-sensitive background details.',
          detail: 'No account passwords, bank logins, or PINs are ever requested.',
        },
        {
          stepNumber: '03',
          title: 'OLA assesses the customer’s financing needs and provides guidance',
          description:
            'Our team reviews your stated purpose, employment or business profile, and timeline to provide practical educational guidance.',
          detail: 'We highlight strengths and any documentation gaps early.',
        },
        {
          stepNumber: '04',
          title: 'OLA helps identify potentially suitable lender opportunities and explains the application requirements',
          description:
            'We outline institutional options aligned with your category and walk you through required forms, records, and eligibility criteria.',
          detail: 'Any applicable facilitation terms are communicated transparently upfront.',
        },
        {
          stepNumber: '05',
          title: 'Customer proceeds with the relevant lender, which evaluates and decides on the application',
          description:
            'You submit your formal application to the lending institution, which independently conducts credit checks, sets terms, and makes the final lending decision.',
          detail: 'All approvals, interest rates, and disbursements remain strictly the lender’s decision.',
        },
      ],
      decisionNoticeTitle: 'Final Credit Decisions Rest Solely with the Lending Institution',
      decisionNoticeText:
        'OLA does not underwrite, approve, or disburse funds. Every bank or financial institution applies its own independent credit policy, risk scoring, interest schedule, and verification checks before issuing a final offer.',
      checklistTitle: 'General Readiness Checklist',
      checklistSubtitle:
        'Depending on your financing category, lending institutions commonly review items such as:',
      checklistItems: [
        'Valid national identification (NIDA) or passport.',
        'Clear statement of financing purpose and estimated amount required.',
        'For employees: Employment confirmation letter and recent payslips.',
        'For businesses & SMEs: Business registration/licence, TIN, and bank or mobile business statements.',
        'For importers: Pro-forma invoice, Bill of Lading, or customs assessment notice.',
      ],
      securityWarning:
        'Security reminder: Never share your banking passwords, PINs, OTP codes, or mobile money PINs with anyone—including agents.',
      startInquiryBtn: 'Start Step 2: Submit an Inquiry',
    },
    educationPage: {
      kicker: 'Financial Education & Knowledge Hub',
      title: 'Borrowing Smarter Through Clear Financial Education',
      subtitle:
        'Understanding how lenders evaluate applications empowers you to prepare stronger files and choose financing that fits your true repayment capacity.',
      pillarsTitle: 'Core Financial Education Topics',
      pillars: [
        {
          title: 'Understanding Total Cost of Borrowing',
          summary:
            'Look beyond headline monthly rates—factor in processing fees, insurance requirements, valuation costs, and repayment tenor.',
          actionLabel: 'Read Understanding Loans Articles',
        },
        {
          title: 'Preparing Lender-Ready Records',
          summary:
            'Separating personal and business cashflows, banking sales regularly, and keeping tax records current strengthens institutional confidence.',
          actionLabel: 'Read SME & Business Articles',
        },
        {
          title: 'Managing Importation & Port Timelines',
          summary:
            'Align financing inquiries early before vessel arrival to avoid compounding port storage charges and demurrage penalties.',
          actionLabel: 'Read Importation & Duty Articles',
        },
      ],
      faqKicker: 'Frequently Asked Questions',
      faqTitle: 'Transparent Answers About OLA',
      faqSubtitle:
        'Everything you need to know about how OLA operates, who we serve, and how service terms work.',
      faqs: [
        {
          question: 'What is OLA?',
          answer:
            'OLA – OZB Loan Agent is an independent loan marketing and facilitation service operating across Tanzania. We guide individuals, employees, importers, and businesses toward potentially suitable financing opportunities and help them prepare for formal lender applications.',
        },
        {
          question: 'Does OLA lend money directly?',
          answer:
            'No. OLA is not a bank, microfinance institution, or direct lender. We do not disburse loans from our own funds. Instead, we connect customers with suitable institutional lenders.',
        },
        {
          question: 'Does OLA guarantee loan approval?',
          answer:
            'No. OLA cannot and does not guarantee loan approval, specific interest rates, or disbursement timelines. All credit evaluations, terms, and final approval decisions are made exclusively by the respective lending institutions.',
        },
        {
          question: 'How can I find suitable financing opportunities?',
          answer:
            'You can explore our Loan Opportunities page to review categories and illustrative ranges, then submit an inquiry through our online form or contact us on WhatsApp (+255 602 610 585) so we can guide you based on your specific situation.',
        },
        {
          question: 'Which types of customers does OLA serve?',
          answer:
            'OLA serves individuals, salaried employees, vehicle importers, cargo importers needing customs duty or port clearance financing, small and medium enterprises (SMEs), and larger registered businesses across Tanzania.',
        },
        {
          question: 'How do I contact OLA?',
          answer:
            'You can message or call us directly on WhatsApp/Phone at +255 602 610 585, use our online Customer Inquiry Form, or visit our Contact Us page for available communication channels.',
        },
        {
          question: 'Are there any charges for OLA’s services?',
          answer:
            'Initial inquiries and general educational information on our website help you understand your options. Where specific facilitation, advisory, or administrative services carry an applicable fee or institutional commission structure, OLA discloses all applicable charges and terms transparently in advance before you agree to proceed.',
        },
      ],
    },
    blogPage: {
      kicker: 'OLA Financial Education Blog',
      title: 'Practical Guides & Market Insights',
      subtitle:
        'Structured articles covering loan literacy, business readiness, employee financing, vehicle importation, and port clearance in Tanzania.',
      allCategories: 'All Categories',
      categories: {
        'understanding-loans': 'Understanding Loans',
        'business-financing': 'Business Financing Education',
        'employee-loans': 'Employee Loan Education',
        'car-importation': 'Car Importation Financing',
        'import-duty': 'Import Duty & Port Clearance',
        'sme-education': 'SME Financial Education',
        'financial-planning': 'Financial Planning',
      },
      readMore: 'Read More',
      backToBlog: 'Back to All Articles',
      minRead: 'min read',
      keyTakeawaysTitle: 'Key Takeaways',
      articleCtaTitle: 'Need Guidance on This Topic?',
      articleCtaText:
        'Submit a brief inquiry or speak with OLA on WhatsApp to discuss how these financing principles apply to your situation.',
      articleCtaBtn: 'Make an Inquiry',
      extensibilityNote:
        'Articles are managed in a modular structured catalog so OLA can publish new guides seamlessly.',
      emptyCategory: 'No articles found in this category yet.',
    },
    contactPage: {
      kicker: 'Contact OLA – OZB Loan Agent',
      title: 'Speak with Our Team or Submit a Financing Inquiry',
      subtitle:
        'Whether you have a quick question on WhatsApp or want to submit a structured financing inquiry, we are ready to guide you.',
      directChannelsTitle: 'Direct Contact Channels',
      whatsappLabel: 'WhatsApp & Phone',
      whatsappDesc: 'Direct messaging and voice inquiries across Tanzania.',
      whatsappBtn: 'Message on WhatsApp',
      emailLabel: 'Official Email Address',
      emailPlaceholderNotice:
        'Placeholder address shown until official domain inbox is provisioned.',
      emailBtn: 'Send Email',
      socialTitle: 'Social Media Channels',
      socialSubtitle:
        'Official links will be activated here once verified profiles are published.',
      socialPendingLabel: 'Profile link pending verification',
      inquirySectionTitle: 'Customer Registration & Financing Inquiry',
      inquirySectionSubtitle:
        'Complete the form below to log your inquiry and receive a reference number.',
    },
    inquiryForm: {
      title: 'Customer Financing Inquiry Form',
      subtitle:
        'Provide your basic contact details and financing goal so OLA can assess your needs and guide you on suitable institutional opportunities.',
      securityBanner:
        'Privacy & Security Notice: OLA never requests passwords, PINs, OTP codes, or bank login credentials.',
      fields: {
        fullName: { label: 'Full Name', placeholder: 'e.g. Amina Hassan Juma' },
        phone: { label: 'Phone / WhatsApp Number', placeholder: 'e.g. +255 712 345 678' },
        email: {
          label: 'Email Address',
          placeholder: 'e.g. name@example.com',
          optional: '(Optional)',
        },
        region: { label: 'Region in Tanzania', placeholder: 'Select your region' },
        financingType: {
          label: 'Type of Financing Required',
          placeholder: 'Select financing category',
        },
        amountRequested: {
          label: 'Estimated Amount Requested (TSh)',
          placeholder: 'e.g. TSh 25,000,000',
        },
        employmentStatus: {
          label: 'Employment or Business Status',
          placeholder: 'Select your current status',
        },
        explanation: {
          label: 'Brief Explanation of Financing Needs',
          placeholder:
            'Briefly describe what the financing is for, your timeline, and any helpful context (do not include PINs or passwords).',
        },
        preferredContact: { label: 'Preferred Contact Method' },
        consent: {
          label:
            'I consent to OLA – OZB Loan Agent contacting me regarding this inquiry and acknowledge that OLA is an independent facilitator, not a direct lender.',
          privacyLink: 'Read Privacy Policy',
        },
      },
      financingOptions: [
        'Business Loan Facilitation',
        'Employee Loan Opportunities',
        'Car Importation Financing',
        'Import Duty and Port Clearance Financing',
        'SME Financing',
        'Financial Education and Loan Guidance',
      ],
      employmentOptions: [
        'Salaried Employee (Public Sector)',
        'Salaried Employee (Private Sector)',
        'Registered Business Owner / Director',
        'SME / Sole Proprietor',
        'Importer / Trader',
        'Other Income Source',
      ],
      contactMethods: ['WhatsApp', 'Phone Call', 'Email'],
      submitBtn: 'Submit Inquiry',
      submittingBtn: 'Submitting Inquiry...',
      validationErrors: {
        fullName: 'Please enter your full name (at least 2 characters).',
        phone: 'Please enter a valid phone number (e.g. +2557XXXXXXXX or 07XXXXXXXX).',
        email: 'Please enter a valid email address or leave this field blank.',
        region: 'Please select your region.',
        financingType: 'Please select the type of financing required.',
        amountRequested: 'Please enter the estimated amount requested.',
        employmentStatus: 'Please select your employment or business status.',
        explanation: 'Please provide a brief explanation (at least 10 characters).',
        preferredContact: 'Please select your preferred contact method.',
        consent: 'Please confirm your consent so OLA can contact you regarding your inquiry.',
      },
      serverErrorFallback:
        'We could not submit your inquiry right now. Please try again or reach us directly on WhatsApp (+255 602 610 585).',
      confirmation: {
        title: 'Inquiry Received Successfully',
        subtitle:
          'Your inquiry has been validated and recorded with a reference number. You can also send this summary directly to our WhatsApp desk for immediate follow-up.',
        referenceLabel: 'Inquiry Reference Number',
        storageNoteLocal:
          'Stored in the application server inquiry log. Configure INQUIRY_WEBHOOK_URL in server environment settings to forward submissions automatically to email or CRM.',
        storageNoteWebhook:
          'Recorded on the server and forwarded to the configured notification webhook.',
        whatsappFollowUpBtn: 'Send Reference & Summary via WhatsApp',
        newInquiryBtn: 'Submit Another Inquiry',
        summaryTitle: 'Submitted Inquiry Summary',
      },
    },
    privacyPage: {
      kicker: 'Privacy & Legal Transparency',
      title: 'Privacy Policy – OLA – OZB Loan Agent',
      lastUpdated: 'Last updated: December 2026',
      sections: [
        {
          heading: '1. Who We Are',
          body: [
            'OLA – OZB Loan Agent ("OLA") is an independent loan marketing and facilitation service operating in Tanzania. OLA is not a bank, microfinance institution, or direct lender.',
          ],
        },
        {
          heading: '2. Information We Collect',
          body: [
            'When you submit an inquiry through our website, we collect only the details necessary to understand and respond to your financing inquiry: your full name, phone number, optional email address, region, requested financing category, estimated amount, employment or business status, brief explanation of needs, and preferred contact method.',
            'We intentionally do NOT collect passwords, mobile money PINs, banking login credentials, or card numbers through this website.',
          ],
        },
        {
          heading: '3. How We Use Your Information',
          body: [
            'Your inquiry information is used solely to: (a) contact you regarding your financing inquiry, (b) assess your general financing needs and provide guidance, and (c) discuss potentially suitable institutional lending options with your consent.',
            'We do not sell your personal data to unrelated third-party marketers.',
          ],
        },
        {
          heading: '4. Data Protection & Retention',
          body: [
            'We apply reasonable administrative and technical measures—including input validation, encrypted transport (HTTPS in production), and restricted access—to protect submitted inquiry records against unauthorized access or misuse.',
            'We retain inquiry details only for as long as needed to respond to your request and maintain standard business records, or until you ask us to delete them.',
          ],
        },
        {
          heading: '5. Your Choices & Contact',
          body: [
            'Submitting an inquiry is completely voluntary. You may request access to, correction of, or deletion of your inquiry information at any time by contacting OLA via WhatsApp at +255 602 610 585.',
            'Note on standards: OLA aims to follow responsible data-handling practices but does not claim any third-party security or privacy certification that has not been formally obtained.',
          ],
        },
      ],
    },
    footer: {
      description:
        'Independent loan marketing and facilitation service bridging individuals and businesses across Tanzania with suitable institutional financing opportunities.',
      navigationTitle: 'Navigation',
      servicesTitle: 'Financing Areas',
      contactTitle: 'Direct Contact',
      privacyPolicy: 'Privacy Policy',
      applyInquiry: 'Apply / Make an Inquiry',
      emailNotice: 'Email placeholder (configurable)',
      copyright: 'OLA – OZB Loan Agent. All rights reserved.',
    },
  },
  sw: {
    brand: {
      fullName: 'OLA – OZB Loan Agent',
      tagline: 'Daraja Lako la Fursa za Ufadhili.',
      regionNote: 'Tunahudumia Watu Binafsi na Biashara Kote Tanzania',
    },
    nav: {
      home: 'Nyumbani',
      about: 'Kuhusu OLA',
      services: 'Huduma Zetu',
      opportunities: 'Fursa za Mikopo',
      howItWorks: 'Inavyofanya Kazi',
      education: 'Elimu ya Kifedha',
      blog: 'Blogu',
      contact: 'Wasiliana Nasi',
      applyCta: 'OMBA / TUMA MAULIZO',
      menuOpen: 'Fungua menyu',
      menuClose: 'Funga menyu',
    },
    disclaimer: {
      label: 'Taarifa Muhimu ya Kisheria na Uwazi',
      text: 'OLA – OZB Loan Agent ni huduma huru ya masoko na uwezeshaji wa mikopo. OLA si benki wala mkopeshaji wa moja kwa moja. Uidhinishaji wa mkopo, viwango vya riba, masharti ya marejesho na utoaji wa fedha huamuliwa pekee na taasisi husika za mikopo. Fursa za ufadhili zinategemea vigezo na tathmini ya mkopeshaji.',
      short:
        'Huduma huru ya masoko na uwezeshaji wa mikopo. Si benki wala mkopeshaji wa moja kwa moja. Maamuzi yote ya mikopo hutolewa na taasisi za mikopo.',
    },
    hero: {
      kicker: 'Masoko Huru na Uwezeshaji wa Mikopo · Tanzania',
      headline: 'Fungua Fursa za Ufadhili na OLA.',
      supporting:
        'Mwongozo wako wa kuaminika wa fursa za ufadhili kwa watu binafsi na biashara kote Tanzania. Tunakusaidia kuchunguza chaguzi zinazofaa za mikopo na kupitia mchakato wa maombi kwa ufanisi.',
      primaryCta: 'Gundua Fursa za Mikopo',
      whatsappCta: 'Zungumza na OLA kwa WhatsApp',
      highlights: [
        {
          label: 'Wigo wa Mfano wa Ufadhili',
          value: 'TSh 1M – 1B',
          note: 'Kulingana na bidhaa na vigezo vya mkopeshaji',
        },
        {
          label: 'Maeneo ya Uwezeshaji',
          value: 'Huduma 6 Kuu',
          note: 'Biashara, Waajiriwa, Magari, Bandari na SME',
        },
        {
          label: 'Huduma Kote Nchini',
          value: 'Tanzania Nzima',
          note: 'Dar es Salaam na mikoa yote',
        },
        {
          label: 'Mawasiliano ya Moja kwa Moja',
          value: '+255 602 610 585',
          note: 'WhatsApp na mfumo wa maulizo',
        },
      ],
    },
    homeSections: {
      servicesKicker: 'Huduma Zetu za Uwezeshaji',
      servicesTitle: 'Mwongozo wa Kitaalamu Katika Maeneo Sita ya Ufadhili',
      servicesSubtitle:
        'Tunarahisisha uelewa wa vigezo vya wakopeshaji ili ujue nyaraka za kuandaa, taasisi zinazoendana na wasifu wako, na hatua za kufuata.',
      viewAllServices: 'Tazama Huduma Zote Sita',
      opportunitiesKicker: 'Fursa za Ufadhili',
      opportunitiesTitle: 'Suluhisho Kuanzia Mtaji wa Biashara Hadi Utoaji Mizigo Bandarini',
      opportunitiesSubtitle:
        'Iwe unapanua biashara, unalipia ushuru wa mizigo bandarini, au unatafuta mkopo wa mwajiriwa, OLA inakusaidia kupima chaguzi zinazowezekana.',
      rangeLabel: 'Wigo wa Mfano wa Fursa za Ufadhili',
      rangeValue: 'TSh 1,000,000 – TSh 1,000,000,000',
      rangeFootnote:
        'Wigo huu ni wa mfano pekee; kiasi halisi, riba na masharti hutegemea tathmini ya kila taasisi ya mikopo.',
      exploreOpportunitiesCta: 'Angalia Fursa Zote za Mikopo',
      whoWeServeKicker: 'Wateja Tunaowahudumia',
      whoWeServeTitle: 'Kwa Wataalamu, Waagizaji na Wajasiriamali wa Tanzania',
      whoWeServeItems: [
        {
          title: 'Biashara Zilizoimarika na Zinazokua',
          description:
            'Kampuni zilizosajiliwa zinazohitaji mtaji wa uendeshaji, upanuzi wa biashara, au ufadhili wa rasilimali.',
        },
        {
          title: 'Waajiriwa wa Mishahara',
          description:
            'Watumishi wa umma na sekta binafsi wanaotafuta kuelewa vigezo vya mikopo ya mishahara au binafsi.',
        },
        {
          title: 'Waagizaji wa Magari na Mizigo',
          description:
            'Watu binafsi na wafanyabiashara wanaohitaji mwongozo wa ufadhili wa uagizaji magari, ushuru na utoaji bandarini.',
        },
        {
          title: 'Biashara Ndogo na za Kati (SMEs)',
          description:
            'Wafanyabiashara, wakandarasi na watoa huduma wanaojiandaa kukidhi vigezo vya mikopo rasmi.',
        },
      ],
      processKicker: 'Jinsi OLA Inavyofanya Kazi',
      processTitle: 'Hatua Tano Wazi Hadi Tathmini ya Taasisi ya Mikopo',
      processSubtitle:
        'Kila hatua ni ya uwazi. OLA inakuandaa na kukuelekeza; taasisi ya mikopo hufanya tathmini huru na kutoa uamuzi wa mwisho.',
      learnProcessCta: 'Soma Hatua Zote na Orodha ya Maandalizi',
      whyOlaKicker: 'Kwa Nini Wateja Wanachagua OLA',
      whyOlaTitle: 'Mwongozo Huru Wenye Uadilifu na Uwazi',
      whyOlaItems: [
        {
          title: 'Mtazamo Huru Usioegemea Upande Mmoja',
          description:
            'Hatuuzi bidhaa moja tu. Tunazingatia kuoanisha lengo lako la kifedha na vigezo vya taasisi zinazofaa.',
        },
        {
          title: 'Ufafanuzi wa Mapema wa Mahitaji',
          description:
            'Epuka usumbufu wa maombi yasiyokamilika. Elewa nyaraka na vigezo vya mtiririko wa fedha mapema.',
        },
        {
          title: 'Uelewa wa Soko la Tanzania',
          description:
            'Uelewa wa usajili wa biashara nchini, nyaraka za kodi, taratibu za bandari na huduma za mikoani.',
        },
        {
          title: 'Elimu Kwanza Kabla ya Maombi',
          description:
            'Tunaeleza muundo wa mkopo, wajibu wa marejesho na tahadhari za kifedha kwa lugha rahisi kabla ya kuomba.',
        },
      ],
      blogKicker: 'Elimu ya Kifedha na Makala',
      blogTitle: 'Miongozo ya Hivi Karibuni kwa Wakopaji',
      blogSubtitle:
        'Makala za elimu kwa lugha ya Kiingereza na Kiswahili kukusaidia kufanya maamuzi sahihi ya kifedha.',
      viewAllArticles: 'Soma Makala Zote',
      ctaKicker: 'Anza Safari Yako',
      ctaTitle: 'Uko Tayari Kuchunguza Fursa Zinazokufaa za Ufadhili?',
      ctaBody:
        'Tuma taarifa za hitaji lako la kifedha kwa OLA – OZB Loan Agent. Timu yetu itapitia maulizo yako na kukuelekeza hatua zinazofaa.',
      ctaApplyBtn: 'OMBA / TUMA MAULIZO',
      ctaWhatsappBtn: 'Zungumza kwa WhatsApp',
    },
    about: {
      kicker: 'Kuhusu OLA – OZB Loan Agent',
      title: 'Daraja Lako la Fursa za Ufadhili Kote Tanzania',
      lead: 'OLA – OZB Loan Agent ni huduma huru ya masoko na uwezeshaji wa mikopo iliyojikita kuziba pengo la taarifa kati ya wakopaji na taasisi rasmi za mikopo.',
      modelTitle: 'Kuelewa Mfumo Wetu Huru wa Uwezeshaji',
      modelParagraphs: [
        'Watu wengi wenye sifa na biashara imara nchini Tanzania hukosa fursa za mikopo si kwa sababu mikopo haipo, bali kwa sababu mahitaji ya nyaraka na vigezo hutofautiana kati ya taasisi moja na nyingine.',
        'OLA inafanya kazi kama daraja huru. Hatupokei amana, hatutoi mikopo kutoka fedha zetu wenyewe, na hatuidhinishi mikopo. Badala yake, tunaelimisha wateja, tunachambua mahitaji yao, tunabaini fursa zinazoweza kufaa, na kuongoza maandalizi ya taarifa za maombi.',
      ],
      whatWeDoTitle: 'Jinsi OLA Inavyokusaidia',
      whatWeDoList: [
        'Kueleza aina za ufadhili na vigezo vya kawaida vya taasisi kwa lugha nyepesi.',
        'Kupitia lengo lako la ufadhili ili kubaini makundi ya wakopeshaji yanayoweza kufaa.',
        'Kukuelekeza katika kupanga nyaraka za biashara, ajira au uagizaji kabla ya kuwasilisha maombi.',
        'Kukusaidia kuelewa na kupitia hatua za mchakato wa maombi ya mkopo.',
      ],
      whatWeDoNotTitle: 'Mipaka Muhimu ya Huduma Yetu',
      whatWeDoNotList: [
        'OLA si benki, si taasisi ya mikopo midogo, wala mkopeshaji wa moja kwa moja.',
        'OLA haitoi dhamana ya kupata mkopo, kiwango cha riba, wala muda wa kupata fedha.',
        'OLA haiwahi kuomba nywila za benki, PIN za simu, wala taarifa za siri za akaunti yako.',
        'Uamuzi wa mwisho wa tathmini, masharti na utoaji wa mkopo ni wa taasisi husika ya mikopo pekee.',
      ],
      missionLabel: 'Dhamira Yetu',
      missionText:
        'Kurahisisha upatikanaji wa fursa za ufadhili kwa kuelimisha, kuongoza na kuwaunganisha watu binafsi na biashara na taasisi zinazofaa za mikopo.',
      visionLabel: 'Maono Yetu',
      visionText:
        'Kuwa chapa inayoaminika barani Afrika katika uwezeshaji wa huduma za kifedha inayounganisha wakopaji na taasisi za mikopo kupitia teknolojia, elimu na ubunifu.',
      valuesTitle: 'Maadili Yetu Makuu',
      valuesSubtitle: 'Misingi sita inayoongoza kila huduma na mawasiliano yetu na wateja.',
      values: [
        {
          name: 'Uadilifu',
          description:
            'Tunawasilisha taarifa za fursa kwa ukweli, tunalinda faragha ya mteja na hatutoi ahadi hewa za kuidhinishwa.',
        },
        {
          name: 'Uwazi',
          description:
            'Tunaeleza wazi nafasi yetu, hatua za mchakato na masharti yoyote yanayohusika tangu mwanzo.',
        },
        {
          name: 'Utaalamu',
          description:
            'Tunazingatia viwango bora vya mwongozo wa nyaraka, mawasiliano ya haraka na heshima kwa kila mteja.',
        },
        {
          name: 'Kumjali Mteja',
          description:
            'Kila maulizo yanazingatia hitaji halisi la mteja, uwezo wa marejesho na ratiba yake.',
        },
        {
          name: 'Ubunifu',
          description:
            'Tunatumia mifumo ya kidijitali, maudhui ya lugha mbili na mawasiliano rahisi kufikia wateja popote.',
        },
        {
          name: 'Elimu ya Kifedha',
          description:
            'Mkopaji mwenye uelewa hujenga biashara imara. Elimu ndiyo msingi wa uwezeshaji wetu.',
        },
      ],
      expansionTitle: 'Mizizi Tanzania, Mtazamo wa Afrika',
      expansionText:
        'Ingawa shughuli zetu za awali zimejikita kuwahudumia watu binafsi, waagizaji, waajiriwa na SMEs kote Tanzania, mfumo wa kidijitali na kielimu wa OLA umeundwa kukua na kuhudumia Afrika Mashariki na bara zima siku zijazo.',
    },
    servicesPage: {
      kicker: 'Huduma Zetu',
      title: 'Huduma za Masoko na Uwezeshaji wa Mikopo',
      subtitle:
        'Fahamu jinsi OLA inavyowaongoza watu binafsi na biashara katika maeneo sita maalum. Uwezeshaji wote unategemea tathmini ya taasisi ya mikopo.',
      purposeLabel: 'Lengo la Huduma Hii',
      assistanceLabel: 'Jinsi OLA Inavyokusaidia',
      inquireServiceBtn: 'Tuma Maulizo kwa Huduma Hii',
      services: [
        {
          code: 'A',
          id: 'Business Loan Facilitation',
          title: 'Uwezeshaji wa Mikopo ya Biashara',
          purpose:
            'Husaidia kampuni na biashara zilizosajiliwa kupata mwongozo wa mtaji wa upanuzi, ununuzi wa bidhaa, utekelezaji wa kandarasi au ununuzi wa vifaa.',
          howOlaAssists:
            'OLA hupitia wasifu wa biashara na lengo la mtaji, kufafanua nyaraka zinazohitajika na taasisi (usajili, taarifa za benki, muhtasari wa mapato) na kukuunganisha na fursa zinazoweza kufaa.',
          typicalPreparation: 'Usajili wa biashara, TIN na kodi, taarifa za benki, maelezo ya matumizi ya mkopo.',
          imageKey: 'businessSme',
        },
        {
          code: 'B',
          id: 'Employee Loan Opportunities',
          title: 'Fursa za Mikopo ya Waajiriwa',
          purpose:
            'Huwawezesha waajiriwa wa sekta ya umma na binafsi kuchunguza fursa za mikopo binafsi, elimu, matibabu au dharura zinazotolewa na taasisi za fedha.',
          howOlaAssists:
            'Tunafafanua vigezo vya kawaida kama uthibitisho wa ajira, uwiano wa mshahara halisi na utaratibu wa benki ya mshahara ili uelewe chaguzi zinazokufaa kabla ya kuomba.',
          typicalPreparation: 'Barua ya uthibitisho wa ajira, hati za mshahara (payslips), kitambulisho, taarifa za akaunti.',
          imageKey: 'financialPlanning',
        },
        {
          code: 'C',
          id: 'Car Importation Financing',
          title: 'Ufadhili wa Uagizaji wa Magari',
          purpose:
            'Huwasaidia watu binafsi na wamiliki wa vyombo vya usafiri kupata mwongozo wa ufadhili wa kununua na kuagiza magari kutoka nje kuja Tanzania.',
          howOlaAssists:
            'OLA hukuelekeza kuhusu muundo wa mikopo ya mali, mahitaji ya pro-forma invoice, mchango wa awali unaohitajika na masharti ya bima kabla ya kuwasilisha kwa mkopeshaji.',
          typicalPreparation: 'Pro-forma invoice, maelezo ya gari, uthibitisho wa kipato au biashara, maandalizi ya amana.',
          imageKey: 'carImport',
        },
        {
          code: 'D',
          id: 'Import Duty and Port Clearance Financing',
          title: 'Ufadhili wa Ushuru wa Forodha na Utoaji Mizigo Bandarini',
          purpose:
            'Hushughulikia mahitaji ya haraka ya ukwasi kwa waagizaji wanaohitaji kulipia ushuru wa forodha na gharama za bandari ili kutoa mizigo au magari.',
          howOlaAssists:
            'Kwa kuwa gharama za uhifadhi bandarini huongezeka haraka, OLA huwasaidia waagizaji kupanga Bill of Lading, makadirio ya TRA na nyaraka za wakala wa forodha ili kuchunguza ufadhili wa muda mfupi.',
          typicalPreparation: 'Bill of Lading, makadirio ya ushuru wa forodha, taarifa za wakala wa forodha, mpango wa marejesho.',
          imageKey: 'portCargo',
        },
        {
          code: 'E',
          id: 'SME Financing',
          title: 'Ufadhili wa Biashara Ndogo na za Kati (SME)',
          purpose:
            'Imeanzishwa kwa ajili ya wajasiriamali, maduka ya rejareja na jumla, kilimo biashara na watoa huduma wanaohitaji mtaji wa mzunguko.',
          howOlaAssists:
            'OLA husaidia wamiliki wa SME kupanga kumbukumbu za mauzo na miamala kwa namna inayoeleweka kwa wakopeshaji na kubaini programu rafiki kwa biashara ndogo na za kati.',
          typicalPreparation: 'Leseni ya biashara, kumbukumbu za mauzo/manunuzi, taarifa za benki au miamala ya simu, kitambulisho.',
          imageKey: 'businessSme',
        },
        {
          code: 'F',
          id: 'Financial Education and Loan Guidance',
          title: 'Elimu ya Kifedha na Mwongozo wa Mikopo',
          purpose:
            'Huwapa wakopaji watarajiwa uelewa wa viwango vya riba, gharama halisi ya mkopo, uwiano wa deni na kipato, na vigezo vya tathmini ya wakopeshaji.',
          howOlaAssists:
            'Kupitia ushauri wa maulizo na makala za elimu kwa lugha mbili, OLA inahakikisha unaelewa fursa na wajibu wa mkopo kabla ya kusaini mkataba wowote.',
          typicalPreparation: 'Hakuna nyaraka rasmi zinazohitajika kuanza—shiriki tu maswali au malengo yako.',
          imageKey: 'financialPlanning',
        },
      ],
    },
    opportunitiesPage: {
      kicker: 'Fursa za Mikopo',
      title: 'Chunguza Makundi ya Ufadhili Nchini Tanzania',
      subtitle:
        'OLA huunganisha maulizo yenye sifa na fursa za taasisi za fedha katika makundi matano makuu. Kila ombi hutathminiwa kwa uhuru na mkopeshaji husika.',
      rangeTitle: 'Wigo wa Mfano wa Fursa za Ufadhili',
      rangeAmount: 'TSh 1,000,000 hadi TSh 1,000,000,000',
      rangeCaveat:
        'Wigo huu ni wa mfano pekee, ukitegemea bidhaa za mkopeshaji binafsi, vigezo vya dhamana au mtiririko wa fedha na tathmini rasmi. OLA haitoi dhamana ya kuidhinishwa, riba wala utoaji fedha.',
      categoriesTitle: 'Makundi ya Fursa za Ufadhili',
      categories: [
        {
          id: 'Business Loan Facilitation',
          title: 'Ufadhili wa Biashara',
          summary:
            'Mtaji wa uendeshaji, kuongeza bidhaa, ufadhili wa kandarasi na upanuzi kwa kampuni zilizoimarika.',
          typicalRange: 'TSh 10,000,000 – TSh 1,000,000,000',
          audience: 'Kampuni zilizosajiliwa, wafanyabiashara wakubwa na taasisi',
          readinessFocus: 'Taarifa za fedha, mzunguko wa benki, uzingatiaji wa kodi na dhamana',
        },
        {
          id: 'Employee Loan Opportunities',
          title: 'Ufadhili Binafsi na Waajiriwa',
          summary:
            'Chaguzi za mikopo binafsi zinazozingatia mshahara unaothibitishwa na hadhi ya mwajiri.',
          typicalRange: 'TSh 1,000,000 – TSh 150,000,000',
          audience: 'Waajiriwa waliothibitishwa (sekta ya umma na binafsi)',
          readinessFocus: 'Mkataba wa ajira, payslips za karibuni na taarifa za akaunti ya mshahara',
        },
        {
          id: 'Car Importation Financing',
          title: 'Ufadhili wa Uagizaji wa Magari',
          summary:
            'Njia za ufadhili wa kuagiza magari binafsi au ya kibiashara kutoka nje ya nchi.',
          typicalRange: 'TSh 15,000,000 – TSh 300,000,000',
          audience: 'Waajiriwa, wataalamu na wamiliki wa biashara za usafirishaji',
          readinessFocus: 'Pro-forma invoice, uwezo wa mchango wa awali na mpango wa bima',
        },
        {
          id: 'Import Duty and Port Clearance Financing',
          title: 'Ufadhili wa Ushuru wa Forodha',
          summary:
            'Uwezeshaji wa muda mfupi kulipia ushuru wa forodha na kutoa mizigo au magari bandarini Tanzania.',
          typicalRange: 'TSh 5,000,000 – TSh 400,000,000',
          audience: 'Waagizaji wa mizigo na washirika wa kibiashara',
          readinessFocus: 'Bill of Lading, makadirio ya TRA na mpango dhahiri wa marejesho',
        },
        {
          id: 'SME Financing',
          title: 'Ufadhili wa SME',
          summary:
            'Madaraja ya mtaji wa uendeshaji na ukuaji kwa biashara ndogo na za kati.',
          typicalRange: 'TSh 1,000,000 – TSh 250,000,000',
          audience: 'SMEs, wafanyabiashara wa rejareja, wasambazaji na wakandarasi',
          readinessFocus: 'Leseni ya biashara, kumbukumbu za mauzo na uwazi wa mtiririko wa fedha',
        },
      ],
      explorerTitle: 'Kipima Maandalizi ya Ufadhili (Kielimu)',
      explorerSubtitle:
        'Chagua aina ya ufadhili na kiasi cha mfano ili kuona mambo muhimu ambayo taasisi za mikopo huangalia kabla hujawasiliana na OLA.',
      explorerCategoryLabel: 'Aina ya Ufadhili',
      explorerAmountLabel: 'Kiasi cha Mfano (TSh)',
      explorerResultTitle: 'Mambo Makuu ya Maandalizi kwa Taasisi',
      explorerDisclaimer:
        'Mwongozo wa kielimu pekee. Kuchagua kiasi hapa si maombi rasmi, si ahadi ya mkopo, wala si kiwango cha riba.',
      inquireCategoryBtn: 'Tuma Maulizo kwa Kundi Hili',
    },
    howItWorksPage: {
      kicker: 'Mchakato wa Uwezeshaji',
      title: 'Jinsi OLA Inavyofanya Kazi Katika Hatua Tano',
      subtitle:
        'Kuanzia kuelewa hitaji lako hadi kuwasilisha maombi kwa taasisi ya mikopo, mchakato wetu ni wazi na wenye mpangilio.',
      steps: [
        {
          stepNumber: '01',
          title: 'Mteja anatambua hitaji la ufadhili',
          description:
            'Unabaini lengo lako—iwe ni kuongeza mtaji wa biashara, mkopo wa mwajiriwa, kuagiza gari, au kulipia ushuru wa bandari.',
          detail: 'Uwazi wa lengo na makadirio ya kiasi hurahisisha kupata mwelekeo sahihi.',
        },
        {
          stepNumber: '02',
          title: 'Mteja anawasiliana na OLA au kutuma maulizo',
          description:
            'Unatuma taarifa kupitia fomu yetu ya mtandaoni au WhatsApp (+255 602 610 585) ukitumia maelezo ya msingi yasiyo ya siri.',
          detail: 'Hatuhitaji nywila za benki, PIN wala namba za siri za akaunti.',
        },
        {
          stepNumber: '03',
          title: 'OLA inatathmini mahitaji ya ufadhili ya mteja na kutoa mwongozo',
          description:
            'Timu yetu hupitia lengo lako, hali ya ajira au biashara na ratiba yako ili kukupa mwongozo wa kielimu na kiutendaji.',
          detail: 'Tunabaini nguvu za wasifu wako na nyaraka zinazopaswa kuandaliwa mapema.',
        },
        {
          stepNumber: '04',
          title: 'OLA husaidia kubaini fursa zinazofaa za wakopeshaji na kufafanua mahitaji ya maombi',
          description:
            'Tunakueleza fursa za taasisi zinazoendana na kundi lako na kukupitisha kwenye fomu, nyaraka na vigezo vinavyohitajika.',
          detail: 'Masharti yoyote yanayohusika huelezwa kwa uwazi tangu mwanzo.',
        },
        {
          stepNumber: '05',
          title: 'Mteja anaendelea na mkopeshaji husika, ambaye hutathmini na kuamua juu ya ombi',
          description:
            'Unawasilisha maombi rasmi kwa taasisi ya mikopo, ambayo hufanya tathmini huru, kupanga masharti na kutoa uamuzi wa mwisho.',
          detail: 'Uidhinishaji, riba na utoaji wa fedha ni uamuzi wa mkopeshaji pekee.',
        },
      ],
      decisionNoticeTitle: 'Uamuzi wa Mwisho wa Mkopo Hutolewa na Taasisi ya Mikopo Pekee',
      decisionNoticeText:
        'OLA haiidhinishi wala kutoa mikopo. Kila benki au taasisi ya fedha hutumia sera zake za mikopo, tathmini ya hatari, viwango vya riba na uhakiki wake kabla ya kutoa uamuzi.',
      checklistTitle: 'Orodha ya Jumla ya Maandalizi',
      checklistSubtitle:
        'Kulingana na aina ya ufadhili, taasisi za mikopo mara nyingi hukagua nyaraka kama:',
      checklistItems: [
        'Kitambulisho halali cha taifa (NIDA) au pasipoti.',
        'Maelezo dhahiri ya matumizi ya fedha na makadirio ya kiasi kinachohitajika.',
        'Kwa waajiriwa: Barua ya uthibitisho wa ajira na payslips za miezi ya karibuni.',
        'Kwa biashara na SMEs: Usajili/leseni ya biashara, TIN na taarifa za benki au miamala.',
        'Kwa waagizaji: Pro-forma invoice, Bill of Lading au makadirio ya ushuru wa forodha.',
      ],
      securityWarning:
        'Tahadhari ya usalama: Kamwe usitoe nywila za benki, PIN za simu, namba za OTP wala taarifa za siri za akaunti kwa mtu yeyote—ikiwemo mawakala.',
      startInquiryBtn: 'Anza Hatua ya 2: Tuma Maulizo',
    },
    educationPage: {
      kicker: 'Kituo cha Elimu ya Kifedha',
      title: 'Kukopa kwa Hekima Kupitia Elimu Sahihi ya Kifedha',
      subtitle:
        'Kuelewa jinsi wakopeshaji wanavyofanya tathmini kunakupa nguvu ya kuandaa nyaraka bora na kuchagua mkopo unaolingana na uwezo wako.',
      pillarsTitle: 'Nguzo Kuu za Elimu ya Kifedha',
      pillars: [
        {
          title: 'Kuelewa Gharama Halisi ya Mkopo',
          summary:
            'Angalia zaidi ya riba pekee—zingatia ada za maombi, gharama za bima, uthamini na muda wa marejesho.',
          actionLabel: 'Soma Makala za Kuelewa Mikopo',
        },
        {
          title: 'Kuandaa Kumbukumbu Zinazokubalika',
          summary:
            'Kutenganisha fedha za biashara na binafsi, kuweka mauzo benki mara kwa mara na kuzingatia kumbukumbu za kodi huongeza imani.',
          actionLabel: 'Soma Makala za Biashara na SME',
        },
        {
          title: 'Kupanga Muda wa Uagizaji na Bandari',
          summary:
            'Anza maandalizi ya ufadhili mapema kabla meli haijafika ili kuepuka gharama za uhifadhi (demurrage) bandarini.',
          actionLabel: 'Soma Makala za Uagizaji na Forodha',
        },
      ],
      faqKicker: 'Maswali Yanayoulizwa Mara kwa Mara',
      faqTitle: 'Majibu ya Uwazi Kuhusu OLA',
      faqSubtitle:
        'Fahamu jinsi OLA inavyofanya kazi, wateja tunaowahudumia na uwazi wa masharti ya huduma.',
      faqs: [
        {
          question: 'OLA ni nini?',
          answer:
            'OLA – OZB Loan Agent ni huduma huru ya masoko na uwezeshaji wa mikopo nchini Tanzania. Tunawaelekeza watu binafsi, waajiriwa, waagizaji na biashara kwenye fursa zinazoweza kufaa za ufadhili na kuwasaidia kujiandaa kwa maombi rasmi.',
        },
        {
          question: 'Je, OLA inakopesha fedha moja kwa moja?',
          answer:
            'Hapana. OLA si benki, si taasisi ya mikopo midogo, wala mkopeshaji wa moja kwa moja. Hatutoi mikopo kutoka fedha zetu wenyewe, bali tunawaunganisha wateja na taasisi zinazofaa za mikopo.',
        },
        {
          question: 'Je, OLA inatoa dhamana ya kupata mkopo?',
          answer:
            'Hapana. OLA haiwezi na haitoi dhamana ya kuidhinishwa kwa mkopo, kiwango maalum cha riba au muda wa utoaji fedha. Tathmini zote, masharti na uamuzi wa mwisho hufanywa na taasisi husika za mikopo pekee.',
        },
        {
          question: 'Ninawezaje kupata fursa zinazofaa za ufadhili?',
          answer:
            'Unaweza kutembelea ukurasa wetu wa Fursa za Mikopo kukagua makundi yaliyopo, kisha tuma maulizo kupitia fomu yetu ya mtandaoni au wasiliana nasi kwa WhatsApp (+255 602 610 585) ili tukuongoze kulingana na mahitaji yako.',
        },
        {
          question: 'OLA inahudumia wateja wa aina gani?',
          answer:
            'OLA inahudumia watu binafsi, waajiriwa wa mishahara, waagizaji wa magari, waagizaji wa mizigo wanaohitaji ufadhili wa ushuru wa forodha bandarini, biashara ndogo na za kati (SMEs) na kampuni zilizosajiliwa kote Tanzania.',
        },
        {
          question: 'Ninawezaje kuwasiliana na OLA?',
          answer:
            'Unaweza kututumia ujumbe au kupiga simu kupitia WhatsApp/Simu namba +255 602 610 585, kutumia Fomu ya Maulizo mtandaoni, au kutembelea ukurasa wa Wasiliana Nasi.',
        },
        {
          question: 'Je, kuna gharama zozote kwa huduma za OLA?',
          answer:
            'Maulizo ya awali na makala za elimu ya kifedha kwenye tovuti yetu hukusaidia kuelewa chaguzi zako. Pale ambapo huduma maalum za uwezeshaji, ushauri wa maandalizi au taratibu zozote zinahusisha gharama au ada, OLA huweka wazi masharti na gharama hizo zote mapema kwa uwazi kamili kabla hujakubali kuendelea.',
        },
      ],
    },
    blogPage: {
      kicker: 'Blogu ya Elimu ya Kifedha ya OLA',
      title: 'Miongozo ya Vitendo na Maarifa ya Soko',
      subtitle:
        'Makala za kitaalamu kuhusu uelewa wa mikopo, maandalizi ya biashara, mikopo ya waajiriwa, uagizaji magari na utoaji mizigo bandarini Tanzania.',
      allCategories: 'Makundi Yote',
      categories: {
        'understanding-loans': 'Kuelewa Mikopo',
        'business-financing': 'Elimu ya Mikopo ya Biashara',
        'employee-loans': 'Elimu ya Mikopo ya Waajiriwa',
        'car-importation': 'Ufadhili wa Uagizaji wa Magari',
        'import-duty': 'Ushuru wa Forodha na Bandari',
        'sme-education': 'Elimu ya Kifedha kwa SME',
        'financial-planning': 'Mipango ya Kifedha',
      },
      readMore: 'Soma Zaidi',
      backToBlog: 'Rudi kwenye Makala Zote',
      minRead: 'dakika kusoma',
      keyTakeawaysTitle: 'Mambo Muhimu ya Kukumbuka',
      articleCtaTitle: 'Unahitaji Mwongozo Kuhusu Mada Hii?',
      articleCtaText:
        'Tuma maulizo mafupi au zungumza na OLA kupitia WhatsApp ili kujadili jinsi mambo haya yanavyohusiana na lengo lako.',
      articleCtaBtn: 'Tuma Maulizo',
      extensibilityNote:
        'Makala zimepangwa kwenye muundo rahisi unaoruhusu OLA kuongeza makala mpya wakati wowote.',
      emptyCategory: 'Hakuna makala katika kundi hili kwa sasa.',
    },
    contactPage: {
      kicker: 'Wasiliana na OLA – OZB Loan Agent',
      title: 'Zungumza na Timu Yetu au Tuma Maulizo ya Ufadhili',
      subtitle:
        'Iwe una swali la haraka kwenye WhatsApp au unataka kuwasilisha maulizo rasmi ya ufadhili, tuko tayari kukuelekeza.',
      directChannelsTitle: 'Njia za Mawasiliano ya Moja kwa Moja',
      whatsappLabel: 'WhatsApp na Simu',
      whatsappDesc: 'Mawasiliano ya moja kwa moja kwa wateja kote Tanzania.',
      whatsappBtn: 'Tuma Ujumbe WhatsApp',
      emailLabel: 'Barua Pepe Rasmi',
      emailPlaceholderNotice:
        'Anuani ya mfano inaonyeshwa hadi barua pepe rasmi ya kikoa iunganishwe.',
      emailBtn: 'Tuma Barua Pepe',
      socialTitle: 'Mitandao ya Kijamii',
      socialSubtitle:
        'Viungo rasmi vitawekwa hapa mara tu kurasa rasmi zitakapothibitishwa.',
      socialPendingLabel: 'Kiungo kinasubiri kuthibitishwa',
      inquirySectionTitle: 'Usajili wa Mteja na Fomu ya Maulizo',
      inquirySectionSubtitle:
        'Jaza fomu hapa chini ili kusajili maulizo yako na kupata namba ya kumbukumbu.',
    },
    inquiryForm: {
      title: 'Fomu ya Maulizo ya Ufadhili kwa Mteja',
      subtitle:
        'Weka taarifa za msingi za mawasiliano na lengo lako la ufadhili ili OLA ipitie mahitaji yako na kukuelekeza fursa zinazofaa.',
      securityBanner:
        'Ulinzi wa Taarifa: OLA haiwahi kuomba nywila, PIN, namba za OTP, wala taarifa za kuingia kwenye benki.',
      fields: {
        fullName: { label: 'Jina Kamili', placeholder: 'mf. Amina Hassan Juma' },
        phone: { label: 'Namba ya Simu / WhatsApp', placeholder: 'mf. +255 712 345 678' },
        email: {
          label: 'Barua Pepe',
          placeholder: 'mf. jina@mfano.com',
          optional: '(Hiari)',
        },
        region: { label: 'Mkoa Nchini Tanzania', placeholder: 'Chagua mkoa wako' },
        financingType: {
          label: 'Aina ya Ufadhili Unaohitajika',
          placeholder: 'Chagua kundi la ufadhili',
        },
        amountRequested: {
          label: 'Makadirio ya Kiasi Kinachohitajika (TSh)',
          placeholder: 'mf. TSh 25,000,000',
        },
        employmentStatus: {
          label: 'Hali ya Ajira au Biashara',
          placeholder: 'Chagua hali yako ya sasa',
        },
        explanation: {
          label: 'Maelezo Mafupi ya Mahitaji ya Ufadhili',
          placeholder:
            'Eleza kwa ufupi matumizi ya ufadhili, muda unaokusudia na taarifa muhimu (usiweke PIN wala nywila).',
        },
        preferredContact: { label: 'Njia Unayopendelea Tuwasiliane Nawe' },
        consent: {
          label:
            'Ninakubali OLA – OZB Loan Agent iwasiliane nami kuhusu maulizo haya na ninatambua kuwa OLA ni mwezeshaji huru, si mkopeshaji wa moja kwa moja.',
          privacyLink: 'Soma Sera ya Faragha',
        },
      },
      financingOptions: [
        'Uwezeshaji wa Mikopo ya Biashara',
        'Fursa za Mikopo ya Waajiriwa',
        'Ufadhili wa Uagizaji wa Magari',
        'Ufadhili wa Ushuru wa Forodha na Bandari',
        'Ufadhili wa SME',
        'Elimu ya Kifedha na Mwongozo wa Mikopo',
      ],
      employmentOptions: [
        'Mwajiriwa (Sekta ya Umma)',
        'Mwajiriwa (Sekta Binafsi)',
        'Mmiliki / Mkurugenzi wa Biashara Iliyosajiliwa',
        'Mjasiriamali / SME',
        'Mwagizaji wa Mizigo / Mfanyabiashara',
        'Chanzo Kingine cha Kipato',
      ],
      contactMethods: ['WhatsApp', 'Simu ya Kawaida', 'Barua Pepe'],
      submitBtn: 'Tuma Maulizo',
      submittingBtn: 'Inatuma Maulizo...',
      validationErrors: {
        fullName: 'Tafadhali weka jina lako kamili (angalau herufi 2).',
        phone: 'Tafadhali weka namba sahihi ya simu (mf. +2557XXXXXXXX au 07XXXXXXXX).',
        email: 'Tafadhali weka barua pepe sahihi au acha wazi.',
        region: 'Tafadhali chagua mkoa wako.',
        financingType: 'Tafadhali chagua aina ya ufadhili unaohitaji.',
        amountRequested: 'Tafadhali weka makadirio ya kiasi unachohitaji.',
        employmentStatus: 'Tafadhali chagua hali yako ya ajira au biashara.',
        explanation: 'Tafadhali weka maelezo mafupi (angalau herufi 10).',
        preferredContact: 'Tafadhali chagua njia unayopendelea ya mawasiliano.',
        consent: 'Tafadhali thibitisha ridhaa yako ili OLA iweze kuwasiliana nawe.',
      },
      serverErrorFallback:
        'Hatukuweza kutuma maulizo yako kwa sasa. Tafadhali jaribu tena au wasiliana nasi kwa WhatsApp (+255 602 610 585).',
      confirmation: {
        title: 'Maulizo Yamepokelewa Kikamilifu',
        subtitle:
          'Maulizo yako yamehakikiwa na kuhifadhiwa kwa namba ya kumbukumbu. Unaweza pia kutuma muhtasari huu moja kwa moja kwenye WhatsApp yetu kwa msaada wa haraka.',
        referenceLabel: 'Namba ya Kumbukumbu ya Maulizo',
        storageNoteLocal:
          'Yamehifadhiwa kwenye kumbukumbu ya seva ya mfumo. Unganisha INQUIRY_WEBHOOK_URL kwenye mipangilio ya seva ili kutuma moja kwa moja kwenye barua pepe au CRM.',
        storageNoteWebhook:
          'Yamehifadhiwa kwenye seva na kutumwa kwenye kiungo cha arifa kilichowekwa.',
        whatsappFollowUpBtn: 'Tuma Namba & Muhtasari kwa WhatsApp',
        newInquiryBtn: 'Tuma Maulizo Mengine',
        summaryTitle: 'Muhtasari wa Maulizo Yako',
      },
    },
    privacyPage: {
      kicker: 'Faragha na Uwazi wa Kisheria',
      title: 'Sera ya Faragha – OLA – OZB Loan Agent',
      lastUpdated: 'Imesasishwa: Desemba 2026',
      sections: [
        {
          heading: '1. Sisi Ni Nani',
          body: [
            'OLA – OZB Loan Agent ("OLA") ni huduma huru ya masoko na uwezeshaji wa mikopo inayofanya kazi nchini Tanzania. OLA si benki, taasisi ya mikopo midogo, wala mkopeshaji wa moja kwa moja.',
          ],
        },
        {
          heading: '2. Taarifa Tunazokusanya',
          body: [
            'Unapotuma maulizo kupitia tovuti yetu, tunakusanya taarifa za msingi tu zinazohitajika kukuhudumia: jina kamili, namba ya simu, barua pepe (hiari), mkoa, aina ya ufadhili, makadirio ya kiasi, hali ya ajira au biashara, maelezo mafupi ya mahitaji na njia unayopendelea ya mawasiliano.',
            'Kwa makusudi HATUKUSANYI nywila, PIN za pesa za simu, taarifa za kuingia benki wala namba za kadi kupitia tovuti hii.',
          ],
        },
        {
          heading: '3. Jinsi Tunavyotumia Taarifa Zako',
          body: [
            'Taarifa za maulizo yako hutumika pekee kwa: (a) kuwasiliana nawe kuhusu maulizo yako, (b) kupitia mahitaji yako ya jumla na kutoa mwongozo, na (c) kujadili fursa zinazoweza kufaa za taasisi za mikopo kwa ridhaa yako.',
            'Hatuuzi taarifa zako binafsi kwa wahusika wengine wa matangazo.',
          ],
        },
        {
          heading: '4. Ulinzi na Uhifadhi wa Taarifa',
          body: [
            'Tunatumia hatua stahiki za kiufundi na kiutawala—ikiwemo uhakiki wa taarifa zinazoingizwa na udhibiti wa ufikiaji—kulinda kumbukumbu za maulizo dhidi ya matumizi yasiyo halali.',
            'Tunahifadhi taarifa kwa muda unaohitajika kujibu maulizo yako au hadi utakapoomba zifutwe.',
          ],
        },
        {
          heading: '5. Haki Zako na Mawasiliano',
          body: [
            'Kutuma maulizo ni hiari kabisa. Unaweza kuomba kuona, kurekebisha au kufuta taarifa za maulizo yako wakati wowote kwa kuwasiliana na OLA kupitia WhatsApp +255 602 610 585.',
            'Ufafanuzi wa uaminifu: OLA inazingatia taratibu makini za ulinzi wa taarifa lakini haidai kuwa na cheti chochote cha kimataifa ambacho hakijathibitishwa rasmi.',
          ],
        },
      ],
    },
    footer: {
      description:
        'Huduma huru ya masoko na uwezeshaji wa mikopo inayowaunganisha watu binafsi na biashara kote Tanzania na fursa zinazofaa za taasisi za mikopo.',
      navigationTitle: 'Kurasa',
      servicesTitle: 'Maeneo ya Ufadhili',
      contactTitle: 'Mawasiliano',
      privacyPolicy: 'Sera ya Faragha',
      applyInquiry: 'Omba / Tuma Maulizo',
      emailNotice: 'Barua pepe ya mfano (inaweza kubadilishwa)',
      copyright: 'OLA – OZB Loan Agent. Haki zote zimehifadhiwa.',
    },
  },
};
