import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { AdminLayout } from '../../../components/panels/AdminLayout';
import { Save, X, Upload, User } from 'lucide-react';
import { channelPartnerService } from '../../../../data/services';
import { ChannelPartner } from '../../../../data/types';

// Channel Partner Form Component
export function AdminChannelPartnerFormPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = Boolean(id);

  const [formData, setFormData] = useState({
    // Basic Information
    partnerCode: '',
    name: '',
    email: '',
    phone: '',
    company: '',
    experience: '',
    image: '',
    status: 'pending' as ChannelPartner['status'],
    
    // Personal Information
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
    
    // Office Use Only
    identityProof: '',
    officeDesignation: '',
    remarksAny: '',
    place: '',
    agreementDate: '',
    teamLeaderSignature: '',
    authorisedSignature: '',
    applicantSignature: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (isEdit && id) {
      const partner = channelPartnerService.getById(id);
      if (partner) {
        setFormData({
          partnerCode: partner.partnerCode || '',
          name: partner.name,
          email: partner.email,
          phone: partner.phone,
          company: partner.company,
          experience: partner.experience,
          image: partner.image || '',
          status: partner.status,
          fatherHusbandName: partner.fatherHusbandName || '',
          dateOfBirth: partner.dateOfBirth || '',
          age: partner.age || '',
          gender: partner.gender || '',
          communicationAddress: partner.communicationAddress || '',
          permanentAddress: partner.permanentAddress || '',
          sponsorName: partner.sponsorName || '',
          designation: partner.designation || '',
          bankName: partner.bankName || '',
          accountNumber: partner.accountNumber || '',
          branch: partner.branch || '',
          ifscCode: partner.ifscCode || '',
          nomineeName: partner.nomineeName || '',
          nomineeRelation: partner.nomineeRelation || '',
          nomineeDOB: partner.nomineeDOB || '',
          nomineeBankName: partner.nomineeBankName || '',
          nomineeAccountNumber: partner.nomineeAccountNumber || '',
          nomineeBranch: partner.nomineeBranch || '',
          nomineeIfscCode: partner.nomineeIfscCode || '',
          identityProof: partner.identityProof || '',
          officeDesignation: partner.officeDesignation || '',
          remarksAny: partner.remarksAny || '',
          place: partner.place || '',
          agreementDate: partner.agreementDate || '',
          teamLeaderSignature: partner.teamLeaderSignature || '',
          authorisedSignature: partner.authorisedSignature || '',
          applicantSignature: partner.applicantSignature || '',
        });
      }
    }
  }, [isEdit, id]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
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

  const validate = () => {
    const newErrors: Record<string, string> = {};
    
    // Required fields
    if (!formData.name.trim()) newErrors.name = 'Full Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }
    if (!formData.phone.trim()) newErrors.phone = 'Phone is required';
    else if (!/^\d{10}$/.test(formData.phone.replace(/[^0-9]/g, ''))) {
      newErrors.phone = 'Phone must be 10 digits';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validate()) return;

    if (isEdit && id) {
      channelPartnerService.update(id, formData);
    } else {
      channelPartnerService.create(formData);
    }
    
    navigate('/admin/channel-partners');
  };

  return (
    <AdminLayout>
      <Helmet>
        <title>{isEdit ? 'Edit Channel Partner' : 'Add Channel Partner'} - Admin Panel | Rudra Deva Agro Farmlands</title>
        <meta name="description" content={isEdit ? 'Update channel partner details and status' : 'Add a new channel partner to the network'} />
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-[#1F5E3B] mb-2">
              {isEdit ? 'Edit Channel Partner' : 'Add Channel Partner'}
            </h1>
            <p className="text-gray-600">
              {isEdit ? 'Update channel partner registration details' : 'Register a new channel partner'}
            </p>
          </div>
          <button
            onClick={() => navigate('/admin/channel-partners')}
            className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-4 h-4" />
            Cancel
          </button>
        </div>

        {/* Partner Code Display - Prominent Position */}
        {formData.partnerCode && (
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-[#1F5E3B] rounded-lg p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm font-medium text-gray-600 mb-1">Channel Partner Code</div>
                <div className="text-3xl font-bold text-[#1F5E3B]">{formData.partnerCode}</div>
              </div>
              <div className="px-4 py-2 bg-white rounded-lg border border-gray-200 shadow-sm">
                <div className="text-xs text-gray-500 mb-1">Status</div>
                <div className={`text-sm font-semibold ${
                  formData.status === 'active' ? 'text-green-600' :
                  formData.status === 'pending' ? 'text-orange-600' : 'text-gray-600'
                }`}>
                  {formData.status.charAt(0).toUpperCase() + formData.status.slice(1)}
                </div>
              </div>
            </div>
            <p className="text-xs text-gray-600 mt-3">
              ✓ This code was auto-generated based on the partner's date of birth.
            </p>
          </div>
        )}

        {/* Pending Status Notice */}
        {!formData.partnerCode && formData.status === 'pending' && (
          <div className="bg-orange-50 border-l-4 border-orange-400 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-5 h-5 rounded-full bg-orange-400 flex items-center justify-center mt-0.5">
                <span className="text-white text-xs font-bold">!</span>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-orange-800 mb-1">Partner Code Pending</h3>
                <p className="text-sm text-orange-700">
                  A unique Channel Partner Code will be automatically generated from the partner's Date of Birth when you change the status to <strong>"Active"</strong> and save this form.
                </p>
                <p className="text-xs text-orange-600 mt-2">
                  Format: <strong>Prefix + DOB (DDMMYYYY)</strong>. Example: RD15051985
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Profile Photo Section */}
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
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent ${
                    errors.name ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Shrisai/Arun"
                />
                {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Mobile <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent ${
                    errors.phone ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="+91 9876543210"
                />
                {errors.phone && <p className="mt-1 text-sm text-red-500">{errors.phone}</p>}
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
                  placeholder="Enter father's or husband's name"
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
                  placeholder="e.g., 35"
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
                  Email <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent ${
                    errors.email ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="email@example.com"
                />
                {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email}</p>}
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
                  placeholder="Enter current address"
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
                  placeholder="Enter permanent address"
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
                  placeholder="Enter sponsor's name"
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
                  placeholder="Enter designation"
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
                  placeholder="Enter bank name"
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
                  placeholder="Enter account number"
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
                  placeholder="Enter branch"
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
                  placeholder="Enter IFSC code"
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
                  placeholder="Enter nominee name"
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
                  placeholder="e.g., Spouse, Child"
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
                  placeholder="Enter nominee's bank"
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
                  placeholder="Nominee account number"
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
                  placeholder="Nominee branch"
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
                  placeholder="Nominee IFSC code"
                />
              </div>
            </div>
          </div>

          {/* Declaration */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-[#1F5E3B] mb-4">Declaration</h2>
            <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
              <p className="text-sm text-gray-700 leading-relaxed">
                To<br />
                <strong>M/s. RUDRA DEVA AGRO FARM LANDS</strong><br />
                Sir / Madam<br /><br />
                I request you to kindly enroll me as a Business Associate, to sell farm units and other products of 
                the company on commission basis. I have read and understood the terms and conditions of the company 
                mentioned herein and bind myself to the terms and conditions. My particulars given above are true.
              </p>
            </div>
          </div>

          {/* Office Use Only */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-[#1F5E3B] mb-4">Office Use Only</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              
              {/* Partner Code - Read Only Display */}
              {formData.partnerCode && (
                <div className="lg:col-span-3 mb-2">
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-gray-700">Partner Code:</span>
                      <span className="text-lg font-bold text-[#1F5E3B]">{formData.partnerCode}</span>
                    </div>
                    <p className="text-xs text-gray-600 mt-1">
                      This code was auto-generated when the partner was approved.
                    </p>
                  </div>
                </div>
              )}

              {/* Status Field with Info */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Status
                </label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent"
                >
                  <option value="pending">Pending</option>
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
                {!formData.partnerCode && formData.status === 'pending' && (
                  <p className="mt-1 text-xs text-orange-600">
                    Partner code will be auto-generated when status is set to Active.
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Identity Proof
                </label>
                <input
                  type="text"
                  name="identityProof"
                  value={formData.identityProof}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent"
                  placeholder="e.g., Aadhaar, PAN"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Designation
                </label>
                <input
                  type="text"
                  name="officeDesignation"
                  value={formData.officeDesignation}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent"
                  placeholder="Office designation"
                />
              </div>

              <div className="lg:col-span-3">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Remarks Any
                </label>
                <textarea
                  name="remarksAny"
                  value={formData.remarksAny}
                  onChange={handleChange}
                  rows={2}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent"
                  placeholder="Any remarks or notes"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Place
                </label>
                <input
                  type="text"
                  name="place"
                  value={formData.place}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent"
                  placeholder="Enter place"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Date
                </label>
                <input
                  type="date"
                  name="agreementDate"
                  value={formData.agreementDate}
                  onChange={handleChange}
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
                  placeholder="Company name"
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
                  placeholder="e.g., 5 years"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Team Leader Signature
                </label>
                <input
                  type="text"
                  name="teamLeaderSignature"
                  value={formData.teamLeaderSignature}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent"
                  placeholder="Signature/Name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Authorised Signature
                </label>
                <input
                  type="text"
                  name="authorisedSignature"
                  value={formData.authorisedSignature}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent"
                  placeholder="Signature/Name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Applicant Signature
                </label>
                <input
                  type="text"
                  name="applicantSignature"
                  value={formData.applicantSignature}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent"
                  placeholder="Signature/Name"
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
                {isEdit ? 'Update Channel Partner' : 'Register Channel Partner'}
              </button>
              <button
                type="button"
                onClick={() => navigate('/admin/channel-partners')}
                className="px-6 py-2 text-gray-700 hover:bg-gray-100 border border-gray-300 rounded-lg transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </form>
      </div>
    </AdminLayout>
  );
}