import { useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MapPin, ArrowLeft, CheckCircle, Ruler, Home, Sprout, TrendingUp, MapPinned, Phone, Mail, User } from 'lucide-react';
import Slider from 'react-slick';
import { projectService } from '../../data/services';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';

export function ProjectDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  
  const project = id ? projectService.getById(id) : null;

  if (!project) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h2 className="mb-4">Project not found</h2>
        <button
          onClick={() => navigate('/projects')}
          className="px-6 py-3 bg-[#1F5E3B] hover:bg-[#164a2e] text-white rounded-lg transition-colors"
        >
          Back to Projects
        </button>
      </div>
    );
  }

  // Image slider settings
  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    arrows: true,
  };

  // Mock multiple images for slideshow (you can replace with actual project images)
  const projectImages = [
    project.image,
    project.image,
    project.image,
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Enquiry submitted:', formData);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', phone: '', message: '' });
    }, 3000);
  };

  return (
    <div>
      <div className="bg-[#1F5E3B] text-white py-8">
        <div className="container mx-auto px-4 max-w-7xl">
          <button
            onClick={() => navigate('/projects')}
            className="flex items-center gap-2 text-green-100 hover:text-white mb-4 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Projects
          </button>
          <h1 className="text-white">{project.name}</h1>
          <div className="flex items-center gap-2 mt-2 text-green-100">
            <MapPin className="w-4 h-4" />
            <span>{project.location}</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Image Slideshow */}
            <div className="rounded-xl overflow-hidden shadow-lg border border-gray-200" style={{ maxHeight: '450px' }}>
              <Slider {...sliderSettings}>
                {projectImages.map((img, index) => (
                  <div key={index}>
                    <img
                      src={img}
                      alt={`${project.name} - Image ${index + 1}`}
                      className="w-full object-cover"
                      style={{ height: '450px' }}
                    />
                  </div>
                ))}
              </Slider>
            </div>

            {/* Quick Info Cards */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <Card className="border border-gray-200">
                <CardContent className="p-4 text-center">
                  <div className="w-12 h-12 bg-[#1F5E3B] rounded-lg flex items-center justify-center mx-auto mb-3">
                    <Ruler className="w-6 h-6 text-[#D4AF37]" />
                  </div>
                  <div className="text-sm text-gray-600 mb-1">Area Range</div>
                  <div className="font-semibold text-[#1F5E3B]">{project.area}</div>
                </CardContent>
              </Card>

              <Card className="border border-gray-200">
                <CardContent className="p-4 text-center">
                  <div className="w-12 h-12 bg-[#1F5E3B] rounded-lg flex items-center justify-center mx-auto mb-3">
                    <Home className="w-6 h-6 text-[#D4AF37]" />
                  </div>
                  <div className="text-sm text-gray-600 mb-1">Price per Sq Yd</div>
                  {project.originalPrice && project.offerPrice ? (
                    <div className="space-y-1">
                      <div className="text-gray-400 text-xs line-through">{project.originalPrice}</div>
                      <div className="font-semibold text-[#1F5E3B] text-lg">{project.offerPrice}</div>
                    </div>
                  ) : (
                    <div className="font-semibold text-[#1F5E3B]">{project.price}</div>
                  )}
                </CardContent>
              </Card>

              <Card className="border border-gray-200">
                <CardContent className="p-4 text-center">
                  <div className="w-12 h-12 bg-[#1F5E3B] rounded-lg flex items-center justify-center mx-auto mb-3">
                    <MapPinned className="w-6 h-6 text-[#D4AF37]" />
                  </div>
                  <div className="text-sm text-gray-600 mb-1">Location</div>
                  <div className="font-semibold text-[#1F5E3B] text-sm">{project.location}</div>
                </CardContent>
              </Card>
            </div>

            {/* Project Details */}
            <Card className="border border-gray-200">
              <CardContent className="p-8">
                <h2 className="mb-4 text-[#1F5E3B]">Project Details</h2>
                <div className="space-y-4 text-gray-700 leading-relaxed">
                  <p>
                    {project.description || 
                      `${project.name} is a premium agricultural land investment opportunity located in ${project.location}. 
                      This carefully selected farmland offers excellent soil quality, proper irrigation facilities, and 
                      strong growth potential for both agricultural and investment purposes.`
                    }
                  </p>
                  <p>
                    Our agro farm lands are verified by legal experts and come with clear titles, making them perfect 
                    for investors looking for secure and profitable agricultural land investments. Each plot is carefully 
                    planned to provide optimal returns while maintaining sustainable agricultural practices.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Amenities */}
            <Card className="border border-gray-200">
              <CardContent className="p-8">
                <h2 className="mb-6 text-[#1F5E3B]">Amenities & Features</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {(project.features || [
                    'Water Availability - Bore well',
                    'Electricity Connection',
                    'Clear Title & Documentation',
                    'Approach Road - 30 ft wide',
                    'Fertile Soil - Red & Black',
                    'Drip Irrigation Setup',
                    'Compound Wall',
                    'Security & Surveillance',
                  ]).map((feature: string, index: number) => (
                    <div key={index} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-[#1F5E3B] mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Key Highlights */}
            <Card className="border border-gray-200 bg-gradient-to-br from-[#f1f3f1] to-white">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-[#1F5E3B] rounded-lg flex items-center justify-center">
                    <Sprout className="w-6 h-6 text-[#D4AF37]" />
                  </div>
                  <h2 className="text-[#1F5E3B]">Key Highlights</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-white p-4 rounded-lg border border-gray-200">
                    <h3 className="mb-2 text-sm">Legal Status</h3>
                    <p className="text-gray-600 text-sm">RERA Approved • Clear Title • No Litigation</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg border border-gray-200">
                    <h3 className="mb-2 text-sm">Soil Type</h3>
                    <p className="text-gray-600 text-sm">Red & Black Soil • High Fertility • Well-Drained</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg border border-gray-200">
                    <h3 className="mb-2 text-sm">Water Source</h3>
                    <p className="text-gray-600 text-sm">Bore Well • Drip Irrigation • Year-Round Supply</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg border border-gray-200">
                    <h3 className="mb-2 text-sm">Connectivity</h3>
                    <p className="text-gray-600 text-sm">Highway Access • 30ft Approach Road • Public Transport</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Why Invest */}
            <Card className="border border-gray-200">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-[#D4AF37] rounded-lg flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-white" />
                  </div>
                  <h2 className="text-[#1F5E3B]">Why Invest in This Project?</h2>
                </div>
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-[#1F5E3B] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-[#D4AF37] font-semibold text-sm">1</span>
                    </div>
                    <div>
                      <h3 className="mb-1">High Appreciation Potential</h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        Located in a rapidly developing agricultural zone with excellent connectivity and infrastructure growth.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-[#1F5E3B] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-[#D4AF37] font-semibold text-sm">2</span>
                    </div>
                    <div>
                      <h3 className="mb-1">Sustainable Income</h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        Generate regular income through organic farming, leasing, or managed cultivation programs.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-[#1F5E3B] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-[#D4AF37] font-semibold text-sm">3</span>
                    </div>
                    <div>
                      <h3 className="mb-1">Tax Benefits</h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        Agricultural income is tax-exempt under Section 10(1) of the Income Tax Act in India.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-[#1F5E3B] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-[#D4AF37] font-semibold text-sm">4</span>
                    </div>
                    <div>
                      <h3 className="mb-1">Complete Support</h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        From documentation to farming guidance, we provide end-to-end assistance to all our investors.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Location Map */}
            <Card className="border border-gray-200">
              <CardContent className="p-8">
                <h2 className="mb-4 text-[#1F5E3B]">Location Map</h2>
                <div className="bg-gray-100 rounded-lg overflow-hidden border border-gray-200">
                  <iframe
                    title="Location Map"
                    src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.1!2d77.5!3d13.0!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTPCsDAwJzAwLjAiTiA3N8KwMzAnMDAuMCJF!5e0!3m2!1sen!2sin!4v1234567890`}
                    width="100%"
                    height="400"
                    style={{ border: 0 }}
                    loading="lazy"
                  ></iframe>
                </div>
                <div className="mt-4 space-y-2 text-sm text-gray-600">
                  <p><strong>Nearby Landmarks:</strong></p>
                  <ul className="list-disc list-inside ml-4 space-y-1">
                    <li>5 km from National Highway</li>
                    <li>10 km from City Center</li>
                    <li>2 km from Bus Stop</li>
                    <li>15 km from Railway Station</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* Payment Plan */}
            <Card className="border border-gray-200">
              <CardContent className="p-8">
                <h2 className="mb-6 text-[#1F5E3B]">Flexible Payment Plans</h2>
                <div className="space-y-4">
                  <div className="bg-[#f1f3f1] p-4 rounded-lg border border-gray-200">
                    <h3 className="mb-2">One-Time Payment</h3>
                    <p className="text-gray-600 text-sm">Pay full amount and get additional 5% discount</p>
                  </div>
                  <div className="bg-[#f1f3f1] p-4 rounded-lg border border-gray-200">
                    <h3 className="mb-2">Installment Plan - 6 Months</h3>
                    <p className="text-gray-600 text-sm">Booking: 20% • Balance: 80% in 6 equal monthly installments</p>
                  </div>
                  <div className="bg-[#f1f3f1] p-4 rounded-lg border border-gray-200">
                    <h3 className="mb-2">Installment Plan - 12 Months</h3>
                    <p className="text-gray-600 text-sm">Booking: 20% • Balance: 80% in 12 equal monthly installments</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Sticky Enquiry Form */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <Card className="border-2 border-[#1F5E3B] shadow-xl">
                <CardContent className="p-6">
                  <div className="mb-6">
                    <h2 className="text-[#1F5E3B] mb-2">Enquire Now</h2>
                    <p className="text-sm text-gray-600">Get detailed information about this project</p>
                  </div>

                  {submitted ? (
                    <div className="text-center py-8">
                      <div className="w-16 h-16 bg-[#1F5E3B] rounded-full flex items-center justify-center mx-auto mb-4">
                        <CheckCircle className="w-10 h-10 text-[#D4AF37]" />
                      </div>
                      <h3 className="mb-2">Thank You!</h3>
                      <p className="text-sm text-gray-600">We'll contact you soon.</p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div>
                        <label className="block mb-2 text-sm text-gray-700">
                          <User className="w-4 h-4 inline mr-1" />
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent bg-white"
                          placeholder="Enter your name"
                        />
                      </div>

                      <div>
                        <label className="block mb-2 text-sm text-gray-700">
                          <Mail className="w-4 h-4 inline mr-1" />
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent bg-white"
                          placeholder="your@email.com"
                        />
                      </div>

                      <div>
                        <label className="block mb-2 text-sm text-gray-700">
                          <Phone className="w-4 h-4 inline mr-1" />
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent bg-white"
                          placeholder="+91 XXXXX XXXXX"
                        />
                      </div>

                      <div>
                        <label className="block mb-2 text-sm text-gray-700">Message (Optional)</label>
                        <textarea
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          rows={4}
                          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F5E3B] focus:border-transparent bg-white resize-none"
                          placeholder="Tell us about your requirements..."
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full px-6 py-3 bg-[#D4AF37] hover:bg-[#c49d2e] text-white rounded-lg transition-colors font-medium shadow-md"
                      >
                        Submit Enquiry
                      </button>

                      <div className="pt-4 border-t border-gray-200">
                        <button
                          type="button"
                          onClick={() => navigate('/contact')}
                          className="w-full px-6 py-2.5 border-2 border-[#1F5E3B] text-[#1F5E3B] hover:bg-[#1F5E3B] hover:text-white rounded-lg transition-colors font-medium"
                        >
                          Contact Us
                        </button>
                      </div>
                    </form>
                  )}

                  <div className="mt-6 pt-6 border-t border-gray-200">
                    <p className="text-xs text-gray-500 text-center">
                      Our team will contact you within 24 hours
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Contact Info Card */}
              <Card className="border border-gray-200 mt-4">
                <CardContent className="p-4">
                  <h3 className="mb-3 text-sm">Need Help?</h3>
                  <div className="space-y-2 text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-[#1F5E3B]" />
                      <span>+91 XXXXX XXXXX</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-[#1F5E3B]" />
                      <span>info@rudradevaagro.com</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}