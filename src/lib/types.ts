export type PageRoute = 'home' | 'about' | 'services' | 'gallery' | 'career' | 'contact';

export type GalleryCategory = 'Residential' | 'Commercial' | 'Interiors' | 'Site Progress';

export type EnquiryServiceType =
  | 'Construction'
  | 'Interiors'
  | 'Buy Property'
  | 'Sell Property'
  | 'Residential Construction'
  | 'Commercial Construction'
  | 'Real Estate Advisory';

export interface GalleryPhotoRecord {
  id: string;
  title: string;
  category: GalleryCategory;
  location: string;
  date: string;
  imageUrl: string;
  description?: string;
  sortOrder: number;
  createdBy: string;
  createdAt?: unknown;
  updatedAt?: unknown;
  source?: 'firestore' | 'starter' | 'local';
}

export interface EnquiryRecord {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  serviceType: EnquiryServiceType;
  budgetLocation?: string;
  message: string;
  status: 'New' | 'Contacted' | 'Closed';
  createdAt?: unknown;
}

export interface JobApplicationRecord {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  role: string;
  experience: string;
  resumeLink?: string;
  notes?: string;
  status: 'Submitted' | 'Shortlisted' | 'Reviewed';
  createdAt?: unknown;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  summary: string;
  enquiryValue: EnquiryServiceType;
  imageUrl: string;
  deliverables: string[];
  timelineNote: string;
  bestFor: string;
}

export interface CareerRole {
  id: string;
  title: string;
  department: 'Engineering' | 'Design' | 'Sales' | 'Operations';
  location: string;
  experience: string;
  type: string;
  summary: string;
  responsibilities: string[];
}

// Validation constraints kept strictly in sync with firebase-blueprint.json & firestore.rules
export const FIELD_LIMITS = {
  titleMin: 2,
  titleMax: 120,
  locationMin: 2,
  locationMax: 120,
  dateMin: 4,
  dateMax: 40,
  imageUrlMax: 2000,
  descriptionMax: 500,
  fullNameMin: 2,
  fullNameMax: 100,
  phoneMin: 7,
  phoneMax: 20,
  emailMax: 160,
  budgetLocationMax: 240,
  messageMin: 5,
  messageMax: 2000,
  roleMax: 120,
  experienceMax: 60,
  resumeLinkMax: 500,
  notesMax: 1500,
} as const;

export const PHONE_REGEX = /^[0-9+\-()\s]{7,20}$/;
export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const IMAGE_URL_REGEX = /^(https:\/\/|\/src\/assets\/|\/api\/uploads\/).+/;
export const HTTPS_URL_REGEX = /^https:\/\/.+/;
