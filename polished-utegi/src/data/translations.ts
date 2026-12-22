import type { Language } from "@/components/PreferencesProvider";

export const UI_TEXT: Record<
  Language,
  {
    nav: {
      home: string;
      about: string;
      services: string;
      news: string;
      careers: string;
      contact: string;
      getQuote: string;
      callDesk: string;
      search: string;
    };
    hero: {
      badge: string;
      titleStart: string;
      titleHighlight: string;
      subtitle: string;
      ctaQuote: string;
      ctaServices: string;
      pillClearance: string;
      pillBond: string;
      pillWarehouse: string;
    };
    desk: {
      eyebrow: string;
      title: string;
      serviceLabel: string;
      refLabel: string;
      refPlaceholder: string;
      contactLabel: string;
      contactPlaceholder: string;
      submitBtn: string;
      statusOption: string;
    };
    sections: {
      whatWeDo: string;
      coreServices: string;
      viewAllServices: string;
      learnMore: string;
      industriesEyebrow: string;
      trustedTitle: string;
      exploreIndustries: string;
      ctaTitle: string;
      ctaSubtitle: string;
      requestQuote: string;
    };
    calculator: {
      eyebrow: string;
      title: string;
      subtitle: string;
      ocean: string;
      air: string;
      specsTitle: string;
      totalVolume: string;
      grossWeight: string;
      containerFit: string;
      chargeableWeight: string;
      useSpecsBtn: string;
    };
    checklist: {
      eyebrow: string;
      title: string;
      subtitle: string;
      cardTitle: string;
      cardSubtitle: string;
      importTab: string;
      exportTab: string;
      docsChecked: string;
      startBtn: string;
    };
    footer: {
      description: string;
      services: string;
      company: string;
      hq: string;
      webmail: string;
      rights: string;
    };
  }
> = {
  en: {
    nav: {
      home: "Home",
      about: "About Us",
      services: "Services",
      news: "News & Events",
      careers: "Careers",
      contact: "Contact",
      getQuote: "Get a Quote",
      callDesk: "Call Desk",
      search: "Search",
    },
    hero: {
      badge: "Est. 1984 | Dar es Salaam | TAFFA & FIATA",
      titleStart: "Freight Forwarding, Customs & Engineering Across ",
      titleHighlight: "East & Central Africa",
      subtitle:
        "UTEGI TECHNICAL ENTERPRISES (INTL) LTD combines online TRA & TPA customs clearance, an unlimited Tanzania transit bond, and direct Dar es Salaam port access to move your cargo without delays.",
      ctaQuote: "Get a Freight Quote",
      ctaServices: "Explore Services",
      pillClearance: "2 to 3 Day Target Clearance",
      pillBond: "Unlimited Transit Bond",
      pillWarehouse: "Port Area Warehouse",
    },
    desk: {
      eyebrow: "24/7 Operations Desk",
      title: "Quick Trial Order or Cargo Status Desk",
      serviceLabel: "Service Needed",
      refLabel: "Bill of Lading / Airway Bill (Optional)",
      refPlaceholder: "Enter B/L or AWB number if available",
      contactLabel: "Your Phone or Email *",
      contactPlaceholder: "Phone number or business email",
      submitBtn: "Connect With Our Operations Desk",
      statusOption: "Online Cargo Status Check (TRA / TPA)",
    },
    sections: {
      whatWeDo: "What We Do",
      coreServices: "Core Services",
      viewAllServices: "View All Services",
      learnMore: "Learn more",
      industriesEyebrow: "Industries & Clients",
      trustedTitle: "Trusted by Institutions & Industry Leaders",
      exploreIndustries: "Explore Industries",
      ctaTitle: "Ready to Move Your Cargo Faster?",
      ctaSubtitle:
        "Make a trial order with us and experience timely information, short transit periods, and smooth clearance.",
      requestQuote: "Request a Quote",
    },
    calculator: {
      eyebrow: "Freight Planning Utility",
      title: "CBM & Chargeable Weight Calculator",
      subtitle:
        "Compute shipment cubic meters (CBM), container fit, or IATA air chargeable weight before requesting your freight forwarding quote.",
      ocean: "Ocean Freight",
      air: "Air Freight",
      specsTitle: "Calculated Cargo Specs",
      totalVolume: "Total Volume",
      grossWeight: "Gross Weight",
      containerFit: "Recommended Ocean Container Fit",
      chargeableWeight: "Air Chargeable Weight",
      useSpecsBtn: "Use Specs in Freight Quote",
    },
    checklist: {
      eyebrow: "Electronic Clearance & Compliance",
      title: "Connected Online With TRA & TPA Across East & Central Africa",
      subtitle:
        "We lodge customs clearing documents electronically, assess and pay taxes online, and track cargo digitally. Import and export shipments are normally cleared within 2 to 3 days of receiving documents.",
      cardTitle: "Customs Clearance Document Checklist",
      cardSubtitle:
        "Verify the required documents before lodging your consignment",
      importTab: "Import",
      exportTab: "Export",
      docsChecked: "Documents Checked",
      startBtn: "Start Customs Clearance Inquiry",
    },
    footer: {
      description:
        "Founded in 1984 in Dar es Salaam. TAFFA & FIATA registered freight forwarding, electronic customs clearance, ICT solutions, and engineering across East & Central Africa.",
      services: "Services",
      company: "Company",
      hq: "Dar es Salaam HQ",
      webmail: "Staff Webmail",
      rights: "All rights reserved.",
    },
  },
  sw: {
    nav: {
      home: "Nyumbani",
      about: "Kuhusu Sisi",
      services: "Huduma",
      news: "Habari na Matukio",
      careers: "Ajira",
      contact: "Mawasiliano",
      getQuote: "Omba Makadirio",
      callDesk: "Piga Simu",
      search: "Tafuta",
    },
    hero: {
      badge: "Ilianzishwa 1984 | Dar es Salaam | TAFFA & FIATA",
      titleStart: "Usafirishaji Mizigo, Forodha na Uhandisi Katika ",
      titleHighlight: "Afrika Mashariki na Kati",
      subtitle:
        "UTEGI TECHNICAL ENTERPRISES (INTL) LTD inaunganisha mifumo ya mtandaoni ya TRA na TPA, dhamana isiyo na kikomo ya mizigo ya mpito (Unlimited Transit Bond), na ufikiaji wa moja kwa moja wa Bandari ya Dar es Salaam.",
      ctaQuote: "Omba Makadirio ya Mzigo",
      ctaServices: "Angalia Huduma Zetu",
      pillClearance: "Kutoa Mzigo Siku 2 hadi 3",
      pillBond: "Transit Bond Bila Kikomo",
      pillWarehouse: "Ghala Ndani ya Bandari",
    },
    desk: {
      eyebrow: "Dawati la Huduma Saa 24/7",
      title: "Oda ya Majaribio au Ufuatiliaji wa Mzigo",
      serviceLabel: "Huduma Unayohitaji",
      refLabel: "Namba ya Bill of Lading / Airway Bill (Si Lazima)",
      refPlaceholder: "Ingiza namba ya B/L au AWB kama unayo",
      contactLabel: "Simu au Barua Pepe Yako *",
      contactPlaceholder: "Namba ya simu au barua pepe ya kazi",
      submitBtn: "Wasiliana na Dawati la Huduma",
      statusOption: "Ufuatiliaji wa Mzigo Mtandaoni (TRA / TPA)",
    },
    sections: {
      whatWeDo: "Tunachofanya",
      coreServices: "Huduma Zetu Kuu",
      viewAllServices: "Angalia Huduma Zote",
      learnMore: "Soma zaidi",
      industriesEyebrow: "Sekta na Wateja",
      trustedTitle: "Tunaaminiwa na Taasisi na Makampuni Makubwa",
      exploreIndustries: "Angalia Sekta Zote",
      ctaTitle: "Uko Tayari Kusafirisha Mzigo Wako Kwa Haraka?",
      ctaSubtitle:
        "Fanya oda ya majaribio nasi uone taarifa za wakati, muda mfupi wa usafirishaji, na uondoaji rahisi wa forodha.",
      requestQuote: "Omba Makadirio",
    },
    calculator: {
      eyebrow: "Kikokotoo cha Mizigo",
      title: "Kikokotoo cha Ujazo (CBM) na Uzito wa Mzigo",
      subtitle:
        "Kokotoa ujazo wa mzigo (CBM), ukubwa wa kontena, au uzito wa mizigo ya ndege kabla ya kuomba makadirio ya bei.",
      ocean: "Mizigo ya Meli",
      air: "Mizigo ya Ndege",
      specsTitle: "Vipimo Vilivyokokotolewa",
      totalVolume: "Ujazo Jumla",
      grossWeight: "Uzito Halisi",
      containerFit: "Kontena Inayopendekezwa",
      chargeableWeight: "Uzito wa Malipo (Ndege)",
      useSpecsBtn: "Tumia Vipimo Hivi Kuomba Bei",
    },
    checklist: {
      eyebrow: "Forodha Mtandaoni na Uzingatiaji wa Sheria",
      title: "Tumeunganishwa Mtandaoni na TRA na TPA Afrika Mashariki na Kati",
      subtitle:
        "Tunawasilisha nyaraka za forodha kielektroniki, kukadiria na kulipa kodi mtandaoni, na kufuatilia mizigo. Mizigo ya kuingiza na kusafirisha hutolewa ndani ya siku 2 hadi 3 baada ya kupokea nyaraka.",
      cardTitle: "Orodha ya Nyaraka za Forodha",
      cardSubtitle: "Hakiki nyaraka zinazohitajika kabla ya kuwasilisha mzigo wako",
      importTab: "Kuingiza (Import)",
      exportTab: "Kusafirisha (Export)",
      docsChecked: "Nyaraka Zilizohakikiwa",
      startBtn: "Anza Maombi ya Forodha",
    },
    footer: {
      description:
        "Ilianzishwa mwaka 1984 Dar es Salaam. Mwanachama wa TAFFA na FIATA katika usafirishaji mizigo, forodha mtandaoni, huduma za ICT, na uhandisi Afrika Mashariki na Kati.",
      services: "Huduma",
      company: "Kampuni",
      hq: "Makao Makuu Dar es Salaam",
      webmail: "Barua Pepe ya Wafanyakazi",
      rights: "Haki zote zimehifadhiwa.",
    },
  },
};
