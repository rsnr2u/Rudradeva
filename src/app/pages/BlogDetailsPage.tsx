import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, User, Clock, Tag, Loader2 } from 'lucide-react';
import { blogService } from '../../data/services';
import { Blog } from '../../data/types';

export function BlogDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [blog, setBlog] = useState<Blog | null>(null);
  const [relatedBlogs, setRelatedBlogs] = useState<Blog[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchBlogData = async () => {
      if (!id) return;
      setIsLoading(true);
      try {
        const post = await blogService.fetchById(id);
        if (post) {
          setBlog(post);
          // Fetch all for related
          const allBlogs = await blogService.syncAll();
          const related = allBlogs
            .filter(b => b.category === post.category && b.id !== post.id)
            .slice(0, 3);
          setRelatedBlogs(related);
        }
      } catch (error) {
        console.error('Failed to fetch blog post:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchBlogData();
  }, [id]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F8F9F4]">
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-[#1F5E3B] animate-spin mb-4" />
          <p className="text-gray-500">Loading article...</p>
        </div>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F8F9F4]">
        <div className="text-center">
          <h2 className="text-2xl mb-4">Blog post not found</h2>
          <button
            onClick={() => navigate('/blog')}
            className="px-6 py-3 bg-[#1F5E3B] text-white rounded-lg hover:bg-[#164a2e] transition-colors"
          >
            Back to Blog
          </button>
        </div>
      </div>
    );
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  };

  return (
    <div className="bg-[#F8F9F4] min-h-screen">
      {/* Hero Section */}
      <div className="relative h-[400px] bg-gradient-to-br from-[#1F5E3B] to-[#164a2e]">
        <div className="absolute inset-0">
          <img
            src={blog.image}
            alt={blog.title}
            className="w-full h-full object-cover opacity-30"
          />
        </div>
        <div className="absolute inset-0 bg-black/40"></div>

        <div className="relative h-full max-w-4xl mx-auto px-4 flex flex-col justify-center">
          <button
            onClick={() => navigate('/blog')}
            className="flex items-center gap-2 text-white mb-6 hover:text-[#D4AF37] transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Blog</span>
          </button>

          <div className="inline-flex items-center gap-2 bg-[#D4AF37] text-white px-3 py-1.5 rounded-lg text-sm mb-4 w-fit">
            <Tag className="w-4 h-4" />
            {blog.category}
          </div>

          <h1 className="text-white mb-6">{blog.title}</h1>

          <div className="flex flex-wrap items-center gap-6 text-white/90 text-sm">
            <div className="flex items-center gap-2">
              <User className="w-4 h-4" />
              <span>{blog.author}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span>{formatDate(blog.createdAt)}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span>{blog.readTime}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-white rounded-xl shadow-lg p-8 md:p-12">
            {/* Blog Content */}
            <div
              className="prose prose-lg max-w-none blog-content"
              dangerouslySetInnerHTML={{ __html: blog.content }}
            />
          </div>

          {/* Related Articles */}
          {relatedBlogs.length > 0 && (
            <div className="mt-12">
              <h2 className="mb-6">Related Articles</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedBlogs.map((relatedBlog) => (
                  <Link
                    key={relatedBlog.id}
                    to={`/blog/${relatedBlog.id}`}
                    className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all border border-gray-200"
                  >
                    <div className="relative h-40">
                      <img
                        src={relatedBlog.image}
                        alt={relatedBlog.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-2 left-2 bg-[#1F5E3B] text-white px-2 py-1 rounded text-xs">
                        {relatedBlog.category}
                      </div>
                    </div>
                    <div className="p-4">
                      <h3 className="text-lg mb-2 line-clamp-2">{relatedBlog.title}</h3>
                      <p className="text-gray-600 text-sm line-clamp-2">{relatedBlog.excerpt}</p>
                      <div className="flex items-center gap-2 mt-3 text-xs text-gray-500">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{relatedBlog.readTime}</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <style>{`
        .blog-content h2 {
          color: #1F5E3B;
          margin-top: 2rem;
          margin-bottom: 1rem;
        }
        .blog-content h3 {
          color: #1F5E3B;
          margin-top: 1.5rem;
          margin-bottom: 0.75rem;
        }
        .blog-content p {
          color: #4B5563;
          margin-bottom: 1rem;
          line-height: 1.8;
        }
        .blog-content ul, .blog-content ol {
          margin-bottom: 1rem;
          padding-left: 1.5rem;
        }
        .blog-content li {
          color: #4B5563;
          margin-bottom: 0.5rem;
          line-height: 1.7;
        }
        .blog-content strong {
          color: #1F5E3B;
          font-weight: 600;
        }
        .blog-content a {
          color: #1F5E3B;
          text-decoration: underline;
        }
        .blog-content a:hover {
          color: #D4AF37;
        }
      `}</style>
    </div>
  );
}
