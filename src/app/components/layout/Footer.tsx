import { Phone, Mail, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import logoImage from '@/assets/37e602a717567076fb8b62e5eda7c40f0c46abe3.png';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1F5E3B] text-white py-12">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center mb-4">
              <img src={logoImage} alt="Rudra Deva Agro Farm Lands" className="h-12 brightness-0 invert" />
            </div>
            <p className="text-green-100 text-sm leading-relaxed">
              Trusted investment in verified agro farm lands. Building sustainable futures through agricultural excellence.
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-white" style={{ fontFamily: "'Poppins', sans-serif" }}>Quick Links</h3>
            <ul className="space-y-2 text-green-100 text-sm">
              <li><Link to="/" className="hover:text-[#D4AF37] transition-colors">Home</Link></li>
              <li><Link to="/projects" className="hover:text-[#D4AF37] transition-colors">Projects</Link></li>
              <li><Link to="/narayana-vanam" className="hover:text-[#D4AF37] transition-colors">Narayana Vanam - 1</Link></li>
              <li><Link to="/channel-partner" className="hover:text-[#D4AF37] transition-colors">Channel Partner</Link></li>
              <li><Link to="/contact" className="hover:text-[#D4AF37] transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-white" style={{ fontFamily: "'Poppins', sans-serif" }}>Legal</h3>
            <ul className="space-y-2 text-green-100 text-sm">
              <li><Link to="/terms" className="hover:text-[#D4AF37] transition-colors">Terms & Conditions</Link></li>
              <li><Link to="/privacy-policy" className="hover:text-[#D4AF37] transition-colors">Privacy Policy</Link></li>
              <li><Link to="/refund-policy" className="hover:text-[#D4AF37] transition-colors">Refund & Cancellation</Link></li>
              <li><Link to="/disclaimer" className="hover:text-[#D4AF37] transition-colors">Disclaimer</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-white" style={{ fontFamily: "'Poppins', sans-serif" }}>Contact</h3>
            <div className="space-y-3 text-green-100 text-sm">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#D4AF37]" />
                <span>+91 888 6254 369</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#D4AF37]" />
                <span>info@rudradevaprojects.com</span>
              </div>
              <div className="flex items-start gap-2">
                <MessageCircle className="w-4 h-4 text-[#D4AF37] mt-0.5" />
                <span>Arundalpet 4/2 GGK Plaza, Guntur, Andhra Pradesh</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-green-700 pt-6 text-center text-green-100 text-sm">
          <p>&copy; {currentYear} Rudra Deva Agro Farm Lands. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}