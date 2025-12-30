import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, MapPin, Calendar, X } from 'lucide-react';
import { MOCK_GALLERIES } from '../../data/mockData';

export function GalleryViewPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  
  const gallery = MOCK_GALLERIES.find(g => g.id === id);

  if (!gallery) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F8F9F4]">
        <div className="text-center">
          <h2 className="text-2xl mb-4">Gallery not found</h2>
          <button
            onClick={() => navigate('/gallery')}
            className="px-6 py-3 bg-[#1F5E3B] text-white rounded-lg hover:bg-[#164a2e] transition-colors"
          >
            Back to Gallery
          </button>
        </div>
      </div>
    );
  }

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
  };

  const nextImage = () => {
    setLightboxIndex((prev) => (prev + 1) % gallery.images.length);
  };

  const prevImage = () => {
    setLightboxIndex((prev) => (prev - 1 + gallery.images.length) % gallery.images.length);
  };

  return (
    <div className="bg-[#F8F9F4] min-h-screen">
      {/* Header Section */}
      <div className="bg-gradient-to-br from-[#1F5E3B] to-[#164a2e] text-white py-12">
        <div className="max-w-6xl mx-auto px-4">
          <button
            onClick={() => navigate('/gallery')}
            className="flex items-center gap-2 mb-6 hover:text-[#D4AF37] transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Gallery</span>
          </button>

          <h1 className="mb-4">{gallery.title}</h1>
          <p className="text-white/90 text-lg mb-6 max-w-3xl">{gallery.description}</p>

          <div className="flex flex-wrap items-center gap-6 text-white/90">
            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5" />
              <span>{gallery.location}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              <span>{gallery.date}</span>
            </div>
            <div className="bg-white/20 px-3 py-1.5 rounded-lg">
              {gallery.images.length} Photos
            </div>
          </div>
        </div>
      </div>

      {/* Images Grid */}
      <section className="py-12">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {gallery.images.map((image, index) => (
              <button
                key={index}
                onClick={() => openLightbox(index)}
                className="relative aspect-[4/3] overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-all group"
              >
                <img
                  src={image}
                  alt={`${gallery.title} - Photo ${index + 1}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
                  <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity text-sm">
                    View Full Size
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightboxOpen && (
        <div className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center">
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 text-white hover:text-[#D4AF37] transition-colors z-10"
          >
            <X className="w-8 h-8" />
          </button>

          <button
            onClick={prevImage}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:text-[#D4AF37] transition-colors text-4xl font-bold z-10"
          >
            ‹
          </button>

          <button
            onClick={nextImage}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:text-[#D4AF37] transition-colors text-4xl font-bold z-10"
          >
            ›
          </button>

          <div className="max-w-5xl max-h-[90vh] w-full px-4">
            <img
              src={gallery.images[lightboxIndex]}
              alt={`${gallery.title} - Photo ${lightboxIndex + 1}`}
              className="w-full h-full object-contain"
            />
            <div className="text-center text-white mt-4">
              <p className="text-sm">
                {lightboxIndex + 1} / {gallery.images.length}
              </p>
            </div>
          </div>

          {/* Keyboard Navigation */}
          <div
            className="absolute inset-0"
            onKeyDown={(e) => {
              if (e.key === 'ArrowLeft') prevImage();
              if (e.key === 'ArrowRight') nextImage();
              if (e.key === 'Escape') closeLightbox();
            }}
            tabIndex={0}
          />
        </div>
      )}
    </div>
  );
}
