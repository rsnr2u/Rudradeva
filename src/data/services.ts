// Centralized CRUD operations for all entities
import {
  Project,
  Enquiry,
  ChannelPartner,
  ContactMessage,
  User,
  Blog,
  Gallery,
  LandingPage,
  Lead,
  Commission,
  Customer,
  Material,
  AffiliateLinkClick,
  ShareStatistics,
} from './types';
import { MOCK_PROJECTS, MOCK_LANDING_PAGES } from './mockData';
import { api } from './api';

// LocalStorage helper
const storage = {
  get: <T>(key: string, defaultValue: T): T => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
      console.error(`Error reading ${key} from localStorage:`, error);
      return defaultValue;
    }
  },
  set: <T>(key: string, value: T): void => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(`Error writing ${key} to localStorage:`, error);
    }
  },
  remove: (key: string): void => {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.error(`Error removing ${key} from localStorage:`, error);
    }
  },
};

// Mock Channel Partner Data with all fields populated
const MOCK_CHANNEL_PARTNERS: ChannelPartner[] = [
  {
    id: 'cp_demo_1',
    partnerCode: 'RD15051985', // Auto-generated partner code based on DOB (15-05-1985)
    name: 'Rajesh Kumar',
    email: 'rajesh@rudradevaagro.com',
    phone: '+91 98765 43210',
    company: 'Green Valley Properties',
    experience: '8 years',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
    status: 'active',

    // Personal Information
    fatherHusbandName: 'Ramesh Kumar',
    dateOfBirth: '1985-05-15',
    age: '39',
    gender: 'Male',
    communicationAddress: 'Plot No. 123, Green Valley Colony, Vijayawada, Andhra Pradesh - 520001',
    permanentAddress: 'H.No. 45-67, Main Road, Guntur, Andhra Pradesh - 522001',

    // Sponsor Information
    sponsorName: 'Suresh Reddy',
    designation: 'Senior Channel Partner',

    // Bank Particulars
    bankName: 'State Bank of India',
    accountNumber: '1234567890123',
    branch: 'Vijayawada Main Branch',
    ifscCode: 'SBIN0001234',

    // Nominee Particulars
    nomineeName: 'Lakshmi Kumar',
    nomineeRelation: 'Wife',
    nomineeDOB: '1988-08-20',
    nomineeBankName: 'State Bank of India',
    nomineeAccountNumber: '1234567890124',
    nomineeBranch: 'Vijayawada Main Branch',
    nomineeIfscCode: 'SBIN0001234',

    // Office Use Only
    identityProof: 'Aadhar Card',
    officeDesignation: 'Senior Partner',
    remarksAny: 'Excellent performance, consistent referrals',
    place: 'Vijayawada',
    agreementDate: '2024-01-15',
    teamLeaderSignature: 'Approved',
    authorisedSignature: 'Verified',
    applicantSignature: 'Signed',

    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-12-20T10:00:00Z',
  },
];

// Generic CRUD service
class DataService<T extends { id: string; createdAt: string; updatedAt: string }> {
  constructor(
    protected key: string,
    protected defaultData: T[] = [],
    protected endpoint?: string
  ) {
    this.initializeData();
  }

  private initializeData() {
    const existing = storage.get<T[]>(this.key, []);
    if (existing.length === 0 && this.defaultData.length > 0) {
      storage.set(this.key, this.defaultData);
    }
  }

  getAll(): T[] {
    return storage.get<T[]>(this.key, this.defaultData);
  }

  /**
   * Fetch all from API and sync to local storage
   */
  async syncAll(): Promise<T[]> {
    if (!this.endpoint) return this.getAll();
    try {
      const data = await api.get<T[]>(this.endpoint);
      storage.set(this.key, data);
      return data;
    } catch (error) {
      console.warn(`Sync failed for ${this.key}, using local data`, error);
      return this.getAll();
    }
  }

  getById(id: string): T | undefined {
    const items = this.getAll();
    return items.find(item => item.id === id);
  }

  async fetchById(id: string): Promise<T | undefined> {
    if (!this.endpoint) return this.getById(id);
    try {
      return await api.get<T>(`${this.endpoint}/${id}`);
    } catch (error) {
      return this.getById(id);
    }
  }

  create(item: Omit<T, 'id' | 'createdAt' | 'updatedAt'>): T {
    const items = this.getAll();
    const newItem = {
      ...item,
      id: `${this.key}_${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    } as T;

    items.push(newItem);
    storage.set(this.key, items);

    // Async push to API if endpoint exists
    if (this.endpoint) {
      api.post(this.endpoint, newItem).catch(err => console.error(`API create failed for ${this.key}`, err));
    }

    return newItem;
  }

  update(id: string, updates: Partial<Omit<T, 'id' | 'createdAt'>>): T | null {
    const items = this.getAll();
    const index = items.findIndex(item => item.id === id);

    if (index === -1) return null;

    const updatedItem = {
      ...items[index],
      ...updates,
      updatedAt: new Date().toISOString(),
    };

    items[index] = updatedItem;
    storage.set(this.key, items);

    // Async push to API if endpoint exists
    if (this.endpoint) {
      api.put(`${this.endpoint}/${id}`, updatedItem).catch(err => console.error(`API update failed for ${this.key}`, err));
    }

    return items[index];
  }

  delete(id: string): boolean {
    const items = this.getAll();
    const filtered = items.filter(item => item.id !== id);

    if (filtered.length === items.length) return false;

    storage.set(this.key, filtered);

    // Async push to API
    if (this.endpoint) {
      api.delete(`${this.endpoint}/${id}`).catch(err => console.error(`API delete failed for ${this.key}`, err));
    }

    return true;
  }

  search(predicate: (item: T) => boolean): T[] {
    return this.getAll().filter(predicate);
  }
}

// Custom service for Channel Partners with auto-code generation
class ChannelPartnerService extends DataService<ChannelPartner> {
  constructor(key: string, defaultData: ChannelPartner[] = [], endpoint?: string) {
    super(key, defaultData, endpoint);
    // Run migration to add codes to existing active partners
    this.migrateExistingPartners();
  }

  // Migration function to add partner codes to existing active partners
  private migrateExistingPartners(): void {
    const partners = this.getAll();
    let updated = false;

    partners.forEach((partner, index) => {
      // If partner is active, check if code needs to be regenerated
      if (partner.status === 'active' && partner.dateOfBirth) {
        const expectedCode = this.generatePartnerCodeFromDOB(partner.dateOfBirth);

        // Update if: 1) No code exists, OR 2) Code doesn't match DOB format (old CP-001 style)
        if (!partner.partnerCode || !partner.partnerCode.includes(partner.dateOfBirth.replace(/-/g, '').substring(4, 8))) {
          if (expectedCode) {
            partners[index].partnerCode = expectedCode;
            partners[index].updatedAt = new Date().toISOString();
            updated = true;
            console.log(`Migrated partner ${partner.name}: ${partner.partnerCode} → ${expectedCode}`);
          }
        }
      }
    });

    // Save updated data back to storage if any changes were made
    if (updated) {
      storage.set(this.key, partners);
      console.log('Partner codes migration completed');
    }
  }

  // Generate partner code based on DOB (e.g., RD10051985 for DOB 1985-05-10)
  private generatePartnerCodeFromDOB(dateOfBirth?: string): string | null {
    if (!dateOfBirth) return null;

    try {
      // Get prefix from general settings
      const generalSettings = JSON.parse(localStorage.getItem('generalSettings') || '{}');
      const prefix = generalSettings.channelPartnerCodePrefix || 'RD';

      // Convert from YYYY-MM-DD to DDMMYYYY
      const [year, month, day] = dateOfBirth.split('-');
      const dobCode = `${day}${month}${year}`;

      return `${prefix}${dobCode}`;
    } catch (error) {
      console.error('Error generating partner code from DOB:', error);
      return null;
    }
  }

  // Generate the next partner code based on settings (DEPRECATED - keeping for backward compatibility)
  private generatePartnerCode(): string {
    // Get prefix from general settings
    const generalSettings = JSON.parse(localStorage.getItem('generalSettings') || '{}');
    const prefix = generalSettings.channelPartnerCodePrefix || 'CP-';

    // Get all partners
    const partners = this.getAll();

    // Find the highest number used
    let maxNumber = 0;
    partners.forEach(partner => {
      if (partner.partnerCode && partner.partnerCode.startsWith(prefix)) {
        const numberPart = partner.partnerCode.substring(prefix.length);
        const num = parseInt(numberPart, 10);
        if (!isNaN(num) && num > maxNumber) {
          maxNumber = num;
        }
      }
    });

    // Generate next code with zero padding (e.g., 001, 002)
    const nextNumber = maxNumber + 1;
    const paddedNumber = String(nextNumber).padStart(3, '0');
    return `${prefix}${paddedNumber}`;
  }

  // Override update method to auto-generate code when status changes to active
  update(id: string, updates: Partial<Omit<ChannelPartner, 'id' | 'createdAt'>>): ChannelPartner | null {
    const partner = this.getById(id);

    // If status is being changed to 'active' and no partner code exists, generate one
    if (updates.status === 'active' && partner && !partner.partnerCode) {
      // Use the updated DOB if provided, otherwise use existing DOB
      const dateOfBirth = updates.dateOfBirth || partner.dateOfBirth;
      const code = this.generatePartnerCodeFromDOB(dateOfBirth);
      if (code) {
        updates.partnerCode = code;
      }
    }

    return super.update(id, updates);
  }

  // Override create method to generate code if status is active
  create(item: Omit<ChannelPartner, 'id' | 'createdAt' | 'updatedAt'>): ChannelPartner {
    const newItem = { ...item };

    // If status is active and no code exists, generate one from DOB
    if (newItem.status === 'active' && !newItem.partnerCode && newItem.dateOfBirth) {
      const code = this.generatePartnerCodeFromDOB(newItem.dateOfBirth);
      if (code) {
        newItem.partnerCode = code;
      }
    }

    return super.create(newItem);
  }
}

// Initialize services with default data and endpoints
export const projectService = new DataService<Project>('projects', MOCK_PROJECTS, 'projects');
export const enquiryService = new DataService<Enquiry>('enquiries', [], 'enquiries');
export const channelPartnerService = new ChannelPartnerService('channelPartners', MOCK_CHANNEL_PARTNERS, 'partners');
export const contactService = new DataService<ContactMessage>('contacts', [], 'contacts');
export const userService = new DataService<User>('users', [], 'users');
export const blogService = new DataService<Blog>('blogs', [], 'blogs');
export const galleryService = new DataService<Gallery>('gallery', [], 'gallery');
export const landingPageService = new DataService<LandingPage>('landingPages', MOCK_LANDING_PAGES, 'landing-pages');
export const leadService = new DataService<Lead>('leads', [], 'leads');
export const commissionService = new DataService<Commission>('commissions', [], 'commissions');
export const customerService = new DataService<Customer>('customers');
export const materialService = new DataService<Material>('materials');

// Extended Material Service with helper methods
export const materialServiceExtended = {
  ...materialService,

  // Get materials by project
  getByProject: (projectId: string): Material[] => {
    return materialService.getAll().filter(m => m.projectId === projectId);
  },

  // Get daily ads by project
  getDailyAdsByProject: (projectId: string): Material[] => {
    return materialService.getAll().filter(
      m => m.projectId === projectId && m.materialType === 'daily-ad' && m.status === 'active'
    );
  },

  // Get project materials (brochures, layouts, documents)
  getProjectMaterialsByProject: (projectId: string): Material[] => {
    return materialService.getAll().filter(
      m => m.projectId === projectId && m.materialType === 'project-material' && m.status === 'active'
    );
  },

  // Get all daily ads visible to partners
  getAllDailyAdsForPartners: (): Material[] => {
    return materialService.getAll()
      .filter(m => m.materialType === 'daily-ad' && m.visibleToPartners && m.status === 'active')
      .sort((a, b) => new Date(b.postDate || b.createdAt).getTime() - new Date(a.postDate || a.createdAt).getTime());
  },

  // Get all project materials visible to partners
  getAllProjectMaterialsForPartners: (): Material[] => {
    return materialService.getAll()
      .filter(m => m.materialType === 'project-material' && m.visibleToPartners && m.status === 'active');
  },

  // Get materials by type
  getByType: (materialType: 'daily-ad' | 'project-material'): Material[] => {
    return materialService.getAll().filter(m => m.materialType === materialType);
  },
};

// Export convenience methods
export const dataServices = {
  projects: projectService,
  enquiries: enquiryService,
  channelPartners: channelPartnerService,
  contacts: contactService,
  users: userService,
  blogs: blogService,
  gallery: galleryService,
  landingPages: landingPageService,
  leads: leadService,
  commissions: commissionService,
  customers: customerService,
  materials: materialService,
};

// Affiliate Link Tracking Service
export const affiliateLinkService = new DataService<AffiliateLinkClick>('affiliateClicks');

// Affiliate Link Helper Functions
export const affiliateHelpers = {
  // Generate affiliate link for a project
  generateAffiliateLink: (projectId: string, partnerCode: string, baseUrl?: string): string => {
    const base = baseUrl || window.location.origin;
    return `${base}/projects?ref=${partnerCode}&project=${projectId}`;
  },

  // Generate short affiliate link (simplified version)
  generateShortLink: (projectId: string, partnerCode: string): string => {
    return `${window.location.origin}/p/${projectId}?ref=${partnerCode}`;
  },

  // Track a click
  trackClick: (
    channelPartnerId: string,
    channelPartnerCode: string,
    channelPartnerName: string,
    projectId: string,
    projectName: string,
    source?: string
  ): AffiliateLinkClick => {
    return affiliateLinkService.create({
      channelPartnerId,
      channelPartnerCode,
      channelPartnerName,
      projectId,
      projectName,
      clickedAt: new Date().toISOString(),
      source,
      converted: false,
    });
  },

  // Get clicks by partner
  getClicksByPartner: (partnerId: string): AffiliateLinkClick[] => {
    return affiliateLinkService.getAll().filter(click => click.channelPartnerId === partnerId);
  },

  // Get clicks by project
  getClicksByProject: (projectId: string): AffiliateLinkClick[] => {
    return affiliateLinkService.getAll().filter(click => click.projectId === projectId);
  },

  // Get statistics for a partner
  getPartnerStatistics: (partnerId: string): {
    totalClicks: number;
    totalConversions: number;
    conversionRate: number;
    clicksByProject: Record<string, number>;
  } => {
    const clicks = affiliateLinkService.getAll().filter(c => c.channelPartnerId === partnerId);
    const conversions = clicks.filter(c => c.converted).length;

    const clicksByProject: Record<string, number> = {};
    clicks.forEach(click => {
      clicksByProject[click.projectId] = (clicksByProject[click.projectId] || 0) + 1;
    });

    return {
      totalClicks: clicks.length,
      totalConversions: conversions,
      conversionRate: clicks.length > 0 ? (conversions / clicks.length) * 100 : 0,
      clicksByProject,
    };
  },

  // Generate WhatsApp share link
  generateWhatsAppLink: (message: string, affiliateLink: string): string => {
    const fullMessage = `${message}\n\n${affiliateLink}`;
    return `https://wa.me/?text=${encodeURIComponent(fullMessage)}`;
  },

  // Generate Facebook share link
  generateFacebookLink: (affiliateLink: string): string => {
    return `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(affiliateLink)}`;
  },

  // Generate Twitter share link
  generateTwitterLink: (message: string, affiliateLink: string): string => {
    return `https://twitter.com/intent/tweet?text=${encodeURIComponent(message)}&url=${encodeURIComponent(affiliateLink)}`;
  },

  // Generate LinkedIn share link
  generateLinkedInLink: (affiliateLink: string): string => {
    return `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(affiliateLink)}`;
  },
};