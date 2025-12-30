import { AdminLayout } from '../../../../components/panels/AdminLayout';
import { useState, useEffect } from 'react';
import { Save, Globe, MapPin, Phone, Mail, Users } from 'lucide-react';

export function AdminGeneralSettingsPage() {
  const [formData, setFormData] = useState({
    siteName: 'Rudradeva Agro Lands',
    phone: '+91 1234567890',
    email: 'info@rudradevaagrolands.com',
    timezone: 'Asia/Kolkata',
    dateFormat: 'DD/MM/YYYY',
    currency: 'INR',
    channelPartnerCodePrefix: 'RD',
  });

  // Load saved settings on mount
  useEffect(() => {
    const savedSettings = localStorage.getItem('generalSettings');
    if (savedSettings) {
      try {
        const parsed = JSON.parse(savedSettings);
        setFormData(prev => ({ ...prev, ...parsed }));
      } catch (error) {
        console.error('Error loading settings:', error);
      }
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Save to localStorage
    localStorage.setItem('generalSettings', JSON.stringify(formData));
    alert('General settings saved successfully!');
  };

  return (
    <AdminLayout>
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <h1 className="text-gray-900 mb-2">General Settings</h1>
          <p className="text-gray-600">Manage your website's general settings and configurations</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-lg border border-gray-200 p-6">
          {/* Site Information */}
          <div className="mb-8">
            <h2 className="text-gray-900 mb-4 flex items-center gap-2">
              <Globe className="w-5 h-5 text-[#1F5E3B]" />
              Site Information
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Site Name *
                </label>
                <input
                  type="text"
                  value={formData.siteName}
                  onChange={(e) => setFormData({ ...formData, siteName: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F5E3B]"
                  required
                />
              </div>
            </div>
          </div>

          {/* Regional Settings */}
          <div className="mb-8">
            <h2 className="text-gray-900 mb-4">Regional Settings</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Timezone *
                </label>
                <select
                  value={formData.timezone}
                  onChange={(e) => setFormData({ ...formData, timezone: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F5E3B]"
                  required
                >
                  <option value="Asia/Kolkata">Asia/Kolkata (IST)</option>
                  <option value="America/New_York">America/New_York (EST)</option>
                  <option value="Europe/London">Europe/London (GMT)</option>
                  <option value="Asia/Dubai">Asia/Dubai (GST)</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Date Format *
                </label>
                <select
                  value={formData.dateFormat}
                  onChange={(e) => setFormData({ ...formData, dateFormat: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F5E3B]"
                  required
                >
                  <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                  <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                  <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Currency *
                </label>
                <select
                  value={formData.currency}
                  onChange={(e) => setFormData({ ...formData, currency: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F5E3B]"
                  required
                >
                  <option value="INR">INR (₹)</option>
                  <option value="USD">USD ($)</option>
                  <option value="EUR">EUR (€)</option>
                  <option value="GBP">GBP (£)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Channel Partner Settings */}
          <div className="mb-8">
            <h2 className="text-gray-900 mb-4 flex items-center gap-2">
              <Users className="w-5 h-5 text-[#1F5E3B]" />
              Channel Partner Settings
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Channel Partner Code Prefix *
                </label>
                <input
                  type="text"
                  value={formData.channelPartnerCodePrefix}
                  onChange={(e) => setFormData({ ...formData, channelPartnerCodePrefix: e.target.value })}
                  placeholder="RD"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F5E3B]"
                  required
                />
                <p className="mt-1 text-xs text-gray-500">
                  Partner codes use: <strong>Prefix + Date of Birth (DDMMYYYY)</strong>
                </p>
                <p className="mt-1 text-xs text-gray-600 bg-green-50 border border-green-200 rounded p-2">
                  <strong>Example:</strong> Prefix "RD" + DOB "15/05/1985" = <span className="font-bold text-[#1F5E3B]">RD15051985</span>
                </p>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
            <button
              type="submit"
              className="flex items-center gap-2 px-6 py-2 bg-[#1F5E3B] text-white rounded-lg hover:bg-[#164a2c] transition-colors"
            >
              <Save className="w-4 h-4" />
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </AdminLayout>
  );
}