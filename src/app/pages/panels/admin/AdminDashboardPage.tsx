import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AdminLayout } from '../../../components/panels/AdminLayout';
import {
  Users,
  FolderOpen,
  MessageSquare,
  TrendingUp,
  DollarSign,
  UserPlus,
  Calendar,
  ArrowUpRight,
  Loader2
} from 'lucide-react';
import { Card, CardContent } from '../../../components/ui/card';
import {
  projectService,
  enquiryService,
  channelPartnerService,
  leadService,
  commissionService,
} from '../../../../data/services';
import { Project, Enquiry, ChannelPartner, Lead, Commission } from '../../../../data/types';

export function AdminDashboardPage() {
  const navigate = useNavigate();
  const [data, setData] = useState({
    projects: [] as Project[],
    enquiries: [] as Enquiry[],
    partners: [] as ChannelPartner[],
    leads: [] as Lead[],
    commissions: [] as Commission[],
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [projects, enquiries, partners, leads, commissions] = await Promise.all([
          projectService.syncAll(),
          enquiryService.syncAll(),
          channelPartnerService.syncAll(),
          leadService.syncAll(),
          commissionService.syncAll(),
        ]);

        setData({ projects, enquiries, partners, leads, commissions });
      } catch (error) {
        console.error('Failed to fetch dashboard data:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchDashboardData();
  }, []);

  const { projects, enquiries, partners, leads, commissions } = data;

  // Calculate stats
  const totalRevenue = commissions
    .filter(c => c.status === 'paid' || c.status === 'approved')
    .reduce((sum, c) => sum + (parseFloat(c.saleAmount) || 0), 0);

  const totalCommissions = commissions
    .filter(c => c.status === 'paid' || c.status === 'approved')
    .reduce((sum, c) => sum + (parseFloat(c.commissionAmount) || 0), 0);

  const activePartners = partners.filter(p => p.status === 'active').length;
  const newEnquiries = enquiries.filter(e => e.status === 'pending').length;

  // Recent leads
  const recentLeads = [...leads]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  if (isLoading) {
    return (
      <AdminLayout>
        <div className="flex flex-col items-center justify-center min-h-[400px]">
          <Loader2 className="w-12 h-12 text-[#1F5E3B] animate-spin mb-4" />
          <p className="text-gray-500">Loading your dashboard analytics...</p>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-[#1F5E3B] mb-2">Dashboard</h1>
          <p className="text-gray-600">Welcome back! Here's what's happening today.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="border border-gray-200 hover:shadow-lg transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="w-12 h-12 bg-[#1F5E3B] rounded-lg flex items-center justify-center">
                  <FolderOpen className="w-6 h-6 text-[#D4AF37]" />
                </div>
                <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded">
                  Active
                </span>
              </div>
              <div className="text-2xl font-bold text-[#1F5E3B] mb-1">{projects.length}</div>
              <div className="text-sm text-gray-600">Total Projects</div>
            </CardContent>
          </Card>

          <Card className="border border-gray-200 hover:shadow-lg transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="w-12 h-12 bg-[#1F5E3B] rounded-lg flex items-center justify-center">
                  <UserPlus className="w-6 h-6 text-[#D4AF37]" />
                </div>
                <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded">
                  {activePartners} Active
                </span>
              </div>
              <div className="text-2xl font-bold text-[#1F5E3B] mb-1">{partners.length}</div>
              <div className="text-sm text-gray-600">Total Channel Partners</div>
            </CardContent>
          </Card>

          <Card className="border border-gray-200 hover:shadow-lg transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="w-12 h-12 bg-[#1F5E3B] rounded-lg flex items-center justify-center">
                  <MessageSquare className="w-6 h-6 text-[#D4AF37]" />
                </div>
                {newEnquiries > 0 && (
                  <span className="text-xs font-medium text-orange-600 bg-orange-50 px-2 py-1 rounded">
                    {newEnquiries} New
                  </span>
                )}
              </div>
              <div className="text-2xl font-bold text-[#1F5E3B] mb-1">{enquiries.length}</div>
              <div className="text-sm text-gray-600">Total Enquiries</div>
            </CardContent>
          </Card>

          <Card className="border border-gray-200 hover:shadow-lg transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="w-12 h-12 bg-[#D4AF37] rounded-lg flex items-center justify-center">
                  <DollarSign className="w-6 h-6 text-white" />
                </div>
                <ArrowUpRight className="w-5 h-5 text-green-600" />
              </div>
              <div className="text-2xl font-bold text-[#1F5E3B] mb-1">
                ₹{(totalRevenue / 100000).toFixed(1)}L
              </div>
              <div className="text-sm text-gray-600">Total Revenue</div>
            </CardContent>
          </Card>
        </div>

        {/* Charts and Tables Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Leads */}
          <Card className="lg:col-span-2 border border-gray-200">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-4">
                <h3>Recent Leads</h3>
                <button
                  onClick={() => navigate('/admin/leads')}
                  className="text-sm text-[#1F5E3B] hover:text-[#164a2e] font-medium"
                >
                  View All
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-2 px-2 text-sm font-medium text-gray-600">Customer</th>
                      <th className="text-left py-2 px-2 text-sm font-medium text-gray-600">Project</th>
                      <th className="text-left py-2 px-2 text-sm font-medium text-gray-600">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentLeads.length === 0 ? (
                      <tr>
                        <td colSpan={3} className="py-8 text-center text-gray-500 text-sm">No recent leads</td>
                      </tr>
                    ) : (
                      recentLeads.map((lead) => (
                        <tr key={lead.id} className="border-b border-gray-100 hover:bg-[#f1f3f1]">
                          <td className="py-3 px-2">
                            <div className="text-sm font-medium text-gray-900">{lead.name}</div>
                            <div className="text-xs text-gray-500">{lead.phone}</div>
                          </td>
                          <td className="py-3 px-2 text-sm text-gray-700">{lead.projectInterest}</td>
                          <td className="py-3 px-2">
                            <span className={`inline-block px-2 py-1 text-xs font-medium rounded ${lead.status === 'converted'
                              ? 'bg-green-100 text-green-700'
                              : lead.status === 'contacted'
                                ? 'bg-blue-100 text-blue-700'
                                : 'bg-yellow-100 text-yellow-700'
                              }`}>
                              {lead.status}
                            </span>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <Card className="border border-gray-200">
            <CardContent className="p-4">
              <h3 className="mb-4">Quick Stats</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-[#f1f3f1] rounded-lg">
                  <div>
                    <div className="text-sm text-gray-600 mb-1">Total Leads</div>
                    <div className="text-xl font-bold text-[#1F5E3B]">{leads.length}</div>
                  </div>
                  <Users className="w-8 h-8 text-[#1F5E3B] opacity-50" />
                </div>

                <div className="flex items-center justify-between p-3 bg-[#f1f3f1] rounded-lg">
                  <div>
                    <div className="text-sm text-gray-600 mb-1">Pending Enquiries</div>
                    <div className="text-xl font-bold text-[#1F5E3B]">{newEnquiries}</div>
                  </div>
                  <MessageSquare className="w-8 h-8 text-[#1F5E3B] opacity-50" />
                </div>

                <div className="flex items-center justify-between p-3 bg-[#f1f3f1] rounded-lg">
                  <div>
                    <div className="text-sm text-gray-600 mb-1">Commissions Paid</div>
                    <div className="text-xl font-bold text-[#1F5E3B]">
                      ₹{(totalCommissions / 100000).toFixed(1)}L
                    </div>
                  </div>
                  <DollarSign className="w-8 h-8 text-[#D4AF37] opacity-50" />
                </div>

                <div className="flex items-center justify-between p-3 bg-[#f1f3f1] rounded-lg">
                  <div>
                    <div className="text-sm text-gray-600 mb-1">Revenue Rank</div>
                    <div className="text-xl font-bold text-[#1F5E3B]">High</div>
                  </div>
                  <TrendingUp className="w-8 h-8 text-[#1F5E3B] opacity-50" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Top Performing Agents */}
        <Card className="border border-gray-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-4">
              <h3>Top Performing Channel Partners</h3>
              <button
                onClick={() => navigate('/admin/partners')}
                className="text-sm text-[#1F5E3B] hover:text-[#164a2e] font-medium"
              >
                View All
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {partners.length === 0 ? (
                <div className="md:col-span-3 text-center py-8 text-gray-500">No channel partners found</div>
              ) : (
                partners.slice(0, 3).map((partner, index) => (
                  <div key={partner.id} className="p-4 bg-[#f1f3f1] rounded-lg">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-12 h-12 bg-[#1F5E3B] rounded-full flex items-center justify-center relative">
                        <span className="text-white font-semibold">{partner.name.charAt(0)}</span>
                        {index === 0 && (
                          <div className="absolute -top-1 -right-1 w-5 h-5 bg-[#D4AF37] rounded-full flex items-center justify-center text-white text-xs font-bold">
                            1
                          </div>
                        )}
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900">{partner.name}</div>
                        <div className="text-xs text-gray-500">{partner.partnerCode}</div>
                      </div>
                    </div>
                    <div className="space-y-2">
                      {/* Note: Partner stats should ideally be aggregated from leads/commissions in a real app */}
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Referrals</span>
                        {/* We use 0 as fallback if not provided by API */}
                        <span className="font-semibold text-[#1F5E3B]">
                          {leads.filter(l => l.assignedTo === partner.id).length}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Commission</span>
                        <span className="font-semibold text-[#D4AF37]">
                          {commissions
                            .filter(c => c.channelPartnerId === partner.id && (c.status === 'paid' || c.status === 'approved'))
                            .reduce((sum, c) => sum + (parseFloat(c.commissionAmount) || 0), 0) / 1000}K
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}