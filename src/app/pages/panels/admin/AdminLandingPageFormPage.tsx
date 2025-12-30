import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { AdminLayout } from '../../../components/panels/AdminLayout';
import { ImageUpload, MultipleImageUpload } from '../../../components/panels/ImageUpload';
import { Save, X, Plus, Trash2, MoveUp, MoveDown } from 'lucide-react';
import { landingPageService } from '../../../../data/services';
import { LandingPageSection } from '../../../../data/types';

export function AdminLandingPageFormPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = Boolean(id);

  const [formData, setFormData] = useState({
    title: '',
    urlSlug: '',
    status: 'draft' as 'published' | 'draft',
    bannerImages: [] as string[],
    bannerTitle: '',
    bannerSubtitle: '',
    bannerCTA: '',
    bannerCTALink: '',
    seoMetaTitle: '',
    seoMetaDescription: '',
    seoMetaKeywords: '',
    seoOgImage: '',
  });

  const [sections, setSections] = useState<LandingPageSection[]>([]);
  const [newBannerImage, setNewBannerImage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (isEdit && id) {
      const page = landingPageService.getById(id);
      if (page) {
        setFormData({
          title: page.title,
          urlSlug: page.urlSlug,
          status: page.status,
          bannerImages: page.bannerImages,
          bannerTitle: page.bannerTitle,
          bannerSubtitle: page.bannerSubtitle,
          bannerCTA: page.bannerCTA || '',
          bannerCTALink: page.bannerCTALink || '',
          seoMetaTitle: page.seo?.metaTitle || '',
          seoMetaDescription: page.seo?.metaDescription || '',
          seoMetaKeywords: page.seo?.metaKeywords || '',
          seoOgImage: page.seo?.ogImage || '',
        });
        setSections(page.sections);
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

  const handleAddBannerImage = () => {
    if (newBannerImage.trim()) {
      setFormData(prev => ({
        ...prev,
        bannerImages: [...prev.bannerImages, newBannerImage.trim()]
      }));
      setNewBannerImage('');
    }
  };

  const handleRemoveBannerImage = (index: number) => {
    setFormData(prev => ({
      ...prev,
      bannerImages: prev.bannerImages.filter((_, i) => i !== index)
    }));
  };

  const handleAddSection = () => {
    const newSection: LandingPageSection = {
      id: `section_${Date.now()}`,
      type: 'text',
      title: '',
      content: '',
      order: sections.length,
    };
    setSections(prev => [...prev, newSection]);
  };

  const handleUpdateSection = (index: number, updates: Partial<LandingPageSection>) => {
    setSections(prev => prev.map((section, i) => 
      i === index ? { ...section, ...updates } : section
    ));
  };

  const handleRemoveSection = (index: number) => {
    setSections(prev => prev.filter((_, i) => i !== index).map((section, i) => ({
      ...section,
      order: i
    })));
  };

  const handleMoveSection = (index: number, direction: 'up' | 'down') => {
    if (direction === 'up' && index > 0) {
      const newSections = [...sections];
      [newSections[index], newSections[index - 1]] = [newSections[index - 1], newSections[index]];
      setSections(newSections.map((section, i) => ({ ...section, order: i })));
    } else if (direction === 'down' && index < sections.length - 1) {
      const newSections = [...sections];
      [newSections[index], newSections[index + 1]] = [newSections[index + 1], newSections[index]];
      setSections(newSections.map((section, i) => ({ ...section, order: i })));
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.title.trim()) newErrors.title = 'Title is required';
    if (!formData.urlSlug.trim()) newErrors.urlSlug = 'URL slug is required';
    if (!formData.bannerTitle.trim()) newErrors.bannerTitle = 'Banner title is required';
    if (formData.bannerImages.length === 0) newErrors.bannerImages = 'At least one banner image is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validate()) return;

    const pageData = {
      title: formData.title,
      urlSlug: formData.urlSlug,
      status: formData.status,
      bannerImages: formData.bannerImages,
      bannerTitle: formData.bannerTitle,
      bannerSubtitle: formData.bannerSubtitle,
      bannerCTA: formData.bannerCTA,
      bannerCTALink: formData.bannerCTALink,
      sections: sections,
      seo: {
        metaTitle: formData.seoMetaTitle,
        metaDescription: formData.seoMetaDescription,
        metaKeywords: formData.seoMetaKeywords,
        urlSlug: formData.urlSlug,
        ogImage: formData.seoOgImage,
      },
    };

    if (isEdit && id) {
      landingPageService.update(id, pageData);
    } else {
      landingPageService.create(pageData);
    }
    
    navigate('/admin/landing-pages');
  };

  return (
    <AdminLayout>
      <Helmet>
        <title>{isEdit ? 'Edit Landing Page' : 'Create Landing Page'} - Admin Panel | Rudra Deva Agro Farmlands</title>
        <meta name="description" content={isEdit ? 'Update landing page content' : 'Create a new custom landing page'} />
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-[#1F5E3B] mb-2">
              {isEdit ? 'Edit Landing Page' : 'Create Landing Page'}
            </h1>
            <p className="text-gray-600">
              {isEdit ? 'Update landing page details' : 'Create a new custom landing page'}
            </p>
          </div>
          <button
            onClick={() => navigate('/admin/landing-pages')}
            className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-4 h-4" />
            Cancel
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Info */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 space-y-4">
            <h3 className="text-lg font-semibold text-gray-900">Basic Information</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Page Title <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent ${
                    errors.title ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="e.g., Narayana Vanam - 1"
                />
                {errors.title && <p className="mt-1 text-sm text-red-500">{errors.title}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  URL Slug <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="urlSlug"
                  value={formData.urlSlug}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent ${
                    errors.urlSlug ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="e.g., narayana-vanam-1"
                />
                <p className="text-xs text-gray-500 mt-1">URL: /{formData.urlSlug || 'your-slug'}</p>
                {errors.urlSlug && <p className="mt-1 text-sm text-red-500">{errors.urlSlug}</p>}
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
                  <option value="draft">Draft</option>
                  <option value="published">Published</option>
                </select>
              </div>
            </div>
          </div>

          {/* Banner Section */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 space-y-4">
            <h3 className="text-lg font-semibold text-gray-900">Banner / Hero Section</h3>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Banner Title <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="bannerTitle"
                value={formData.bannerTitle}
                onChange={handleChange}
                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent ${
                  errors.bannerTitle ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="Main banner heading"
              />
              {errors.bannerTitle && <p className="mt-1 text-sm text-red-500">{errors.bannerTitle}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Banner Subtitle
              </label>
              <input
                type="text"
                name="bannerSubtitle"
                value={formData.bannerSubtitle}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent"
                placeholder="Supporting text"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  CTA Button Text
                </label>
                <input
                  type="text"
                  name="bannerCTA"
                  value={formData.bannerCTA}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent"
                  placeholder="e.g., View Project"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  CTA Button Link
                </label>
                <input
                  type="text"
                  name="bannerCTALink"
                  value={formData.bannerCTALink}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent"
                  placeholder="#enquiry or /contact"
                />
              </div>
            </div>

            <div>
              <MultipleImageUpload
                values={formData.bannerImages}
                onChange={(urls) => {
                  setFormData(prev => ({ ...prev, bannerImages: urls }));
                  if (errors.bannerImages) {
                    setErrors(prev => ({ ...prev, bannerImages: '' }));
                  }
                }}
                label="Banner Images (Slideshow)"
                helpText="Upload multiple images for slideshow rotation"
                required={true}
                error={errors.bannerImages}
                maxImages={10}
              />
            </div>
          </div>

          {/* Content Sections */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">Content Sections</h3>
              <button
                type="button"
                onClick={handleAddSection}
                className="flex items-center gap-2 px-3 py-1.5 bg-[#1F5E3B] text-white rounded-lg hover:bg-[#164a2e] text-sm transition-colors"
              >
                <Plus className="w-4 h-4" />
                Add Section
              </button>
            </div>

            {sections.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                No sections added yet. Click "Add Section" to create content blocks.
              </div>
            ) : (
              <div className="space-y-4">
                {sections.map((section, index) => (
                  <div key={section.id} className="border border-gray-200 rounded-lg p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-700">Section {index + 1}</span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleMoveSection(index, 'up')}
                          disabled={index === 0}
                          className="p-1 text-gray-600 hover:bg-gray-100 rounded disabled:opacity-30"
                        >
                          <MoveUp className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleMoveSection(index, 'down')}
                          disabled={index === sections.length - 1}
                          className="p-1 text-gray-600 hover:bg-gray-100 rounded disabled:opacity-30"
                        >
                          <MoveDown className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleRemoveSection(index)}
                          className="p-1 text-red-600 hover:bg-red-50 rounded"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
                        <select
                          value={section.type}
                          onChange={(e) => handleUpdateSection(index, { type: e.target.value as any })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent text-sm"
                        >
                          <option value="text">Text Content</option>
                          <option value="image">Image</option>
                          <option value="features">Features Grid</option>
                          <option value="gallery">Gallery</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                        <input
                          type="text"
                          value={section.title || ''}
                          onChange={(e) => handleUpdateSection(index, { title: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent text-sm"
                          placeholder="Section title"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Content</label>
                      <textarea
                        value={section.content || ''}
                        onChange={(e) => handleUpdateSection(index, { content: e.target.value })}
                        rows={3}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent text-sm"
                        placeholder="Section content..."
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* SEO Settings */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 space-y-4">
            <h3 className="text-lg font-semibold text-gray-900">SEO Settings</h3>
            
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
                placeholder="SEO optimized title"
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
                placeholder="SEO optimized description"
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
                placeholder="keyword1, keyword2, keyword3"
              />
            </div>

            <div>
              <ImageUpload
                value={formData.seoOgImage}
                onChange={(url) => setFormData(prev => ({ ...prev, seoOgImage: url }))}
                label="OG Image"
                helpText="Recommended size: 1200x630px (For social media sharing)"
                aspectRatio="1.91/1"
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              className="flex items-center gap-2 px-6 py-2 bg-[#1F5E3B] hover:bg-[#164a2e] text-white rounded-lg transition-colors"
            >
              <Save className="w-4 h-4" />
              {isEdit ? 'Update Page' : 'Create Page'}
            </button>
            <button
              type="button"
              onClick={() => navigate('/admin/landing-pages')}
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