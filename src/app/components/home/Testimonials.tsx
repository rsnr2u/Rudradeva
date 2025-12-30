import { useRef } from 'react';
import Slider from 'react-slick';
import { Quote, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { TESTIMONIALS } from '../../../data/mockData';

export function Testimonials() {
  const sliderRef = useRef<Slider>(null);

  const settings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    pauseOnHover: true,
    arrows: false,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <section className="py-16 bg-[#f1f3f1]">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="mb-3">What Our Clients Say</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Real experiences from our satisfied investors and partners
          </p>
        </div>

        <div className="relative">
          <Slider ref={sliderRef} {...settings}>
            {TESTIMONIALS.map((testimonial) => (
              <div key={testimonial.id} className="px-3">
                <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition-shadow h-full border border-gray-100">
                  <div className="flex items-start gap-4 mb-4">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-16 h-16 rounded-full object-cover border-2 border-[#1F5E3B]"
                    />
                    <div className="flex-1">
                      <h3 className="mb-0">{testimonial.name}</h3>
                      <p className="text-sm text-gray-600">
                        {testimonial.role} • {testimonial.location}
                      </p>
                      <div className="flex gap-1 mt-1">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star
                            key={i}
                            className="w-4 h-4 fill-[#D4AF37] text-[#D4AF37]"
                          />
                        ))}
                      </div>
                    </div>
                    <Quote className="w-8 h-8 text-[#1F5E3B] opacity-20" />
                  </div>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    {testimonial.content}
                  </p>
                </div>
              </div>
            ))}
          </Slider>

          {/* Custom Navigation Buttons */}
          <button
            onClick={() => sliderRef.current?.slickPrev()}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-white hover:bg-[#1F5E3B] text-[#1F5E3B] hover:text-white p-3 rounded-full shadow-lg transition-all z-10 hidden md:block"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={() => sliderRef.current?.slickNext()}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 bg-white hover:bg-[#1F5E3B] text-[#1F5E3B] hover:text-white p-3 rounded-full shadow-lg transition-all z-10 hidden md:block"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      </div>

      <style>{`
        .slick-dots {
          bottom: -45px;
        }
        .slick-dots li button:before {
          font-size: 10px;
          color: #1F5E3B;
          opacity: 0.3;
        }
        .slick-dots li.slick-active button:before {
          color: #1F5E3B;
          opacity: 1;
        }
        .slick-slide > div {
          height: 100%;
        }
      `}</style>
    </section>
  );
}