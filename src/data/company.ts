export interface ServiceItem {
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  summary: string;
  description: string[];
  highlights: string[];
  iconName:
    | "Ship"
    | "Truck"
    | "FileCheck"
    | "Warehouse"
    | "Wrench"
    | "Briefcase"
    | "Scale";
  image: string;
  documentRequirements?: {
    importDocs: string[];
    exportDocs: string[];
  };
}

export interface IndustryItem {
  id: string;
  name: string;
  tagline: string;
  description: string;
  clients: string[];
  iconName: "HeartPulse" | "Package" | "Plane" | "Landmark" | "Layers";
  image: string;
}

export interface TeamMember {
  name: string;
  role: string;
  credentials: string;
  bio: string;
  specialties: string[];
  initials: string;
}

export const COMPANY_INFO = {
  name: "UTEGI TECHNICAL ENTERPRISES(INT) LTD",
  shortName: "UTEGI TECHNICAL ENTERPRISES(INT) LTD",
  tagline: "Engineers, Clearing & Forwarding Agents, Import & Export",
  establishedYear: 1987,
  incorporationDate: "2nd April 1987",
  incorporationNumber: "13542",
  ordinance: "Company Ordinance Cap. 212 (United Republic of Tanzania)",
  logisticsSince: 1989,
  teamSize: "35+",
  address: {
    street: "Samora Avenue, Above Exim Bank Clock Tower Branch",
    block: "Block No. 159/129",
    poBox: "P.O. Box 2259",
    city: "Dar es Salaam",
    country: "Tanzania",
    full: "Samora Avenue, Above Exim Bank Clock Tower Branch, Block No. 159/129, P.O. Box 2259, Dar es Salaam, Tanzania",
  },
  contact: {
    phone: "+255 22 212 6566",
    phoneRaw: "+255222126566",
    fax: "+255 22 212 4337",
    cell: "+255 713 766 077",
    cellRaw: "+255713766077",
    email: "info@utegitechnical.co.tz",
    hrEmail: "hr@utegitechnical.co.tz",
    website: "www.utegitechnical.co.tz",
    webmailUrl: "https://utegitechnical.co.tz:2096/?login_theme=cpanel",
  },
  vision:
    "Our vision is to be the largest, secured, committed, affordable, credible and internationally trusted logistic cargo service provider.",
  mission:
    "Our Mission is to deliver the best quality service at competitive rate, timely completion of work and professionalism hence erecting strong business relationship among us and our clients.",
  qualityPolicy:
    "We have unlimited transit bond, therefore we can handle any volume of any value in terms of taxes liability through the United Republic of Tanzania.",
  affiliations: [
    {
      acronym: "TAFFA",
      name: "Tanzania Freight Forwarders Association",
      detail:
        "Registered member; our CEO is the immediate past President of TAFFA, where he served two consecutive terms totalling 10 years.",
    },
    {
      acronym: "FIATA",
      name: "International Federation of Freight Forwarders Associations",
      detail: "Registered member of the international freight forwarders association.",
    },
    {
      acronym: "TRA",
      name: "Tanzania Revenue Authority",
      detail:
        "Connected online for lodging customs clearing documents, online tax assessment, online duty payment, and electronic tax clearance.",
    },
    {
      acronym: "TPA",
      name: "Tanzania Ports Authority",
      detail:
        "Connected online for customs clearance, direct port freight forwarding access, and online cargo tracking.",
    },
  ],
};

export const KEY_METRICS = [
  {
    value: "1987",
    label: "Established in Tanzania",
    sublabel: "Incorporated 2nd April 1987 (Cert. No. 13542)",
  },
  {
    value: "2 to 3 Days",
    label: "Customs Clearance",
    sublabel: "Import & export after receipt of documents",
  },
  {
    value: "Unlimited",
    label: "Transit Bond",
    sublabel: "Any volume & value across Tanzania",
  },
  {
    value: "24 / 7",
    label: "35+ Professionals",
    sublabel: "Connected online with TRA & TPA",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    slug: "freight-forwarding",
    title: "Freight Forwarding",
    shortTitle: "Freight Forwarding",
    tagline: "Air, Ocean & Road Freight Forwarding with Direct Port Access",
    summary:
      "Clearing and forwarding across air, ocean, and road with direct port territory access, next day shipping document delivery, and continuous cargo tracking.",
    description: [
      "We provide Clearing and Forwarding Services with professionalism, honesty, integrity, competitive charges and speedy feedback with constant communication supported by the latest technology and equipment.",
      "Covering Air Freight Forwarding, Ocean Freight Forwarding, and Road Freight Forwarding, we handle documentation, customs clearance, and all paperwork associated with inbound and outbound (import/export) cargo prior to departure of the scheduled flight or vessel.",
      "All shipping documents are delivered to your office on the subsequent day of shipment finalization. Through a direct agreement on port freight forwarding, we have full access to port services and operate directly on the territory of the port, reducing delivery time across container handling, storage, repacking, and worldwide container transportation.",
    ],
    highlights: [
      "Air Freight, Ocean Freight, and Road Freight Forwarding",
      "Direct agreement on port freight forwarding with direct port territory access",
      "Shipping documents delivered to your office on the subsequent day after finalization",
      "Storage and repacking of container cargo for import, export, and transit",
      "Complete documentation prepared prior to scheduled flight or vessel departure",
    ],
    iconName: "Ship",
    image:
      "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=760&q=75&fm=webp",
  },
  {
    slug: "logistics-solutions",
    title: "Logistics Solutions",
    shortTitle: "Logistics Solutions",
    tagline: "Air, Road, Rail & Sea Transport Across East & Central Africa",
    summary:
      "Logistics and transport covering air, road, rail, and sea, along with warehousing, handling, planning, and regulatory compliance.",
    description: [
      "We offer logistics and transport that comprise a wide range of services covering air, road, rail, and sea, as well as related services such as warehousing and handling.",
      "In addition to physical transport services, we include planning, organizational, and management services in transportation and logistics negotiation, arranging transport on your behalf in compliance with regulatory authorities to ensure safe and fast delivery to any destined place.",
    ],
    highlights: [
      "All modes of transport: Air, Road, Rail, and Sea",
      "Local and transit goods across East and Central Africa",
      "Warehousing, cargo handling, and project consignments",
      "Planning, organization, negotiation, and regulatory compliance",
    ],
    iconName: "Truck",
    image:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=760&q=75&fm=webp",
  },
  {
    slug: "customs-brokerage",
    title: "Customs Brokerage",
    shortTitle: "Customs Brokerage",
    tagline: "Online TRA & TPA Clearance Within 2 to 3 Days of Document Receipt",
    summary:
      "Licensed customs clearing agents connected online with TRA and TPA to handle import and export clearance by sea, air, and road while avoiding delays and demurrage.",
    description: [
      "With updated customs regulations and procedures, we handle clearance of import and export consignments by sea, air, and road efficiently. Our responsibilities include advising clients in preparing documents, completing appraisement and examination procedures, and handling payments before delivering consignments to their destination.",
      "We are connected online with the Tanzania Revenue Authority (TRA) and Tanzania Ports Authority (TPA) for lodging customs clearing documents, assessing taxes online, paying dues online, clearing taxes electronically, and online cargo tracking.",
      "Our qualified professionals apply eligible customs notifications and exemptions to help avoid delays and heavy demurrage charges, normally clearing both import and export shipments within two to three days after receipt of documents.",
    ],
    highlights: [
      "Normally clears import and export shipments within 2 to 3 days after receiving documents",
      "Connected online with Tanzania Revenue Authority (TRA) & Tanzania Ports Authority (TPA)",
      "Guidance on customs notifications and exemptions to avoid demurrage",
      "Strict compliance: no offshore payments and no unofficial customs clearance",
    ],
    iconName: "FileCheck",
    image:
      "https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=760&q=75&fm=webp",
    documentRequirements: {
      importDocs: [
        "Original Invoice",
        "Packing List",
        "Bill of Lading / Airway Bill (endorsed by the importer or bank)",
        "Insurance Certificate",
        "Purchase Order or Letter of Credit",
        "Import License",
        "Catalogue or Literature (if the goods are chemical)",
      ],
      exportDocs: [
        "Invoice",
        "Packing List",
        "Shipping Instruction",
        "Export License or Permit",
        "Sale Contracts",
      ],
    },
  },
  {
    slug: "contract-warehousing",
    title: "Contract Warehousing",
    shortTitle: "Contract Warehousing",
    tagline: "Warehouse Located Directly Within the Port Area",
    summary:
      "Contract storage facilities situated within the port area to simplify cargo storage, handling, and distribution.",
    description: [
      "We operate a warehouse located directly within the port area, providing reliable warehousing services in Tanzania.",
      "To simplify your supply chain operations, you can utilize our facility for the storage of your products on a contract basis alongside our clearing and forwarding services.",
    ],
    highlights: [
      "Warehouse situated directly within the port area",
      "Product storage available on a contract basis",
      "Integrated with our clearing, forwarding, and container handling services",
    ],
    iconName: "Warehouse",
    image:
      "https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=760&q=75&fm=webp",
  },
  {
    slug: "engineering-services",
    title: "Engineering Services",
    shortTitle: "Engineering Services",
    tagline: "Mechanical & Electrical Building Systems, Civil Works & Vehicle Maintenance",
    summary:
      "Engineering and design services in mechanical and electrical building systems, plumbing, fire protection, wall construction, and vehicle repair and maintenance.",
    description: [
      "Established in 1987 with engineering works at our foundation, we provide engineering and design services in the disciplines of mechanical and electrical building systems.",
      "We are experts in plumbing, fire protection, wall construction, and vehicles repair and maintenance, with capabilities to provide complete engineering, design, and support services for any size project from concept through construction.",
    ],
    highlights: [
      "Mechanical and electrical building systems engineering & design",
      "Plumbing and fire protection systems",
      "Wall construction",
      "Vehicles repair and maintenance",
      "Complete engineering, design, and support from concept through construction",
    ],
    iconName: "Wrench",
    image:
      "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=760&q=75&fm=webp",
  },
  {
    slug: "consultancy-services",
    title: "Consultancy Services",
    shortTitle: "Consultancy Services",
    tagline: "Export, Import, Excise, Customs & Business Advisory",
    summary:
      "Complete consultancy for export, import, excise, customs procedures, enterprise risk management, sustainability, and merger & acquisition guidance.",
    description: [
      "Consultancy is a core part of our domain of services. We offer a complete solution to all your queries and needs related to export, import, excise, customs benefits, and overall procedures, backed by consolidated knowledge, specialization, and years of proven past performance.",
      "In addition to logistics and transportation advisory, our industry specialists deliver business advisory services including merger and acquisition guidance, sustainability, and enterprise risk management, supported by our global network of professionals.",
    ],
    highlights: [
      "Export, import, excise, and customs procedure consultancy",
      "Guidance on customs benefits, regulations, and regional trading blocs (EAC, SADC & COMESA)",
      "Enterprise risk management and sustainability advisory",
      "Merger and acquisition guidance",
    ],
    iconName: "Briefcase",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=760&q=75&fm=webp",
  },
  {
    slug: "conflict-solutions",
    title: "Conflict Solutions",
    shortTitle: "Conflict Solutions",
    tagline: "Expert Resolution for Logistics & Trade Challenges",
    summary:
      "Dedicated specialists providing objective, practical solutions to complex logistics problems with integrity and industry experience.",
    description: [
      "We have experts who provide practical solutions to logistics problems. Clients and investors value our financial discipline, the knowledge and experience of our people, and our functional and geographic resources to resolve operational challenges.",
      "Backed by our global network, objectivity, and integrity, we work to simplify complex logistics and customs matters for our clients.",
    ],
    highlights: [
      "Experienced specialists resolving complex logistics problems",
      "Functional and geographic resources backed by a global network",
      "Objective, trusted advisory and problem resolution",
    ],
    iconName: "Scale",
    image:
      "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=760&q=75&fm=webp",
  },
];

export const INDUSTRIES: IndustryItem[] = [
  {
    id: "government",
    name: "Government",
    tagline: "Trusted by Tanzanian Government Agencies",
    description:
      "We have the experience and resources to work with government agencies across Tanzania.",
    clients: ["Bank of Tanzania", "TANESCO"],
    iconName: "Landmark",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=760&q=75&fm=webp",
  },
  {
    id: "aviation-aerospace",
    name: "Aviation & Aerospace",
    tagline: "Specialized Logistics for the Aviation Industry",
    description:
      "We deliver goods and services worldwide and work with the aviation industry to provide reliable logistics and handling of aviation goods.",
    clients: ["Tanzania Civil Aviation Authority (TCAA)"],
    iconName: "Plane",
    image:
      "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=760&q=75&fm=webp",
  },
  {
    id: "healthcare-pharmaceuticals",
    name: "Healthcare & Pharmaceuticals",
    tagline: "Dedicated Services for Healthcare Clients",
    description:
      "We offer dedicated logistics and customs clearance services tailored to our Healthcare & Pharmaceuticals clients.",
    clients: ["HolleyPharm (T) Ltd"],
    iconName: "HeartPulse",
    image:
      "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=760&q=75&fm=webp",
  },
  {
    id: "consumer-goods",
    name: "Consumer Goods",
    tagline: "Reliable & Affordable Commercial Delivery",
    description:
      "As a provider of reliable logistics and transportation, we provide affordable delivery of goods to commercial, industrial, engineering, and mining customers.",
    clients: [
      "China Railway Engineering Company",
      "Cosmos Properties Limited",
      "China Yong Tan Electric (T) LTD",
      "Congo Loyal Will Mining SPRL",
      "Muhoji General Suppliers",
      "Chloride Exide",
      "Brother Metal Company",
      "Hauchin S.P.R.L Factory",
      "Continental Inter Mining Company S.P.R.L",
      "Pledzer Tanzania Ltd",
    ],
    iconName: "Package",
    image:
      "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=760&q=75&fm=webp",
  },
  {
    id: "textile",
    name: "Textile",
    tagline: "Freight Forwarding to Delivery for Textile Clients",
    description:
      "We have an array of services specifically for our textile industry clients, from freight forwarding through to final delivery.",
    clients: ["NIDA Textile Mills Ltd"],
    iconName: "Layers",
    image:
      "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=760&q=75&fm=webp",
  },
];

export const FEATURED_CLIENTS = [
  "Bank of Tanzania",
  "TANESCO",
  "Tanzania Civil Aviation Authority (TCAA)",
  "China Railway Engineering Company",
  "HolleyPharm (T) Ltd",
  "NIDA Textile Mills Ltd",
  "Chloride Exide",
  "Congo Loyal Will Mining SPRL",
  "China Yong Tan Electric (T) LTD",
  "Cosmos Properties Limited",
];

export const LEADERSHIP_TEAM: TeamMember[] = [
  {
    name: "Mr. Otieno O. Igogo",
    role: "Chairman & CEO",
    credentials: "MBA in Logistics • Immediate Past President, TAFFA (10 Years)",
    bio: "Mr. Otieno O. Igogo is the founder Director of Utegi Technical Enterprises Ltd. He has vast experience in the logistics business and a successful background in the private sector, which has helped shape the vision of the firm. He holds a Master of Business Administration (MBA) Degree in Logistics, serves as Advisor to Regional Trading Blocs (EAC, SADC & COMESA), and is the immediate past President of the Tanzania Freight Forwarders Association (TAFFA), where he served for two consecutive terms totalling 10 years.",
    specialties: [
      "Customs Consultancy",
      "Conflict Management",
      "Advisor: EAC, SADC & COMESA",
    ],
    initials: "OI",
  },
  {
    name: "Ms. Margareth O. Mabada",
    role: "Managing Director",
    credentials: "Bachelor of Business Administration (USA) • 21+ Years Experience",
    bio: "Margareth holds a Bachelor of Business Administration from the USA and brings over 21 years of management experience in Maritime and Surface Transport Logistics. As senior staff responsible for commercial business development, she meets customer needs with warmth, understanding, and practical logistics solutions.",
    specialties: [
      "Maritime & Surface Transport Logistics",
      "Commercial Business Development",
    ],
    initials: "MM",
  },
  {
    name: "Ms. Janeth Igogo-Nyagilo",
    role: "Group Legal Counsel",
    credentials: "LL.M. (Maritime Law) • Advocate of the High Court of Tanzania",
    bio: "Janeth is an Advocate of the High Court of Tanzania and holds a Master of Laws specialized in Maritime Law. Appointed Group Legal Counsel for her senior management experience in both Maritime and Surface Transport Logistics, she helps clients understand the maritime law and legal issues applicable to their shipments.",
    specialties: [
      "Maritime Law",
      "Maritime & Surface Transport Management",
    ],
    initials: "JI",
  },
  {
    name: "Mr. William A. Igogo",
    role: "Finance Manager",
    credentials: "BBA • Modern Port Management, Classification & Valuation of Goods",
    bio: "William holds a Bachelor of Business Administration along with certifications in Modern Port Management, Classification and Valuation of Goods, and Harbour View software in cargo handling. As Finance Manager, he maintains accurate financial records and manages company transactions and disbursements.",
    specialties: [
      "Financial Management & Records",
      "Modern Port Management",
      "Classification & Valuation of Goods",
    ],
    initials: "WI",
  },
];

export const HISTORY_MILESTONES = [
  {
    year: "1987",
    title: "Established & Incorporated",
    description:
      "Registered on 2nd April 1987 as a limited liability company (Certificate of Incorporation No. 13542) under Company Ordinance Cap. 212 in the United Republic of Tanzania, starting with four employees in engineering works.",
  },
  {
    year: "1989",
    title: "Expanded into Logistics & Transport",
    description:
      "Ventured into logistics and transport, specializing in clearing and forwarding of both local and transit goods serving East and Central Africa.",
  },
  {
    year: "TAFFA & FIATA",
    title: "Industry Association Leadership",
    description:
      "Registered members of TAFFA and FIATA, with our CEO serving two consecutive terms totalling 10 years as President of TAFFA.",
  },
  {
    year: "Online TRA & TPA",
    title: "Electronic Customs & Port Integration",
    description:
      "Connected online with Tanzania Revenue Authority and Tanzania Ports Authority for electronic customs lodging, online tax assessment & payment, and online cargo tracking.",
  },
  {
    year: "International",
    title: "Evolution to UTEGI TECHNICAL ENTERPRISES(INT) LTD",
    description:
      "Originally operating in Tanzania as Utegi Technical Enterprises(T) Ltd, the company expanded its reach beyond national borders and adopted the name UTEGI TECHNICAL ENTERPRISES(INT) LTD to reflect its international operations.",
  },
  {
    year: "Today",
    title: "35+ Professionals & Unlimited Transit Bond",
    description:
      "Over 35 dedicated professionals working 24/7 with a port area warehouse and an unlimited transit bond to handle cargo of any volume and tax value across Tanzania and international corridors.",
  },
];
