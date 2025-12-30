import { AdminLayout } from '../../../../components/panels/AdminLayout';
import { useState } from 'react';
import { Save, Palette, Sun, Moon, Monitor, Type } from 'lucide-react';

export function AdminAppearancePage() {
  const [formData, setFormData] = useState({
    theme: 'light',
    primaryColor: '#1F5E3B',
    secondaryColor: '#D4AF37',
    accentColor: '#F8F9F4',
    contentBgColor: '#f1f3f1',
    fontFamily: 'Inter',
    headingFont: 'Poppins',
    fontSize: 'medium',
    sidebarPosition: 'left',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem('appearanceSettings', JSON.stringify(formData));
    alert('Appearance settings saved successfully!');
  };

  const colorOptions = [
    { name: 'Green', value: '#1F5E3B' },
    { name: 'Blue', value: '#2563eb' },
    { name: 'Purple', value: '#9333ea' },
    { name: 'Red', value: '#dc2626' },
    { name: 'Orange', value: '#ea580c' },
    { name: 'Teal', value: '#14b8a6' },
  ];

  return (
    <AdminLayout>
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <h1 className="text-gray-900 mb-2">Appearance Settings</h1>
          <p className="text-gray-600">Customize the look and feel of your admin panel</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-lg border border-gray-200 p-6">
          {/* Theme Selection */}
          <div className="mb-8">
            <h2 className="text-gray-900 mb-4 flex items-center gap-2">
              <Palette className="w-5 h-5 text-[#1F5E3B]" />
              Theme
            </h2>
            
            <div className="grid grid-cols-3 gap-4">
              <label className={`cursor-pointer p-4 border-2 rounded-lg transition-all ${
                formData.theme === 'light' ? 'border-[#1F5E3B] bg-[#f1f3f1]' : 'border-gray-200 hover:border-gray-300'
              }`}>
                <input
                  type="radio"
                  name="theme"
                  value="light"
                  checked={formData.theme === 'light'}
                  onChange={(e) => setFormData({ ...formData, theme: e.target.value })}
                  className="sr-only"
                />
                <div className="flex flex-col items-center gap-2">
                  <Sun className="w-8 h-8 text-gray-700" />
                  <span className="text-sm font-medium">Light</span>
                </div>
              </label>

              <label className={`cursor-pointer p-4 border-2 rounded-lg transition-all ${
                formData.theme === 'dark' ? 'border-[#1F5E3B] bg-[#f1f3f1]' : 'border-gray-200 hover:border-gray-300'
              }`}>
                <input
                  type="radio"
                  name="theme"
                  value="dark"
                  checked={formData.theme === 'dark'}
                  onChange={(e) => setFormData({ ...formData, theme: e.target.value })}
                  className="sr-only"
                />
                <div className="flex flex-col items-center gap-2">
                  <Moon className="w-8 h-8 text-gray-700" />
                  <span className="text-sm font-medium">Dark</span>
                </div>
              </label>

              <label className={`cursor-pointer p-4 border-2 rounded-lg transition-all ${
                formData.theme === 'auto' ? 'border-[#1F5E3B] bg-[#f1f3f1]' : 'border-gray-200 hover:border-gray-300'
              }`}>
                <input
                  type="radio"
                  name="theme"
                  value="auto"
                  checked={formData.theme === 'auto'}
                  onChange={(e) => setFormData({ ...formData, theme: e.target.value })}
                  className="sr-only"
                />
                <div className="flex flex-col items-center gap-2">
                  <Monitor className="w-8 h-8 text-gray-700" />
                  <span className="text-sm font-medium">Auto</span>
                </div>
              </label>
            </div>
          </div>

          {/* Color Scheme */}
          <div className="mb-8">
            <h2 className="text-gray-900 mb-4">Color Scheme</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Primary Color
                </label>
                <div className="grid grid-cols-6 gap-3">
                  {colorOptions.map((color) => (
                    <label
                      key={color.value}
                      className={`cursor-pointer relative ${
                        formData.primaryColor === color.value ? 'ring-2 ring-offset-2 ring-gray-900' : ''
                      }`}
                    >
                      <input
                        type="radio"
                        name="primaryColor"
                        value={color.value}
                        checked={formData.primaryColor === color.value}
                        onChange={(e) => setFormData({ ...formData, primaryColor: e.target.value })}
                        className="sr-only"
                      />
                      <div
                        className="w-12 h-12 rounded-lg border border-gray-200"
                        style={{ backgroundColor: color.value }}
                        title={color.name}
                      />
                    </label>
                  ))}
                </div>
                <div className="mt-2">
                  <input
                    type="color"
                    value={formData.primaryColor}
                    onChange={(e) => setFormData({ ...formData, primaryColor: e.target.value })}
                    className="w-20 h-10 border border-gray-300 rounded cursor-pointer"
                  />
                  <span className="ml-3 text-sm text-gray-600">{formData.primaryColor}</span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Secondary Color (Gold/Accent)
                </label>
                <input
                  type="color"
                  value={formData.secondaryColor}
                  onChange={(e) => setFormData({ ...formData, secondaryColor: e.target.value })}
                  className="w-20 h-10 border border-gray-300 rounded cursor-pointer"
                />
                <span className="ml-3 text-sm text-gray-600">{formData.secondaryColor}</span>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Background Color
                </label>
                <input
                  type="color"
                  value={formData.accentColor}
                  onChange={(e) => setFormData({ ...formData, accentColor: e.target.value })}
                  className="w-20 h-10 border border-gray-300 rounded cursor-pointer"
                />
                <span className="ml-3 text-sm text-gray-600">{formData.accentColor}</span>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Content Area Background
                </label>
                <input
                  type="color"
                  value={formData.contentBgColor}
                  onChange={(e) => setFormData({ ...formData, contentBgColor: e.target.value })}
                  className="w-20 h-10 border border-gray-300 rounded cursor-pointer"
                />
                <span className="ml-3 text-sm text-gray-600">{formData.contentBgColor}</span>
              </div>
            </div>
          </div>

          {/* Typography */}
          <div className="mb-8">
            <h2 className="text-gray-900 mb-4 flex items-center gap-2">
              <Type className="w-5 h-5 text-[#1F5E3B]" />
              Typography
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Body Font *
                </label>
                <select
                  value={formData.fontFamily}
                  onChange={(e) => setFormData({ ...formData, fontFamily: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F5E3B]"
                  required
                >
                  <option value="Inter">Inter</option>
                  <option value="Roboto">Roboto</option>
                  <option value="Open Sans">Open Sans</option>
                  <option value="Lato">Lato</option>
                  <option value="Noto Sans Telugu">Noto Sans Telugu</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Heading Font *
                </label>
                <select
                  value={formData.headingFont}
                  onChange={(e) => setFormData({ ...formData, headingFont: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F5E3B]"
                  required
                >
                  <option value="Poppins">Poppins</option>
                  <option value="Montserrat">Montserrat</option>
                  <option value="Raleway">Raleway</option>
                  <option value="Playfair Display">Playfair Display</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Font Size *
                </label>
                <select
                  value={formData.fontSize}
                  onChange={(e) => setFormData({ ...formData, fontSize: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F5E3B]"
                  required
                >
                  <option value="small">Small</option>
                  <option value="medium">Medium</option>
                  <option value="large">Large</option>
                </select>
              </div>
            </div>
          </div>

          {/* Layout Options */}
          <div className="mb-8">
            <h2 className="text-gray-900 mb-4">Layout Options</h2>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Sidebar Position *
              </label>
              <select
                value={formData.sidebarPosition}
                onChange={(e) => setFormData({ ...formData, sidebarPosition: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F5E3B]"
                required
              >
                <option value="left">Left</option>
                <option value="right">Right</option>
                <option value="top">Top (Horizontal)</option>
              </select>
            </div>
          </div>

          {/* Preview */}
          <div className="mb-8">
            <h2 className="text-gray-900 mb-4">Preview</h2>
            <div className="p-6 border-2 border-gray-200 rounded-lg" style={{ backgroundColor: formData.accentColor }}>
              <div className="bg-white rounded-lg p-6" style={{ backgroundColor: formData.contentBgColor }}>
                <h3 style={{ color: formData.primaryColor, fontFamily: formData.headingFont }}>
                  Sample Heading
                </h3>
                <p className="mt-2 text-gray-600" style={{ fontFamily: formData.fontFamily }}>
                  This is how your content will appear with the selected appearance settings.
                </p>
                <button
                  type="button"
                  className="mt-4 px-4 py-2 text-white rounded-lg"
                  style={{ backgroundColor: formData.primaryColor }}
                >
                  Primary Button
                </button>
                <button
                  type="button"
                  className="mt-4 ml-2 px-4 py-2 text-white rounded-lg"
                  style={{ backgroundColor: formData.secondaryColor }}
                >
                  Secondary Button
                </button>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
            <button
              type="button"
              onClick={() => {
                setFormData({
                  theme: 'light',
                  primaryColor: '#1F5E3B',
                  secondaryColor: '#D4AF37',
                  accentColor: '#F8F9F4',
                  contentBgColor: '#f1f3f1',
                  fontFamily: 'Inter',
                  headingFont: 'Poppins',
                  fontSize: 'medium',
                  sidebarPosition: 'left',
                });
              }}
              className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Reset to Default
            </button>
            <button
              type="submit"
              className="flex items-center gap-2 px-6 py-2 bg-[#1F5E3B] text-white rounded-lg hover:bg-[#164a2c] transition-colors"
            >
              <Save className="w-4 h-4" />
              Save Appearance
            </button>
          </div>
        </form>
      </div>
    </AdminLayout>
  );
}