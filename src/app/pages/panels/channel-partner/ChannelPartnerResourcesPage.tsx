import { Helmet } from 'react-helmet-async';
import { ChannelPartnerLayout } from '../../../components/panels/ChannelPartnerLayout';
import { 
  Download, 
  FileText, 
  Image, 
  Video, 
  Search, 
  Eye,
  Calendar,
  Share2,
  Megaphone,
  FolderOpen,
  Copy,
  Check,
  Link as LinkIcon,
  ExternalLink,
  QrCode
} from 'lucide-react';
import { materialServiceExtended, projectService, affiliateHelpers } from '../../../../data/services';
import { useState, useEffect } from 'react';
import { Material } from '../../../../data/types';

export function ChannelPartnerResourcesPage() {
  const [selectedTab, setSelectedTab] = useState<'daily-ads' | 'project-materials'>('daily-ads');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState<string>('all');
  const [copiedAdId, setCopiedAdId] = useState<string | null>(null);
  const [copiedLinkId, setCopiedLinkId] = useState<string | null>(null);

  // Get current partner info from localStorage
  const userId = localStorage.getItem('userId') || 'cp_demo_1';
  const partnersData = JSON.parse(localStorage.getItem('channelPartners') || '[]');
  const currentPartner = partnersData.find((p: any) => p.id === userId);
  const partnerCode = currentPartner?.partnerCode || 'RD15051985';
  const partnerName = currentPartner?.name || 'Partner';

  const projects = projectService.getAll();
  
  // Get materials by type
  const dailyAds = materialServiceExtended.getAllDailyAdsForPartners();
  const projectMaterials = materialServiceExtended.getAllProjectMaterialsForPartners();

  // Filter based on search and project
  const filteredMaterials = (selectedTab === 'daily-ads' ? dailyAds : projectMaterials).filter(material => {
    const matchesSearch = material.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          material.description?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesProject = selectedProject === 'all' || material.projectId === selectedProject;
    return matchesSearch && matchesProject;
  });

  // Group materials by project
  const materialsByProject = filteredMaterials.reduce((acc, material) => {
    const projectId = material.projectId || 'unassigned';
    if (!acc[projectId]) {
      acc[projectId] = [];
    }
    acc[projectId].push(material);
    return acc;
  }, {} as Record<string, Material[]>);

  const getProjectName = (projectId: string) => {
    if (projectId === 'unassigned') return 'General';
    const project = projects.find(p => p.id === projectId);
    return project?.name || 'Unknown Project';
  };

  const getCategoryIcon = (category: Material['category']) => {
    switch (category) {
      case 'brochure': return <FileText className="w-5 h-5" />;
      case 'layout': return <Image className="w-5 h-5" />;
      case 'video': return <Video className="w-5 h-5" />;
      case 'post':
      case 'ad': return <Megaphone className="w-5 h-5" />;
      default: return <FileText className="w-5 h-5" />;
    }
  };

  const getCategoryColor = (category: Material['category']) => {
    switch (category) {
      case 'brochure': return 'bg-blue-100 text-blue-700';
      case 'layout': return 'bg-purple-100 text-purple-700';
      case 'video': return 'bg-red-100 text-red-700';
      case 'post':
      case 'ad': return 'bg-green-100 text-green-700';
      case 'document': return 'bg-orange-100 text-orange-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getCategoryLabel = (category: Material['category']) => {
    return category.charAt(0).toUpperCase() + category.slice(1);
  };

  const handleDownload = (material: Material) => {
    if (!material.fileUrl) {
      alert('File URL not available');
      return;
    }

    if (material.fileUrl.startsWith('data:')) {
      const link = document.createElement('a');
      link.href = material.fileUrl;
      link.download = `${material.title}.${material.fileType?.toLowerCase() || 'file'}`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else {
      window.open(material.fileUrl, '_blank');
    }
  };

  const handleView = (material: Material) => {
    if (!material.fileUrl) {
      alert('File URL not available');
      return;
    }
    window.open(material.fileUrl, '_blank');
  };

  const handleCopyAdContent = (material: Material) => {
    if (material.adContent) {
      navigator.clipboard.writeText(material.adContent);
      setCopiedAdId(material.id);
      setTimeout(() => setCopiedAdId(null), 2000);
    }
  };

  // Generate affiliate link for material's project
  const getAffiliateLink = (projectId: string) => {
    return affiliateHelpers.generateAffiliateLink(projectId, partnerCode);
  };

  const handleCopyAffiliateLink = (projectId: string, materialId: string) => {
    const link = getAffiliateLink(projectId);
    navigator.clipboard.writeText(link);
    setCopiedLinkId(materialId);
    setTimeout(() => setCopiedLinkId(null), 2000);
  };

  const handleShareWhatsApp = (material: Material) => {
    const affiliateLink = getAffiliateLink(material.projectId);
    const message = material.adContent || `Check out ${material.title}!`;
    const whatsappLink = affiliateHelpers.generateWhatsAppLink(message, affiliateLink);
    window.open(whatsappLink, '_blank');
  };

  const handleShareFacebook = (material: Material) => {
    const affiliateLink = getAffiliateLink(material.projectId);
    const facebookLink = affiliateHelpers.generateFacebookLink(affiliateLink);
    window.open(facebookLink, '_blank');
  };

  const handleShareTwitter = (material: Material) => {
    const affiliateLink = getAffiliateLink(material.projectId);
    const message = material.title;
    const twitterLink = affiliateHelpers.generateTwitterLink(message, affiliateLink);
    window.open(twitterLink, '_blank');
  };

  const handleShareLinkedIn = (material: Material) => {
    const affiliateLink = getAffiliateLink(material.projectId);
    const linkedinLink = affiliateHelpers.generateLinkedInLink(affiliateLink);
    window.open(linkedinLink, '_blank');
  };

  return (
    <ChannelPartnerLayout>
      <Helmet>
        <title>Marketing Materials - Channel Partner Panel | Rudra Deva Agro Farmlands</title>
        <meta name="description" content="Access daily ads, brochures, and marketing materials with your affiliate links" />
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-[#1F5E3B] mb-2">Marketing Materials & Affiliate Links</h1>
          <p className="text-gray-600">Share materials on social media with your unique affiliate link: <span className="font-semibold text-[#1F5E3B]">{partnerCode}</span></p>
        </div>

        {/* Partner Code Display */}
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-[#1F5E3B] rounded-lg p-5 shadow-sm">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <div className="text-sm font-medium text-gray-600 mb-1">Your Channel Partner Code</div>
              <div className="text-3xl font-bold text-[#1F5E3B]">{partnerCode}</div>
              <p className="text-sm text-gray-600 mt-1">Use this code in all your affiliate links</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="text-right">
                <div className="text-sm text-gray-600">Sample Affiliate Link:</div>
                <div className="text-xs text-gray-500 mt-1 font-mono bg-white px-3 py-1 rounded border border-gray-200">
                  {window.location.origin}/projects?ref={partnerCode}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <FileText className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Total Materials</p>
                <p className="text-2xl font-semibold text-gray-900">{dailyAds.length + projectMaterials.length}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <Megaphone className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Daily ADs</p>
                <p className="text-2xl font-semibold text-green-600">{dailyAds.length}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-100 rounded-lg">
                <FolderOpen className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Project Materials</p>
                <p className="text-2xl font-semibold text-purple-600">{projectMaterials.length}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-orange-100 rounded-lg">
                <FolderOpen className="w-5 h-5 text-orange-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Projects</p>
                <p className="text-2xl font-semibold text-orange-600">{projects.length}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="border-b border-gray-200">
            <div className="flex">
              <button
                onClick={() => setSelectedTab('daily-ads')}
                className={`flex items-center gap-2 px-6 py-3 font-medium transition-colors border-b-2 ${
                  selectedTab === 'daily-ads'
                    ? 'border-[#1F5E3B] text-[#1F5E3B]'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                <Megaphone className="w-5 h-5" />
                Daily ADs & Posts
                <span className={`px-2 py-0.5 text-xs rounded-full ${
                  selectedTab === 'daily-ads' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'
                }`}>
                  {dailyAds.length}
                </span>
              </button>
              <button
                onClick={() => setSelectedTab('project-materials')}
                className={`flex items-center gap-2 px-6 py-3 font-medium transition-colors border-b-2 ${
                  selectedTab === 'project-materials'
                    ? 'border-[#1F5E3B] text-[#1F5E3B]'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                <FolderOpen className="w-5 h-5" />
                Project Materials
                <span className={`px-2 py-0.5 text-xs rounded-full ${
                  selectedTab === 'project-materials' ? 'bg-purple-100 text-purple-700' : 'bg-gray-100 text-gray-600'
                }`}>
                  {projectMaterials.length}
                </span>
              </button>
            </div>
          </div>

          {/* Search and Filter */}
          <div className="p-4 bg-gray-50 border-b border-gray-200">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search materials..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F5E3B]"
                />
              </div>

              <div className="relative">
                <FolderOpen className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <select
                  value={selectedProject}
                  onChange={(e) => setSelectedProject(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F5E3B] appearance-none bg-white"
                >
                  <option value="all">All Projects</option>
                  {projects.map(project => (
                    <option key={project.id} value={project.id}>{project.name}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="p-6">
            {filteredMaterials.length === 0 ? (
              <div className="text-center py-12">
                <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="font-semibold text-gray-900 mb-2">No materials found</h3>
                <p className="text-gray-600">
                  {(selectedTab === 'daily-ads' ? dailyAds : projectMaterials).length === 0
                    ? 'No materials have been shared yet. Check back later!'
                    : 'Try adjusting your search or filter criteria.'}
                </p>
              </div>
            ) : (
              <div className="space-y-6">
                {Object.entries(materialsByProject).map(([projectId, projectMats]) => (
                  <div key={projectId} className="border border-gray-200 rounded-lg overflow-hidden">
                    <div className="px-4 py-3 bg-gray-50 border-b border-gray-200">
                      <div className="flex items-center justify-between flex-wrap gap-2">
                        <div className="flex items-center gap-2">
                          <FolderOpen className="w-5 h-5 text-gray-600" />
                          <h3 className="font-semibold text-gray-900">{getProjectName(projectId)}</h3>
                          <span className="px-2 py-0.5 bg-gray-200 text-gray-700 text-xs rounded-full">
                            {projectMats.length}
                          </span>
                        </div>
                        {projectId !== 'unassigned' && (
                          <div className="flex items-center gap-2">
                            <span className="text-xs text-gray-600">Affiliate Link:</span>
                            <code className="text-xs bg-white px-2 py-1 rounded border border-gray-300 text-[#1F5E3B] font-mono">
                              ?ref={partnerCode}&project={projectId}
                            </code>
                          </div>
                        )}
                      </div>
                    </div>
                    
                    <div className="divide-y divide-gray-200">
                      {projectMats.map((material) => (
                        <div key={material.id} className="p-4 hover:bg-gray-50 transition-colors">
                          <div className="flex items-start gap-4">
                            {/* Thumbnail */}
                            <div className="flex-shrink-0">
                              {material.thumbnailUrl ? (
                                <img
                                  src={material.thumbnailUrl}
                                  alt={material.title}
                                  className="w-24 h-24 object-cover rounded-lg"
                                  onError={(e) => {
                                    (e.target as HTMLImageElement).style.display = 'none';
                                  }}
                                />
                              ) : (
                                <div className={`w-24 h-24 p-4 rounded-lg ${getCategoryColor(material.category)} flex items-center justify-center`}>
                                  {getCategoryIcon(material.category)}
                                </div>
                              )}
                            </div>

                            {/* Content */}
                            <div className="flex-1 min-w-0">
                              <h4 className="font-semibold text-gray-900 mb-1">{material.title}</h4>
                              <p className="text-sm text-gray-600 mb-3 line-clamp-2">{material.description}</p>

                              {/* Daily AD Content */}
                              {selectedTab === 'daily-ads' && material.adContent && (
                                <div className="mb-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                                  <div className="flex items-center justify-between mb-2">
                                    <p className="text-xs font-medium text-blue-900">AD Content / Caption:</p>
                                    <button
                                      onClick={() => handleCopyAdContent(material)}
                                      className="flex items-center gap-1 text-xs text-blue-700 hover:text-blue-900"
                                    >
                                      {copiedAdId === material.id ? (
                                        <>
                                          <Check className="w-3 h-3" />
                                          Copied!
                                        </>
                                      ) : (
                                        <>
                                          <Copy className="w-3 h-3" />
                                          Copy Caption
                                        </>
                                      )}
                                    </button>
                                  </div>
                                  <p className="text-sm text-blue-800 whitespace-pre-wrap">{material.adContent}</p>
                                </div>
                              )}

                              {/* Affiliate Link Section */}
                              <div className="mb-3 p-3 bg-green-50 border border-green-200 rounded-lg">
                                <div className="flex items-center justify-between mb-2">
                                  <p className="text-xs font-medium text-green-900 flex items-center gap-1">
                                    <LinkIcon className="w-3 h-3" />
                                    Your Affiliate Link:
                                  </p>
                                  <button
                                    onClick={() => handleCopyAffiliateLink(material.projectId, material.id)}
                                    className="flex items-center gap-1 text-xs text-green-700 hover:text-green-900"
                                  >
                                    {copiedLinkId === material.id ? (
                                      <>
                                        <Check className="w-3 h-3" />
                                        Copied!
                                      </>
                                    ) : (
                                      <>
                                        <Copy className="w-3 h-3" />
                                        Copy Link
                                      </>
                                    )}
                                  </button>
                                </div>
                                <p className="text-xs text-green-800 font-mono break-all bg-white px-2 py-1 rounded border border-green-300">
                                  {getAffiliateLink(material.projectId)}
                                </p>
                              </div>

                              {/* Meta Info */}
                              <div className="flex items-center gap-3 flex-wrap mb-3">
                                <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${getCategoryColor(material.category)}`}>
                                  {getCategoryLabel(material.category)}
                                </span>
                                {material.fileType && (
                                  <span className="px-2 py-0.5 bg-gray-100 text-gray-700 text-xs rounded">
                                    {material.fileType}
                                  </span>
                                )}
                                {material.fileSize && (
                                  <span className="text-xs text-gray-500">{material.fileSize}</span>
                                )}
                                {material.postDate && selectedTab === 'daily-ads' && (
                                  <span className="flex items-center gap-1 text-xs text-gray-500">
                                    <Calendar className="w-3 h-3" />
                                    {new Date(material.postDate).toLocaleDateString()}
                                  </span>
                                )}
                              </div>

                              {/* Social Share Buttons */}
                              <div className="mb-3">
                                <p className="text-xs font-medium text-gray-700 mb-2 flex items-center gap-1">
                                  <Share2 className="w-3 h-3" />
                                  Quick Share with Affiliate Link:
                                </p>
                                <div className="flex items-center gap-2 flex-wrap">
                                  <button
                                    onClick={() => handleShareWhatsApp(material)}
                                    className="flex items-center gap-1 px-3 py-1.5 text-xs bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors"
                                  >
                                    <Share2 className="w-3 h-3" />
                                    WhatsApp
                                  </button>
                                  <button
                                    onClick={() => handleShareFacebook(material)}
                                    className="flex items-center gap-1 px-3 py-1.5 text-xs bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
                                  >
                                    <Share2 className="w-3 h-3" />
                                    Facebook
                                  </button>
                                  <button
                                    onClick={() => handleShareTwitter(material)}
                                    className="flex items-center gap-1 px-3 py-1.5 text-xs bg-sky-500 hover:bg-sky-600 text-white rounded-lg transition-colors"
                                  >
                                    <Share2 className="w-3 h-3" />
                                    Twitter
                                  </button>
                                  <button
                                    onClick={() => handleShareLinkedIn(material)}
                                    className="flex items-center gap-1 px-3 py-1.5 text-xs bg-blue-700 hover:bg-blue-800 text-white rounded-lg transition-colors"
                                  >
                                    <Share2 className="w-3 h-3" />
                                    LinkedIn
                                  </button>
                                </div>
                              </div>

                              {/* Tags */}
                              {material.tags && material.tags.length > 0 && (
                                <div className="flex items-center gap-1 mb-3 flex-wrap">
                                  {material.tags.slice(0, 3).map((tag, idx) => (
                                    <span key={idx} className="text-xs text-gray-500">
                                      #{tag}
                                    </span>
                                  ))}
                                  {material.tags.length > 3 && (
                                    <span className="text-xs text-gray-400">+{material.tags.length - 3}</span>
                                  )}
                                </div>
                              )}

                              {/* Action Buttons */}
                              <div className="flex items-center gap-2">
                                <button 
                                  onClick={() => handleView(material)}
                                  className="flex items-center gap-1 px-3 py-1.5 text-sm text-[#1F5E3B] hover:bg-green-50 rounded-lg transition-colors border border-[#1F5E3B]"
                                >
                                  <Eye className="w-4 h-4" />
                                  View
                                </button>
                                {material.downloadable && (
                                  <button 
                                    onClick={() => handleDownload(material)}
                                    className="flex items-center gap-1 px-3 py-1.5 text-sm bg-[#1F5E3B] hover:bg-[#164a2e] text-white rounded-lg transition-colors"
                                  >
                                    <Download className="w-4 h-4" />
                                    Download
                                  </button>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Help Section */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="font-semibold text-blue-900 mb-3 flex items-center gap-2">
            <LinkIcon className="w-5 h-5" />
            How to Use Affiliate Links for Maximum Commissions
          </h3>
          <ul className="space-y-2 text-sm text-blue-800">
            <li className="flex items-start gap-2">
              <span className="text-blue-600 mt-0.5">•</span>
              <span><strong>Your Unique Code:</strong> {partnerCode} - This identifies all sales you generate!</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600 mt-0.5">•</span>
              <span><strong>Share on Social Media:</strong> Use the quick share buttons (WhatsApp, Facebook, Twitter, LinkedIn) - your affiliate link is automatically included!</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600 mt-0.5">•</span>
              <span><strong>Copy & Paste:</strong> Copy the affiliate link and share it via email, SMS, or any messaging app.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600 mt-0.5">•</span>
              <span><strong>Daily ADs:</strong> Share daily ads with your affiliate link every day to maintain visibility.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600 mt-0.5">•</span>
              <span><strong>Track Your Success:</strong> When someone clicks your link and makes a purchase, it's automatically tracked to you!</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600 mt-0.5">•</span>
              <span><strong>Earn Commissions:</strong> All sales through your affiliate link earn you commissions. Check the Commissions page for earnings!</span>
            </li>
          </ul>
        </div>
      </div>
    </ChannelPartnerLayout>
  );
}
