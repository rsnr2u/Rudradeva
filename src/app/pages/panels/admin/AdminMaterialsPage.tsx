import { Helmet } from 'react-helmet-async';
import { AdminLayout } from '../../../components/panels/AdminLayout';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Plus,
  Search,
  Filter,
  FileText,
  Image as ImageIcon,
  Video,
  Edit,
  Trash2,
  Eye,
  Calendar,
  FolderOpen,
  Megaphone,
  Loader2
} from 'lucide-react';
import { materialService, projectService } from '../../../../data/services';
import { Material, Project } from '../../../../data/types';

export function AdminMaterialsPage() {
  const navigate = useNavigate();
  const [materials, setMaterials] = useState<Material[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTab, setSelectedTab] = useState<'daily-ads' | 'project-materials'>('daily-ads');
  const [selectedProject, setSelectedProject] = useState<string>('all');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setIsLoading(true);
    try {
      const [materialsData, projectsData] = await Promise.all([
        materialService.syncAll(),
        projectService.syncAll()
      ]);
      setMaterials(materialsData || []);
      setProjects(projectsData || []);
    } catch (error) {
      console.error('Failed to load materials data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this material?')) {
      try {
        await materialService.delete(id);
        loadData();
      } catch (error) {
        alert('Failed to delete material');
      }
    }
  };

  const filteredMaterials = materials.filter(material => {
    const matchesTab = selectedTab === 'daily-ads'
      ? material.materialType === 'daily-ad'
      : material.materialType === 'project-material';

    const matchesSearch = (material.title || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (material.description || '').toLowerCase().includes(searchQuery.toLowerCase());

    const matchesProject = selectedProject === 'all' || material.projectId === selectedProject;

    return matchesTab && matchesSearch && matchesProject;
  });

  const materialsByProject = filteredMaterials.reduce((acc, material) => {
    const projectId = material.projectId || 'unassigned';
    if (!acc[projectId]) {
      acc[projectId] = [];
    }
    acc[projectId].push(material);
    return acc;
  }, {} as Record<string, Material[]>);

  const getProjectName = (projectId: string) => {
    if (projectId === 'unassigned') return 'Unassigned';
    const project = projects.find(p => p.id === projectId);
    return project?.name || 'Unknown Project';
  };

  const getCategoryIcon = (category: Material['category']) => {
    switch (category) {
      case 'brochure': return <FileText className="w-5 h-5" />;
      case 'layout': return <ImageIcon className="w-5 h-5" />;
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

  const dailyAdsCount = materials.filter(m => m.materialType === 'daily-ad').length;
  const projectMaterialsCount = materials.filter(m => m.materialType === 'project-material').length;

  if (isLoading) {
    return (
      <AdminLayout>
        <div className="flex flex-col items-center justify-center min-h-[400px]">
          <Loader2 className="w-12 h-12 text-[#1F5E3B] animate-spin mb-4" />
          <p className="text-gray-500">Loading materials...</p>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <Helmet>
        <title>Materials Management - Admin Panel | Rudra Deva Agro Farmlands</title>
      </Helmet>

      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-[#1F5E3B] mb-2">Materials Management</h1>
            <p className="text-gray-600">Manage daily ads and project-specific materials for channel partners</p>
          </div>
          <button
            onClick={() => navigate('/admin/materials/new')}
            className="flex items-center gap-2 px-4 py-2 bg-[#1F5E3B] text-white rounded-lg hover:bg-[#164a2e] transition-colors"
          >
            <Plus className="w-5 h-5" />
            Add Material
          </button>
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
                <p className="text-2xl font-semibold text-gray-900">{materials.length}</p>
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
                <p className="text-2xl font-semibold text-green-600">{dailyAdsCount}</p>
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
                <p className="text-2xl font-semibold text-purple-600">{projectMaterialsCount}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-orange-100 rounded-lg">
                <Eye className="w-5 h-5 text-orange-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Visible to Partners</p>
                <p className="text-2xl font-semibold text-orange-600">
                  {materials.filter(m => m.visibleToPartners).length}
                </p>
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
                className={`flex items-center gap-2 px-6 py-3 font-medium transition-colors border-b-2 ${selectedTab === 'daily-ads'
                    ? 'border-[#1F5E3B] text-[#1F5E3B]'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
              >
                <Megaphone className="w-5 h-5" />
                Daily ADs & Posts
                <span className={`px-2 py-0.5 text-xs rounded-full ${selectedTab === 'daily-ads' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'
                  }`}>
                  {dailyAdsCount}
                </span>
              </button>
              <button
                onClick={() => setSelectedTab('project-materials')}
                className={`flex items-center gap-2 px-6 py-3 font-medium transition-colors border-b-2 ${selectedTab === 'project-materials'
                    ? 'border-[#1F5E3B] text-[#1F5E3B]'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
              >
                <FolderOpen className="w-5 h-5" />
                Project Materials
                <span className={`px-2 py-0.5 text-xs rounded-full ${selectedTab === 'project-materials' ? 'bg-purple-100 text-purple-700' : 'bg-gray-100 text-gray-600'
                  }`}>
                  {projectMaterialsCount}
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
                <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <select
                  value={selectedProject}
                  onChange={(e) => setSelectedProject(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F5E3B] appearance-none bg-white font-inherit"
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
                <p className="text-gray-600 mb-4">
                  {materials.length === 0
                    ? 'Get started by creating your first material'
                    : 'Try adjusting your search or filter criteria'}
                </p>
                <button
                  onClick={() => navigate('/admin/materials/new')}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-[#1F5E3B] text-white rounded-lg hover:bg-[#164a2e] transition-colors"
                >
                  <Plus className="w-5 h-5" />
                  Add Material
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                {Object.entries(materialsByProject).map(([projectId, projectMaterials]) => (
                  <div key={projectId} className="border border-gray-200 rounded-lg overflow-hidden">
                    <div className="px-4 py-3 bg-gray-50 border-b border-gray-200 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <FolderOpen className="w-5 h-5 text-gray-600" />
                        <h3 className="font-semibold text-gray-900">{getProjectName(projectId)}</h3>
                        <span className="px-2 py-0.5 bg-gray-200 text-gray-700 text-xs rounded-full">
                          {projectMaterials.length}
                        </span>
                      </div>
                    </div>

                    <div className="divide-y divide-gray-200">
                      {projectMaterials.map((material) => (
                        <div key={material.id} className="p-4 hover:bg-gray-50 transition-colors">
                          <div className="flex items-start gap-4">
                            {/* Thumbnail */}
                            <div className="flex-shrink-0">
                              {material.thumbnailUrl ? (
                                <img
                                  src={material.thumbnailUrl}
                                  alt={material.title}
                                  className="w-20 h-20 object-cover rounded-lg"
                                  onError={(e) => {
                                    (e.target as HTMLImageElement).style.display = 'none';
                                  }}
                                />
                              ) : (
                                <div className={`w-20 h-20 p-3 rounded-lg ${getCategoryColor(material.category)} flex items-center justify-center`}>
                                  {getCategoryIcon(material.category)}
                                </div>
                              )}
                            </div>

                            {/* Content */}
                            <div className="flex-1 min-w-0">
                              <div className="flex items-start justify-between gap-4 mb-2">
                                <div>
                                  <h4 className="font-semibold text-gray-900 mb-1">{material.title}</h4>
                                  <p className="text-sm text-gray-600 line-clamp-2">{material.description}</p>
                                </div>
                              </div>

                              {/* Meta Info */}
                              <div className="flex items-center gap-3 flex-wrap mb-3">
                                <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${getCategoryColor(material.category)}`}>
                                  {material.category}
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
                                {material.visibleToPartners && (
                                  <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs rounded">
                                    Visible to Partners
                                  </span>
                                )}
                                {material.status === 'inactive' && (
                                  <span className="px-2 py-0.5 bg-red-100 text-red-700 text-xs rounded">
                                    Inactive
                                  </span>
                                )}
                              </div>

                              {/* Actions */}
                              <div className="flex items-center gap-2">
                                <button
                                  onClick={() => navigate(`/admin/materials/${material.id}/edit`)}
                                  className="flex items-center gap-1 px-3 py-1.5 text-sm text-[#1F5E3B] hover:bg-green-50 rounded-lg transition-colors"
                                >
                                  <Edit className="w-4 h-4" />
                                  Edit
                                </button>
                                <button
                                  onClick={() => handleDelete(material.id)}
                                  className="flex items-center gap-1 px-3 py-1.5 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                >
                                  <Trash2 className="w-4 h-4" />
                                  Delete
                                </button>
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
      </div>
    </AdminLayout>
  );
}
