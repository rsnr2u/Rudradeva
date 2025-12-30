import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Button } from '../ui/button';
import { Phone } from 'lucide-react';
import logoImage from '@/assets/37e602a717567076fb8b62e5eda7c40f0c46abe3.png';

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const menuItems = [
    { label: 'Home', path: '/' },
    { label: 'Projects', path: '/projects' },
    { label: 'Blog', path: '/blog' },
    { label: 'Gallery', path: '/gallery' },
    { label: 'Channel Partner', path: '/channel-partner' },
    { label: 'Contact', path: '/contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 bg-white shadow-md z-50 border-b border-gray-200">
      <div className="container mx-auto px-4 py-3 max-w-7xl">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <img src={logoImage} alt="Rudra Deva Agro Farm Lands" className="h-12 md:h-14" />
          </Link>

          {/* Desktop Menu */}
          <nav className="hidden md:flex items-center gap-8">
            {menuItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="text-gray-700 hover:text-[#1F5E3B] transition-colors font-medium"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={() => navigate('/login')}
              className="px-5 py-2 text-[#1F5E3B] border border-[#1F5E3B] rounded-lg hover:bg-[#1F5E3B] hover:text-white transition-colors"
            >
              Login
            </button>
            <button
              onClick={() => navigate('/enquiry')}
              className="px-5 py-2 bg-[#D4AF37] text-white rounded-lg hover:bg-[#c49d2e] transition-colors flex items-center gap-2"
            >
              <Phone className="w-4 h-4" />
              Enquiry
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-[#1F5E3B]"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 space-y-3 border-t border-gray-200 pt-4">
            {menuItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 text-gray-700 hover:text-[#1F5E3B] transition-colors font-medium"
              >
                {item.label}
              </Link>
            ))}
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                navigate('/login');
              }}
              className="w-full px-5 py-2 text-[#1F5E3B] border border-[#1F5E3B] rounded-lg hover:bg-[#1F5E3B] hover:text-white transition-colors"
            >
              Login
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                navigate('/enquiry');
              }}
              className="w-full px-5 py-2 bg-[#D4AF37] text-white rounded-lg hover:bg-[#c49d2e] transition-colors flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4" />
              Enquiry
            </button>
          </nav>
        )}
      </div>
    </header>
  );
}