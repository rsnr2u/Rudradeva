import { useState } from 'react';
import { Lock, Eye, EyeOff, CheckCircle, AlertCircle } from 'lucide-react';

interface ChangePasswordSectionProps {
  userRole: 'admin' | 'channel-partner';
}

export function ChangePasswordSection({ userRole }: ChangePasswordSectionProps) {
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setPasswordForm(prev => ({ ...prev, [name]: value }));
    // Clear message when user starts typing
    if (message) setMessage(null);
  };

  const validatePassword = (): string | null => {
    if (!passwordForm.currentPassword) {
      return 'Please enter your current password';
    }
    if (!passwordForm.newPassword) {
      return 'Please enter a new password';
    }
    if (passwordForm.newPassword.length < 8) {
      return 'New password must be at least 8 characters long';
    }
    if (passwordForm.newPassword === passwordForm.currentPassword) {
      return 'New password must be different from current password';
    }
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      return 'Passwords do not match';
    }
    return null;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const error = validatePassword();
    if (error) {
      setMessage({ type: 'error', text: error });
      return;
    }

    // In a real app, this would make an API call to change the password
    // For demo purposes, we'll just show a success message
    
    // Simulate password verification (in real app, this would be done on server)
    const storedPassword = localStorage.getItem(`${userRole}_password`);
    if (storedPassword && storedPassword !== passwordForm.currentPassword) {
      setMessage({ type: 'error', text: 'Current password is incorrect' });
      return;
    }

    // Save new password to localStorage (in real app, this would be sent to server)
    localStorage.setItem(`${userRole}_password`, passwordForm.newPassword);
    
    setMessage({ type: 'success', text: 'Password changed successfully!' });
    
    // Clear form
    setPasswordForm({
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center gap-3 mb-4">
        <Lock className="w-6 h-6 text-[#1F5E3B]" />
        <h2 className="text-lg font-semibold text-[#1F5E3B]">Change Password</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {message && (
          <div className={`p-4 rounded-lg flex items-start gap-3 ${
            message.type === 'success' 
              ? 'bg-green-50 border border-green-200' 
              : 'bg-red-50 border border-red-200'
          }`}>
            {message.type === 'success' ? (
              <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
            ) : (
              <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
            )}
            <p className={`text-sm ${
              message.type === 'success' ? 'text-green-800' : 'text-red-800'
            }`}>
              {message.text}
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Current Password */}
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Current Password <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <input
                type={showCurrentPassword ? 'text' : 'password'}
                name="currentPassword"
                value={passwordForm.currentPassword}
                onChange={handlePasswordChange}
                required
                className="w-full px-4 py-2 pr-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent"
                placeholder="Enter your current password"
              />
              <button
                type="button"
                onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
              >
                {showCurrentPassword ? (
                  <EyeOff className="w-5 h-5" />
                ) : (
                  <Eye className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>

          {/* New Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              New Password <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <input
                type={showNewPassword ? 'text' : 'password'}
                name="newPassword"
                value={passwordForm.newPassword}
                onChange={handlePasswordChange}
                required
                className="w-full px-4 py-2 pr-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent"
                placeholder="Enter new password"
              />
              <button
                type="button"
                onClick={() => setShowNewPassword(!showNewPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
              >
                {showNewPassword ? (
                  <EyeOff className="w-5 h-5" />
                ) : (
                  <Eye className="w-5 h-5" />
                )}
              </button>
            </div>
            <p className="text-xs text-gray-500 mt-1">Minimum 8 characters</p>
          </div>

          {/* Confirm New Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Confirm New Password <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <input
                type={showConfirmPassword ? 'text' : 'password'}
                name="confirmPassword"
                value={passwordForm.confirmPassword}
                onChange={handlePasswordChange}
                required
                className="w-full px-4 py-2 pr-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent"
                placeholder="Confirm new password"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
              >
                {showConfirmPassword ? (
                  <EyeOff className="w-5 h-5" />
                ) : (
                  <Eye className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Password Requirements */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-sm font-medium text-blue-900 mb-2">Password Requirements:</p>
          <ul className="text-sm text-blue-800 space-y-1">
            <li className="flex items-center gap-2">
              <span className={passwordForm.newPassword.length >= 8 ? 'text-green-600' : 'text-blue-600'}>
                {passwordForm.newPassword.length >= 8 ? '✓' : '•'}
              </span>
              At least 8 characters long
            </li>
            <li className="flex items-center gap-2">
              <span className={passwordForm.newPassword && passwordForm.newPassword !== passwordForm.currentPassword ? 'text-green-600' : 'text-blue-600'}>
                {passwordForm.newPassword && passwordForm.newPassword !== passwordForm.currentPassword ? '✓' : '•'}
              </span>
              Different from current password
            </li>
            <li className="flex items-center gap-2">
              <span className={passwordForm.newPassword && passwordForm.confirmPassword && passwordForm.newPassword === passwordForm.confirmPassword ? 'text-green-600' : 'text-blue-600'}>
                {passwordForm.newPassword && passwordForm.confirmPassword && passwordForm.newPassword === passwordForm.confirmPassword ? '✓' : '•'}
              </span>
              Passwords match
            </li>
          </ul>
        </div>

        {/* Submit Button */}
        <div className="flex justify-start pt-2">
          <button
            type="submit"
            className="flex items-center gap-2 px-6 py-2 bg-[#1F5E3B] hover:bg-[#164a2e] text-white rounded-lg transition-colors"
          >
            <Lock className="w-4 h-4" />
            Update Password
          </button>
        </div>
      </form>
    </div>
  );
}
