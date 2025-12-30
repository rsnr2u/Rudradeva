import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, Laptop, Link2, Users, BarChart3, Smartphone, Headset, Upload, User } from 'lucide-react';
import { PageHeader } from '../components/common/PageHeader';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Card, CardContent } from '../components/ui/card';
import { channelPartnerService } from '../../data/services';

export function ChannelPartnerPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    // Phase 1 - Initial Registration (Required for Approval)
    name: '',
    email: '',
    phone: '',
    company: '',
    experience: '',
    fatherHusbandName: '',
    dateOfBirth: '',
    age: '',
    gender: '' as 'male' | 'female' | 'other' | '',
    communicationAddress: '',
    image: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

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
      // Check file size (max 2MB)
      if (file.size > 2 * 1024 * 1024) {
        setErrors(prev => ({ ...prev, image: 'Image size should be less than 2MB' }));
        return;
      }
      
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, image: reader.result as string }));
        setErrors(prev => ({ ...prev, image: '' }));
      };
      reader.readAsDataURL(file);
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    
    // Required fields validation
    if (!formData.name.trim()) newErrors.name = 'Full Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }
    if (!formData.phone.trim()) newErrors.phone = 'Phone is required';
    else if (!/^\d{10}$/.test(formData.phone.replace(/[^0-9]/g, ''))) {
      newErrors.phone = 'Phone must be 10 digits';
    }
    if (!formData.experience) newErrors.experience = 'Experience is required';
    if (!formData.fatherHusbandName.trim()) newErrors.fatherHusbandName = 'Father/Husband name is required';
    if (!formData.dateOfBirth) newErrors.dateOfBirth = 'Date of Birth is required';
    if (!formData.age) newErrors.age = 'Age is required';
    if (!formData.gender) newErrors.gender = 'Gender is required';
    if (!formData.communicationAddress.trim()) newErrors.communicationAddress = 'Communication Address is required';
    if (!formData.image) newErrors.image = 'Profile photo is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validate()) {
      // Scroll to first error
      const firstError = Object.keys(errors)[0];
      const element = document.getElementsByName(firstError)[0];
      element?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    
    channelPartnerService.create({
      ...formData,
      status: 'pending',
    });

    setSubmitted(true);
    setTimeout(() => {
      navigate('/');
    }, 5000);
  };

  if (submitted) {
    return (
      <>
        <Helmet>
          <title>Application Submitted - Channel Partner | Rudra Deva Agro Farmlands</title>
        </Helmet>
        <div className="min-h-screen flex items-center justify-center bg-[#F8F9F4] px-4">
          <Card className="max-w-2xl border border-gray-200">
            <CardContent className="p-10 text-center">
              <div className="w-20 h-20 bg-[#1F5E3B] rounded-full flex items-center justify-center mx-auto mb-5">
                <CheckCircle2 className="w-12 h-12 text-[#D4AF37]" />
              </div>
              <h2 className="mb-3">Application Submitted Successfully!</h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                Thank you for your interest in becoming a channel partner. 
                Your application has been received and is under review.
              </p>
              
              <div className="bg-[#f1f3f1] rounded-lg p-6 mb-6 text-left">
                <h3 className="mb-3">What Happens Next?</h3>
                <ol className="space-y-3 text-sm text-gray-700">
                  <li className="flex gap-3">
                    <span className="font-semibold text-[#1F5E3B] flex-shrink-0">Step 1:</span>
                    <span>Our team will review your application within 2-3 business days</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-semibold text-[#1F5E3B] flex-shrink-0">Step 2:</span>
                    <span>If approved, you'll receive login credentials via email</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-semibold text-[#1F5E3B] flex-shrink-0">Step 3:</span>
                    <span>Login to your Channel Partner Panel to complete your profile with additional details (bank, nominee, etc.)</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-semibold text-[#1F5E3B] flex-shrink-0">Step 4:</span>
                    <span>Once your profile is complete, you can start referring customers and earning commissions</span>
                  </li>
                </ol>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-left">
                <p className="text-sm text-blue-800">
                  <strong>Note:</strong> Please check your email regularly for updates. 
                  You can complete remaining details like bank information, nominee details, 
                  and permanent address after approval through your Channel Partner Portal.
                </p>
              </div>

              <div className="mt-6">
                <button
                  onClick={() => navigate('/')}
                  className="px-6 py-2 bg-[#1F5E3B] hover:bg-[#164a2e] text-white rounded-lg transition-colors"
                >
                  Return to Home
                </button>
              </div>
            </CardContent>
          </Card>
        </div>
      </>
    );
  }

  return (
    <>
      <Helmet>
        <title>Become a Channel Partner | Rudra Deva Agro Farmlands</title>
        <meta name="description" content="Join our channel partner program and grow your business with comprehensive digital tools and support" />
      </Helmet>

      <div>
        <PageHeader
          title="Become a Channel Partner"
          subtitle="Join us and grow your business with our digital ecosystem"
        />

        {/* Digital Tools Section */}
        <section className="py-12 bg-white">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="text-center mb-10">
              <h2 className="mb-3">What We Provide to Our Partners</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Empowering our channel partners with cutting-edge digital tools and comprehensive support
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Agent Portal */}
              <Card className="border border-gray-200 hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-[#1F5E3B] rounded-lg flex items-center justify-center mb-4">
                    <Laptop className="w-6 h-6 text-[#D4AF37]" />
                  </div>
                  <h3 className="mb-3">Dedicated Agent Portal</h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-3">
                    Access your personalized dashboard to manage all your activities in one place.
                  </p>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li className="flex items-start gap-2">
                      <span className="text-[#1F5E3B] mt-0.5">•</span>
                      <span>Real-time sales tracking and analytics</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#1F5E3B] mt-0.5">•</span>
                      <span>Commission statements and reports</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#1F5E3B] mt-0.5">•</span>
                      <span>Client database management</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#1F5E3B] mt-0.5">•</span>
                      <span>Document repository and resources</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              {/* Referral System */}
              <Card className="border border-gray-200 hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-[#1F5E3B] rounded-lg flex items-center justify-center mb-4">
                    <Link2 className="w-6 h-6 text-[#D4AF37]" />
                  </div>
                  <h3 className="mb-3">Referral Link Promotions</h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-3">
                    Share your unique referral link across digital platforms to reach more customers.
                  </p>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li className="flex items-start gap-2">
                      <span className="text-[#1F5E3B] mt-0.5">•</span>
                      <span>Personalized referral tracking links</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#1F5E3B] mt-0.5">•</span>
                      <span>Social media ready promotional content</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#1F5E3B] mt-0.5">•</span>
                      <span>WhatsApp and email templates</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#1F5E3B] mt-0.5">•</span>
                      <span>Click and conversion tracking</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              {/* Lead Management */}
              <Card className="border border-gray-200 hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-[#1F5E3B] rounded-lg flex items-center justify-center mb-4">
                    <Users className="w-6 h-6 text-[#D4AF37]" />
                  </div>
                  <h3 className="mb-3">Quality Lead Generation</h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-3">
                    Receive verified leads directly to your portal with complete customer information.
                  </p>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li className="flex items-start gap-2">
                      <span className="text-[#1F5E3B] mt-0.5">•</span>
                      <span>Pre-qualified customer leads</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#1F5E3B] mt-0.5">•</span>
                      <span>Lead assignment notifications</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#1F5E3B] mt-0.5">•</span>
                      <span>Follow-up reminders and scheduling</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#1F5E3B] mt-0.5">•</span>
                      <span>Lead conversion tracking</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              {/* Status Tracking */}
              <Card className="border border-gray-200 hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-[#1F5E3B] rounded-lg flex items-center justify-center mb-4">
                    <BarChart3 className="w-6 h-6 text-[#D4AF37]" />
                  </div>
                  <h3 className="mb-3">Real-Time Status Updates</h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-3">
                    Track every stage of your customer's journey from enquiry to closing.
                  </p>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li className="flex items-start gap-2">
                      <span className="text-[#1F5E3B] mt-0.5">•</span>
                      <span>Live deal pipeline visualization</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#1F5E3B] mt-0.5">•</span>
                      <span>Booking and documentation status</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#1F5E3B] mt-0.5">•</span>
                      <span>Payment milestone tracking</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#1F5E3B] mt-0.5">•</span>
                      <span>Automated status notifications</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              {/* Digital Approach */}
              <Card className="border border-gray-200 hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-[#1F5E3B] rounded-lg flex items-center justify-center mb-4">
                    <Smartphone className="w-6 h-6 text-[#D4AF37]" />
                  </div>
                  <h3 className="mb-3">Digital Customer Experience</h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-3">
                    Provide customers with a seamless digital experience throughout their investment journey.
                  </p>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li className="flex items-start gap-2">
                      <span className="text-[#1F5E3B] mt-0.5">•</span>
                      <span>Virtual site tours and 360° views</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#1F5E3B] mt-0.5">•</span>
                      <span>Digital documentation and e-signatures</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#1F5E3B] mt-0.5">•</span>
                      <span>Online payment integration</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#1F5E3B] mt-0.5">•</span>
                      <span>Customer mobile app access</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              {/* Support */}
              <Card className="border border-gray-200 hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-[#1F5E3B] rounded-lg flex items-center justify-center mb-4">
                    <Headset className="w-6 h-6 text-[#D4AF37]" />
                  </div>
                  <h3 className="mb-3">Dedicated Partner Support</h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-3">
                    Get comprehensive support from our team at every step of your partnership.
                  </p>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li className="flex items-start gap-2">
                      <span className="text-[#1F5E3B] mt-0.5">•</span>
                      <span>Dedicated relationship manager</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#1F5E3B] mt-0.5">•</span>
                      <span>Regular training and workshops</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#1F5E3B] mt-0.5">•</span>
                      <span>Marketing collateral and campaigns</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#1F5E3B] mt-0.5">•</span>
                      <span>24/7 helpdesk assistance</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Application Section */}
        <section className="py-12 bg-[#f1f3f1]">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Benefits */}
              <div>
                <Card className="bg-gradient-to-br from-[#1F5E3B] to-[#164a2e] text-white border-0 shadow-lg">
                  <CardContent className="p-8">
                    <h2 className="mb-6 text-white">Why Partner With Us?</h2>
                    <ul className="space-y-4">
                      <li className="flex items-start gap-3">
                        <CheckCircle2 className="w-6 h-6 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                        <span className="text-green-50 leading-relaxed">
                          Competitive commission structure with transparent payout system
                        </span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle2 className="w-6 h-6 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                        <span className="text-green-50 leading-relaxed">
                          Complete digital infrastructure to manage your business efficiently
                        </span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle2 className="w-6 h-6 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                        <span className="text-green-50 leading-relaxed">
                          Access to exclusive verified agricultural properties across prime locations
                        </span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle2 className="w-6 h-6 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                        <span className="text-green-50 leading-relaxed">
                          Comprehensive training programs and marketing support materials
                        </span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle2 className="w-6 h-6 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                        <span className="text-green-50 leading-relaxed">
                          Performance-based incentives and recognition programs
                        </span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle2 className="w-6 h-6 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                        <span className="text-green-50 leading-relaxed">
                          Flexible working arrangements with unlimited growth potential
                        </span>
                      </li>
                    </ul>
                  </CardContent>
                </Card>

                <div className="mt-8 bg-white rounded-xl p-6 border border-gray-200">
                  <h3 className="mb-4">Who Can Apply?</h3>
                  <ul className="space-y-2 text-gray-700 text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-[#1F5E3B] mt-1">•</span>
                      <span>Real estate professionals or agencies</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#1F5E3B] mt-1">•</span>
                      <span>Business development professionals</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#1F5E3B] mt-1">•</span>
                      <span>Individuals with strong network connections</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#1F5E3B] mt-1">•</span>
                      <span>Anyone passionate about agro investments</span>
                    </li>
                  </ul>
                </div>

                <div className="mt-6 bg-blue-50 border border-blue-200 rounded-xl p-6">
                  <h3 className="mb-3 text-blue-900">📋 Registration Process</h3>
                  <ol className="space-y-2 text-sm text-blue-800">
                    <li className="flex gap-2">
                      <span className="font-semibold flex-shrink-0">Step 1:</span>
                      <span>Fill initial registration form below</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="font-semibold flex-shrink-0">Step 2:</span>
                      <span>Admin reviews and approves your application</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="font-semibold flex-shrink-0">Step 3:</span>
                      <span>Receive login credentials via email</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="font-semibold flex-shrink-0">Step 4:</span>
                      <span>Complete remaining profile (bank, nominee, etc.) in your portal</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="font-semibold flex-shrink-0">Step 5:</span>
                      <span>Start earning commissions!</span>
                    </li>
                  </ol>
                </div>
              </div>

              {/* Application Form */}
              <div>
                <Card className="border border-gray-200 shadow-sm">
                  <CardContent className="p-8">
                    <div className="mb-6">
                      <h2 className="mb-2">Initial Registration Form</h2>
                      <p className="text-sm text-gray-600">
                        Fill the form below to start your channel partner application. 
                        After approval, you can complete additional details in your portal.
                      </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">
                      {/* Profile Photo */}
                      <div>
                        <label className="block mb-2 text-sm text-gray-700 font-medium">
                          Profile Photo *
                        </label>
                        <div className="flex items-center gap-4">
                          <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center overflow-hidden border-2 border-gray-300">
                            {formData.image ? (
                              <img src={formData.image} alt="Profile" className="w-full h-full object-cover" />
                            ) : (
                              <User className="w-10 h-10 text-gray-400" />
                            )}
                          </div>
                          <div className="flex-1">
                            <label className="cursor-pointer inline-flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                              <Upload className="w-4 h-4" />
                              <span className="text-sm">Upload Photo</span>
                              <input
                                type="file"
                                accept="image/*"
                                onChange={handleImageChange}
                                className="hidden"
                              />
                            </label>
                            <p className="text-xs text-gray-500 mt-1">JPG, PNG (Max 2MB)</p>
                          </div>
                        </div>
                        {errors.image && <p className="text-red-500 text-sm mt-1">{errors.image}</p>}
                      </div>

                      {/* Full Name */}
                      <div>
                        <label className="block mb-2 text-sm text-gray-700 font-medium">Full Name *</label>
                        <input
                          type="text"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          className={`w-full px-4 py-2.5 border ${errors.name ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent bg-white`}
                          placeholder="Enter your full name"
                        />
                        {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                      </div>

                      {/* Father/Husband Name */}
                      <div>
                        <label className="block mb-2 text-sm text-gray-700 font-medium">Father/Husband Name *</label>
                        <input
                          type="text"
                          name="fatherHusbandName"
                          required
                          value={formData.fatherHusbandName}
                          onChange={handleChange}
                          className={`w-full px-4 py-2.5 border ${errors.fatherHusbandName ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent bg-white`}
                          placeholder="Father's or Husband's name"
                        />
                        {errors.fatherHusbandName && <p className="text-red-500 text-sm mt-1">{errors.fatherHusbandName}</p>}
                      </div>

                      {/* Date of Birth and Age */}
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block mb-2 text-sm text-gray-700 font-medium">Date of Birth *</label>
                          <input
                            type="date"
                            name="dateOfBirth"
                            required
                            value={formData.dateOfBirth}
                            onChange={handleChange}
                            className={`w-full px-4 py-2.5 border ${errors.dateOfBirth ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent bg-white`}
                          />
                          {errors.dateOfBirth && <p className="text-red-500 text-sm mt-1">{errors.dateOfBirth}</p>}
                        </div>
                        <div>
                          <label className="block mb-2 text-sm text-gray-700 font-medium">Age *</label>
                          <input
                            type="number"
                            name="age"
                            required
                            min="18"
                            max="100"
                            value={formData.age}
                            onChange={handleChange}
                            className={`w-full px-4 py-2.5 border ${errors.age ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent bg-white`}
                            placeholder="Age"
                          />
                          {errors.age && <p className="text-red-500 text-sm mt-1">{errors.age}</p>}
                        </div>
                      </div>

                      {/* Gender */}
                      <div>
                        <label className="block mb-2 text-sm text-gray-700 font-medium">Gender *</label>
                        <select
                          name="gender"
                          required
                          value={formData.gender}
                          onChange={handleChange}
                          className={`w-full px-4 py-2.5 border ${errors.gender ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent bg-white`}
                        >
                          <option value="">Select gender</option>
                          <option value="male">Male</option>
                          <option value="female">Female</option>
                          <option value="other">Other</option>
                        </select>
                        {errors.gender && <p className="text-red-500 text-sm mt-1">{errors.gender}</p>}
                      </div>

                      {/* Email */}
                      <div>
                        <label className="block mb-2 text-sm text-gray-700 font-medium">Email Address *</label>
                        <input
                          type="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          className={`w-full px-4 py-2.5 border ${errors.email ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent bg-white`}
                          placeholder="your@email.com"
                        />
                        {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                      </div>

                      {/* Phone */}
                      <div>
                        <label className="block mb-2 text-sm text-gray-700 font-medium">Phone Number *</label>
                        <input
                          type="tel"
                          name="phone"
                          required
                          value={formData.phone}
                          onChange={handleChange}
                          className={`w-full px-4 py-2.5 border ${errors.phone ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent bg-white`}
                          placeholder="+91 XXXXX XXXXX"
                        />
                        {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
                      </div>

                      {/* Communication Address */}
                      <div>
                        <label className="block mb-2 text-sm text-gray-700 font-medium">Communication Address *</label>
                        <textarea
                          name="communicationAddress"
                          required
                          rows={3}
                          value={formData.communicationAddress}
                          onChange={handleChange}
                          className={`w-full px-4 py-2.5 border ${errors.communicationAddress ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent bg-white resize-none`}
                          placeholder="Enter your current address"
                        />
                        {errors.communicationAddress && <p className="text-red-500 text-sm mt-1">{errors.communicationAddress}</p>}
                      </div>

                      {/* Company */}
                      <div>
                        <label className="block mb-2 text-sm text-gray-700 font-medium">Company/Organization (Optional)</label>
                        <input
                          type="text"
                          name="company"
                          value={formData.company}
                          onChange={handleChange}
                          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent bg-white"
                          placeholder="Your company name"
                        />
                      </div>

                      {/* Experience */}
                      <div>
                        <label className="block mb-2 text-sm text-gray-700 font-medium">Years of Experience *</label>
                        <select
                          name="experience"
                          required
                          value={formData.experience}
                          onChange={handleChange}
                          className={`w-full px-4 py-2.5 border ${errors.experience ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent bg-white`}
                        >
                          <option value="">Select experience</option>
                          <option value="0-2">0-2 years</option>
                          <option value="2-5">2-5 years</option>
                          <option value="5-10">5-10 years</option>
                          <option value="10+">10+ years</option>
                        </select>
                        {errors.experience && <p className="text-red-500 text-sm mt-1">{errors.experience}</p>}
                      </div>

                      {/* Info Box */}
                      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                        <p className="text-sm text-yellow-800">
                          <strong>Note:</strong> After approval, you'll complete additional details like:
                        </p>
                        <ul className="text-xs text-yellow-700 mt-2 ml-4 space-y-1">
                          <li>• Permanent Address</li>
                          <li>• Bank Account Details</li>
                          <li>• Nominee Information</li>
                          <li>• Sponsor Details</li>
                        </ul>
                      </div>

                      {/* Submit Button */}
                      <button
                        type="submit"
                        className="w-full px-6 py-3 bg-[#D4AF37] hover:bg-[#c49d2e] text-white rounded-lg transition-colors font-medium shadow-lg"
                      >
                        Submit Application for Approval
                      </button>

                      <p className="text-xs text-center text-gray-500">
                        By submitting this form, you agree to our terms and conditions
                      </p>
                    </form>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
