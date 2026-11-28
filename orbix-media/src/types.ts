/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  category: 'Marketing' | 'Web & Tech' | 'Creative & Brand' | 'Strategy & AI';
  icon: string;
}

export interface IndustryItem {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface StatItem {
  id: string;
  value: number;
  suffix: string;
  label: string;
  description: string;
  icon: string;
}

export interface ProcessStep {
  stepNumber: number;
  title: string;
  description: string;
  icon: string;
}

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  filters?: string[];
  description: string;
  image: string;
  gallery?: { src: string; alt: string; caption: string }[];
  tags: string[];
  challenge: string;
  approach: string;
  outcome: string;
  deliverables: string[];
}

export interface ContactFormData {
  fullName: string;
  email: string;
  phone: string;
  companyName: string;
  website: string;
  service: string;
  budget: string;
  timeline: string;
  consent: boolean;
  message: string;
}
