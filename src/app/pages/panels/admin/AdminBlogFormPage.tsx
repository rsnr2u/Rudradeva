import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { AdminLayout } from '../../../components/panels/AdminLayout';
import { Save, X } from 'lucide-react';
import { blogService } from '../../../../data/services';

export function AdminBlogFormPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = Boolean(id);

  const [formData, setFormData] = useState({
    title: '',
    excerpt: '',
    content: '',
    image: '',
    author: '',
    category: '',
    readTime: '',
    // SEO fields
    seoMetaTitle: '',
    seoMetaDescription: '',
    seoMetaKeywords: '',
    seoUrlSlug: '',
    seoOgImage: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (isEdit && id) {
      const blog = blogService.getById(id);
      if (blog) {
        setFormData({
          title: blog.title,
          excerpt: blog.excerpt,
          content: blog.content,
          image: blog.image,
          author: blog.author,
          category: blog.category,
          readTime: blog.readTime,
          // SEO fields
          seoMetaTitle: blog.seo?.metaTitle || '',
          seoMetaDescription: blog.seo?.metaDescription || '',
          seoMetaKeywords: blog.seo?.metaKeywords || '',
          seoUrlSlug: blog.seo?.urlSlug || '',
          seoOgImage: blog.seo?.ogImage || '',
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

  const validate = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.title.trim()) newErrors.title = 'Title is required';
    if (!formData.excerpt.trim()) newErrors.excerpt = 'Excerpt is required';
    if (!formData.content.trim()) newErrors.content = 'Content is required';
    if (!formData.image.trim()) newErrors.image = 'Image URL is required';
    if (!formData.author.trim()) newErrors.author = 'Author is required';
    if (!formData.category.trim()) newErrors.category = 'Category is required';
    if (!formData.readTime.trim()) newErrors.readTime = 'Read time is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validate()) return;

    // Prepare data with SEO object
    const blogData = {
      title: formData.title,
      excerpt: formData.excerpt,
      content: formData.content,
      image: formData.image,
      author: formData.author,
      category: formData.category,
      readTime: formData.readTime,
      seo: {
        metaTitle: formData.seoMetaTitle,
        metaDescription: formData.seoMetaDescription,
        metaKeywords: formData.seoMetaKeywords,
        urlSlug: formData.seoUrlSlug,
        ogImage: formData.seoOgImage,
      },
    };

    if (isEdit && id) {
      blogService.update(id, blogData);
    } else {
      blogService.create(blogData);
    }
    
    navigate('/admin/blog');
  };

  return (
    <AdminLayout>
      <Helmet>
        <title>{isEdit ? 'Edit Blog Post' : 'Add New Blog Post'} - Admin Panel | Rudra Deva Agro Farmlands</title>
        <meta name="description" content={isEdit ? 'Update blog post content and information' : 'Create a new blog post about agriculture and farming'} />
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-[#1F5E3B] mb-2">
              {isEdit ? 'Edit Blog Post' : 'Add Blog Post'}
            </h1>
            <p className="text-gray-600">
              {isEdit ? 'Update blog post details' : 'Create a new blog post'}
            </p>
          </div>
          <button
            onClick={() => navigate('/admin/blog')}
            className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-4 h-4" />
            Cancel
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Title <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent ${
                  errors.title ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="Enter blog post title"
              />
              {errors.title && <p className="mt-1 text-sm text-red-500">{errors.title}</p>}
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Excerpt <span className="text-red-500">*</span>
              </label>
              <textarea
                name="excerpt"
                value={formData.excerpt}
                onChange={handleChange}
                rows={2}
                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent ${
                  errors.excerpt ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="Brief summary of the blog post"
              />
              {errors.excerpt && <p className="mt-1 text-sm text-red-500">{errors.excerpt}</p>}
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Content <span className="text-red-500">*</span>
              </label>
              <textarea
                name="content"
                value={formData.content}
                onChange={handleChange}
                rows={12}
                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent ${
                  errors.content ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="Write the full blog content here..."
              />
              {errors.content && <p className="mt-1 text-sm text-red-500">{errors.content}</p>}
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Featured Image URL <span className="text-red-500">*</span>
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
              {formData.image && (
                <div className="mt-2">
                  <img 
                    src={formData.image} 
                    alt="Preview" 
                    className="w-full h-48 object-cover rounded-lg"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                </div>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Author <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="author"
                value={formData.author}
                onChange={handleChange}
                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent ${
                  errors.author ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="Author name"
              />
              {errors.author && <p className="mt-1 text-sm text-red-500">{errors.author}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Category <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="category"
                value={formData.category}
                onChange={handleChange}
                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent ${
                  errors.category ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="e.g., Agriculture, Investment"
              />
              {errors.category && <p className="mt-1 text-sm text-red-500">{errors.category}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Read Time <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="readTime"
                value={formData.readTime}
                onChange={handleChange}
                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent ${
                  errors.readTime ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="e.g., 5 min read"
              />
              {errors.readTime && <p className="mt-1 text-sm text-red-500">{errors.readTime}</p>}
            </div>

            {/* SEO Fields */}
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                SEO Meta Title
              </label>
              <input
                type="text"
                name="seoMetaTitle"
                value={formData.seoMetaTitle}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent"
                placeholder="Enter SEO meta title"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                SEO Meta Description
              </label>
              <textarea
                name="seoMetaDescription"
                value={formData.seoMetaDescription}
                onChange={handleChange}
                rows={2}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent"
                placeholder="Enter SEO meta description"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                SEO Meta Keywords
              </label>
              <input
                type="text"
                name="seoMetaKeywords"
                value={formData.seoMetaKeywords}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent"
                placeholder="Enter SEO meta keywords"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                SEO URL Slug
              </label>
              <input
                type="text"
                name="seoUrlSlug"
                value={formData.seoUrlSlug}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent"
                placeholder="Enter SEO URL slug"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                SEO OG Image URL
              </label>
              <input
                type="text"
                name="seoOgImage"
                value={formData.seoOgImage}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent"
                placeholder="Enter SEO OG image URL"
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4 border-t border-gray-200">
            <button
              type="submit"
              className="flex items-center gap-2 px-6 py-2 bg-[#1F5E3B] hover:bg-[#164a2e] text-white rounded-lg transition-colors"
            >
              <Save className="w-4 h-4" />
              {isEdit ? 'Update Post' : 'Publish Post'}
            </button>
            <button
              type="button"
              onClick={() => navigate('/admin/blog')}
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