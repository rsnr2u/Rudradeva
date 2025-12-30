import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { ChannelPartnerLayout } from '../../../components/panels/ChannelPartnerLayout';
import {
  Link as LinkIcon,
  Copy,
  Check,
  ExternalLink,
  TrendingUp,
  Share2,
  Eye,
  BarChart3,
  Loader2
} from 'lucide-react';
import {
  projectService,
  channelPartnerService,
  affiliateHelpers,
  affiliateLinkService
} from '../../../../data/services';
import { Project, ChannelPartner, ShareStatistics } from '../../../../data/types';

export function ChannelPartnerAffiliateLinksPage() {
  const [copiedLinkId, setCopiedLinkId] = useState<string | null>(null);
  const [data, setData] = useState({
    partner: null as ChannelPartner | null,
    projects: [] as Project[],
    stats: {
      totalClicks: 0,
      totalConversions: 0,
      conversionRate: 0,
      clicksByProject: {} as Record<string, number>
    }
  });
  const [isLoading, setIsLoading] = useState(true);

  const userId = localStorage.getItem('userId') || 'agent-1';

  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      try {
        const [partner, projects, allClicks] = await Promise.all([
          channelPartnerService.fetchById(userId),
          projectService.syncAll(),
          affiliateLinkService.syncAll(),
        ]);

        const partnerClicks = (allClicks || []).filter(c => c.channelPartnerId === userId);
        const clicksByProject: Record<string, number> = {};
        partnerClicks.forEach(c => {
          clicksByProject[c.projectId] = (clicksByProject[c.projectId] || 0) + 1;
        });

        const totalClicks = partnerClicks.length;
        const totalConversions = partnerClicks.filter(c => c.converted).length;
        const conversionRate = totalClicks > 0 ? (totalConversions / totalClicks) * 100 : 0;

        setData({
          partner: partner || null,
          projects: projects || [],
          stats: {
            totalClicks,
            totalConversions,
            conversionRate,
            clicksByProject
          }
        });
      } catch (error) {
        console.error('Failed to load affiliate data:', error);
      } finally {
        setIsLoading(false);
      }
    };
    loadData();
  }, [userId]);

  const { partner, projects, stats } = data;

  if (isLoading || !partner) {
    return (
      <ChannelPartnerLayout>
        <div className="flex flex-col items-center justify-center min-h-[400px]">
          <Loader2 className="w-12 h-12 text-[#1F5E3B] animate-spin mb-4" />
          <p className="text-gray-500">Loading your affiliate links...</p>
        </div>
      </ChannelPartnerLayout>
    );
  }

  const handleCopyLink = (projectId: string) => {
    const link = affiliateHelpers.generateAffiliateLink(projectId, partner.partnerCode);
    navigator.clipboard.writeText(link);
    setCopiedLinkId(projectId);
    setTimeout(() => setCopiedLinkId(null), 2000);
  };

  const handleOpenLink = (projectId: string) => {
    const link = affiliateHelpers.generateAffiliateLink(projectId, partner.partnerCode);
    window.open(link, '_blank');
  };

  const handleShareWhatsApp = (project: Project) => {
    const link = affiliateHelpers.generateAffiliateLink(project.id, partner.partnerCode);
    const message = `🌳 Check out ${project.name}!\n\n${project.description}\n\nLocation: ${project.location}\nPrice: ${project.price}`;
    const whatsappLink = affiliateHelpers.generateWhatsAppLink(message, link);
    window.open(whatsappLink, '_blank');
  };

  const handleShareFacebook = (projectId: string) => {
    const link = affiliateHelpers.generateAffiliateLink(projectId, partner.partnerCode);
    const facebookLink = affiliateHelpers.generateFacebookLink(link);
    window.open(facebookLink, '_blank');
  };

  return (
    <ChannelPartnerLayout>
      <Helmet>
        <title>My Affiliate Links - Channel Partner Panel | Rudra Deva Agro Farmlands</title>
      </Helmet>

      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-[#1F5E3B] mb-2">My Affiliate Links</h1>
          <p className="text-gray-600">Share your unique affiliate links and earn commissions on every sale!</p>
        </div>

        {/* Partner Code Banner */}
        <div className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-lg p-6 text-white shadow-lg">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h2 className="text-2xl font-bold mb-2">Your Partner Code</h2>
              <div className="text-4xl font-bold mb-2">{partner.partnerCode}</div>
              <p className="text-green-100">This code is embedded in all your affiliate links</p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4 border border-white/30">
              <div className="text-sm text-green-100 mb-1">Total Clicks</div>
              <div className="text-3xl font-bold">{stats.totalClicks}</div>
            </div>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <LinkIcon className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Total Links</p>
                <p className="text-2xl font-semibold text-gray-900">{projects.length}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <Eye className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Total Clicks</p>
                <p className="text-2xl font-semibold text-green-600">{stats.totalClicks}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-100 rounded-lg">
                <TrendingUp className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Conversions</p>
                <p className="text-2xl font-semibold text-purple-600">{stats.totalConversions}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-orange-100 rounded-lg">
                <BarChart3 className="w-5 h-5 text-orange-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Conv. Rate</p>
                <p className="text-2xl font-semibold text-orange-600">{stats.conversionRate.toFixed(1)}%</p>
              </div>
            </div>
          </div>
        </div>

        {/* Project Links */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-[#1F5E3B]">Your Affiliate Links by Project</h2>
            <p className="text-sm text-gray-600 mt-1">Click to copy and share these links to earn commissions</p>
          </div>

          <div className="divide-y divide-gray-200">
            {projects.map((project) => {
              const affiliateLink = affiliateHelpers.generateAffiliateLink(project.id, partner.partnerCode);
              const projectClicks = stats.clicksByProject[project.id] || 0;

              return (
                <div key={project.id} className="p-6 hover:bg-gray-50 transition-colors">
                  <div className="flex items-start gap-4">
                    {/* Project Image */}
                    <div className="flex-shrink-0">
                      <img
                        src={project.image}
                        alt={project.name}
                        className="w-24 h-24 object-cover rounded-lg"
                      />
                    </div>

                    {/* Project Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-4 mb-2">
                        <div>
                          <h3 className="font-semibold text-gray-900 mb-1">{project.name}</h3>
                          <p className="text-sm text-gray-600 mb-1">{project.location}</p>
                          <div className="flex items-center gap-2 text-sm">
                            <span className={`px-2 py-0.5 rounded-full text-xs capitalize ${project.status === 'available' ? 'bg-green-100 text-green-700' :
                                project.status === 'sold' ? 'bg-red-100 text-red-700' :
                                  'bg-orange-100 text-orange-700'
                              }`}>
                              {project.status}
                            </span>
                            <span className="text-gray-500">•</span>
                            <span className="text-gray-700 font-medium">{project.price}</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-xs text-gray-500 mb-1">Clicks</div>
                          <div className="text-2xl font-bold text-[#1F5E3B]">{projectClicks}</div>
                        </div>
                      </div>

                      {/* Affiliate Link */}
                      <div className="mb-3 p-3 bg-gray-50 border border-gray-200 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <label className="text-xs font-medium text-gray-700 flex items-center gap-1">
                            <LinkIcon className="w-3 h-3" />
                            Affiliate Link:
                          </label>
                          <button
                            onClick={() => handleCopyLink(project.id)}
                            className="flex items-center gap-1 text-xs text-[#1F5E3B] hover:text-[#164a2e] font-medium"
                          >
                            {copiedLinkId === project.id ? (
                              <>
                                <Check className="w-3 h-3" />
                                Copied!
                              </>
                            ) : (
                              <>
                                <Copy className="w-3 h-3" />
                                Copy
                              </>
                            )}
                          </button>
                        </div>
                        <div className="flex items-center gap-2">
                          <input
                            type="text"
                            value={affiliateLink}
                            readOnly
                            className="flex-1 px-3 py-2 bg-white border border-gray-300 rounded text-xs font-mono text-gray-700"
                            onClick={(e) => e.currentTarget.select()}
                          />
                          <button
                            onClick={() => handleOpenLink(project.id)}
                            className="p-2 text-gray-600 hover:text-[#1F5E3B] hover:bg-white rounded transition-colors"
                            title="Open link"
                          >
                            <ExternalLink className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      {/* Quick Share Buttons */}
                      <div>
                        <p className="text-xs font-medium text-gray-700 mb-2 flex items-center gap-1">
                          <Share2 className="w-3 h-3" />
                          Quick Share:
                        </p>
                        <div className="flex items-center gap-2 flex-wrap">
                          <button
                            onClick={() => handleShareWhatsApp(project)}
                            className="flex items-center gap-1 px-3 py-1.5 text-xs bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors"
                          >
                            <Share2 className="w-3 h-3" />
                            WhatsApp
                          </button>
                          <button
                            onClick={() => handleShareFacebook(project.id)}
                            className="flex items-center gap-1 px-3 py-1.5 text-xs bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
                          >
                            <Share2 className="w-3 h-3" />
                            Facebook
                          </button>
                          <button
                            onClick={() => handleCopyLink(project.id)}
                            className="flex items-center gap-1 px-3 py-1.5 text-xs bg-gray-700 hover:bg-gray-800 text-white rounded-lg transition-colors"
                          >
                            <Copy className="w-3 h-3" />
                            Copy Link
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Tips Section */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-6">
          <h3 className="font-semibold text-blue-900 mb-3 flex items-center gap-2">
            <TrendingUp className="w-5 h-5" />
            Tips to Maximize Your Affiliate Earnings
          </h3>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-blue-800">
            <li className="flex items-start gap-2">
              <span className="text-blue-600 mt-0.5 flex-shrink-0">✓</span>
              <span><strong>Share Daily:</strong> Post your affiliate links on social media every day for maximum visibility</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600 mt-0.5 flex-shrink-0">✓</span>
              <span><strong>Use Multiple Platforms:</strong> Share on WhatsApp, Facebook, Instagram, LinkedIn, and Twitter</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600 mt-0.5 flex-shrink-0">✓</span>
              <span><strong>Personalize Your Message:</strong> Add your own insights about why the project is great</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600 mt-0.5 flex-shrink-0">✓</span>
              <span><strong>Target Your Audience:</strong> Share specific projects with people who match the investment profile</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600 mt-0.5 flex-shrink-0">✓</span>
              <span><strong>Track Performance:</strong> Monitor which links get the most clicks and focus on those projects</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600 mt-0.5 flex-shrink-0">✓</span>
              <span><strong>Follow Up:</strong> When someone clicks your link, follow up with them personally to close the sale</span>
            </li>
          </ul>
        </div>
      </div>
    </ChannelPartnerLayout>
  );
}
