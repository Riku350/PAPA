import type { Timestamp } from 'firebase/firestore';

export type DistributionStatus = 'active' | 'upcoming' | 'closed' | 'server_issue';

export interface SiteSettings {
  shopName: string;
  ownerName: string;
  phone: string;
  whatsappNumber: string;
  whatsappGroupUrl: string;
  address: string;
  addressHindi: string;
  latitude: number;
  longitude: number;
  distributionStatus: DistributionStatus;
  distributionDates: string;
  distributionTiming: string;
  heroAnnouncement: string;
  updatedAt?: Timestamp | null;
  updatedBy?: string;
}

export type NoticeCategory =
  | 'distribution_started'
  | 'stock_arrived'
  | 'timing'
  | 'shop_closed'
  | 'server_issue'
  | 'govt_announcement';

export interface Notice {
  id: string;
  titleHi: string;
  titleEn: string;
  bodyHi: string;
  bodyEn: string;
  category: NoticeCategory;
  isPinned: boolean;
  isPublished: boolean;
  createdAt?: Timestamp | null;
  updatedAt?: Timestamp | null;
  authorUid: string;
  createdAtLabel?: string;
}

export type GalleryCategory = 'shop' | 'distribution' | 'grains' | 'public_service' | 'events';

export interface GalleryPhoto {
  id: string;
  titleHi: string;
  titleEn: string;
  category: GalleryCategory;
  imageUrl: string;
  storagePath: string;
  captionHi: string;
  isPublished: boolean;
  createdAt?: Timestamp | null;
  updatedAt?: Timestamp | null;
  authorUid: string;
}

export interface ServiceGuide {
  id: string;
  slug: string;
  titleHi: string;
  titleEn: string;
  summaryHi: string;
  summaryEn: string;
  documentsHi: string[];
  stepsHi: string[];
  portalNoteHi: string;
  order: number;
  isActive: boolean;
  updatedAt?: Timestamp | null;
  authorUid: string;
}

export type ActiveSection = 'home' | 'services' | 'notices' | 'gallery' | 'contact' | 'admin';
