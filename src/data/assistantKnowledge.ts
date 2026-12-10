import {
  PROJECTS_DATA,
  SAMPLE_DRAWINGS,
  TEAM_MEMBERS,
  JOB_OPENINGS,
  BLOG_POSTS,
} from './siteData';

export type AssistantAction =
  | { type: 'navigate'; tab: string; label: string }
  | { type: 'enquire'; label: string }
  | { type: 'tel'; href: string; label: string }
  | { type: 'mailto'; href: string; label: string }
  | { type: 'external'; href: string; label: string };

export interface AssistantReply {
  answer: string;
  bullets?: string[];
  sources: string[];
  actions?: AssistantAction[];
  followUps?: string[];
}

interface KnowledgeEntry {
  id: string;
  sourceLabel: string;
  title: string;
  keywords: string[];
  phrases: string[];
  summary: string;
  bullets: string[];
  actions: AssistantAction[];
  followUps: string[];
}

const TOTAL_COMPLETED_PROJECTS = PROJECTS_DATA.filter((p) => p.category === 'completed').length;
const TOTAL_ONGOING_PROJECTS = PROJECTS_DATA.filter((p) => p.category === 'ongoing').length;

const KNOWLEDGE_ENTRIES: KnowledgeEntry[] = [
  {
    id: 'company-overview',
    sourceLabel: 'Home & About Us',
    title: 'About 3 Axial Steel Detailing Services',
    keywords: [
      '3axial',
      '3 axial',
      'axial',
      'company',
      'about',
      'overview',
      'founded',
      '2018',
      'history',
      'who',
      'vision',
      'mission',
      'experience',
      'years',
      'aisc',
      'nisd',
      'clients',
      'countries',
      'shop-floor',
      'background',
    ],
    phrases: [
      'who are you',
      'what is 3 axial',
      'about the company',
      'about 3 axial',
      'vision and mission',
      'when was it founded',
      'how many projects',
      'how old',
    ],
    summary:
      '3Axial Steel Detailing Services Pvt Ltd (founded in 2018) is an AISC-licensed partner and NISD member specializing in structural and miscellaneous steel detailing, pre-bid estimation, Tekla 3D BIM modeling, and PE/SE stamped connection engineering.',
    bullets: [
      'Track record: 9+ years of experience, 1,200+ delivered projects, 30+ long-term clients, and 5+ countries served across North America, Europe, and Australia.',
      'Team scale: 120+ in-house Tekla-certified detailers and senior project managers averaging 15+ years of structural erection & fabrication experience.',
      'Founded by shop-floor and field veterans so every drawing bridges structural design intent and practical fabrication.',
      'Vision: To be the most trusted and reliable engineering partner for precision, commitment, and timely delivery.',
      'Mission: Deliver unparalleled professional service and reliable 3D detailing solutions built on trust and precision.',
    ],
    actions: [
      { type: 'navigate', tab: 'about', label: 'Explore About Us' },
      { type: 'enquire', label: 'Request a Quote' },
    ],
    followUps: [
      'Where are your offices located?',
      'What services do you offer?',
      'Who is on the leadership team?',
    ],
  },
  {
    id: 'offices-contact',
    sourceLabel: 'Contact & Global Offices',
    title: 'Global Offices, Phone & Email',
    keywords: [
      'office',
      'offices',
      'location',
      'locations',
      'address',
      'headquarters',
      'hq',
      'bengaluru',
      'bangalore',
      'coimbatore',
      'austin',
      'texas',
      'usa',
      'india',
      'phone',
      'call',
      'number',
      'email',
      'mail',
      'contact',
      'map',
      'maps',
      'hours',
      'timezone',
      'brochure',
      'turnaround',
    ],
    phrases: [
      'where are you located',
      'contact details',
      'phone number',
      'email address',
      'office address',
      'how to reach',
      'how to contact',
      'us office',
      'india office',
      'download brochure',
    ],
    summary:
      '3 Axial operates 24/7 across dual shifts with its Global HQ in Bengaluru, an engineering branch in Coimbatore, and a North American branch in Austin, Texas.',
    bullets: [
      'Global HQ (Bengaluru): 17B, 3rd Floor, Tech Mahindra Road, Opp. Tata Power Gate No. 01, Electronic City Phase 2, Bengaluru, Karnataka - 560100, India.',
      'India Branch (Coimbatore): Door No 438 A, 1st Floor, Kamarajar Rd, Peelamedu, Lakshmipuram, Coimbatore, Tamil Nadu - 641004, India.',
      'USA Branch (Austin, TX): 5900 Balcones Dr Ste 100, Austin, TX 78731, USA.',
      'Direct Phone: +1 (650) 695-6923 (24/7 Senior Estimation Desk covering EST, CST, MST & PST).',
      'Email: info@3axialsteeldetail.com — typical estimator response in 2 to 4 business hours, scope breakdown within 24 hours.',
    ],
    actions: [
      { type: 'navigate', tab: 'contact', label: 'Open Contact & Quote Form' },
      { type: 'tel', href: 'tel:+16506956923', label: 'Call +1 (650) 695-6923' },
      { type: 'mailto', href: 'mailto:info@3axialsteeldetail.com', label: 'Email Team' },
    ],
    followUps: [
      'How fast do you deliver quotes or tender models?',
      'Which countries and time zones do you support?',
      'Request a project bid',
    ],
  },
  {
    id: 'global-delivery',
    sourceLabel: 'Global Delivery Map',
    title: 'Global Delivery & Dual-Shift Coverage',
    keywords: [
      'global',
      'delivery',
      'countries',
      'region',
      'regions',
      'north america',
      'canada',
      'europe',
      'uk',
      'australia',
      'california',
      'denver',
      'chicago',
      'toronto',
      'new york',
      'sydney',
      'shift',
      'dual-shift',
      '24/7',
      'est',
      'cst',
      'mst',
      'pst',
      'overlap',
    ],
    phrases: [
      'countries served',
      'working hours',
      'time zones',
      'which regions',
      'international delivery',
    ],
    summary:
      'Dual-shift engineering pods provide continuous 24-hour coverage overlapping directly with client office hours across North America, Europe, and Australia.',
    bullets: [
      'Active project hubs featured on the Global Delivery Map: California, Denver, Chicago, New York (USA), Toronto (Canada), and Sydney (Australia), backed by Bengaluru & Coimbatore hubs.',
      'Overlapping working hours across EST, CST, MST, and PST for live 3D model reviews, rapid 24-hour RFI resolution, and overnight revision turnarounds.',
      'Deliverables formatted natively in imperial (US AISC) or metric (Canada CISC, Eurocode 3, AS 4100).',
    ],
    actions: [
      { type: 'navigate', tab: 'home', label: 'View Global Delivery Map' },
      { type: 'enquire', label: 'Start a Project' },
    ],
    followUps: [
      'Which structural codes do you follow?',
      'Where are your offices located?',
    ],
  },
  {
    id: 'services-all',
    sourceLabel: 'Services',
    title: 'Core Detailing & Engineering Services',
    keywords: [
      'service',
      'services',
      'offer',
      'capabilities',
      'detail',
      'detailing',
      'what do you do',
      'scope',
      'deliverables',
      'cnc',
      'nc1',
      'dstv',
      'dxf',
      'kss',
      'kiss',
      'fabtrol',
      'fabsuite',
      'imperial',
      'metric',
    ],
    phrases: [
      'what services',
      'what do you offer',
      'what do you detail',
      'your capabilities',
      'list of services',
      'cnc files',
    ],
    summary:
      '3 Axial delivers six integrated steel engineering and detailing services from pre-bid tender modeling to PE-stamped connections and shop-ready CNC files.',
    bullets: [
      '01. Pre-Bid Estimations & ABM: 3D Tekla tender models, structural tonnage takeoffs, preliminary marks, phases & lot sequences (24–48 hr turnaround).',
      '02. Structural Steel Detailing: Zero-clash Tekla 3D models, shop fabrication & GA erection drawings, anchor bolt plans, and CNC files (.NC1, DXF, DSTV, KSS, KISS, FabTrol, FabSuite).',
      '03. Miscellaneous Steel Detailing: Stairs, handrails, guardrails, cage ladders, roof hatches, gratings, bollards, pergolas, mechanical screens, gates, and lintels.',
      '04. Joist & Deck Detailing: Complete lists, bills, and erection packages for Vulcraft, Canam, and New Millennium under SJI/SDI.',
      '05. Connection Design & Stamping: ADSC & IDEA StatiCa FEA calculations with PE/SE stamps across 50 US States and Canada.',
      '06. Research & Development (R&D): Custom Tekla C# Open API plugins, parametric (.uel) components, and automated clash-audit scripts.',
    ],
    actions: [
      { type: 'navigate', tab: 'services', label: 'View Services Page' },
      { type: 'enquire', label: 'Request Service Quote' },
    ],
    followUps: [
      'Tell me about Connection Design & PE Stamping',
      'How do Pre-Bid Estimations & ABM work?',
      'What does Miscellaneous Steel Detailing cover?',
    ],
  },
  {
    id: 'service-estimation',
    sourceLabel: 'Services — Estimations',
    title: 'Pre-Bid Estimations & ABM Takeoffs',
    keywords: [
      'estimation',
      'estimations',
      'estimate',
      'pre-bid',
      'prebid',
      'bid',
      'tender',
      'abm',
      'bill of materials',
      'tonnage',
      'takeoff',
      'takeoffs',
      'quote',
      'pricing',
      'cost',
      'rfq',
      'preliminary',
      'lot',
      '24 hours',
      '48 hours',
    ],
    phrases: [
      'advance bill of materials',
      'pre bid',
      'how much does it cost',
      'get a quote',
      'tender model',
      'material takeoff',
    ],
    summary:
      '3 Axial builds preliminary 3D tender models in Tekla Structures to extract Advance Bill of Materials (ABM), steel tonnage, detailing time, and price estimates for winning bids.',
    bullets: [
      'Includes preliminary marks, phases, and lot sequences for early steel mill ordering and competitive bidding.',
      'Deliverables: 3D Tender Model (.ifc / .tekla), Advance Bill of Materials (ABM), material take-off summary, and bid-phase erection logic.',
      'Turnaround: Estimator review in 2–4 business hours, scope breakdown within 24 hours, and preliminary Tekla tender models & ABM mark lists in 24–48 hours.',
      'Compliant with AISC 360-16 / CISC S16 pre-bid protocols.',
    ],
    actions: [
      { type: 'enquire', label: 'Submit Drawings for Quote' },
      { type: 'navigate', tab: 'contact', label: 'Go to Estimation Desk' },
    ],
    followUps: [
      'What files do you deliver for Structural Steel Detailing?',
      'How do I contact the estimation desk?',
    ],
  },
  {
    id: 'service-misc-joist',
    sourceLabel: 'Services — Misc & Joist/Deck',
    title: 'Miscellaneous Steel & Joist/Deck Detailing',
    keywords: [
      'miscellaneous',
      'misc',
      'stair',
      'stairs',
      'handrail',
      'handrails',
      'guardrail',
      'guardrails',
      'balustrade',
      'ladder',
      'ladders',
      'grating',
      'bollard',
      'bollards',
      'pergola',
      'trellis',
      'gate',
      'dumpster',
      'lintel',
      'lintels',
      'trench',
      'joist',
      'deck',
      'vulcraft',
      'canam',
      'new millennium',
      'millenium',
      'sji',
      'sdi',
      'osha',
      'ada',
      'naamm',
    ],
    phrases: [
      'miscellaneous steel',
      'misc steel',
      'joist and deck',
      'stairs and rails',
      'cage ladder',
    ],
    summary:
      '3 Axial provides dedicated shop and erection packages for both architectural/miscellaneous metalwork and SJI/SDI joist & deck systems.',
    bullets: [
      'Miscellaneous Steel (NAAMM / ADA / OSHA 1910.28 / IBC): Monumental pan & curved stairs, handrails, guardrails, glass balustrades, elevator pit/roof/cage ladders, gratings, floor plates, bollards, pergolas, mechanical roof screens, dumpster/sliding gates, trench drains, and loose lintels.',
      'Joist & Deck (SJI / SDI): Complete lists, bills, erection plans, elevations, sections, bridging, and deck accessories for Vulcraft, Canam, and New Millennium — coordinated with structural detailing or under independent fast-track contracts.',
    ],
    actions: [
      { type: 'navigate', tab: 'services', label: 'Inspect Service Specs' },
      { type: 'navigate', tab: 'drawings', label: 'View Misc Sample Drawings' },
    ],
    followUps: [
      'Do you have sample drawings I can inspect?',
      'Which software platforms do you use?',
    ],
  },
  {
    id: 'connection-design-pe',
    sourceLabel: 'Home & Services — Connection Design',
    title: 'Connection Design & PE/SE Stamping',
    keywords: [
      'connection',
      'connections',
      'stamp',
      'stamped',
      'stamping',
      'pe',
      'se',
      'licensed',
      'engineer',
      'calculation',
      'calculations',
      'fea',
      'adsc',
      'idea statica',
      'statica',
      'ram',
      'seismic',
      'moment',
      'shear',
      'bracing',
      'chevron',
      'truss',
      'base plate',
      'permit',
      '50 states',
    ],
    phrases: [
      'pe stamp',
      'se stamp',
      'connection design',
      'calculation book',
      'idea statica',
      'advance design steel connections',
    ],
    summary:
      '3 Axial provides licensed PE/SE stamped structural connection engineering across all 50 US States and Canadian provinces using ADSC, IDEA StatiCa 3D FEA, and RAM Connection.',
    bullets: [
      'Covers moment, shear, vertical chevron bracing, truss node, heavy industrial base plates, and AISC 341 high-seismic connections.',
      'Full limit-state verification: bolt shear, bearing, block shear, and weld sizing balanced for shop labor and field erection safety.',
      'Deliverables include PE/SE stamped calculation books ready for city permit filing, IDEA StatiCa 3D stress reports, and ADSC verification summaries.',
    ],
    actions: [
      { type: 'navigate', tab: 'services', label: 'View Connection Capabilities' },
      { type: 'enquire', label: 'Request PE Stamped Quote' },
    ],
    followUps: [
      'How does your 3-Tier QA/QC protocol work?',
      'Which structural codes do you comply with?',
    ],
  },
  {
    id: 'qa-qc',
    sourceLabel: 'Home, Services & Drawings',
    title: '3-Tier Zero-Rework Quality Assurance (QA/QC)',
    keywords: [
      'qa',
      'qc',
      'qa/qc',
      'quality',
      'tier',
      '3-tier',
      'rework',
      'zero-rework',
      'clash',
      'zero-clash',
      'audit',
      'checking',
      'checker',
      'accuracy',
      'verification',
      'protocol',
    ],
    phrases: [
      'quality control',
      'quality assurance',
      '3 tier',
      'three tier',
      'zero rework',
      'how do you check drawings',
    ],
    summary:
      'Every drawing package passes a mandatory 3-Tier QA/QC protocol combining automated Tekla C# scripts, senior checker review, and PE/PM sign-off to guarantee 0% shop-floor rework.',
    bullets: [
      'Tier 1 — Automated Model Audit: Custom Tekla C# Open API macros audit every beam, column, and plate for spatial clearances, bolt edge distances, and 3D clashes.',
      'Tier 2 — Senior Peer Review: Seasoned fabrication checkers verify shop fit-up, assembly piece marks, weld throat callouts, paint masks, and shipping envelope limits.',
      'Tier 3 — Structural PE & PM Final Sign-Off: Final contract alignment audit and validation of automated DSTV, NC1, and DXF CNC machine data.',
    ],
    actions: [
      { type: 'navigate', tab: 'services', label: 'Explore QA/QC Architecture' },
      { type: 'navigate', tab: 'drawings', label: 'Inspect Sample Drawings' },
    ],
    followUps: [
      'Tell me about your R&D and Tekla Open API automation',
      'Show sample shop drawings',
    ],
  },
  {
    id: 'codes-standards',
    sourceLabel: 'Services — Global Structural Codes',
    title: 'Global Structural Code Compliance',
    keywords: [
      'code',
      'codes',
      'standard',
      'standards',
      'compliance',
      'aisc',
      '360',
      '341',
      '303',
      'cisc',
      's16',
      'eurocode',
      'bs',
      'en 1993',
      'as 4100',
      '5131',
      'nisd',
      'lrfd',
      'asd',
      'astm',
    ],
    phrases: [
      'structural codes',
      'building codes',
      'aisc 360',
      'cisc s16',
      'eurocode 3',
      'australian standard',
    ],
    summary:
      'Drawing and calculation packages are modeled and formatted to regional structural steel codes across the US, Canada, UK/Europe, and Australia/New Zealand.',
    bullets: [
      'AISC 360-16 (USA — LRFD & ASD) & AISC 303: Commercial, high-rise, and industrial steel framing.',
      'AISC 341-16 (USA Seismic Provisions): High-risk earthquake zones, hospitals, and critical public infrastructure.',
      'CISC S16 (Canada — Metric): Limit-states structural steel design for Canadian standards.',
      'BS EN 1993 / Eurocode 3 (Europe / UK): Standardized European commercial and industrial structures.',
      'AS 4100 & AS/NZS 5131 (Australia / NZ): High-tensile bolting, mining, bulk handling, and infrastructure.',
      'Plus NISD Quality Standard Level 1, SJI/SDI (joist & deck), and NAAMM / ADA / OSHA 1910.28 / IBC (misc steel).',
    ],
    actions: [
      { type: 'navigate', tab: 'services', label: 'See Code Compliance Spiral' },
    ],
    followUps: [
      'Which licensed software platforms do you use?',
      'Do you support both imperial and metric shops?',
    ],
  },
  {
    id: 'software-rnd',
    sourceLabel: 'Home & Services — Software & R&D',
    title: 'Licensed Software & In-House Tekla R&D',
    keywords: [
      'software',
      'tekla',
      'x-steel',
      'sds2',
      'allplan',
      'bluebeam',
      'revu',
      'autocad',
      'advance steel',
      'r&d',
      'research',
      'development',
      'automation',
      'api',
      'open api',
      'c#',
      '.net',
      'plugin',
      'plugins',
      'macro',
      'macros',
      'bim',
      'ifc',
      'uel',
    ],
    phrases: [
      'what software',
      'which software',
      'tekla structures',
      'open api',
      'in-house software',
    ],
    summary:
      '3 Axial works natively in industry-standard licensed BIM/CAD platforms backed by an in-house R&D division building custom Tekla C# Open API automation.',
    bullets: [
      'Detailing & BIM Platforms: Tekla Structures (X-steel), SDS2 by ALLPLAN, Autodesk AutoCAD, Advance Steel, and Bluebeam Revu.',
      'Connection Engineering Engines: IDEA StatiCa (3D FEA), Advance Design Steel Connections (ADSC), and RAM Connection.',
      'R&D Automation Suite: Custom C# .NET Tekla Open API plugins, parametric component (.uel) libraries, automated BOM/report pipelines, and ERP/BIM integration.',
    ],
    actions: [
      { type: 'navigate', tab: 'services', label: 'Explore R&D & Software' },
      { type: 'navigate', tab: 'careers', label: 'View R&D / Tekla Jobs' },
    ],
    followUps: [
      'Are you hiring Tekla or R&D specialists?',
      'How does your 3-Tier QA/QC protocol work?',
    ],
  },
  {
    id: 'sectors',
    sourceLabel: 'About Us — Sector Capabilities',
    title: '8 Specialized Construction Sectors',
    keywords: [
      'sector',
      'sectors',
      'industry',
      'industries',
      'industrial',
      'commercial',
      'conveyor',
      'school',
      'college',
      'educational',
      'mall',
      'convention',
      'hospital',
      'church',
      'plate',
      'duct',
      'pemb',
      'pre-engineered',
      'stadia',
      'stadium',
      'power plant',
      'pipe rack',
      'silo',
      'hopper',
    ],
    phrases: [
      'what sectors',
      'types of buildings',
      'what kind of projects',
      'industries served',
    ],
    summary:
      'Across 1,200+ delivered projects, 3 Axial details steel across 8 specialized construction sectors.',
    bullets: [
      '01. Industrial Structures: Heavy mill framing, pipe racks, furnace & refinery supports.',
      '02. Commercial Buildings: Multi-story office towers, headquarters, mixed-use developments.',
      '03. Conveyor Systems: Transfer towers, conveyor galleries, bents, gravity take-ups.',
      '04. Schools & Colleges: University complexes, auditoriums, sports arenas, gymnasiums.',
      '05. Shopping Malls & Convention Centres: Long-span trusses, atrium skylights, expo halls.',
      '06. Hospitals & Churches: High-seismic clinical wings, vaulted arches, sanctuaries.',
      '07. Plate Work & Duct Work: Heavy ductwork, cyclonic hoppers, bins, silos, chute liners.',
      '08. Pre-Engineered Metal Buildings (PEMB): Rigid clear-span frames, purlins, girts, crane runway beams.',
    ],
    actions: [
      { type: 'navigate', tab: 'about', label: 'View 8 Sector Showcase' },
      { type: 'navigate', tab: 'projects', label: 'Browse Projects' },
    ],
    followUps: [
      'Show completed and ongoing projects',
      'Do you handle seismic hospital steel?',
    ],
  },
  {
    id: 'projects-portfolio',
    sourceLabel: 'Projects Portfolio',
    title: `Projects Portfolio (${PROJECTS_DATA.length} Featured, 1,200+ Delivered)`,
    keywords: [
      'project',
      'projects',
      'portfolio',
      'completed',
      'ongoing',
      'featured',
      'case',
      'build',
      'builds',
      'tons',
      'tonnage',
      'cays',
      'graymont',
      'bryn mawr',
      'substation',
      'lethbridge',
      'csspi',
      'tokai',
      'oklahoma',
      'st. clair',
      'st clair',
      'concrete',
      'wynkoop',
      'redbud',
      'sulphur',
      'miller',
      'campbell',
      'yukon',
    ],
    phrases: [
      'completed projects',
      'ongoing projects',
      'sample projects',
      'show projects',
      'largest project',
      'recent projects',
    ],
    summary: `3 Axial has delivered 1,200+ projects globally. The Projects page showcases ${PROJECTS_DATA.length} featured builds (${TOTAL_COMPLETED_PROJECTS} completed and ${TOTAL_ONGOING_PROJECTS} ongoing) across commercial, industrial, infrastructure, and educational sectors.`,
    bullets: [
      'Largest featured industrial builds: Industrial Process Facility Phase II in Texas, USA (4,200 Tons), Tokai Carbon Facility Phase 02 (3,100 Tons), Miller Industries Expansion in Tennessee (2,800 Tons), and Graymont Industrial Facility (2,400 Tons).',
      'Infrastructure & Healthcare: Oklahoma Children Hospital (1,800 Tons, seismic) and Bryn Mawr Substation in Pennsylvania (850 Tons).',
      'Commercial & Educational highlights: The Wynkoop Plaza in Colorado (1,450 Tons), The Cays Building (1,200 Tons), CSSPI Ecole Francois La Bernarde in Quebec (1,100 Tons), Sulphur PS Gym Auditorium (1,050 Tons), and St. Clair College Welcome Centre in Ontario (780 Tons).',
      'Ongoing builds: The Campbell Bldg. B (1,600 Tons, AISC 360-16) and Yukon 10th Retail Store in Oklahoma (720 Tons).',
    ],
    actions: [
      { type: 'navigate', tab: 'projects', label: 'Browse All Projects' },
      { type: 'enquire', label: 'Discuss Similar Project' },
    ],
    followUps: [
      'Show ongoing projects',
      'What sample drawings can I view?',
    ],
  },
  {
    id: 'sample-drawings',
    sourceLabel: 'Drawings Page',
    title: `Sample Tekla Shop Drawings (${SAMPLE_DRAWINGS.length} Sheets)`,
    keywords: [
      'drawing',
      'drawings',
      'sample',
      'samples',
      'sheet',
      'sheets',
      'shop drawing',
      'shop drawings',
      'ab plan',
      'anchor bolt',
      'embed',
      'erection',
      'framing plan',
      'ga',
      'diagram',
      'pdf',
    ],
    phrases: [
      'sample drawings',
      'shop drawings',
      'anchor bolt plan',
      'erection drawings',
      'view drawings',
    ],
    summary: `The Drawings page displays ${SAMPLE_DRAWINGS.length} inspectable high-resolution sample sheets across 4 categories, with downloadable sample package support.`,
    bullets: [
      'Shop Drawings (4 sheets): Shop Drawing Details 01–04.',
      'AB & Embed Plans (2 sheets): AB Plan & Embed Plans 01–02.',
      'Structural Steel (2 sheets): Structural Framing Plans 01–02.',
      'Miscellaneous Steel (2 sheets): Misc Steel Stair Elevation & Misc Steel Handrail Detail.',
      'Packages include 3-Tier QA/QC verification, PE/SE stamped calculation compatibility, CNC output (.DXF, .NC1, .DSTV, .KSS), and both US imperial and Canadian metric formatting.',
    ],
    actions: [
      { type: 'navigate', tab: 'drawings', label: 'Open Sample Drawings' },
    ],
    followUps: [
      'How does 3-Tier QA/QC check these drawings?',
      'What CNC file formats do you export?',
    ],
  },
  {
    id: 'team-leadership',
    sourceLabel: 'Team Page',
    title: 'Leadership & Engineering Team',
    keywords: [
      'team',
      'leadership',
      'leader',
      'leaders',
      'owner',
      'president',
      'director',
      'vice president',
      'vp',
      'manager',
      'jagatheesh',
      'jamuna',
      'manoj',
      'anand',
      'sathish',
      'antony',
      'selva',
      'people',
      'staff',
      'detailers',
    ],
    phrases: [
      'who runs',
      'who owns',
      'leadership team',
      'management team',
      'project managers',
    ],
    summary: `3 Axial is led by ${TEAM_MEMBERS.length} senior engineering & delivery executives overseeing 120+ in-house Tekla-certified detailers.`,
    bullets: TEAM_MEMBERS.map((m) => `${m.name} — ${m.role}`),
    actions: [
      { type: 'navigate', tab: 'team', label: 'Meet the Team' },
      { type: 'navigate', tab: 'careers', label: 'Join Our Team' },
    ],
    followUps: [
      'What career openings are available right now?',
      'Tell me about 3 Axial’s background',
    ],
  },
  {
    id: 'careers-jobs',
    sourceLabel: 'Careers Page',
    title: `Open Engineering & Growth Roles (${JOB_OPENINGS.length} Positions)`,
    keywords: [
      'career',
      'careers',
      'job',
      'jobs',
      'hiring',
      'opening',
      'openings',
      'vacancy',
      'vacancies',
      'position',
      'positions',
      'apply',
      'resume',
      'cv',
      'bdm',
      'business development',
      'tekla admin',
      'administrator',
      'connection design engineer',
      'r&d specialist',
    ],
    phrases: [
      'open roles',
      'job openings',
      'are you hiring',
      'how to apply',
      'work at 3 axial',
    ],
    summary: `3 Axial currently has ${JOB_OPENINGS.length} full-time openings across Bengaluru (HQ), Coimbatore, and remote locations, with direct application on the Careers page.`,
    bullets: JOB_OPENINGS.map(
      (j) => `${j.title} (${j.department}) — ${j.location}`
    ),
    actions: [
      { type: 'navigate', tab: 'careers', label: 'View & Apply on Careers' },
    ],
    followUps: [
      'What are the requirements for Connection Design Engineer?',
      'Who leads 3 Axial?',
    ],
  },
  {
    id: 'testimonials',
    sourceLabel: 'Home — Word from Clients',
    title: 'Client Testimonials',
    keywords: [
      'client',
      'clients',
      'testimonial',
      'testimonials',
      'review',
      'reviews',
      'feedback',
      'marissa',
      'james',
      'srinath',
      'word from clients',
      'reputation',
    ],
    phrases: [
      'what clients say',
      'word from clients',
      'client reviews',
      'client feedback',
    ],
    summary:
      'Verified clients highlight 3 Axial’s professional management, client-first culture, and readiness for large, complex steel detailing scopes.',
    bullets: [
      'Marissa James (Verified Client): Commended 3 Axial as "among the best in the detailing industry" with highly professional management and readiness for the largest steel detailing projects.',
      'Srinath (Verified Client): Highlighted strong focus on quality, integrity, and capability to handle the most complex steel detailing projects.',
    ],
    actions: [
      { type: 'navigate', tab: 'projects', label: 'See Delivered Projects' },
      { type: 'enquire', label: 'Partner With 3 Axial' },
    ],
    followUps: [
      'Show delivered projects',
      'How do I request a project bid?',
    ],
  },
  {
    id: 'blog-insights',
    sourceLabel: 'Technical Insights',
    title: 'Technical Blog & Engineering Articles',
    keywords: [
      'blog',
      'article',
      'articles',
      'post',
      'posts',
      'insights',
      'digital revolution',
      'mastering connection',
      'win global',
    ],
    phrases: ['blog posts', 'technical articles', 'engineering insights'],
    summary: `3 Axial publishes technical insights covering BIM automation, connection design, and pre-bid estimation.`,
    bullets: BLOG_POSTS.map(
      (b) => `${b.title} (${b.category} · ${b.date} · ${b.readTime}) — ${b.excerpt}`
    ),
    actions: [
      { type: 'navigate', tab: 'services', label: 'Explore Services' },
    ],
    followUps: [
      'Tell me about Connection Design & PE Stamping',
      'How do Pre-Bid Estimations & ABM work?',
    ],
  },
];

const STOP_WORDS = new Set([
  'a',
  'an',
  'and',
  'are',
  'as',
  'at',
  'be',
  'by',
  'can',
  'do',
  'does',
  'for',
  'from',
  'have',
  'how',
  'i',
  'in',
  'is',
  'it',
  'me',
  'my',
  'of',
  'on',
  'or',
  'please',
  'tell',
  'that',
  'the',
  'their',
  'this',
  'to',
  'us',
  'what',
  'when',
  'where',
  'which',
  'who',
  'with',
  'you',
  'your',
]);

function normalize(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^\w\s.#+-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function tokenize(input: string): string[] {
  return normalize(input)
    .split(' ')
    .filter((t) => t.length > 1 && !STOP_WORDS.has(t));
}

function trySpecificDataLookup(qNorm: string, tokens: string[]): AssistantReply | null {
  // 1. Specific project lookup (e.g., "Tokai", "Graymont", "Oklahoma", "ongoing projects", "texas")
  const matchedProjects = PROJECTS_DATA.filter((p) => {
    const hay = `${p.title} ${p.location ?? ''} ${p.sector} ${p.category} ${p.description ?? ''}`.toLowerCase();
    return tokens.some((t) => t.length >= 3 && hay.includes(t));
  });

  if (
    matchedProjects.length > 0 &&
    matchedProjects.length < PROJECTS_DATA.length &&
    (tokens.some((t) =>
      ['ongoing', 'completed', 'industrial', 'commercial', 'educational', 'infrastructure', 'texas', 'canada', 'oklahoma', 'pennsylvania', 'colorado', 'tennessee', 'louisiana', 'quebec', 'ontario', 'alberta'].includes(t)
    ) ||
      matchedProjects.some((p) =>
        tokens.some((t) => t.length >= 4 && p.title.toLowerCase().includes(t))
      ))
  ) {
    const shown = matchedProjects.slice(0, 5);
    return {
      answer: `Found ${matchedProjects.length} matching project${matchedProjects.length > 1 ? 's' : ''} in 3 Axial’s featured portfolio:`,
      bullets: shown.map(
        (p) =>
          `${p.title} (${p.category.toUpperCase()} · ${p.sector}) — ${p.location ?? 'Global'}, ${p.tonnage ?? ''}: ${p.description ?? ''}`
      ),
      sources: ['Projects Portfolio'],
      actions: [
        { type: 'navigate', tab: 'projects', label: 'Open Projects Page' },
        { type: 'enquire', label: 'Request Similar Quote' },
      ],
      followUps: [
        'Show ongoing projects',
        'What sectors do you serve?',
      ],
    };
  }

  // 2. Specific team member lookup
  const matchedMembers = TEAM_MEMBERS.filter((m) =>
    tokens.some((t) => t.length >= 3 && `${m.name} ${m.role}`.toLowerCase().includes(t))
  );
  if (
    matchedMembers.length > 0 &&
    matchedMembers.some((m) =>
      tokens.some((t) => t.length >= 4 && m.name.toLowerCase().includes(t))
    )
  ) {
    return {
      answer: `Here is the matching leadership profile on the 3 Axial team:`,
      bullets: matchedMembers.map((m) => `${m.name} — ${m.role}`),
      sources: ['Team Page'],
      actions: [{ type: 'navigate', tab: 'team', label: 'View Full Team' }],
      followUps: ['Who else is on the leadership team?', 'Are there open career positions?'],
    };
  }

  // 3. Specific job opening lookup
  const matchedJobs = JOB_OPENINGS.filter((j) =>
    tokens.some(
      (t) =>
        t.length >= 3 &&
        `${j.title} ${j.department} ${j.location} ${j.description} ${j.requirements.join(' ')}`
          .toLowerCase()
          .includes(t)
    )
  );
  if (
    matchedJobs.length > 0 &&
    (qNorm.includes('requirement') ||
      qNorm.includes('opening') ||
      qNorm.includes('job') ||
      qNorm.includes('hire') ||
      qNorm.includes('hiring') ||
      qNorm.includes('bdm') ||
      qNorm.includes('tekla admin') ||
      qNorm.includes('r&d'))
  ) {
    return {
      answer: `Found ${matchedJobs.length} matching open role${matchedJobs.length > 1 ? 's' : ''} at 3 Axial:`,
      bullets: matchedJobs.map(
        (j) =>
          `${j.title} (${j.location}) — ${j.description} Key requirements: ${j.requirements.join('; ')}.`
      ),
      sources: ['Careers Page'],
      actions: [{ type: 'navigate', tab: 'careers', label: 'Apply on Careers Page' }],
      followUps: ['How many total openings are there?', 'Where are your offices located?'],
    };
  }

  return null;
}

export const STARTER_QUESTIONS: string[] = [
  'What services does 3 Axial offer?',
  'Where are your offices & contact info?',
  'Explain PE/SE connection stamping',
  'How does 3-Tier QA/QC work?',
  'Which structural codes & software?',
  'Show projects & open career roles',
];

export function queryWebsiteAssistant(rawQuery: string): AssistantReply {
  const qNorm = normalize(rawQuery);
  if (!qNorm) {
    return {
      answer:
        'Ask me anything about 3 Axial Steel Detailing — our services, PE/SE connection stamping, 3-Tier QA/QC, offices, projects, sample drawings, team, or open careers.',
      sources: ['Site Assistant'],
      followUps: STARTER_QUESTIONS.slice(0, 3),
    };
  }

  // Greeting handling
  if (/^(hi|hello|hey|good morning|good afternoon|good evening|greetings)\b/.test(qNorm) && qNorm.length < 28) {
    return {
      answer:
        'Hello! I am the 3 Axial Website Assistant with full knowledge of our detailing services, PE/SE connection engineering, QA/QC workflow, global offices, projects, sample drawings, leadership, and careers. What would you like to know?',
      sources: ['3 Axial Knowledge Base'],
      actions: [
        { type: 'navigate', tab: 'services', label: 'Browse Services' },
        { type: 'enquire', label: 'Request a Quote' },
      ],
      followUps: STARTER_QUESTIONS.slice(0, 4),
    };
  }

  const tokens = tokenize(rawQuery);

  // Check exact data-entity matches first (specific projects, team members, or job requirements)
  const specific = trySpecificDataLookup(qNorm, tokens);
  if (specific) return specific;

  // Score all knowledge entries
  const scored = KNOWLEDGE_ENTRIES.map((entry) => {
    let score = 0;
    for (const phrase of entry.phrases) {
      if (qNorm.includes(phrase)) score += 10;
    }
    for (const kw of entry.keywords) {
      if (qNorm.includes(kw)) {
        score += kw.includes(' ') ? 6 : 4;
      } else {
        for (const tok of tokens) {
          if (kw === tok) score += 5;
          else if (tok.length >= 4 && (kw.includes(tok) || tok.includes(kw))) score += 2;
        }
      }
    }
    const haystack = `${entry.title} ${entry.summary} ${entry.bullets.join(' ')}`.toLowerCase();
    for (const tok of tokens) {
      if (tok.length >= 4 && haystack.includes(tok)) score += 1;
    }
    return { entry, score };
  })
    .filter((s) => s.score >= 4)
    .sort((a, b) => b.score - a.score);

  if (scored.length === 0) {
    return {
      answer:
        'I didn’t find an exact match on the website for that query, but I can tell you about 3 Axial’s 6 detailing services, PE/SE connection stamping, 3-Tier QA/QC, AISC/CISC/Eurocode/AS 4100 standards, 1,200+ projects, offices in Bengaluru, Coimbatore & Austin TX, team, or open careers.',
      bullets: [
        'For custom project scope or pricing, share your GA/structural drawings with our estimation desk for a 24-hour breakdown.',
        'Direct Phone: +1 (650) 695-6923 · Email: info@3axialsteeldetail.com',
      ],
      sources: ['Website Directory'],
      actions: [
        { type: 'enquire', label: 'Request a Quote' },
        { type: 'navigate', tab: 'contact', label: 'Contact Estimation Desk' },
      ],
      followUps: STARTER_QUESTIONS.slice(0, 4),
    };
  }

  const top = scored[0].entry;
  const second = scored.length > 1 && scored[1].score >= Math.max(8, scored[0].score * 0.6) ? scored[1].entry : null;

  const bullets = second
    ? [...top.bullets.slice(0, 4), ...second.bullets.slice(0, 3)]
    : top.bullets;

  const mergedActions: AssistantAction[] = [];
  const seenActionKeys = new Set<string>();
  for (const act of [...top.actions, ...(second?.actions ?? [])]) {
    const key = `${act.type}:${act.label}`;
    if (!seenActionKeys.has(key)) {
      seenActionKeys.add(key);
      mergedActions.push(act);
    }
  }

  return {
    answer: second ? `${top.summary} ${second.summary}` : top.summary,
    bullets,
    sources: second ? [top.sourceLabel, second.sourceLabel] : [top.sourceLabel],
    actions: mergedActions.slice(0, 3),
    followUps: top.followUps,
  };
}
