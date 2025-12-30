import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useNavigate } from 'react-router-dom';
import { 
  MapPin, 
  CheckCircle, 
  Ruler, 
  TrendingUp, 
  Sprout, 
  Shield,
  Phone,
  Mail,
  User,
  IndianRupee,
  Calendar,
  Award,
  Droplet,
  Zap,
  FileCheck,
  ArrowRight,
  TreePine,
  Target
} from 'lucide-react';
import Slider from 'react-slick';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';

export function NarayanaVanamLandingPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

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

  // Banner images for slideshow
  const bannerImages = [
    'https://images.unsplash.com/photo-1637922808382-0e5930886159?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdm9jYWRvJTIwZmFybSUyMHBsYW50YXRpb258ZW58MXx8fHwxNzY2NzUyNTk5fDA&ixlib=rb-4.1.0&q=80&w=1080',
    'https://images.unsplash.com/photo-1626353104394-bdd191808b41?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdm9jYWRvJTIwdHJlZSUyMG9yY2hhcmR8ZW58MXx8fHwxNzY2NzUyNjAwfDA&ixlib=rb-4.1.0&q=80&w=1080',
    'https://images.unsplash.com/photo-1680452284386-d10214aeeed0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdm9jYWRvJTIwZ3Jvd2luZyUyMGZpZWxkfGVufDF8fHx8MTc2Njc1MjYwMHww&ixlib=rb-4.1.0&q=80&w=1080',
    'https://images.unsplash.com/photo-1764046696710-3b7da931202e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdm9jYWRvJTIwYWdyaWN1bHR1cmV8ZW58MXx8fHwxNzY2NzUyNjAxfDA&ixlib=rb-4.1.0&q=80&w=1080'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Enquiry submitted:', formData);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', phone: '', message: '' });
    }, 3000);
  };

  return (
    <>
      <Helmet>
        <title>Narayana Vanam - 1 | Premium Avocado Farmland Investment in Guntur</title>
        <meta name="description" content="Invest in Narayana Vanam - 1 premium avocado farmland near Guntur. 12.5 cents for ₹5 Lakhs with 15.75% ROI. RERA approved, clear title, and sustainable farming practices." />
        <meta name="keywords" content="Narayana Vanam farmland, avocado farm Guntur, agricultural land investment, farmland ROI, agro investment Andhra Pradesh, managed farmland" />
        
        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Narayana Vanam - 1 | Premium Avocado Farmland Investment" />
        <meta property="og:description" content="Invest in premium avocado farmland with 15.75% ROI. 12.5 cents for ₹5 Lakhs near Guntur." />
        
        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Narayana Vanam - 1 | Premium Avocado Farmland Investment" />
        <meta name="twitter:description" content="Invest in premium avocado farmland with 15.75% ROI. 12.5 cents for ₹5 Lakhs near Guntur." />
        
        {/* Schema.org structured data */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            "name": "Narayana Vanam - 1 Avocado Farmland",
            "description": "Premium avocado farmland investment opportunity with 15.75% ROI",
            "offers": {
              "@type": "Offer",
              "price": "500000",
              "priceCurrency": "INR",
              "availability": "https://schema.org/InStock",
              "seller": {
                "@type": "Organization",
                "name": "Rudra Dev Agro Farmlands"
              }
            },
            "category": "Agricultural Land"
          })}
        </script>
      </Helmet>

      <div className="min-h-screen bg-[#F8F9F4]">
        {/* Hero Section */}
        <div className="relative bg-gradient-to-br from-[#1F5E3B] to-[#164a2e] text-white overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0" style={{
              backgroundImage: 'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="1"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")'
            }}></div>
          </div>
          
          <div className="container mx-auto px-4 py-16 max-w-7xl relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Left Content */}
              <div>
                <div className="inline-block bg-[#D4AF37] text-white px-4 py-2 rounded-full text-sm font-semibold mb-4">
                  Limited Availability
                </div>
                <h1 className="text-white mb-4">
                  Narayana Vanam - 1
                </h1>
                <p className="text-xl text-green-100 mb-6">
                  Premium Avocado Farmland Investment Opportunity
                </p>
                
                <div className="flex items-center gap-2 mb-6 text-green-100">
                  <MapPin className="w-5 h-5" />
                  <span className="text-lg">Near Guntur, Andhra Pradesh</span>
                </div>

                {/* Key Stats */}
                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
                    <div className="flex items-center gap-2 mb-2">
                      <Ruler className="w-5 h-5 text-[#D4AF37]" />
                      <span className="text-sm text-green-100">Plot Size</span>
                    </div>
                    <div className="text-2xl font-bold">12.5 Cents</div>
                  </div>

                  <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
                    <div className="flex items-center gap-2 mb-2">
                      <IndianRupee className="w-5 h-5 text-[#D4AF37]" />
                      <span className="text-sm text-green-100">Investment</span>
                    </div>
                    <div className="text-2xl font-bold">₹5 Lakhs</div>
                  </div>

                  <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
                    <div className="flex items-center gap-2 mb-2">
                      <TrendingUp className="w-5 h-5 text-[#D4AF37]" />
                      <span className="text-sm text-green-100">ROI</span>
                    </div>
                    <div className="text-2xl font-bold">15.75%</div>
                  </div>

                  <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
                    <div className="flex items-center gap-2 mb-2">
                      <TreePine className="w-5 h-5 text-[#D4AF37]" />
                      <span className="text-sm text-green-100">Crop</span>
                    </div>
                    <div className="text-2xl font-bold">Avocado</div>
                  </div>
                </div>

                {/* CTA Buttons */}
                <div className="flex flex-wrap gap-4">
                  <a href="#enquiry" className="inline-flex items-center gap-2 px-8 py-4 bg-[#D4AF37] hover:bg-[#c49d2e] text-white rounded-lg transition-colors font-semibold shadow-lg">
                    Enquire Now
                    <ArrowRight className="w-5 h-5" />
                  </a>
                  <button
                    onClick={() => navigate('/contact')}
                    className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 hover:bg-white/20 text-white border-2 border-white rounded-lg transition-colors font-semibold backdrop-blur-sm"
                  >
                    Contact Us
                  </button>
                </div>
              </div>

              {/* Right Content - Hero Image/Stats */}
              <div className="relative">
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
                  <h3 className="text-white mb-6">Why Narayana Vanam - 1?</h3>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <CheckCircle className="w-6 h-6 text-[#D4AF37] flex-shrink-0 mt-1" />
                      <div>
                        <div className="font-semibold mb-1">Premium Avocado Cultivation</div>
                        <div className="text-sm text-green-100">High-value crop with growing demand</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle className="w-6 h-6 text-[#D4AF37] flex-shrink-0 mt-1" />
                      <div>
                        <div className="font-semibold mb-1">Assured Returns</div>
                        <div className="text-sm text-green-100">15.75% ROI with managed farming</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle className="w-6 h-6 text-[#D4AF37] flex-shrink-0 mt-1" />
                      <div>
                        <div className="font-semibold mb-1">RERA Approved</div>
                        <div className="text-sm text-green-100">Clear title & legal documentation</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle className="w-6 h-6 text-[#D4AF37] flex-shrink-0 mt-1" />
                      <div>
                        <div className="font-semibold mb-1">Complete Infrastructure</div>
                        <div className="text-sm text-green-100">Water, electricity & road access</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="container mx-auto px-4 py-16 max-w-7xl">
          {/* About the Project */}
          <div className="mb-16 text-center">
            <h2 className="text-[#1F5E3B] mb-4">About Narayana Vanam - 1</h2>
            <p className="text-lg text-gray-700 max-w-4xl mx-auto leading-relaxed">
              Narayana Vanam - 1 is a premium avocado farmland investment project located near Guntur, 
              Andhra Pradesh. This carefully planned agricultural venture offers investors an opportunity 
              to own fertile farmland with professionally managed avocado cultivation, ensuring sustainable 
              returns and long-term asset appreciation.
            </p>
          </div>

          {/* Avocado Farm Banner Slideshow */}
          <div className="mb-16">
            <div className="rounded-2xl overflow-hidden shadow-2xl border border-gray-200">
              <Slider {...sliderSettings}>
                {bannerImages.map((img, index) => (
                  <div key={index}>
                    <img
                      src={img}
                      alt={`Avocado Farm ${index + 1}`}
                      className="w-full object-cover"
                      style={{ height: '500px' }}
                    />
                  </div>
                ))}
              </Slider>
            </div>
          </div>

          {/* Investment Highlights */}
          <div className="mb-16">
            <h2 className="text-[#1F5E3B] mb-8 text-center">Investment Highlights</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="border-2 border-[#1F5E3B]/20 hover:border-[#1F5E3B] transition-all">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-[#1F5E3B] rounded-full flex items-center justify-center mx-auto mb-4">
                    <IndianRupee className="w-8 h-8 text-[#D4AF37]" />
                  </div>
                  <h3 className="mb-2">Affordable Investment</h3>
                  <p className="text-3xl font-bold text-[#1F5E3B] mb-2">₹5 Lakhs</p>
                  <p className="text-sm text-gray-600">For 12.5 Cents</p>
                </CardContent>
              </Card>

              <Card className="border-2 border-[#1F5E3B]/20 hover:border-[#1F5E3B] transition-all">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-[#1F5E3B] rounded-full flex items-center justify-center mx-auto mb-4">
                    <TrendingUp className="w-8 h-8 text-[#D4AF37]" />
                  </div>
                  <h3 className="mb-2">High Returns</h3>
                  <p className="text-3xl font-bold text-[#1F5E3B] mb-2">15.75%</p>
                  <p className="text-sm text-gray-600">Annual ROI</p>
                </CardContent>
              </Card>

              <Card className="border-2 border-[#1F5E3B]/20 hover:border-[#1F5E3B] transition-all">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-[#1F5E3B] rounded-full flex items-center justify-center mx-auto mb-4">
                    <Ruler className="w-8 h-8 text-[#D4AF37]" />
                  </div>
                  <h3 className="mb-2">Plot Size</h3>
                  <p className="text-3xl font-bold text-[#1F5E3B] mb-2">12.5</p>
                  <p className="text-sm text-gray-600">Cents per Plot</p>
                </CardContent>
              </Card>

              <Card className="border-2 border-[#1F5E3B]/20 hover:border-[#1F5E3B] transition-all">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-[#1F5E3B] rounded-full flex items-center justify-center mx-auto mb-4">
                    <TreePine className="w-8 h-8 text-[#D4AF37]" />
                  </div>
                  <h3 className="mb-2">Premium Crop</h3>
                  <p className="text-3xl font-bold text-[#1F5E3B] mb-2">Avocado</p>
                  <p className="text-sm text-gray-600">High-Value Farming</p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Why Avocado Farming */}
          <div className="mb-16">
            <Card className="border-2 border-[#D4AF37] bg-gradient-to-br from-[#f1f3f1] to-white">
              <CardContent className="p-8">
                <div className="text-center mb-8">
                  <h2 className="text-[#1F5E3B] mb-3">Why Avocado Farming?</h2>
                  <p className="text-gray-600 max-w-3xl mx-auto">
                    Avocado is one of the most profitable crops with increasing global demand and premium market prices
                  </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-white p-6 rounded-lg border border-gray-200">
                    <Target className="w-10 h-10 text-[#1F5E3B] mb-3" />
                    <h3 className="mb-2">Growing Demand</h3>
                    <p className="text-sm text-gray-600">
                      Increasing health consciousness is driving avocado demand in India and globally
                    </p>
                  </div>
                  <div className="bg-white p-6 rounded-lg border border-gray-200">
                    <TrendingUp className="w-10 h-10 text-[#1F5E3B] mb-3" />
                    <h3 className="mb-2">Premium Pricing</h3>
                    <p className="text-sm text-gray-600">
                      Avocados fetch premium prices in both domestic and export markets
                    </p>
                  </div>
                  <div className="bg-white p-6 rounded-lg border border-gray-200">
                    <Sprout className="w-10 h-10 text-[#1F5E3B] mb-3" />
                    <h3 className="mb-2">Sustainable Crop</h3>
                    <p className="text-sm text-gray-600">
                      Long-term perennial crop with consistent yields for 20+ years
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Features & Amenities */}
          <div className="mb-16">
            <h2 className="text-[#1F5E3B] mb-8 text-center">Premium Features & Amenities</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card className="border border-gray-200">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-[#1F5E3B] rounded-lg flex items-center justify-center flex-shrink-0">
                      <Droplet className="w-6 h-6 text-[#D4AF37]" />
                    </div>
                    <div>
                      <h3 className="mb-2">Drip Irrigation</h3>
                      <p className="text-sm text-gray-600">Modern drip irrigation system for water efficiency</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border border-gray-200">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-[#1F5E3B] rounded-lg flex items-center justify-center flex-shrink-0">
                      <Zap className="w-6 h-6 text-[#D4AF37]" />
                    </div>
                    <div>
                      <h3 className="mb-2">Electricity Connection</h3>
                      <p className="text-sm text-gray-600">24/7 power supply for agricultural operations</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border border-gray-200">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-[#1F5E3B] rounded-lg flex items-center justify-center flex-shrink-0">
                      <FileCheck className="w-6 h-6 text-[#D4AF37]" />
                    </div>
                    <div>
                      <h3 className="mb-2">RERA Approved</h3>
                      <p className="text-sm text-gray-600">Registered & approved by RERA authorities</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border border-gray-200">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-[#1F5E3B] rounded-lg flex items-center justify-center flex-shrink-0">
                      <Shield className="w-6 h-6 text-[#D4AF37]" />
                    </div>
                    <div>
                      <h3 className="mb-2">Clear Title</h3>
                      <p className="text-sm text-gray-600">100% clear land titles with proper documentation</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border border-gray-200">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-[#1F5E3B] rounded-lg flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-[#D4AF37]" />
                    </div>
                    <div>
                      <h3 className="mb-2">Prime Location</h3>
                      <p className="text-sm text-gray-600">30 ft wide approach road with excellent connectivity</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border border-gray-200">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-[#1F5E3B] rounded-lg flex items-center justify-center flex-shrink-0">
                      <Sprout className="w-6 h-6 text-[#D4AF37]" />
                    </div>
                    <div>
                      <h3 className="mb-2">Managed Farming</h3>
                      <p className="text-sm text-gray-600">Expert team manages cultivation & maintenance</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border border-gray-200">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-[#1F5E3B] rounded-lg flex items-center justify-center flex-shrink-0">
                      <Award className="w-6 h-6 text-[#D4AF37]" />
                    </div>
                    <div>
                      <h3 className="mb-2">Quality Assurance</h3>
                      <p className="text-sm text-gray-600">Certified organic farming practices</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border border-gray-200">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-[#1F5E3B] rounded-lg flex items-center justify-center flex-shrink-0">
                      <Shield className="w-6 h-6 text-[#D4AF37]" />
                    </div>
                    <div>
                      <h3 className="mb-2">Compound Wall</h3>
                      <p className="text-sm text-gray-600">Secured perimeter with compound wall & fencing</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border border-gray-200">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-[#1F5E3B] rounded-lg flex items-center justify-center flex-shrink-0">
                      <Droplet className="w-6 h-6 text-[#D4AF37]" />
                    </div>
                    <div>
                      <h3 className="mb-2">Bore Well Water</h3>
                      <p className="text-sm text-gray-600">Assured water supply through bore wells</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Investment Benefits */}
          <div className="mb-16">
            <h2 className="text-[#1F5E3B] mb-8 text-center">Why Invest in Narayana Vanam - 1?</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Card className="border border-gray-200">
                <CardContent className="p-8">
                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-[#1F5E3B] rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-[#D4AF37] font-bold">1</span>
                      </div>
                      <div>
                        <h3 className="mb-2">Assured High Returns</h3>
                        <p className="text-gray-600">
                          Earn 15.75% ROI annually through professionally managed avocado cultivation with guaranteed buyback
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-[#1F5E3B] rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-[#D4AF37] font-bold">2</span>
                      </div>
                      <div>
                        <h3 className="mb-2">Asset Appreciation</h3>
                        <p className="text-gray-600">
                          Land values in developing agricultural zones appreciate significantly over time
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-[#1F5E3B] rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-[#D4AF37] font-bold">3</span>
                      </div>
                      <div>
                        <h3 className="mb-2">Tax Benefits</h3>
                        <p className="text-gray-600">
                          Agricultural income is tax-exempt under Section 10(1) of the Income Tax Act
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border border-gray-200">
                <CardContent className="p-8">
                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-[#1F5E3B] rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-[#D4AF37] font-bold">4</span>
                      </div>
                      <div>
                        <h3 className="mb-2">Hassle-Free Investment</h3>
                        <p className="text-gray-600">
                          Complete farm management by experts - you just invest and earn returns
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-[#1F5E3B] rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-[#D4AF37] font-bold">5</span>
                      </div>
                      <div>
                        <h3 className="mb-2">Legal Safety</h3>
                        <p className="text-gray-600">
                          RERA approved project with clear titles and complete legal documentation
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-[#1F5E3B] rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-[#D4AF37] font-bold">6</span>
                      </div>
                      <div>
                        <h3 className="mb-2">Sustainable Future</h3>
                        <p className="text-gray-600">
                          Contribute to sustainable agriculture while building generational wealth
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Payment Plans */}
          <div className="mb-16">
            <h2 className="text-[#1F5E3B] mb-8 text-center">Flexible Payment Plans</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="border-2 border-[#1F5E3B]/20 hover:border-[#1F5E3B] transition-all">
                <CardContent className="p-6">
                  <div className="text-center mb-4">
                    <div className="w-16 h-16 bg-[#D4AF37] rounded-full flex items-center justify-center mx-auto mb-3">
                      <IndianRupee className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="mb-2">One-Time Payment</h3>
                  </div>
                  <div className="bg-[#f1f3f1] p-4 rounded-lg mb-4">
                    <div className="text-sm text-gray-600 mb-2">Total Amount</div>
                    <div className="text-2xl font-bold text-[#1F5E3B]">₹5,00,000</div>
                  </div>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-[#1F5E3B]" />
                      <span>Additional 5% discount</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-[#1F5E3B]" />
                      <span>Immediate ownership</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-[#1F5E3B]" />
                      <span>Priority plot selection</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-2 border-[#1F5E3B] shadow-lg relative overflow-hidden">
                <div className="absolute top-0 right-0 bg-[#D4AF37] text-white px-3 py-1 text-xs font-semibold">
                  POPULAR
                </div>
                <CardContent className="p-6">
                  <div className="text-center mb-4">
                    <div className="w-16 h-16 bg-[#1F5E3B] rounded-full flex items-center justify-center mx-auto mb-3">
                      <Calendar className="w-8 h-8 text-[#D4AF37]" />
                    </div>
                    <h3 className="mb-2">6 Months Plan</h3>
                  </div>
                  <div className="bg-[#f1f3f1] p-4 rounded-lg mb-4">
                    <div className="text-sm text-gray-600 mb-1">Booking: ₹1,00,000</div>
                    <div className="text-sm text-gray-600 mb-2">Balance in 6 EMIs</div>
                    <div className="text-2xl font-bold text-[#1F5E3B]">₹66,667/month</div>
                  </div>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-[#1F5E3B]" />
                      <span>20% booking amount</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-[#1F5E3B]" />
                      <span>Equal monthly installments</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-[#1F5E3B]" />
                      <span>Zero interest charges</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-2 border-[#1F5E3B]/20 hover:border-[#1F5E3B] transition-all">
                <CardContent className="p-6">
                  <div className="text-center mb-4">
                    <div className="w-16 h-16 bg-[#1F5E3B] rounded-full flex items-center justify-center mx-auto mb-3">
                      <Calendar className="w-8 h-8 text-[#D4AF37]" />
                    </div>
                    <h3 className="mb-2">12 Months Plan</h3>
                  </div>
                  <div className="bg-[#f1f3f1] p-4 rounded-lg mb-4">
                    <div className="text-sm text-gray-600 mb-1">Booking: ₹1,00,000</div>
                    <div className="text-sm text-gray-600 mb-2">Balance in 12 EMIs</div>
                    <div className="text-2xl font-bold text-[#1F5E3B]">₹33,334/month</div>
                  </div>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-[#1F5E3B]" />
                      <span>20% booking amount</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-[#1F5E3B]" />
                      <span>Lowest monthly payment</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-[#1F5E3B]" />
                      <span>Maximum flexibility</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Location */}
          <div className="mb-16">
            <h2 className="text-[#1F5E3B] mb-8 text-center">Strategic Location</h2>
            <Card className="border border-gray-200">
              <CardContent className="p-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div>
                    <h3 className="mb-4">Near Guntur, Andhra Pradesh</h3>
                    <p className="text-gray-600 mb-6">
                      Strategically located near Guntur with excellent connectivity and infrastructure. 
                      The region is known for its fertile soil and favorable climate for avocado cultivation.
                    </p>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <CheckCircle className="w-5 h-5 text-[#1F5E3B]" />
                        <span className="text-gray-700">5 km from National Highway</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <CheckCircle className="w-5 h-5 text-[#1F5E3B]" />
                        <span className="text-gray-700">10 km from Guntur City Center</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <CheckCircle className="w-5 h-5 text-[#1F5E3B]" />
                        <span className="text-gray-700">2 km from Bus Stop</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <CheckCircle className="w-5 h-5 text-[#1F5E3B]" />
                        <span className="text-gray-700">15 km from Railway Station</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <CheckCircle className="w-5 h-5 text-[#1F5E3B]" />
                        <span className="text-gray-700">30 ft Wide Approach Road</span>
                      </div>
                    </div>
                  </div>
                  <div className="bg-gray-100 rounded-lg overflow-hidden border border-gray-200">
                    <iframe
                      title="Location Map"
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d244934.6093089785!2d80.18938239999999!3d16.3066525!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a4a755cb1787785%3A0x9f7999dd90f1e694!2sGuntur%2C%20Andhra%20Pradesh!5e0!3m2!1sen!2sin!4v1234567890"
                      width="100%"
                      height="400"
                      style={{ border: 0 }}
                      loading="lazy"
                    ></iframe>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Enquiry Form */}
          <div id="enquiry" className="mb-16">
            <div className="bg-gradient-to-br from-[#1F5E3B] to-[#164a2e] rounded-2xl p-8 md:p-12">
              <div className="max-w-4xl mx-auto">
                <div className="text-center mb-8">
                  <h2 className="text-white mb-3">Secure Your Investment Today</h2>
                  <p className="text-green-100 text-lg">
                    Fill out the form below and our team will contact you within 24 hours
                  </p>
                </div>

                {submitted ? (
                  <div className="text-center py-12">
                    <div className="w-20 h-20 bg-[#D4AF37] rounded-full flex items-center justify-center mx-auto mb-4">
                      <CheckCircle className="w-12 h-12 text-white" />
                    </div>
                    <h3 className="text-white mb-2">Thank You for Your Interest!</h3>
                    <p className="text-green-100">
                      Our team will contact you shortly to discuss the investment opportunity.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block mb-2 text-sm text-white">
                        <User className="w-4 h-4 inline mr-1" />
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent bg-white/10 text-white placeholder-white/50 backdrop-blur-sm"
                        placeholder="Enter your full name"
                      />
                    </div>

                    <div>
                      <label className="block mb-2 text-sm text-white">
                        <Phone className="w-4 h-4 inline mr-1" />
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-3 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent bg-white/10 text-white placeholder-white/50 backdrop-blur-sm"
                        placeholder="+91 XXXXX XXXXX"
                      />
                    </div>

                    <div className="md:col-span-2">
                      <label className="block mb-2 text-sm text-white">
                        <Mail className="w-4 h-4 inline mr-1" />
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent bg-white/10 text-white placeholder-white/50 backdrop-blur-sm"
                        placeholder="your@email.com"
                      />
                    </div>

                    <div className="md:col-span-2">
                      <label className="block mb-2 text-sm text-white">Message (Optional)</label>
                      <textarea
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        rows={4}
                        className="w-full px-4 py-3 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent bg-white/10 text-white placeholder-white/50 backdrop-blur-sm resize-none"
                        placeholder="Tell us about your investment goals..."
                      />
                    </div>

                    <div className="md:col-span-2">
                      <button
                        type="submit"
                        className="w-full px-8 py-4 bg-[#D4AF37] hover:bg-[#c49d2e] text-white rounded-lg transition-colors font-semibold text-lg shadow-lg"
                      >
                        Submit Enquiry
                      </button>
                    </div>

                    <div className="md:col-span-2 text-center">
                      <p className="text-sm text-green-100">
                        By submitting this form, you agree to be contacted by Rudra Dev Agro Farmlands
                      </p>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="text-center">
            <h3 className="mb-6">Need Immediate Assistance?</h3>
            <div className="flex flex-wrap justify-center gap-6">
              <a href="tel:+919876543210" className="flex items-center gap-2 text-[#1F5E3B] hover:text-[#164a2e] transition-colors">
                <div className="w-10 h-10 bg-[#1F5E3B] rounded-full flex items-center justify-center">
                  <Phone className="w-5 h-5 text-[#D4AF37]" />
                </div>
                <div className="text-left">
                  <div className="text-sm text-gray-600">Call Us</div>
                  <div className="font-semibold">+91 98765 43210</div>
                </div>
              </a>

              <a href="mailto:info@rudradevaagro.com" className="flex items-center gap-2 text-[#1F5E3B] hover:text-[#164a2e] transition-colors">
                <div className="w-10 h-10 bg-[#1F5E3B] rounded-full flex items-center justify-center">
                  <Mail className="w-5 h-5 text-[#D4AF37]" />
                </div>
                <div className="text-left">
                  <div className="text-sm text-gray-600">Email Us</div>
                  <div className="font-semibold">info@rudradevaagro.com</div>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}