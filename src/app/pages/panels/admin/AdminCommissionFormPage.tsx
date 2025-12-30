import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { AdminLayout } from '../../../components/panels/AdminLayout';
import { ArrowLeft, Save } from 'lucide-react';
import { commissionService, channelPartnerService, customerService, projectService } from '../../../../data/services';
import { Commission } from '../../../../data/types';

// Commission Form Page Component
export function AdminCommissionFormPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = !!id;

  const [formData, setFormData] = useState<Partial<Commission>>({
    channelPartnerId: '',
    channelPartnerName: '',
    customerId: '',
    customerName: '',
    projectId: '',
    projectName: '',
    saleAmount: '',
    commissionRate: '10%',
    commissionAmount: '',
    status: 'pending',
    paymentDate: '',
    paymentMode: undefined,
    transactionId: '',
    remarks: '',
  });

  const channelPartners = channelPartnerService.getAll().filter(cp => cp.status === 'active');
  const customers = customerService.getAll();
  const projects = projectService.getAll();

  useEffect(() => {
    if (isEdit && id) {
      const commission = commissionService.getById(id);
      if (commission) {
        setFormData(commission);
      }
    }
  }, [id, isEdit]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (isEdit && id) {
      commissionService.update(id, formData);
    } else {
      commissionService.create(formData as Omit<Commission, 'id' | 'createdAt' | 'updatedAt'>);
    }
    
    navigate('/admin/commissions');
  };

  const handlePartnerChange = (partnerId: string) => {
    const partner = channelPartnerService.getById(partnerId);
    setFormData({
      ...formData,
      channelPartnerId: partnerId,
      channelPartnerName: partner?.name || '',
    });
  };

  const handleCustomerChange = (customerId: string) => {
    const customer = customerService.getById(customerId);
    setFormData({
      ...formData,
      customerId: customerId,
      customerName: customer?.name || '',
    });
  };

  const handleProjectChange = (projectId: string) => {
    const project = projectService.getById(projectId);
    setFormData({
      ...formData,
      projectId: projectId,
      projectName: project?.name || '',
    });
  };

  const calculateCommission = () => {
    const saleAmount = parseFloat(formData.saleAmount?.replace(/[^0-9.]/g, '') || '0');
    const rate = parseFloat(formData.commissionRate?.replace(/[^0-9.]/g, '') || '0');
    const commissionAmount = (saleAmount * rate) / 100;
    setFormData({
      ...formData,
      commissionAmount: `₹${commissionAmount.toLocaleString()}`,
    });
  };

  return (
    <AdminLayout>
      <Helmet>
        <title>{isEdit ? 'Edit Commission' : 'Add Commission'} - Admin Panel</title>
      </Helmet>

      {/* Header */}
      <div className="mb-6">
        <button
          onClick={() => navigate('/admin/commissions')}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Commissions
        </button>
        <h1 className="text-2xl font-semibold text-gray-900">
          {isEdit ? 'Edit Commission' : 'Add New Commission'}
        </h1>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Basic Information */}
          <div className="md:col-span-2">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Basic Information</h2>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Channel Partner <span className="text-red-500">*</span>
            </label>
            <select
              required
              value={formData.channelPartnerId}
              onChange={(e) => handlePartnerChange(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F5E3B]"
            >
              <option value="">Select channel partner...</option>
              {channelPartners.map(partner => (
                <option key={partner.id} value={partner.id}>
                  {partner.name} - {partner.company}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Customer <span className="text-red-500">*</span>
            </label>
            <select
              required
              value={formData.customerId}
              onChange={(e) => handleCustomerChange(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F5E3B]"
            >
              <option value="">Select customer...</option>
              {customers.map(customer => (
                <option key={customer.id} value={customer.id}>
                  {customer.name} - {customer.phone}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Project <span className="text-red-500">*</span>
            </label>
            <select
              required
              value={formData.projectId}
              onChange={(e) => handleProjectChange(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F5E3B]"
            >
              <option value="">Select project...</option>
              {projects.map(project => (
                <option key={project.id} value={project.id}>
                  {project.name} - {project.location}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Sale Amount <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              value={formData.saleAmount}
              onChange={(e) => setFormData({ ...formData, saleAmount: e.target.value })}
              onBlur={calculateCommission}
              placeholder="e.g., ₹10,00,000"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F5E3B]"
            />
          </div>

          {/* Commission Details */}
          <div className="md:col-span-2 mt-4">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Commission Details</h2>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Commission Rate <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              value={formData.commissionRate}
              onChange={(e) => setFormData({ ...formData, commissionRate: e.target.value })}
              onBlur={calculateCommission}
              placeholder="e.g., 10%"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F5E3B]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Commission Amount <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              value={formData.commissionAmount}
              onChange={(e) => setFormData({ ...formData, commissionAmount: e.target.value })}
              placeholder="Auto-calculated or enter manually"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F5E3B]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Status <span className="text-red-500">*</span>
            </label>
            <select
              required
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value as Commission['status'] })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F5E3B]"
            >
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="paid">Paid</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>

          {/* Payment Details (show only if status is approved or paid) */}
          {(formData.status === 'approved' || formData.status === 'paid') && (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Payment Mode
                </label>
                <select
                  value={formData.paymentMode}
                  onChange={(e) => setFormData({ ...formData, paymentMode: e.target.value as Commission['paymentMode'] })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F5E3B]"
                >
                  <option value="">Select mode...</option>
                  <option value="bank-transfer">Bank Transfer</option>
                  <option value="cheque">Cheque</option>
                  <option value="cash">Cash</option>
                  <option value="upi">UPI</option>
                </select>
              </div>
            </>
          )}

          {formData.status === 'paid' && (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Payment Date
                </label>
                <input
                  type="date"
                  value={formData.paymentDate}
                  onChange={(e) => setFormData({ ...formData, paymentDate: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F5E3B]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Transaction ID
                </label>
                <input
                  type="text"
                  value={formData.transactionId}
                  onChange={(e) => setFormData({ ...formData, transactionId: e.target.value })}
                  placeholder="Enter transaction/reference ID"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F5E3B]"
                />
              </div>
            </>
          )}

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Remarks
            </label>
            <textarea
              value={formData.remarks}
              onChange={(e) => setFormData({ ...formData, remarks: e.target.value })}
              rows={4}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F5E3B]"
              placeholder="Add any additional remarks..."
            />
          </div>
        </div>

        {/* Actions */}
        <div className="mt-6 flex gap-3">
          <button
            type="button"
            onClick={() => navigate('/admin/commissions')}
            className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="flex items-center gap-2 px-6 py-2 bg-[#1F5E3B] hover:bg-[#164a2e] text-white rounded-lg transition-colors"
          >
            <Save className="w-4 h-4" />
            {isEdit ? 'Update Commission' : 'Create Commission'}
          </button>
        </div>
      </form>
    </AdminLayout>
  );
}