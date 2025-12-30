import { ReactNode, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  FolderOpen,
  Users,
  DollarSign,
  UserPlus,
  BookOpen,
  LogOut,
  ChevronDown,
  Menu,
  X,
  User,
  Link as LinkIcon,
  HelpCircle
} from 'lucide-react';
import logoImage from '@/assets/37e602a717567076fb8b62e5eda7c40f0c46abe3.png';

// Channel Partner Layout Component
interface ChannelPartnerLayoutProps {
  children: ReactNode;
}

interface MenuItem {
  label: string;
  path: string;
  icon: ReactNode;
}

export function ChannelPartnerLayout({ children }: ChannelPartnerLayoutProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const menuItems: MenuItem[] = [
    { label: 'Dashboard', path: '/channel-partner/dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
    { label: 'My Profile', path: '/channel-partner/profile', icon: <User className="w-4 h-4" /> },
    { label: 'Projects', path: '/channel-partner/projects', icon: <FolderOpen className="w-4 h-4" /> },
    { label: 'Affiliate Links', path: '/channel-partner/affiliate-links', icon: <LinkIcon className="w-4 h-4" /> },
    { label: 'My Referrals', path: '/channel-partner/referrals', icon: <Users className="w-4 h-4" /> },
    { label: 'Commissions', path: '/channel-partner/commissions', icon: <DollarSign className="w-4 h-4" /> },
    { label: 'Lead Management', path: '/channel-partner/leads', icon: <UserPlus className="w-4 h-4" /> },
    { label: 'Resources', path: '/channel-partner/resources', icon: <BookOpen className="w-4 h-4" /> },
    { label: 'Guide', path: '/channel-partner/guide', icon: <HelpCircle className="w-4 h-4" /> },
  ];

  const handleLogout = () => {
    localStorage.removeItem('userRole');
    localStorage.removeItem('userId');
    navigate('/login');
  };

  const isActive = (path: string) => location.pathname === path;

  // Mock channel partner data
  const partnerName = 'Rajesh Kumar';
  const partnerCode = 'CP001';

  return (
    <div className="min-h-screen bg-[#F8F9F4]">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="px-4 py-3">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/channel-partner/dashboard" className="flex items-center gap-2">
              <img src={logoImage} alt="Rudra Deva Agro Farm Lands" className="h-10" />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              {menuItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${isActive(item.path)
                      ? 'bg-[#1F5E3B] text-white'
                      : 'text-gray-700 hover:bg-[#f1f3f1]'
                    }`}
                >
                  {item.icon}
                  <span className="text-sm font-medium">{item.label}</span>
                </Link>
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

              <div className="relative">
                <button
                  onClick={() => setShowProfileMenu(!showProfileMenu)}
                  className="flex items-center gap-2 px-3 py-2 hover:bg-[#f1f3f1] rounded-lg transition-colors"
                >
                  <div className="w-8 h-8 bg-[#1F5E3B] rounded-full flex items-center justify-center">
                    <span className="text-white text-sm font-semibold">R</span>
                  </div>
                  <div className="hidden md:block text-left">
                    <div className="text-sm font-medium text-gray-900">{partnerName}</div>
                    <div className="text-xs text-gray-500">{partnerCode}</div>
                  </div>
                  <ChevronDown className="w-4 h-4 text-gray-500" />
                </button>

                {showProfileMenu && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2">
                    <button
                      onClick={() => {
                        setShowProfileMenu(false);
                        navigate('/channel-partner/profile');
                      }}
                      className="w-full flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-[#f1f3f1] transition-colors"
                    >
                      <User className="w-4 h-4" />
                      My Profile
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
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${isActive(item.path)
                        ? 'bg-[#1F5E3B] text-white'
                        : 'text-gray-700 hover:bg-[#f1f3f1]'
                      }`}
                  >
                    {item.icon}
                    <span className="text-sm font-medium">{item.label}</span>
                  </Link>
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