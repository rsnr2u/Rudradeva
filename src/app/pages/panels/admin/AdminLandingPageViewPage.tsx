import { useParams, useNavigate, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { AdminLayout } from '../../../components/panels/AdminLayout';
import { Edit2, ArrowLeft, Globe, FileX, ExternalLink } from 'lucide-react';
import { landingPageService } from '../../../../data/services';

export function AdminLandingPageViewPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const page = id ? landingPageService.getById(id) : null;

  if (!page) {
    return (
      <AdminLayout>
        <div className="text-center py-12">
          <h2 className="text-2xl text-gray-900 mb-2">Landing Page Not Found</h2>
          <p className="text-gray-600 mb-4">The landing page you're looking for doesn't exist.</p>
          <Link
            to="/admin/landing-pages"
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#1F5E3B] text-white rounded-lg hover:bg-[#164a2e] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Landing Pages
          </Link>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <Helmet>
        <title>{page.title} - View Landing Page - Admin Panel | Rudra Deva Agro Farmlands</title>
        <meta name="description" content={`View details of ${page.title} landing page`} />
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('/admin/landing-pages')}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-[#1F5E3B] mb-1">{page.title}</h1>
              <div className="flex items-center gap-3">
                <span
                  className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                    page.status === 'published'
                      ? 'bg-green-100 text-green-800'
                      : 'bg-gray-100 text-gray-800'
                  }`}
                >
                  {page.status === 'published' ? (
                    <Globe className="w-3 h-3" />
                  ) : (
                    <FileX className="w-3 h-3" />
                  )}
                  {page.status}
                </span>
                <code className="text-sm bg-gray-100 px-2 py-1 rounded">/{page.urlSlug}</code>
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            {page.status === 'published' && (
              <a
                href={`/${page.urlSlug}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 text-blue-600 hover:bg-blue-50 border border-blue-200 rounded-lg transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                View Live
              </a>
            )}
            <button
              onClick={() => navigate(`/admin/landing-pages/edit/${page.id}`)}
              className="flex items-center gap-2 px-4 py-2 bg-[#1F5E3B] hover:bg-[#164a2e] text-white rounded-lg transition-colors"
            >
              <Edit2 className="w-4 h-4" />
              Edit Page
            </button>
          </div>
        </div>

        {/* Banner Section */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 space-y-4">
          <h3 className="text-lg font-semibold text-gray-900">Banner / Hero Section</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-600 mb-1">Banner Title</p>
              <p className="text-gray-900 font-medium">{page.bannerTitle}</p>
            </div>
            
            {page.bannerSubtitle && (
              <div>
                <p className="text-sm text-gray-600 mb-1">Banner Subtitle</p>
                <p className="text-gray-900">{page.bannerSubtitle}</p>
              </div>
            )}
            
            {page.bannerCTA && (
              <div>
                <p className="text-sm text-gray-600 mb-1">CTA Button</p>
                <p className="text-gray-900">{page.bannerCTA}</p>
              </div>
            )}
            
            {page.bannerCTALink && (
              <div>
                <p className="text-sm text-gray-600 mb-1">CTA Link</p>
                <code className="text-sm bg-gray-100 px-2 py-1 rounded">{page.bannerCTALink}</code>
              </div>
            )}
          </div>

          <div>
            <p className="text-sm text-gray-600 mb-3">Banner Images ({page.bannerImages.length})</p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {page.bannerImages.map((image, index) => (
                <div key={index} className="aspect-video rounded-lg overflow-hidden border border-gray-200">
                  <img
                    src={image}
                    alt={`Banner ${index + 1}`}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.src = 'https://via.placeholder.com/400x225?text=Image+Not+Found';
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Content Sections */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 space-y-4">
          <h3 className="text-lg font-semibold text-gray-900">Content Sections ({page.sections.length})</h3>
          
          {page.sections.length === 0 ? (
            <p className="text-gray-500 text-center py-8">No content sections added</p>
          ) : (
            <div className="space-y-4">
              {page.sections.map((section, index) => (
                <div key={section.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-medium text-gray-500">Section {index + 1}</span>
                      <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                        {section.type}
                      </span>
                    </div>
                  </div>
                  
                  {section.title && (
                    <div className="mb-2">
                      <p className="text-sm text-gray-600">Title</p>
                      <p className="font-medium text-gray-900">{section.title}</p>
                    </div>
                  )}
                  
                  {section.content && (
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Content</p>
                      <p className="text-gray-900 whitespace-pre-wrap">{section.content}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* SEO Settings */}
        {page.seo && (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 space-y-4">
            <h3 className="text-lg font-semibold text-gray-900">SEO Settings</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {page.seo.metaTitle && (
                <div>
                  <p className="text-sm text-gray-600 mb-1">Meta Title</p>
                  <p className="text-gray-900">{page.seo.metaTitle}</p>
                  <p className="text-xs text-gray-500 mt-1">{page.seo.metaTitle.length} characters</p>
                </div>
              )}
              
              {page.seo.metaDescription && (
                <div className="md:col-span-2">
                  <p className="text-sm text-gray-600 mb-1">Meta Description</p>
                  <p className="text-gray-900">{page.seo.metaDescription}</p>
                  <p className="text-xs text-gray-500 mt-1">{page.seo.metaDescription.length} characters</p>
                </div>
              )}
              
              {page.seo.metaKeywords && (
                <div className="md:col-span-2">
                  <p className="text-sm text-gray-600 mb-1">Meta Keywords</p>
                  <p className="text-gray-900">{page.seo.metaKeywords}</p>
                </div>
              )}
              
              {page.seo.ogImage && (
                <div className="md:col-span-2">
                  <p className="text-sm text-gray-600 mb-2">OG Image</p>
                  <div className="w-64 aspect-[1.91/1] rounded-lg overflow-hidden border border-gray-200">
                    <img
                      src={page.seo.ogImage}
                      alt="OG Image"
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.currentTarget.src = 'https://via.placeholder.com/1200x630?text=OG+Image';
                      }}
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Meta Information */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Meta Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div>
              <p className="text-gray-600 mb-1">Created</p>
              <p className="text-gray-900">{new Date(page.createdAt).toLocaleString()}</p>
            </div>
            <div>
              <p className="text-gray-600 mb-1">Last Updated</p>
              <p className="text-gray-900">{new Date(page.updatedAt).toLocaleString()}</p>
            </div>
            <div>
              <p className="text-gray-600 mb-1">Page ID</p>
              <code className="text-gray-900 text-xs">{page.id}</code>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}