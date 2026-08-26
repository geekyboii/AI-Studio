export interface Skill {
  title: string;
  category: 'Marketing' | 'Customer Engagement' | 'Analytics' | 'Retail & Ops';
  icon: string;
  description: string;
  tags: string[];
}

export interface Metric {
  value: string;
  label: string;
  description: string;
  icon: string;
}

export interface Certification {
  id: string;
  title: string;
  issuer?: string;
  number: number;
  description: string;
  skills: string[];
}

export interface TimelineItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  description: string;
  highlights: string[];
  type: 'Corporate' | 'Retail' | 'Sales' | 'Wellness';
  isCurrent?: boolean;
}

export interface EducationItem {
  institution: string;
  degree: string;
  field: string;
  period: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}
