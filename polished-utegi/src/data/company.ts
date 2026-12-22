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
    | "Scale"
    | "Plane"
    | "Package"
    | "Layers";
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
  name: "UTEGI TECHNICAL ENTREPRISES (INTL) LTD",
  shortName: "UTEGI TECHNICAL ENTREPRISES (INTL) LTD",
  tagline: "Engineers, Clearing & Forwarding Agents, Import & Export",
  founder: "Mr. Otieno O. Igogo",
  establishedYear: 1984,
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
    "To connect people, businesses & communities to a better future through logistics.",
  mission:
    "To become a preferred supply chain company, applying insight, quality service, and innovation to create sustainable growth for businesses and society.",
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
    value: "1984",
    label: "Founded by Mr. Otieno O. Igogo",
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

export const COMPANY_VALUES = [
  {
    title: "Integrity & Best Practices",
    description:
      "We are guided by clear values and apply best practices in our daily work.",
  },
  {
    title: "Professionalism & Quality",
    description:
      "We approach assignments with technical care and focus on dependable service.",
  },
  {
    title: "Client Focus",
    description:
      "We listen to clients' needs and work to deliver the right goods to the right place and person.",
  },
  {
    title: "Compliance",
    description:
      "We arrange transport in line with applicable regulations and support smooth import and export procedures.",
  },
  {
    title: "Sustainable Partnerships",
    description:
      "We build long-term, sustainable business relationships with our clients.",
  },
  {
    title: "Technology & Innovation",
    description:
      "We use modern technology and IT solutions to support responsive, reliable operations.",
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
    title: "Logistics",
    shortTitle: "Logistics",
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
    title: "Customs Clearance",
    shortTitle: "Customs Clearance",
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
    slug: "ict-solutions",
    title: "ICT Solutions Service",
    shortTitle: "ICT Solutions",
    tagline: "Practical ICT Services for Business",
    summary:
      "Network design and installation, computer support and security, web design and development, and ICT equipment supply.",
    description: [
      "We design and install business network infrastructure, including structured cabling, LAN networking, landline phone systems, CCTV, and wireless access points. Our support also covers computer repairs, software installation and updates, antivirus and data security, and preventive maintenance.",
      "Our web services include corporate and business websites, responsive layouts, content and page structure, and website redesigns. We also supply computers and workstations, networking hardware, security and surveillance equipment, and office peripherals.",
      "Tell us about your equipment, network, maintenance, or website requirements and our team will help you identify the right service.",
    ],
    highlights: [
      "Network design, structured cabling, LAN, phone, CCTV, and Wi-Fi installation",
      "Computer repair, software installation and updates, and preventive maintenance",
      "Antivirus and data security support",
      "Responsive business website design, development, and redesign",
      "Supply of computers, network hardware, surveillance equipment, and peripherals",
    ],
    iconName: "Wrench",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=760&q=75&fm=webp",
  },
  {
    slug: "cold-chain-logistics",
    title: "Cold Chain Logistics",
    shortTitle: "Cold Chain Logistics",
    tagline: "Coordinated Transport for Temperature-Sensitive Cargo",
    summary:
      "Plan temperature-sensitive cargo movements around the shipment's specified handling and transport requirements.",
    description: [
      "We coordinate cold-chain logistics for temperature-sensitive cargo, taking the shipment's handling requirements into account when planning transport and routing.",
      "Share the cargo type, required temperature range, route, and timing with our team so suitable arrangements can be confirmed for your shipment.",
    ],
    highlights: [
      "Planning for temperature-sensitive cargo",
      "Transport and route coordination",
      "Handling requirements considered during shipment planning",
    ],
    iconName: "Layers",
    image:
      "https://images.unsplash.com/photo-1581093458791-9d42e3c9f4f4?auto=format&fit=crop&w=760&q=75&fm=webp",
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
    slug: "air-cargo",
    title: "Air Cargo",
    shortTitle: "Air Cargo",
    tagline: "Air Freight Forwarding for Import and Export Shipments",
    summary:
      "Coordinate air cargo forwarding, shipping documentation, customs clearance, and shipment tracking.",
    description: [
      "We arrange air cargo forwarding for import and export shipments, supporting route planning, shipping documents, and customs coordination.",
      "Our team can assist with the required paperwork before departure and keep you informed as your shipment moves through the process.",
    ],
    highlights: [
      "Air freight forwarding for import and export",
      "Shipping documentation support",
      "Customs clearance coordination",
      "Shipment status updates",
    ],
    iconName: "Plane",
    image:
      "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=760&q=75&fm=webp",
  },
  {
    slug: "ocean-cargo",
    title: "Ocean Cargo",
    shortTitle: "Ocean Cargo",
    tagline: "Sea Freight with Direct Dar es Salaam Port Access",
    summary:
      "Arrange ocean cargo forwarding with port access, customs support, and coordination for container shipments.",
    description: [
      "We coordinate ocean cargo forwarding for import, export, and transit shipments, including the documentation and customs steps associated with each consignment.",
      "Our direct port access supports cargo handling and shipment coordination through the Dar es Salaam port area.",
    ],
    highlights: [
      "Ocean freight forwarding for import, export, and transit",
      "Direct access to port services",
      "Container handling and shipment coordination",
      "Customs and shipping documentation support",
    ],
    iconName: "Ship",
    image:
      "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=760&q=75&fm=webp",
  },
  {
    slug: "cross-border-logistics",
    title: "Cross-Border Logistics",
    shortTitle: "Cross-Border Logistics",
    tagline: "Regional Transport Across East and Central Africa",
    summary:
      "Coordinate local and transit cargo movements across East and Central Africa in line with applicable regulations.",
    description: [
      "We coordinate multimodal transport and logistics for local and transit goods moving across East and Central Africa.",
      "Our team can assist with route planning, customs documentation, and arrangements made in compliance with the relevant regulatory authorities.",
    ],
    highlights: [
      "Regional transport across East and Central Africa",
      "Local and transit cargo coordination",
      "Multimodal transport planning",
      "Regulatory and customs documentation support",
    ],
    iconName: "Truck",
    image:
      "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=760&q=75&fm=webp",
  },
  {
    slug: "project-cargo",
    title: "Project Cargo",
    shortTitle: "Project Cargo",
    tagline: "Planned Logistics for Complex Cargo Movements",
    summary:
      "Coordinate project cargo requirements across transport planning, documentation, handling, and delivery.",
    description: [
      "We help plan project cargo movements by coordinating transport, route, documentation, and handling requirements around the needs of each consignment.",
      "Contact our team with your cargo dimensions, weight, origin, destination, and schedule so we can review the scope and discuss suitable arrangements.",
    ],
    highlights: [
      "Shipment-specific transport planning",
      "Route and handling coordination",
      "Import, export, and transit documentation support",
      "Multimodal logistics coordination",
    ],
    iconName: "Package",
    image:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=760&q=75&fm=webp",
  },
  {
    slug: "engineering-services",
    title: "Engineering Services",
    shortTitle: "Engineering Services",
    tagline: "Mechanical & Electrical Building Systems, Civil Works & Vehicle Maintenance",
    summary:
      "Engineering and design services in mechanical and electrical building systems, plumbing, fire protection, wall construction, and vehicle repair and maintenance.",
    description: [
      "Engineering has been part of our work since our founding in 1984. We provide engineering and design services in the disciplines of mechanical and electrical building systems.",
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
    title: "Conflict Resolution",
    shortTitle: "Conflict Resolution",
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
    bio: "Mr. Otieno O. Igogo is the founder Director of UTEGI TECHNICAL ENTREPRISES (INTL) LTD. He has vast experience in the logistics business and a successful background in the private sector, which has helped shape the vision of the firm. He holds a Master of Business Administration (MBA) Degree in Logistics, serves as Advisor to Regional Trading Blocs (EAC, SADC & COMESA), and is the immediate past President of the Tanzania Freight Forwarders Association (TAFFA), where he served for two consecutive terms totalling 10 years.",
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
    year: "1984",
    title: "Founded by Mr. Otieno O. Igogo",
    description:
      "Mr. Otieno O. Igogo established the company, beginning its journey in logistics and supply-chain services.",
  },
  {
    year: "1987",
    title: "Incorporated in Tanzania",
    description:
      "Registered on 2nd April 1987 as a limited liability company (Certificate of Incorporation No. 13542) under Company Ordinance Cap. 212 in the United Republic of Tanzania.",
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
    title: "Evolution to UTEGI TECHNICAL ENTREPRISES (INTL) LTD",
    description:
      "Originally operating in Tanzania as Utegi Technical Enterprises(T) Ltd, the company expanded its reach beyond national borders and adopted the name UTEGI TECHNICAL ENTREPRISES (INTL) LTD to reflect its international operations.",
  },
  {
    year: "Today",
    title: "35+ Professionals & Unlimited Transit Bond",
    description:
      "Over 35 dedicated professionals working 24/7 with a port area warehouse and an unlimited transit bond to handle cargo of any volume and tax value across Tanzania and international corridors.",
  },
];
