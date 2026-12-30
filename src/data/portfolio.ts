/**
 * Portfolio Data — Muhammad Mubashir Muneer
 */

export type Palette = { from: string; via: string; to: string; accent: string };

export type ProfileId = 'mubashir';
export type SectionId = 'about' | 'journey' | 'originals' | 'screenings' | 'picks' | 'skills' | 'moments' | 'story';

/** A video hosted on YouTube, shown in the Screenings section. 'short' = vertical 9:16. */
export type Screening = { id: string; title: string; runtime: string; format?: 'wide' | 'short' };
export type ScreeningShelf = { title: string; blurb: string; videos: Screening[] };
export const thumbnail = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;

export type Metric = { value: string; label: string };

/** Transparent 360° image sequence: frames at `${base}00.webp` … ; frame 0 faces the camera. */
export type Turntable = { base: string; count: number };

export type Project = {
  id: string;
  title: string;
  year: string;
  genre: string;
  logline: string;
  stack: string[];
  build: string[];
  features: string[];
  metrics: Metric[];
  github?: string;
  demo?: string;
  /** YouTube ids from the profile's screenings; the first one is the featured reel. */
  videos?: string[];
  palette: Palette;
  motif: 'shield' | 'flow' | 'tenants' | 'agent' | 'video' | 'commerce';
};

export type Achievement = {
  id: string;
  title: string;
  org: string;
  detail: string;
  laurel: string;
  link?: string;
};

export type Certification = { issuer: string; name: string; link?: string };

export type Skill = { name: string; mono: string; note?: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };

export type Episode = {
  code: string;
  title: string;
  description: string;
  tags: string[];
  runtime: string;
  palette: Palette;
};

export type Season = {
  number: number;
  title: string;
  period: string;
  synopsis: string;
  episodes: Episode[];
};

export type TopPick = { label: string; title: string; detail: string; palette: Palette };

export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };

export interface MemberProfile {
  id: ProfileId;
  fullName: string;
  displayName: string;
  firstName: string;
  seriesTag: string;
  originalLabel: string;
  role: string;
  badge: string;
  glyph: string;
  color: string;
  tagline: string[];
  intro: string;
  location: string;
  email: string;
  /** Drag-to-rotate 360° model shown instead of the still portrait. */
  turntable?: Turntable;
  avatarImg?: string;
  links: {
    linkedin?: string;
    github?: string;
    youtube?: string;
    behance?: string;
  };
  resumePdf?: string;
  portrait: {
    src: string;
    srcSet: string;
    alt: string;
  };
  interests: string[];
  facts: { k: string; v: string; s: string }[];
  education: {
    school: string;
    place: string;
    degree: string;
    period: string;
    /** Grade or honours; left out until there is a real one to show. */
    score?: string;
  }[];
  experience: {
    company: string;
    role: string;
    place: string;
    period: string;
    points: string[];
  }[];
  projects: Project[];
  achievements: Achievement[];
  certifications: Certification[];
  skillCategories: SkillCategory[];
  skillEvidence: Record<string, string[]>;
  seasons: Season[];
  topPicks: TopPick[];
  introSlides: IntroSlide[];
  /** Video work rows; the section only appears when the profile order includes 'screenings'. */
  screenings?: ScreeningShelf[];
  order: SectionId[];
}

const crimson: Palette = { from: '#0b1222', via: '#1b2640', to: '#070b14', accent: '#c5a059' };
const amber: Palette = { from: '#131624', via: '#2b2418', to: '#070b14', accent: '#d4af63' };
const ocean: Palette = { from: '#0a1220', via: '#17253d', to: '#070b14', accent: '#c5a059' };
const violet: Palette = { from: '#0d1324', via: '#1e2742', to: '#070b14', accent: '#d4af63' };
const jade: Palette = { from: '#0a1320', via: '#182438', to: '#070b14', accent: '#c5a059' };

export const agency = {
  name: 'MUHAMMAD MUBASHIR MUNEER',
  brandName: 'MUBASHIR',
  seriesTag: 'STRATEGIC SOURCING & UAE TENDERS',
  originalLabel: 'EXECUTIVE PORTFOLIO',
  tagline: ['Procurement Team Lead (Team of 6)', 'AED 25M+ Sales in 2026', '70–80% Tender Win Rate', 'Largest Tender: AED 3.5M'],
  intro:
    'Procurement Team Lead at Technoai FZE LLC in Dubai, UAE, leading a team of 6 that achieved AED 25M+ in sales in 2026. Nearly 3 years of experience in strategic sourcing, semi-government tender operations (~70–80% win rate, largest tender AED 3.5M), Odoo ERP, and import/export compliance.',
  email: 'mubashirmuneer1228@gmail.com',
  services: [
    {
      title: 'Procurement & Strategic Sourcing',
      lead: 'Muhammad Mubashir Muneer',
      desc: 'End-to-end procurement cycles from RFQ to delivery, supplier negotiations, and cost control.',
      tags: ['Strategic Sourcing', 'RFQs & RFPs', 'Vendor Management', 'Odoo ERP', 'Cost Reduction'],
    },
    {
      title: 'UAE Semi-Government Tenders',
      lead: 'Muhammad Mubashir Muneer',
      desc: 'Bidding, qualification, and execution for high-value tenders in Dubai with ~70–80% win rate.',
      tags: ['Tenders', 'Bidding', 'Contracts', 'Compliance', 'Dubai Semi-Gov'],
    },
    {
      title: 'Global Logistics & Regulatory Approvals',
      lead: 'Muhammad Mubashir Muneer',
      desc: 'Air & sea freight coordination, Bills of Entry, and product approval documentation (SIRA, MOFA, MOIAT, DCAA, GCAA).',
      tags: ['Customs (BOE)', 'HS Codes', 'SIRA & MOFA', 'DCAA & GCAA', 'Freight'],
    },
  ],
};

export const viewerProfiles: {
  id: ProfileId;
  name: string;
  fullName: string;
  role: string;
  badge: string;
  glyph: string;
  blurb: string;
  color: string;
  avatarImg?: string;
  order: SectionId[];
}[] = [
  {
    id: 'mubashir' as ProfileId,
    name: 'Muhammad Mubashir',
    fullName: 'Muhammad Mubashir Muneer',
    role: 'Procurement Team Lead',
    badge: 'PROCUREMENT',
    glyph: '◈',
    blurb: 'Strategic Sourcing, UAE Semi-Gov Tenders & Supply Chain',
    color: '#c5a059',
    avatarImg: '/assets/mubashir-cutout-420.webp',
    order: ['about', 'originals', 'skills', 'picks', 'journey', 'moments', 'story'] as SectionId[],
  },
];

/** Dedicated profile metadata for Muhammad Mubashir */
export const mubashirViewerProfile = {
  id: 'mubashir' as ProfileId,
  name: 'Muhammad Mubashir',
  fullName: 'Muhammad Mubashir Muneer',
  role: 'Procurement Team Lead',
  badge: 'PROCUREMENT',
  glyph: '◈',
  blurb: 'Strategic Sourcing, UAE Semi-Gov Tenders & Supply Chain',
  color: '#c5a059',
  avatarImg: '/assets/mubashir-cutout-420.webp',
  order: ['about', 'originals', 'skills', 'picks', 'journey', 'moments', 'story'] as SectionId[],
};

export const memberProfiles: Record<ProfileId, MemberProfile> = {
  mubashir: {
    id: 'mubashir',
    fullName: 'Muhammad Mubashir Muneer',
    displayName: 'Muhammad Mubashir',
    firstName: 'MUBASHIR',
    seriesTag: 'STRATEGIC SOURCING & UAE TENDERS',
    originalLabel: 'EXECUTIVE PORTFOLIO',
    role: 'Procurement Team Lead',
    badge: 'PROCUREMENT',
    glyph: '◈',
    color: '#c5a059',
    tagline: ['Team of 6', 'AED 25M+ Sales in 2026', '70–80% Tender Win Rate', 'Largest Tender: AED 3.5M'],
    intro:
      'Procurement Team Lead at Technoai FZE LLC in Dubai, UAE, leading a team of 6 that achieved AED 25M+ in sales in 2026. Nearly 3 years of procurement experience in strategic sourcing, semi-government RFQ/tender operations (~70–80% win rate, largest tender AED 3.5M), Odoo ERP, and import/export compliance.',
    location: 'Dubai / Abu Dhabi, UAE',
    email: 'mubashirmuneer1228@gmail.com',
    avatarImg: '/assets/mubashir-cutout-420.webp',
    links: {
      linkedin: 'https://www.linkedin.com/in/mubashir-muneer-b3b6a6291',
    },
    resumePdf: '/assets/resumes/mubashir-procurement.pdf',
    portrait: {
      src: '/assets/mubashir-cutout.webp',
      srcSet: '/assets/mubashir-cutout-420.webp 420w, /assets/mubashir-cutout.webp 765w, /assets/mubashir-cutout.png 765w',
      alt: 'Portrait of Muhammad Mubashir Muneer',
    },
    interests: ['Strategic Sourcing', 'Semi-Gov Tenders', 'Odoo ERP Workflows', 'Customs & SIRA Compliance', 'Supplier Negotiation'],
    facts: [
      { k: 'Team Leadership', v: 'Team of 6', s: 'Procurement Team Lead at Technoai' },
      { k: 'Sales Impact', v: 'AED 25M+', s: 'Team sales delivered in 2026' },
      { k: 'Tender Win Rate', v: '~70% – 80%', s: 'Semi-government clients in Dubai' },
      { k: 'Largest Tender', v: 'AED 3.5M', s: 'Single semi-government contract won' },
    ],
    education: [
      {
        school: 'City H.S.S College Shujaabad',
        place: 'District Multan, Pakistan',
        degree: 'Intermediate in Computer Science',
        period: '2018 – 2020',
      },
      {
        school: 'Govt. High School Shujaabad',
        place: 'District Multan, Pakistan',
        degree: 'Matric in Computer Science',
        period: '2016 – 2018',
      },
    ],
    experience: [
      {
        company: 'Technoai FZE LLC',
        role: 'Procurement Team Lead',
        place: 'Dubai, UAE',
        period: 'June 2025 – Present',
        points: [
          'Lead a high-performing procurement team of 6 that achieved AED 25M+ sales in 2026.',
          'Manage the complete procurement cycle from initial RFQ to final delivery, including day-to-day and project-based purchasing.',
          'Source international and local suppliers, managing competitive tenders, RFQs, and RFPs for semi-government clients in Dubai with a 70–80% win rate.',
          'Coordinate with logistics, warehousing, and finance on delivery milestones, payment terms, and import/export compliance using Odoo ERP.',
          'Maintain live RFQ logs, procurement trackers, and supplier performance scorecards ensuring strict adherence to internal approval workflows.',
        ],
      },
      {
        company: 'Technoai FZE LLC / Aerotel FZCO',
        role: 'Procurement Officer & DJI Enterprise Sales Representative',
        place: 'Dubai, UAE',
        period: 'Feb 2024 – May 2025',
        points: [
          'Worked as an Authorized ASC Dealer Partner for DJI Enterprise drones, executing client demonstrations, product positioning, and technical support.',
          'Delivered consultative drone solutions for public safety, thermal mapping, surveillance, and industrial inspection sectors.',
          'Prepared, issued, and analyzed complex RFQs/RFPs to select best-value suppliers and negotiated high-value equipment supply contracts.',
          'Coordinated international air and sea shipments, customs clearance, and regulatory product approvals from SIRA, MOFA, MOIAT, DCAA, and GCAA.',
          'Created and tracked Purchase Orders (POs) and inventory movement in Odoo ERP, driving cost control and eliminating shipment bottlenecks.',
        ],
      },
      {
        company: 'Aerotel FZCO',
        role: 'Logistics Coordinator',
        place: 'Dubai, UAE',
        period: 'Aug 2023 – Dec 2023',
        points: [
          'Prepared Bills of Entry (BOE) with precision verification of item weights, values, quantities, HS codes, POL, POD, and AWB/BOL for customs clearance.',
          'Handled specialized government approvals (SIRA, MOFA, MOIAT, DCAA, GCAA) and End-User Letters for restricted electronic and UAV goods.',
          'Managed air and sea freight forwarding companies for heavy-cargo consignments, negotiating rates and securing proactive delivery tracking.',
          'Monitored stock levels and storage layouts to prevent stockouts and streamline warehouse dispatch.',
        ],
      },
      {
        company: 'Dukkantek LLC',
        role: 'Data Operator & Procurement Support',
        place: 'Dubai, UAE',
        period: 'Dec 2022 – July 2023',
        points: [
          'Accurately entered and audited high volumes of item data for machine learning detection models with rigorous quality benchmarks.',
          'Procured project-related hardware, managed supplier coordination, and processed POs, SOs, invoices, and delivery notes.',
        ],
      },
    ],
    projects: [
      {
        id: 'semi-gov-tender-procurement',
        title: 'AED 25M+ Semi-Gov Tender Engine',
        year: '2026',
        genre: 'Strategic Sourcing • Semi-Gov Tenders • Odoo ERP',
        logline: 'Directed multi-million AED procurement operations and achieved a 70–80% win rate across competitive Dubai semi-government tenders.',
        stack: ['Odoo Enterprise ERP', 'Tender Operations', 'RFQ / RFP Management', 'Vendor Negotiation', 'Cost Control'],
        build: [
          'Engineered a structured RFQ-to-delivery pipeline managing AED 25M+ sales in 2026 across Dubai semi-government sectors.',
          'Established strategic supplier vetting that drove cost reductions while maintaining 100% compliance with client specifications.',
        ],
        features: [
          'Semi-government competitive tender qualification & bidding',
          'Automated Odoo ERP purchase order and invoice verification',
          'Supplier risk assessment, performance tracking & SLA monitoring',
          'Contract negotiation securing high-margin payment milestones',
        ],
        metrics: [
          { value: 'AED 25M+', label: 'AED 25M+ sales in 2026' },
          { value: '70%–80%', label: 'tender win rate' },
          { value: 'AED 3.5M', label: 'largest single tender won' },
          { value: '6 Staff', label: 'procurement specialists led' },
        ],
        palette: ocean,
        motif: 'shield',
      },
      {
        id: 'odoo-erp-supply-chain',
        title: 'Odoo ERP & Vendor Scorecards',
        year: '2025',
        genre: 'Odoo Enterprise ERP • Cost Control • SLAs',
        logline: 'Centralized Purchase Orders, RFQ trackers, and supplier performance scorecards driving cost reduction and approval compliance.',
        stack: ['Odoo Enterprise ERP', 'PO Tracking', 'RFQ Logs', 'Cost Control', 'Supplier Scorecards'],
        build: [
          'Maintained live RFQ logs, procurement trackers, and supplier performance scorecards ensuring strict adherence to internal approval workflows.',
          'Tracked Purchase Orders (POs) and inventory movement in Odoo ERP, driving cost control through vendor comparison and negotiation.',
        ],
        features: [
          'End-to-end RFQ-to-PO lifecycle tracking in Odoo Enterprise ERP',
          'Multi-vendor quote comparison and cost-reduction analysis',
          'Delivery milestone, warehouse, and finance payment-term coordination',
          'Supplier SLA monitoring and audit-ready procurement documentation',
        ],
        metrics: [
          { value: 'Odoo ERP', label: 'POs, inventory & approvals' },
          { value: '100%', label: 'approval workflow compliance' },
          { value: 'Team of 6', label: 'standardized procurement tracking' },
          { value: '3+ Years', label: 'UAE procurement & supply chain' },
        ],
        palette: crimson,
        motif: 'tenants',
      },
      {
        id: 'global-logistics-customs-hub',
        title: 'Global Logistics & Customs Hub',
        year: '2024',
        genre: 'Air & Sea Freight • SIRA & DCAA Clearance',
        logline: 'End-to-end import/export logistics and regulatory approvals covering SIRA, MOFA, MOIAT, DCAA, and GCAA for sensitive high-tech shipments.',
        stack: ['Customs Clearance (BOE)', 'HS Codes', 'SIRA & MOFA Approvals', 'DCAA / GCAA Clearance', 'Air & Sea Freight'],
        build: [
          'Managed Bill of Entry (BOE) preparation, value assessments, and customs clearances across Dubai mainland and Free Zone ports.',
          'Secured complex security clearances from SIRA, MOFA, and aviation regulators (DCAA/GCAA) with End-User Undertaking letters.',
        ],
        features: [
          'Comprehensive air & sea freight forwarding and route optimization',
          'Sensitive tech & UAV regulatory clearance with zero port delays',
          'Real-time inventory and delivery tracking through Odoo ERP',
          'Warehouse organization with dedicated high-security fragile goods zones',
        ],
        metrics: [
          { value: 'Approvals', label: 'Handled product approval documentation (SIRA, MOFA, MOIAT, DCAA, GCAA)' },
          { value: 'Zero Delay', label: 'customs clearance accuracy' },
          { value: 'Air & Sea', label: 'multi-modal freight forwarding' },
          { value: '100%', label: 'documentation and audit compliance' },
        ],
        palette: jade,
        motif: 'flow',
      },
    ],
    achievements: [
      {
        id: 'procurement-leadership',
        title: 'Procurement Team Lead',
        org: 'Technoai FZE LLC',
        detail: 'Directing a 6-member procurement unit achieving AED 25M+ sales in 2026 and winning 70–80% of semi-government tenders in Dubai.',
        laurel: 'AED 25M+ Leadership',
      },
      {
        id: 'dji-dock-cert',
        title: 'DJI Dock 3 Certified Specialist',
        org: 'DJI Enterprise / ASC Partner',
        detail: 'Official certification in autonomous drone dock operations, remote flight missions, and drone nest deployment.',
        laurel: 'Autonomous UAV Specialist',
      },
      {
        id: 'public-safety-engineer',
        title: 'Public Safety Solutions Engineer',
        org: 'Enterprise Drone Solutions',
        detail: 'Certified in public safety consultative solutions, thermal search & rescue, and aerial infrastructure inspections.',
        laurel: 'Solutions Engineer',
      },
      {
        id: 'uae-driving-license',
        title: 'Valid UAE Driving License & Residency',
        org: 'Dubai RTA / UAE Government',
        detail: 'Licensed driver in the UAE with complete mobility across Dubai and the Northern Emirates.',
        laurel: 'UAE Licensed',
      },
    ],
    certifications: [
      { issuer: 'DJI Enterprise', name: 'DJI Dock 3 Training Certificate' },
      { issuer: 'Enterprise Solutions', name: 'Public Safety Solutions Engineer' },
      { issuer: 'Government of Dubai / RTA', name: 'Valid UAE Driving License' },
      { issuer: 'UAE Authorities', name: 'UAE Freelance Visa' },
    ],
    skillCategories: [
      {
        id: 'procurement',
        title: 'Procurement & Strategic Sourcing',
        subtitle: 'Sourcing, Tenders & Supply Chain',
        skills: [
          { name: 'Strategic Sourcing', mono: 'SRC', note: 'Vetting' },
          { name: 'Semi-Gov Tenders', mono: 'TND', note: 'Dubai Gov' },
          { name: 'RFQ & RFP Operations', mono: 'RFQ', note: 'Bidding' },
          { name: 'Vendor Management', mono: 'VND', note: 'SLAs' },
          { name: 'Contract Negotiation', mono: 'CTR', note: 'Margins' },
          { name: 'Cost Control & POs', mono: 'CST', note: 'Budget' },
        ],
      },
      {
        id: 'drone-uav',
        title: 'Drone & UAV Operations',
        subtitle: 'DJI Enterprise & Flight Systems',
        skills: [
          { name: 'DJI Enterprise Drones', mono: 'DJI', note: 'Partner' },
          { name: 'DJI Dock 3 Certified', mono: 'DCK', note: 'Dock 3' },
          { name: 'Public Safety Solutions', mono: 'SAF', note: 'Security' },
          { name: 'Thermal & LiDAR Payloads', mono: 'PLD', note: 'Sensors' },
          { name: 'Flight Demos & Training', mono: 'DEM', note: 'Support' },
          { name: 'DCAA / GCAA Regulations', mono: 'AIR', note: 'Airspace' },
        ],
      },
      {
        id: 'logistics',
        title: 'Logistics & Customs Clearance',
        subtitle: 'Cross-Border Supply Chain',
        skills: [
          { name: 'Customs Clearance (BOE)', mono: 'BOE', note: 'Clearance' },
          { name: 'SIRA & MOFA Approvals', mono: 'SRA', note: 'SIRA / MOFA' },
          { name: 'DCAA & GCAA Clearance', mono: 'DCA', note: 'Permits' },
          { name: 'Air & Sea Freight', mono: 'FRT', note: 'Forwarding' },
          { name: 'Inventory & Warehousing', mono: 'INV', note: 'Stock' },
          { name: 'Import / Export Compliance', mono: 'TRD', note: 'Free Zone' },
        ],
      },
      {
        id: 'systems',
        title: 'Enterprise Systems & Software',
        subtitle: 'Tools & Technical Foundations',
        skills: [
          { name: 'Odoo Enterprise ERP', mono: 'ERP', note: 'Odoo' },
          { name: 'Advanced MS Excel', mono: 'XLS', note: 'Modeling' },
          { name: 'Basic 3D Blender', mono: 'BLN', note: '3D Content' },
          { name: 'CorelDRAW', mono: 'CDR', note: 'Vector' },
          { name: 'Windows Administration', mono: 'WIN', note: 'Sysadmin' },
          { name: 'Data Analysis & Audit', mono: 'AUD', note: 'Audits' },
        ],
      },
    ],
    skillEvidence: {
      'Strategic Sourcing': [
        'Directly managed AED 25M+ sales in 2026 procurement operations with Dubai semi-government entities.',
        'Secured single largest tender of AED 3.5M with comprehensive supplier cost modeling.',
      ],
      'DJI Enterprise Drones': [
        'Served as authorized ASC Dealer Partner specialist for enterprise UAV positioning.',
        'Official DJI Dock 3 training and certified Public Safety Solutions Engineer.',
      ],
      'Customs Clearance (BOE)': [
        'Handled high-value import/export shipments with complete BOE, HS code, and End-User letter accuracy.',
        'Zero customs detention rate across SIRA, MOFA, DCAA, and GCAA regulated cargo.',
      ],
      'Odoo Enterprise ERP': [
        'End-to-end tracking of purchase requisitions, POs, vendor bills, and real-time inventory counts.',
      ],
    },
    seasons: [
      {
        number: 1,
        title: 'Technical Foundation & Computer Science',
        period: '2016 – 2020',
        synopsis: 'Building a rigorous grounding in computer science, data structures, and computer operations in Pakistan.',
        episodes: [
          {
            code: 'S01 E01',
            title: 'Computer Science Matriculation',
            description: 'Acquired foundational skills in data structures, algorithms, and technical problem-solving at Govt. High School Shujaabad.',
            tags: ['Computer Science', 'Data Structures', 'Foundations'],
            runtime: '2016 – 2018',
            palette: crimson,
          },
          {
            code: 'S01 E02',
            title: 'Intermediate in Computer Science',
            description: 'Advanced technical education at City H.S.S College Shujaabad, enhancing analytical thinking and software systems understanding.',
            tags: ['Analytical Thinking', 'Systems', 'Computer Science'],
            runtime: '2018 – 2020',
            palette: ocean,
          },
        ],
      },
      {
        number: 2,
        title: 'Dubai Entry & High-Precision Operations',
        period: '2022 – 2023',
        synopsis: 'Relocating to Dubai and executing data validation for AI systems and comprehensive warehouse inventory logistics.',
        episodes: [
          {
            code: 'S02 E01',
            title: 'Data Operations at Dukkantek',
            description: 'Auditing high-volume item datasets for computer vision models, managing project procurement, and cross-referencing commercial documents.',
            tags: ['Data Integrity', 'ML Datasets', 'Procurement Support'],
            runtime: 'Dec 2022 – Jul 2023',
            palette: violet,
          },
          {
            code: 'S02 E02',
            title: 'Warehouse & Inventory Mastery',
            description: 'Directing end-to-end inventory management and Odoo ERP tracking at City Commerce to maintain optimal stock levels.',
            tags: ['Inventory Management', 'Odoo ERP', 'Warehousing'],
            runtime: 'Aug 2023 – Dec 2023',
            palette: jade,
          },
        ],
      },
      {
        number: 3,
        title: 'DJI Enterprise UAV & Global Logistics',
        period: '2024 – 2025',
        synopsis: 'Pioneering DJI Enterprise drone sales, consultative engineering, and high-stakes customs clearance for Aerotel and Technoai.',
        episodes: [
          {
            code: 'S03 E01',
            title: 'Air & Sea Logistics Operations',
            description: 'Securing complex import/export documentation, Bills of Entry (BOE), and regulatory approvals at Aerotel FZCO.',
            tags: ['Customs Clearance', 'SIRA & MOFA', 'DCAA Approvals'],
            runtime: 'Feb 2024 – Feb 2025',
            palette: amber,
          },
          {
            code: 'S03 E02',
            title: 'DJI Enterprise UAV Specialist',
            description: 'Authorized ASC Dealer Partner operations: conducted enterprise client demos, public safety consultative solutions, and Dock 3 deployments.',
            tags: ['DJI Enterprise', 'Dock 3 Certified', 'Public Safety'],
            runtime: '2024 – 2025',
            palette: ocean,
          },
        ],
      },
      {
        number: 4,
        title: 'Procurement Team Lead & Semi-Gov Tenders',
        period: 'June 2025 – Present',
        synopsis: 'Directing a 6-member procurement department at Technoai FZE LLC, achieving AED 25M+ sales in 2026 and 70-80% tender win rates.',
        episodes: [
          {
            code: 'S04 E01',
            title: 'Leading the Procurement Division',
            description: 'Managing end-to-end procurement cycles, supplier scorecards, and multi-million AED tender negotiations for semi-government clients in Dubai.',
            tags: ['AED 25M+ Sales', 'Tender Win Rate', 'Team Leadership'],
            runtime: 'June 2025 – Present',
            palette: jade,
          },
        ],
      },
    ],
    topPicks: [
      {
        label: 'TENDER ENGINE',
        title: 'AED 25M+ Sales & Tenders',
        detail: '70–80% semi-gov win rate in Dubai',
        palette: ocean,
      },
      {
        label: 'ENTERPRISE UAV',
        title: 'DJI Dock 3 Certified',
        detail: 'Enterprise UAV Pilot & Public Safety',
        palette: crimson,
      },
      {
        label: 'SUPPLY CHAIN',
        title: 'Customs & Logistics Hub',
        detail: 'SIRA, DCAA clearance & Odoo ERP',
        palette: jade,
      },
    ],
    introSlides: [
      {
        kicker: 'DUBAI, UAE',
        title: 'Muhammad Mubashir Muneer',
        lines: ['Procurement Team Lead & Certified Drone Pilot', 'Managing AED 25M+ sales in 2026 & semi-government tenders in Dubai.'],
        chips: ['Procurement Team Lead', 'DJI Enterprise Pilot', 'Dubai, UAE'],
      },
      {
        kicker: 'STRATEGIC SOURCING',
        title: '70%–80% Tender Win Rate',
        lines: ['Led procurement team of 6 with verified UAE experience.', 'Largest single tender won: AED 3.5M.'],
        chips: ['Semi-Gov Tenders', 'Odoo ERP', 'Vendor Sourcing'],
      },
      {
        kicker: 'ENTERPRISE UAV',
        title: 'DJI Dock 3 & Public Safety Engineer',
        lines: ['Authorized ASC Dealer Partner for DJI Enterprise.', 'Regulatory compliance across SIRA, MOFA, DCAA, and GCAA.'],
        chips: ['DJI Enterprise', 'Dock 3 Certified', 'Public Safety'],
      },
    ],
    order: ['about', 'originals', 'skills', 'picks', 'journey', 'moments', 'story'],
  },
};

/** Helper to retrieve a specific member profile, falling back to Mubashir */
export function getProfile(id?: ProfileId | null): MemberProfile {
  if (id && memberProfiles[id]) {
    return memberProfiles[id];
  }
  return memberProfiles.mubashir;
}

/** Global default exports for backward compatibility */
export const profile = memberProfiles.mubashir;
export const projects = memberProfiles.mubashir.projects;

/** The profile a project belongs to (falls back to Mubashir). */
export function ownerOfProject(projectId: string): MemberProfile {
  return Object.values(memberProfiles).find((m) => m.projects.some((p) => p.id === projectId)) ?? memberProfiles.mubashir;
}

/** Resolve a project's video ids to the screenings they refer to. */
export function projectVideos(project: Project): Screening[] {
  const all = ownerOfProject(project.id).screenings?.flatMap((s) => s.videos) ?? [];
  return (project.videos ?? []).map((id) => all.find((v) => v.id === id)).filter((v): v is Screening => Boolean(v));
}
export const achievements = memberProfiles.mubashir.achievements;
export const certifications = memberProfiles.mubashir.certifications;
export const skillCategories = memberProfiles.mubashir.skillCategories;
export const skillEvidence = memberProfiles.mubashir.skillEvidence;
export const seasons = memberProfiles.mubashir.seasons;
export const topPicks = memberProfiles.mubashir.topPicks;
export const introSlides = memberProfiles.mubashir.introSlides;
export const education = memberProfiles.mubashir.education;
export const experience = memberProfiles.mubashir.experience;

export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
  about: { nav: 'Overview', card: 'Executive Profile', meta: 'Background & Key Facts', palette: violet },
  journey: { nav: 'Experience', card: 'Career Timeline', meta: 'Roles & Progression', palette: amber },
  screenings: { nav: 'Media', card: 'Media', meta: 'Project Demos', palette: violet },
  originals: { nav: 'Initiatives', card: 'Key Initiatives', meta: 'Procurement & Supply Chain Work', palette: crimson },
  picks: { nav: 'Highlights', card: 'Key Metrics', meta: 'Verified Results & Impact', palette: jade },
  skills: { nav: 'Capabilities', card: 'Core Capabilities', meta: 'Procurement, ERP & Compliance', palette: ocean },
  moments: { nav: 'Credentials', card: 'Credentials', meta: 'Certifications & Status', palette: crimson },
  story: { nav: 'CV', card: 'Full CV', meta: 'Downloadable Resumes & Bio', palette: violet },
};

export const droneSectionData = {
  kicker: 'Specialized Domain',
  title: 'Enterprise UAV & Drone Operations',
  summary:
    'Alongside core procurement leadership, handled technical sourcing, client demonstrations, and regulatory documentation for DJI Enterprise UAV deployments in the UAE.',
  items: [
    { label: 'Partner Role', value: 'Authorized ASC Dealer Partner', detail: 'DJI Enterprise product positioning, client demos & technical support' },
    { label: 'Systems', value: 'DJI Dock 3 & Public Safety', detail: 'Training in autonomous dock operations & thermal inspection workflows' },
    { label: 'Compliance', value: 'SIRA, MOFA, MOIAT, DCAA, GCAA', detail: 'Handled product approval documentation & End-User Letters' },
  ],
  cvHref: '/assets/resumes/mubashir-drone-pilot.pdf',
  cvDownload: 'Muhammad_Mubashir_Drone_Pilot.pdf',
};
