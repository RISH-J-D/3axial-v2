import type { Project, SampleDrawing, TeamMember, JobOpening, BlogPost } from '../types';

export const PROJECTS_DATA: Project[] = [
  {
    id: 'proj-1',
    title: 'The Cays Building',
    category: 'completed',
    sector: 'commercial',
    image: '/uploads/2025/07/The-Cays-Buliding.webp',
    location: 'North America',
    tonnage: '1,200 Tons',
    description: 'Multi-story commercial building steel framing with custom entry canopy connections.'
  },
  {
    id: 'proj-2',
    title: 'Graymont Industrial Facility',
    category: 'completed',
    sector: 'industrial',
    image: '/uploads/2025/07/Graymont.webp',
    location: 'USA',
    tonnage: '2,400 Tons',
    description: 'Industrial plant steel detailing with heavy pipe racks and storage hoppers.'
  },
  {
    id: 'proj-3',
    title: 'Bryn Mawr Substation',
    category: 'completed',
    sector: 'infrastructure',
    image: '/uploads/2025/07/Bryn-Mawr-Substation.webp',
    location: 'Pennsylvania, USA',
    tonnage: '850 Tons',
    description: 'Electrical substation support frames and heavy equipment gantries.'
  },
  {
    id: 'proj-4',
    title: 'Lethbridge Housing Complex',
    category: 'completed',
    sector: 'commercial',
    image: '/uploads/2025/07/Lethbridge-Housing.webp',
    location: 'Alberta, Canada',
    tonnage: '950 Tons',
    description: 'Multi-unit residential steel building with balconies and full stair towers.'
  },
  {
    id: 'proj-5',
    title: 'CSSPI Ecole Francois La Bernarde',
    category: 'completed',
    sector: 'educational',
    image: '/uploads/2025/07/CSSPI-Ecole-Francois-La-Bernarde.webp',
    location: 'Quebec, Canada',
    tonnage: '1,100 Tons',
    description: 'School building featuring wide-span roof trusses and gymnasium steel framing.'
  },
  {
    id: 'proj-6',
    title: 'Tokai Carbon Facility Phase 02',
    category: 'completed',
    sector: 'industrial',
    image: '/uploads/2025/07/Tokai-Carbon-Project-02.webp',
    location: 'USA',
    tonnage: '3,100 Tons',
    description: 'Industrial processing mill with heavy steel ductwork and tower frames.'
  },
  {
    id: 'proj-7',
    title: 'Oklahoma Children Hospital',
    category: 'completed',
    sector: 'infrastructure',
    image: '/uploads/2025/07/Oklahoma-Children-Hospital.webp',
    location: 'Oklahoma, USA',
    tonnage: '1,800 Tons',
    description: 'Hospital building steel detailing designed to meet strict seismic safety rules.'
  },
  {
    id: 'proj-8',
    title: 'Industrial Process Facility Phase II',
    category: 'completed',
    sector: 'industrial',
    image: '/uploads/2025/07/Industrial-Process-Facility.webp',
    location: 'Texas, USA',
    tonnage: '4,200 Tons',
    description: 'Chemical plant building with steel walkways, handrails, and tank supports.'
  },
  {
    id: 'proj-9',
    title: 'St. Clair College Welcome Centre',
    category: 'completed',
    sector: 'educational',
    image: '/uploads/2025/07/St.-Clair-College-Welcome-Centre.webp',
    location: 'Ontario, Canada',
    tonnage: '780 Tons',
    description: 'College entrance lobby with clean, exposed architectural steel framing.'
  },
  {
    id: 'proj-10',
    title: 'Concrete Batching Factory',
    category: 'completed',
    sector: 'industrial',
    image: '/uploads/2025/07/Concrete-Factory.webp',
    location: 'USA',
    tonnage: '1,650 Tons',
    description: 'Heavy conveyor bridges and storage silo frames for concrete production.'
  },
  {
    id: 'proj-11',
    title: 'The Wynkoop Plaza',
    category: 'completed',
    sector: 'commercial',
    image: '/uploads/2025/07/The-Wynkoop-2.webp',
    location: 'Colorado, USA',
    tonnage: '1,450 Tons',
    description: 'Commercial office building with clean glass facade support steel.'
  },
  {
    id: 'proj-12',
    title: 'Redbud Elementary School',
    category: 'completed',
    sector: 'educational',
    image: '/uploads/2025/07/Redbud-Elementary.webp',
    location: 'USA',
    tonnage: '890 Tons',
    description: 'Elementary school building with joist and deck layouts plus cafeteria steel.'
  },
  {
    id: 'proj-13',
    title: 'Sulphur PS Gym Auditorium',
    category: 'completed',
    sector: 'educational',
    image: '/uploads/2025/07/Sulphur-PS-Gym-Auditorium.webp',
    location: 'Louisiana, USA',
    tonnage: '1,050 Tons',
    description: 'Wide-span roof joists and catwalk framing for a high school auditorium.'
  },
  {
    id: 'proj-14',
    title: 'Miller Industries Expansion',
    category: 'completed',
    sector: 'industrial',
    image: '/uploads/2025/07/Miller_Industries1.webp',
    location: 'Tennessee, USA',
    tonnage: '2,800 Tons',
    description: 'Factory expansion featuring heavy overhead crane beams and girders.'
  },
  {
    id: 'proj-15',
    title: 'The Campbell Bldg. B',
    category: 'ongoing',
    sector: 'commercial',
    image: '/projects/The Campbell Bldg.B preview.webp',
    location: 'USA',
    tonnage: '1,600 Tons',
    description: 'Current commercial office building detailed to AISC 360-16 rules.'
  },
  {
    id: 'proj-16',
    title: 'Yukon 10th Retail Store',
    category: 'ongoing',
    sector: 'commercial',
    image: '/projects/Yukon 10th Retail Store preview.webp',
    location: 'Oklahoma, USA',
    tonnage: '720 Tons',
    description: 'Retail store steel framing with roof joist seats and parapet steel.'
  }
];

export const SAMPLE_DRAWINGS: SampleDrawing[] = [
  {
    id: 'sd-1',
    title: 'Shop Drawing Detail 01',
    category: 'shop',
    categoryLabel: 'Shop Drawings',
    image: '/uploads/2025/08/Shop-Drawings-1-400x284.webp'
  },
  {
    id: 'sd-2',
    title: 'Shop Drawing Detail 02',
    category: 'shop',
    categoryLabel: 'Shop Drawings',
    image: '/uploads/2025/08/Shop-Drawings-2-400x284.webp'
  },
  {
    id: 'sd-3',
    title: 'Shop Drawing Detail 03',
    category: 'shop',
    categoryLabel: 'Shop Drawings',
    image: '/uploads/2025/08/Shop-Drawings-3-400x284.webp'
  },
  {
    id: 'sd-4',
    title: 'Shop Drawing Detail 04',
    category: 'shop',
    categoryLabel: 'Shop Drawings',
    image: '/uploads/2025/08/Shop-Drawings-4-400x284.webp'
  },
  {
    id: 'sd-5',
    title: 'AB Plan & Embed Plan 01',
    category: 'ab',
    categoryLabel: 'AB & Embed Plans',
    image: '/uploads/2025/08/AB-Plan-And-Embed-Plan-Drawings-1-400x284.webp'
  },
  {
    id: 'sd-6',
    title: 'AB Plan & Embed Plan 02',
    category: 'ab',
    categoryLabel: 'AB & Embed Plans',
    image: '/uploads/2025/08/AB-Plan-And-Embed-Plan-Drawings-2-400x284.webp'
  },
  {
    id: 'sd-7',
    title: 'Structural Framing Plan 01',
    category: 'structural',
    categoryLabel: 'Structural Steel',
    image: '/uploads/2025/08/Structural-steel-Drawings-1-400x284.webp'
  },
  {
    id: 'sd-8',
    title: 'Structural Framing Plan 02',
    category: 'structural',
    categoryLabel: 'Structural Steel',
    image: '/uploads/2025/08/Structural-steel-Drawings-2-400x284.webp'
  },
  {
    id: 'sd-9',
    title: 'Misc Steel Stair Elevation',
    category: 'misc',
    categoryLabel: 'Miscellaneous Steel',
    image: '/uploads/2025/08/Miscellaneous-Steel-Drawings-1-400x284.webp'
  },
  {
    id: 'sd-10',
    title: 'Misc Steel Handrail Detail',
    category: 'misc',
    categoryLabel: 'Miscellaneous Steel',
    image: '/uploads/2025/08/Miscellaneous-Steel-Drawings-2-400x284.webp'
  }
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'tm-1',
    name: 'Jagatheesh R',
    role: 'President / Owner',
    image: '/uploads/2025/07/jagatheesh-r.webp',
    description:
      "A structural steel detailing professional with 20+ years of experience across various engineering service companies and leadership positions. Possesses strong expertise in structural steel detailing, engineering services, business strategy, and international client relationships. Leads 3Axial's vision, business growth, operational excellence, and long-term development."
  },
  {
    id: 'tm-2',
    name: 'Jamuna Kumar',
    role: 'Director',
    image: '/uploads/2025/07/jamuna-kumar.webp',
    description:
      "Plays a key role in the company's leadership and strategic direction. Contributes to organizational development, corporate administration, business planning, and management decisions. Supports the company's sustainable growth and overall business objectives."
  },
  {
    id: 'tm-3',
    name: 'Manoj Kumar',
    role: 'Vice President',
    image: '/uploads/2025/07/5-1.webp',
    description:
      "A sales and business development professional with 15+ years of experience in the engineering services industry. Specializes in business development, client relationship management, strategic sales, and international market expansion. Drives business opportunities and strengthens 3Axial's presence across USA and Canada."
  },
  {
    id: 'tm-7',
    name: 'Selva Perumal',
    role: 'Head - Execution & Deliveries',
    image: '/uploads/2025/07/3.webp',
    description:
      'A structural steel detailing professional with 14+ years of experience in project execution and delivery management. Specializes in Tekla Structures, SDS2, team leadership, project planning, and quality control. Oversees project execution, resource allocation, and timely delivery.'
  },
  {
    id: 'tm-4',
    name: 'Anand Kailash',
    role: 'Sr. Project Manager',
    image: '/uploads/2025/07/4-2.webp',
    description:
      'A structural steel detailing professional with 15+ years of experience in large-scale and heavy-tonnage projects. Expertise in Tekla Structures, SDS2, project planning, manpower management, and quality assurance. Leads project teams and ensures efficient execution and on-time delivery.'
  },
  {
    id: 'tm-5',
    name: 'Sathish Subramanian',
    role: 'Project Manager',
    image: '/uploads/2025/07/1-3.webp',
    description:
      'A structural steel detailing professional with 12+ years of experience, specializing in miscellaneous steel detailing. Experienced in Tekla Structures, 3D modelling, team leadership, and project management. Focuses on workflow optimization, quality, and efficient project execution.'
  },
  {
    id: 'tm-6',
    name: 'Antony Arokiam Ulaganathan',
    role: 'Project Manager',
    image: '/uploads/2025/07/2-3.webp',
    description:
      'A structural steel detailing professional with 15+ years of experience in the AISC detailing industry. Specializes in Tekla Structures, technical checking, fabrication drawings, quality control, and US client coordination. Focuses on project excellence, team performance, and timely delivery.'
  }
];

export const JOB_OPENINGS: JobOpening[] = [
  {
    id: 'job-1',
    title: 'Business Development Manager – BDM',
    department: 'Sales & Client Growth',
    location: 'Bangalore (HQ) / Remote',
    description: 'We are looking for a Business Development Manager to build client relationships and grow our global steel detailing business. Clear communication and experience selling B2B services in the construction or steel industry are essential.',
    requirements: [
      '5+ years in B2B construction or steel sales',
      'Knowledge of US (AISC) or Canadian (CISC) steel markets',
      'Proven success winning international clients',
      'Strong negotiation and proposal writing skills'
    ]
  },
  {
    id: 'job-2',
    title: 'Connection Design Engineer',
    department: 'Structural Engineering',
    location: 'Bangalore (HQ) / Coimbatore Branch',
    description: 'We are looking for a Connection Design Engineer to design safe, practical, code-compliant steel joints for a wide range of buildings. Strong knowledge of AISC 360/341 rules and tools like RAM, STAAD.Pro, or IDEA StatiCa is preferred.',
    requirements: [
      'B.Tech / M.Tech in Civil or Structural Engineering',
      'Hands-on skill with IDEA StatiCa & RAM Connection',
      'Solid understanding of AISC & CISC building codes',
      'PE stamping experience is an added plus'
    ]
  },
  {
    id: 'job-3',
    title: 'Research & Development (R & D) Specialist',
    department: 'Tekla Automation & BIM',
    location: 'Bangalore (HQ)',
    description: 'We are growing our in-house R&D team to speed up steel detailing with smarter software. You will build Tekla C# Open API plugins, custom tools, and automated workflows.',
    requirements: [
      'Experience with Tekla Open API (C# / .NET)',
      'Background in streamlining 3D BIM workflows',
      'Strong coding and problem-solving skills',
      'Interest in automating structural drafting tasks'
    ]
  },
  {
    id: 'job-4',
    title: 'Tekla Administrator',
    department: 'Systems & CAD Operations',
    location: 'Bangalore (HQ) / Coimbatore Branch',
    description: 'We need an experienced Tekla Administrator to support our detailing teams. You will manage Tekla Structures licenses, firm folders, templates, and clean project setups.',
    requirements: [
      'Strong Tekla Structures administration skills',
      'Experience setting up custom drawing templates & settings',
      'License server management and team support',
      'Quality setup for shop and erection drawings'
    ]
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'blog-1',
    title: 'How 3D Technology Is Changing Steel Detailing',
    date: 'June 2025',
    readTime: '5 min read',
    category: 'BIM & Automation',
    image: '/uploads/2025/07/medium-vecteezy_london-uk-november-24-2016-heathrow-express-train-to_16108060_medium-1080x675.webp',
    excerpt: 'From 2D paper drawings to 3D Tekla modeling — see how digital clash checks and shop files help steel go up faster on site.',
    content: 'Welcome to the 3 Axial blog. Steel detailing has grown from 2D paper drafting into accurate 3D modeling. With Tekla Structures, our teams spot clashes early, print accurate material lists (ABM) quickly, and keep shop work and site erection running smoothly.'
  },
  {
    id: 'blog-2',
    title: 'Smarter Steel Connection Design with ADSC & Tekla',
    date: 'May 2025',
    readTime: '4 min read',
    category: 'Engineering Standards',
    image: '/uploads/2025/07/Industrial-Process-Facility.webp',
    excerpt: 'Safe joints matter on every build. Learn how ADSC and IDEA StatiCa check shear, moment, and bracing connections to AISC rules.',
    content: 'Safe connections are the backbone of every steel structure. Tools like ADSC and IDEA StatiCa let our engineers optimize plate sizes, bolt counts, and welds while meeting local building codes cleanly.'
  },
  {
    id: 'blog-3',
    title: 'How Accurate Pre-Bid Estimates Help Win More Projects',
    date: 'April 2025',
    readTime: '3 min read',
    category: 'Bidding & Cost Control',
    image: '/uploads/2025/07/The-Wynkoop-2.webp',
    excerpt: 'Clear 3D tender models and material lists give steel fabricators reliable steel weights so they can bid with confidence.',
    content: 'Strong pre-bid estimates give steel fabricators a real edge. By building quick 3D models in Tekla, 3 Axial provides dependable steel weights, timelines, and early material lists before contracts are signed.'
  }
];
