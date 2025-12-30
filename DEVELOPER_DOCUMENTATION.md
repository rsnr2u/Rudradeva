# Developer Documentation - Rudra Deva Agro Farmlands Portal

## Table of Contents
1. [Project Overview](#project-overview)
2. [Architecture](#architecture)
3. [Technology Stack](#technology-stack)
4. [Project Structure](#project-structure)
5. [Data Models](#data-models)
6. [Service Layer](#service-layer)
7. [Component Architecture](#component-architecture)
8. [Routing System](#routing-system)
9. [State Management](#state-management)
10. [Admin Panel](#admin-panel)
11. [Channel Partner Panel](#channel-partner-panel)
12. [Authentication & Authorization](#authentication--authorization)
13. [File Upload System](#file-upload-system)
14. [localStorage Schema](#localstorage-schema)
15. [Development Guidelines](#development-guidelines)
16. [API Reference](#api-reference)
17. [Deployment](#deployment)

---

## Project Overview

**Rudra Deva Agro Farmlands Portal** is a comprehensive web application for managing agricultural land investment opportunities. The system consists of three main parts:

1. **Public Website** - Showcases projects and company information
2. **Admin Panel** - Complete management system for administrators
3. **Channel Partner Panel** - Portal for channel partners to manage referrals and access resources

### Key Features
- ✅ Full CRUD operations for all entities
- ✅ Role-based access control (Admin, Channel Partner, Public)
- ✅ Material/Resource management with file uploads
- ✅ Channel partner code generation (DOB-based format)
- ✅ Commission tracking and management
- ✅ Lead management system
- ✅ Project and venture management
- ✅ localStorage-based persistence (no backend required)
- ✅ Responsive design with Tailwind CSS
- ✅ SEO-optimized with React Helmet

---

## Architecture

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    Application Layer                         │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │   Public     │  │    Admin     │  │   Channel    │      │
│  │   Website    │  │    Panel     │  │   Partner    │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
└─────────────────────────────────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────────┐
│                    Component Layer                           │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │   Layouts    │  │  Reusable    │  │    Forms     │      │
│  │  Components  │  │  Components  │  │  Components  │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
└─────────────────────────────────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────────┐
│                    Service Layer                             │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │   Project    │  │   Channel    │  │   Material   │      │
│  │   Service    │  │   Partner    │  │   Service    │      │
│  │              │  │   Service    │  │              │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
│                                                              │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │    Lead      │  │  Commission  │  │   Referral   │      │
│  │   Service    │  │   Service    │  │   Service    │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
└─────────────────────────────────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────────┐
│                    Data Layer                                │
│                  (localStorage)                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Key-Value Store with JSON Serialization             │  │
│  │  - projects                                           │  │
│  │  - channel-partners                                   │  │
│  │  - materials                                          │  │
│  │  - leads                                              │  │
│  │  - commissions                                        │  │
│  │  - referrals                                          │  │
│  │  - enquiries                                          │  │
│  │  - userRole / userId                                  │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

### Design Patterns Used

1. **Service Layer Pattern** - All data operations centralized in service classes
2. **Repository Pattern** - localStorage acts as data repository
3. **Component Composition** - Reusable components composed together
4. **Layout Pattern** - Separate layouts for Admin and Channel Partner panels
5. **HOC Pattern** - Layout components wrap page components
6. **Custom Hooks** - `useState`, `useEffect`, `useNavigate` for logic

---

## Technology Stack

### Frontend Framework
- **React 18** - Component-based UI library
- **TypeScript** - Type-safe JavaScript
- **Vite** - Fast build tool and dev server

### Routing
- **React Router v6** - Client-side routing

### Styling
- **Tailwind CSS v4** - Utility-first CSS framework
- **Custom CSS** - Theme variables in `/src/styles/theme.css`
- **Fonts** - Inter/Noto Sans Telugu (body), Poppins (headings)

### Icons
- **Lucide React** - Icon library

### SEO
- **React Helmet Async** - Dynamic meta tags

### Data Storage
- **localStorage** - Browser-based persistence
- **JSON** - Data serialization format

### Forms
- Standard HTML forms with controlled components

---

## Project Structure

```
/
├── src/
│   ├── app/
│   │   ├── App.tsx                    # Main application component
│   │   ├── components/                # Reusable components
│   │   │   ├── figma/                 # Figma-imported components
│   │   │   │   └── ImageWithFallback.tsx
│   │   │   └── panels/                # Panel layout components
│   │   │       ├── AdminLayout.tsx
│   │   │       └── ChannelPartnerLayout.tsx
│   │   └── pages/                     # Page components
│   │       ├── HomePage.tsx
│   │       ├── ProjectsPage.tsx
│   │       ├── ContactPage.tsx
│   │       └── panels/
│   │           ├── PanelLoginPage.tsx
│   │           ├── admin/             # Admin panel pages
│   │           │   ├── AdminDashboardPage.tsx
│   │           │   ├── AdminProjectsPage.tsx
│   │           │   ├── AdminProjectFormPage.tsx
│   │           │   ├── AdminChannelPartnersPage.tsx
│   │           │   ├── AdminChannelPartnerFormPage.tsx
│   │           │   ├── AdminMaterialsPage.tsx
│   │           │   ├── AdminMaterialFormPage.tsx
│   │           │   ├── AdminLeadsPage.tsx
│   │           │   ├── AdminCommissionsPage.tsx
│   │           │   ├── AdminReferralsPage.tsx
│   │           │   ├── AdminEnquiriesPage.tsx
│   │           │   ├── AdminSettingsPage.tsx
│   │           │   ├── AdminUsersPage.tsx
│   │           │   ├── AdminRolesPage.tsx
│   │           │   ├── AdminNotificationsPage.tsx
│   │           │   └── AdminActivityLogPage.tsx
│   │           └── channel-partner/   # Channel Partner panel pages
│   │               ├── ChannelPartnerDashboardPage.tsx
│   │               ├── ChannelPartnerProfilePage.tsx
│   │               ├── ChannelPartnerProjectsPage.tsx
│   │               ├── ChannelPartnerReferralsPage.tsx
│   │               ├── ChannelPartnerCommissionsPage.tsx
│   │               ├── ChannelPartnerLeadsPage.tsx
│   │               └── ChannelPartnerResourcesPage.tsx
│   ├── data/
│   │   ├── types.ts                   # TypeScript interfaces
│   │   └── services.ts                # Service layer with CRUD operations
│   ├── imports/                       # Figma-imported assets
│   ├── styles/
│   │   ├── theme.css                  # Theme variables and typography
│   │   ├── fonts.css                  # Font imports
│   │   └── index.css                  # Global styles
│   ├── main.tsx                       # Application entry point
│   └── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── DEVELOPER_DOCUMENTATION.md         # This file
```

---

## Data Models

### Core Interfaces

#### Project
```typescript
interface Project {
  id: string;
  name: string;
  location: string;
  description: string;
  totalAcres: number;
  pricePerAcre: number;
  status: 'active' | 'upcoming' | 'sold-out';
  amenities: string[];
  images: string[];
  createdAt: string;
  updatedAt: string;
}
```

#### ChannelPartner
```typescript
interface ChannelPartner {
  id: string;
  code: string;                        // Format: Prefix + DDMMYYYY
  name: string;
  email: string;
  phone: string;
  dateOfBirth: string;                 // YYYY-MM-DD format
  address: string;
  city: string;
  state: string;
  pincode: string;
  panNumber: string;
  aadharNumber: string;
  bankName: string;
  accountNumber: string;
  ifscCode: string;
  status: 'active' | 'inactive' | 'suspended';
  joiningDate: string;
  referredBy?: string;
  totalReferrals: number;
  totalCommissionEarned: number;
  createdAt: string;
  updatedAt: string;
}
```

#### Material
```typescript
interface Material {
  id: string;
  title: string;
  description: string;
  category: 'brochure' | 'presentation' | 'video' | 'image' | 'document';
  fileUrl: string;                     // Can be base64 or external URL
  fileType: string;                    // e.g., PDF, PPTX, JPG, MP4
  fileSize: string;                    // e.g., "2.5 MB"
  thumbnailUrl?: string;               // Preview image
  status: 'active' | 'archived';
  visibleToPartners: boolean;
  downloadable: boolean;
  tags: string[];
  uploadedBy: string;
  createdAt: string;
  updatedAt: string;
}
```

#### Lead
```typescript
interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  projectInterest: string;
  source: 'website' | 'referral' | 'direct' | 'social-media';
  channelPartnerId?: string;           // If from referral
  status: 'new' | 'contacted' | 'qualified' | 'converted' | 'lost';
  notes: string;
  assignedTo?: string;
  createdAt: string;
  updatedAt: string;
}
```

#### Commission
```typescript
interface Commission {
  id: string;
  channelPartnerId: string;
  leadId: string;
  projectId: string;
  amount: number;
  percentage: number;
  status: 'pending' | 'approved' | 'paid' | 'cancelled';
  approvedBy?: string;
  approvedAt?: string;
  paidAt?: string;
  paymentReference?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}
```

#### Referral
```typescript
interface Referral {
  id: string;
  channelPartnerId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  projectId: string;
  status: 'pending' | 'contacted' | 'site-visit' | 'converted' | 'lost';
  notes?: string;
  createdAt: string;
  updatedAt: string;
}
```

#### Enquiry
```typescript
interface Enquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  status: 'new' | 'in-progress' | 'resolved' | 'closed';
  source: 'contact-form' | 'enquiry-button' | 'phone' | 'email';
  assignedTo?: string;
  response?: string;
  createdAt: string;
  updatedAt: string;
}
```

---

## Service Layer

All data operations are centralized in `/src/data/services.ts`. Each service follows the same pattern:

### Service Interface Pattern

```typescript
interface Service<T> {
  getAll(): T[];
  getById(id: string): T | undefined;
  create(data: Omit<T, 'id' | 'createdAt' | 'updatedAt'>): T;
  update(id: string, data: Partial<T>): T | null;
  delete(id: string): boolean;
}
```

### Available Services

1. **projectService** - Manage projects/ventures
2. **channelPartnerService** - Manage channel partners with code generation
3. **materialService** - Manage marketing materials
4. **leadService** - Manage leads
5. **commissionService** - Manage commissions
6. **referralService** - Manage referrals
7. **enquiryService** - Manage enquiries

### Service Usage Example

```typescript
import { projectService, channelPartnerService } from '../data/services';

// Get all projects
const projects = projectService.getAll();

// Create new project
const newProject = projectService.create({
  name: 'Green Valley Farms',
  location: 'Hyderabad',
  description: 'Premium agricultural land',
  totalAcres: 100,
  pricePerAcre: 500000,
  status: 'active',
  amenities: ['Water', 'Electricity'],
  images: []
});

// Update project
projectService.update(newProject.id, {
  pricePerAcre: 550000
});

// Delete project
projectService.delete(newProject.id);

// Generate Channel Partner Code
const code = channelPartnerService.generatePartnerCode('1990-01-15', 'CP');
// Returns: "CP15011990"
```

---

## Component Architecture

### Layout Components

#### AdminLayout
Located at: `/src/app/components/panels/AdminLayout.tsx`

**Features:**
- Top navigation bar with logo
- Dropdown menus for Administration, Content, and Settings
- Profile dropdown with logout
- Mobile responsive hamburger menu
- Active route highlighting

**Usage:**
```typescript
import { AdminLayout } from '../../../components/panels/AdminLayout';

export function AdminDashboardPage() {
  return (
    <AdminLayout>
      {/* Your page content */}
    </AdminLayout>
  );
}
```

#### ChannelPartnerLayout
Located at: `/src/app/components/panels/ChannelPartnerLayout.tsx`

**Features:**
- Horizontal navigation bar
- Direct links to all sections
- Profile dropdown
- Mobile responsive menu
- Active route highlighting

**Usage:**
```typescript
import { ChannelPartnerLayout } from '../../../components/panels/ChannelPartnerLayout';

export function ChannelPartnerDashboardPage() {
  return (
    <ChannelPartnerLayout>
      {/* Your page content */}
    </ChannelPartnerLayout>
  );
}
```

### Page Component Pattern

All page components follow this structure:

```typescript
import { Helmet } from 'react-helmet-async';
import { AdminLayout } from '../../../components/panels/AdminLayout';
import { useState, useEffect } from 'react';
import { someService } from '../../../../data/services';

export function AdminExamplePage() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const items = someService.getAll();
    setData(items);
  }, []);

  return (
    <AdminLayout>
      <Helmet>
        <title>Page Title - Admin Panel | Rudra Deva</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Page content */}
      </div>
    </AdminLayout>
  );
}
```

---

## Routing System

Routes are defined in `/src/app/App.tsx` using React Router v6.

### Route Structure

```
/                                    → HomePage (Public)
/projects                            → ProjectsPage (Public)
/channel-partner                     → Channel Partner info (Public)
/contact                             → ContactPage (Public)
/login                               → PanelLoginPage

Admin Routes (Protected):
/admin/dashboard                     → AdminDashboardPage
/admin/projects                      → AdminProjectsPage
/admin/projects/new                  → AdminProjectFormPage
/admin/projects/:id/edit             → AdminProjectFormPage
/admin/channel-partners              → AdminChannelPartnersPage
/admin/channel-partners/new          → AdminChannelPartnerFormPage
/admin/channel-partners/:id/edit     → AdminChannelPartnerFormPage
/admin/materials                     → AdminMaterialsPage
/admin/materials/new                 → AdminMaterialFormPage
/admin/materials/:id/edit            → AdminMaterialFormPage
/admin/leads                         → AdminLeadsPage
/admin/commissions                   → AdminCommissionsPage
/admin/referrals                     → AdminReferralsPage
/admin/enquiries                     → AdminEnquiriesPage
/admin/settings                      → AdminSettingsPage
/admin/users                         → AdminUsersPage
/admin/roles                         → AdminRolesPage
/admin/notifications                 → AdminNotificationsPage
/admin/activity-log                  → AdminActivityLogPage

Channel Partner Routes (Protected):
/channel-partner/dashboard           → ChannelPartnerDashboardPage
/channel-partner/profile             → ChannelPartnerProfilePage
/channel-partner/projects            → ChannelPartnerProjectsPage
/channel-partner/referrals           → ChannelPartnerReferralsPage
/channel-partner/commissions         → ChannelPartnerCommissionsPage
/channel-partner/leads               → ChannelPartnerLeadsPage
/channel-partner/resources           → ChannelPartnerResourcesPage
```

### Adding New Routes

1. Create page component in appropriate directory
2. Add route to App.tsx:

```typescript
import { NewPage } from './pages/NewPage';

// In App.tsx routes:
<Route path="/new-route" element={<NewPage />} />
```

---

## State Management

### Local State (useState)
Used for component-level state:
- Form inputs
- UI toggles (dropdowns, modals)
- Temporary data

### Effect Hook (useEffect)
Used for:
- Loading data from services on mount
- Subscribing to changes
- Cleanup operations

### localStorage (Global State)
Used for:
- Data persistence
- Authentication state
- Cross-session data

### Pattern Example

```typescript
function AdminProjectsPage() {
  // Local state
  const [projects, setProjects] = useState<Project[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Load data on mount
  useEffect(() => {
    const data = projectService.getAll();
    setProjects(data);
  }, []);
  
  // Derived state
  const filteredProjects = projects.filter(p =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );
  
  return (/* JSX */);
}
```

---

## Admin Panel

### Features Overview

1. **Dashboard** - Overview statistics and recent activity
2. **Projects Management** - CRUD operations for projects
3. **Channel Partners** - Full partner lifecycle management
4. **Materials** - Upload and manage marketing materials
5. **Leads** - Track and manage customer leads
6. **Commissions** - Approve and track partner commissions
7. **Referrals** - Monitor partner referrals
8. **Enquiries** - Manage customer enquiries
9. **Settings** - System configuration
10. **Users** - User account management
11. **Roles** - Role and permission management
12. **Notifications** - System notifications
13. **Activity Log** - Audit trail

### Key Admin Functions

#### Create Channel Partner with Code Generation
```typescript
const handleSubmit = (data) => {
  const code = channelPartnerService.generatePartnerCode(
    data.dateOfBirth,
    'CP' // Prefix
  );
  
  channelPartnerService.create({
    ...data,
    code,
    totalReferrals: 0,
    totalCommissionEarned: 0
  });
};
```

#### Material Upload with Base64
```typescript
const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
  const file = e.target.files?.[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onloadend = () => {
    const base64String = reader.result as string;
    const fileExtension = file.name.split('.').pop()?.toUpperCase() || '';
    const fileSizeInMB = (file.size / (1024 * 1024)).toFixed(2);

    setFormData({
      ...formData,
      fileUrl: base64String,
      fileType: fileExtension,
      fileSize: `${fileSizeInMB} MB`,
    });
  };
  reader.readAsDataURL(file);
};
```

---

## Channel Partner Panel

### Features Overview

1. **Dashboard** - Performance overview and statistics
2. **Profile** - View and edit personal information
3. **Projects** - Browse available projects
4. **Referrals** - Submit and track customer referrals
5. **Commissions** - View commission status and earnings
6. **Leads** - View assigned leads
7. **Resources/Materials** - Access marketing materials

### Key Partner Functions

#### View Available Materials
```typescript
useEffect(() => {
  const allMaterials = materialService.getAll();
  const visibleMaterials = allMaterials.filter(
    m => m.visibleToPartners && m.status === 'active'
  );
  setMaterials(visibleMaterials);
}, []);
```

#### Download Material
```typescript
const handleDownload = (material: Material) => {
  if (material.fileUrl.startsWith('data:')) {
    // Base64 file
    const link = document.createElement('a');
    link.href = material.fileUrl;
    link.download = `${material.title}.${material.fileType?.toLowerCase()}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  } else {
    // External URL
    window.open(material.fileUrl, '_blank');
  }
};
```

#### Submit Referral
```typescript
const handleSubmit = (data) => {
  referralService.create({
    channelPartnerId: currentPartnerId,
    customerName: data.name,
    customerEmail: data.email,
    customerPhone: data.phone,
    projectId: data.projectId,
    status: 'pending',
    notes: data.notes
  });
};
```

---

## Authentication & Authorization

### Current Implementation
Simple localStorage-based authentication (suitable for demo/development).

#### Login Flow
```typescript
// In PanelLoginPage.tsx
const handleLogin = (role: 'admin' | 'channel-partner') => {
  localStorage.setItem('userRole', role);
  localStorage.setItem('userId', 'demo-user-id');
  
  if (role === 'admin') {
    navigate('/admin/dashboard');
  } else {
    navigate('/channel-partner/dashboard');
  }
};
```

#### Protected Routes (Concept)
```typescript
function ProtectedRoute({ children, requiredRole }) {
  const userRole = localStorage.getItem('userRole');
  
  if (!userRole || userRole !== requiredRole) {
    return <Navigate to="/login" />;
  }
  
  return children;
}
```

### Future Enhancement Recommendations
For production, implement:
1. JWT-based authentication
2. Secure backend API
3. Session management
4. Password encryption
5. Role-based access control (RBAC)
6. 2FA/MFA support

---

## File Upload System

### Base64 Upload Method

Used for storing files directly in localStorage.

#### Advantages
- No backend required
- Instant upload
- Works offline
- Perfect for demo/prototype

#### Limitations
- localStorage size limit (5-10 MB)
- Not suitable for large files
- Increases bundle size

#### Implementation
```typescript
const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
  const file = e.target.files?.[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onloadend = () => {
    const base64String = reader.result as string;
    // Save to state/localStorage
    setFileData(base64String);
  };
  reader.readAsDataURL(file);
};
```

### URL-based Method

Used for linking to external files.

#### Advantages
- No file size limitations
- Better performance
- Files hosted elsewhere

#### Use Case
```typescript
const material = materialService.create({
  title: 'Company Brochure',
  fileUrl: 'https://cdn.example.com/brochure.pdf',
  fileType: 'PDF',
  fileSize: '5.2 MB'
  // ...other fields
});
```

---

## localStorage Schema

### Storage Keys

```typescript
// Authentication
'userRole'                           → 'admin' | 'channel-partner' | null
'userId'                            → string | null

// Data Entities
'projects'                          → Project[]
'channel-partners'                  → ChannelPartner[]
'materials'                         → Material[]
'leads'                             → Lead[]
'commissions'                       → Commission[]
'referrals'                         → Referral[]
'enquiries'                         → Enquiry[]
```

### Data Format
All arrays are stored as JSON strings:

```typescript
// Write
localStorage.setItem('projects', JSON.stringify(projectsArray));

// Read
const projects = JSON.parse(localStorage.getItem('projects') || '[]');
```

### Clearing Data
```typescript
// Clear specific key
localStorage.removeItem('projects');

// Clear all data
localStorage.clear();
```

---

## Development Guidelines

### Code Style

#### TypeScript
- Use explicit types for all function parameters
- Avoid `any` type
- Use interfaces for complex objects
- Use type unions for enums

```typescript
// Good
function createProject(data: Omit<Project, 'id' | 'createdAt'>): Project {}

// Avoid
function createProject(data: any) {}
```

#### React Components
- Use functional components with hooks
- Keep components focused and small
- Extract reusable logic to custom hooks
- Use proper prop typing

```typescript
// Good
interface Props {
  title: string;
  onSubmit: (data: FormData) => void;
}

export function MyComponent({ title, onSubmit }: Props) {}
```

#### CSS/Tailwind
- Use design system colors from theme.css
- Avoid font-size, font-weight, line-height classes (use theme defaults)
- Use consistent spacing scale
- Mobile-first responsive design

```typescript
// Good
<div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">

// Avoid (unless specifically requested)
<div className="text-2xl font-bold leading-tight">
```

### File Organization

```
src/
├── app/
│   ├── components/          # Shared components
│   │   ├── figma/          # Keep Figma imports separate
│   │   └── panels/         # Layout components
│   └── pages/              # Page components
│       ├── [PublicPages].tsx
│       └── panels/
│           ├── admin/
│           └── channel-partner/
├── data/
│   ├── types.ts            # All TypeScript interfaces
│   └── services.ts         # All service functions
└── styles/
    ├── theme.css           # Design tokens
    ├── fonts.css           # Font imports
    └── index.css           # Global styles
```

### Naming Conventions

- **Components**: PascalCase - `AdminDashboardPage.tsx`
- **Files**: PascalCase for components, camelCase for utilities
- **Functions**: camelCase - `handleSubmit`, `getUserData`
- **Constants**: UPPER_SNAKE_CASE - `MAX_FILE_SIZE`
- **Interfaces**: PascalCase - `Project`, `ChannelPartner`
- **CSS Classes**: Use Tailwind utility classes

### Git Workflow (Recommended)

```bash
# Feature branch
git checkout -b feature/add-analytics-dashboard

# Commit messages
git commit -m "feat: add analytics dashboard with charts"
git commit -m "fix: resolve commission calculation bug"
git commit -m "refactor: extract common form logic"
git commit -m "docs: update API documentation"

# Types: feat, fix, refactor, docs, style, test, chore
```

---

## API Reference

### projectService

#### `getAll(): Project[]`
Returns all projects.

#### `getById(id: string): Project | undefined`
Returns project by ID or undefined if not found.

#### `create(data: Omit<Project, 'id' | 'createdAt' | 'updatedAt'>): Project`
Creates new project with auto-generated ID and timestamps.

#### `update(id: string, data: Partial<Project>): Project | null`
Updates existing project. Returns updated project or null if not found.

#### `delete(id: string): boolean`
Deletes project. Returns true if successful, false if not found.

---

### channelPartnerService

#### `getAll(): ChannelPartner[]`
Returns all channel partners.

#### `getById(id: string): ChannelPartner | undefined`
Returns channel partner by ID.

#### `generatePartnerCode(dateOfBirth: string, prefix: string): string`
Generates partner code in format: `${prefix}${DDMMYYYY}`

Example:
```typescript
generatePartnerCode('1990-01-15', 'CP') // Returns: "CP15011990"
```

#### `create(data: Omit<ChannelPartner, 'id' | 'createdAt' | 'updatedAt'>): ChannelPartner`
Creates new channel partner.

#### `update(id: string, data: Partial<ChannelPartner>): ChannelPartner | null`
Updates channel partner.

#### `delete(id: string): boolean`
Deletes channel partner.

---

### materialService

#### `getAll(): Material[]`
Returns all materials.

#### `getById(id: string): Material | undefined`
Returns material by ID.

#### `create(data: Omit<Material, 'id' | 'createdAt' | 'updatedAt'>): Material`
Creates new material with file upload support.

#### `update(id: string, data: Partial<Material>): Material | null`
Updates material.

#### `delete(id: string): boolean`
Deletes material.

#### `getVisibleToPartners(): Material[]`
Returns materials visible to channel partners (where `visibleToPartners === true` and `status === 'active'`).

---

### leadService

#### `getAll(): Lead[]`
Returns all leads.

#### `getById(id: string): Lead | undefined`
Returns lead by ID.

#### `getByChannelPartner(partnerId: string): Lead[]`
Returns leads assigned to specific channel partner.

#### `create(data: Omit<Lead, 'id' | 'createdAt' | 'updatedAt'>): Lead`
Creates new lead.

#### `update(id: string, data: Partial<Lead>): Lead | null`
Updates lead.

#### `delete(id: string): boolean`
Deletes lead.

---

### commissionService

#### `getAll(): Commission[]`
Returns all commissions.

#### `getById(id: string): Commission | undefined`
Returns commission by ID.

#### `getByChannelPartner(partnerId: string): Commission[]`
Returns commissions for specific channel partner.

#### `getTotalEarnings(partnerId: string): number`
Calculates total earnings for channel partner (sum of paid commissions).

#### `create(data: Omit<Commission, 'id' | 'createdAt' | 'updatedAt'>): Commission`
Creates new commission record.

#### `update(id: string, data: Partial<Commission>): Commission | null`
Updates commission (e.g., to approve or mark as paid).

#### `delete(id: string): boolean`
Deletes commission.

---

### referralService

#### `getAll(): Referral[]`
Returns all referrals.

#### `getById(id: string): Referral | undefined`
Returns referral by ID.

#### `getByChannelPartner(partnerId: string): Referral[]`
Returns referrals submitted by specific channel partner.

#### `create(data: Omit<Referral, 'id' | 'createdAt' | 'updatedAt'>): Referral`
Creates new referral.

#### `update(id: string, data: Partial<Referral>): Referral | null`
Updates referral status.

#### `delete(id: string): boolean`
Deletes referral.

---

### enquiryService

#### `getAll(): Enquiry[]`
Returns all enquiries.

#### `getById(id: string): Enquiry | undefined`
Returns enquiry by ID.

#### `create(data: Omit<Enquiry, 'id' | 'createdAt' | 'updatedAt'>): Enquiry`
Creates new enquiry (from contact form).

#### `update(id: string, data: Partial<Enquiry>): Enquiry | null`
Updates enquiry (e.g., add response, change status).

#### `delete(id: string): boolean`
Deletes enquiry.

---

## Deployment

### Build for Production

```bash
# Install dependencies
npm install

# Build
npm run build

# Output directory: dist/
```

### Environment Variables
Currently not used (pure frontend). For future backend integration:

```env
VITE_API_URL=https://api.example.com
VITE_STORAGE_BUCKET=materials-bucket
```

### Hosting Options

#### Static Hosting (Recommended for current setup)
- **Vercel** - `vercel deploy`
- **Netlify** - Drag & drop `dist/` folder
- **GitHub Pages** - Push to gh-pages branch
- **AWS S3** - Upload to S3 bucket with static hosting

#### Build Optimization
```bash
# Production build with minification
npm run build

# Preview production build locally
npm run preview
```

### Browser Compatibility
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

### Performance Optimization
1. **Code Splitting** - React Router handles automatic code splitting
2. **Lazy Loading** - Implement for large components
3. **Image Optimization** - Use WebP format where possible
4. **localStorage Limits** - Monitor data size, implement pagination
5. **Memoization** - Use `useMemo` for expensive computations

---

## Troubleshooting

### Common Issues

#### 1. CSS Module Error
**Error:** `TypeError: error loading dynamically imported module for index.css`

**Solution:** Hard refresh browser (Ctrl+Shift+R / Cmd+Shift+R)

#### 2. localStorage Full
**Error:** QuotaExceededError

**Solution:** 
```typescript
// Clear old data
localStorage.removeItem('materials');

// Implement pagination
// Use external file storage for large files
```

#### 3. Route Not Found
**Error:** 404 on page refresh

**Solution:** Configure hosting for SPA:
```javascript
// netlify.toml
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

#### 4. Icons Not Displaying
**Error:** "is not exported by lucide-react"

**Solution:** Verify icon exists:
```bash
# Check available icons
grep "IconName" node_modules/lucide-react/dist/esm/icons/index.js
```

---

## Future Enhancements

### Planned Features
1. **Backend API Integration**
   - Replace localStorage with REST API
   - Real-time updates via WebSockets
   - File storage service (S3, Cloudinary)

2. **Advanced Analytics**
   - Charts and graphs (Recharts)
   - Performance metrics
   - Revenue forecasting

3. **Notification System**
   - Push notifications
   - Email notifications
   - SMS alerts

4. **Document Management**
   - Version control for materials
   - Document approval workflow
   - Digital signatures

5. **Mobile App**
   - React Native version
   - Offline-first architecture
   - Push notifications

6. **Advanced Search**
   - Full-text search
   - Filters and facets
   - Search history

7. **Reporting**
   - PDF generation
   - Export to Excel
   - Scheduled reports

---

## Support & Contact

### For Development Issues
- Check this documentation first
- Review the codebase comments
- Search for similar patterns in existing code

### For Feature Requests
Document your request with:
- Use case description
- Expected behavior
- UI mockups (if applicable)
- Technical requirements

---

## Changelog

### Version 1.0.0 (Current)
- ✅ Complete Admin Panel with CRUD operations
- ✅ Channel Partner Panel
- ✅ Materials Management with file upload
- ✅ DOB-based partner code generation
- ✅ Commission tracking system
- ✅ Lead management
- ✅ Responsive design
- ✅ localStorage persistence

---

## License

Copyright © 2025 Rudra Deva Agro Farm Lands. All rights reserved.

---

**Last Updated:** December 29, 2025  
**Document Version:** 1.0.0  
**Author:** Development Team
