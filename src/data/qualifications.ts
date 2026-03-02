export interface Qualification {
  name: string;
  level: string;
  awardingBody: string;
  slug: string;
}

export interface QualificationCategory {
  name: string;
  slug: string;
  description: string;
  icon: string;
  qualifications: Qualification[];
}

export const qualificationCategories: QualificationCategory[] = [
  {
    name: "Accounting & Bookkeeping",
    slug: "accounting",
    description:
      "Professional accounting and bookkeeping qualifications from AAT, progressing from entry level through to full professional status.",
    icon: "calculator",
    qualifications: [
      {
        name: "AAT Level 1 Award in Business Skills",
        level: "Level 1",
        awardingBody: "AAT",
        slug: "aat-level-1-award-in-business-skills",
      },
      {
        name: "AAT Level 2 Certificate in Bookkeeping",
        level: "Level 2",
        awardingBody: "AAT",
        slug: "aat-level-2-certificate-in-bookkeeping",
      },
      {
        name: "AAT Level 2 Certificate in Accounting",
        level: "Level 2",
        awardingBody: "AAT",
        slug: "aat-level-2-certificate-in-accounting",
      },
      {
        name: "AAT Level 3 Certificate in Bookkeeping",
        level: "Level 3",
        awardingBody: "AAT",
        slug: "aat-level-3-certificate-in-bookkeeping",
      },
      {
        name: "AAT Level 3 Diploma in Accounting",
        level: "Level 3",
        awardingBody: "AAT",
        slug: "aat-level-3-diploma-in-accounting",
      },
      {
        name: "AAT Level 4 Diploma in Professional Accounting",
        level: "Level 4",
        awardingBody: "AAT",
        slug: "aat-level-4-diploma-in-professional-accounting",
      },
    ],
  },
  {
    name: "Access to Higher Education",
    slug: "access-to-he",
    description:
      "Recognised pathways for adults without traditional qualifications to progress into university-level study in healthcare and science.",
    icon: "academic",
    qualifications: [
      {
        name: "Access to Higher Education Diploma — Nursing",
        level: "Level 3",
        awardingBody: "CAVA",
        slug: "access-to-higher-education-diploma-nursing",
      },
      {
        name: "Access to Higher Education Diploma — Midwifery",
        level: "Level 3",
        awardingBody: "CAVA",
        slug: "access-to-higher-education-diploma-midwifery",
      },
      {
        name: "Access to Higher Education Diploma — Health Science Professions",
        level: "Level 3",
        awardingBody: "CAVA",
        slug: "access-to-higher-education-diploma-health-science-professions",
      },
    ],
  },
  {
    name: "Health & Social Care",
    slug: "health-social-care",
    description:
      "Nationally recognised NCFE qualifications for careers in adult care, childcare, and social care leadership and management.",
    icon: "heart",
    qualifications: [
      {
        name: "NCFE Level 2 Diploma for the Early Years Practitioner",
        level: "Level 2",
        awardingBody: "NCFE",
        slug: "ncfe-level-2-diploma-early-years-practitioner",
      },
      {
        name: "NCFE Level 2 Diploma in Care",
        level: "Level 2",
        awardingBody: "NCFE",
        slug: "ncfe-level-2-diploma-in-care",
      },
      {
        name: "NCFE Level 3 Diploma in Adult Care",
        level: "Level 3",
        awardingBody: "NCFE",
        slug: "ncfe-level-3-diploma-in-adult-care",
      },
      {
        name: "NCFE Level 5 Diploma in Leadership and Management for Adult Care",
        level: "Level 5",
        awardingBody: "NCFE",
        slug: "ncfe-level-5-diploma-leadership-management-adult-care",
      },
      {
        name: "NCFE Level 5 Diploma in Leadership and Management for Residential Childcare",
        level: "Level 5",
        awardingBody: "NCFE",
        slug: "ncfe-level-5-diploma-leadership-management-residential-childcare",
      },
    ],
  },
  {
    name: "Higher Technical Qualifications",
    slug: "higher-technical",
    description:
      "Advanced Level 4 and 5 qualifications in digital skills, cyber security, and early years education — designed for career progression.",
    icon: "chip",
    qualifications: [
      {
        name: "HTQ NCFE CACHE Level 5 Diploma for the Early Years Senior Practitioner",
        level: "Level 5",
        awardingBody: "NCFE CACHE",
        slug: "htq-ncfe-cache-level-5-diploma-early-years-senior-practitioner",
      },
      {
        name: "NCFE Level 4 Diploma in Cyber Security",
        level: "Level 4",
        awardingBody: "NCFE",
        slug: "ncfe-level-4-diploma-cyber-security",
      },
      {
        name: "BCS Level 4 Digital Modular Programme in Software Development",
        level: "Level 4",
        awardingBody: "BCS",
        slug: "bcs-level-4-software-development",
      },
      {
        name: "BCS Level 4 Digital Modular Programme for Data Analysts",
        level: "Level 4",
        awardingBody: "BCS",
        slug: "bcs-level-4-data-analysts",
      },
    ],
  },
  {
    name: "Occupational Studies",
    slug: "occupational-studies",
    description:
      "Practical qualifications focused on workplace readiness, employability skills, and health and safety in the working environment.",
    icon: "briefcase",
    qualifications: [
      {
        name: "NCFE Level 1 Diploma in Occupational Studies for the Workplace",
        level: "Level 1",
        awardingBody: "NCFE",
        slug: "ncfe-level-1-diploma-occupational-studies",
      },
      {
        name: "NCFE Level 2 Certificate in Occupational Studies for the Workplace",
        level: "Level 2",
        awardingBody: "NCFE",
        slug: "ncfe-level-2-certificate-occupational-studies",
      },
      {
        name: "Highfield Level 1 Award in the Principles of Health and Safety within the Workplace (RQF)",
        level: "Level 1",
        awardingBody: "Highfield",
        slug: "highfield-level-1-health-safety-workplace",
      },
      {
        name: "Highfield Level 2 Diploma in Personal Development for Employability (RQF)",
        level: "Level 2",
        awardingBody: "Highfield",
        slug: "highfield-level-2-personal-development-employability",
      },
    ],
  },
  {
    name: "Security & Stewarding",
    slug: "security-stewarding",
    description:
      "Industry-standard Highfield qualifications for security professionals, door supervisors, event stewards, and first aiders.",
    icon: "shield",
    qualifications: [
      {
        name: "Highfield Level 2 Award for Door Supervisors in the Private Security Industry",
        level: "Level 2",
        awardingBody: "Highfield",
        slug: "highfield-level-2-door-supervisors",
      },
      {
        name: "Highfield Level 2 Certificate in Spectator Safety (RQF)",
        level: "Level 2",
        awardingBody: "Highfield",
        slug: "highfield-level-2-spectator-safety",
      },
      {
        name: "Highfield Level 2 Certificate in Event Security Operations (RQF)",
        level: "Level 2",
        awardingBody: "Highfield",
        slug: "highfield-level-2-event-security-operations",
      },
      {
        name: "Highfield Level 3 Award in Emergency First Aid at Work (RQF)",
        level: "Level 3",
        awardingBody: "Highfield",
        slug: "highfield-level-3-emergency-first-aid-at-work",
      },
      {
        name: "Highfield Level 4 Diploma in Spectator Safety Management",
        level: "Level 4",
        awardingBody: "Highfield",
        slug: "highfield-level-4-spectator-safety-management",
      },
    ],
  },
];

export const awardingBodies = [
  { name: "AAT", fullName: "Association of Accounting Technicians" },
  { name: "NCFE", fullName: "National Council for Further Education" },
  {
    name: "NCFE CACHE",
    fullName: "Council for Awards in Care, Health and Education",
  },
  { name: "Highfield", fullName: "Highfield Qualifications" },
  { name: "BCS", fullName: "British Computer Society" },
  { name: "CAVA", fullName: "Consortium of Validated Awarding Bodies" },
];
