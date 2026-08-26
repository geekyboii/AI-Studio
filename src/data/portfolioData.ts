import { Skill, Metric, Certification, TimelineItem, EducationItem } from '../types';

export const personalInfo = {
  name: "Jinal Solanki",
  title: "Customer Engagement Professional | Aspiring Digital Marketer | Social Media & Brand Promotion | Driving Sales & Marketing Growth | Digital Marketing Graduate (MBA)",
  location: "United Kingdom",
  email: "jinal3998@gmail.com",
  linkedin: "https://www.linkedin.com/in/jinal-s-592822196",
  badges: ["Digital Marketing", "Customer Engagement", "Brand Promotion"],
  languages: ["English (Professional Working)"]
};

export const summaryParagraphs = [
  "I am a dynamic professional with a strong background in retail sales and customer engagement, currently completing an MBA in Digital Marketing. Over the past several years, I have honed my skills in understanding customer behaviour, driving sales growth, and delivering personalised experiences that boost brand loyalty.",
  "Through my retail experience, I have developed expertise in customer relationship management, social media promotion, visual merchandising, and data-driven decision-making—skills that seamlessly transfer to the digital marketing field. I have successfully implemented strategies that increased repeat customers by 20% and contributed to measurable revenue growth.",
  "I have further strengthened my marketing knowledge through certifications in Social Media Marketing, CRM (HubSpot), and Facebook Marketing, enabling me to create campaigns that engage audiences and enhance brand visibility.",
  "I am passionate about leveraging my unique combination of retail and digital marketing experience to help brands drive engagement, optimise campaigns, and achieve measurable business growth. I am actively seeking opportunities in digital marketing, social media management, and brand promotion, where I can contribute creativity, analytics, and customer-centric strategies."
];

export const coreSkills: Skill[] = [
  {
    title: "Talent Management",
    category: "Retail & Ops",
    icon: "Users",
    description: "Building and nurturing high-performing teams through effective leadership, communication, and strategic personnel development in retail and corporate environments.",
    tags: ["Leadership", "Team Building", "Communication", "Personnel Development"]
  },
  {
    title: "Digital Marketing",
    category: "Marketing",
    icon: "Megaphone",
    description: "Crafting data-driven campaigns across multiple channels, leveraging MBA-level knowledge and hands-on certifications to drive engagement and measurable growth.",
    tags: ["Campaign Strategy", "SEO/SEM", "Content Marketing", "Brand Promotion"]
  },
  {
    title: "Social Media Optimisation",
    category: "Marketing",
    icon: "Share2",
    description: "Maximising brand visibility and audience engagement through strategic content planning, platform-specific optimisation, and community management.",
    tags: ["Content Planning", "Facebook Ads", "Audience Engagement", "Community Management"]
  },
  {
    title: "Customer Relationship Management (CRM)",
    category: "Customer Engagement",
    icon: "HeartHandshake",
    description: "Leveraging tools like HubSpot to streamline communications, nurture customer loyalty, and design automated workflows for enhanced user experiences.",
    tags: ["HubSpot CRM", "Customer Retention", "Automated Workflows", "Sales Operations"]
  },
  {
    title: "Data Analytics & Insights",
    category: "Analytics",
    icon: "BarChart3",
    description: "Utilizing data science fundamentals to analyze customer behavior, track campaign metrics, and refine marketing strategies for optimal ROI.",
    tags: ["Data Science", "Customer Insights", "ROI Optimization", "A/B Testing"]
  },
  {
    title: "Visual Merchandising & Sales",
    category: "Retail & Ops",
    icon: "Store",
    description: "Creating engaging retail displays, managing product presentation, and applying consultative sales techniques in high-volume environments.",
    tags: ["Visual Merchandising", "Consultative Sales", "Inventory Control", "Customer Service"]
  }
];

export const keyMetrics: Metric[] = [
  {
    value: "20%",
    label: "Repeat Customer Increase",
    description: "Successfully implemented retail strategies that grew repeat business by 20%.",
    icon: "TrendingUp"
  },
  {
    value: "3+",
    label: "Years Experience",
    description: "Building expertise across sales, customer engagement, and marketing.",
    icon: "Clock"
  },
  {
    value: "3",
    label: "Professional Certifications",
    description: "In Social Media Marketing, CRM (HubSpot), and Facebook Marketing.",
    icon: "Award"
  }
];

export const certifications: Certification[] = [
  {
    id: "cert-1",
    title: "Small Business Marketing Using Facebook",
    issuer: "Meta / Coursera",
    number: 1,
    description: "Mastering Facebook's advertising platform to create targeted campaigns that reach local and global audiences, drive engagement, and generate measurable business results for small enterprises.",
    skills: ["Facebook Ads", "Targeted Advertising", "Audience Segmentation", "Campaign Analytics"]
  },
  {
    id: "cert-2",
    title: "Certified Data Scientist",
    issuer: "Data Science Academy",
    number: 2,
    description: "Equipped with analytical skills to interpret complex datasets, identify trends, and make data-driven marketing decisions that optimise campaign performance and customer targeting.",
    skills: ["Data Analysis", "Predictive Modeling", "Trend Spotting", "Performance Optimization"]
  },
  {
    id: "cert-3",
    title: "Introduction to CRM with HubSpot",
    issuer: "HubSpot Academy",
    number: 3,
    description: "Proficient in leveraging HubSpot's CRM platform to manage customer relationships, streamline communication, and build automated workflows that enhance the customer journey.",
    skills: ["HubSpot CRM", "Lead Management", "Email Automation", "Customer Lifecycle"]
  }
];

export const careerJourney: TimelineItem[] = [
  {
    id: "greyline",
    company: "Greyline",
    role: "Administrator",
    period: "Apr 2026 – Present",
    location: "London Area, UK",
    type: "Corporate",
    isCurrent: true,
    description: "In this role, I apply my organisational skills and attention to detail to support business operations and ensure smooth administrative workflows.",
    highlights: [
      "Streamlining corporate workflows and administrative procedures.",
      "Complements retail and sales background, broadening corporate business exposure.",
      "Developing cross-functional collaboration and operational expertise while completing MBA studies."
    ]
  },
  {
    id: "jd-sports",
    company: "JD Sports Fashion",
    role: "Sales Assistant",
    period: "Dec 2024 – Present",
    location: "United Kingdom",
    type: "Retail",
    isCurrent: true,
    description: "Immersed in a fast-paced retail environment that demands exceptional customer engagement, product knowledge, and visual merchandising.",
    highlights: [
      "Delivering personalised shopping experiences in one of the UK's leading sports fashion retailers.",
      "Deepening expertise in visual merchandising, inventory management, and customer retention.",
      "Translating shop-floor customer insights into digital marketing and customer engagement concepts."
    ]
  },
  {
    id: "doctor-detox",
    company: "Doctor Detox Wellness Private Limited",
    role: "Sales Executive",
    period: "Feb 2023 – Jul 2023",
    location: "Ahmedabad, Gujarat, India",
    type: "Wellness",
    description: "Six months driving sales in the wellness sector, honing consultative selling techniques and building trust-based customer relationships.",
    highlights: [
      "Honed consultative sales strategies in a competitive wellness market.",
      "Built trust-based client relationships resulting in high customer retention.",
      "Analyzed customer feedback to refine product positioning."
    ]
  },
  {
    id: "dev-international",
    company: "Dev International",
    role: "Sales Executive",
    period: "Feb 2021 – Jan 2023",
    location: "Ahmedabad, Gujarat, India",
    type: "Sales",
    description: "Two years of sustained sales performance, developing deep expertise in client communication, negotiation, and revenue growth strategies.",
    highlights: [
      "Sustained strong sales growth over a 2-year tenure in an international trade context.",
      "Mastered negotiation, client relationship building, and B2B/B2C communications.",
      "Contributed to strategic account management and revenue growth."
    ]
  }
];

export const educationList: EducationItem[] = [
  {
    institution: "University of Hertfordshire",
    degree: "MBA",
    field: "Digital Marketing",
    period: "Jan 2024 – Jan 2025"
  },
  {
    institution: "Gujarat University",
    degree: "Master's Degree",
    field: "Physics",
    period: "Jun 2018 – Jul 2020"
  },
  {
    institution: "Gujarat University",
    degree: "Bachelor's Degree",
    field: "Physics",
    period: "Jul 2015 – Apr 2018"
  }
];
