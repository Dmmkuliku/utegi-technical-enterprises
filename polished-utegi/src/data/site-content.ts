import {
  COMPANY_INFO,
  COMPANY_VALUES,
  HISTORY_MILESTONES,
  LEADERSHIP_TEAM,
  SERVICES,
} from "@/data/company";
import { UI_TEXT } from "@/data/translations";

export type SiteContentKind = "image" | "text" | "textarea";

export interface SiteContentField {
  key: string;
  label: string;
  kind: SiteContentKind;
  defaultValue: string;
}

export interface SiteContentGroup {
  key: string;
  label: string;
  fields: SiteContentField[];
  collapsible?: boolean;
}

const field = (
  key: string,
  label: string,
  defaultValue: string,
  kind: SiteContentKind = "text"
): SiteContentField => ({ key, label, defaultValue, kind });

export const SITE_CONTENT_GROUPS: SiteContentGroup[] = [
  {
    key: "brand",
    label: "Branding",
    fields: [
      field("brand.logo", "Company logo image", "/images/utegi-logo-int.svg", "image"),
    ],
  },
  {
    key: "home",
    label: "Home page",
    fields: [
      field("home.hero.badge.en", "English hero badge", UI_TEXT.en.hero.badge),
      field("home.hero.titleStart.en", "English headline (first part)", UI_TEXT.en.hero.titleStart),
      field("home.hero.titleHighlight.en", "English headline (highlight)", UI_TEXT.en.hero.titleHighlight),
      field("home.hero.subtitle.en", "English introduction", UI_TEXT.en.hero.subtitle, "textarea"),
      field("home.hero.badge.sw", "Swahili hero badge", UI_TEXT.sw.hero.badge),
      field("home.hero.titleStart.sw", "Swahili headline (first part)", UI_TEXT.sw.hero.titleStart),
      field("home.hero.titleHighlight.sw", "Swahili headline (highlight)", UI_TEXT.sw.hero.titleHighlight),
      field("home.hero.subtitle.sw", "Swahili introduction", UI_TEXT.sw.hero.subtitle, "textarea"),
      field(
        "home.hero.image",
        "Home hero background image",
        "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=1280&q=75&fm=webp",
        "image"
      ),
    ],
  },
  {
    key: "about",
    label: "About Us",
    fields: [
      field("about.hero.eyebrow", "Hero label", "Founded in 1984 • Dar es Salaam"),
      field("about.hero.title", "Page heading", "Over Four Decades of Connecting People Through Logistics"),
      field(
        "about.hero.intro",
        "Introduction",
        `Founded in ${COMPANY_INFO.establishedYear} by ${COMPANY_INFO.founder}, UTEGI TECHNICAL ENTERPRISES (INTL) LTD has served clients for over four decades. The company was incorporated on ${COMPANY_INFO.incorporationDate} (Cert. No. ${COMPANY_INFO.incorporationNumber}).`,
        "textarea"
      ),
      field(
        "about.hero.image",
        "About page background image",
        "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1280&q=75&fm=webp",
        "image"
      ),
      field(
        "about.profile.intro",
        "Company profile introduction",
        `Founded in 1984 by ${COMPANY_INFO.founder} and incorporated on ${COMPANY_INFO.incorporationDate}, the company grew from serving domestic operations to handling cross-border and global logistics. Today it operates internationally as ${COMPANY_INFO.name}, delivering overland, sea, and air freight solutions backed by contract warehousing, engineering, and expert customs clearance.`,
        "textarea"
      ),
      field("about.vision", "Vision", COMPANY_INFO.vision, "textarea"),
      field("about.mission", "Mission", COMPANY_INFO.mission, "textarea"),
      field("about.qualityPolicy", "Quality policy", COMPANY_INFO.qualityPolicy, "textarea"),
      ...COMPANY_VALUES.flatMap((value, index) => [
        field(`about.values.${index}.title`, `Value ${index + 1} title`, value.title),
        field(`about.values.${index}.description`, `Value ${index + 1} description`, value.description, "textarea"),
      ]),
      ...HISTORY_MILESTONES.flatMap((milestone, index) => [
        field(`about.history.${index}.year`, `Milestone ${index + 1} year`, milestone.year),
        field(`about.history.${index}.title`, `Milestone ${index + 1} title`, milestone.title),
        field(`about.history.${index}.description`, `Milestone ${index + 1} description`, milestone.description, "textarea"),
      ]),
      ...LEADERSHIP_TEAM.flatMap((member, index) => [
        field(`about.team.${index}.name`, `Leader ${index + 1} name`, member.name),
        field(`about.team.${index}.role`, `Leader ${index + 1} role`, member.role),
        field(`about.team.${index}.credentials`, `Leader ${index + 1} credentials`, member.credentials),
        field(`about.team.${index}.bio`, `Leader ${index + 1} biography`, member.bio, "textarea"),
        field(`about.team.${index}.specialties`, `Leader ${index + 1} specialties (one per line)`, member.specialties.join("\n"), "textarea"),
      ]),
    ],
  },
  {
    key: "services",
    label: "Services",
    fields: [
      field("services.hero.title", "Services page heading", "Logistics, Customs & Engineering Services"),
      field(
        "services.hero.intro",
        "Services page introduction",
        "Clear, end-to-end cargo and technical services across East & Central Africa, backed by online TRA & TPA clearance and direct port access.",
        "textarea"
      ),
      field(
        "services.hero.image",
        "Services page background image",
        "https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1280&q=75&fm=webp",
        "image"
      ),
      ...SERVICES.flatMap((service) => [
        field(`services.${service.slug}.title`, `${service.shortTitle} title`, service.title),
        field(`services.${service.slug}.shortTitle`, `${service.shortTitle} short title`, service.shortTitle),
        field(`services.${service.slug}.tagline`, `${service.shortTitle} tagline`, service.tagline, "textarea"),
        field(`services.${service.slug}.summary`, `${service.shortTitle} summary`, service.summary, "textarea"),
        field(`services.${service.slug}.description`, `${service.shortTitle} details (separate paragraphs with a blank line)`, service.description.join("\n\n"), "textarea"),
        field(`services.${service.slug}.highlights`, `${service.shortTitle} highlights (one per line)`, service.highlights.join("\n"), "textarea"),
        field(`services.${service.slug}.image`, `${service.shortTitle} image`, service.image, "image"),
        field(`services.${service.slug}.iconName`, `${service.shortTitle} icon key`, service.iconName),
        field(`services.${service.slug}.displayOrder`, `${service.shortTitle} display order`, String(SERVICES.indexOf(service) + 1)),
      ]),
    ],
    collapsible: true,
  },
  {
    key: "contact",
    label: "Contact",
    fields: [
      field("contact.hero.eyebrow", "Hero label", "Contact Us • 24/7 Operations"),
      field("contact.hero.title", "Page heading", "Request a Quote or Speak With Our Desk"),
      field(
        "contact.hero.intro",
        "Introduction",
        "Reach our Samora Avenue headquarters in Dar es Salaam for fast freight quotations, customs documentation support, or engineering inquiries.",
        "textarea"
      ),
      field(
        "contact.hero.image",
        "Contact page background image",
        "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=1280&q=75&fm=webp",
        "image"
      ),
      field("contact.phone", "Office phone", COMPANY_INFO.contact.phone),
      field("contact.cell", "Mobile / direct desk", COMPANY_INFO.contact.cell),
      field("contact.whatsappNumber", "WhatsApp number (international digits)", COMPANY_INFO.contact.cellRaw),
      field("contact.whatsappEnabled", "Show floating WhatsApp button (true or false)", "true"),
      field("contact.fax", "Fax", COMPANY_INFO.contact.fax),
      field("contact.email", "General email", COMPANY_INFO.contact.email),
      field("contact.hrEmail", "Human Resources email", COMPANY_INFO.contact.hrEmail),
      field("contact.address", "Office address", COMPANY_INFO.address.full, "textarea"),
      field("social.linkedin", "LinkedIn profile URL", ""),
      field("social.facebook", "Facebook profile URL", ""),
      field("social.instagram", "Instagram profile URL", ""),
    ],
  },
  {
    key: "careers",
    label: "Careers",
    fields: [
      field("careers.hero.title", "Page heading", `Build Your Career With ${COMPANY_INFO.name}`),
      field(
        "careers.hero.intro",
        "Introduction",
        "Join 35+ professionals backed by continuous training in modern port management, customs clearance, and engineering.",
        "textarea"
      ),
      field(
        "careers.hero.image",
        "Careers page background image",
        "https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1280&q=75&fm=webp",
        "image"
      ),
      field("careers.vacancies.title", "Vacancies heading", "No Open Positions Right Now (Speculative CVs Welcome)"),
      field(
        "careers.vacancies.description",
        "Vacancies information",
        "We currently have no open positions. However, we are always glad to hear from talented clearing & forwarding specialists, customs declarants, logistics coordinators, and mechanical/electrical engineers. Resumes received are kept on file and reviewed first as new positions become available.",
        "textarea"
      ),
    ],
  },
  {
    key: "news",
    label: "News & Events page",
    fields: [
      field("news.hero.eyebrow", "Hero label", "Company Updates"),
      field("news.hero.title", "Page heading", "News & Events"),
      field("news.hero.intro", "Introduction", "Updates about our services, people, and work across the region.", "textarea"),
    ],
  },
  {
    key: "footer",
    label: "Footer",
    fields: [
      field("footer.description.en", "English company description", UI_TEXT.en.footer.description, "textarea"),
      field("footer.description.sw", "Swahili company description", UI_TEXT.sw.footer.description, "textarea"),
    ],
  },
];

export const SITE_CONTENT_FIELDS = SITE_CONTENT_GROUPS.flatMap(
  (group) => group.fields
);

export const SITE_CONTENT_DEFAULTS = Object.fromEntries(
  SITE_CONTENT_FIELDS.map(({ key, defaultValue }) => [key, defaultValue])
) as Record<string, string>;

export const SITE_CONTENT_KEYS = new Set(
  SITE_CONTENT_FIELDS.map((contentField) => contentField.key)
);
