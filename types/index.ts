/* ============================================================
   Accredian Enterprise — Shared Type Definitions
   ============================================================ */

import type { IconType } from "react-icons";

/** Navigation link item */
export interface NavItem {
  label: string;
  href: string;
}

/** Stat metric displayed in the Stats bar */
export interface StatItem {
  value: number;
  suffix: string;
  label: string;
  icon: IconType;
}

/** Domain expertise card */
export interface DomainCard {
  title: string;
  description: string;
  icon: IconType;
  accentColor: string;
  tags: string[];
}

/** Accredian Edge feature card */
export interface EdgeFeature {
  title: string;
  description: string;
  icon: IconType;
  accentColor: string;
}

/** CAT Framework step */
export interface CATStep {
  step: number;
  letter: string;
  title: string;
  description: string;
  icon: IconType;
  accentColor: string;
}

/** Course category tab */
export interface CourseCategory {
  id: string;
  label: string;
  courses: CourseItem[];
}

/** Individual course card */
export interface CourseItem {
  title: string;
  level: string;
  duration: string;
  description: string;
  tags: string[];
  accentColor: string;
}

/** Delivery approach step */
export interface DeliveryStep {
  step: number;
  title: string;
  description: string;
  icon: IconType;
}

/** Target audience persona */
export interface AudiencePersona {
  role: string;
  description: string;
  icon: IconType;
  benefits: string[];
  accentColor: string;
}

/** Testimonial quote */
export interface TestimonialItem {
  quote: string;
  name: string;
  role: string;
  company: string;
  rating: number;
}

/** FAQ accordion item */
export interface FAQItem {
  question: string;
  answer: string;
}

/** Lead capture form data */
export interface LeadFormData {
  name: string;
  email: string;
  company: string;
  role: string;
  message: string;
}

/** API response shape */
export interface ApiResponse {
  success: boolean;
  message: string;
  data?: Record<string, unknown>;
}

/** Partner company */
export interface Partner {
  name: string;
}
