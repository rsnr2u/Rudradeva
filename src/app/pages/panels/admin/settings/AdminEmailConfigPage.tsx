import { AdminLayout } from '../../../../components/panels/AdminLayout';
import { useState } from 'react';
import { Save, Mail, Server, Key, CheckCircle } from 'lucide-react';

export function AdminEmailConfigPage() {
  const [formData, setFormData] = useState({
    smtpHost: 'smtp.gmail.com',
    smtpPort: '587',
    smtpUsername: 'info@rudradevaagrolands.com',
    smtpPassword: '',
    smtpEncryption: 'TLS',
    fromEmail: 'noreply@rudradevaagrolands.com',
    fromName: 'Rudra Deva Agro Farm Lands',
    replyToEmail: 'support@rudradevaagrolands.com',
  });

  const [testResult, setTestResult] = useState<{ success: boolean; message: string } | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem('emailSettings', JSON.stringify(formData));
    alert('Email configuration saved successfully!');
  };

  const handleTestEmail = () => {
    // Simulate sending test email
    setTestResult({
      success: true,
      message: 'Test email sent successfully to ' + formData.smtpUsername
    });
    setTimeout(() => setTestResult(null), 5000);
  };

  return (
    <AdminLayout>
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <h1 className="text-gray-900 mb-2">Email Configuration</h1>
          <p className="text-gray-600">Configure SMTP settings for sending emails</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-lg border border-gray-200 p-6">
          {/* SMTP Settings */}
          <div className="mb-8">
            <h2 className="text-gray-900 mb-4 flex items-center gap-2">
              <Server className="w-5 h-5 text-[#1F5E3B]" />
              SMTP Server Settings
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  SMTP Host *
                </label>
                <input
                  type="text"
                  value={formData.smtpHost}
                  onChange={(e) => setFormData({ ...formData, smtpHost: e.target.value })}
                  placeholder="smtp.gmail.com"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F5E3B]"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  SMTP Port *
                </label>
                <input
                  type="text"
                  value={formData.smtpPort}
                  onChange={(e) => setFormData({ ...formData, smtpPort: e.target.value })}
                  placeholder="587"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F5E3B]"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  SMTP Username *
                </label>
                <input
                  type="text"
                  value={formData.smtpUsername}
                  onChange={(e) => setFormData({ ...formData, smtpUsername: e.target.value })}
                  placeholder="your-email@example.com"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F5E3B]"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  SMTP Password *
                </label>
                <input
                  type="password"
                  value={formData.smtpPassword}
                  onChange={(e) => setFormData({ ...formData, smtpPassword: e.target.value })}
                  placeholder="Enter password"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F5E3B]"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Encryption Type *
                </label>
                <select
                  value={formData.smtpEncryption}
                  onChange={(e) => setFormData({ ...formData, smtpEncryption: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F5E3B]"
                  required
                >
                  <option value="TLS">TLS</option>
                  <option value="SSL">SSL</option>
                  <option value="None">None</option>
                </select>
              </div>
            </div>
          </div>

          {/* Email Headers */}
          <div className="mb-8">
            <h2 className="text-gray-900 mb-4 flex items-center gap-2">
              <Mail className="w-5 h-5 text-[#1F5E3B]" />
              Email Headers
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  From Email *
                </label>
                <input
                  type="email"
                  value={formData.fromEmail}
                  onChange={(e) => setFormData({ ...formData, fromEmail: e.target.value })}
                  placeholder="noreply@example.com"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F5E3B]"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  From Name *
                </label>
                <input
                  type="text"
                  value={formData.fromName}
                  onChange={(e) => setFormData({ ...formData, fromName: e.target.value })}
                  placeholder="Your Company Name"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F5E3B]"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Reply-To Email *
                </label>
                <input
                  type="email"
                  value={formData.replyToEmail}
                  onChange={(e) => setFormData({ ...formData, replyToEmail: e.target.value })}
                  placeholder="support@example.com"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F5E3B]"
                  required
                />
              </div>
            </div>
          </div>

          {/* Test Connection */}
          <div className="mb-8">
            <h2 className="text-gray-900 mb-4 flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-[#1F5E3B]" />
              Test Connection
            </h2>
            
            <div className="bg-[#f1f3f1] p-4 rounded-lg">
              <p className="text-sm text-gray-600 mb-3">
                Send a test email to verify your SMTP configuration is working correctly.
              </p>
              <button
                type="button"
                onClick={handleTestEmail}
                className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Send Test Email
              </button>

              {testResult && (
                <div className={`mt-3 p-3 rounded-lg ${
                  testResult.success 
                    ? 'bg-green-50 border border-green-200 text-green-800' 
                    : 'bg-red-50 border border-red-200 text-red-800'
                }`}>
                  {testResult.message}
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
              Save Configuration
            </button>
          </div>
        </form>
      </div>
    </AdminLayout>
  );
}