import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Calendar, Images, Search, Loader2 } from 'lucide-react';
import { PageHeader } from '../components/common/PageHeader';
import { galleryService } from '../../data/services';
import { Card, CardContent } from '../components/ui/card';
import { Gallery } from '../../data/types';

export function GalleryPage() {
  const [galleries, setGalleries] = useState<Gallery[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchGalleries = async () => {
      try {
        const data = await galleryService.syncAll();
        setGalleries(data || []);
      } catch (error) {
        console.error('Failed to fetch gallery:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchGalleries();
  }, []);

  // Filter galleries
  const filteredGalleries = galleries.filter(gallery => {
    const matchesSearch = gallery.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      gallery.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      gallery.location.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSearch;
  });

  return (
    <div>
      <PageHeader
        title="Photo Gallery"
        subtitle="Explore our farmland projects, events, and development milestones through captivating visuals"
      />

      <section className="py-12 bg-[#F8F9F4]">
        <div className="max-w-6xl mx-auto px-4">
          {/* Search */}
          <div className="mb-8">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search galleries..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent"
              />
            </div>
          </div>

          {/* Gallery Grid */}
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-20">
              <Loader2 className="w-12 h-12 text-[#1F5E3B] animate-spin mb-4" />
              <p className="text-gray-500">Fetching project galleries...</p>
            </div>
          ) : filteredGalleries.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredGalleries.map((gallery) => (
                <Link key={gallery.id} to={`/gallery/${gallery.id}`}>
                  <Card className="overflow-hidden hover:shadow-xl transition-all border border-gray-200 h-full">
                    <div className="relative h-56">
                      <img
                        src={gallery.coverImage}
                        alt={gallery.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-3 right-3 bg-black/70 text-white px-3 py-1.5 rounded-lg text-sm flex items-center gap-2">
                        <Images className="w-4 h-4" />
                        {Array.isArray(gallery.images) ? gallery.images.length : 0} Photos
                      </div>
                    </div>
                    <CardContent className="p-5">
                      <h3 className="mb-3 text-xl font-semibold">{gallery.title}</h3>
                      <p className="text-gray-600 text-sm mb-4 line-clamp-2">{gallery.description}</p>

                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <MapPin className="w-4 h-4 text-[#1F5E3B]" />
                          <span>{gallery.location}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Calendar className="w-4 h-4 text-[#1F5E3B]" />
                          <span>{gallery.date}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500">No galleries found matching your search.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
