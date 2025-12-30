import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { AdminLayout } from '../../../components/panels/AdminLayout';
import { X, Mail, Phone, MapPin, Calendar, DollarSign, FileText } from 'lucide-react';
import { enquiryService } from '../../../../data/services';
import { Enquiry } from '../../../../data/types';

export function AdminEnquiryViewPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [enquiry, setEnquiry] = useState<Enquiry | null>(null);

  useEffect(() => {
    if (id) {
      const data = enquiryService.getById(id);
      if (data) {
        setEnquiry(data);
      } else {
        navigate('/admin/enquiries');
      }
    }
  }, [id, navigate]);

  const handleStatusChange = (status: Enquiry['status']) => {
    if (id) {
      enquiryService.update(id, { status });
      setEnquiry(prev => prev ? { ...prev, status } : null);
    }
  };

  if (!enquiry) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-64">
          <p className="text-gray-500">Loading...</p>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <Helmet>
        <title>Enquiry from {enquiry.name} - Admin Panel | Rudra Deva Agro Farmlands</title>
        <meta name="description" content={`View enquiry details from ${enquiry.name} - ${enquiry.interest}`} />
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-[#1F5E3B] mb-2">Enquiry Details</h1>
            <p className="text-gray-600">View and manage enquiry information</p>
          </div>
          <button
            onClick={() => navigate('/admin/enquiries')}
            className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-4 h-4" />
            Close
          </button>
        </div>

        {/* Status Update */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">Update Status</label>
              <select
                value={enquiry.status}
                onChange={(e) => handleStatusChange(e.target.value as Enquiry['status'])}
                className={`px-4 py-2 rounded-lg font-medium focus:ring-2 focus:ring-[#1F5E3B] ${
                  enquiry.status === 'pending' 
                    ? 'bg-orange-100 text-orange-700'
                    : enquiry.status === 'contacted'
                    ? 'bg-blue-100 text-blue-700'
                    : enquiry.status === 'converted'
                    ? 'bg-green-100 text-green-700'
                    : 'bg-gray-100 text-gray-700'
                }`}
              >
                <option value="pending">Pending</option>
                <option value="contacted">Contacted</option>
                <option value="converted">Converted</option>
                <option value="closed">Closed</option>
              </select>
            </div>
            <div className="text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>Submitted: {new Date(enquiry.createdAt).toLocaleString('en-IN')}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Customer Information */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 space-y-4">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Customer Information</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-[#1F5E3B] rounded-lg flex items-center justify-center flex-shrink-0">
                <FileText className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="text-sm text-gray-600 mb-1">Full Name</div>
                <div className="font-medium text-gray-900">{enquiry.name}</div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-[#1F5E3B] rounded-lg flex items-center justify-center flex-shrink-0">
                <Mail className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="text-sm text-gray-600 mb-1">Email Address</div>
                <a href={`mailto:${enquiry.email}`} className="font-medium text-[#1F5E3B] hover:underline">
                  {enquiry.email}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-[#1F5E3B] rounded-lg flex items-center justify-center flex-shrink-0">
                <Phone className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="text-sm text-gray-600 mb-1">Phone Number</div>
                <a href={`tel:${enquiry.phone}`} className="font-medium text-[#1F5E3B] hover:underline">
                  {enquiry.phone}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-[#1F5E3B] rounded-lg flex items-center justify-center flex-shrink-0">
                <DollarSign className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="text-sm text-gray-600 mb-1">Budget</div>
                <div className="font-medium text-gray-900">{enquiry.budget}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Enquiry Details */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 space-y-4">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Enquiry Details</h3>
          
          <div className="space-y-3">
            <div>
              <div className="text-sm font-medium text-gray-700 mb-1">Area of Interest</div>
              <div className="text-gray-900">{enquiry.interest}</div>
            </div>

            <div>
              <div className="text-sm font-medium text-gray-700 mb-1">Message</div>
              <div className="text-gray-900 bg-[#f1f3f1] p-4 rounded-lg whitespace-pre-wrap">
                {enquiry.message}
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
          <div className="flex flex-wrap gap-3">
            <a
              href={`mailto:${enquiry.email}`}
              className="flex items-center gap-2 px-4 py-2 bg-[#1F5E3B] text-white rounded-lg hover:bg-[#164a2e] transition-colors"
            >
              <Mail className="w-4 h-4" />
              Send Email
            </a>
            <a
              href={`tel:${enquiry.phone}`}
              className="flex items-center gap-2 px-4 py-2 bg-[#D4AF37] text-white rounded-lg hover:bg-[#c09f31] transition-colors"
            >
              <Phone className="w-4 h-4" />
              Call Now
            </a>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}