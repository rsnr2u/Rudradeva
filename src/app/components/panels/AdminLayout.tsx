import { ReactNode, useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  FolderOpen, 
  Users, 
  UserCog,
  MessageSquare,
  BookOpen,
  Image,
  FileText,
  Settings,
  LogOut,
  ChevronDown,
  Menu,
  X,
  TrendingUp,
  DollarSign,
  ShoppingCart,
  Briefcase,
  Layers,
  Bell,
  Mail,
  Shield,
  Palette,
  Sliders,
  FolderArchive
} from 'lucide-react';
import logoImage from '@/assets/37e602a717567076fb8b62e5eda7c40f0c46abe3.png';

interface AdminLayoutProps {
  children: ReactNode;
}

interface SubMenuItem {
  label: string;
  path: string;
  icon: ReactNode;
}

interface MenuItem {
  label: string;
  path?: string;
  icon: ReactNode;
  subItems?: SubMenuItem[];
}

export function AdminLayout({ children }: AdminLayoutProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const menuItems: MenuItem[] = [
    { 
      label: 'Dashboard', 
      path: '/admin/dashboard', 
      icon: <LayoutDashboard className="w-4 h-4" /> 
    },
    {
      label: 'Administration',
      icon: <Briefcase className="w-4 h-4" />,
      subItems: [
        { label: 'Projects', path: '/admin/projects', icon: <FolderOpen className="w-4 h-4" /> },
        { label: 'Landing Pages', path: '/admin/landing-pages', icon: <FileText className="w-4 h-4" /> },
        { label: 'Channel Partners', path: '/admin/channel-partners', icon: <Users className="w-4 h-4" /> },
        { label: 'Materials', path: '/admin/materials', icon: <FolderArchive className="w-4 h-4" /> },
        { label: 'Leads', path: '/admin/leads', icon: <TrendingUp className="w-4 h-4" /> },
        { label: 'Commissions', path: '/admin/commissions', icon: <DollarSign className="w-4 h-4" /> },
        { label: 'Customers', path: '/admin/customers', icon: <ShoppingCart className="w-4 h-4" /> },
      ]
    },
    { 
      label: 'Enquiries', 
      path: '/admin/enquiries', 
      icon: <MessageSquare className="w-4 h-4" /> 
    },
    {
      label: 'Content',
      icon: <Layers className="w-4 h-4" />,
      subItems: [
        { label: 'Blog', path: '/admin/blog', icon: <BookOpen className="w-4 h-4" /> },
        { label: 'Gallery', path: '/admin/gallery', icon: <Image className="w-4 h-4" /> },
      ]
    },
    { 
      label: 'Settings', 
      icon: <Settings className="w-4 h-4" />,
      subItems: [
        { label: 'General Settings', path: '/admin/settings/general', icon: <Sliders className="w-4 h-4" /> },
        { label: 'Notifications', path: '/admin/settings/notifications', icon: <Bell className="w-4 h-4" /> },
        { label: 'Email Configuration', path: '/admin/settings/email', icon: <Mail className="w-4 h-4" /> },
        { label: 'Security', path: '/admin/settings/security', icon: <Shield className="w-4 h-4" /> },
        { label: 'Appearance', path: '/admin/settings/appearance', icon: <Palette className="w-4 h-4" /> },
      ]
    },
  ];

  const handleLogout = () => {
    localStorage.removeItem('userRole');
    localStorage.removeItem('userId');
    navigate('/login');
  };

  const isActive = (path: string) => location.pathname === path;

  const isDropdownActive = (subItems?: SubMenuItem[]) => {
    if (!subItems) return false;
    return subItems.some(item => location.pathname.startsWith(item.path));
  };

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (!target.closest('.dropdown-container') && !target.closest('.profile-menu')) {
        setOpenDropdown(null);
        setShowProfileMenu(false);
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  return (
    <div className="min-h-screen bg-[#F8F9F4]">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="px-4 py-3">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/admin/dashboard" className="flex items-center gap-2">
              <img src={logoImage} alt="Rudra Deva Agro Farm Lands" className="h-10" />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              {menuItems.map((item) => (
                <div key={item.label}>
                  {item.subItems ? (
                    <div className="relative dropdown-container">
                      <button
                        onClick={() => setOpenDropdown(item.label)}
                        className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${
                          isDropdownActive(item.subItems)
                            ? 'bg-[#1F5E3B] text-white'
                            : 'text-gray-700 hover:bg-[#f1f3f1]'
                        }`}
                      >
                        {item.icon}
                        <span className="text-sm font-medium">{item.label}</span>
                        <ChevronDown className="w-4 h-4 text-gray-500" />
                      </button>

                      {openDropdown === item.label && (
                        <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2">
                          {item.subItems.map((subItem) => (
                            <Link
                              key={subItem.path}
                              to={subItem.path}
                              className={`flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-[#f1f3f1] transition-colors ${
                                isActive(subItem.path)
                                  ? 'bg-[#1F5E3B] text-white'
                                  : 'text-gray-700 hover:bg-[#f1f3f1]'
                              }`}
                            >
                              {subItem.icon}
                              <span className="text-sm font-medium">{subItem.label}</span>
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <Link
                      to={item.path!}
                      className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${
                        isActive(item.path!)
                          ? 'bg-[#1F5E3B] text-white'
                          : 'text-gray-700 hover:bg-[#f1f3f1]'
                      }`}
                    >
                      {item.icon}
                      <span className="text-sm font-medium">{item.label}</span>
                    </Link>
                  )}
                </div>
              ))}
            </nav>

            {/* Profile Menu */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2 hover:bg-[#f1f3f1] rounded-lg transition-colors"
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
              
              <div className="relative profile-menu">
                <button
                  onClick={() => setShowProfileMenu(!showProfileMenu)}
                  className="flex items-center gap-2 px-3 py-2 hover:bg-[#f1f3f1] rounded-lg transition-colors"
                >
                  <div className="w-8 h-8 bg-[#1F5E3B] rounded-full flex items-center justify-center">
                    <span className="text-white text-sm font-semibold">A</span>
                  </div>
                  <div className="hidden md:block text-left">
                    <div className="text-sm font-medium text-gray-900">Admin User</div>
                    <div className="text-xs text-gray-500">Administrator</div>
                  </div>
                  <ChevronDown className="w-4 h-4 text-gray-500" />
                </button>

                {showProfileMenu && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2">
                    <button
                      onClick={() => {
                        setShowProfileMenu(false);
                        navigate('/admin/settings');
                      }}
                      className="w-full flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-[#f1f3f1] transition-colors"
                    >
                      <Settings className="w-4 h-4" />
                      Settings
                    </button>
                    <hr className="my-2 border-gray-200" />
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
                    >
                      <LogOut className="w-4 h-4" />
                      Logout
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMobileMenuOpen && (
            <nav className="lg:hidden mt-3 pt-3 border-t border-gray-200">
              <div className="flex flex-col gap-1">
                {menuItems.map((item) => (
                  <div key={item.label}>
                    {item.subItems ? (
                      <div className="relative">
                        <button
                          onClick={() => setOpenDropdown(item.label)}
                          className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${
                            isDropdownActive(item.subItems)
                              ? 'bg-[#1F5E3B] text-white'
                              : 'text-gray-700 hover:bg-[#f1f3f1]'
                          }`}
                        >
                          {item.icon}
                          <span className="text-sm font-medium">{item.label}</span>
                          <ChevronDown className="w-4 h-4 text-gray-500" />
                        </button>

                        {openDropdown === item.label && (
                          <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2">
                            {item.subItems.map((subItem) => (
                              <Link
                                key={subItem.path}
                                to={subItem.path}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className={`flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-[#f1f3f1] transition-colors ${
                                  isActive(subItem.path)
                                    ? 'bg-[#1F5E3B] text-white'
                                    : 'text-gray-700 hover:bg-[#f1f3f1]'
                                }`}
                              >
                                {subItem.icon}
                                <span className="text-sm font-medium">{subItem.label}</span>
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    ) : (
                      <Link
                        to={item.path!}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${
                          isActive(item.path!)
                            ? 'bg-[#1F5E3B] text-white'
                            : 'text-gray-700 hover:bg-[#f1f3f1]'
                        }`}
                      >
                        {item.icon}
                        <span className="text-sm font-medium">{item.label}</span>
                      </Link>
                    )}
                  </div>
                ))}
              </div>
            </nav>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="p-4 md:p-6">
        {children}
      </main>

      {/* Footer */}
      <footer className="py-4 text-center">
        <p className="text-sm text-gray-600">© 2025 Rudra Deva Agro Farm Lands. All rights reserved.</p>
      </footer>
    </div>
  );
}