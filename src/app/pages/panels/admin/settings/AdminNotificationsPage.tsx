import { AdminLayout } from '../../../../components/panels/AdminLayout';
import { useState } from 'react';
import { Save, Bell, Mail, MessageSquare, Users } from 'lucide-react';

export function AdminNotificationsPage() {
  const [formData, setFormData] = useState({
    emailNotifications: true,
    enquiryNotifications: true,
    newLeadNotifications: true,
    commissionNotifications: true,
    customerNotifications: true,
    blogCommentNotifications: false,
    systemUpdates: true,
    weeklyReports: true,
    monthlyReports: true,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem('notificationSettings', JSON.stringify(formData));
    alert('Notification settings saved successfully!');
  };

  const handleToggle = (field: keyof typeof formData) => {
    setFormData({ ...formData, [field]: !formData[field] });
  };

  return (
    <AdminLayout>
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <h1 className="text-gray-900 mb-2">Notification Settings</h1>
          <p className="text-gray-600">Manage how and when you receive notifications</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-lg border border-gray-200 p-6">
          {/* Email Notifications */}
          <div className="mb-8">
            <h2 className="text-gray-900 mb-4 flex items-center gap-2">
              <Mail className="w-5 h-5 text-[#1F5E3B]" />
              Email Notifications
            </h2>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-[#f1f3f1] rounded-lg">
                <div>
                  <div className="font-medium text-gray-900">Enable Email Notifications</div>
                  <div className="text-sm text-gray-600">Receive notifications via email</div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.emailNotifications}
                    onChange={() => handleToggle('emailNotifications')}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-[#1F5E3B]/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#1F5E3B]"></div>
                </label>
              </div>
            </div>
          </div>

          {/* Business Notifications */}
          <div className="mb-8">
            <h2 className="text-gray-900 mb-4 flex items-center gap-2">
              <Bell className="w-5 h-5 text-[#1F5E3B]" />
              Business Notifications
            </h2>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-[#f1f3f1] rounded-lg">
                <div>
                  <div className="font-medium text-gray-900">New Enquiries</div>
                  <div className="text-sm text-gray-600">Get notified when a new enquiry is submitted</div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.enquiryNotifications}
                    onChange={() => handleToggle('enquiryNotifications')}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-[#1F5E3B]/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#1F5E3B]"></div>
                </label>
              </div>

              <div className="flex items-center justify-between p-4 bg-[#f1f3f1] rounded-lg">
                <div>
                  <div className="font-medium text-gray-900">New Leads</div>
                  <div className="text-sm text-gray-600">Get notified when a new lead is added</div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.newLeadNotifications}
                    onChange={() => handleToggle('newLeadNotifications')}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-[#1F5E3B]/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#1F5E3B]"></div>
                </label>
              </div>

              <div className="flex items-center justify-between p-4 bg-[#f1f3f1] rounded-lg">
                <div>
                  <div className="font-medium text-gray-900">Commission Updates</div>
                  <div className="text-sm text-gray-600">Get notified about commission changes</div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.commissionNotifications}
                    onChange={() => handleToggle('commissionNotifications')}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-[#1F5E3B]/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#1F5E3B]"></div>
                </label>
              </div>

              <div className="flex items-center justify-between p-4 bg-[#f1f3f1] rounded-lg">
                <div>
                  <div className="font-medium text-gray-900">New Customers</div>
                  <div className="text-sm text-gray-600">Get notified when a new customer is added</div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.customerNotifications}
                    onChange={() => handleToggle('customerNotifications')}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-[#1F5E3B]/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#1F5E3B]"></div>
                </label>
              </div>

              <div className="flex items-center justify-between p-4 bg-[#f1f3f1] rounded-lg">
                <div>
                  <div className="font-medium text-gray-900">Blog Comments</div>
                  <div className="text-sm text-gray-600">Get notified about new blog comments</div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.blogCommentNotifications}
                    onChange={() => handleToggle('blogCommentNotifications')}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-[#1F5E3B]/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#1F5E3B]"></div>
                </label>
              </div>
            </div>
          </div>

          {/* System & Reports */}
          <div className="mb-8">
            <h2 className="text-gray-900 mb-4 flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-[#1F5E3B]" />
              System & Reports
            </h2>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-[#f1f3f1] rounded-lg">
                <div>
                  <div className="font-medium text-gray-900">System Updates</div>
                  <div className="text-sm text-gray-600">Get notified about system updates and maintenance</div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.systemUpdates}
                    onChange={() => handleToggle('systemUpdates')}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-[#1F5E3B]/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#1F5E3B]"></div>
                </label>
              </div>

              <div className="flex items-center justify-between p-4 bg-[#f1f3f1] rounded-lg">
                <div>
                  <div className="font-medium text-gray-900">Weekly Reports</div>
                  <div className="text-sm text-gray-600">Receive weekly performance reports</div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.weeklyReports}
                    onChange={() => handleToggle('weeklyReports')}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-[#1F5E3B]/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#1F5E3B]"></div>
                </label>
              </div>

              <div className="flex items-center justify-between p-4 bg-[#f1f3f1] rounded-lg">
                <div>
                  <div className="font-medium text-gray-900">Monthly Reports</div>
                  <div className="text-sm text-gray-600">Receive monthly performance reports</div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.monthlyReports}
                    onChange={() => handleToggle('monthlyReports')}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-[#1F5E3B]/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#1F5E3B]"></div>
                </label>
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