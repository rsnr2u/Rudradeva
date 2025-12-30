import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { AdminLayout } from '../../../components/panels/AdminLayout';
import { useNavigate, useParams } from 'react-router-dom';
import { 
  ArrowLeft, 
  Save, 
  Upload, 
  FileText, 
  X, 
  Tag, 
  Eye, 
  Download, 
  Image as ImageIcon,
  Megaphone,
  FolderOpen,
  Calendar,
  Share2
} from 'lucide-react';
import { materialService, projectService } from '../../../../data/services';
import { Material } from '../../../../data/types';

export function AdminMaterialFormPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = !!id;

  const projects = projectService.getAll();

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    materialType: 'daily-ad' as Material['materialType'],
    projectId: '',
    projectName: '',
    category: 'post' as Material['category'],
    
    // Daily AD fields
    postDate: new Date().toISOString().split('T')[0],
    adContent: '',
    socialPlatforms: [] as string[],
    
    // File fields
    fileUrl: '',
    fileType: '',
    fileSize: '',
    thumbnailUrl: '',
    
    // Settings
    status: 'active' as Material['status'],
    visibleToPartners: true,
    downloadable: true,
    tags: [] as string[],
    uploadedBy: 'Admin',
  });

  const [tagInput, setTagInput] = useState('');
  const [uploadedFileName, setUploadedFileName] = useState('');
  const [uploadedThumbnailName, setUploadedThumbnailName] = useState('');
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([]);

  const socialPlatformOptions = ['Facebook', 'Instagram', 'WhatsApp', 'Twitter', 'LinkedIn', 'YouTube'];

  useEffect(() => {
    if (isEdit && id) {
      const material = materialService.getById(id);
      if (material) {
        setFormData({
          title: material.title,
          description: material.description,
          materialType: material.materialType,
          projectId: material.projectId,
          projectName: material.projectName || '',
          category: material.category,
          postDate: material.postDate || new Date().toISOString().split('T')[0],
          adContent: material.adContent || '',
          socialPlatforms: material.socialPlatforms || [],
          fileUrl: material.fileUrl || '',
          fileType: material.fileType || '',
          fileSize: material.fileSize || '',
          thumbnailUrl: material.thumbnailUrl || '',
          status: material.status,
          visibleToPartners: material.visibleToPartners,
          downloadable: material.downloadable,
          tags: material.tags || [],
          uploadedBy: material.uploadedBy || 'Admin',
        });
        setSelectedPlatforms(material.socialPlatforms || []);
      }
    }
  }, [id, isEdit]);

  // Update project name when project is selected
  useEffect(() => {
    if (formData.projectId) {
      const project = projects.find(p => p.id === formData.projectId);
      if (project) {
        setFormData(prev => ({ ...prev, projectName: project.name }));
      }
    }
  }, [formData.projectId, projects]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.projectId) {
      alert('Please select a project');
      return;
    }

    const submitData = {
      ...formData,
      socialPlatforms: selectedPlatforms,
    };
    
    if (isEdit && id) {
      materialService.update(id, submitData);
      alert('Material updated successfully!');
    } else {
      materialService.create(submitData);
      alert('Material created successfully!');
    }
    
    navigate('/admin/materials');
  };

  const handleAddTag = () => {
    if (tagInput.trim() && !formData.tags.includes(tagInput.trim())) {
      setFormData({
        ...formData,
        tags: [...formData.tags, tagInput.trim()]
      });
      setTagInput('');
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setFormData({
      ...formData,
      tags: formData.tags.filter(tag => tag !== tagToRemove)
    });
  };

  const handleTagInputKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddTag();
    }
  };

  const togglePlatform = (platform: string) => {
    setSelectedPlatforms(prev =>
      prev.includes(platform)
        ? prev.filter(p => p !== platform)
        : [...prev, platform]
    );
  };

  // File upload handler
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      const fileExtension = file.name.split('.').pop()?.toUpperCase() || '';
      const fileSizeInMB = (file.size / (1024 * 1024)).toFixed(2);

      setFormData({
        ...formData,
        fileUrl: base64String,
        fileType: fileExtension,
        fileSize: `${fileSizeInMB} MB`,
      });
      setUploadedFileName(file.name);
    };
    reader.readAsDataURL(file);
  };

  // Thumbnail upload handler
  const handleThumbnailUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('Please upload an image file for thumbnail');
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      setFormData({
        ...formData,
        thumbnailUrl: base64String,
      });
      setUploadedThumbnailName(file.name);
    };
    reader.readAsDataURL(file);
  };

  return (
    <AdminLayout>
      <Helmet>
        <title>{isEdit ? 'Edit Material' : 'Add Material'} - Admin Panel | Rudra Deva Agro Farmlands</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate('/admin/materials')}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-[#1F5E3B]">{isEdit ? 'Edit Material' : 'Add New Material'}</h1>
            <p className="text-gray-600">
              {isEdit ? 'Update material details' : 'Create a new material for channel partners'}
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Material Type Selection */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-[#1F5E3B] mb-4">Material Type</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <label className={`relative flex items-center gap-4 p-4 border-2 rounded-lg cursor-pointer transition-all ${
                formData.materialType === 'daily-ad'
                  ? 'border-[#1F5E3B] bg-green-50'
                  : 'border-gray-300 hover:border-gray-400'
              }`}>
                <input
                  type="radio"
                  name="materialType"
                  value="daily-ad"
                  checked={formData.materialType === 'daily-ad'}
                  onChange={(e) => setFormData({ ...formData, materialType: e.target.value as Material['materialType'], category: 'post' })}
                  className="hidden"
                />
                <div className={`p-3 rounded-lg ${formData.materialType === 'daily-ad' ? 'bg-[#1F5E3B]' : 'bg-gray-100'}`}>
                  <Megaphone className={`w-6 h-6 ${formData.materialType === 'daily-ad' ? 'text-white' : 'text-gray-600'}`} />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Daily AD / Post</p>
                  <p className="text-sm text-gray-600">Promotional content for social media</p>
                </div>
              </label>

              <label className={`relative flex items-center gap-4 p-4 border-2 rounded-lg cursor-pointer transition-all ${
                formData.materialType === 'project-material'
                  ? 'border-[#1F5E3B] bg-green-50'
                  : 'border-gray-300 hover:border-gray-400'
              }`}>
                <input
                  type="radio"
                  name="materialType"
                  value="project-material"
                  checked={formData.materialType === 'project-material'}
                  onChange={(e) => setFormData({ ...formData, materialType: e.target.value as Material['materialType'], category: 'brochure' })}
                  className="hidden"
                />
                <div className={`p-3 rounded-lg ${formData.materialType === 'project-material' ? 'bg-[#1F5E3B]' : 'bg-gray-100'}`}>
                  <FolderOpen className={`w-6 h-6 ${formData.materialType === 'project-material' ? 'text-white' : 'text-gray-600'}`} />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Project Material</p>
                  <p className="text-sm text-gray-600">Brochures, layouts, documents</p>
                </div>
              </label>
            </div>
          </div>

          {/* Basic Information */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-[#1F5E3B] mb-4">Basic Information</h2>
            
            <div className="space-y-4">
              {/* Project Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Project <span className="text-red-600">*</span>
                </label>
                <select
                  value={formData.projectId}
                  onChange={(e) => setFormData({ ...formData, projectId: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F5E3B]"
                  required
                >
                  <option value="">Select a project</option>
                  {projects.map(project => (
                    <option key={project.id} value={project.id}>{project.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Title <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F5E3B]"
                  required
                  placeholder={formData.materialType === 'daily-ad' ? 'e.g., Summer Sale Post - Day 1' : 'e.g., Project Brochure - Main'}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={3}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F5E3B]"
                  placeholder="Brief description of the material"
                />
              </div>

              {/* Category based on type */}
              {formData.materialType === 'project-material' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Category
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value as Material['category'] })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F5E3B]"
                  >
                    <option value="brochure">Brochure</option>
                    <option value="layout">Layout/Plan</option>
                    <option value="document">Document</option>
                    <option value="video">Video</option>
                    <option value="image">Image</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              )}

              {formData.materialType === 'daily-ad' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Category
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value as Material['category'] })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F5E3B]"
                  >
                    <option value="post">Post</option>
                    <option value="ad">Advertisement</option>
                    <option value="video">Video</option>
                    <option value="image">Image</option>
                  </select>
                </div>
              )}
            </div>
          </div>

          {/* Daily AD Specific Fields */}
          {formData.materialType === 'daily-ad' && (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-[#1F5E3B] mb-4 flex items-center gap-2">
                <Megaphone className="w-5 h-5" />
                Daily AD Details
              </h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    Post Date
                  </label>
                  <input
                    type="date"
                    value={formData.postDate}
                    onChange={(e) => setFormData({ ...formData, postDate: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F5E3B]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    AD Content / Caption
                  </label>
                  <textarea
                    value={formData.adContent}
                    onChange={(e) => setFormData({ ...formData, adContent: e.target.value })}
                    rows={5}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F5E3B]"
                    placeholder="Write the caption or content for this ad post..."
                  />
                  <p className="mt-1 text-xs text-gray-500">This content can be shared directly on social media platforms</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                    <Share2 className="w-4 h-4" />
                    Social Media Platforms
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {socialPlatformOptions.map(platform => (
                      <button
                        key={platform}
                        type="button"
                        onClick={() => togglePlatform(platform)}
                        className={`px-4 py-2 rounded-lg border-2 transition-all ${
                          selectedPlatforms.includes(platform)
                            ? 'border-[#1F5E3B] bg-green-50 text-[#1F5E3B]'
                            : 'border-gray-300 text-gray-700 hover:border-gray-400'
                        }`}
                      >
                        {platform}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* File Upload Section */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-[#1F5E3B] mb-4 flex items-center gap-2">
              <Upload className="w-5 h-5" />
              File Upload
            </h2>
            
            <div className="space-y-6">
              {/* Main File Upload */}
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 bg-gray-50">
                <div className="text-center">
                  <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-base font-semibold text-gray-900 mb-2">Upload File</h3>
                  <p className="text-sm text-gray-600 mb-4">
                    {formData.materialType === 'daily-ad' 
                      ? 'Upload the ad image, video, or graphic'
                      : 'Upload the material file (PDF, image, video, etc.)'}
                  </p>
                  
                  <label className="inline-flex items-center gap-2 px-6 py-3 bg-[#1F5E3B] text-white rounded-lg cursor-pointer hover:bg-[#164a2c] transition-colors">
                    <Upload className="w-5 h-5" />
                    Choose File
                    <input
                      type="file"
                      onChange={handleFileUpload}
                      className="hidden"
                      accept="*/*"
                    />
                  </label>
                  
                  {uploadedFileName && (
                    <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg inline-block">
                      <p className="text-sm text-green-800 flex items-center gap-2">
                        <FileText className="w-4 h-4" />
                        <span className="font-medium">Uploaded:</span> {uploadedFileName}
                      </p>
                      {formData.fileSize && (
                        <p className="text-xs text-green-700 mt-1">
                          Size: {formData.fileSize} | Type: {formData.fileType}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* OR Divider */}
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-300"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-4 bg-white text-gray-500 font-medium">OR enter URL manually</span>
                </div>
              </div>

              {/* Manual URL Entry */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  File URL / Path
                </label>
                <input
                  type="text"
                  value={formData.fileUrl}
                  onChange={(e) => setFormData({ ...formData, fileUrl: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F5E3B]"
                  placeholder="https://example.com/file.pdf"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    File Type
                  </label>
                  <input
                    type="text"
                    value={formData.fileType}
                    onChange={(e) => setFormData({ ...formData, fileType: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F5E3B]"
                    placeholder="e.g., PDF, JPG, MP4"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    File Size
                  </label>
                  <input
                    type="text"
                    value={formData.fileSize}
                    onChange={(e) => setFormData({ ...formData, fileSize: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F5E3B]"
                    placeholder="e.g., 2.5 MB"
                  />
                </div>
              </div>

              {/* Thumbnail Upload */}
              <div className="border-t border-gray-200 pt-6">
                <h3 className="text-base font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <ImageIcon className="w-5 h-5 text-gray-700" />
                  Thumbnail / Preview Image
                </h3>
                
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 bg-gray-50">
                  <div className="text-center">
                    <ImageIcon className="w-10 h-10 text-gray-400 mx-auto mb-3" />
                    <p className="text-sm text-gray-600 mb-4">
                      Upload a thumbnail for better visual presentation
                    </p>
                    
                    <label className="inline-flex items-center gap-2 px-6 py-2 bg-purple-600 text-white rounded-lg cursor-pointer hover:bg-purple-700 transition-colors">
                      <ImageIcon className="w-4 h-4" />
                      Choose Thumbnail
                      <input
                        type="file"
                        onChange={handleThumbnailUpload}
                        className="hidden"
                        accept="image/*"
                      />
                    </label>
                    
                    {uploadedThumbnailName && (
                      <div className="mt-3 p-2 bg-purple-50 border border-purple-200 rounded inline-block">
                        <p className="text-sm text-purple-800 flex items-center gap-2">
                          <ImageIcon className="w-4 h-4" />
                          {uploadedThumbnailName}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="relative my-4">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-300"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-4 bg-white text-gray-500">OR</span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Thumbnail URL
                  </label>
                  <input
                    type="text"
                    value={formData.thumbnailUrl}
                    onChange={(e) => setFormData({ ...formData, thumbnailUrl: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F5E3B]"
                    placeholder="https://example.com/thumbnail.jpg"
                  />
                </div>

                {formData.thumbnailUrl && (
                  <div className="mt-4">
                    <p className="text-sm font-medium text-gray-700 mb-2">Thumbnail Preview:</p>
                    <div className="w-full h-48 border-2 border-dashed border-gray-300 rounded-lg overflow-hidden bg-gray-50">
                      <img
                        src={formData.thumbnailUrl}
                        alt="Thumbnail preview"
                        className="w-full h-full object-contain"
                        onError={(e) => {
                          (e.target as HTMLImageElement).style.display = 'none';
                        }}
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Settings & Visibility */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-[#1F5E3B] mb-4">Settings & Visibility</h2>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <label className="font-medium text-gray-900 flex items-center gap-2">
                    <Eye className="w-5 h-5 text-gray-600" />
                    Visible to Channel Partners
                  </label>
                  <p className="text-sm text-gray-600 mt-1">
                    Allow channel partners to view this material
                  </p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.visibleToPartners}
                    onChange={(e) => setFormData({ ...formData, visibleToPartners: e.target.checked })}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-green-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#1F5E3B]"></div>
                </label>
              </div>

              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <label className="font-medium text-gray-900 flex items-center gap-2">
                    <Download className="w-5 h-5 text-gray-600" />
                    Downloadable
                  </label>
                  <p className="text-sm text-gray-600 mt-1">
                    Allow channel partners to download this material
                  </p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.downloadable}
                    onChange={(e) => setFormData({ ...formData, downloadable: e.target.checked })}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-green-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#1F5E3B]"></div>
                </label>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Status
                </label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value as Material['status'] })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F5E3B]"
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                  <option value="archived">Archived</option>
                </select>
              </div>
            </div>
          </div>

          {/* Tags */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-[#1F5E3B] mb-4 flex items-center gap-2">
              <Tag className="w-5 h-5" />
              Tags
            </h2>
            
            <div className="space-y-4">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyPress={handleTagInputKeyPress}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F5E3B]"
                  placeholder="Add a tag (press Enter)"
                />
                <button
                  type="button"
                  onClick={handleAddTag}
                  className="px-4 py-2 bg-[#1F5E3B] text-white rounded-lg hover:bg-[#164a2e] transition-colors"
                >
                  Add
                </button>
              </div>

              {formData.tags.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {formData.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm"
                    >
                      #{tag}
                      <button
                        type="button"
                        onClick={() => handleRemoveTag(tag)}
                        className="hover:text-blue-900"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Submit Buttons */}
          <div className="flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => navigate('/admin/materials')}
              className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex items-center gap-2 px-6 py-2 bg-[#1F5E3B] text-white rounded-lg hover:bg-[#164a2e] transition-colors"
            >
              <Save className="w-5 h-5" />
              {isEdit ? 'Update Material' : 'Create Material'}
            </button>
          </div>
        </form>
      </div>
    </AdminLayout>
  );
}
