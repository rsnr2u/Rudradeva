// Centralized Mock Data for Admin and Agent Panels
import { LandingPage } from './types';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'admin' | 'agent';
  password: string;
  status: 'active' | 'inactive';
  joinDate: string;
  avatar?: string;
}

export interface Agent extends User {
  role: 'agent';
  agentCode: string;
  totalReferrals: number;
  totalCommission: number;
  pendingCommission: number;
  paidCommission: number;
  territory?: string;
  totalSales?: number;
  commission?: string;
}

export interface Referral {
  id: string;
  agentId: string;
  agentName: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  projectId: string;
  projectName: string;
  plotSize: string;
  investment: number;
  commission: number;
  commissionStatus: 'pending' | 'approved' | 'paid';
  date: string;
  status: 'new' | 'contacted' | 'site_visit' | 'negotiation' | 'booked' | 'rejected';
}

export interface Lead {
  id: string;
  agentId?: string;
  name: string;
  email: string;
  phone: string;
  projectInterest: string;
  budget: string;
  source: string;
  status: 'new' | 'contacted' | 'qualified' | 'converted' | 'lost';
  notes: string;
  createdDate: string;
  lastContactDate?: string;
}

export interface Commission {
  id: string;
  agentId: string;
  agentName: string;
  referralId: string;
  amount: number;
  status: 'pending' | 'approved' | 'paid';
  approvedDate?: string;
  paidDate?: string;
  paymentMode?: string;
  transactionId?: string;
}

// Testimonials Interface
export interface Testimonial {
  id: string;
  name: string;
  role: string;
  location: string;
  image: string;
  rating: number;
  content: string;
}

// Gallery Interface
export interface Gallery {
  id: string;
  title: string;
  description: string;
  location: string;
  date: string;
  coverImage: string;
  images: string[];
}

// Blog Interface
export interface Blog {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  author: string;
  category: string;
  readTime: string;
  createdAt: string;
  updatedAt: string;
}

// Banner Slide Interface
export interface BannerSlide {
  id: string;
  title: string;
  subtitle: string;
  image: string;
}

// Project Interface
export interface Project {
  id: string;
  name: string;
  title?: string; // Added for compatibility
  location: string;
  price: string;
  priceRange?: string; // Added for compatibility
  originalPrice?: string;
  offerPrice?: string;
  area: string;
  status: 'available' | 'sold' | 'reserved' | 'Active' | 'Inactive'; // Extended status
  image: string;
  description: string;
  amenities: string[];
  commission?: string;
  bookingAmount?: string;
  roi?: string;
  annualIncome?: string;
  trees?: number;
  treeType?: string;
  yieldPerTree?: string;
  marketValue?: string;
  managementPeriod?: string;
  profitShare?: string;
  createdAt: string;
  updatedAt: string;
}

// Testimonials Data
export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Ramesh Kumar',
    role: 'Investor',
    location: 'Guntur',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop',
    rating: 5,
    content: 'Investing in Narayana Vanam - 1 was the best decision. The team is professional, transparent, and the avocado farming concept is brilliant. Already seeing great returns!',
  },
  {
    id: '2',
    name: 'Lakshmi Devi',
    role: 'Channel Partner',
    location: 'Vijayawada',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop',
    rating: 5,
    content: 'As a channel partner, I appreciate the excellent commission structure and support from Rudra Deva. My clients are extremely satisfied with their farmland investments.',
  },
  {
    id: '3',
    name: 'Venkata Rao',
    role: 'Investor',
    location: 'Hyderabad',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop',
    rating: 5,
    content: 'The location near Guntur is perfect, and the avocado cultivation is well-managed. This is a sustainable investment for my family\'s future. Highly recommended!',
  },
  {
    id: '4',
    name: 'Anitha Reddy',
    role: 'Investor',
    location: 'Bangalore',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop',
    rating: 5,
    content: 'I was looking for agricultural land investment and found Rudra Deva. The documentation process was smooth, and I\'m confident about long-term appreciation.',
  },
  {
    id: '5',
    name: 'Suresh Babu',
    role: 'Channel Partner',
    location: 'Chennai',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop',
    rating: 5,
    content: 'Working with Rudra Deva has been fantastic. The team provides all necessary support, and my referrals are always happy with their farmland purchases.',
  },
  {
    id: '6',
    name: 'Priya Sharma',
    role: 'Investor',
    location: 'Pune',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop',
    rating: 5,
    content: 'The avocado farmland project is unique and profitable. The team is responsive to all queries, and I feel secure about my investment. Great experience overall!',
  },
];

// Demo Users
export const mockUsers: User[] = [
  {
    id: 'admin-1',
    name: 'Admin User',
    email: 'admin@rudradevaagro.com',
    phone: '+91 88862 54369',
    role: 'admin',
    password: 'admin123',
    status: 'active',
    joinDate: '2024-01-01',
  },
];

// Demo Agents
export const mockAgents: Agent[] = [
  {
    id: 'agent-1',
    name: 'Rajesh Kumar',
    email: 'agent1@rudradevaagro.com',
    phone: '+91 98765 43210',
    role: 'agent',
    password: 'agent123',
    status: 'active',
    joinDate: '2024-02-15',
    agentCode: 'AG001',
    totalReferrals: 8,
    totalCommission: 180000,
    pendingCommission: 45000,
    paidCommission: 135000,
    territory: 'Guntur',
    totalSales: 4000000,
    commission: '5%',
  },
  {
    id: 'agent-2',
    name: 'Priya Sharma',
    email: 'agent2@rudradevaagro.com',
    phone: '+91 98765 43211',
    role: 'agent',
    password: 'agent123',
    status: 'active',
    joinDate: '2024-03-10',
    agentCode: 'AG002',
    totalReferrals: 5,
    totalCommission: 112500,
    pendingCommission: 22500,
    paidCommission: 90000,
    territory: 'Vijayawada',
    totalSales: 2500000,
    commission: '5%',
  },
  {
    id: 'agent-3',
    name: 'Suresh Reddy',
    email: 'agent3@rudradevaagro.com',
    phone: '+91 98765 43212',
    role: 'agent',
    password: 'agent123',
    status: 'active',
    joinDate: '2024-04-05',
    agentCode: 'AG003',
    totalReferrals: 3,
    totalCommission: 67500,
    pendingCommission: 22500,
    paidCommission: 45000,
    territory: 'Hyderabad',
    totalSales: 1500000,
    commission: '5%',
  },
];

// Demo Referrals
export const mockReferrals: Referral[] = [
  {
    id: 'ref-1',
    agentId: 'agent-1',
    agentName: 'Rajesh Kumar',
    customerName: 'Venkat Rao',
    customerEmail: 'venkat@example.com',
    customerPhone: '+91 99999 11111',
    projectId: 'proj-1',
    projectName: 'Narayana Vanam - 1',
    plotSize: '12.5 Cents',
    investment: 500000,
    commission: 25000,
    commissionStatus: 'paid',
    date: '2024-11-15',
    status: 'booked',
  },
  {
    id: 'ref-2',
    agentId: 'agent-1',
    agentName: 'Rajesh Kumar',
    customerName: 'Lakshmi Devi',
    customerEmail: 'lakshmi@example.com',
    customerPhone: '+91 99999 22222',
    projectId: 'proj-1',
    projectName: 'Narayana Vanam - 1',
    plotSize: '12.5 Cents',
    investment: 500000,
    commission: 25000,
    commissionStatus: 'approved',
    date: '2024-12-01',
    status: 'booked',
  },
  {
    id: 'ref-3',
    agentId: 'agent-1',
    agentName: 'Rajesh Kumar',
    customerName: 'Ramesh Babu',
    customerEmail: 'ramesh@example.com',
    customerPhone: '+91 99999 33333',
    projectId: 'proj-1',
    projectName: 'Narayana Vanam - 1',
    plotSize: '12.5 Cents',
    investment: 500000,
    commission: 25000,
    commissionStatus: 'pending',
    date: '2024-12-20',
    status: 'site_visit',
  },
  {
    id: 'ref-4',
    agentId: 'agent-2',
    agentName: 'Priya Sharma',
    customerName: 'Anitha Reddy',
    customerEmail: 'anitha@example.com',
    customerPhone: '+91 99999 44444',
    projectId: 'proj-1',
    projectName: 'Narayana Vanam - 1',
    plotSize: '12.5 Cents',
    investment: 500000,
    commission: 25000,
    commissionStatus: 'paid',
    date: '2024-11-20',
    status: 'booked',
  },
];

// Demo Leads
export const mockLeads: Lead[] = [
  {
    id: 'lead-1',
    agentId: 'agent-1',
    name: 'Krishna Murthy',
    email: 'krishna@example.com',
    phone: '+91 99999 55555',
    projectInterest: 'Narayana Vanam - 1',
    budget: '5-7 Lakhs',
    source: 'referral',
    status: 'new',
    notes: 'Interested in avocado farming',
    createdDate: '2024-12-25',
  },
  {
    id: 'lead-2',
    agentId: 'agent-1',
    name: 'Vijay Kumar',
    email: 'vijay@example.com',
    phone: '+91 99999 66666',
    projectInterest: 'Narayana Vanam - 1',
    budget: '5-7 Lakhs',
    source: 'website',
    status: 'contacted',
    notes: 'Scheduled site visit for next week',
    createdDate: '2024-12-23',
    lastContactDate: '2024-12-24',
  },
];

// Demo Commissions
export const mockCommissions: Commission[] = [
  {
    id: 'comm-1',
    agentId: 'agent-1',
    agentName: 'Rajesh Kumar',
    referralId: 'ref-1',
    amount: 25000,
    status: 'paid',
    approvedDate: '2024-11-20',
    paidDate: '2024-11-25',
    paymentMode: 'Bank Transfer',
    transactionId: 'TXN123456789',
  },
  {
    id: 'comm-2',
    agentId: 'agent-1',
    agentName: 'Rajesh Kumar',
    referralId: 'ref-2',
    amount: 25000,
    status: 'approved',
    approvedDate: '2024-12-05',
  },
  {
    id: 'comm-3',
    agentId: 'agent-1',
    agentName: 'Rajesh Kumar',
    referralId: 'ref-3',
    amount: 25000,
    status: 'pending',
  },
];

// Channel Partners Data
export interface ChannelPartner {
  id: string;
  name: string;
  email: string;
  phone: string;
  location: string;
  commission: string;
  totalDeals: number;
  status: 'Active' | 'Pending' | 'Inactive';
  joinDate: string;
}

export const mockChannelPartners: ChannelPartner[] = [
  {
    id: 'cp-1',
    name: 'Green Valley Associates',
    email: 'contact@greenvalley.com',
    phone: '+91 98765 11111',
    location: 'Vijayawada',
    commission: '5%',
    totalDeals: 24,
    status: 'Active',
    joinDate: '2024-01-15',
  },
  {
    id: 'cp-2',
    name: 'Agro Land Consultants',
    email: 'info@agroland.com',
    phone: '+91 98765 22222',
    location: 'Guntur',
    commission: '4.5%',
    totalDeals: 18,
    status: 'Active',
    joinDate: '2024-02-20',
  },
  {
    id: 'cp-3',
    name: 'Farmland Solutions',
    email: 'sales@farmlandsol.com',
    phone: '+91 98765 33333',
    location: 'Hyderabad',
    commission: '5%',
    totalDeals: 32,
    status: 'Active',
    joinDate: '2023-11-10',
  },
  {
    id: 'cp-4',
    name: 'Rural Investments Group',
    email: 'contact@ruralinvest.com',
    phone: '+91 98765 44444',
    location: 'Bangalore',
    commission: '4%',
    totalDeals: 15,
    status: 'Active',
    joinDate: '2024-03-05',
  },
  {
    id: 'cp-5',
    name: 'Prime Agro Partners',
    email: 'info@primeagro.com',
    phone: '+91 98765 55555',
    location: 'Chennai',
    commission: '4.5%',
    totalDeals: 12,
    status: 'Active',
    joinDate: '2024-04-12',
  },
  {
    id: 'cp-6',
    name: 'Coastal Properties',
    email: 'contact@coastalprop.com',
    phone: '+91 98765 66666',
    location: 'Visakhapatnam',
    commission: '5%',
    totalDeals: 0,
    status: 'Pending',
    joinDate: '2024-12-20',
  },
];

// Enquiries Data
export interface Enquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  interestedIn: string;
  message: string;
  status: 'New' | 'In Progress' | 'Converted' | 'Closed';
  date: string;
}

export const mockEnquiries: Enquiry[] = [
  {
    id: 'enq-1',
    name: 'Ramesh Kumar',
    email: 'ramesh.k@example.com',
    phone: '+91 99999 11111',
    interestedIn: 'Narayana Vanam - 1',
    message: 'I am interested in purchasing agricultural land for avocado farming. Please provide more details.',
    status: 'New',
    date: '2024-12-26',
  },
  {
    id: 'enq-2',
    name: 'Lakshmi Devi',
    email: 'lakshmi.d@example.com',
    phone: '+91 99999 22222',
    interestedIn: 'Narayana Vanam - 1',
    message: 'Looking for farmland investment near Guntur. What is the ROI?',
    status: 'In Progress',
    date: '2024-12-25',
  },
  {
    id: 'enq-3',
    name: 'Venkata Rao',
    email: 'venkat.rao@example.com',
    phone: '+91 99999 33333',
    interestedIn: 'General Inquiry',
    message: 'Want to know about available plots and pricing details.',
    status: 'Converted',
    date: '2024-12-23',
  },
  {
    id: 'enq-4',
    name: 'Priya Sharma',
    email: 'priya.s@example.com',
    phone: '+91 99999 44444',
    interestedIn: 'Narayana Vanam - 1',
    message: 'Interested in site visit. Please schedule a visit for next week.',
    status: 'In Progress',
    date: '2024-12-24',
  },
  {
    id: 'enq-5',
    name: 'Suresh Babu',
    email: 'suresh.b@example.com',
    phone: '+91 99999 55555',
    interestedIn: 'Channel Partnership',
    message: 'I want to become a channel partner. Please share the commission structure.',
    status: 'New',
    date: '2024-12-26',
  },
  {
    id: 'enq-6',
    name: 'Anitha Reddy',
    email: 'anitha.r@example.com',
    phone: '+91 99999 66666',
    interestedIn: 'Narayana Vanam - 1',
    message: 'Can you provide details about payment plans and documentation process?',
    status: 'In Progress',
    date: '2024-12-25',
  },
  {
    id: 'enq-7',
    name: 'Krishna Murthy',
    email: 'krishna.m@example.com',
    phone: '+91 99999 77777',
    interestedIn: 'General Inquiry',
    message: 'Looking for agricultural land investment opportunities.',
    status: 'Closed',
    date: '2024-12-20',
  },
  {
    id: 'enq-8',
    name: 'Vijay Kumar',
    email: 'vijay.k@example.com',
    phone: '+91 99999 88888',
    interestedIn: 'Narayana Vanam - 1',
    message: 'Interested in 12.5 cents plot. What are the amenities provided?',
    status: 'New',
    date: '2024-12-26',
  },
];

// Gallery Data
export const MOCK_GALLERIES: Gallery[] = [
  {
    id: 'gallery-1',
    title: 'Narayana Vanam - 1 Project Development',
    description: 'Witness the transformation of raw land into a thriving avocado plantation with modern agricultural infrastructure.',
    location: 'Near Guntur, Andhra Pradesh',
    date: 'December 2024',
    coverImage: 'https://images.unsplash.com/photo-1637922808382-0e5930886159?w=800&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1637922808382-0e5930886159?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1626353104394-bdd191808b41?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1680452284386-d10214aeeed0?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1764046696710-3b7da931202e?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1615485500920-2e4b20d0e87d?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1560493676-04071c5f467b?w=800&h=600&fit=crop',
    ],
  },
  {
    id: 'gallery-2',
    title: 'Site Visit Event - November 2024',
    description: 'Memorable moments from our investor site visit event showcasing the farmland features and amenities.',
    location: 'Narayana Vanam - 1, Guntur',
    date: 'November 2024',
    coverImage: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1593113598332-cd288d649433?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1628352081506-83c43123ed6d?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1627916607164-7b20241db935?w=800&h=600&fit=crop',
    ],
  },
  {
    id: 'gallery-3',
    title: 'Avocado Plantation Growth',
    description: 'Track the healthy growth of our premium avocado trees from sapling to mature fruit-bearing plants.',
    location: 'Narayana Vanam - 1 Farmland',
    date: 'October 2024',
    coverImage: 'https://images.unsplash.com/photo-1626353104394-bdd191808b41?w=800&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1626353104394-bdd191808b41?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1680452284386-d10214aeeed0?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1615485500920-2e4b20d0e87d?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1560493676-04071c5f467b?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?w=800&h=600&fit=crop',
    ],
  },
  {
    id: 'gallery-4',
    title: 'Infrastructure Development',
    description: 'Modern irrigation systems, roads, and essential infrastructure being established across the farmland.',
    location: 'Project Site, Guntur',
    date: 'September 2024',
    coverImage: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1593113598332-cd288d649433?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=800&h=600&fit=crop',
    ],
  },
  {
    id: 'gallery-5',
    title: 'Investor Meet & Greet',
    description: 'Photos from our quarterly investor meeting where we shared project updates and future plans.',
    location: 'Corporate Office, Guntur',
    date: 'August 2024',
    coverImage: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?w=800&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1593113598332-cd288d649433?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&h=600&fit=crop',
    ],
  },
  {
    id: 'gallery-6',
    title: 'Harvest Season Celebrations',
    description: 'Celebrating our first successful avocado harvest with investors and farm management team.',
    location: 'Narayana Vanam - 1, Guntur',
    date: 'July 2024',
    coverImage: 'https://images.unsplash.com/photo-1560493676-04071c5f467b?w=800&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1560493676-04071c5f467b?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1615485500920-2e4b20d0e87d?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1593113598332-cd288d649433?w=800&h=600&fit=crop',
    ],
  },
];

// Blog Data
export const MOCK_BLOGS: Blog[] = [
  {
    id: '1',
    title: 'Why Avocado Farming is the Future of Agricultural Investment',
    excerpt: 'Discover why avocado cultivation is becoming the most profitable and sustainable agricultural investment opportunity in India.',
    content: 'Avocado farming has emerged as one of the most lucrative agricultural investments in recent years. With growing health consciousness and increasing demand for superfoods, avocados have become a premium commodity in both domestic and international markets. The fruit commands premium prices, with market rates ranging from ₹200-400 per kg. Avocado trees are hardy, require minimal maintenance once established, and can produce fruits for 50+ years. The export potential to countries like UAE, Singapore, and Europe offers excellent foreign exchange earnings. With proper farm management and modern cultivation techniques, investors can expect ROI of 25-30% annually. Narayana Vanam - 1 project exemplifies this opportunity with professionally managed farmlands near Guntur.',
    image: 'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?w=800&h=600&fit=crop',
    author: 'Dr. Ramesh Kumar',
    category: 'Investment',
    readTime: '5 min read',
    createdAt: '2024-12-20T10:00:00Z',
    updatedAt: '2024-12-20T10:00:00Z',
  },
  {
    id: '2',
    title: 'Understanding ROI in Farmland Investments',
    excerpt: 'A comprehensive guide to calculating and maximizing returns on agricultural land investments.',
    content: 'Return on Investment (ROI) in farmland comprises multiple components: land appreciation (typically 10-15% annually in prime agricultural zones), crop yield returns (15-25% depending on cultivation), and additional income from allied activities. Farmland near developing infrastructure corridors shows higher appreciation. Professional farm management ensures consistent yields and minimizes risks. Tax benefits under agricultural income make it more attractive. Diversification into high-value crops like avocados, mangoes, or timber can significantly boost returns. Long-term investors benefit from compounding as both land value and crop productivity increase over time.',
    image: 'https://images.unsplash.com/photo-1560493676-04071c5f467b?w=800&h=600&fit=crop',
    author: 'Priya Sharma',
    category: 'Investment',
    readTime: '7 min read',
    createdAt: '2024-12-18T10:00:00Z',
    updatedAt: '2024-12-18T10:00:00Z',
  },
  {
    id: '3',
    title: 'Sustainable Farming Practices at Narayana Vanam',
    excerpt: 'Learn about our eco-friendly and sustainable agricultural methods that benefit both investors and the environment.',
    content: 'At Narayana Vanam, sustainability is not just a buzzword but a core principle. We employ drip irrigation systems that conserve water by 60% compared to conventional methods. Organic farming practices enhance soil health and produce premium quality fruits. Integrated pest management reduces chemical usage. Solar-powered infrastructure minimizes carbon footprint. Rainwater harvesting and watershed management ensure water security. Companion planting and biodiversity conservation create a balanced ecosystem. These practices not only benefit the environment but also command premium prices in organic markets, increasing investor returns while preserving resources for future generations.',
    image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&h=600&fit=crop',
    author: 'Suresh Reddy',
    category: 'Sustainability',
    readTime: '6 min read',
    createdAt: '2024-12-15T10:00:00Z',
    updatedAt: '2024-12-15T10:00:00Z',
  },
  {
    id: '4',
    title: 'Complete Guide to Avocado Cultivation in India',
    excerpt: 'Everything you need to know about growing avocados in Indian climate conditions.',
    content: 'Avocado cultivation in India is gaining momentum, especially in states like Karnataka, Tamil Nadu, and Andhra Pradesh. The tropical and subtropical varieties thrive in well-drained soils with pH 6-7. Planting is best done during monsoon season. Trees start bearing fruits in 3-4 years and reach full production by year 7-8. Each mature tree yields 100-200 kg annually. Pollination is crucial – planting both A and B type varieties ensures better fruit set. Proper spacing (6m x 6m) allows optimal growth. Grafted plants ensure uniform quality and early bearing. Regular pruning, balanced fertilization, and pest monitoring are essential for healthy orchards.',
    image: 'https://images.unsplash.com/photo-1680452284386-d10214aeeed0?w=800&h=600&fit=crop',
    author: 'Dr. Ramesh Kumar',
    category: 'Farming Tips',
    readTime: '8 min read',
    createdAt: '2024-12-12T10:00:00Z',
    updatedAt: '2024-12-12T10:00:00Z',
  },
  {
    id: '5',
    title: 'Market Trends: Growing Demand for Organic Produce',
    excerpt: 'Analysis of the booming organic food market and opportunities for farmland investors.',
    content: 'The organic food market in India is growing at 25% CAGR, driven by health-conscious consumers willing to pay premium prices. Urban populations increasingly prefer pesticide-free produce. Export markets in Europe and North America offer lucrative opportunities with prices 30-50% higher than conventional produce. Organic certification, though initially challenging, provides long-term competitive advantage. E-commerce platforms have made organic produce accessible to wider audiences. Government subsidies and support for organic farming further improve economics. Farmland investments focused on organic cultivation align with this trend, offering superior returns and sustainability.',
    image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800&h=600&fit=crop',
    author: 'Anitha Reddy',
    category: 'Market Trends',
    readTime: '6 min read',
    createdAt: '2024-12-10T10:00:00Z',
    updatedAt: '2024-12-10T10:00:00Z',
  },
  {
    id: '6',
    title: 'Legal Aspects of Agricultural Land Investment',
    excerpt: 'Important legal considerations and documentation requirements for farmland purchases.',
    content: 'Agricultural land investment requires careful legal due diligence. Verify clear title through 30-year chain of ownership. Ensure land use is agricultural as per revenue records. Check for any encumbrances, litigation, or government acquisitions. Agricultural land ceiling acts vary by state. Non-agriculturists may face restrictions in some states. Proper registration and stamp duty payment are essential. Maintain cultivation records for income tax purposes. Understanding water rights, access roads, and boundary demarcation prevents future disputes. Professional legal assistance ensures compliance and protects your investment.',
    image: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?w=800&h=600&fit=crop',
    author: 'Advocate Vijay Kumar',
    category: 'Legal',
    readTime: '9 min read',
    createdAt: '2024-12-08T10:00:00Z',
    updatedAt: '2024-12-08T10:00:00Z',
  },
];

// Projects Data
export const MOCK_PROJECTS: Project[] = [
  {
    id: 'proj-1',
    name: 'Narayana Vanam - 1',
    location: 'Near Guntur, Andhra Pradesh',
    price: '₹4,00,000',
    originalPrice: '₹5,00,000',
    offerPrice: '₹4,00,000',
    area: '12.5 Cents',
    status: 'available',
    image: 'https://images.unsplash.com/photo-1637922808382-0e5930886159?w=800&h=600&fit=crop',
    description: 'Premium avocado farmland with modern infrastructure and professional management.',
    amenities: [
      'Drip Irrigation',
      'Organic Farming',
      'Solar Fencing',
      '24/7 Security',
      'Farm Management',
      'Premium Avocado Varieties',
    ],
    commission: '5%',
    bookingAmount: '₹50,000',
    roi: '25-30% Annual',
    annualIncome: '₹1,00,000 - ₹1,20,000',
    trees: 40,
    treeType: 'Avocado (Hass & Fuerte varieties)',
    yieldPerTree: '100-150 KG',
    marketValue: '₹200-400 per KG',
    managementPeriod: '10 Years',
    profitShare: '70% Investor - 30% Management',
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-12-20T10:00:00Z',
  },
];

// Banner Slides Data
export const BANNER_SLIDES: BannerSlide[] = [
  {
    id: 'slide-1',
    title: 'Invest in Premium Avocado Farmlands',
    subtitle: 'Secure Your Future with High-Yield Agricultural Investments',
    image: 'https://images.unsplash.com/photo-1637922808382-0e5930886159?w=1920&h=1080&fit=crop',
  },
  {
    id: 'slide-2',
    title: 'Narayana Vanam - 1 Project',
    subtitle: 'Modern Infrastructure | Professional Management | Assured Returns',
    image: 'https://images.unsplash.com/photo-1626353104394-bdd191808b41?w=1920&h=1080&fit=crop',
  },
  {
    id: 'slide-3',
    title: '25-30% Annual ROI Potential',
    subtitle: 'Premium Location Near Guntur, Andhra Pradesh',
    image: 'https://images.unsplash.com/photo-1680452284386-d10214aeeed0?w=1920&h=1080&fit=crop',
  },
  {
    id: 'slide-4',
    title: 'Sustainable & Profitable Agriculture',
    subtitle: 'Join 500+ Happy Investors in Our Success Story',
    image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=1920&h=1080&fit=crop',
  },
];

// Landing Pages Data
export const MOCK_LANDING_PAGES: LandingPage[] = [
  {
    id: 'landing-1',
    title: 'Narayana Vanam - 1',
    urlSlug: 'narayana-vanam',
    status: 'published',
    bannerImages: [
      'https://images.unsplash.com/photo-1637922808382-0e5930886159?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdm9jYWRvJTIwZmFybSUyMHBsYW50YXRpb258ZW58MXx8fHwxNzY2NzUyNTk5fDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1626353104394-bdd191808b41?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdm9jYWRvJTIwdHJlZSUyMG9yY2hhcmR8ZW58MXx8fHwxNzY2NzUyNjAwfDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1680452284386-d10214aeeed0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdm9jYWRvJTIwZ3Jvd2luZyUyMGZpZWxkfGVufDF8fHx8MTc2Njc1MjYwMHww&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1764046696710-3b7da931202e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdm9jYWRvJTIwYWdyaWN1bHR1cmV8ZW58MXx8fHwxNzY2NzUyNjAxfDA&ixlib=rb-4.1.0&q=80&w=1080'
    ],
    bannerTitle: 'Narayana Vanam - 1',
    bannerSubtitle: 'Premium Avocado Farmland Investment Opportunity',
    bannerCTA: 'Enquire Now',
    bannerCTALink: '#enquiry',
    sections: [
      {
        id: 'section-1',
        type: 'text',
        title: 'About Narayana Vanam - 1',
        content: 'Narayana Vanam - 1 is a premium avocado farmland investment project located near Guntur, Andhra Pradesh. This carefully planned agricultural venture offers investors an opportunity to own fertile farmland with professionally managed avocado cultivation, ensuring sustainable returns and long-term asset appreciation.',
        order: 0,
      },
      {
        id: 'section-2',
        type: 'features',
        title: 'Investment Highlights',
        content: 'Key features that make Narayana Vanam - 1 a premium investment opportunity',
        features: [
          {
            title: 'Affordable Investment',
            description: '₹5 Lakhs for 12.5 Cents'
          },
          {
            title: 'High Returns',
            description: '15.75% Annual ROI'
          },
          {
            title: 'Plot Size',
            description: '12.5 Cents per Plot'
          },
          {
            title: 'Premium Crop',
            description: 'Avocado - High-Value Farming'
          }
        ],
        order: 1,
      },
      {
        id: 'section-3',
        type: 'features',
        title: 'Why Avocado Farming?',
        content: 'Avocado is one of the most profitable crops with increasing global demand and premium market prices',
        features: [
          {
            title: 'Growing Demand',
            description: 'Increasing health consciousness is driving avocado demand in India and globally'
          },
          {
            title: 'Premium Pricing',
            description: 'Avocados fetch premium prices in both domestic and export markets'
          },
          {
            title: 'Sustainable Crop',
            description: 'Long-term perennial crop with consistent yields for 20+ years'
          }
        ],
        order: 2,
      },
      {
        id: 'section-4',
        type: 'features',
        title: 'Premium Features & Amenities',
        content: 'Modern infrastructure and facilities for optimal farming',
        features: [
          {
            title: 'Drip Irrigation',
            description: 'Modern drip irrigation system for water efficiency'
          },
          {
            title: 'Electricity Connection',
            description: '24/7 power supply for agricultural operations'
          },
          {
            title: 'RERA Approved',
            description: 'Registered & approved by RERA authorities'
          },
          {
            title: 'Clear Title',
            description: '100% clear land titles with proper documentation'
          },
          {
            title: 'Prime Location',
            description: '30 ft wide approach road with excellent connectivity'
          },
          {
            title: 'Managed Farming',
            description: 'Expert team manages cultivation & maintenance'
          },
          {
            title: 'Quality Assurance',
            description: 'Certified organic farming practices'
          },
          {
            title: 'Compound Wall',
            description: 'Secured perimeter with compound wall & fencing'
          },
          {
            title: 'Bore Well Water',
            description: 'Assured water supply through bore wells'
          }
        ],
        order: 3,
      },
      {
        id: 'section-5',
        type: 'text',
        title: 'Why Invest in Narayana Vanam - 1?',
        content: 'Assured High Returns: Earn 15.75% ROI annually through professionally managed avocado cultivation with guaranteed buyback.\\n\\nAsset Appreciation: Land values in developing agricultural zones appreciate significantly over time.\\n\\nTax Benefits: Agricultural income is tax-exempt under Section 10(1) of the Income Tax Act.\\n\\nHassle-Free Investment: Complete farm management by experts - you just invest and earn returns.\\n\\nLegal Safety: RERA approved project with clear titles and complete legal documentation.\\n\\nSustainable Future: Contribute to sustainable agriculture while building generational wealth.',
        order: 4,
      },
      {
        id: 'section-6',
        type: 'text',
        title: 'Flexible Payment Plans',
        content: 'One-Time Payment: ₹5,00,000 with additional 5% discount, immediate ownership, and priority plot selection.\\n\\n6 Months Plan (POPULAR): ₹1,00,000 booking + ₹66,667/month for 6 months. Zero interest charges.\\n\\n12 Months Plan: ₹1,00,000 booking + ₹33,334/month for 12 months. Maximum flexibility with lowest monthly payment.',
        order: 5,
      }
    ],
    seo: {
      metaTitle: 'Narayana Vanam - 1 | Premium Avocado Farmland Investment in Guntur',
      metaDescription: 'Invest in Narayana Vanam - 1 premium avocado farmland near Guntur. 12.5 cents for ₹5 Lakhs with 15.75% ROI. RERA approved, clear title, and sustainable farming practices.',
      metaKeywords: 'Narayana Vanam farmland, avocado farm Guntur, agricultural land investment, farmland ROI, agro investment Andhra Pradesh, managed farmland',
      urlSlug: 'narayana-vanam',
      ogImage: 'https://images.unsplash.com/photo-1637922808382-0e5930886159?w=1200&h=630&fit=crop',
    },
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-12-20T10:00:00Z',
  },
];