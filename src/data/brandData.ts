import type { CareerRole, GalleryPhotoRecord, ServiceItem } from '../lib/types';

export const BRAND_INFO = {
  brandName: 'JBS Developers',
  legalEntity: 'JAGDAMBA BUILD SOLUTIONS Pvt. Ltd.',
  registeredTitle: 'JAGDAMBA BUILD SOLUTIONS Pvt. Ltd.',
  phoneDisplay: '9319195524',
  phoneHref: 'tel:+919319195524',
  whatsappHref:
    'https://wa.me/919319195524?text=' +
    encodeURIComponent(
      'Hello JBS Developers, I would like to enquire about construction, interiors, or real estate services in Greater Noida West.'
    ),
  officeAddress: 'Gaur City Center, Sector 4, Greater Noida West - 201318',
  regionLabel: 'Greater Noida West & NCR',
  officeHours: 'Monday to Friday, 10:00 AM – 6:00 PM',
  mapEmbedUrl:
    'https://www.openstreetmap.org/export/embed.html?bbox=77.4220%2C28.6005%2C77.4360%2C28.6105&layer=mapnik&marker=28.6056%2C77.4290',
  mapExternalUrl:
    'https://www.google.com/maps/search/?api=1&query=Gaur+City+Center+Sector+4+Greater+Noida+West+201318',
} as const;

// Exact generated architectural photography paths from Phase 1
export const IMAGES = {
  hero: '/src/assets/images/hero_architecture_1798294241705.jpg',
  residential: '/src/assets/images/residential_villa_1798294242614.jpg',
  commercial: '/src/assets/images/commercial_complex_1798294242444.jpg',
  interiorLiving: '/src/assets/images/luxury_interior_1798294242507.jpg',
  interiorKitchen: '/src/assets/images/interior_kitchen_1798294242336.jpg',
  siteProgress: '/src/assets/images/site_progress_1798294243679.jpg',
} as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'residential',
    number: '01',
    title: 'Residential Construction',
    shortTitle: 'Residential',
    summary:
      'Foundation-to-handover construction for independent homes, builder floors, and custom villas across Greater Noida West and NCR with documented stage quality checks.',
    enquiryValue: 'Residential Construction',
    imageUrl: IMAGES.residential,
    deliverables: [
      'Soil testing, architectural drawings & structural RCC design',
      'Excavation, foundation, framing & brick/AAC masonry',
      'Electrical conduits, plumbing, waterproofing & terrace treatment',
      'Flooring, elevation stone/wood cladding, painting & final handover',
    ],
    timelineNote: 'Typical delivery: 10–14 months per plot',
    bestFor: 'Plot owners, families & independent villa builds',
  },
  {
    id: 'commercial',
    number: '02',
    title: 'Commercial Construction',
    shortTitle: 'Commercial',
    summary:
      'Engineered commercial buildings, retail showrooms, office floors, and mixed-use spaces built for structural longevity, compliance readiness, and efficient floor plates.',
    enquiryValue: 'Commercial Construction',
    imageUrl: IMAGES.commercial,
    deliverables: [
      'Column-free span planning & structural engineering',
      'Curtain-wall glazing, granite/ACP facades & lobby finishes',
      'HVAC ducting provisions, fire-safety readiness & electrical risers',
      'Milestone-tracked civil execution & site safety supervision',
    ],
    timelineNote: 'Milestone-based BOQ & transparent billing',
    bestFor: 'Businesses, showroom owners & commercial investors',
  },
  {
    id: 'interiors',
    number: '03',
    title: 'Turnkey Interior Design & Execution',
    shortTitle: 'Interiors',
    summary:
      'Thoughtful spatial planning and single-team execution covering modular kitchens, wardrobes, false ceilings, lighting, veneers, and Italian marble or timber finishes.',
    enquiryValue: 'Interiors',
    imageUrl: IMAGES.interiorLiving,
    deliverables: [
      '2D layouts, 3D concept views & material finish boards',
      'Factory-finished modular kitchens, wardrobes & vanity units',
      'Fluted wood panelling, cove lighting & smart switches',
      'Complete on-site civil modifications, painting & deep cleaning',
    ],
    timelineNote: 'Typical handover: 45–90 days post design sign-off',
    bestFor: 'New apartments, villas & corporate office fit-outs',
  },
  {
    id: 'real-estate',
    number: '04',
    title: 'Real Estate Advisory (Sale & Purchase)',
    shortTitle: 'Property Sale / Purchase',
    summary:
      'End-to-end advisory for buying, selling, and evaluating residential plots, ready flats, commercial shops, and office spaces in Greater Noida West and adjoining NCR corridors.',
    enquiryValue: 'Buy Property',
    imageUrl: IMAGES.hero,
    deliverables: [
      'Shortlisting verified residential & commercial inventory',
      'Local market pricing benchmarks & site inspection visits',
      'Seller listing support, buyer coordination & negotiation',
      'Documentation coordination through registry & possession',
    ],
    timelineNote: 'Active coverage: Greater Noida West, Noida Extension & Noida',
    bestFor: 'Homebuyers, sellers & long-term property investors',
  },
];

export const STARTER_GALLERY_PHOTOS: GalleryPhotoRecord[] = [
  {
    id: 'starter-01-mixed-use',
    title: 'Commercial & Residential Courtyard Complex',
    category: 'Commercial',
    location: 'Sector 4, Greater Noida West',
    date: 'November 2026',
    imageUrl: IMAGES.hero,
    description:
      'Golden-hour facade elevation highlighting travertine vertical fins, glass glazing, and landscaped retail courtyard.',
    sortOrder: 1,
    createdBy: 'starter',
    source: 'starter',
  },
  {
    id: 'starter-02-villa',
    title: 'Modern Cantilevered Family Villa',
    category: 'Residential',
    location: 'Greater Noida West',
    date: 'October 2026',
    imageUrl: IMAGES.residential,
    description:
      'Three-level turnkey residence built from foundation to handover with teak soffits, travertine cladding, and glass balconies.',
    sortOrder: 2,
    createdBy: 'starter',
    source: 'starter',
  },
  {
    id: 'starter-03-office',
    title: 'Corner Commercial Showroom & Office Block',
    category: 'Commercial',
    location: 'Noida Extension Corridor',
    date: 'September 2026',
    imageUrl: IMAGES.commercial,
    description:
      'Double-height glass reception atrium paired with dark slate cladding and paved granite forecourt.',
    sortOrder: 3,
    createdBy: 'starter',
    source: 'starter',
  },
  {
    id: 'starter-04-living',
    title: 'Fluted Walnut Living Room Fit-Out',
    category: 'Interiors',
    location: 'Gaur City, Sector 4',
    date: 'December 2026',
    imageUrl: IMAGES.interiorLiving,
    description:
      'Turnkey interior execution featuring Italian marble flooring, recessed warm cove lighting, and custom walnut wall panelling.',
    sortOrder: 4,
    createdBy: 'starter',
    source: 'starter',
  },
  {
    id: 'starter-05-kitchen',
    title: 'Matte Charcoal Modular Kitchen & Dining',
    category: 'Interiors',
    location: 'Sector 16C, Greater Noida West',
    date: 'November 2026',
    imageUrl: IMAGES.interiorKitchen,
    description:
      'Custom handle-less cabinetry with honed veined marble island, integrated appliances, and warm brass pendant fixtures.',
    sortOrder: 5,
    createdBy: 'starter',
    source: 'starter',
  },
  {
    id: 'starter-06-rcc',
    title: 'RCC Superstructure & Slab Formwork',
    category: 'Site Progress',
    location: 'Techzone IV, Greater Noida West',
    date: 'December 2026',
    imageUrl: IMAGES.siteProgress,
    description:
      'Scheduled structural engineering progress inspection with column reinforcement, slab shuttering, and site safety fencing.',
    sortOrder: 6,
    createdBy: 'starter',
    source: 'starter',
  },
];

export const CAREER_ROLES: CareerRole[] = [
  {
    id: 'site-engineer',
    title: 'Site Engineer (Civil)',
    department: 'Engineering',
    location: 'Greater Noida West',
    experience: '2–5 years',
    type: 'Full-Time · On-Site',
    summary:
      'Oversee daily structural and finishing execution across residential and commercial sites, ensuring adherence to drawings, BBS, and quality checklists.',
    responsibilities: [
      'Coordinate bar bending schedules, concrete pours, and curing logs',
      'Verify material quality and daily labour progress reports',
      'Track site milestones against project schedules',
    ],
  },
  {
    id: 'interior-designer',
    title: 'Interior Designer',
    department: 'Design',
    location: 'Gaur City Center, Sector 4',
    experience: '1–4 years',
    type: 'Full-Time · Office & Site',
    summary:
      'Develop practical 2D layouts, 3D renders, material specifications, and working drawings for turnkey residential and commercial interiors.',
    responsibilities: [
      'Lead client space-planning and material selection meetings',
      'Prepare AutoCAD working drawings and BOQ schedules',
      'Conduct periodic site checks during carpentry and lighting stages',
    ],
  },
  {
    id: 'sales-executive',
    title: 'Sales / Real Estate Executive',
    department: 'Sales',
    location: 'Greater Noida West & Noida',
    experience: '1–4 years',
    type: 'Full-Time',
    summary:
      'Handle incoming enquiries for property sale/purchase and turnkey construction leads, conduct site visits, and build long-term client trust.',
    responsibilities: [
      'Manage buyer, seller, and construction consultation pipelines',
      'Coordinate property inspections around Gaur City and NCR',
      'Maintain transparent follow-ups and documentation handoffs',
    ],
  },
  {
    id: 'project-supervisor',
    title: 'Project Supervisor',
    department: 'Operations',
    location: 'Greater Noida West',
    experience: '3–7 years',
    type: 'Full-Time · On-Site',
    summary:
      'Supervise vendor teams, material logistics, safety practices, and finishing quality across active civil and interior execution sites.',
    responsibilities: [
      'Sequence masonry, plumbing, electrical, and finishing teams',
      'Monitor material inward/outward registers to reduce wastage',
      'Report daily site photographs and snag lists to project leads',
    ],
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Consultation & Site Visit',
    description:
      'We inspect the plot, flat, or commercial space in Greater Noida West and align on scope, budget expectations, and timeline.',
  },
  {
    step: '02',
    title: 'Design, Drawings & Transparent BOQ',
    description:
      'Architectural layouts, material schedules, and itemised cost estimates are finalised clearly before mobilisation begins.',
  },
  {
    step: '03',
    title: 'Supervised Execution',
    description:
      'Dedicated site engineers and supervisors execute each phase with photographic progress updates and stage quality checks.',
  },
  {
    step: '04',
    title: 'Handover & Ongoing Support',
    description:
      'Snag-list verification, final documentation, and clean handover ready for immediate residential or commercial occupancy.',
  },
] as const;
