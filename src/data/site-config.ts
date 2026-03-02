export const siteConfig = {
  name: "Gecko Programmes Limited",
  tagline: "Improve. Grow. Transform.",
  description:
    "Gecko Programmes delivers government-funded training, workforce development, corporate training, and Erasmus+ international projects across the West Midlands since 2009.",
  url: "https://geckoprogrammes.co.uk",
  phone: "07446985310",
  email: "info@geckoprogrammes.co.uk",
  address: {
    street: "110 Hamstead Road",
    city: "Birmingham",
    state: "West Midlands",
    zip: "B20 2QS",
    country: "GB",
  },
  established: 2009,
  hours: [
    { day: "Monday", open: "09:00", close: "17:00" },
    { day: "Tuesday", open: "09:00", close: "17:00" },
    { day: "Wednesday", open: "09:00", close: "17:00" },
    { day: "Thursday", open: "09:00", close: "17:00" },
    { day: "Friday", open: "09:00", close: "17:00" },
  ],
  social: {
    facebook: "",
    instagram: "",
    linkedin: "",
    google: "",
  },
  services: [
    {
      name: "Corporate Training",
      slug: "corporate-training",
      shortDescription:
        "Tailored training programs designed for specific business needs, delivered to organisations across the West Midlands.",
    },
    {
      name: "Skills Support for Employment",
      slug: "skills-support-for-employment",
      shortDescription:
        "Programs supporting individuals transitioning into work and those already employed seeking career development.",
    },
    {
      name: "Workforce Development",
      slug: "workforce-development",
      shortDescription:
        "Training for employed and unemployed people. Funding may be available for British Citizens in the GLA area.",
    },
    {
      name: "Virtual Training Delivery",
      slug: "virtual-training",
      shortDescription:
        "Online courses delivered via Zoom and Microsoft Teams for flexible, remote learning.",
    },
    {
      name: "Face-to-Face Training",
      slug: "face-to-face-training",
      shortDescription:
        "In-person training delivery with full safety compliance in professional settings.",
    },
    {
      name: "European & International Projects",
      slug: "european-international-projects",
      shortDescription:
        "Erasmus+ funding acquisition, administration, and management of European/international projects.",
    },
    {
      name: "Adult Education Mobilities",
      slug: "adult-education-mobilities",
      shortDescription:
        "International work experience and internship programs through Erasmus+ for career growth.",
    },
    {
      name: "Community & Voluntary Sector Development",
      slug: "community-voluntary-development",
      shortDescription:
        "Staff development programs and short courses for capability building in the community sector.",
    },
  ],
  locations: [
    {
      city: "Wolverhampton",
      state: "West Midlands",
      slug: "wolverhampton",
      isPrimary: true,
    },
    {
      city: "Birmingham",
      state: "West Midlands",
      slug: "birmingham",
      isPrimary: false,
    },
  ],
  testimonials: [
    {
      name: "Sarah M.",
      quote:
        "Gecko Programmes transformed our team's capabilities. The corporate training was tailored perfectly to our needs.",
      service: "Corporate Training",
      location: "Wolverhampton",
    },
    {
      name: "James T.",
      quote:
        "The Skills Support programme helped me land my first job in two years. I can't recommend them enough.",
      service: "Skills Support for Employment",
      location: "Birmingham",
    },
    {
      name: "Priya K.",
      quote:
        "Outstanding workforce development training. The team genuinely cares about each learner's progress.",
      service: "Workforce Development",
      location: "West Midlands",
    },
    {
      name: "David R.",
      quote:
        "Their Erasmus+ programme gave our students incredible international experience.",
      service: "European & International Projects",
      location: "College Partner",
    },
    {
      name: "Angela W.",
      quote:
        "Professional, supportive, and truly committed to community development.",
      service: "Community & Voluntary Sector Development",
      location: "Voluntary Sector",
    },
  ],
  usps: [
    {
      icon: "government",
      title: "Government-Funded Training",
      description:
        "Funding may be available for British Citizens living in the GLA area. Check your eligibility today.",
    },
    {
      icon: "globe",
      title: "Erasmus+ Certified Expertise",
      description:
        "Leading a consortium of 6 UK colleges with certified Erasmus+ project management experience.",
    },
    {
      icon: "flexible",
      title: "Flexible Delivery",
      description:
        "Choose between virtual training via Zoom and Teams, or hands-on face-to-face sessions in professional settings.",
    },
    {
      icon: "community",
      title: "Deep Community Roots",
      description:
        "Serving the West Midlands since 2009 with deep connections to local businesses, councils, and community organisations.",
    },
    {
      icon: "jobs",
      title: "225+ Jobs Created",
      description:
        "A proven track record of placing over 225 individuals into employment through the Future Jobs Fund programme.",
    },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
