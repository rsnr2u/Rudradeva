import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { enquiryService } from '../../data/services';

export function EnquiryPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    interest: '',
    budget: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    enquiryService.create({
      ...formData,
      status: 'pending',
    });

    setSubmitted(true);
    setTimeout(() => {
      navigate('/');
    }, 3000);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-[#F8F9F4] flex items-center justify-center px-4">
        <Card className="max-w-md border border-gray-200">
          <CardContent className="p-10 text-center">
            <div className="w-20 h-20 bg-[#1F5E3B] rounded-full flex items-center justify-center mx-auto mb-5">
              <CheckCircle2 className="w-12 h-12 text-[#D4AF37]" />
            </div>
            <h2 className="mb-3">Enquiry Submitted!</h2>
            <p className="text-gray-600 leading-relaxed">
              Thank you for your enquiry. Our team will contact you soon with more information.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8F9F4] flex items-center justify-center px-4 py-12">
      <Card className="w-full max-w-2xl border border-gray-200 shadow-lg">
        <CardContent className="p-10">
          <div className="text-center mb-8">
            <h1 className="mb-3">Make an Enquiry</h1>
            <p className="text-gray-600">Fill in the details and our team will get back to you</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label htmlFor="name" className="block mb-2 text-sm text-gray-700">Full Name *</label>
                <input
                  id="name"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent bg-white"
                />
              </div>
              <div>
                <label htmlFor="email" className="block mb-2 text-sm text-gray-700">Email *</label>
                <input
                  id="email"
                  type="email"
                  placeholder="your@email.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent bg-white"
                />
              </div>
            </div>

            <div>
              <label htmlFor="phone" className="block mb-2 text-sm text-gray-700">Phone Number *</label>
              <input
                id="phone"
                type="tel"
                placeholder="+91 98765 43210"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                required
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent bg-white"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label htmlFor="interest" className="block mb-2 text-sm text-gray-700">Interest In *</label>
                <select
                  id="interest"
                  value={formData.interest}
                  onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                  required
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent bg-white"
                >
                  <option value="">Select your interest</option>
                  <option value="investment">Land Investment</option>
                  <option value="channel-partner">Become Channel Partner</option>
                  <option value="specific-project">Specific Project</option>
                  <option value="general">General Inquiry</option>
                </select>
              </div>
              <div>
                <label htmlFor="budget" className="block mb-2 text-sm text-gray-700">Budget Range *</label>
                <select
                  id="budget"
                  value={formData.budget}
                  onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                  required
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent bg-white"
                >
                  <option value="">Select budget range</option>
                  <option value="5-10">₹5-10 Lakhs</option>
                  <option value="10-25">₹10-25 Lakhs</option>
                  <option value="25-50">₹25-50 Lakhs</option>
                  <option value="50+">₹50 Lakhs+</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="message" className="block mb-2 text-sm text-gray-700">Message</label>
              <textarea
                id="message"
                placeholder="Tell us more about your requirements..."
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent bg-white resize-none"
              />
            </div>

            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => navigate(-1)}
                className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors font-medium"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 px-6 py-3 bg-[#D4AF37] hover:bg-[#c49d2e] text-white rounded-lg transition-colors font-medium"
              >
                Submit Enquiry
              </button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

export default EnquiryPage;