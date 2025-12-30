import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogIn, User, Lock, AlertCircle, ArrowLeft } from 'lucide-react';
import logoImage from '@/assets/37e602a717567076fb8b62e5eda7c40f0c46abe3.png';
import { mockUsers, mockAgents } from '../../../data/mockData';

export function PanelLoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Simulate loading
    setTimeout(() => {
      // Check admin login
      const admin = mockUsers.find(
        (user) => user.email === email && user.password === password && user.role === 'admin'
      );

      if (admin) {
        localStorage.setItem('userRole', 'admin');
        localStorage.setItem('userId', admin.id);
        navigate('/admin/dashboard');
        return;
      }

      // Check channel partner login
      const partner = mockAgents.find(
        (a) => a.email === email && a.password === password && a.role === 'agent'
      );

      if (partner) {
        localStorage.setItem('userRole', 'channel-partner');
        localStorage.setItem('userId', partner.id);
        navigate('/channel-partner/dashboard');
        return;
      }

      setError('Invalid email or password');
      setIsLoading(false);
    }, 500);
  };

  const handleDemoLogin = (role: 'admin' | 'channel-partner') => {
    if (role === 'admin') {
      setEmail('admin@rudradevaagro.com');
      setPassword('admin123');
    } else {
      setEmail('agent1@rudradevaagro.com');
      setPassword('agent123');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1F5E3B] to-[#164a2e] flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo and Title */}
        <div className="text-center mb-6">
          <div className="inline-block bg-white p-4 rounded-2xl shadow-lg mb-4">
            <img src={logoImage} alt="Rudra Deva Agro Farm Lands" className="h-16" />
          </div>
          <h1 className="text-white mb-2">Panel Login</h1>
          <p className="text-green-100">Access your admin or channel partner panel</p>
        </div>

        {/* Login Card */}
        <div className="bg-white rounded-2xl shadow-2xl p-6">
          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2 text-red-700">
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              <span className="text-sm">{error}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <User className="w-4 h-4 inline mr-1" />
                Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent"
                placeholder="Enter your email"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Lock className="w-4 h-4 inline mr-1" />
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent"
                placeholder="Enter your password"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-[#1F5E3B] hover:bg-[#164a2e] text-white rounded-lg transition-colors font-medium disabled:opacity-50"
            >
              {isLoading ? (
                <span>Logging in...</span>
              ) : (
                <>
                  <LogIn className="w-5 h-5" />
                  Login
                </>
              )}
            </button>
          </form>

          {/* Demo Login Buttons */}
          <div className="mt-6 pt-6 border-t border-gray-200">
            <p className="text-sm text-gray-600 mb-3 text-center">Demo Login</p>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => handleDemoLogin('admin')}
                className="px-4 py-2 bg-[#D4AF37] hover:bg-[#c49d2e] text-white rounded-lg transition-colors text-sm font-medium"
              >
                Admin Demo
              </button>
              <button
                onClick={() => handleDemoLogin('channel-partner')}
                className="px-4 py-2 bg-[#D4AF37] hover:bg-[#c49d2e] text-white rounded-lg transition-colors text-sm font-medium"
              >
                Channel Partner Demo
              </button>
            </div>
          </div>

          {/* Credentials Info */}
          <div className="mt-4 p-3 bg-[#f1f3f1] rounded-lg">
            <p className="text-xs text-gray-600 mb-2 font-medium">Demo Credentials:</p>
            <div className="space-y-1 text-xs text-gray-600">
              <p><strong>Admin:</strong> admin@rudradevaagro.com / admin123</p>
              <p><strong>Channel Partner:</strong> agent1@rudradevaagro.com / agent123</p>
            </div>
          </div>
        </div>

        {/* Back to Website */}
        <div className="text-center mt-6">
          <button
            onClick={() => navigate('/')}
            className="text-white hover:text-[#D4AF37] transition-colors text-sm"
          >
            <ArrowLeft className="w-4 h-4 inline mr-1" />
            Back to Website
          </button>
        </div>
      </div>
    </div>
  );
}