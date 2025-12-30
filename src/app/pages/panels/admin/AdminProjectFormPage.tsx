import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { AdminLayout } from '../../../components/panels/AdminLayout';
import { Save, X, Plus, Trash2 } from 'lucide-react';
import { projectService } from '../../../../data/services';
import { Project } from '../../../../data/types';

export function AdminProjectFormPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = Boolean(id);

  const [formData, setFormData] = useState({
    name: '',
    location: '',
    price: '',
    originalPrice: '',
    offerPrice: '',
    area: '',
    status: 'available' as Project['status'],
    image: '',
    description: '',
    amenities: [] as string[],
    commission: '',
    bookingAmount: '',
    roi: '',
    annualIncome: '',
    trees: 0,
    treeType: '',
    yieldPerTree: '',
    marketValue: '',
    managementPeriod: '',
    profitShare: '',
    // SEO fields
    seoMetaTitle: '',
    seoMetaDescription: '',
    seoMetaKeywords: '',
    seoUrlSlug: '',
    seoOgImage: '',
  });

  const [newAmenity, setNewAmenity] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (isEdit && id) {
      const project = projectService.getById(id);
      if (project) {
        setFormData({
          name: project.name,
          location: project.location,
          price: project.price,
          originalPrice: project.originalPrice || '',
          offerPrice: project.offerPrice || '',
          area: project.area,
          status: project.status,
          image: project.image,
          description: project.description,
          amenities: project.amenities || [],
          commission: project.commission || '',
          bookingAmount: project.bookingAmount || '',
          roi: project.roi || '',
          annualIncome: project.annualIncome || '',
          trees: project.trees || 0,
          treeType: project.treeType || '',
          yieldPerTree: project.yieldPerTree || '',
          marketValue: project.marketValue || '',
          managementPeriod: project.managementPeriod || '',
          profitShare: project.profitShare || '',
          // SEO fields
          seoMetaTitle: project.seo?.metaTitle || '',
          seoMetaDescription: project.seo?.metaDescription || '',
          seoMetaKeywords: project.seo?.metaKeywords || '',
          seoUrlSlug: project.seo?.urlSlug || '',
          seoOgImage: project.seo?.ogImage || '',
        });
      }
    }
  }, [isEdit, id]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleAddAmenity = () => {
    if (newAmenity.trim()) {
      setFormData(prev => ({ 
        ...prev, 
        amenities: [...prev.amenities, newAmenity.trim()] 
      }));
      setNewAmenity('');
    }
  };

  const handleRemoveAmenity = (index: number) => {
    setFormData(prev => ({ 
      ...prev, 
      amenities: prev.amenities.filter((_, i) => i !== index) 
    }));
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.name.trim()) newErrors.name = 'Project name is required';
    if (!formData.location.trim()) newErrors.location = 'Location is required';
    if (!formData.price.trim()) newErrors.price = 'Price is required';
    if (!formData.area.trim()) newErrors.area = 'Area is required';
    if (!formData.description.trim()) newErrors.description = 'Description is required';
    if (!formData.image.trim()) newErrors.image = 'Image URL is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validate()) return;

    // Prepare data with SEO object
    const projectData = {
      name: formData.name,
      location: formData.location,
      price: formData.price,
      originalPrice: formData.originalPrice,
      offerPrice: formData.offerPrice,
      area: formData.area,
      status: formData.status,
      image: formData.image,
      description: formData.description,
      amenities: formData.amenities,
      commission: formData.commission,
      bookingAmount: formData.bookingAmount,
      roi: formData.roi,
      annualIncome: formData.annualIncome,
      trees: formData.trees,
      treeType: formData.treeType,
      yieldPerTree: formData.yieldPerTree,
      marketValue: formData.marketValue,
      managementPeriod: formData.managementPeriod,
      profitShare: formData.profitShare,
      seo: {
        metaTitle: formData.seoMetaTitle,
        metaDescription: formData.seoMetaDescription,
        metaKeywords: formData.seoMetaKeywords,
        urlSlug: formData.seoUrlSlug,
        ogImage: formData.seoOgImage,
      },
    };

    if (isEdit && id) {
      projectService.update(id, projectData);
    } else {
      projectService.create(projectData);
    }
    
    navigate('/admin/projects');
  };

  return (
    <AdminLayout>
      <Helmet>
        <title>{isEdit ? 'Edit Project' : 'Add New Project'} - Admin Panel | Rudra Deva Agro Farmlands</title>
        <meta name="description" content={isEdit ? 'Update agricultural land project details and information' : 'Create a new agricultural land investment project'} />
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-[#1F5E3B] mb-2">
              {isEdit ? 'Edit Project' : 'Add New Project'}
            </h1>
            <p className="text-gray-600">
              {isEdit ? 'Update project details' : 'Create a new agricultural land project'}
            </p>
          </div>
          <button
            onClick={() => navigate('/admin/projects')}
            className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-4 h-4" />
            Cancel
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 space-y-6">
          {/* Basic Information */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Basic Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Project Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent ${
                    errors.name ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="e.g., Narayana Vanam - 1"
                />
                {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Location <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent ${
                    errors.location ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="e.g., Guntur, Andhra Pradesh"
                />
                {errors.location && <p className="mt-1 text-sm text-red-500">{errors.location}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Price <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent ${
                    errors.price ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="e.g., ₹25 Lakhs - ₹50 Lakhs"
                />
                {errors.price && <p className="mt-1 text-sm text-red-500">{errors.price}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Area <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="area"
                  value={formData.area}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent ${
                    errors.area ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="e.g., 1000 - 5000 sq.ft"
                />
                {errors.area && <p className="mt-1 text-sm text-red-500">{errors.area}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Original Price
                </label>
                <input
                  type="text"
                  name="originalPrice"
                  value={formData.originalPrice}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent"
                  placeholder="e.g., ₹30 Lakhs"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Offer Price
                </label>
                <input
                  type="text"
                  name="offerPrice"
                  value={formData.offerPrice}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent"
                  placeholder="e.g., ₹25 Lakhs"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Status <span className="text-red-500">*</span>
                </label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent"
                >
                  <option value="available">Available</option>
                  <option value="sold">Sold</option>
                  <option value="reserved">Reserved</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Image URL <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="image"
                  value={formData.image}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent ${
                    errors.image ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="https://example.com/image.jpg"
                />
                {errors.image && <p className="mt-1 text-sm text-red-500">{errors.image}</p>}
              </div>
            </div>

            <div className="mt-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description <span className="text-red-500">*</span>
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows={4}
                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent ${
                  errors.description ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="Describe the project..."
              />
              {errors.description && <p className="mt-1 text-sm text-red-500">{errors.description}</p>}
            </div>
          </div>

          {/* Financial Details */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Financial Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Commission
                </label>
                <input
                  type="text"
                  name="commission"
                  value={formData.commission}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent"
                  placeholder="e.g., 5-10%"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Booking Amount
                </label>
                <input
                  type="text"
                  name="bookingAmount"
                  value={formData.bookingAmount}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent"
                  placeholder="e.g., ₹50,000"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  ROI
                </label>
                <input
                  type="text"
                  name="roi"
                  value={formData.roi}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent"
                  placeholder="e.g., 12-15% annually"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Annual Income
                </label>
                <input
                  type="text"
                  name="annualIncome"
                  value={formData.annualIncome}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent"
                  placeholder="e.g., ₹1.5 - 2 Lakhs"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Profit Share
                </label>
                <input
                  type="text"
                  name="profitShare"
                  value={formData.profitShare}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent"
                  placeholder="e.g., 70:30"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Management Period
                </label>
                <input
                  type="text"
                  name="managementPeriod"
                  value={formData.managementPeriod}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent"
                  placeholder="e.g., 5 years"
                />
              </div>
            </div>
          </div>

          {/* Cultivation Details */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Cultivation Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Number of Trees
                </label>
                <input
                  type="number"
                  name="trees"
                  value={formData.trees}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent"
                  placeholder="e.g., 50"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tree Type
                </label>
                <input
                  type="text"
                  name="treeType"
                  value={formData.treeType}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent"
                  placeholder="e.g., Avocado (Hass variety)"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Yield Per Tree
                </label>
                <input
                  type="text"
                  name="yieldPerTree"
                  value={formData.yieldPerTree}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent"
                  placeholder="e.g., 30-50 kg/year"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Market Value
                </label>
                <input
                  type="text"
                  name="marketValue"
                  value={formData.marketValue}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent"
                  placeholder="e.g., ₹150-200/kg"
                />
              </div>
            </div>
          </div>

          {/* Amenities */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Amenities</h3>
            <div className="flex gap-2 mb-3">
              <input
                type="text"
                value={newAmenity}
                onChange={(e) => setNewAmenity(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddAmenity())}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent"
                placeholder="Enter amenity"
              />
              <button
                type="button"
                onClick={handleAddAmenity}
                className="px-4 py-2 bg-[#1F5E3B] text-white rounded-lg hover:bg-[#164a2e] transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {formData.amenities.map((amenity, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 px-3 py-1 bg-[#f1f3f1] rounded-full"
                >
                  <span className="text-sm text-gray-700">{amenity}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveAmenity(index)}
                    className="text-red-600 hover:text-red-700"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* SEO Settings */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">SEO Settings</h3>
            <p className="text-sm text-gray-600 mb-4">Optimize this project for search engines</p>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Meta Title
                  <span className="text-gray-500 font-normal ml-1">(Recommended: 50-60 characters)</span>
                </label>
                <input
                  type="text"
                  name="seoMetaTitle"
                  value={formData.seoMetaTitle}
                  onChange={handleChange}
                  maxLength={70}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent"
                  placeholder="e.g., Narayana Vanam - 1 | Premium Agro Farmland in Guntur"
                />
                <p className="text-xs text-gray-500 mt-1">{formData.seoMetaTitle.length}/70 characters</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Meta Description
                  <span className="text-gray-500 font-normal ml-1">(Recommended: 150-160 characters)</span>
                </label>
                <textarea
                  name="seoMetaDescription"
                  value={formData.seoMetaDescription}
                  onChange={handleChange}
                  maxLength={200}
                  rows={3}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent"
                  placeholder="e.g., Invest in premium agro farmland with high ROI. Sustainable farming with avocado cultivation. Located in Guntur, Andhra Pradesh."
                />
                <p className="text-xs text-gray-500 mt-1">{formData.seoMetaDescription.length}/200 characters</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Meta Keywords
                  <span className="text-gray-500 font-normal ml-1">(Comma-separated)</span>
                </label>
                <input
                  type="text"
                  name="seoMetaKeywords"
                  value={formData.seoMetaKeywords}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent"
                  placeholder="e.g., agro farmland, farmland investment, avocado cultivation, Guntur farmland"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  URL Slug
                  <span className="text-gray-500 font-normal ml-1">(Used in page URL)</span>
                </label>
                <input
                  type="text"
                  name="seoUrlSlug"
                  value={formData.seoUrlSlug}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent"
                  placeholder="e.g., narayana-vanam-1-guntur"
                />
                <p className="text-xs text-gray-500 mt-1">URL: /projects/{formData.seoUrlSlug || 'your-slug-here'}</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  OG Image URL
                  <span className="text-gray-500 font-normal ml-1">(For social media sharing)</span>
                </label>
                <input
                  type="text"
                  name="seoOgImage"
                  value={formData.seoOgImage}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent"
                  placeholder="https://example.com/social-share-image.jpg"
                />
                <p className="text-xs text-gray-500 mt-1">Recommended size: 1200x630px</p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4 border-t border-gray-200">
            <button
              type="submit"
              className="flex items-center gap-2 px-6 py-2 bg-[#1F5E3B] hover:bg-[#164a2e] text-white rounded-lg transition-colors"
            >
              <Save className="w-4 h-4" />
              {isEdit ? 'Update Project' : 'Create Project'}
            </button>
            <button
              type="button"
              onClick={() => navigate('/admin/projects')}
              className="px-6 py-2 text-gray-700 hover:bg-gray-100 border border-gray-300 rounded-lg transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </AdminLayout>
  );
}