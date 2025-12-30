// Centralized type definitions for all entities

export interface SEOData {
  metaTitle?: string;
  metaDescription?: string;
  metaKeywords?: string;
  urlSlug?: string;
  ogImage?: string; // Open Graph image for social sharing
}

export interface Project {
  id: string;
  name: string;
  location: string;
  price: string; // Keep for backward compatibility
  originalPrice?: string; // New: Original price before discount
  offerPrice?: string; // New: Discounted offer price
  area: string;
  status: 'available' | 'sold' | 'reserved' | 'Active' | 'Inactive';
  image: string;
  description: string;
  amenities: string[];
  commission?: string;
  bookingAmount?: string; // New: Booking amount
  roi?: string; // New: Return on Investment
  annualIncome?: string; // New: Annual income
  trees?: number; // New: Number of trees
  treeType?: string; // New: Type of trees
  yieldPerTree?: string; // New: Yield per tree
  marketValue?: string; // New: Market value per KG
  managementPeriod?: string; // New: Management period
  profitShare?: string; // New: Profit sharing model
  seo?: SEOData; // SEO metadata
  createdAt: string;
  updatedAt: string;
}

export interface Enquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  interest: string;
  budget: string;
  message: string;
  status: 'pending' | 'contacted' | 'converted' | 'closed';
  createdAt: string;
  updatedAt: string;
}

export interface ChannelPartner {
  id: string;
  partnerCode?: string; // Auto-generated partner code (e.g., CP-001, CP-002)
  name: string;
  email: string;
  phone: string;
  company: string;
  experience: string;
  image?: string; // Profile/registration photo
  status: 'active' | 'inactive' | 'pending';

  // Personal Information
  fatherHusbandName?: string;
  dateOfBirth?: string;
  age?: string;
  gender?: 'Male' | 'Female' | '';
  communicationAddress?: string;
  permanentAddress?: string;

  // Sponsor Information
  sponsorName?: string;
  designation?: string;

  // Bank Particulars
  bankName?: string;
  accountNumber?: string;
  branch?: string;
  ifscCode?: string;

  // Nominee Particulars
  nomineeName?: string;
  nomineeRelation?: string;
  nomineeDOB?: string;
  nomineeBankName?: string;
  nomineeAccountNumber?: string;
  nomineeBranch?: string;
  nomineeIfscCode?: string;

  // Office Use Only
  identityProof?: string;
  officeDesignation?: string;
  remarksAny?: string;
  place?: string;
  agreementDate?: string;
  teamLeaderSignature?: string;
  authorisedSignature?: string;
  applicantSignature?: string;

  createdAt: string;
  updatedAt: string;
}

export interface User {
  id: string;
  email: string;
  password: string;
  name: string;
  role: 'admin' | 'partner' | 'customer';
  createdAt: string;
  updatedAt: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  status: 'new' | 'read' | 'responded';
  createdAt: string;
  updatedAt: string;
}

export interface Blog {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  author: string;
  category: string;
  readTime: string;
  seo?: SEOData; // SEO metadata
  createdAt: string;
  updatedAt: string;
}

export interface Gallery {
  id: string;
  title: string;
  description: string;
  coverImage: string;
  images: string[];
  location: string;
  date: string;
  seo?: SEOData; // SEO metadata
  createdAt: string;
  updatedAt: string;
}

export interface LandingPage {
  id: string;
  title: string;
  urlSlug: string;
  status: 'published' | 'draft';

  // Hero/Banner Section
  bannerImages: string[]; // Multiple images for slideshow
  bannerTitle: string;
  bannerSubtitle: string;
  bannerCTA?: string; // Call to action button text
  bannerCTALink?: string;

  // Content Sections
  sections: LandingPageSection[];

  // SEO
  seo?: SEOData;

  createdAt: string;
  updatedAt: string;
}

export interface LandingPageSection {
  id: string;
  type: 'text' | 'image' | 'features' | 'gallery' | 'pricing' | 'testimonials' | 'contact';
  title?: string;
  content?: string;
  images?: string[];
  features?: { icon?: string; title: string; description: string }[];
  order: number;
}

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  projectInterest: string; // Project they're interested in
  budget: string;
  source: 'website' | 'referral' | 'social' | 'direct' | 'channel-partner';
  assignedTo?: string; // Channel Partner ID
  assignedPartnerName?: string; // Channel Partner Name
  status: 'new' | 'assigned' | 'contacted' | 'site-visit' | 'negotiation' | 'converted' | 'lost';
  priority: 'low' | 'medium' | 'high';
  notes?: string;
  followUpDate?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Commission {
  id: string;
  channelPartnerId: string;
  channelPartnerName: string;
  customerId: string;
  customerName: string;
  projectId: string;
  projectName: string;
  saleAmount: string;
  commissionRate: string; // Percentage
  commissionAmount: string;
  status: 'pending' | 'approved' | 'paid' | 'cancelled';
  paymentDate?: string;
  paymentMode?: 'bank-transfer' | 'cheque' | 'cash' | 'upi';
  transactionId?: string;
  remarks?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  alternatePhone?: string;
  address: string;
  city: string;
  state: string;
  pincode: string;

  // Purchase Details
  projectId: string;
  projectName: string;
  plotNumber?: string;
  area: string;
  totalAmount: string;
  paidAmount: string;
  balanceAmount: string;
  bookingDate: string;

  // Channel Partner Info
  referredBy?: string; // Channel Partner ID
  referredByName?: string; // Channel Partner Name

  // Status
  status: 'booked' | 'partial-payment' | 'full-payment' | 'registered' | 'cancelled';

  // Documents
  createdAt: string;
  updatedAt: string;
}

export interface Material {
  id: string;
  title: string;
  description: string;
  materialType: 'daily-ad' | 'project-material'; // NEW: Type of material
  projectId: string; // NEW: Associated project ID
  projectName?: string; // NEW: Project name for display
  category: 'brochure' | 'layout' | 'document' | 'video' | 'image' | 'post' | 'ad' | 'other';

  // For Daily ADs/Posts
  postDate?: string; // Date when the ad should be posted
  adContent?: string; // Content/caption for the ad
  socialPlatforms?: string[]; // e.g., ['Facebook', 'Instagram', 'WhatsApp']

  // File Information
  fileUrl?: string; // URL or base64 data
  fileType?: string; // pdf, pptx, jpg, mp4, etc.
  fileSize?: string; // e.g., "2.5 MB"
  thumbnailUrl?: string; // Preview image

  // Visibility & Access
  status: 'active' | 'inactive' | 'archived';
  visibleToPartners: boolean; // Whether channel partners can see this
  downloadable: boolean; // Whether partners can download

  // Metadata
  tags?: string[]; // Tags for easier search
  uploadedBy?: string; // Admin name
  createdAt: string;
  updatedAt: string;
}

// Affiliate Link Click Tracking
export interface AffiliateLinkClick {
  id: string;
  channelPartnerId: string;
  channelPartnerCode: string;
  channelPartnerName: string;
  projectId: string;
  projectName: string;
  clickedAt: string;
  ipAddress?: string;
  userAgent?: string;
  source?: string; // e.g., 'facebook', 'whatsapp', 'direct'
  converted?: boolean; // Whether it led to a sale/enquiry
  leadId?: string; // If converted to a lead
  createdAt: string;
  updatedAt: string;
}

// Share Statistics
export interface ShareStatistics {
  channelPartnerId: string;
  projectId: string;
  totalClicks: number;
  totalShares: number;
  totalConversions: number;
  lastSharedAt: string;
}