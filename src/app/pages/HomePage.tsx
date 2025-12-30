import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sprout, TrendingUp, Shield, ChevronLeft, ChevronRight } from 'lucide-react';
import { ProjectCard } from '../components/common/ProjectCard';
import { Testimonials } from '../components/home/Testimonials';
import { SEO } from '../components/common/SEO';
import { StructuredData } from '../components/common/StructuredData';
import { projectService } from '../../data/services';
import { BANNER_SLIDES } from '../../data/mockData';

export function HomePage() {
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);
  const projects = projectService.getAll().slice(0, 3);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % BANNER_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % BANNER_SLIDES.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + BANNER_SLIDES.length) % BANNER_SLIDES.length);
  };

  return (
    <div>
      <SEO
        description="Invest in premium DTCP approved agricultural farmland in Hyderabad, Bangalore, and Pune. Sustainable farming, infrastructure ready, managed farmland with high returns."
        keywords="farmland investment, agricultural land, DTCP approved plots, managed farmland, farmland Hyderabad, farmland Bangalore, sustainable farming"
      />
      <StructuredData type="Organization" />

      {/* Hero Slideshow */}
      <section className="relative h-[500px] overflow-hidden">
        {BANNER_SLIDES.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/40"></div>
            <div className="absolute inset-0 flex items-center">
              <div className="container mx-auto px-4 max-w-7xl">
                <div className="max-w-2xl text-white">
                  <h1 className="mb-4">{slide.title}</h1>
                  <div className="flex items-center gap-3 mb-6">
                    <p className="text-lg text-green-50">{slide.subtitle}</p>
                    <Sprout className="w-5 h-5 text-[#D4AF37]" />
                  </div>
                  <button
                    onClick={() => navigate('/projects')}
                    className="px-6 py-3 bg-[#1F5E3B] hover:bg-[#164a2e] text-white rounded-lg transition-colors"
                  >
                    View Projects
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
        
        {/* Slider Controls */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 p-3 rounded-full backdrop-blur-sm transition-colors"
        >
          <ChevronLeft className="w-6 h-6 text-white" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 p-3 rounded-full backdrop-blur-sm transition-colors"
        >
          <ChevronRight className="w-6 h-6 text-white" />
        </button>

        {/* Dots Indicator */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
          {BANNER_SLIDES.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-2 rounded-full transition-all ${
                index === currentSlide ? 'bg-[#D4AF37] w-8' : 'bg-white/50 w-2'
              }`}
            />
          ))}
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-[#f1f3f1]">
        <div className="container mx-auto px-4 max-w-7xl">
          <h2 className="mb-3">Why Invest in Agro Land?</h2>
          <p className="text-gray-600 mb-10 max-w-2xl">
            Discover the advantages of investing in verified agricultural land
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl p-6 hover:shadow-lg transition-shadow border border-gray-100">
              <div className="w-14 h-14 bg-[#1F5E3B] rounded-xl flex items-center justify-center mb-4">
                <TrendingUp className="w-7 h-7 text-[#D4AF37]" />
              </div>
              <h3 className="mb-2">High ROI</h3>
              <p className="text-gray-600 text-sm leading-relaxed">Consistent returns with agricultural land investment and long-term appreciation</p>
            </div>
            <div className="bg-white rounded-xl p-6 hover:shadow-lg transition-shadow border border-gray-100">
              <div className="w-14 h-14 bg-[#1F5E3B] rounded-xl flex items-center justify-center mb-4">
                <Shield className="w-7 h-7 text-[#D4AF37]" />
              </div>
              <h3 className="mb-2">Legal Safety</h3>
              <p className="text-gray-600 text-sm leading-relaxed">All properties are legally verified and documented with clear titles</p>
            </div>
            <div className="bg-white rounded-xl p-6 hover:shadow-lg transition-shadow border border-gray-100">
              <div className="w-14 h-14 bg-[#1F5E3B] rounded-xl flex items-center justify-center mb-4">
                <Sprout className="w-7 h-7 text-[#D4AF37]" />
              </div>
              <h3 className="mb-2">Premium Locations</h3>
              <p className="text-gray-600 text-sm leading-relaxed">Strategic farmland locations with growth potential and accessibility</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="mb-2">Featured Projects</h2>
              <p className="text-gray-600">Handpicked investment opportunities</p>
            </div>
            <button
              onClick={() => navigate('/projects')}
              className="px-6 py-2 border-2 border-[#1F5E3B] text-[#1F5E3B] hover:bg-[#1F5E3B] hover:text-white rounded-lg transition-colors"
            >
              View All
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <Testimonials />

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-br from-[#1F5E3B] via-[#164a2e] to-[#D4AF37] text-white relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        </div>
        
        <div className="container mx-auto px-4 max-w-7xl text-center relative z-10">
          <h2 className="mb-4 text-white">Ready to Invest?</h2>
          <p className="text-green-100 mb-8 max-w-2xl mx-auto text-lg">
            Get started with verified agro farmlands and secure your future with sustainable investments
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <button
              onClick={() => navigate('/enquiry')}
              className="px-8 py-3 bg-white text-[#1F5E3B] hover:bg-gray-100 rounded-lg transition-colors shadow-lg"
            >
              Make an Enquiry
            </button>
            <button
              onClick={() => navigate('/contact')}
              className="px-8 py-3 border-2 border-white text-white hover:bg-white hover:text-[#1F5E3B] rounded-lg transition-colors"
            >
              Contact Us
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}