import { Helmet } from 'react-helmet-async';
import { ChannelPartnerLayout } from '../../../components/panels/ChannelPartnerLayout';
import { 
  BookOpen,
  Target,
  TrendingUp,
  Share2,
  DollarSign,
  FileText,
  Users,
  Link as LinkIcon,
  CheckCircle,
  AlertCircle,
  Lightbulb,
  Award,
  BarChart,
  Megaphone,
  FolderOpen,
  Clock,
  ArrowRight,
  ExternalLink,
  LayoutDashboard
} from 'lucide-react';
import { Link } from 'react-router-dom';

export function ChannelPartnerGuidePage() {
  // Get current partner info from localStorage
  const userId = localStorage.getItem('userId') || 'cp_demo_1';
  const partnersData = JSON.parse(localStorage.getItem('channelPartners') || '[]');
  const currentPartner = partnersData.find((p: any) => p.id === userId);
  const partnerCode = currentPartner?.partnerCode || 'RD15051985';
  const partnerName = currentPartner?.name || 'Partner';

  return (
    <ChannelPartnerLayout>
      <Helmet>
        <title>Channel Partner Guide - How to Use the Panel | Rudra Deva Agro Farmlands</title>
        <meta name="description" content="Complete guide for channel partners to understand and use the partner panel effectively" />
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#1F5E3B] to-[#164a2e] rounded-lg p-8 text-white">
          <div className="flex items-center gap-3 mb-3">
            <BookOpen className="w-10 h-10 text-[#D4AF37]" />
            <h1 className="text-white">Channel Partner Guide</h1>
          </div>
          <p className="text-green-100 text-lg mb-4">
            Welcome, {partnerName}! This comprehensive guide will help you maximize your earning potential through our affiliate marketing system.
          </p>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 inline-block">
            <p className="text-sm text-green-100 mb-1">Your Partner Code:</p>
            <p className="text-2xl font-bold text-[#D4AF37]">{partnerCode}</p>
          </div>
        </div>

        {/* Quick Navigation */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h2 className="text-[#1F5E3B] mb-4">Quick Navigation</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
            <a href="#what-is" className="flex items-center gap-2 p-3 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors group">
              <Target className="w-5 h-5 text-blue-600" />
              <span className="text-sm font-medium text-blue-900 group-hover:underline">What is a Channel Partner?</span>
            </a>
            <a href="#getting-started" className="flex items-center gap-2 p-3 bg-green-50 hover:bg-green-100 rounded-lg transition-colors group">
              <CheckCircle className="w-5 h-5 text-green-600" />
              <span className="text-sm font-medium text-green-900 group-hover:underline">Getting Started</span>
            </a>
            <a href="#materials" className="flex items-center gap-2 p-3 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors group">
              <Megaphone className="w-5 h-5 text-purple-600" />
              <span className="text-sm font-medium text-purple-900 group-hover:underline">Marketing Materials</span>
            </a>
            <a href="#affiliate" className="flex items-center gap-2 p-3 bg-orange-50 hover:bg-orange-100 rounded-lg transition-colors group">
              <LinkIcon className="w-5 h-5 text-orange-600" />
              <span className="text-sm font-medium text-orange-900 group-hover:underline">Affiliate System</span>
            </a>
            <a href="#sharing" className="flex items-center gap-2 p-3 bg-teal-50 hover:bg-teal-100 rounded-lg transition-colors group">
              <Share2 className="w-5 h-5 text-teal-600" />
              <span className="text-sm font-medium text-teal-900 group-hover:underline">How to Share</span>
            </a>
            <a href="#tracking" className="flex items-center gap-2 p-3 bg-indigo-50 hover:bg-indigo-100 rounded-lg transition-colors group">
              <BarChart className="w-5 h-5 text-indigo-600" />
              <span className="text-sm font-medium text-indigo-900 group-hover:underline">Track Performance</span>
            </a>
            <a href="#commissions" className="flex items-center gap-2 p-3 bg-yellow-50 hover:bg-yellow-100 rounded-lg transition-colors group">
              <DollarSign className="w-5 h-5 text-yellow-600" />
              <span className="text-sm font-medium text-yellow-900 group-hover:underline">Earning Commissions</span>
            </a>
            <a href="#best-practices" className="flex items-center gap-2 p-3 bg-pink-50 hover:bg-pink-100 rounded-lg transition-colors group">
              <Award className="w-5 h-5 text-pink-600" />
              <span className="text-sm font-medium text-pink-900 group-hover:underline">Best Practices</span>
            </a>
          </div>
        </div>

        {/* Section 1: What is a Channel Partner? */}
        <div id="what-is" className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 bg-blue-100 rounded-lg">
              <Target className="w-6 h-6 text-blue-600" />
            </div>
            <h2 className="text-[#1F5E3B]">What is a Channel Partner?</h2>
          </div>
          
          <div className="space-y-4">
            <p className="text-gray-700 leading-relaxed">
              As a <strong>Channel Partner</strong> with Rudra Deva Agro Farmlands, you are our trusted marketing ambassador. 
              Your role is to promote our agricultural land investment opportunities to potential customers through your network and social media channels.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                <Share2 className="w-8 h-8 text-green-600 mb-3" />
                <h3 className="font-semibold text-gray-900 mb-2">Promote</h3>
                <p className="text-sm text-gray-600">Share our projects on social media, WhatsApp, and other platforms using your unique affiliate links.</p>
              </div>
              
              <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <Users className="w-8 h-8 text-blue-600 mb-3" />
                <h3 className="font-semibold text-gray-900 mb-2">Connect</h3>
                <p className="text-sm text-gray-600">Help potential customers discover quality farmland investments through your trusted recommendations.</p>
              </div>
              
              <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                <DollarSign className="w-8 h-8 text-yellow-600 mb-3" />
                <h3 className="font-semibold text-gray-900 mb-2">Earn</h3>
                <p className="text-sm text-gray-600">Receive attractive commissions for every successful booking made through your referrals.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Section 2: Getting Started */}
        <div id="getting-started" className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 bg-green-100 rounded-lg">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
            <h2 className="text-[#1F5E3B]">Getting Started - Your First Steps</h2>
          </div>
          
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 bg-[#1F5E3B] rounded-full flex items-center justify-center text-white font-bold">
                1
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900 mb-2">Access Your Dashboard</h3>
                <p className="text-gray-600 mb-2">
                  Login to your Channel Partner Panel using your credentials. You'll land on your <Link to="/channel-partner/dashboard" className="text-[#1F5E3B] hover:underline font-medium">Dashboard</Link> where you can see your key performance metrics.
                </p>
                <div className="bg-gray-50 border border-gray-200 rounded p-3">
                  <p className="text-sm text-gray-700"><strong>What you'll see:</strong></p>
                  <ul className="text-sm text-gray-600 mt-2 space-y-1 list-disc list-inside">
                    <li>Total Referrals & Successful Bookings</li>
                    <li>Earned & Pending Commission amounts</li>
                    <li>Recent Referrals activity</li>
                    <li>Performance metrics & conversion rates</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 bg-[#1F5E3B] rounded-full flex items-center justify-center text-white font-bold">
                2
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900 mb-2">Know Your Partner Code</h3>
                <p className="text-gray-600 mb-2">
                  Your unique Partner Code is: <span className="font-bold text-[#1F5E3B] text-lg">{partnerCode}</span>
                </p>
                <div className="bg-orange-50 border border-orange-200 rounded p-3">
                  <div className="flex items-start gap-2">
                    <AlertCircle className="w-5 h-5 text-orange-600 mt-0.5 flex-shrink-0" />
                    <div className="text-sm text-orange-800">
                      <strong>Important:</strong> This code is embedded in all your affiliate links. 
                      When customers click your links and make a booking, this code ensures you receive the commission!
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 bg-[#1F5E3B] rounded-full flex items-center justify-center text-white font-bold">
                3
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900 mb-2">Explore Available Projects</h3>
                <p className="text-gray-600 mb-2">
                  Visit the <Link to="/channel-partner/projects" className="text-[#1F5E3B] hover:underline font-medium">Projects</Link> page to see all available farmland projects you can promote.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 bg-[#1F5E3B] rounded-full flex items-center justify-center text-white font-bold">
                4
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900 mb-2">Access Marketing Materials</h3>
                <p className="text-gray-600 mb-2">
                  Head to <Link to="/channel-partner/resources" className="text-[#1F5E3B] hover:underline font-medium">Marketing Materials</Link> to find ready-to-share content with your affiliate links already included.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Section 3: Understanding Marketing Materials */}
        <div id="materials" className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 bg-purple-100 rounded-lg">
              <Megaphone className="w-6 h-6 text-purple-600" />
            </div>
            <h2 className="text-[#1F5E3B]">Marketing Materials - Your Content Arsenal</h2>
          </div>
          
          <div className="space-y-4">
            <p className="text-gray-700">
              We provide two types of marketing materials to help you promote effectively:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Daily ADs */}
              <div className="border border-green-200 rounded-lg p-5 bg-green-50">
                <div className="flex items-center gap-2 mb-3">
                  <Megaphone className="w-6 h-6 text-green-600" />
                  <h3 className="font-semibold text-gray-900">Daily ADs / Posts</h3>
                </div>
                <p className="text-sm text-gray-700 mb-3">
                  Fresh promotional content uploaded daily for you to share on social media.
                </p>
                <div className="bg-white border border-green-200 rounded p-3">
                  <p className="text-sm font-medium text-gray-900 mb-2">What you get:</p>
                  <ul className="text-sm text-gray-600 space-y-1 list-disc list-inside">
                    <li>Eye-catching images/graphics</li>
                    <li>Ready-to-use captions/ad content</li>
                    <li>Daily promotional posts</li>
                    <li>Seasonal offers and campaigns</li>
                  </ul>
                </div>
                <div className="mt-3 flex items-center gap-2 text-sm">
                  <Clock className="w-4 h-4 text-green-600" />
                  <span className="text-gray-600">Updated daily - fresh content every day!</span>
                </div>
              </div>

              {/* Project Materials */}
              <div className="border border-purple-200 rounded-lg p-5 bg-purple-50">
                <div className="flex items-center gap-2 mb-3">
                  <FolderOpen className="w-6 h-6 text-purple-600" />
                  <h3 className="font-semibold text-gray-900">Project Materials</h3>
                </div>
                <p className="text-sm text-gray-700 mb-3">
                  Comprehensive project-specific materials organized by each farmland project.
                </p>
                <div className="bg-white border border-purple-200 rounded p-3">
                  <p className="text-sm font-medium text-gray-900 mb-2">What you get:</p>
                  <ul className="text-sm text-gray-600 space-y-1 list-disc list-inside">
                    <li>Brochures (PDF documents)</li>
                    <li>Layout plans and maps</li>
                    <li>Project videos</li>
                    <li>Detailed specifications</li>
                  </ul>
                </div>
                <div className="mt-3 flex items-center gap-2 text-sm">
                  <FileText className="w-4 h-4 text-purple-600" />
                  <span className="text-gray-600">Organized by project for easy access</span>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-start gap-2">
                <Lightbulb className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                <div className="text-sm text-blue-800">
                  <strong>Pro Tip:</strong> Use Daily ADs to maintain constant visibility on social media, 
                  and share Project Materials when customers show interest in specific projects.
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Section 4: Affiliate Link System */}
        <div id="affiliate" className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 bg-orange-100 rounded-lg">
              <LinkIcon className="w-6 h-6 text-orange-600" />
            </div>
            <h2 className="text-[#1F5E3B]">Affiliate Link System - How It Works</h2>
          </div>
          
          <div className="space-y-4">
            <p className="text-gray-700 leading-relaxed">
              The affiliate link system is the <strong>core of your earning mechanism</strong>. Every material you share contains your unique Partner Code, 
              ensuring you get credit for all the bookings you generate.
            </p>

            <div className="bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-[#1F5E3B] rounded-lg p-5">
              <h3 className="font-semibold text-[#1F5E3B] mb-3 flex items-center gap-2">
                <LinkIcon className="w-5 h-5" />
                Your Affiliate Link Structure
              </h3>
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Example Affiliate Link:</p>
                  <code className="block text-sm bg-white px-3 py-2 rounded border border-green-300 text-[#1F5E3B] font-mono break-all">
                    {window.location.origin}/projects/narayana-vanam-1?ref={partnerCode}
                  </code>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-4">
                  <div className="bg-white rounded p-3 border border-green-200">
                    <p className="text-xs text-gray-600 mb-1">Base URL</p>
                    <p className="text-sm font-medium text-gray-900">/projects/narayana-vanam-1</p>
                  </div>
                  <div className="bg-white rounded p-3 border border-green-200">
                    <p className="text-xs text-gray-600 mb-1">Referral Parameter</p>
                    <p className="text-sm font-medium text-gray-900">?ref=</p>
                  </div>
                  <div className="bg-white rounded p-3 border border-green-200">
                    <p className="text-xs text-gray-600 mb-1">Your Partner Code</p>
                    <p className="text-sm font-medium text-[#1F5E3B]">{partnerCode}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 border border-gray-200 rounded-lg p-5">
              <h3 className="font-semibold text-gray-900 mb-3">How Tracking Works:</h3>
              <div className="space-y-3">
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-8 h-8 bg-[#1F5E3B] rounded-full flex items-center justify-center text-white text-sm font-bold">
                    1
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-700">
                      <strong>Customer Clicks:</strong> When someone clicks your affiliate link, their browser records your Partner Code.
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-8 h-8 bg-[#1F5E3B] rounded-full flex items-center justify-center text-white text-sm font-bold">
                    2
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-700">
                      <strong>Browsing & Interest:</strong> The customer explores the project details on our website.
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-8 h-8 bg-[#1F5E3B] rounded-full flex items-center justify-center text-white text-sm font-bold">
                    3
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-700">
                      <strong>Enquiry/Booking:</strong> If they submit an enquiry or make a booking, your Partner Code is captured.
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-8 h-8 bg-[#D4AF37] rounded-full flex items-center justify-center text-white text-sm font-bold">
                    ✓
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-700">
                      <strong>Commission Credit:</strong> You receive credit for this referral and earn commission upon successful booking!
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="border border-gray-200 rounded-lg p-4">
              <h3 className="font-semibold text-gray-900 mb-3">Two Ways to Access Affiliate Links:</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-green-50 border border-green-200 rounded p-4">
                  <h4 className="font-medium text-gray-900 mb-2 flex items-center gap-2">
                    <Megaphone className="w-4 h-4 text-green-600" />
                    From Marketing Materials
                  </h4>
                  <p className="text-sm text-gray-600 mb-2">
                    Every material on the <Link to="/channel-partner/resources" className="text-[#1F5E3B] hover:underline font-medium">Marketing Materials</Link> page 
                    has your affiliate link automatically embedded.
                  </p>
                  <p className="text-xs text-gray-500">✓ Quick share buttons included</p>
                </div>
                <div className="bg-blue-50 border border-blue-200 rounded p-4">
                  <h4 className="font-medium text-gray-900 mb-2 flex items-center gap-2">
                    <LinkIcon className="w-4 h-4 text-blue-600" />
                    From Affiliate Links Page
                  </h4>
                  <p className="text-sm text-gray-600 mb-2">
                    Visit <Link to="/channel-partner/affiliate-links" className="text-[#1F5E3B] hover:underline font-medium">Affiliate Links</Link> to 
                    generate, manage, and track all your custom links.
                  </p>
                  <p className="text-xs text-gray-500">✓ Generate links for any project</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Section 5: How to Share Materials */}
        <div id="sharing" className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 bg-teal-100 rounded-lg">
              <Share2 className="w-6 h-6 text-teal-600" />
            </div>
            <h2 className="text-[#1F5E3B]">How to Share Materials Effectively</h2>
          </div>
          
          <div className="space-y-5">
            <p className="text-gray-700">
              We've made it super easy to share materials with your network. Here are the different ways:
            </p>

            {/* Quick Share Buttons */}
            <div className="border border-gray-200 rounded-lg p-5">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <span className="text-lg">1</span>
                </div>
                <h3 className="font-semibold text-gray-900">Quick Share Buttons (Recommended)</h3>
              </div>
              <p className="text-sm text-gray-600 mb-4">
                The fastest way! Each material has ready-to-use share buttons for popular platforms.
              </p>
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200 rounded-lg p-4">
                <p className="text-sm font-medium text-gray-900 mb-3">Available Platforms:</p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  <div className="bg-white rounded-lg p-3 border border-green-200 text-center">
                    <div className="w-10 h-10 bg-green-500 rounded-lg mx-auto mb-2 flex items-center justify-center">
                      <Share2 className="w-5 h-5 text-white" />
                    </div>
                    <p className="text-xs font-medium text-gray-900">WhatsApp</p>
                    <p className="text-xs text-gray-500 mt-1">Pre-filled message</p>
                  </div>
                  <div className="bg-white rounded-lg p-3 border border-blue-200 text-center">
                    <div className="w-10 h-10 bg-blue-600 rounded-lg mx-auto mb-2 flex items-center justify-center">
                      <Share2 className="w-5 h-5 text-white" />
                    </div>
                    <p className="text-xs font-medium text-gray-900">Facebook</p>
                    <p className="text-xs text-gray-500 mt-1">Share to timeline</p>
                  </div>
                  <div className="bg-white rounded-lg p-3 border border-sky-200 text-center">
                    <div className="w-10 h-10 bg-sky-500 rounded-lg mx-auto mb-2 flex items-center justify-center">
                      <Share2 className="w-5 h-5 text-white" />
                    </div>
                    <p className="text-xs font-medium text-gray-900">Twitter</p>
                    <p className="text-xs text-gray-500 mt-1">Tweet with link</p>
                  </div>
                  <div className="bg-white rounded-lg p-3 border border-blue-300 text-center">
                    <div className="w-10 h-10 bg-blue-700 rounded-lg mx-auto mb-2 flex items-center justify-center">
                      <Share2 className="w-5 h-5 text-white" />
                    </div>
                    <p className="text-xs font-medium text-gray-900">LinkedIn</p>
                    <p className="text-xs text-gray-500 mt-1">Professional network</p>
                  </div>
                </div>
              </div>
              <div className="mt-3 bg-green-50 border border-green-200 rounded p-3">
                <div className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-green-800">
                    <strong>Benefit:</strong> When you click these buttons, your affiliate link is automatically included in the message!
                  </p>
                </div>
              </div>
            </div>

            {/* Copy & Paste */}
            <div className="border border-gray-200 rounded-lg p-5">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-lg">2</span>
                </div>
                <h3 className="font-semibold text-gray-900">Copy & Paste Method</h3>
              </div>
              <p className="text-sm text-gray-600 mb-3">
                For more flexibility, you can copy individual elements:
              </p>
              <div className="space-y-2">
                <div className="flex items-start gap-2 text-sm">
                  <ArrowRight className="w-4 h-4 text-[#1F5E3B] mt-0.5 flex-shrink-0" />
                  <p className="text-gray-700"><strong>Copy Caption:</strong> Copy the ready-made ad content/caption</p>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <ArrowRight className="w-4 h-4 text-[#1F5E3B] mt-0.5 flex-shrink-0" />
                  <p className="text-gray-700"><strong>Copy Affiliate Link:</strong> Copy your unique affiliate link</p>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <ArrowRight className="w-4 h-4 text-[#1F5E3B] mt-0.5 flex-shrink-0" />
                  <p className="text-gray-700"><strong>Download Image/Material:</strong> Download the image/document to share</p>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <ArrowRight className="w-4 h-4 text-[#1F5E3B] mt-0.5 flex-shrink-0" />
                  <p className="text-gray-700"><strong>Share Manually:</strong> Post on any platform with your copied content and link</p>
                </div>
              </div>
            </div>

            {/* Download Materials */}
            <div className="border border-gray-200 rounded-lg p-5">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                  <span className="text-lg">3</span>
                </div>
                <h3 className="font-semibold text-gray-900">Download & Share Offline</h3>
              </div>
              <p className="text-sm text-gray-600 mb-3">
                For materials like brochures, layouts, and videos:
              </p>
              <div className="bg-purple-50 border border-purple-200 rounded p-3">
                <ul className="text-sm text-gray-700 space-y-1 list-disc list-inside">
                  <li>Download the material to your device</li>
                  <li>Share via email, messaging apps, or print for physical distribution</li>
                  <li>Always include your affiliate link in the accompanying message</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Section 6: Tracking Performance */}
        <div id="tracking" className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 bg-indigo-100 rounded-lg">
              <BarChart className="w-6 h-6 text-indigo-600" />
            </div>
            <h2 className="text-[#1F5E3B]">Track Your Performance</h2>
          </div>
          
          <div className="space-y-4">
            <p className="text-gray-700">
              Monitor your success through multiple pages in your panel:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Link to="/channel-partner/dashboard" className="block group">
                <div className="border border-gray-200 hover:border-[#1F5E3B] rounded-lg p-4 transition-all hover:shadow-md">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-gray-900">Dashboard</h3>
                    <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-[#1F5E3B]" />
                  </div>
                  <p className="text-sm text-gray-600 mb-2">Overview of all key metrics</p>
                  <ul className="text-xs text-gray-500 space-y-1">
                    <li>• Total referrals & bookings</li>
                    <li>• Commission summary</li>
                    <li>• Conversion rates</li>
                  </ul>
                </div>
              </Link>

              <Link to="/channel-partner/affiliate-links" className="block group">
                <div className="border border-gray-200 hover:border-[#1F5E3B] rounded-lg p-4 transition-all hover:shadow-md">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-gray-900">Affiliate Links</h3>
                    <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-[#1F5E3B]" />
                  </div>
                  <p className="text-sm text-gray-600 mb-2">Track link performance</p>
                  <ul className="text-xs text-gray-500 space-y-1">
                    <li>• Click statistics per link</li>
                    <li>• Generate new links</li>
                    <li>• Performance analytics</li>
                  </ul>
                </div>
              </Link>

              <Link to="/channel-partner/referrals" className="block group">
                <div className="border border-gray-200 hover:border-[#1F5E3B] rounded-lg p-4 transition-all hover:shadow-md">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-gray-900">My Referrals</h3>
                    <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-[#1F5E3B]" />
                  </div>
                  <p className="text-sm text-gray-600 mb-2">All your referred customers</p>
                  <ul className="text-xs text-gray-500 space-y-1">
                    <li>• Referral status tracking</li>
                    <li>• Customer journey stages</li>
                    <li>• Booking confirmations</li>
                  </ul>
                </div>
              </Link>

              <Link to="/channel-partner/commissions" className="block group">
                <div className="border border-gray-200 hover:border-[#1F5E3B] rounded-lg p-4 transition-all hover:shadow-md">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-gray-900">Commissions</h3>
                    <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-[#1F5E3B]" />
                  </div>
                  <p className="text-sm text-gray-600 mb-2">Detailed earnings breakdown</p>
                  <ul className="text-xs text-gray-500 space-y-1">
                    <li>• Earned vs pending amounts</li>
                    <li>• Payment history</li>
                    <li>• Commission per project</li>
                  </ul>
                </div>
              </Link>
            </div>
          </div>
        </div>

        {/* Section 7: Earning Commissions */}
        <div id="commissions" className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 bg-yellow-100 rounded-lg">
              <DollarSign className="w-6 h-6 text-yellow-600" />
            </div>
            <h2 className="text-[#1F5E3B]">How to Earn Commissions</h2>
          </div>
          
          <div className="space-y-4">
            <div className="bg-gradient-to-r from-yellow-50 to-amber-50 border-2 border-yellow-300 rounded-lg p-5">
              <h3 className="font-semibold text-yellow-900 mb-3 text-lg">Commission Journey</h3>
              <div className="space-y-3">
                <div className="flex gap-3 items-start">
                  <div className="flex-shrink-0 w-8 h-8 bg-yellow-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                    1
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900 mb-1">Customer Clicks Your Link</h4>
                    <p className="text-sm text-gray-600">Your Partner Code ({partnerCode}) is captured when they visit</p>
                  </div>
                </div>
                <div className="flex gap-3 items-start">
                  <div className="flex-shrink-0 w-8 h-8 bg-yellow-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                    2
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900 mb-1">Customer Makes Enquiry/Booking</h4>
                    <p className="text-sm text-gray-600">Appears in your "Referrals" list with status tracking</p>
                  </div>
                </div>
                <div className="flex gap-3 items-start">
                  <div className="flex-shrink-0 w-8 h-8 bg-yellow-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                    3
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900 mb-1">Booking Confirmed</h4>
                    <p className="text-sm text-gray-600">Customer completes payment and booking is finalized</p>
                  </div>
                </div>
                <div className="flex gap-3 items-start">
                  <div className="flex-shrink-0 w-8 h-8 bg-[#D4AF37] rounded-full flex items-center justify-center text-white font-bold text-sm">
                    ✓
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-[#1F5E3B] mb-1">Commission Credited!</h4>
                    <p className="text-sm text-gray-600">Your commission is approved and processed for payment</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="border border-gray-200 rounded-lg p-4">
              <h3 className="font-semibold text-gray-900 mb-3">Commission Status Stages:</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="bg-orange-50 border border-orange-200 rounded p-3">
                  <p className="text-sm font-medium text-orange-900 mb-1">Pending Approval</p>
                  <p className="text-xs text-gray-600">Under review after booking</p>
                </div>
                <div className="bg-blue-50 border border-blue-200 rounded p-3">
                  <p className="text-sm font-medium text-blue-900 mb-1">Approved</p>
                  <p className="text-xs text-gray-600">Verified, awaiting payout</p>
                </div>
                <div className="bg-green-50 border border-green-200 rounded p-3">
                  <p className="text-sm font-medium text-green-900 mb-1">Paid</p>
                  <p className="text-xs text-gray-600">Commission received!</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Section 8: Best Practices */}
        <div id="best-practices" className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 bg-pink-100 rounded-lg">
              <Award className="w-6 h-6 text-pink-600" />
            </div>
            <h2 className="text-[#1F5E3B]">Best Practices for Success</h2>
          </div>
          
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* DO's */}
              <div className="border border-green-200 rounded-lg p-5 bg-green-50">
                <div className="flex items-center gap-2 mb-3">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <h3 className="font-semibold text-green-900">DO's - Follow These</h3>
                </div>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 mt-0.5">✓</span>
                    <span><strong>Share Daily:</strong> Post at least 1-2 materials every day for maximum visibility</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 mt-0.5">✓</span>
                    <span><strong>Use All Platforms:</strong> Share on WhatsApp, Facebook, Instagram, Twitter, LinkedIn</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 mt-0.5">✓</span>
                    <span><strong>Personalize Messages:</strong> Add your own touch while sharing materials</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 mt-0.5">✓</span>
                    <span><strong>Follow Up:</strong> Engage with people who show interest in your posts</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 mt-0.5">✓</span>
                    <span><strong>Track Performance:</strong> Regularly check which links get the most clicks</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 mt-0.5">✓</span>
                    <span><strong>Use Fresh Content:</strong> Share new Daily ADs as they're uploaded</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 mt-0.5">✓</span>
                    <span><strong>Be Authentic:</strong> Share genuine experiences and information</span>
                  </li>
                </ul>
              </div>

              {/* DON'Ts */}
              <div className="border border-red-200 rounded-lg p-5 bg-red-50">
                <div className="flex items-center gap-2 mb-3">
                  <AlertCircle className="w-5 h-5 text-red-600" />
                  <h3 className="font-semibold text-red-900">DON'Ts - Avoid These</h3>
                </div>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <span className="text-red-600 mt-0.5">✗</span>
                    <span><strong>Never Share Without Your Link:</strong> Always include your affiliate link</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-600 mt-0.5">✗</span>
                    <span><strong>Don't Spam:</strong> Avoid posting the same content repeatedly in short time</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-600 mt-0.5">✗</span>
                    <span><strong>Don't Make False Claims:</strong> Only share accurate information about projects</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-600 mt-0.5">✗</span>
                    <span><strong>Don't Edit Materials:</strong> Use materials as-is to maintain brand consistency</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-600 mt-0.5">✗</span>
                    <span><strong>Don't Share Others' Links:</strong> Always use your own Partner Code</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-600 mt-0.5">✗</span>
                    <span><strong>Don't Ignore Leads:</strong> Respond promptly to interested customers</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-600 mt-0.5">✗</span>
                    <span><strong>Don't Forget to Track:</strong> Monitor your performance regularly</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Pro Tips */}
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 border-2 border-purple-200 rounded-lg p-5">
              <div className="flex items-center gap-2 mb-3">
                <Lightbulb className="w-6 h-6 text-purple-600" />
                <h3 className="font-semibold text-purple-900">Pro Tips from Top Performers</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white rounded p-3 border border-purple-200">
                  <p className="text-sm font-medium text-gray-900 mb-1">Best Posting Times</p>
                  <p className="text-xs text-gray-600">Morning (8-10 AM) and Evening (6-9 PM) get maximum engagement</p>
                </div>
                <div className="bg-white rounded p-3 border border-purple-200">
                  <p className="text-sm font-medium text-gray-900 mb-1">Target Audience</p>
                  <p className="text-xs text-gray-600">Focus on professionals, investors, and people interested in agriculture</p>
                </div>
                <div className="bg-white rounded p-3 border border-purple-200">
                  <p className="text-sm font-medium text-gray-900 mb-1">Use Stories</p>
                  <p className="text-xs text-gray-600">Share materials on Instagram/WhatsApp Stories for 24-hour visibility</p>
                </div>
                <div className="bg-white rounded p-3 border border-purple-200">
                  <p className="text-sm font-medium text-gray-900 mb-1">Create Groups</p>
                  <p className="text-xs text-gray-600">Build WhatsApp/Telegram broadcast lists for interested buyers</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Help Card */}
        <div className="bg-gradient-to-r from-[#1F5E3B] to-[#164a2e] rounded-lg p-6 text-white">
          <h2 className="text-white mb-3">Need More Help?</h2>
          <p className="text-green-100 mb-4">
            If you have questions or need assistance, feel free to reach out to our support team.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link to="/channel-partner/dashboard" className="inline-flex items-center gap-2 px-4 py-2 bg-white text-[#1F5E3B] hover:bg-gray-100 rounded-lg transition-colors font-medium">
              <LayoutDashboard className="w-4 h-4" />
              Go to Dashboard
            </Link>
            <Link to="/channel-partner/resources" className="inline-flex items-center gap-2 px-4 py-2 bg-[#D4AF37] hover:bg-[#c19d2f] text-white rounded-lg transition-colors font-medium">
              <Megaphone className="w-4 h-4" />
              View Materials
            </Link>
          </div>
        </div>
      </div>
    </ChannelPartnerLayout>
  );
}