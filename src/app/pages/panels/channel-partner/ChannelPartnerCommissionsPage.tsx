import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { ChannelPartnerLayout } from '../../../components/panels/ChannelPartnerLayout';
import { Search, IndianRupee, TrendingUp, Clock, CheckCircle2, Download, Loader2 } from 'lucide-react';
import { commissionService } from '../../../../data/services';
import { Commission } from '../../../../data/types';

export function ChannelPartnerCommissionsPage() {
  const [commissions, setCommissions] = useState<Commission[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');

  const partnerId = localStorage.getItem('userId') || 'agent-1';

  useEffect(() => {
    loadCommissions();
  }, [partnerId]);

  const loadCommissions = async () => {
    setIsLoading(true);
    try {
      const allCommissions = await commissionService.syncAll();
      const myCommissions = allCommissions.filter(c => c.channelPartnerId === partnerId);
      setCommissions(myCommissions);
    } catch (error) {
      console.error('Failed to load commissions:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const filteredCommissions = commissions.filter(commission => {
    const matchesSearch = (commission.projectName || '').toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || commission.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const stats = {
    totalEarned: commissions.filter(c => c.status === 'paid').reduce((sum, c) => sum + (parseFloat(c.commissionAmount) || 0), 0),
    pending: commissions.filter(c => c.status === 'pending').reduce((sum, c) => sum + (parseFloat(c.commissionAmount) || 0), 0),
    approved: commissions.filter(c => c.status === 'approved').reduce((sum, c) => sum + (parseFloat(c.commissionAmount) || 0), 0),
    thisMonth: commissions.filter(c => {
      const date = new Date(c.createdAt);
      const now = new Date();
      return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear();
    }).reduce((sum, c) => sum + (parseFloat(c.commissionAmount) || 0), 0),
  };

  if (isLoading) {
    return (
      <ChannelPartnerLayout>
        <div className="flex flex-col items-center justify-center min-h-[400px]">
          <Loader2 className="w-12 h-12 text-[#1F5E3B] animate-spin mb-4" />
          <p className="text-gray-500">Loading commissions...</p>
        </div>
      </ChannelPartnerLayout>
    );
  }

  return (
    <ChannelPartnerLayout>
      <Helmet>
        <title>Commissions - Channel Partner Panel | Rudra Deva Agro Farmlands</title>
      </Helmet>
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-[#1F5E3B] mb-2">Commissions</h1>
          <p className="text-gray-600">Track your earnings and commission payments</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-lg shadow-sm p-6 text-white">
            <div className="flex items-center justify-between mb-2">
              <p className="text-green-100">Total Earned</p>
              <IndianRupee className="w-5 h-5 text-green-100" />
            </div>
            <p className="text-3xl font-bold">₹{stats.totalEarned.toLocaleString()}</p>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-gray-500">This Month</p>
              <TrendingUp className="w-5 h-5 text-blue-500" />
            </div>
            <p className="text-2xl font-semibold text-gray-900">₹{stats.thisMonth.toLocaleString()}</p>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-gray-500">Approved</p>
              <CheckCircle2 className="w-5 h-5 text-green-500" />
            </div>
            <p className="text-2xl font-semibold text-green-600">₹{stats.approved.toLocaleString()}</p>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-gray-500">Pending</p>
              <Clock className="w-5 h-5 text-orange-500" />
            </div>
            <p className="text-2xl font-semibold text-orange-600">₹{stats.pending.toLocaleString()}</p>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search by project..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent"
              />
            </div>

            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent"
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="paid">Paid</option>
            </select>
          </div>
        </div>

        {/* Commissions Table */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
            <h2 className="font-semibold text-gray-900">Commission History</h2>
            <button className="flex items-center gap-2 px-4 py-2 text-sm bg-[#1F5E3B] hover:bg-[#164a2e] text-white rounded-lg transition-colors">
              <Download className="w-4 h-4" />
              Export Report
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Project
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Sale Amount
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Rate
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Commission
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredCommissions.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-8 text-center text-gray-500">
                      No commissions found
                    </td>
                  </tr>
                ) : (
                  filteredCommissions.map((commission) => (
                    <tr key={commission.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{commission.projectName}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">
                          ₹{parseFloat(commission.saleAmount || '0').toLocaleString()}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{commission.commissionRate}%</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-semibold text-green-600">
                          ₹{parseFloat(commission.commissionAmount || '0').toLocaleString()}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-500">
                          {new Date(commission.createdAt).toLocaleDateString()}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${commission.status === 'paid'
                            ? 'bg-green-100 text-green-800'
                            : commission.status === 'approved'
                              ? 'bg-blue-100 text-blue-800'
                              : 'bg-orange-100 text-orange-800'
                          }`}>
                          {commission.status}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Payment Info */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="font-semibold text-blue-900 mb-2">Payment Schedule</h3>
          <ul className="space-y-2 text-sm text-blue-800">
            <li>• Commissions are calculated when a sale is confirmed</li>
            <li>• Pending commissions are reviewed and approved within 7 business days</li>
            <li>• Approved commissions are paid on the 1st and 15th of each month</li>
            <li>• Payments are made via bank transfer to your registered account</li>
          </ul>
        </div>
      </div>
    </ChannelPartnerLayout>
  );
}
