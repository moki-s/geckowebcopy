export interface QualificationDetail {
  slug: string;
  name: string;
  level: string;
  awardingBody: string;
  category: string;
  categorySlug: string;
  metaTitle: string;
  metaDescription: string;
  heroHeading: string;
  overview: string;
  duration: string;
  entryRequirements: string;
  assessmentMethod: string;
  deliveryMode: string;
  funding: string;
  modules: string[];
  careerOutcomes: string[];
  benefits: string[];
  faqs: { question: string; answer: string }[];
}

export const qualificationDetails: QualificationDetail[] = [
  // ─── ACCOUNTING & BOOKKEEPING ───────────────────────────────────────
  {
    slug: "aat-level-1-award-in-business-skills",
    name: "AAT Level 1 Award in Business Skills",
    level: "Level 1",
    awardingBody: "AAT",
    category: "Accounting & Bookkeeping",
    categorySlug: "accounting",
    metaTitle: "AAT Level 1 Award in Business Skills | Gecko Programmes",
    metaDescription:
      "Start your accounting career with the AAT Level 1 Award in Business Skills. Funding available for eligible British Citizens in the GLA area. Enrol today.",
    heroHeading: "AAT Level 1 Award in Business Skills",
    overview:
      "The AAT Level 1 Award in Business Skills is the ideal starting point for anyone interested in a career in accounting or business administration. This entry-level qualification introduces core business skills including basic bookkeeping, working effectively in finance, and using business-related software. No prior experience or qualifications are needed — it is designed for complete beginners looking to build a solid foundation.",
    duration: "6–8 weeks",
    entryRequirements:
      "No formal qualifications required. Suitable for complete beginners aged 19+.",
    assessmentMethod: "Portfolio of evidence and online assessments.",
    deliveryMode:
      "Classroom-based in Birmingham or Wolverhampton, or virtual delivery via Zoom.",
    funding:
      "Funding may be available for British Citizens living in the GLA area. Contact us to check your eligibility.",
    modules: [
      "Introduction to Bookkeeping",
      "Working Effectively in Accounting and Finance",
      "Introduction to Business and Company Law",
      "Using Accounting-Related Software",
    ],
    careerOutcomes: [
      "Accounts Assistant",
      "Finance Administrator",
      "Bookkeeping Assistant",
      "Office Administrator",
      "Progress to AAT Level 2 Certificate in Accounting",
    ],
    benefits: [
      "No prior qualifications or experience needed",
      "Nationally recognised AAT qualification",
      "Funding may be available for British Citizens in the GLA area",
      "Flexible delivery — classroom or online",
      "Clear progression route to AAT Level 2",
      "Practical, hands-on learning from day one",
    ],
    faqs: [
      {
        question: "Do I need any previous experience to enrol?",
        answer:
          "No. The AAT Level 1 Award is designed for complete beginners with no prior accounting or business experience.",
      },
      {
        question: "Is this qualification funded?",
        answer:
          "Yes. Funding may be available for British Citizens living in the GLA area. Contact us to check your eligibility.",
      },
      {
        question: "How long does the course take?",
        answer:
          "Typically 6 to 8 weeks depending on your chosen delivery mode and pace of study.",
      },
      {
        question: "What can I do after completing this qualification?",
        answer:
          "You can progress directly to the AAT Level 2 Certificate in Accounting or Bookkeeping, or seek entry-level roles in finance and administration.",
      },
    ],
  },
  {
    slug: "aat-level-2-certificate-in-bookkeeping",
    name: "AAT Level 2 Certificate in Bookkeeping",
    level: "Level 2",
    awardingBody: "AAT",
    category: "Accounting & Bookkeeping",
    categorySlug: "accounting",
    metaTitle: "AAT Level 2 Certificate in Bookkeeping | Gecko Programmes",
    metaDescription:
      "Gain your AAT Level 2 Certificate in Bookkeeping in Birmingham or Wolverhampton. Covers double-entry bookkeeping, ledgers, and controls. Funded places available.",
    heroHeading: "AAT Level 2 Certificate in Bookkeeping",
    overview:
      "The AAT Level 2 Certificate in Bookkeeping provides the essential skills needed to work as a bookkeeper. You will learn to process financial transactions using double-entry bookkeeping, maintain accounting records, and use control accounts. This qualification is ideal for those looking to start a bookkeeping career or add financial skills to their current role. It is recognised by employers across the UK and provides a solid foundation for further AAT study.",
    duration: "10–14 weeks",
    entryRequirements:
      "No formal entry requirements. Basic numeracy and literacy skills recommended. AAT Level 1 is helpful but not essential.",
    assessmentMethod:
      "Two computer-based assessments: Introduction to Bookkeeping and Principles of Bookkeeping Controls.",
    deliveryMode:
      "Classroom-based in Birmingham or Wolverhampton, or virtual delivery via Zoom.",
    funding:
      "Funding may be available for British Citizens living in the GLA area. Contact us to check your eligibility.",
    modules: [
      "Introduction to Bookkeeping",
      "Principles of Bookkeeping Controls",
      "Double-Entry Bookkeeping",
      "Day Books, Ledgers, and the Trial Balance",
      "Control Accounts and Reconciliations",
    ],
    careerOutcomes: [
      "Bookkeeper",
      "Accounts Payable Clerk",
      "Accounts Receivable Clerk",
      "Finance Assistant",
      "Progress to AAT Level 3 Certificate in Bookkeeping",
    ],
    benefits: [
      "Industry-standard AAT bookkeeping qualification",
      "Covers double-entry bookkeeping — the foundation of all accounting",
      "Funding may be available for British Citizens in the GLA area",
      "Flexible classroom or online delivery",
      "Can be completed alongside employment",
      "Direct progression to AAT Level 3",
    ],
    faqs: [
      {
        question: "What is the difference between bookkeeping and accounting?",
        answer:
          "Bookkeeping focuses on recording financial transactions accurately. Accounting involves interpreting, classifying, and reporting that financial data. This qualification covers the bookkeeping fundamentals.",
      },
      {
        question: "Can I study while working full-time?",
        answer:
          "Yes. We offer flexible delivery including evening and weekend options, as well as virtual learning via Zoom to fit around your work schedule.",
      },
      {
        question: "Is this qualification enough to work as a bookkeeper?",
        answer:
          "Yes. The AAT Level 2 Certificate in Bookkeeping is widely recognised by employers and qualifies you for bookkeeping roles. Many learners choose to continue to Level 3 for further career advancement.",
      },
      {
        question: "How are the assessments completed?",
        answer:
          "Assessments are computer-based and completed under exam conditions. There are two assessments covering bookkeeping fundamentals and bookkeeping controls.",
      },
    ],
  },
  {
    slug: "aat-level-2-certificate-in-accounting",
    name: "AAT Level 2 Certificate in Accounting",
    level: "Level 2",
    awardingBody: "AAT",
    category: "Accounting & Bookkeeping",
    categorySlug: "accounting",
    metaTitle: "AAT Level 2 Certificate in Accounting | Gecko Programmes",
    metaDescription:
      "Study the AAT Level 2 Certificate in Accounting in the West Midlands. Learn bookkeeping, costing, and business environments. Funded places available.",
    heroHeading: "AAT Level 2 Certificate in Accounting",
    overview:
      "The AAT Level 2 Certificate in Accounting is the first step towards becoming a qualified accountant. This comprehensive qualification covers double-entry bookkeeping, basic costing principles, and the business environment. It provides a broader foundation than the bookkeeping certificate, making it ideal for those aiming for a career in accountancy rather than bookkeeping alone. Successful completion opens the door to AAT Level 3 and ultimately full AAT membership.",
    duration: "14–18 weeks",
    entryRequirements:
      "No formal entry requirements. Good numeracy skills are recommended. AAT Level 1 is helpful but not essential.",
    assessmentMethod:
      "Four computer-based assessments covering bookkeeping, costing, business environment, and a synoptic assessment.",
    deliveryMode:
      "Classroom-based in Birmingham or Wolverhampton, or virtual delivery via Zoom.",
    funding:
      "Funding may be available for British Citizens living in the GLA area. Contact us to check your eligibility.",
    modules: [
      "Introduction to Bookkeeping",
      "Principles of Bookkeeping Controls",
      "Principles of Costing",
      "The Business Environment",
      "Synoptic Assessment",
    ],
    careerOutcomes: [
      "Accounts Assistant",
      "Trainee Accounting Technician",
      "Finance Officer",
      "Purchase Ledger Clerk",
      "Progress to AAT Level 3 Diploma in Accounting",
    ],
    benefits: [
      "First step on the AAT accounting pathway",
      "Covers accounting, costing, and business environment",
      "Funding may be available for British Citizens in the GLA area",
      "Recognised by employers across all sectors",
      "Flexible delivery options to suit your schedule",
      "Clear career progression to AAT Level 3 and beyond",
    ],
    faqs: [
      {
        question:
          "What is the difference between the accounting and bookkeeping certificates?",
        answer:
          "The accounting certificate is broader — it covers bookkeeping plus costing and the business environment. The bookkeeping certificate focuses purely on recording financial transactions. Choose accounting if you want a broader career in finance.",
      },
      {
        question: "Can I go straight to Level 2 without doing Level 1?",
        answer:
          "Yes. There are no formal prerequisites for the Level 2 Certificate in Accounting. Level 1 is helpful but not required.",
      },
      {
        question: "What does the synoptic assessment involve?",
        answer:
          "The synoptic assessment tests your ability to apply knowledge from all units together in a realistic workplace scenario. It is completed at the end of the qualification.",
      },
      {
        question: "How much does this qualification cost?",
        answer:
          "Funding may be available for British Citizens living in the GLA area. Contact us to check your eligibility.",
      },
    ],
  },
  {
    slug: "aat-level-3-certificate-in-bookkeeping",
    name: "AAT Level 3 Certificate in Bookkeeping",
    level: "Level 3",
    awardingBody: "AAT",
    category: "Accounting & Bookkeeping",
    categorySlug: "accounting",
    metaTitle: "AAT Level 3 Certificate in Bookkeeping | Gecko Programmes",
    metaDescription:
      "Advance your bookkeeping skills with the AAT Level 3 Certificate. Covers final accounts, VAT, and advanced bookkeeping. West Midlands delivery with funded places.",
    heroHeading: "AAT Level 3 Certificate in Bookkeeping",
    overview:
      "The AAT Level 3 Certificate in Bookkeeping takes your bookkeeping skills to an advanced level. You will learn to prepare final accounts for sole traders and partnerships, process VAT returns, and apply advanced bookkeeping techniques. This qualification is aimed at those already working in bookkeeping or those who have completed the Level 2 Certificate. It demonstrates a high level of competence valued by employers and clients.",
    duration: "12–16 weeks",
    entryRequirements:
      "AAT Level 2 Certificate in Bookkeeping or equivalent experience. Good understanding of double-entry bookkeeping required.",
    assessmentMethod:
      "Two computer-based assessments: Financial Accounting — Preparing Financial Statements, and Tax Processes for Businesses.",
    deliveryMode:
      "Classroom-based in Birmingham or Wolverhampton, or virtual delivery via Zoom.",
    funding:
      "Funding may be available for British Citizens living in the GLA area. Contact us to check your eligibility.",
    modules: [
      "Financial Accounting — Preparing Financial Statements",
      "Tax Processes for Businesses",
      "Advanced Bookkeeping Techniques",
      "Preparing Final Accounts",
      "VAT Returns and Submissions",
    ],
    careerOutcomes: [
      "Senior Bookkeeper",
      "Self-Employed Bookkeeper",
      "Payroll Administrator",
      "Accounts Supervisor",
      "Progress to AAT Level 4 Diploma in Professional Accounting",
    ],
    benefits: [
      "Advanced bookkeeping skills for career progression",
      "Learn to prepare final accounts and VAT returns",
      "Qualifies you for senior bookkeeping roles",
      "Pathway to self-employment as a bookkeeper",
      "Nationally recognised AAT qualification",
      "Flexible delivery around your schedule",
    ],
    faqs: [
      {
        question: "Do I need the Level 2 bookkeeping certificate first?",
        answer:
          "It is strongly recommended. You need a solid understanding of double-entry bookkeeping to succeed at Level 3. Equivalent workplace experience may be accepted — contact us to discuss.",
      },
      {
        question:
          "Can I set up my own bookkeeping business with this qualification?",
        answer:
          "Yes. The AAT Level 3 Certificate in Bookkeeping is sufficient to work as a self-employed bookkeeper. You can also apply for AAT Licensed Bookkeeper status.",
      },
      {
        question: "Does this qualification cover payroll?",
        answer:
          "This qualification focuses on bookkeeping and VAT. For payroll specifically, we recommend combining it with dedicated payroll training.",
      },
      {
        question: "What is the pass mark for the assessments?",
        answer:
          "The pass mark is 70% for each computer-based assessment. You can resit if needed.",
      },
    ],
  },
  {
    slug: "aat-level-3-diploma-in-accounting",
    name: "AAT Level 3 Diploma in Accounting",
    level: "Level 3",
    awardingBody: "AAT",
    category: "Accounting & Bookkeeping",
    categorySlug: "accounting",
    metaTitle: "AAT Level 3 Diploma in Accounting | Gecko Programmes",
    metaDescription:
      "Study the AAT Level 3 Diploma in Accounting in Birmingham or Wolverhampton. Covers management accounting, tax, and financial statements. Enrol now.",
    heroHeading: "AAT Level 3 Diploma in Accounting",
    overview:
      "The AAT Level 3 Diploma in Accounting is the intermediate stage of the AAT accounting qualification pathway. It builds on the foundations from Level 2 and covers management accounting techniques, preparing financial statements, tax processes, and business awareness. This qualification prepares you for roles such as accounts assistant, payroll supervisor, or finance officer, and is the stepping stone to the final Level 4 professional qualification.",
    duration: "6–9 months",
    entryRequirements:
      "AAT Level 2 Certificate in Accounting or equivalent. Mature learners with relevant work experience may be accepted.",
    assessmentMethod:
      "Five computer-based assessments including a synoptic assessment that integrates all units.",
    deliveryMode:
      "Classroom-based in Birmingham or Wolverhampton, or virtual delivery via Zoom.",
    funding:
      "Funding may be available for British Citizens living in the GLA area. Contact us to check your eligibility.",
    modules: [
      "Financial Accounting — Preparing Financial Statements",
      "Management Accounting Techniques",
      "Tax Processes for Businesses",
      "Business Awareness",
      "Synoptic Assessment",
    ],
    careerOutcomes: [
      "Accounts Assistant",
      "Finance Officer",
      "Payroll Supervisor",
      "Tax Assistant",
      "Progress to AAT Level 4 Diploma in Professional Accounting",
    ],
    benefits: [
      "Intermediate AAT qualification with strong career prospects",
      "Covers management accounting, tax, and financial statements",
      "Nationally recognised by employers across all industries",
      "Direct pathway to AAT Level 4 and full membership",
      "Flexible delivery to study around your commitments",
      "Practical, employer-relevant content",
    ],
    faqs: [
      {
        question: "Is this the same as A-Level accounting?",
        answer:
          "No. AAT qualifications are vocational and designed for the workplace. The Level 3 Diploma is broadly equivalent in academic level but far more practical and employer-focused than A-Level accounting.",
      },
      {
        question: "How long does it take to complete?",
        answer:
          "Typically 6 to 9 months, depending on your study mode and pace. Part-time learners may take longer.",
      },
      {
        question: "Can I work in accounting with just Level 3?",
        answer:
          "Yes. Many accounting roles accept AAT Level 3 as sufficient. However, completing Level 4 gives you full AAT membership and access to senior positions.",
      },
      {
        question: "What is management accounting?",
        answer:
          "Management accounting involves preparing financial information to help business managers make decisions — including budgets, forecasts, and cost analysis. It is different from financial accounting which focuses on statutory reporting.",
      },
    ],
  },
  {
    slug: "aat-level-4-diploma-in-professional-accounting",
    name: "AAT Level 4 Diploma in Professional Accounting",
    level: "Level 4",
    awardingBody: "AAT",
    category: "Accounting & Bookkeeping",
    categorySlug: "accounting",
    metaTitle:
      "AAT Level 4 Diploma in Professional Accounting | Gecko Programmes",
    metaDescription:
      "Complete your AAT journey with the Level 4 Diploma in Professional Accounting. Covers financial statements, budgeting, and tax. Study in the West Midlands.",
    heroHeading: "AAT Level 4 Diploma in Professional Accounting",
    overview:
      "The AAT Level 4 Diploma in Professional Accounting is the final stage of the AAT qualification. It covers complex financial statements, management accounting for decision-making, applied management accounting, drafting financial statements, and business tax. Completing this qualification gives you full AAT membership (MAAT) and the ability to use designatory letters after your name. It also provides exemptions towards ACCA, CIMA, and CIPFA chartered qualifications.",
    duration: "9–12 months",
    entryRequirements:
      "AAT Level 3 Diploma in Accounting or equivalent. Relevant workplace experience strongly recommended.",
    assessmentMethod:
      "Six computer-based assessments including a synoptic assessment. Some assessments are time-constrained.",
    deliveryMode:
      "Classroom-based in Birmingham or Wolverhampton, or virtual delivery via Zoom.",
    funding:
      "Funding may be available for British Citizens living in the GLA area. Advanced Learner Loans may also apply.",
    modules: [
      "Applied Management Accounting",
      "Drafting and Interpreting Financial Statements",
      "Internal Accounting Systems and Controls",
      "Business Tax",
      "Personal Tax",
      "Synoptic Assessment",
    ],
    careerOutcomes: [
      "Professional Accountant (MAAT)",
      "Management Accountant",
      "Financial Analyst",
      "Tax Adviser",
      "Progress to ACCA, CIMA, or CIPFA with exemptions",
    ],
    benefits: [
      "Achieve full AAT membership (MAAT) upon completion",
      "Gain exemptions towards ACCA, CIMA, and CIPFA",
      "Cover complex accounting, tax, and management accounting",
      "Highly valued by employers for senior finance roles",
      "Flexible study around full-time employment",
      "Practical, real-world accounting skills",
    ],
    faqs: [
      {
        question: "What does MAAT mean?",
        answer:
          "MAAT stands for Member of the Association of Accounting Technicians. It is a professional designation you earn after completing the Level 4 Diploma, demonstrating your competence as a qualified accounting technician.",
      },
      {
        question: "Can I progress to chartered accountant status?",
        answer:
          "Yes. Completing AAT Level 4 gives you significant exemptions towards ACCA, CIMA, and CIPFA. Many AAT graduates go on to achieve chartered status.",
      },
      {
        question: "Is this qualification suitable for self-employment?",
        answer:
          "Yes. With MAAT status, you can work as a self-employed accountant. You may also apply for an AAT licence to practise.",
      },
      {
        question: "How difficult is Level 4 compared to Level 3?",
        answer:
          "Level 4 is more challenging, covering complex topics like financial statements interpretation and tax. However, with proper study and support from our tutors, learners consistently achieve good results.",
      },
    ],
  },

  // ─── ACCESS TO HIGHER EDUCATION ─────────────────────────────────────
  {
    slug: "access-to-higher-education-diploma-nursing",
    name: "Access to Higher Education Diploma — Nursing",
    level: "Level 3",
    awardingBody: "CAVA",
    category: "Access to Higher Education",
    categorySlug: "access-to-he",
    metaTitle: "Access to HE Diploma Nursing | Gecko Programmes West Midlands",
    metaDescription:
      "Study the Access to Higher Education Diploma in Nursing in Birmingham or Wolverhampton. Gain UCAS points for university nursing degrees. Funded places available.",
    heroHeading: "Access to Higher Education Diploma — Nursing",
    overview:
      "The Access to Higher Education Diploma in Nursing is designed for adults who want to study nursing at university but do not have the traditional qualifications. This Level 3 qualification is widely accepted by UK universities as an alternative entry route to nursing degree programmes. You will study biology, health studies, and academic skills, gaining the knowledge and confidence needed to succeed at degree level. This course changes lives — many of our graduates are now registered nurses.",
    duration: "12 months (1 academic year)",
    entryRequirements:
      "Aged 19+. No formal qualifications required, though GCSE English and Maths at Grade C/4 are beneficial. An interview and initial assessment will determine suitability.",
    assessmentMethod:
      "Coursework-based assignments. No exams. Assessed through written assignments, presentations, and practical activities.",
    deliveryMode:
      "Classroom-based in Birmingham or Wolverhampton, or blended delivery with some virtual sessions.",
    funding:
      "Funding may be available for British Citizens living in the GLA area. Advanced Learner Loans also available.",
    modules: [
      "Human Biology and Anatomy",
      "Cell Biology and Genetics",
      "Health and Disease",
      "Psychology for Healthcare",
      "Academic Writing and Study Skills",
      "Numeracy for Nursing",
    ],
    careerOutcomes: [
      "BSc (Hons) Nursing at university",
      "BSc (Hons) Paramedic Science",
      "BSc (Hons) Occupational Therapy",
      "Healthcare Assistant (while studying)",
      "Mental Health Nursing degree",
    ],
    benefits: [
      "Accepted by universities across the UK for nursing degrees",
      "No traditional qualifications needed to start",
      "Earns UCAS tariff points for university applications",
      "Funding may be available for British Citizens in the GLA area",
      "Coursework-based — no exams",
      "Supportive learning environment for returning adults",
    ],
    faqs: [
      {
        question: "Will universities accept this qualification?",
        answer:
          "Yes. The Access to HE Diploma is a nationally recognised qualification accepted by the vast majority of UK universities for entry to nursing degree programmes. We recommend checking specific university requirements.",
      },
      {
        question: "How many UCAS points does this qualification provide?",
        answer:
          "Up to 144 UCAS tariff points depending on the grades you achieve — equivalent to three A-Levels. Most nursing degrees require 64 to 112 UCAS points.",
      },
      {
        question: "Can I study part-time?",
        answer:
          "The standard delivery is full-time over one academic year. Part-time options may be available — contact us to discuss your needs.",
      },
      {
        question: "Do I need science GCSEs?",
        answer:
          "No. The course covers all the science content you need from scratch. However, GCSE English and Maths at Grade C/4 are recommended as universities require them for nursing degree entry.",
      },
    ],
  },
  {
    slug: "access-to-higher-education-diploma-midwifery",
    name: "Access to Higher Education Diploma — Midwifery",
    level: "Level 3",
    awardingBody: "CAVA",
    category: "Access to Higher Education",
    categorySlug: "access-to-he",
    metaTitle:
      "Access to HE Diploma Midwifery | Gecko Programmes West Midlands",
    metaDescription:
      "Study the Access to Higher Education Diploma in Midwifery in Birmingham or Wolverhampton. University-accepted qualification with funded places for adults.",
    heroHeading: "Access to Higher Education Diploma — Midwifery",
    overview:
      "The Access to Higher Education Diploma in Midwifery prepares adult learners for entry to university midwifery degree programmes. This intensive one-year course covers human biology, reproductive health, psychology, and academic skills — everything you need to secure a place on a midwifery degree. Midwifery is a competitive field, and this qualification demonstrates your commitment and readiness for degree-level study. Our supportive tutors help you build confidence alongside academic knowledge.",
    duration: "12 months (1 academic year)",
    entryRequirements:
      "Aged 19+. No formal qualifications required. GCSE English and Maths at Grade C/4 are strongly recommended. Interview and initial assessment required.",
    assessmentMethod:
      "Coursework-based assignments including essays, case studies, presentations, and practical activities.",
    deliveryMode:
      "Classroom-based in Birmingham or Wolverhampton, or blended delivery.",
    funding:
      "Funding may be available for British Citizens living in the GLA area. Contact us to check your eligibility.",
    modules: [
      "Human Biology and Anatomy",
      "Reproduction and Maternal Health",
      "Cell Biology and Genetics",
      "Psychology for Healthcare Professionals",
      "Sociology of Health",
      "Academic Study Skills and Research Methods",
    ],
    careerOutcomes: [
      "BSc (Hons) Midwifery at university",
      "BSc (Hons) Nursing",
      "BSc (Hons) Health Studies",
      "Maternity Support Worker (while studying)",
    ],
    benefits: [
      "Direct pathway to university midwifery degrees",
      "No traditional qualifications required to start",
      "Coursework-based assessment — no written exams",
      "Funding may be available for British Citizens in the GLA area",
      "Covers all the science and academic skills you need",
      "Small class sizes with dedicated tutor support",
    ],
    faqs: [
      {
        question: "Is midwifery harder to get into than nursing?",
        answer:
          "Midwifery is generally more competitive, with fewer university places available. Achieving high grades on your Access course is important. We support you with interview preparation and personal statement guidance.",
      },
      {
        question: "Can I work while studying?",
        answer:
          "The course is intensive, so full-time work alongside it is challenging. Many learners work part-time. Funding may be available for eligible learners so you may not have tuition fees to cover.",
      },
      {
        question: "Do I need healthcare experience before starting?",
        answer:
          "It is not a formal requirement, but voluntary or paid experience in a healthcare setting strengthens your university application and helps you understand what the role involves.",
      },
      {
        question: "What grades do I need for university entry?",
        answer:
          "Most midwifery degrees require a minimum of 64 UCAS points, with some universities asking for specific grades in biology units. We guide you through university requirements as part of the course.",
      },
    ],
  },
  {
    slug: "access-to-higher-education-diploma-health-science-professions",
    name: "Access to Higher Education Diploma — Health Science Professions",
    level: "Level 3",
    awardingBody: "CAVA",
    category: "Access to Higher Education",
    categorySlug: "access-to-he",
    metaTitle: "Access to HE Diploma Health Sciences | Gecko Programmes",
    metaDescription:
      "Study the Access to HE Diploma in Health Science Professions in the West Midlands. Pathway to physiotherapy, biomedical science, and more. Funded places.",
    heroHeading: "Access to HE Diploma — Health Science Professions",
    overview:
      "The Access to Higher Education Diploma in Health Science Professions opens doors to a wide range of healthcare and science degree programmes at university. Unlike the nursing or midwifery pathways, this qualification has a broader science focus, making it suitable for careers in physiotherapy, biomedical science, radiography, pharmacy, and other health professions. You will study biology, chemistry, physics, and academic skills to a level that prepares you for the rigour of a science-based degree.",
    duration: "12 months (1 academic year)",
    entryRequirements:
      "Aged 19+. No formal qualifications required, though GCSE English, Maths, and Science at Grade C/4 are beneficial. Interview and initial assessment required.",
    assessmentMethod:
      "Coursework-based assignments and practical lab-based assessments.",
    deliveryMode:
      "Classroom-based in Birmingham or Wolverhampton with practical laboratory sessions.",
    funding:
      "Funding may be available for British Citizens living in the GLA area. Contact us to check your eligibility.",
    modules: [
      "Human Biology",
      "Chemistry for Health Sciences",
      "Physics for Health Sciences",
      "Cell Biology and Biochemistry",
      "Psychology and Sociology of Health",
      "Academic Writing and Research Skills",
    ],
    careerOutcomes: [
      "BSc Physiotherapy",
      "BSc Biomedical Science",
      "BSc Radiography",
      "BSc Pharmacy",
      "BSc Occupational Therapy",
      "BSc Sport and Exercise Science",
    ],
    benefits: [
      "Broadest Access to HE pathway — leads to many health science degrees",
      "Covers biology, chemistry, and physics",
      "Accepted by universities across the UK",
      "Funding may be available for British Citizens in the GLA area",
      "Coursework-based — no traditional exams",
      "Practical laboratory experience included",
    ],
    faqs: [
      {
        question: "Which degrees can I apply for with this qualification?",
        answer:
          "This pathway opens doors to physiotherapy, biomedical science, radiography, pharmacy, occupational therapy, sport science, and many other health-related degrees. Check specific university requirements for your chosen course.",
      },
      {
        question: "Do I need to have studied science before?",
        answer:
          "No. The course teaches all science subjects from the beginning. Prior science knowledge is helpful but not required.",
      },
      {
        question: "Is this qualification accepted outside the West Midlands?",
        answer:
          "Yes. The Access to HE Diploma is a nationally recognised qualification accepted by universities throughout the UK.",
      },
      {
        question: "Can I switch to nursing or midwifery?",
        answer:
          "The Health Science Professions pathway may be accepted for some nursing and midwifery programmes. However, if you are certain about nursing or midwifery, the dedicated pathways are a better fit.",
      },
    ],
  },

  // ─── HEALTH & SOCIAL CARE ──────────────────────────────────────────
  {
    slug: "ncfe-level-2-diploma-early-years-practitioner",
    name: "NCFE Level 2 Diploma for the Early Years Practitioner",
    level: "Level 2",
    awardingBody: "NCFE",
    category: "Health & Social Care",
    categorySlug: "health-social-care",
    metaTitle:
      "NCFE Level 2 Diploma Early Years Practitioner | Gecko Programmes",
    metaDescription:
      "Start your childcare career with the NCFE Level 2 Diploma for the Early Years Practitioner. Study in Birmingham or Wolverhampton. Funded places available.",
    heroHeading: "NCFE Level 2 Diploma for the Early Years Practitioner",
    overview:
      "The NCFE Level 2 Diploma for the Early Years Practitioner provides a comprehensive foundation for working with babies and young children. This qualification covers child development, safeguarding, health and safety, and supporting children's learning. It meets the requirements of the Early Years Educator criteria at Level 2, making it a recognised workforce qualification for those working in nurseries, pre-schools, and childminding settings.",
    duration: "12–16 weeks",
    entryRequirements:
      "Aged 19+. No formal qualifications required. A placement in an early years setting may be needed for practical assessment.",
    assessmentMethod:
      "Portfolio of evidence, observations, professional discussions, and written assignments.",
    deliveryMode:
      "Classroom-based with work placement, or virtual delivery with practical assessments.",
    funding:
      "Funding may be available for British Citizens living in the GLA area. Contact us to check your eligibility.",
    modules: [
      "Child Development from Birth to 7 Years",
      "Safeguarding and Welfare Requirements",
      "Health and Safety in Early Years Settings",
      "Supporting Children's Play and Learning",
      "Partnership Working in Early Years",
      "Equality and Inclusion in Early Years",
    ],
    careerOutcomes: [
      "Nursery Assistant",
      "Pre-School Worker",
      "Childminder's Assistant",
      "Classroom Assistant",
      "Progress to NCFE Level 3 Diploma in Early Years",
    ],
    benefits: [
      "Nationally recognised early years qualification",
      "Meets Early Years Educator criteria at Level 2",
      "Funding may be available for British Citizens in the GLA area",
      "Practical, hands-on learning",
      "Progression to Level 3 and management roles",
      "High demand for qualified early years practitioners",
    ],
    faqs: [
      {
        question: "Do I need a DBS check?",
        answer:
          "Yes. An enhanced DBS check is required for working with children. We can guide you through the application process.",
      },
      {
        question: "Will I need a work placement?",
        answer:
          "Yes. A placement in an early years setting is required for practical assessment. We can help you find a suitable placement if needed.",
      },
      {
        question: "Is this qualification enough to work in a nursery?",
        answer:
          "Yes. The Level 2 Diploma is accepted by Ofsted as a workforce qualification for nurseries and pre-schools.",
      },
      {
        question: "Can I progress to Level 3?",
        answer:
          "Yes. Successful completion provides direct progression to the NCFE Level 3 Diploma in Early Years or similar qualifications.",
      },
    ],
  },
  {
    slug: "ncfe-level-2-diploma-in-care",
    name: "NCFE Level 2 Diploma in Care",
    level: "Level 2",
    awardingBody: "NCFE",
    category: "Health & Social Care",
    categorySlug: "health-social-care",
    metaTitle: "NCFE Level 2 Diploma in Care | Gecko Programmes West Midlands",
    metaDescription:
      "Gain the NCFE Level 2 Diploma in Care in Birmingham or Wolverhampton. Covers duty of care, safeguarding, and person-centred approaches. Funded places available.",
    heroHeading: "NCFE Level 2 Diploma in Care",
    overview:
      "The NCFE Level 2 Diploma in Care is the essential starting qualification for working in the adult care sector. It covers the fundamental principles of care including duty of care, safeguarding adults, person-centred approaches, communication, and health and safety. This qualification aligns with the Care Certificate standards and is suitable for those working in residential care, home care, supported living, and community care settings.",
    duration: "12–16 weeks",
    entryRequirements:
      "Aged 19+. No formal qualifications required. Employment or a placement in a care setting is recommended.",
    assessmentMethod:
      "Portfolio of evidence, professional discussions, and direct observations in the workplace.",
    deliveryMode:
      "Workplace delivery with tutor support visits, or classroom-based with work placement.",
    funding:
      "Funding may be available for British Citizens living in the GLA area. Contact us to check your eligibility.",
    modules: [
      "Duty of Care in Care Settings",
      "Safeguarding and Protection in Care Settings",
      "Person-Centred Approaches in Care",
      "Communication in Care Settings",
      "Health and Safety in a Care Setting",
      "Handling Information in Care Settings",
    ],
    careerOutcomes: [
      "Care Assistant",
      "Home Care Worker",
      "Support Worker",
      "Healthcare Assistant",
      "Progress to NCFE Level 3 Diploma in Adult Care",
    ],
    benefits: [
      "Essential qualification for working in adult care",
      "Aligned with Care Certificate standards",
      "Funding may be available for British Citizens in the GLA area",
      "Can be completed in the workplace",
      "High demand for qualified care workers",
      "Direct progression to Level 3",
    ],
    faqs: [
      {
        question: "Do I need to be working in care already?",
        answer:
          "It is recommended but not always required. Having access to a care setting for practical assessments is important. We can help arrange placements if needed.",
      },
      {
        question: "What is the Care Certificate?",
        answer:
          "The Care Certificate is a set of 15 standards that new care workers must complete. This diploma covers and exceeds those standards, giving you a nationally recognised qualification.",
      },
      {
        question: "Can I use this qualification to work in the NHS?",
        answer:
          "Yes. The Level 2 Diploma in Care is accepted by NHS employers for healthcare assistant and support worker roles.",
      },
      {
        question: "Is there an age limit?",
        answer:
          "You must be aged 19+ for funded adult education places. There is no upper age limit.",
      },
    ],
  },
  {
    slug: "ncfe-level-3-diploma-in-adult-care",
    name: "NCFE Level 3 Diploma in Adult Care",
    level: "Level 3",
    awardingBody: "NCFE",
    category: "Health & Social Care",
    categorySlug: "health-social-care",
    metaTitle: "NCFE Level 3 Diploma in Adult Care | Gecko Programmes",
    metaDescription:
      "Study the NCFE Level 3 Diploma in Adult Care in the West Midlands. Advance your career in residential, home, or community care. Funded places available.",
    heroHeading: "NCFE Level 3 Diploma in Adult Care",
    overview:
      "The NCFE Level 3 Diploma in Adult Care is designed for those working in, or aspiring to work in, senior care roles. It builds on the Level 2 Diploma and covers advanced topics including promoting well-being, understanding mental health conditions, supporting individuals with dementia, and managing care plans. This qualification demonstrates the competence needed for senior care worker, team leader, and supervisory roles in residential, home care, and supported living settings.",
    duration: "6–9 months",
    entryRequirements:
      "NCFE Level 2 Diploma in Care or equivalent. Must be working in an adult care setting or have access to a suitable placement.",
    assessmentMethod:
      "Portfolio of evidence, professional discussions, observations, reflective accounts, and written assignments.",
    deliveryMode:
      "Primarily workplace-based with tutor support, or blended classroom and work-based learning.",
    funding:
      "Funding may be available for British Citizens living in the GLA area. Contact us to check your eligibility.",
    modules: [
      "Promote Well-being and Resilience in Care",
      "Support Individuals with Mental Health Conditions",
      "Dementia Awareness and Support",
      "Lead and Manage Care Plans",
      "Supervision and Appraisal in Care",
      "Infection Prevention and Control",
    ],
    careerOutcomes: [
      "Senior Care Worker",
      "Care Team Leader",
      "Care Coordinator",
      "Community Support Worker",
      "Progress to Level 5 Diploma in Leadership and Management",
    ],
    benefits: [
      "Advanced qualification for senior care roles",
      "Covers mental health, dementia, and care management",
      "Nationally recognised by CQC-regulated employers",
      "Workplace-based learning — earn while you learn",
      "Pathway to management qualifications",
      "Funded places available",
    ],
    faqs: [
      {
        question: "Do I need Level 2 before starting Level 3?",
        answer:
          "It is the recommended route. However, experienced care workers without Level 2 may be accepted based on their skills and knowledge — contact us to discuss.",
      },
      {
        question: "Can I study while working full-time in care?",
        answer:
          "Yes. The qualification is designed for workplace delivery. Most of your evidence will come from your day-to-day work, with tutor support visits arranged around your shifts.",
      },
      {
        question: "Is this qualification required by CQC?",
        answer:
          "CQC expects care workers to hold appropriate qualifications. Level 3 is typically the minimum expected for senior care workers and team leaders in regulated settings.",
      },
      {
        question: "How does this qualification relate to apprenticeships?",
        answer:
          "This diploma is the knowledge and competence component of the Level 3 Lead Adult Care Worker apprenticeship standard.",
      },
    ],
  },
  {
    slug: "ncfe-level-5-diploma-leadership-management-adult-care",
    name: "NCFE Level 5 Diploma in Leadership and Management for Adult Care",
    level: "Level 5",
    awardingBody: "NCFE",
    category: "Health & Social Care",
    categorySlug: "health-social-care",
    metaTitle:
      "NCFE Level 5 Diploma Leadership Management Adult Care | Gecko Programmes",
    metaDescription:
      "Achieve the NCFE Level 5 Diploma in Leadership and Management for Adult Care. Essential for registered managers and CQC compliance. Study in the West Midlands.",
    heroHeading: "Level 5 Diploma in Leadership and Management for Adult Care",
    overview:
      "The NCFE Level 5 Diploma in Leadership and Management for Adult Care is the essential qualification for those managing or aspiring to manage adult care services. It is the qualification typically required by the Care Quality Commission (CQC) for registered managers. The diploma covers governance, safeguarding, managing resources, leading person-centred practice, and quality assurance. It equips you with the leadership skills needed to run a care service that delivers outstanding outcomes.",
    duration: "12–18 months",
    entryRequirements:
      "Significant experience in adult care at supervisory or management level. Level 3 Diploma in Adult Care or equivalent recommended.",
    assessmentMethod:
      "Portfolio of evidence, reflective accounts, professional discussions, research-based assignments, and case studies.",
    deliveryMode:
      "Blended delivery with monthly classroom workshops and workplace-based assessment.",
    funding:
      "Funding may be available for British Citizens living in the GLA area. Advanced Learner Loans may also apply.",
    modules: [
      "Governance and Regulatory Processes",
      "Safeguarding and Protection in Adult Care",
      "Lead Person-Centred Practice",
      "Manage Resources and Budgets",
      "Lead and Manage a Team",
      "Quality Assurance and Continuous Improvement",
    ],
    careerOutcomes: [
      "Registered Manager (CQC)",
      "Deputy Manager",
      "Care Service Manager",
      "Operations Manager",
      "Regional Manager",
    ],
    benefits: [
      "Required qualification for CQC Registered Managers",
      "Covers all aspects of care service management",
      "Nationally recognised leadership qualification",
      "Develops practical leadership and governance skills",
      "Blended delivery for working managers",
      "Evidence-based assessment from your workplace",
    ],
    faqs: [
      {
        question: "Do I need this to be a registered manager with CQC?",
        answer:
          "CQC expects registered managers to hold a Level 5 qualification in leadership and management, or to be working towards one. This diploma is the most widely accepted qualification for that purpose.",
      },
      {
        question: "How long do I have to complete it?",
        answer:
          "Typically 12 to 18 months. CQC allows new registered managers to be working towards the qualification while in post.",
      },
      {
        question: "Can I study this while managing a care home?",
        answer:
          "Yes. The qualification is designed for working managers. Much of your evidence comes from your management practice, and workshops are scheduled monthly to minimise time away from work.",
      },
      {
        question: "Is this equivalent to a foundation degree?",
        answer:
          "Level 5 is equivalent in academic level to a foundation degree or HND. It is a vocational qualification focused specifically on adult care leadership.",
      },
    ],
  },
  {
    slug: "ncfe-level-5-diploma-leadership-management-residential-childcare",
    name: "NCFE Level 5 Diploma in Leadership and Management for Residential Childcare",
    level: "Level 5",
    awardingBody: "NCFE",
    category: "Health & Social Care",
    categorySlug: "health-social-care",
    metaTitle:
      "Level 5 Diploma Residential Childcare Management | Gecko Programmes",
    metaDescription:
      "Study the NCFE Level 5 Diploma in Leadership and Management for Residential Childcare. Required for Ofsted-registered managers. West Midlands delivery.",
    heroHeading:
      "Level 5 Diploma — Leadership and Management for Residential Childcare",
    overview:
      "The NCFE Level 5 Diploma in Leadership and Management for Residential Childcare is designed for managers and aspiring managers of children's residential care homes. Ofsted expects registered managers to hold this qualification or be working towards it. The diploma covers child-centred practice, safeguarding children, managing a residential childcare service, leadership, and understanding the regulatory framework. It develops the specialist skills needed to lead a home that delivers safe, nurturing care.",
    duration: "12–18 months",
    entryRequirements:
      "Significant experience in residential childcare at supervisory or management level. Level 3 qualification in children and young people's workforce or equivalent.",
    assessmentMethod:
      "Portfolio of evidence, reflective practice assignments, professional discussions, and workplace observations.",
    deliveryMode:
      "Blended delivery with monthly workshops and workplace-based assessment.",
    funding:
      "Funding may be available for British Citizens living in the GLA area. Advanced Learner Loans may also apply.",
    modules: [
      "Lead Practice in Residential Childcare",
      "Safeguarding Children and Young People",
      "Manage a Residential Childcare Service",
      "Health, Safety and Well-being in Residential Childcare",
      "Understand the Regulatory Framework for Residential Childcare",
      "Lead and Manage a Team in Residential Childcare",
    ],
    careerOutcomes: [
      "Registered Manager — Children's Home (Ofsted)",
      "Deputy Manager — Residential Childcare",
      "Service Manager — Children's Services",
      "Operations Manager — Residential Care Provider",
    ],
    benefits: [
      "Required by Ofsted for registered managers of children's homes",
      "Covers specialist residential childcare leadership skills",
      "Nationally recognised NCFE qualification",
      "Workplace-based evidence from your management practice",
      "Blended delivery designed for working managers",
      "Develops child-centred leadership approach",
    ],
    faqs: [
      {
        question: "Is this qualification a legal requirement?",
        answer:
          "The Children's Homes Regulations 2015 require registered managers to hold a Level 5 Diploma in Leadership and Management for Residential Childcare (or equivalent) or be working towards it within the first 3 years of appointment.",
      },
      {
        question: "How is this different from the adult care Level 5?",
        answer:
          "This qualification is specifically focused on children's residential care — covering child development, children's rights, Ofsted frameworks, and safeguarding children. The adult care version focuses on CQC and adult social care.",
      },
      {
        question: "Do I need to be employed in a children's home?",
        answer:
          "Yes. The qualification requires workplace evidence from a residential childcare setting. You must be in a management or supervisory role to generate the required evidence.",
      },
      {
        question: "Can I manage a children's home without this qualification?",
        answer:
          "You can be appointed as a registered manager while working towards the qualification, but Ofsted expects you to complete it within the timescales set out in the regulations.",
      },
    ],
  },

  // ─── HIGHER TECHNICAL QUALIFICATIONS ────────────────────────────────
  {
    slug: "htq-ncfe-cache-level-5-diploma-early-years-senior-practitioner",
    name: "HTQ NCFE CACHE Level 5 Diploma for the Early Years Senior Practitioner",
    level: "Level 5",
    awardingBody: "NCFE CACHE",
    category: "Higher Technical Qualifications",
    categorySlug: "higher-technical",
    metaTitle: "HTQ Level 5 Early Years Senior Practitioner | Gecko Programmes",
    metaDescription:
      "Advance your early years career with the HTQ NCFE CACHE Level 5 Diploma for the Early Years Senior Practitioner. Study in Birmingham or Wolverhampton.",
    heroHeading: "HTQ Level 5 Diploma — Early Years Senior Practitioner",
    overview:
      "The HTQ NCFE CACHE Level 5 Diploma for the Early Years Senior Practitioner is a Higher Technical Qualification designed for experienced early years professionals who want to advance into senior leadership roles. It covers advanced child development theory, leading early years practice, managing early years provision, and mentoring and coaching staff. This qualification is equivalent in level to a foundation degree and is recognised by the Institute for Apprenticeships and Technical Education.",
    duration: "12–18 months",
    entryRequirements:
      "Level 3 Early Years Educator qualification or equivalent. Must be working in an early years setting in a senior role or with management responsibilities.",
    assessmentMethod:
      "Research-based assignments, reflective practice journals, professional discussions, and workplace observations.",
    deliveryMode:
      "Blended delivery with regular workshops and workplace-based assessment.",
    funding:
      "Funding may be available for British Citizens living in the GLA area. Advanced Learner Loans may also apply.",
    modules: [
      "Advanced Child Development and Learning",
      "Leading Early Years Practice",
      "Managing Early Years Provision",
      "Mentoring and Coaching in Early Years",
      "Safeguarding Policy and Practice",
      "Research Methods in Early Years",
    ],
    careerOutcomes: [
      "Early Years Manager",
      "Nursery Manager",
      "Room Leader",
      "Early Years Consultant",
      "Progress to Early Years degree programmes",
    ],
    benefits: [
      "Higher Technical Qualification status",
      "Equivalent to foundation degree level",
      "Designed for career progression in early years",
      "Develops leadership and management skills",
      "Nationally recognised NCFE CACHE qualification",
      "Blended delivery for working professionals",
    ],
    faqs: [
      {
        question: "What is a Higher Technical Qualification (HTQ)?",
        answer:
          "HTQs are Level 4 and 5 qualifications approved by the Institute for Apprenticeships and Technical Education. They provide a practical, employer-focused alternative to traditional degrees.",
      },
      {
        question: "Can I progress to a full degree?",
        answer:
          "Yes. The Level 5 Diploma may provide credit towards Year 2 or 3 of an Early Childhood Studies degree at some universities.",
      },
      {
        question: "Do I need management experience?",
        answer:
          "You should be in a senior or supervisory role in an early years setting. This provides the workplace context needed for your assessments.",
      },
      {
        question:
          "How is this different from the Level 3 Early Years qualification?",
        answer:
          "Level 5 is significantly more advanced. It focuses on leading practice, managing provision, and mentoring others rather than day-to-day childcare practice.",
      },
    ],
  },
  {
    slug: "ncfe-level-4-diploma-cyber-security",
    name: "NCFE Level 4 Diploma in Cyber Security",
    level: "Level 4",
    awardingBody: "NCFE",
    category: "Higher Technical Qualifications",
    categorySlug: "higher-technical",
    metaTitle: "NCFE Level 4 Diploma in Cyber Security | Gecko Programmes",
    metaDescription:
      "Train as a Cyber Security Engineer with the NCFE Level 4 Diploma. Covers network security, ethical hacking, and incident response. Study in the West Midlands.",
    heroHeading: "NCFE Level 4 Diploma in Cyber Security",
    overview:
      "The NCFE Level 4 Diploma in Cyber Security provides a comprehensive route into one of the fastest-growing technology sectors. This qualification covers network security, ethical hacking, vulnerability assessment, incident response, and cyber security governance. It is designed for both career changers and those already working in IT who want to specialise in security. The UK has a significant skills gap in cyber security, making qualified professionals highly sought-after by employers.",
    duration: "9–12 months",
    entryRequirements:
      "Level 3 qualification in IT or computing, or demonstrable IT experience. Good problem-solving skills and an interest in technology security.",
    assessmentMethod:
      "Portfolio of evidence, practical lab-based scenarios, written assignments, and professional discussions.",
    deliveryMode:
      "Classroom-based with practical lab sessions, or blended delivery with virtual labs.",
    funding:
      "Funding may be available for British Citizens living in the GLA area. Advanced Learner Loans may also apply.",
    modules: [
      "Network Security Fundamentals",
      "Ethical Hacking and Penetration Testing",
      "Vulnerability Assessment and Management",
      "Security Incident Response",
      "Cyber Security Governance and Risk Management",
      "Cryptography and Data Protection",
    ],
    careerOutcomes: [
      "Cyber Security Engineer",
      "Security Analyst",
      "Penetration Tester",
      "IT Security Consultant",
      "Security Operations Centre (SOC) Analyst",
    ],
    benefits: [
      "High-demand career sector with significant skills shortage",
      "Practical, hands-on cyber security training",
      "Covers ethical hacking, incident response, and governance",
      "Nationally recognised NCFE qualification",
      "Level 4 — equivalent to first year of a degree",
      "Strong earning potential in the cyber security sector",
    ],
    faqs: [
      {
        question: "Do I need a degree in IT?",
        answer:
          "No. A Level 3 IT qualification or relevant work experience is sufficient. The course builds from intermediate IT knowledge to specialist cyber security skills.",
      },
      {
        question: "Will I learn ethical hacking?",
        answer:
          "Yes. The qualification covers ethical hacking and penetration testing, teaching you how to identify and exploit vulnerabilities in a controlled, legal environment.",
      },
      {
        question: "What salary can I expect in cyber security?",
        answer:
          "Entry-level cyber security roles in the UK typically start at around 25,000 to 35,000 pounds, with experienced professionals earning 50,000 to 80,000 pounds or more.",
      },
      {
        question: "Are there industry certifications I should also consider?",
        answer:
          "This qualification provides a strong foundation. Many graduates also pursue CompTIA Security+, Certified Ethical Hacker (CEH), or CISSP certifications to enhance their credentials.",
      },
    ],
  },
  {
    slug: "bcs-level-4-software-development",
    name: "BCS Level 4 Digital Modular Programme in Software Development",
    level: "Level 4",
    awardingBody: "BCS",
    category: "Higher Technical Qualifications",
    categorySlug: "higher-technical",
    metaTitle: "BCS Level 4 Software Development Programme | Gecko Programmes",
    metaDescription:
      "Learn software development with the BCS Level 4 Digital Modular Programme. Covers programming, databases, and agile methodology. Study in the West Midlands.",
    heroHeading: "BCS Level 4 — Software Development Programme",
    overview:
      "The BCS Level 4 Digital Modular Programme in Software Development is designed by the British Computer Society to prepare learners for careers in software engineering and development. The programme covers programming fundamentals, database design, software development methodologies, and user experience. It takes a modular approach, allowing you to build skills progressively. BCS is the Chartered Institute for IT, and their qualifications are highly regarded across the technology industry.",
    duration: "9–12 months",
    entryRequirements:
      "Level 3 qualification or equivalent experience. Basic computing skills required. No prior programming experience needed.",
    assessmentMethod:
      "Module-based assessments including coding projects, written examinations, and portfolio evidence.",
    deliveryMode:
      "Classroom-based with practical coding sessions, or blended delivery with virtual workshops.",
    funding:
      "Funding may be available for British Citizens living in the GLA area. Advanced Learner Loans may also apply.",
    modules: [
      "Programming Fundamentals",
      "Database Design and Development",
      "Software Development Methodologies (Agile and Waterfall)",
      "User Experience and Interface Design",
      "Software Testing and Quality Assurance",
      "Project Management for Software Development",
    ],
    careerOutcomes: [
      "Junior Software Developer",
      "Web Developer",
      "Application Developer",
      "Database Developer",
      "Progress to BCS Level 5 or degree programmes",
    ],
    benefits: [
      "Awarded by BCS — the Chartered Institute for IT",
      "Practical programming skills from day one",
      "Covers full software development lifecycle",
      "No prior coding experience required",
      "Modular structure for flexible learning",
      "High-demand career with strong earning potential",
    ],
    faqs: [
      {
        question: "Which programming languages will I learn?",
        answer:
          "The programme typically covers Python and JavaScript as core languages, with exposure to SQL for database work. Specific languages may vary based on current industry demand.",
      },
      {
        question: "Do I need my own laptop?",
        answer:
          "A laptop is recommended for practice outside of sessions but not essential. All practical sessions are delivered using our equipped computer labs.",
      },
      {
        question:
          "Can I get a job as a developer with a Level 4 qualification?",
        answer:
          "Yes. Many junior developer roles accept Level 4 qualifications, especially when combined with a portfolio of projects. The tech industry often values practical skills over formal degrees.",
      },
      {
        question: "What is BCS?",
        answer:
          "BCS is the British Computer Society, also known as the Chartered Institute for IT. It is the leading professional body for IT in the UK, and their qualifications are recognised by employers across the technology sector.",
      },
    ],
  },
  {
    slug: "bcs-level-4-data-analysts",
    name: "BCS Level 4 Digital Modular Programme for Data Analysts",
    level: "Level 4",
    awardingBody: "BCS",
    category: "Higher Technical Qualifications",
    categorySlug: "higher-technical",
    metaTitle: "BCS Level 4 Data Analyst Programme | Gecko Programmes",
    metaDescription:
      "Train as a Data Analyst with the BCS Level 4 Digital Modular Programme. Covers data analysis, SQL, visualisation, and statistics. Study in the West Midlands.",
    heroHeading: "BCS Level 4 — Data Analyst Programme",
    overview:
      "The BCS Level 4 Digital Modular Programme for Data Analysts prepares you for one of the most in-demand roles in the modern economy. Every organisation needs people who can extract insights from data to drive better decisions. This programme covers data analysis techniques, SQL and database querying, data visualisation, statistical methods, and data governance. It is designed by BCS, the Chartered Institute for IT, and provides the skills employers are actively recruiting for.",
    duration: "9–12 months",
    entryRequirements:
      "Level 3 qualification or equivalent experience. Good numeracy skills. No prior data analysis experience required.",
    assessmentMethod:
      "Module-based assessments including data analysis projects, presentations, and written examinations.",
    deliveryMode:
      "Classroom-based with practical data sessions, or blended delivery with virtual workshops.",
    funding:
      "Funding may be available for British Citizens living in the GLA area. Advanced Learner Loans may also apply.",
    modules: [
      "Data Analysis Fundamentals",
      "SQL and Database Querying",
      "Data Visualisation and Reporting",
      "Statistical Methods for Data Analysis",
      "Data Governance and Ethics",
      "Business Intelligence and Decision Making",
    ],
    careerOutcomes: [
      "Data Analyst",
      "Business Intelligence Analyst",
      "Reporting Analyst",
      "Junior Data Scientist",
      "Progress to BCS Level 5 or data science degrees",
    ],
    benefits: [
      "One of the fastest-growing career sectors in the UK",
      "Practical data skills from day one",
      "Awarded by BCS — the Chartered Institute for IT",
      "Covers SQL, visualisation, and statistics",
      "No prior data experience required",
      "Strong earning potential in data analytics",
    ],
    faqs: [
      {
        question: "Do I need to be good at maths?",
        answer:
          "Good numeracy is helpful but you do not need advanced mathematics. The course teaches the statistical methods you need from the ground up.",
      },
      {
        question: "What tools will I learn?",
        answer:
          "The programme typically covers SQL, Excel (advanced), Power BI or Tableau for visualisation, and an introduction to Python for data analysis.",
      },
      {
        question: "What salary can I expect as a data analyst?",
        answer:
          "Entry-level data analyst roles in the UK typically start at 25,000 to 30,000 pounds, with experienced analysts earning 40,000 to 60,000 pounds or more.",
      },
      {
        question: "Is data analysis a good career?",
        answer:
          "Yes. Data analysis is consistently ranked as one of the most in-demand skills by UK employers. The demand for data professionals is growing across all sectors including finance, healthcare, retail, and technology.",
      },
    ],
  },

  // ─── OCCUPATIONAL STUDIES ──────────────────────────────────────────
  {
    slug: "ncfe-level-1-diploma-occupational-studies",
    name: "NCFE Level 1 Diploma in Occupational Studies for the Workplace",
    level: "Level 1",
    awardingBody: "NCFE",
    category: "Occupational Studies",
    categorySlug: "occupational-studies",
    metaTitle: "NCFE Level 1 Diploma Occupational Studies | Gecko Programmes",
    metaDescription:
      "Build essential workplace skills with the NCFE Level 1 Diploma in Occupational Studies. Covers employability, communication, and teamwork. Funded places available.",
    heroHeading: "NCFE Level 1 Diploma in Occupational Studies",
    overview:
      "The NCFE Level 1 Diploma in Occupational Studies for the Workplace is designed for learners who are new to the workplace or returning after a career break. It develops essential employability skills including communication, teamwork, problem-solving, and workplace health and safety. This qualification provides a supportive, practical learning experience that builds confidence and prepares you for entry-level employment or further study at Level 2.",
    duration: "8–12 weeks",
    entryRequirements:
      "No formal qualifications required. Suitable for those aged 19+ who are new to employment or looking to return to work.",
    assessmentMethod:
      "Portfolio of evidence, group activities, and tutor observations.",
    deliveryMode: "Classroom-based in Birmingham or Wolverhampton.",
    funding:
      "Funding may be available for British Citizens living in the GLA area. Contact us to check your eligibility.",
    modules: [
      "Workplace Communication Skills",
      "Teamwork and Collaboration",
      "Problem-Solving in the Workplace",
      "Health and Safety Awareness",
      "Personal Development and Goal Setting",
      "Understanding Workplace Expectations",
    ],
    careerOutcomes: [
      "Entry-level employment in various sectors",
      "Volunteering roles",
      "Progress to NCFE Level 2 Occupational Studies",
      "Progress to sector-specific qualifications",
    ],
    benefits: [
      "No entry requirements — open to all",
      "Builds confidence for the workplace",
      "Funding may be available for British Citizens in the GLA area",
      "Practical, supportive learning environment",
      "Clear progression to Level 2",
      "Develops transferable skills valued by all employers",
    ],
    faqs: [
      {
        question:
          "Is this qualification suitable for someone with no work experience?",
        answer:
          "Yes. It is specifically designed for people who are new to the workplace or returning after a long break. No prior experience is needed.",
      },
      {
        question: "What kind of job can I get with a Level 1 qualification?",
        answer:
          "Level 1 prepares you for entry-level roles and is often a stepping stone to further qualifications. It demonstrates basic workplace readiness to employers.",
      },
      {
        question: "How is this different from a job preparation course?",
        answer:
          "This is a nationally recognised NCFE qualification that appears on your CV as a formal achievement, unlike informal job preparation courses.",
      },
      {
        question: "Can I progress to Level 2?",
        answer:
          "Yes. Successful completion provides a natural progression to the NCFE Level 2 Certificate in Occupational Studies.",
      },
    ],
  },
  {
    slug: "ncfe-level-2-certificate-occupational-studies",
    name: "NCFE Level 2 Certificate in Occupational Studies for the Workplace",
    level: "Level 2",
    awardingBody: "NCFE",
    category: "Occupational Studies",
    categorySlug: "occupational-studies",
    metaTitle:
      "NCFE Level 2 Certificate Occupational Studies | Gecko Programmes",
    metaDescription:
      "Advance your employability with the NCFE Level 2 Certificate in Occupational Studies. Covers workplace skills, customer service, and IT. Funded places in West Midlands.",
    heroHeading: "NCFE Level 2 Certificate in Occupational Studies",
    overview:
      "The NCFE Level 2 Certificate in Occupational Studies for the Workplace builds on Level 1 and develops more advanced workplace skills. It covers customer service, workplace IT skills, rights and responsibilities at work, and sector-specific employability. This qualification is ideal for those looking to strengthen their CV and improve their chances of securing sustained employment. It is valued by employers as evidence of practical workplace competence.",
    duration: "10–14 weeks",
    entryRequirements:
      "NCFE Level 1 Diploma in Occupational Studies or equivalent workplace experience. Aged 19+.",
    assessmentMethod:
      "Portfolio of evidence, practical demonstrations, and written assignments.",
    deliveryMode:
      "Classroom-based in Birmingham or Wolverhampton, or blended delivery.",
    funding:
      "Funding may be available for British Citizens living in the GLA area. Contact us to check your eligibility.",
    modules: [
      "Customer Service Skills",
      "Workplace IT Skills",
      "Rights and Responsibilities at Work",
      "Managing Personal Development",
      "Preparing for Job Applications and Interviews",
      "Sector-Specific Employability Skills",
    ],
    careerOutcomes: [
      "Customer Service Advisor",
      "Administrative Assistant",
      "Retail Assistant",
      "Reception and Front-of-House roles",
      "Progress to sector-specific Level 2 and 3 qualifications",
    ],
    benefits: [
      "Develops advanced employability skills",
      "Covers customer service and IT skills",
      "Funding may be available for British Citizens in the GLA area",
      "Includes job application and interview preparation",
      "Nationally recognised NCFE qualification",
      "Valued by employers across all sectors",
    ],
    faqs: [
      {
        question: "Do I need Level 1 first?",
        answer:
          "It is recommended but not essential. If you have relevant work experience or equivalent skills, you may be accepted directly onto Level 2.",
      },
      {
        question: "Does this qualification include IT skills?",
        answer:
          "Yes. The workplace IT skills module covers essential digital skills that employers expect, including email, word processing, and using workplace software.",
      },
      {
        question: "Will you help with job applications?",
        answer:
          "Yes. The qualification includes a module on preparing for job applications and interviews, giving you practical skills to secure employment.",
      },
      {
        question: "Is this equivalent to GCSEs?",
        answer:
          "Level 2 is equivalent in academic level to GCSEs at grades A*-C / 9-4. However, it is a vocational qualification focused on workplace skills rather than academic subjects.",
      },
    ],
  },
  {
    slug: "highfield-level-1-health-safety-workplace",
    name: "Highfield Level 1 Award in the Principles of Health and Safety within the Workplace (RQF)",
    level: "Level 1",
    awardingBody: "Highfield",
    category: "Occupational Studies",
    categorySlug: "occupational-studies",
    metaTitle: "Highfield Level 1 Health & Safety Award | Gecko Programmes",
    metaDescription:
      "Gain the Highfield Level 1 Award in Health and Safety within the Workplace. Short course covering essential H&S principles. Available in the West Midlands.",
    heroHeading: "Highfield Level 1 Award — Health and Safety in the Workplace",
    overview:
      "The Highfield Level 1 Award in the Principles of Health and Safety within the Workplace is a short, focused qualification that introduces the fundamental principles of workplace health and safety. It covers hazard identification, risk assessment basics, personal responsibilities, and emergency procedures. This qualification is suitable for anyone entering the workplace for the first time or those who need a basic understanding of health and safety requirements. It provides a nationally recognised credential that demonstrates H&S awareness to employers.",
    duration: "1–2 days",
    entryRequirements:
      "No formal qualifications required. Suitable for all adults aged 16+.",
    assessmentMethod: "Multiple-choice examination.",
    deliveryMode:
      "Classroom-based in Birmingham or Wolverhampton. Can be delivered on employer premises for groups.",
    funding:
      "Funding may be available for British Citizens living in the GLA area. Contact us to check your eligibility.",
    modules: [
      "Workplace Hazard Identification",
      "Basic Risk Assessment Principles",
      "Personal Responsibilities for Health and Safety",
      "Emergency Procedures and Fire Safety",
      "Accident and Incident Reporting",
    ],
    careerOutcomes: [
      "Enhanced employability across all sectors",
      "Meets employer H&S induction requirements",
      "Progress to Level 2 Health and Safety qualifications",
      "Suitable for volunteering roles",
    ],
    benefits: [
      "Completed in just 1 to 2 days",
      "No prior knowledge needed",
      "Nationally recognised Highfield qualification",
      "Demonstrates H&S awareness to employers",
      "Practical, real-world content",
      "Can be delivered at employer premises",
    ],
    faqs: [
      {
        question: "How long is the course?",
        answer:
          "The course is typically completed in 1 day, with the examination at the end. Some delivery modes may spread it over 2 days.",
      },
      {
        question: "Is this the same as a CSCS card?",
        answer:
          "No. This is a general health and safety qualification. For construction-specific health and safety (CSCS), a different qualification is required.",
      },
      {
        question: "Does this qualify me as a health and safety officer?",
        answer:
          "No. This is an introductory awareness qualification. Health and safety officer roles require Level 3 or above.",
      },
      {
        question: "Can my employer arrange this for our team?",
        answer:
          "Yes. We deliver group courses at employer premises across the West Midlands. Contact us for group booking rates.",
      },
    ],
  },
  {
    slug: "highfield-level-2-personal-development-employability",
    name: "Highfield Level 2 Diploma in Personal Development for Employability (RQF)",
    level: "Level 2",
    awardingBody: "Highfield",
    category: "Occupational Studies",
    categorySlug: "occupational-studies",
    metaTitle:
      "Highfield Level 2 Personal Development for Employability | Gecko Programmes",
    metaDescription:
      "Study the Highfield Level 2 Diploma in Personal Development for Employability. Develop workplace confidence, communication, and digital skills. Funded places.",
    heroHeading:
      "Highfield Level 2 Diploma — Personal Development for Employability",
    overview:
      "The Highfield Level 2 Diploma in Personal Development for Employability is a comprehensive qualification designed to develop the personal and professional skills that employers value most. It covers communication, digital literacy, financial awareness, health and wellbeing, and career planning. This qualification is particularly suited to adults who are looking to re-enter the job market, change careers, or build the soft skills and confidence needed to thrive in the workplace.",
    duration: "10–14 weeks",
    entryRequirements: "No formal qualifications required. Aged 19+.",
    assessmentMethod:
      "Portfolio of evidence, reflective journals, presentations, and tutor observations.",
    deliveryMode: "Classroom-based in Birmingham or Wolverhampton.",
    funding:
      "Funding may be available for British Citizens living in the GLA area. Contact us to check your eligibility.",
    modules: [
      "Effective Communication Skills",
      "Digital Literacy for the Workplace",
      "Financial Awareness and Budgeting",
      "Health and Wellbeing for Employability",
      "Career Planning and Goal Setting",
      "Working with Others",
    ],
    careerOutcomes: [
      "Improved employability across all sectors",
      "Customer-facing roles",
      "Administrative and office roles",
      "Progress to sector-specific Level 2 qualifications",
    ],
    benefits: [
      "Develops essential soft skills valued by all employers",
      "Covers digital literacy and financial awareness",
      "Funding may be available for British Citizens in the GLA area",
      "Builds confidence and self-awareness",
      "Nationally recognised Highfield qualification",
      "Includes career planning and goal setting",
    ],
    faqs: [
      {
        question: "What are 'soft skills' and why do they matter?",
        answer:
          "Soft skills include communication, teamwork, problem-solving, and time management. Research shows employers rate these as equally important as technical qualifications when hiring.",
      },
      {
        question: "Is this qualification suitable for career changers?",
        answer:
          "Yes. The personal development focus helps career changers identify transferable skills and build confidence for a new sector.",
      },
      {
        question: "Does this include digital skills training?",
        answer:
          "Yes. The digital literacy module covers essential workplace technology skills that are expected in almost all modern roles.",
      },
      {
        question:
          "How is this different from the NCFE occupational studies qualifications?",
        answer:
          "The Highfield diploma has a stronger focus on personal development and soft skills, while NCFE occupational studies is more focused on practical workplace competence. Both are Level 2 and valuable for employability.",
      },
    ],
  },

  // ─── SECURITY & STEWARDING ─────────────────────────────────────────
  {
    slug: "highfield-level-2-door-supervisors",
    name: "Highfield Level 2 Award for Door Supervisors in the Private Security Industry",
    level: "Level 2",
    awardingBody: "Highfield",
    category: "Security & Stewarding",
    categorySlug: "security-stewarding",
    metaTitle: "SIA Door Supervisor Licence Course Level 2 | Gecko Programmes",
    metaDescription:
      "Get your SIA Door Supervisor licence with the Highfield Level 2 Award. Covers conflict management, physical intervention, and legislation. West Midlands courses.",
    heroHeading: "Highfield Level 2 Award for Door Supervisors",
    overview:
      "The Highfield Level 2 Award for Door Supervisors in the Private Security Industry is the qualification required to apply for an SIA (Security Industry Authority) Door Supervisor licence. This intensive course covers conflict management, physical intervention skills, licensing law, and customer care. The SIA licence is a legal requirement for anyone working as a door supervisor at pubs, clubs, bars, and events in the UK. Our experienced trainers prepare you thoroughly for both the qualification and real-world door supervision.",
    duration: "6 days (intensive)",
    entryRequirements:
      "Aged 18+. Must pass identity and right-to-work checks. No criminal convictions that would prevent SIA licensing.",
    assessmentMethod:
      "Multiple-choice examinations, practical physical intervention assessment, and conflict management role-plays.",
    deliveryMode:
      "Classroom-based with practical sessions in Birmingham or Wolverhampton.",
    funding:
      "Funding may be available for British Citizens living in the GLA area. Self-funded places also available.",
    modules: [
      "Working in the Private Security Industry",
      "Conflict Management for Door Supervisors",
      "Physical Intervention Skills",
      "Licensing Law and Legislation",
      "Drug and Substance Awareness",
      "Customer Care in Security",
    ],
    careerOutcomes: [
      "SIA Licensed Door Supervisor",
      "Nightclub Security",
      "Event Security Staff",
      "Corporate Security Officer",
      "Retail Security (with additional training)",
    ],
    benefits: [
      "Required for SIA Door Supervisor licence",
      "Intensive 6-day course for quick qualification",
      "Practical conflict management and physical skills",
      "Experienced security industry trainers",
      "SIA licence application guidance included",
      "High demand for licensed door staff",
    ],
    faqs: [
      {
        question: "How do I get my SIA licence after the course?",
        answer:
          "After passing the qualification, you apply online through the SIA website. We provide full guidance on the application process. The licence costs 190 pounds and is valid for 3 years.",
      },
      {
        question: "Can I work as a door supervisor without an SIA licence?",
        answer:
          "No. It is a criminal offence to work as a door supervisor in the UK without a valid SIA licence.",
      },
      {
        question: "Is the physical intervention assessment difficult?",
        answer:
          "The physical assessment tests basic skills in a controlled environment. Our trainers prepare you thoroughly during the course. Reasonable fitness is required.",
      },
      {
        question: "How quickly can I start working?",
        answer:
          "After passing the course (6 days), you can apply for your SIA licence. Processing typically takes 4 to 6 weeks. You cannot work until your licence is issued.",
      },
    ],
  },
  {
    slug: "highfield-level-2-spectator-safety",
    name: "Highfield Level 2 Certificate in Spectator Safety (RQF)",
    level: "Level 2",
    awardingBody: "Highfield",
    category: "Security & Stewarding",
    categorySlug: "security-stewarding",
    metaTitle:
      "Highfield Level 2 Certificate Spectator Safety | Gecko Programmes",
    metaDescription:
      "Gain the Highfield Level 2 Certificate in Spectator Safety. Essential for event stewards at stadiums and large venues. Courses in the West Midlands.",
    heroHeading: "Highfield Level 2 Certificate in Spectator Safety",
    overview:
      "The Highfield Level 2 Certificate in Spectator Safety is designed for stewards working at sports grounds, stadiums, concert venues, and large-scale events. It covers spectator safety legislation, crowd dynamics, emergency procedures, and customer service in a spectator environment. This qualification meets the National Occupational Standards for spectator safety and is recognised by major venues and event organisers across the UK, including Premier League football clubs.",
    duration: "4–6 days",
    entryRequirements:
      "Aged 18+. No formal qualifications required. Interest in events and spectator safety.",
    assessmentMethod:
      "Portfolio of evidence, written assessments, and practical observations at live events where possible.",
    deliveryMode:
      "Classroom-based in Birmingham or Wolverhampton, with practical scenario exercises.",
    funding:
      "Funding may be available for British Citizens living in the GLA area. Contact us to check your eligibility.",
    modules: [
      "Spectator Safety Legislation and Guidance",
      "Crowd Dynamics and Management",
      "Emergency Procedures at Spectator Events",
      "Customer Service in Spectator Environments",
      "Health and Safety at Venues",
      "Communication and Teamwork in Stewarding",
    ],
    careerOutcomes: [
      "Event Steward",
      "Stadium Steward",
      "Concert Venue Safety Staff",
      "Festival Safety Team",
      "Progress to Level 4 Spectator Safety Management",
    ],
    benefits: [
      "Meets National Occupational Standards for spectator safety",
      "Recognised by major UK venues and clubs",
      "Practical, scenario-based learning",
      "Opens doors to event and stadium roles",
      "Clear progression to Level 4 management",
      "Growing demand for qualified stewards",
    ],
    faqs: [
      {
        question: "Do I need this to work as a steward?",
        answer:
          "Many major venues and event organisers require or strongly prefer stewards to hold a Level 2 spectator safety qualification. It significantly improves your employability in this sector.",
      },
      {
        question: "Can I work at football matches with this qualification?",
        answer:
          "Yes. This qualification is recognised across the Premier League, EFL, and major sporting bodies. Many football clubs require it for their safety stewards.",
      },
      {
        question: "Is this the same as an SIA licence?",
        answer:
          "No. This is a spectator safety qualification, not a security licence. If you want to do security work (rather than stewarding), you need an SIA licence separately.",
      },
      {
        question: "Can I progress to management roles?",
        answer:
          "Yes. The Highfield Level 4 Diploma in Spectator Safety Management is the natural progression for those wanting to move into safety management roles.",
      },
    ],
  },
  {
    slug: "highfield-level-2-event-security-operations",
    name: "Highfield Level 2 Certificate in Event Security Operations (RQF)",
    level: "Level 2",
    awardingBody: "Highfield",
    category: "Security & Stewarding",
    categorySlug: "security-stewarding",
    metaTitle: "Highfield Level 2 Event Security Operations | Gecko Programmes",
    metaDescription:
      "Study the Highfield Level 2 Certificate in Event Security Operations. Covers access control, search procedures, and emergency response. West Midlands delivery.",
    heroHeading: "Highfield Level 2 Certificate in Event Security Operations",
    overview:
      "The Highfield Level 2 Certificate in Event Security Operations trains learners in the specialist security skills needed for events and venues. It goes beyond basic stewarding to cover access control, search procedures, dealing with incidents, and working within the legal framework. This qualification is ideal for those who want to specialise in event security rather than general door supervision. It is valued by festivals, concert promoters, and corporate event organisers across the UK.",
    duration: "4–5 days",
    entryRequirements:
      "Aged 18+. No formal qualifications required, though an SIA licence or spectator safety qualification is beneficial.",
    assessmentMethod:
      "Multiple-choice assessments, practical scenario exercises, and portfolio evidence.",
    deliveryMode:
      "Classroom-based with practical exercises in Birmingham or Wolverhampton.",
    funding:
      "Funding may be available for British Citizens living in the GLA area. Contact us to check your eligibility.",
    modules: [
      "Event Security Legislation and Regulations",
      "Access Control and Entry Procedures",
      "Search Procedures for Events",
      "Incident Management and Response",
      "Counter-Terrorism Awareness at Events",
      "Communication in Event Security",
    ],
    careerOutcomes: [
      "Event Security Officer",
      "Festival Security Team",
      "Corporate Event Security",
      "VIP Protection Support",
      "Progress to security management roles",
    ],
    benefits: [
      "Specialist event security qualification",
      "Covers search procedures and counter-terrorism awareness",
      "Practical scenario-based training",
      "Recognised by major UK event organisers",
      "Can complement SIA door supervisor licence",
      "Growing events sector with strong demand",
    ],
    faqs: [
      {
        question: "Is this different from the door supervisor qualification?",
        answer:
          "Yes. Event security operations focuses specifically on event environments — covering search procedures, access control, and counter-terrorism. The door supervisor qualification focuses on licensed premises.",
      },
      {
        question: "Do I need an SIA licence as well?",
        answer:
          "If your role involves security activities at events (rather than stewarding), you may need an SIA licence. This qualification complements an SIA licence but does not replace it.",
      },
      {
        question: "Does this cover counter-terrorism?",
        answer:
          "Yes. The qualification includes counter-terrorism awareness training, covering how to recognise and respond to security threats at events.",
      },
      {
        question: "Can I work at music festivals?",
        answer:
          "Yes. This qualification is ideal for festival security roles. Major UK festivals employ security staff with event security qualifications.",
      },
    ],
  },
  {
    slug: "highfield-level-3-emergency-first-aid-at-work",
    name: "Highfield Level 3 Award in Emergency First Aid at Work (RQF)",
    level: "Level 3",
    awardingBody: "Highfield",
    category: "Security & Stewarding",
    categorySlug: "security-stewarding",
    metaTitle: "Emergency First Aid at Work Level 3 | Gecko Programmes",
    metaDescription:
      "Get your Emergency First Aid at Work certificate with the Highfield Level 3 Award. 1-day course covering CPR, bleeding, and workplace emergencies. West Midlands.",
    heroHeading: "Highfield Level 3 Award — Emergency First Aid at Work",
    overview:
      "The Highfield Level 3 Award in Emergency First Aid at Work (EFAW) is a one-day course that provides essential life-saving skills for the workplace. It covers cardiopulmonary resuscitation (CPR), treatment of bleeding and wounds, managing unconscious casualties, and dealing with common workplace emergencies. This qualification meets the Health and Safety Executive (HSE) requirements for workplace first aiders and is valid for 3 years. Every workplace needs trained first aiders — this qualification ensures you can respond confidently in an emergency.",
    duration: "1 day (6 hours)",
    entryRequirements:
      "Aged 16+. No formal qualifications required. Must be physically capable of performing CPR and recovery position.",
    assessmentMethod:
      "Practical assessment of first aid skills and a short written/oral assessment.",
    deliveryMode:
      "Classroom-based with practical demonstrations in Birmingham or Wolverhampton. Available at employer premises for groups.",
    funding:
      "Funding may be available for British Citizens living in the GLA area. Self-funded and employer-funded places also available.",
    modules: [
      "Cardiopulmonary Resuscitation (CPR)",
      "Managing an Unconscious Casualty",
      "Treatment of Bleeding and Wounds",
      "Dealing with Choking",
      "Managing Shock",
      "Recording and Reporting Incidents",
    ],
    careerOutcomes: [
      "Workplace First Aider",
      "Enhanced employability in any sector",
      "Security and stewarding roles requiring first aid",
      "Meets HSE requirements for employers",
    ],
    benefits: [
      "Completed in just 1 day",
      "Meets HSE first aid at work requirements",
      "Life-saving skills for work and everyday life",
      "Valid for 3 years",
      "Nationally recognised Highfield qualification",
      "Available at employer premises for group bookings",
    ],
    faqs: [
      {
        question: "How long is the certificate valid?",
        answer:
          "The Emergency First Aid at Work certificate is valid for 3 years. After that, you need to retake the course to maintain your qualification.",
      },
      {
        question: "Is this different from a full First Aid at Work course?",
        answer:
          "Yes. EFAW is a 1-day course covering emergency situations. The full First Aid at Work (FAW) is 3 days and covers a wider range of conditions. HSE guidance determines which level your workplace needs.",
      },
      {
        question: "Does my employer have to provide first aiders?",
        answer:
          "Yes. Under the Health and Safety (First-Aid) Regulations 1981, all employers must provide adequate first aid arrangements, including trained personnel.",
      },
      {
        question: "Can this be delivered at our workplace?",
        answer:
          "Yes. We deliver first aid training at employer premises across the West Midlands. Minimum group size applies. Contact us for group booking details.",
      },
    ],
  },
  {
    slug: "highfield-level-4-spectator-safety-management",
    name: "Highfield Level 4 Diploma in Spectator Safety Management",
    level: "Level 4",
    awardingBody: "Highfield",
    category: "Security & Stewarding",
    categorySlug: "security-stewarding",
    metaTitle: "Level 4 Diploma Spectator Safety Management | Gecko Programmes",
    metaDescription:
      "Advance to safety management with the Highfield Level 4 Diploma in Spectator Safety Management. For senior stewards and safety officers at venues and events.",
    heroHeading: "Highfield Level 4 Diploma in Spectator Safety Management",
    overview:
      "The Highfield Level 4 Diploma in Spectator Safety Management is the advanced qualification for those responsible for managing spectator safety at stadiums, venues, and major events. It builds on Level 2 spectator safety knowledge and covers safety policy development, risk assessment, emergency planning, crowd management strategy, and regulatory compliance. This qualification is aimed at safety officers, senior stewards, and venue managers who are responsible for the safety of large numbers of spectators.",
    duration: "6–9 months",
    entryRequirements:
      "Highfield Level 2 Certificate in Spectator Safety or equivalent. Must be working in a safety management role at a venue or have access to a suitable placement.",
    assessmentMethod:
      "Portfolio of evidence, research-based assignments, professional discussions, and case study analysis.",
    deliveryMode:
      "Blended delivery with classroom workshops and workplace-based assessment.",
    funding:
      "Funding may be available for British Citizens living in the GLA area. Employer sponsorship is also common for this qualification.",
    modules: [
      "Safety Policy Development and Implementation",
      "Advanced Risk Assessment for Spectator Events",
      "Emergency Planning and Response Management",
      "Crowd Management Strategy",
      "Regulatory Compliance and Legislation",
      "Leadership in Safety Management",
    ],
    careerOutcomes: [
      "Safety Officer — Stadium or Venue",
      "Event Safety Manager",
      "Head of Safety and Security",
      "Ground Safety Certification Officer",
      "Consultancy in spectator safety",
    ],
    benefits: [
      "Advanced management qualification for spectator safety",
      "Covers policy, risk assessment, and emergency planning",
      "Recognised by major UK sports bodies and venues",
      "Develops strategic safety management skills",
      "Blended delivery for working professionals",
      "Progression to senior safety management roles",
    ],
    faqs: [
      {
        question: "Is this required for safety officer roles?",
        answer:
          "Many major venues and sports organisations expect their safety officers to hold a Level 4 qualification. The Guide to Safety at Sports Grounds (Green Guide) recommends appropriate training for safety personnel.",
      },
      {
        question: "Can I study while working as a steward?",
        answer:
          "Yes. The blended delivery model is designed for working professionals. You will need management-level access to generate portfolio evidence.",
      },
      {
        question:
          "Is this qualification recognised by the Sports Grounds Safety Authority?",
        answer:
          "Yes. The qualification aligns with the expectations of the Sports Grounds Safety Authority (SGSA) for safety management personnel at designated grounds.",
      },
      {
        question: "What is the Green Guide?",
        answer:
          "The Guide to Safety at Sports Grounds (Green Guide) is the authoritative reference for spectator safety in the UK. This qualification covers the key principles and requirements set out in the Green Guide.",
      },
    ],
  },
];
