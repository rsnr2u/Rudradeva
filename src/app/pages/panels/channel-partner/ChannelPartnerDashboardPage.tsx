import { useState, useEffect } from 'react';
import { ChannelPartnerLayout } from '../../../components/panels/ChannelPartnerLayout';
import {
  Users,
  DollarSign,
  TrendingUp,
  CheckCircle,
  Clock,
  ArrowUpRight,
  Calendar,
  BookOpen,
  HelpCircle,
  Loader2
} from 'lucide-react';
import { Card, CardContent } from '../../../components/ui/card';
import {
  channelPartnerService,
  leadService,
  commissionService,
} from '../../../../data/services';
import { ChannelPartner, Lead, Commission } from '../../../../data/types';
import { Link } from 'react-router-dom';

export function ChannelPartnerDashboardPage() {
  const [data, setData] = useState({
    partner: null as ChannelPartner | null,
    leads: [] as Lead[],
    commissions: [] as Commission[],
  });
  const [isLoading, setIsLoading] = useState(true);

  // Get channel partner ID
  const partnerId = localStorage.getItem('userId') || 'agent-1';

  useEffect(() => {
    const fetchPartnerData = async () => {
      setIsLoading(true);
      try {
        const [partnerData, allLeads, allCommissions] = await Promise.all([
          channelPartnerService.fetchById(partnerId),
          leadService.syncAll(),
          commissionService.syncAll(),
        ]);

        const myLeads = (allLeads || []).filter(l => l.assignedTo === partnerId);
        const myCommissions = (allCommissions || []).filter(c => c.channelPartnerId === partnerId);

        setData({
          partner: partnerData || null,
          leads: myLeads,
          commissions: myCommissions
        });
      } catch (error) {
        console.error('Failed to fetch partner dashboard data:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchPartnerData();
  }, [partnerId]);

  const { partner, leads, commissions } = data;

  if (isLoading || !partner) {
    return (
      <ChannelPartnerLayout>
        <div className="flex flex-col items-center justify-center min-h-[400px]">
          <Loader2 className="w-12 h-12 text-[#1F5E3B] animate-spin mb-4" />
          <p className="text-gray-500">Loading your performance metrics...</p>
        </div>
      </ChannelPartnerLayout>
    );
  }

  // Calculate stats
  const bookedLeadsTotal = leads.filter(l => l.status === 'converted').length;
  const activeLeadsCount = leads.filter(l => l.status !== 'converted' && l.status !== 'lost').length;

  const paidCommissionSum = commissions
    .filter(c => c.status === 'paid')
    .reduce((sum, c) => sum + (parseFloat(c.commissionAmount) || 0), 0);

  const pendingCommissionSum = commissions
    .filter(c => c.status === 'pending' || c.status === 'approved')
    .reduce((sum, c) => sum + (parseFloat(c.commissionAmount) || 0), 0);

  const totalCommissionSum = commissions
    .filter(c => c.status !== 'cancelled')
    .reduce((sum, c) => sum + (parseFloat(c.commissionAmount) || 0), 0);

  // Recent leads
  const recentLeadsList = [...leads]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  return (
    <ChannelPartnerLayout>
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-[#1F5E3B] mb-2">Dashboard</h1>
          <p className="text-gray-600">Welcome back, {partner.name}! Track your performance here.</p>
        </div>

        {/* Channel Partner Guide Banner */}
        <Link to="/channel-partner/guide" className="block">
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-300 rounded-lg p-5 hover:shadow-lg transition-all group">
            <div className="flex items-center gap-4">
              <div className="flex-shrink-0 w-14 h-14 bg-blue-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                <HelpCircle className="w-8 h-8 text-white" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-semibold text-blue-900">New to the Panel? Read our Complete Guide!</h3>
                  <span className="px-2 py-0.5 bg-green-500 text-white text-xs font-medium rounded-full animate-pulse">NEW</span>
                </div>
                <p className="text-sm text-blue-700">
                  Learn how to use marketing materials, share affiliate links, track performance, and maximize your earnings.
                  <span className="font-medium underline ml-1 group-hover:text-blue-900">Click to view complete guide →</span>
                </p>
              </div>
            </div>
          </div>
        </Link>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="border border-gray-200 hover:shadow-lg transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="w-12 h-12 bg-[#1F5E3B] rounded-lg flex items-center justify-center">
                  <Users className="w-6 h-6 text-[#D4AF37]" />
                </div>
                <ArrowUpRight className="w-5 h-5 text-green-600" />
              </div>
              <div className="text-2xl font-bold text-[#1F5E3B] mb-1">{leads.length}</div>
              <div className="text-sm text-gray-600">Total Referrals</div>
            </CardContent>
          </Card>

          <Card className="border border-gray-200 hover:shadow-lg transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="w-12 h-12 bg-[#1F5E3B] rounded-lg flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-[#D4AF37]" />
                </div>
                <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded">
                  Booked
                </span>
              </div>
              <div className="text-2xl font-bold text-[#1F5E3B] mb-1">{bookedLeadsTotal}</div>
              <div className="text-sm text-gray-600">Successful Bookings</div>
            </CardContent>
          </Card>

          <Card className="border border-gray-200 hover:shadow-lg transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="w-12 h-12 bg-[#D4AF37] rounded-lg flex items-center justify-center">
                  <DollarSign className="w-6 h-6 text-white" />
                </div>
                <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded">
                  Paid
                </span>
              </div>
              <div className="text-2xl font-bold text-[#1F5E3B] mb-1">
                ₹{(paidCommissionSum / 1000).toFixed(0)}K
              </div>
              <div className="text-sm text-gray-600">Earned Commission</div>
            </CardContent>
          </Card>

          <Card className="border border-gray-200 hover:shadow-lg transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="w-12 h-12 bg-[#1F5E3B] rounded-lg flex items-center justify-center">
                  <Clock className="w-6 h-6 text-[#D4AF37]" />
                </div>
                <span className="text-xs font-medium text-orange-600 bg-orange-50 px-2 py-1 rounded">
                  Pending
                </span>
              </div>
              <div className="text-2xl font-bold text-[#1F5E3B] mb-1">
                ₹{(pendingCommissionSum / 1000).toFixed(0)}K
              </div>
              <div className="text-sm text-gray-600">Pending Commission</div>
            </CardContent>
          </Card>
        </div>

        {/* Charts and Tables Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Referrals */}
          <Card className="lg:col-span-2 border border-gray-200">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-4">
                <h3>My Recent Referrals</h3>
                <Link to="/channel-partner/leads" className="text-sm text-[#1F5E3B] hover:text-[#164a2e] font-medium">
                  View All
                </Link>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-2 px-2 text-sm font-medium text-gray-600">Customer</th>
                      <th className="text-left py-2 px-2 text-sm font-medium text-gray-600">Project</th>
                      <th className="text-left py-2 px-2 text-sm font-medium text-gray-600">Date</th>
                      <th className="text-left py-2 px-2 text-sm font-medium text-gray-600">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentLeadsList.map((lead) => (
                      <tr key={lead.id} className="border-b border-gray-100 hover:bg-[#f1f3f1]">
                        <td className="py-3 px-2">
                          <div className="text-sm font-medium text-gray-900">{lead.name}</div>
                          <div className="text-xs text-gray-500">{lead.phone}</div>
                        </td>
                        <td className="py-3 px-2 text-sm text-gray-700">{lead.projectInterest}</td>
                        <td className="py-3 px-2 text-sm text-gray-600">
                          {new Date(lead.createdAt).toLocaleDateString('en-IN')}
                        </td>
                        <td className="py-3 px-2">
                          <span className={`inline-block px-2 py-1 text-xs font-medium rounded ${lead.status === 'converted'
                              ? 'bg-green-100 text-green-700'
                              : lead.status === 'contacted'
                                ? 'bg-blue-100 text-blue-700'
                                : lead.status === 'negotiation'
                                  ? 'bg-yellow-100 text-yellow-700'
                                  : 'bg-gray-100 text-gray-700'
                            }`}>
                            {lead.status.replace('-', ' ')}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          {/* Commission Summary */}
          <Card className="border border-gray-200">
            <CardContent className="p-4">
              <h3 className="mb-4">Commission Summary</h3>
              <div className="space-y-4">
                <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-600">Total Earned</span>
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  </div>
                  <div className="text-xl font-bold text-green-700">
                    ₹{(paidCommissionSum / 1000).toFixed(0)}K
                  </div>
                  <div className="text-xs text-gray-600 mt-1">
                    {commissions.filter(c => c.status === 'paid').length} payments received
                  </div>
                </div>

                <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-600">Approved</span>
                    <TrendingUp className="w-5 h-5 text-blue-600" />
                  </div>
                  <div className="text-xl font-bold text-blue-700">
                    ₹{(commissions.filter(c => c.status === 'approved').reduce((sum, c) => sum + (parseFloat(c.commissionAmount) || 0), 0) / 1000).toFixed(0)}K
                  </div>
                  <div className="text-xs text-gray-600 mt-1">
                    {commissions.filter(c => c.status === 'approved').length} pending payout
                  </div>
                </div>

                <div className="p-3 bg-orange-50 border border-orange-200 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-600">Pending Approval</span>
                    <Clock className="w-5 h-5 text-orange-600" />
                  </div>
                  <div className="text-xl font-bold text-orange-700">
                    ₹{(commissions.filter(c => c.status === 'pending').reduce((sum, c) => sum + (parseFloat(c.commissionAmount) || 0), 0) / 1000).toFixed(0)}K
                  </div>
                  <div className="text-xs text-gray-600 mt-1">
                    {commissions.filter(c => c.status === 'pending').length} under review
                  </div>
                </div>

                <div className="p-3 bg-[#f1f3f1] rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-600">Total Potential</span>
                    <DollarSign className="w-5 h-5 text-[#1F5E3B]" />
                  </div>
                  <div className="text-xl font-bold text-[#1F5E3B]">
                    ₹{(totalCommissionSum / 1000).toFixed(0)}K
                  </div>
                  <div className="text-xs text-gray-600 mt-1">Lifetime earnings</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Performance Metrics */}
        <Card className="border border-gray-200">
          <CardContent className="p-4">
            <h3 className="mb-4">Performance Metrics</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="p-4 bg-[#f1f3f1] rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-600">Conversion Rate</span>
                  <TrendingUp className="w-5 h-5 text-[#1F5E3B] opacity-50" />
                </div>
                <div className="text-2xl font-bold text-[#1F5E3B]">
                  {leads.length > 0
                    ? ((bookedLeadsTotal / leads.length) * 100).toFixed(0)
                    : 0}%
                </div>
                <div className="text-xs text-gray-600 mt-1">Leads to bookings</div>
              </div>

              <div className="p-4 bg-[#f1f3f1] rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-600">Active Leads</span>
                  <Users className="w-5 h-5 text-[#1F5E3B] opacity-50" />
                </div>
                <div className="text-2xl font-bold text-[#1F5E3B]">{activeLeadsCount}</div>
                <div className="text-xs text-gray-600 mt-1">In pipeline</div>
              </div>

              <div className="p-4 bg-[#f1f3f1] rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-600">This Month</span>
                  <Calendar className="w-5 h-5 text-[#1F5E3B] opacity-50" />
                </div>
                <div className="text-2xl font-bold text-[#1F5E3B]">
                  {leads.filter(l => {
                    const leadDate = new Date(l.createdAt);
                    const now = new Date();
                    return leadDate.getMonth() === now.getMonth() &&
                      leadDate.getFullYear() === now.getFullYear();
                  }).length}
                </div>
                <div className="text-xs text-gray-600 mt-1">New leads</div>
              </div>

              <div className="p-4 bg-[#f1f3f1] rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-600">Avg Commission</span>
                  <DollarSign className="w-5 h-5 text-[#D4AF37] opacity-50" />
                </div>
                <div className="text-2xl font-bold text-[#1F5E3B]">
                  ₹{bookedLeadsTotal > 0
                    ? ((totalCommissionSum / bookedLeadsTotal) / 1000).toFixed(0)
                    : 0}K
                </div>
                <div className="text-xs text-gray-600 mt-1">Per booking</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </ChannelPartnerLayout>
  );
}