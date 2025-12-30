import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { ChannelPartnerLayout } from '../../../components/panels/ChannelPartnerLayout';
import { Search, MapPin, IndianRupee, Ruler, Eye, Share2, Download, Loader2 } from 'lucide-react';
import { projectService } from '../../../../data/services';
import { Project } from '../../../../data/types';

export function ChannelPartnerProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    setIsLoading(true);
    try {
      const data = await projectService.syncAll();
      setProjects(data || []);
    } catch (error) {
      console.error('Failed to load projects:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || project.status.toLowerCase() === filterStatus.toLowerCase();
    return matchesSearch && matchesStatus;
  });

  const handleShare = (project: Project) => {
    const shareText = `Check out ${project.name} - Premium agricultural land investment opportunity!\n\nLocation: ${project.location}\nPrice: ${project.price}\n\nContact us for more details!`;

    if (navigator.share) {
      navigator.share({
        title: project.name,
        text: shareText,
        url: window.location.origin + '/projects/' + project.id,
      }).catch(() => { });
    } else {
      navigator.clipboard.writeText(shareText);
      alert('Project details copied to clipboard!');
    }
  };

  const handleDownloadBrochure = (project: Project) => {
    alert(`Downloading brochure for ${project.name}...`);
  };

  if (isLoading) {
    return (
      <ChannelPartnerLayout>
        <div className="flex flex-col items-center justify-center min-h-[400px]">
          <Loader2 className="w-12 h-12 text-[#1F5E3B] animate-spin mb-4" />
          <p className="text-gray-500">Loading projects...</p>
        </div>
      </ChannelPartnerLayout>
    );
  }

  return (
    <ChannelPartnerLayout>
      <Helmet>
        <title>Projects - Channel Partner Panel | Rudra Deva Agro Farmlands</title>
      </Helmet>
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-[#1F5E3B] mb-2">Projects</h1>
          <p className="text-gray-600">Browse and promote available projects to earn commissions</p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search projects..."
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
              <option value="available">Available</option>
              <option value="Active">Active</option>
              <option value="reserved">Reserved</option>
              <option value="sold">Sold</option>
            </select>
          </div>
        </div>

        {/* Projects Grid */}
        {filteredProjects.length === 0 ? (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
            <p className="text-gray-500">No projects found</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <div key={project.id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
                {/* Project Image */}
                <div className="relative h-48 bg-gray-200">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#1F5E3B] to-[#164a2e]">
                      <span className="text-white text-4xl font-semibold">
                        {project.name.charAt(0)}
                      </span>
                    </div>
                  )}
                  {/* Status Badge */}
                  <div className="absolute top-3 right-3">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${project.status.toLowerCase() === 'available' || project.status.toLowerCase() === 'active'
                        ? 'bg-green-100 text-green-700'
                        : project.status.toLowerCase() === 'reserved'
                          ? 'bg-orange-100 text-orange-700'
                          : 'bg-gray-100 text-gray-700'
                      }`}>
                      {project.status}
                    </span>
                  </div>
                </div>

                {/* Project Details */}
                <div className="p-4 space-y-3">
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">{project.name}</h3>
                    <div className="flex items-center gap-1 text-sm text-gray-500">
                      <MapPin className="w-4 h-4" />
                      <span>{project.location}</span>
                    </div>
                  </div>

                  <p className="text-sm text-gray-600 line-clamp-2">{project.description}</p>

                  {/* Price and Area */}
                  <div className="grid grid-cols-2 gap-3 pt-3 border-t border-gray-200">
                    <div>
                      <p className="text-xs text-gray-500 mb-1">Price</p>
                      <div className="flex items-center gap-1">
                        <IndianRupee className="w-4 h-4 text-[#1F5E3B]" />
                        <span className="font-semibold text-gray-900">{project.price}</span>
                      </div>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 mb-1">Area</p>
                      <div className="flex items-center gap-1">
                        <Ruler className="w-4 h-4 text-[#1F5E3B]" />
                        <span className="font-semibold text-gray-900">{project.area}</span>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="grid grid-cols-3 gap-2 pt-3">
                    <button
                      onClick={() => window.open(`/projects/${project.id}`, '_blank')}
                      className="flex items-center justify-center gap-1 px-3 py-2 text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors"
                      title="View Details"
                    >
                      <Eye className="w-4 h-4" />
                      <span className="hidden sm:inline">View</span>
                    </button>
                    <button
                      onClick={() => handleShare(project)}
                      className="flex items-center justify-center gap-1 px-3 py-2 text-sm bg-[#1F5E3B] hover:bg-[#164a2e] text-white rounded-lg transition-colors"
                      title="Share Project"
                    >
                      <Share2 className="w-4 h-4" />
                      <span className="hidden sm:inline">Share</span>
                    </button>
                    <button
                      onClick={() => handleDownloadBrochure(project)}
                      className="flex items-center justify-center gap-1 px-3 py-2 text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors"
                      title="Download Brochure"
                    >
                      <Download className="w-4 h-4" />
                      <span className="hidden sm:inline">Info</span>
                    </button>
                  </div>

                  {/* Commission Info */}
                  <div className="pt-3 border-t border-gray-200">
                    <div className="bg-green-50 rounded-lg p-2 text-center">
                      <p className="text-xs text-gray-600">Commission Rate</p>
                      <p className="font-semibold text-green-700">5-10% on Sales</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Help Section */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="font-semibold text-blue-900 mb-2">How to Promote Projects</h3>
          <ul className="space-y-2 text-sm text-blue-800">
            <li>• Click <strong>Share</strong> to get your unique referral link</li>
            <li>• Use <strong>Download</strong> to get project brochures and marketing materials</li>
            <li>• Track your referrals and commissions in the <strong>My Referrals</strong> section</li>
            <li>• Contact your team leader for customized marketing support</li>
          </ul>
        </div>
      </div>
    </ChannelPartnerLayout>
  );
}
