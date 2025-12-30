import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { ChannelPartnerLayout } from '../../../components/panels/ChannelPartnerLayout';
import { User, Mail, Phone, Building2, Save, Calendar, MapPin, CreditCard, Upload, Users, Lock, Eye, EyeOff, CheckCircle, AlertCircle } from 'lucide-react';
import { channelPartnerService } from '../../../../data/services';
import { ChannelPartner } from '../../../../data/types';
import { ChangePasswordSection } from '../../../components/panels/ChangePasswordSection';

export function ChannelPartnerProfilePage() {
  const [profile, setProfile] = useState<ChannelPartner | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    experience: '',
    image: '',
    fatherHusbandName: '',
    dateOfBirth: '',
    age: '',
    gender: '' as ChannelPartner['gender'],
    communicationAddress: '',
    permanentAddress: '',
    
    // Sponsor Information
    sponsorName: '',
    designation: '',
    
    // Bank Particulars
    bankName: '',
    accountNumber: '',
    branch: '',
    ifscCode: '',
    
    // Nominee Particulars
    nomineeName: '',
    nomineeRelation: '',
    nomineeDOB: '',
    nomineeBankName: '',
    nomineeAccountNumber: '',
    nomineeBranch: '',
    nomineeIfscCode: '',
  });

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = () => {
    // In a real app, this would fetch the logged-in user's profile
    // For demo, we'll use the first active partner
    const partners = channelPartnerService.getAll();
    const activePartner = partners.find(p => p.status === 'active') || partners[0];
    
    if (activePartner) {
      setProfile(activePartner);
      setFormData({
        name: activePartner.name,
        email: activePartner.email,
        phone: activePartner.phone,
        company: activePartner.company,
        experience: activePartner.experience,
        image: activePartner.image || '',
        fatherHusbandName: activePartner.fatherHusbandName || '',
        dateOfBirth: activePartner.dateOfBirth || '',
        age: activePartner.age || '',
        gender: activePartner.gender || '',
        communicationAddress: activePartner.communicationAddress || '',
        permanentAddress: activePartner.permanentAddress || '',
        sponsorName: activePartner.sponsorName || '',
        designation: activePartner.designation || '',
        bankName: activePartner.bankName || '',
        accountNumber: activePartner.accountNumber || '',
        branch: activePartner.branch || '',
        ifscCode: activePartner.ifscCode || '',
        nomineeName: activePartner.nomineeName || '',
        nomineeRelation: activePartner.nomineeRelation || '',
        nomineeDOB: activePartner.nomineeDOB || '',
        nomineeBankName: activePartner.nomineeBankName || '',
        nomineeAccountNumber: activePartner.nomineeAccountNumber || '',
        nomineeBranch: activePartner.nomineeBranch || '',
        nomineeIfscCode: activePartner.nomineeIfscCode || '',
      });
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, image: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (profile) {
      channelPartnerService.update(profile.id, formData);
      loadProfile();
      setIsEditing(false);
    }
  };

  if (!profile) {
    return (
      <ChannelPartnerLayout>
        <div className="max-w-7xl mx-auto">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
            <p className="text-gray-500">No profile found. Please contact administrator.</p>
          </div>
        </div>
      </ChannelPartnerLayout>
    );
  }

  return (
    <ChannelPartnerLayout>
      <Helmet>
        <title>My Profile - Channel Partner Panel | Rudra Deva Agro Farmlands</title>
        <meta name="description" content="View and manage your channel partner profile information" />
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-[#1F5E3B] mb-2">My Profile</h1>
            <p className="text-gray-600">Manage your profile information</p>
          </div>
          {!isEditing && (
            <button
              onClick={() => setIsEditing(true)}
              className="px-4 py-2 bg-[#1F5E3B] hover:bg-[#164a2e] text-white rounded-lg transition-colors"
            >
              Edit Profile
            </button>
          )}
        </div>

        {isEditing ? (
          /* Edit Mode */
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Profile Photo */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-[#1F5E3B] mb-4">Profile Photo</h2>
              <div className="flex flex-col md:flex-row gap-6">
                {/* Image Preview */}
                <div className="flex-shrink-0">
                  <div className="w-32 h-32 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center overflow-hidden bg-gray-50">
                    {formData.image ? (
                      <img
                        src={formData.image}
                        alt="Profile preview"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <User className="w-12 h-12 text-gray-400" />
                    )}
                  </div>
                </div>

                {/* Upload Button */}
                <div className="flex-1">
                  <label className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors w-fit">
                    <Upload className="w-4 h-4 text-gray-600" />
                    <span className="text-sm text-gray-700">Choose Photo</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      className="hidden"
                    />
                  </label>
                  <p className="text-sm text-gray-500 mt-2">
                    Upload a passport-size photo. Recommended size: 400x400px. Max 5MB.
                  </p>
                  {formData.image && (
                    <button
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, image: '' }))}
                      className="text-sm text-red-600 hover:text-red-700 mt-2"
                    >
                      Remove Photo
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Personal Information */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-[#1F5E3B] mb-4">Personal Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="lg:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Mobile
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent"
                  />
                </div>

                <div className="lg:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Father's / Husband's Name
                  </label>
                  <input
                    type="text"
                    name="fatherHusbandName"
                    value={formData.fatherHusbandName}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Date of Birth
                  </label>
                  <input
                    type="date"
                    name="dateOfBirth"
                    value={formData.dateOfBirth}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Age
                  </label>
                  <input
                    type="text"
                    name="age"
                    value={formData.age}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Gender (Male/Female)
                  </label>
                  <select
                    name="gender"
                    value={formData.gender}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent"
                  >
                    <option value="">Select Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                  </select>
                </div>

                <div className="lg:col-span-3">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent"
                  />
                </div>

                <div className="lg:col-span-3">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Communication Address
                  </label>
                  <textarea
                    name="communicationAddress"
                    value={formData.communicationAddress}
                    onChange={handleChange}
                    rows={2}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent"
                  />
                </div>

                <div className="lg:col-span-3">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Permanent Address
                  </label>
                  <textarea
                    name="permanentAddress"
                    value={formData.permanentAddress}
                    onChange={handleChange}
                    rows={2}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Company / Experience
                  </label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Experience
                  </label>
                  <input
                    type="text"
                    name="experience"
                    value={formData.experience}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent"
                  />
                </div>
              </div>
            </div>

            {/* Sponsor Information */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-[#1F5E3B] mb-4">Sponsor Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Sponsor's Name
                  </label>
                  <input
                    type="text"
                    name="sponsorName"
                    value={formData.sponsorName}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Designation
                  </label>
                  <input
                    type="text"
                    name="designation"
                    value={formData.designation}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent"
                  />
                </div>
              </div>
            </div>

            {/* Bank Particulars */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-[#1F5E3B] mb-4">Bank Particulars</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Bank Name
                  </label>
                  <input
                    type="text"
                    name="bankName"
                    value={formData.bankName}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    A/C No
                  </label>
                  <input
                    type="text"
                    name="accountNumber"
                    value={formData.accountNumber}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Branch
                  </label>
                  <input
                    type="text"
                    name="branch"
                    value={formData.branch}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    IFSC
                  </label>
                  <input
                    type="text"
                    name="ifscCode"
                    value={formData.ifscCode}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent"
                  />
                </div>
              </div>
            </div>

            {/* Nominee Particulars */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-[#1F5E3B] mb-4">Nominee Particulars</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nominee's Name
                  </label>
                  <input
                    type="text"
                    name="nomineeName"
                    value={formData.nomineeName}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Relation
                  </label>
                  <input
                    type="text"
                    name="nomineeRelation"
                    value={formData.nomineeRelation}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    DOB
                  </label>
                  <input
                    type="date"
                    name="nomineeDOB"
                    value={formData.nomineeDOB}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Bank Name
                  </label>
                  <input
                    type="text"
                    name="nomineeBankName"
                    value={formData.nomineeBankName}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    A/C No
                  </label>
                  <input
                    type="text"
                    name="nomineeAccountNumber"
                    value={formData.nomineeAccountNumber}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Branch
                  </label>
                  <input
                    type="text"
                    name="nomineeBranch"
                    value={formData.nomineeBranch}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent"
                  />
                </div>

                <div className="lg:col-span-3">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    IFSC
                  </label>
                  <input
                    type="text"
                    name="nomineeIfscCode"
                    value={formData.nomineeIfscCode}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent"
                  />
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex gap-3">
                <button
                  type="submit"
                  className="flex items-center gap-2 px-6 py-2 bg-[#1F5E3B] hover:bg-[#164a2e] text-white rounded-lg transition-colors"
                >
                  <Save className="w-4 h-4" />
                  Save Changes
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsEditing(false);
                    loadProfile();
                  }}
                  className="px-6 py-2 text-gray-700 hover:bg-gray-100 border border-gray-300 rounded-lg transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </form>
        ) : (
          /* View Mode */
          <div className="space-y-6">
            {/* Profile Photo */}
            {profile.image && (
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h2 className="text-lg font-semibold text-[#1F5E3B] mb-4">Profile Photo</h2>
                <div className="w-32 h-32 rounded-lg overflow-hidden border-2 border-gray-200">
                  <img
                    src={profile.image}
                    alt={profile.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            )}

            {/* Personal Information */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-[#1F5E3B] mb-4">Personal Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex items-start gap-3">
                  <User className="w-5 h-5 text-[#1F5E3B] mt-0.5" />
                  <div>
                    <p className="text-sm text-gray-500">Full Name</p>
                    <p className="font-medium text-gray-900">{profile.name}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#1F5E3B] mt-0.5" />
                  <div>
                    <p className="text-sm text-gray-500">Mobile</p>
                    <p className="font-medium text-gray-900">{profile.phone}</p>
                  </div>
                </div>

                {profile.fatherHusbandName && (
                  <div className="flex items-start gap-3">
                    <User className="w-5 h-5 text-[#1F5E3B] mt-0.5" />
                    <div>
                      <p className="text-sm text-gray-500">Father's / Husband's Name</p>
                      <p className="font-medium text-gray-900">{profile.fatherHusbandName}</p>
                    </div>
                  </div>
                )}

                {profile.dateOfBirth && (
                  <div className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-[#1F5E3B] mt-0.5" />
                    <div>
                      <p className="text-sm text-gray-500">Date of Birth</p>
                      <p className="font-medium text-gray-900">{new Date(profile.dateOfBirth).toLocaleDateString()}</p>
                    </div>
                  </div>
                )}

                {profile.age && (
                  <div className="flex items-start gap-3">
                    <User className="w-5 h-5 text-[#1F5E3B] mt-0.5" />
                    <div>
                      <p className="text-sm text-gray-500">Age</p>
                      <p className="font-medium text-gray-900">{profile.age} years</p>
                    </div>
                  </div>
                )}

                {profile.gender && (
                  <div className="flex items-start gap-3">
                    <User className="w-5 h-5 text-[#1F5E3B] mt-0.5" />
                    <div>
                      <p className="text-sm text-gray-500">Gender</p>
                      <p className="font-medium text-gray-900">{profile.gender}</p>
                    </div>
                  </div>
                )}

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#1F5E3B] mt-0.5" />
                  <div>
                    <p className="text-sm text-gray-500">Email</p>
                    <p className="font-medium text-gray-900">{profile.email}</p>
                  </div>
                </div>

                {profile.communicationAddress && (
                  <div className="md:col-span-2 flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#1F5E3B] mt-0.5" />
                    <div>
                      <p className="text-sm text-gray-500">Communication Address</p>
                      <p className="font-medium text-gray-900">{profile.communicationAddress}</p>
                    </div>
                  </div>
                )}

                {profile.permanentAddress && (
                  <div className="md:col-span-2 flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#1F5E3B] mt-0.5" />
                    <div>
                      <p className="text-sm text-gray-500">Permanent Address</p>
                      <p className="font-medium text-gray-900">{profile.permanentAddress}</p>
                    </div>
                  </div>
                )}

                <div className="flex items-start gap-3">
                  <Building2 className="w-5 h-5 text-[#1F5E3B] mt-0.5" />
                  <div>
                    <p className="text-sm text-gray-500">Company</p>
                    <p className="font-medium text-gray-900">{profile.company}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Building2 className="w-5 h-5 text-[#1F5E3B] mt-0.5" />
                  <div>
                    <p className="text-sm text-gray-500">Experience</p>
                    <p className="font-medium text-gray-900">{profile.experience}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Sponsor Information */}
            {(profile.sponsorName || profile.designation) && (
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h2 className="text-lg font-semibold text-[#1F5E3B] mb-4">Sponsor Information</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {profile.sponsorName && (
                    <div className="flex items-start gap-3">
                      <Users className="w-5 h-5 text-[#1F5E3B] mt-0.5" />
                      <div>
                        <p className="text-sm text-gray-500">Sponsor's Name</p>
                        <p className="font-medium text-gray-900">{profile.sponsorName}</p>
                      </div>
                    </div>
                  )}

                  {profile.designation && (
                    <div className="flex items-start gap-3">
                      <Building2 className="w-5 h-5 text-[#1F5E3B] mt-0.5" />
                      <div>
                        <p className="text-sm text-gray-500">Designation</p>
                        <p className="font-medium text-gray-900">{profile.designation}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Bank Particulars */}
            {(profile.bankName || profile.accountNumber) && (
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h2 className="text-lg font-semibold text-[#1F5E3B] mb-4">Bank Particulars</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {profile.bankName && (
                    <div className="flex items-start gap-3">
                      <CreditCard className="w-5 h-5 text-[#1F5E3B] mt-0.5" />
                      <div>
                        <p className="text-sm text-gray-500">Bank Name</p>
                        <p className="font-medium text-gray-900">{profile.bankName}</p>
                      </div>
                    </div>
                  )}

                  {profile.accountNumber && (
                    <div className="flex items-start gap-3">
                      <CreditCard className="w-5 h-5 text-[#1F5E3B] mt-0.5" />
                      <div>
                        <p className="text-sm text-gray-500">A/C No</p>
                        <p className="font-medium text-gray-900">{profile.accountNumber}</p>
                      </div>
                    </div>
                  )}

                  {profile.branch && (
                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-[#1F5E3B] mt-0.5" />
                      <div>
                        <p className="text-sm text-gray-500">Branch</p>
                        <p className="font-medium text-gray-900">{profile.branch}</p>
                      </div>
                    </div>
                  )}

                  {profile.ifscCode && (
                    <div className="flex items-start gap-3">
                      <CreditCard className="w-5 h-5 text-[#1F5E3B] mt-0.5" />
                      <div>
                        <p className="text-sm text-gray-500">IFSC</p>
                        <p className="font-medium text-gray-900">{profile.ifscCode}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Nominee Particulars */}
            {(profile.nomineeName || profile.nomineeBankName) && (
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h2 className="text-lg font-semibold text-[#1F5E3B] mb-4">Nominee Particulars</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {profile.nomineeName && (
                    <div className="flex items-start gap-3">
                      <User className="w-5 h-5 text-[#1F5E3B] mt-0.5" />
                      <div>
                        <p className="text-sm text-gray-500">Nominee's Name</p>
                        <p className="font-medium text-gray-900">{profile.nomineeName}</p>
                      </div>
                    </div>
                  )}

                  {profile.nomineeRelation && (
                    <div className="flex items-start gap-3">
                      <Users className="w-5 h-5 text-[#1F5E3B] mt-0.5" />
                      <div>
                        <p className="text-sm text-gray-500">Relation</p>
                        <p className="font-medium text-gray-900">{profile.nomineeRelation}</p>
                      </div>
                    </div>
                  )}

                  {profile.nomineeDOB && (
                    <div className="flex items-start gap-3">
                      <Calendar className="w-5 h-5 text-[#1F5E3B] mt-0.5" />
                      <div>
                        <p className="text-sm text-gray-500">DOB</p>
                        <p className="font-medium text-gray-900">{new Date(profile.nomineeDOB).toLocaleDateString()}</p>
                      </div>
                    </div>
                  )}

                  {profile.nomineeBankName && (
                    <div className="flex items-start gap-3">
                      <CreditCard className="w-5 h-5 text-[#1F5E3B] mt-0.5" />
                      <div>
                        <p className="text-sm text-gray-500">Bank Name</p>
                        <p className="font-medium text-gray-900">{profile.nomineeBankName}</p>
                      </div>
                    </div>
                  )}

                  {profile.nomineeAccountNumber && (
                    <div className="flex items-start gap-3">
                      <CreditCard className="w-5 h-5 text-[#1F5E3B] mt-0.5" />
                      <div>
                        <p className="text-sm text-gray-500">A/C No</p>
                        <p className="font-medium text-gray-900">{profile.nomineeAccountNumber}</p>
                      </div>
                    </div>
                  )}

                  {profile.nomineeBranch && (
                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-[#1F5E3B] mt-0.5" />
                      <div>
                        <p className="text-sm text-gray-500">Branch</p>
                        <p className="font-medium text-gray-900">{profile.nomineeBranch}</p>
                      </div>
                    </div>
                  )}

                  {profile.nomineeIfscCode && (
                    <div className="flex items-start gap-3">
                      <CreditCard className="w-5 h-5 text-[#1F5E3B] mt-0.5" />
                      <div>
                        <p className="text-sm text-gray-500">IFSC</p>
                        <p className="font-medium text-gray-900">{profile.nomineeIfscCode}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Account Status */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-[#1F5E3B] mb-4">Account Status</h2>
              <div className="flex items-center gap-3">
                <div>
                  <p className="text-sm text-gray-500">Status</p>
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                    profile.status === 'active' 
                      ? 'bg-green-100 text-green-700'
                      : profile.status === 'pending'
                      ? 'bg-orange-100 text-orange-700'
                      : 'bg-gray-100 text-gray-700'
                  }`}>
                    {profile.status.charAt(0).toUpperCase() + profile.status.slice(1)}
                  </span>
                </div>
              </div>
            </div>

            {/* Change Password Section */}
            <ChangePasswordSection userRole="channel-partner" />
          </div>
        )}
      </div>
    </ChannelPartnerLayout>
  );
}