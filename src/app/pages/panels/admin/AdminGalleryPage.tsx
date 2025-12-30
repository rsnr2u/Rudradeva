import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { AdminLayout } from '../../../components/panels/AdminLayout';
import { Plus, Edit, Trash2, Search, Eye, Image as ImageIcon, Loader2 } from 'lucide-react';
import { galleryService } from '../../../../data/services';
import { Gallery } from '../../../../data/types';

export function AdminGalleryPage() {
  const navigate = useNavigate();
  const [galleries, setGalleries] = useState<Gallery[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    loadGalleries();
  }, []);

  const loadGalleries = async () => {
    setIsLoading(true);
    try {
      const data = await galleryService.syncAll();
      setGalleries(data || []);
    } catch (error) {
      console.error('Failed to load galleries:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id: string, title: string) => {
    if (window.confirm(`Are you sure you want to delete gallery "${title}"?`)) {
      try {
        await galleryService.delete(id);
        loadGalleries();
      } catch (error) {
        alert('Failed to delete gallery');
      }
    }
  };

  const filteredGalleries = galleries.filter(gallery => {
    return gallery.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (gallery.location || '').toLowerCase().includes(searchTerm.toLowerCase());
  });

  if (isLoading) {
    return (
      <AdminLayout>
        <div className="flex flex-col items-center justify-center min-h-[400px]">
          <Loader2 className="w-12 h-12 text-[#1F5E3B] animate-spin mb-4" />
          <p className="text-gray-500">Loading gallery...</p>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <Helmet>
        <title>Gallery Management - Admin Panel | Rudra Deva Agro Farmlands</title>
      </Helmet>
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-[#1F5E3B] mb-2">Gallery Management</h1>
            <p className="text-gray-600">Manage photo galleries and albums</p>
          </div>
          <button
            onClick={() => navigate('/admin/gallery/add')}
            className="flex items-center gap-2 px-4 py-2 bg-[#1F5E3B] hover:bg-[#164a2e] text-white rounded-lg transition-colors"
          >
            <Plus className="w-4 h-4" />
            Add Gallery
          </button>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search by title or location..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent"
            />
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <div className="text-sm text-gray-600 mb-1">Total Galleries</div>
            <div className="text-2xl font-bold text-[#1F5E3B]">{galleries.length}</div>
          </div>
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <div className="text-sm text-gray-600 mb-1">Total Images</div>
            <div className="text-2xl font-bold text-green-600">
              {galleries.reduce((acc, g) => acc + (g.images?.length || 0), 0)}
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <div className="text-sm text-gray-600 mb-1">Latest Update</div>
            <div className="text-lg font-medium text-gray-900">
              {galleries.length > 0 ? new Date(galleries[0].createdAt).toLocaleDateString() : 'N/A'}
            </div>
          </div>
        </div>

        {/* Galleries Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGalleries.length === 0 ? (
            <div className="col-span-full py-12 text-center text-gray-500">
              No galleries found
            </div>
          ) : (
            filteredGalleries.map((gallery) => (
              <div key={gallery.id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
                <div className="relative h-48 bg-gray-200">
                  <img
                    src={gallery.coverImage}
                    alt={gallery.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-2 right-2 px-2 py-1 bg-black bg-opacity-70 text-white text-xs rounded flex items-center gap-1">
                    <ImageIcon className="w-3 h-3" />
                    {(gallery.images?.length || 0)} photos
                  </div>
                </div>
                <div className="p-4 space-y-3">
                  <h3 className="font-semibold text-gray-900">{gallery.title}</h3>
                  <p className="text-sm text-gray-600 line-clamp-2">{gallery.description}</p>
                  <div className="flex items-center justify-between text-xs text-gray-500 pt-2 border-t border-gray-200">
                    <span>{gallery.location}</span>
                    <span>{new Date(gallery.date || gallery.createdAt).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center gap-2 pt-2">
                    <button
                      onClick={() => navigate(`/gallery/${gallery.id}`)}
                      className="flex-1 flex items-center justify-center gap-2 px-3 py-2 text-sm bg-[#f1f3f1] hover:bg-[#e5e7e2] text-gray-700 rounded transition-colors"
                      title="View"
                    >
                      <Eye className="w-4 h-4" />
                      View
                    </button>
                    <button
                      onClick={() => navigate(`/admin/gallery/edit/${gallery.id}`)}
                      className="flex-1 flex items-center justify-center gap-2 px-3 py-2 text-sm bg-[#1F5E3B] hover:bg-[#164a2e] text-white rounded transition-colors"
                      title="Edit"
                    >
                      <Edit className="w-4 h-4" />
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(gallery.id, gallery.title)}
                      className="px-3 py-2 text-sm bg-red-50 hover:bg-red-100 text-red-600 rounded transition-colors"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </AdminLayout>
  );
}