import { AdminLayout } from '../../../../components/panels/AdminLayout';
import { useState } from 'react';
import { Save, Shield, Lock, Key, AlertTriangle, CheckCircle } from 'lucide-react';
import { ChangePasswordSection } from '../../../../components/panels/ChangePasswordSection';

export function AdminSecurityPage() {
  const [formData, setFormData] = useState({
    twoFactorAuth: false,
    sessionTimeout: '30',
    passwordExpiry: '90',
    loginAttempts: '5',
    ipWhitelist: false,
    allowedIPs: '',
    forceHttps: true,
    securityQuestions: true,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem('securitySettings', JSON.stringify(formData));
    alert('Security settings saved successfully!');
  };

  const handleToggle = (field: keyof typeof formData) => {
    setFormData({ ...formData, [field]: !formData[field] });
  };

  return (
    <AdminLayout>
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <h1 className="text-gray-900 mb-2">Security Settings</h1>
          <p className="text-gray-600">Manage your account security and access controls</p>
        </div>

        {/* Change Password */}
        <div className="mb-6">
          <ChangePasswordSection userRole="admin" />
        </div>

        {/* Security Settings Form */}
        <form onSubmit={handleSubmit} className="bg-white rounded-lg border border-gray-200 p-6">
          {/* Authentication */}
          <div className="mb-8">
            <h2 className="text-gray-900 mb-4 flex items-center gap-2">
              <Key className="w-5 h-5 text-[#1F5E3B]" />
              Authentication
            </h2>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-[#f1f3f1] rounded-lg">
                <div>
                  <div className="font-medium text-gray-900">Two-Factor Authentication</div>
                  <div className="text-sm text-gray-600">Add an extra layer of security to your account</div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.twoFactorAuth}
                    onChange={() => handleToggle('twoFactorAuth')}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-[#1F5E3B]/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#1F5E3B]"></div>
                </label>
              </div>

              <div className="flex items-center justify-between p-4 bg-[#f1f3f1] rounded-lg">
                <div>
                  <div className="font-medium text-gray-900">Security Questions</div>
                  <div className="text-sm text-gray-600">Require security questions for password reset</div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.securityQuestions}
                    onChange={() => handleToggle('securityQuestions')}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-[#1F5E3B]/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#1F5E3B]"></div>
                </label>
              </div>
            </div>
          </div>

          {/* Session Management */}
          <div className="mb-8">
            <h2 className="text-gray-900 mb-4 flex items-center gap-2">
              <Shield className="w-5 h-5 text-[#1F5E3B]" />
              Session Management
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Session Timeout (minutes) *
                </label>
                <input
                  type="number"
                  value={formData.sessionTimeout}
                  onChange={(e) => setFormData({ ...formData, sessionTimeout: e.target.value })}
                  min="5"
                  max="120"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F5E3B]"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Password Expiry (days) *
                </label>
                <input
                  type="number"
                  value={formData.passwordExpiry}
                  onChange={(e) => setFormData({ ...formData, passwordExpiry: e.target.value })}
                  min="30"
                  max="365"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F5E3B]"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Max Login Attempts *
                </label>
                <input
                  type="number"
                  value={formData.loginAttempts}
                  onChange={(e) => setFormData({ ...formData, loginAttempts: e.target.value })}
                  min="3"
                  max="10"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F5E3B]"
                  required
                />
              </div>
            </div>
          </div>

          {/* Access Control */}
          <div className="mb-8">
            <h2 className="text-gray-900 mb-4">Access Control</h2>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-[#f1f3f1] rounded-lg">
                <div>
                  <div className="font-medium text-gray-900">Force HTTPS</div>
                  <div className="text-sm text-gray-600">Require secure HTTPS connections</div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.forceHttps}
                    onChange={() => handleToggle('forceHttps')}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-[#1F5E3B]/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#1F5E3B]"></div>
                </label>
              </div>

              <div className="flex items-center justify-between p-4 bg-[#f1f3f1] rounded-lg">
                <div>
                  <div className="font-medium text-gray-900">IP Whitelist</div>
                  <div className="text-sm text-gray-600">Restrict access to specific IP addresses</div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.ipWhitelist}
                    onChange={() => handleToggle('ipWhitelist')}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-[#1F5E3B]/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#1F5E3B]"></div>
                </label>
              </div>

              {formData.ipWhitelist && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Allowed IP Addresses (one per line)
                  </label>
                  <textarea
                    value={formData.allowedIPs}
                    onChange={(e) => setFormData({ ...formData, allowedIPs: e.target.value })}
                    placeholder="192.168.1.1&#10;10.0.0.1"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F5E3B]"
                    rows={4}
                  />
                </div>
              )}
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
            <button
              type="submit"
              className="flex items-center gap-2 px-6 py-2 bg-[#1F5E3B] text-white rounded-lg hover:bg-[#164a2c] transition-colors"
            >
              <Save className="w-4 h-4" />
              Save Security Settings
            </button>
          </div>
        </form>
      </div>
    </AdminLayout>
  );
}