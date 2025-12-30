import { PageHeader } from '../components/common/PageHeader';
import { Card, CardContent } from '../components/ui/card';

export function TermsPage() {
  return (
    <div>
      <PageHeader
        title="Terms & Conditions"
        subtitle="Please read these terms carefully before using our services"
      />

      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <Card className="border border-gray-200">
          <CardContent className="p-8 md:p-12">
            <div className="space-y-8 text-gray-700">
              {/* Last Updated */}
              <p className="text-sm text-gray-500">
                Last Updated: December 26, 2024
              </p>

              {/* Introduction */}
              <section>
                <h2 className="mb-4 text-[#1F5E3B]">1. Introduction</h2>
                <p className="leading-relaxed mb-3">
                  Welcome to Rudra Deva Agro Farm Lands. These Terms and Conditions ("Terms") govern your use 
                  of our website and services. By accessing or using our website, you agree to be bound by these Terms.
                </p>
                <p className="leading-relaxed">
                  If you do not agree to these Terms, please do not use our website or services.
                </p>
              </section>

              {/* Definitions */}
              <section>
                <h2 className="mb-4 text-[#1F5E3B]">2. Definitions</h2>
                <ul className="space-y-2 list-disc list-inside">
                  <li><strong>"Company"</strong> refers to Rudra Deva Agro Farm Lands</li>
                  <li><strong>"User"</strong> refers to any person accessing our website or services</li>
                  <li><strong>"Services"</strong> refers to all services provided by the Company including sale of agricultural land</li>
                  <li><strong>"Property"</strong> refers to agricultural land offered for sale by the Company</li>
                </ul>
              </section>

              {/* Use of Website */}
              <section>
                <h2 className="mb-4 text-[#1F5E3B]">3. Use of Website</h2>
                <p className="leading-relaxed mb-3">
                  You agree to use our website only for lawful purposes and in accordance with these Terms. You agree not to:
                </p>
                <ul className="space-y-2 list-disc list-inside ml-4">
                  <li>Use the website in any way that violates any applicable law or regulation</li>
                  <li>Transmit any harmful code, viruses, or malicious software</li>
                  <li>Attempt to gain unauthorized access to our systems or networks</li>
                  <li>Interfere with or disrupt the website's functionality</li>
                  <li>Use automated systems to access the website without our permission</li>
                </ul>
              </section>

              {/* Property Information */}
              <section>
                <h2 className="mb-4 text-[#1F5E3B]">4. Property Information & Accuracy</h2>
                <p className="leading-relaxed mb-3">
                  While we strive to provide accurate information about our properties, we do not warrant that:
                </p>
                <ul className="space-y-2 list-disc list-inside ml-4">
                  <li>All property descriptions, measurements, or specifications are completely accurate</li>
                  <li>Property images exactly represent the current condition</li>
                  <li>All information on the website is up-to-date at all times</li>
                </ul>
                <p className="leading-relaxed mt-3">
                  Prospective buyers are encouraged to conduct their own due diligence, including physical 
                  inspection and verification of all property details before making any purchase decision.
                </p>
              </section>

              {/* Purchase Process */}
              <section>
                <h2 className="mb-4 text-[#1F5E3B]">5. Purchase Process</h2>
                <p className="leading-relaxed mb-3">
                  The purchase of agricultural land through our platform is subject to:
                </p>
                <ul className="space-y-2 list-disc list-inside ml-4">
                  <li>Availability of the property at the time of enquiry</li>
                  <li>Completion of KYC (Know Your Customer) documentation</li>
                  <li>Execution of a formal sale agreement</li>
                  <li>Payment of the agreed purchase price as per payment schedule</li>
                  <li>Compliance with all applicable laws and regulations</li>
                </ul>
              </section>

              {/* Payments */}
              <section>
                <h2 className="mb-4 text-[#1F5E3B]">6. Payments & Pricing</h2>
                <p className="leading-relaxed mb-3">
                  All prices displayed on our website are subject to change without notice. We reserve the right to:
                </p>
                <ul className="space-y-2 list-disc list-inside ml-4">
                  <li>Modify prices at any time before a booking is confirmed</li>
                  <li>Refuse or cancel any booking if pricing errors are discovered</li>
                  <li>Require additional documentation before processing payments</li>
                </ul>
                <p className="leading-relaxed mt-3">
                  Payment terms, schedules, and methods will be outlined in the formal sale agreement. 
                  All payments must be made through approved channels only.
                </p>
              </section>

              {/* Cancellation & Refund */}
              <section>
                <h2 className="mb-4 text-[#1F5E3B]">7. Cancellation & Refund Policy</h2>
                <p className="leading-relaxed mb-3">
                  Cancellation and refund policies are governed by the terms specified in your booking agreement. 
                  Please refer to our Refund & Cancellation Policy for detailed information.
                </p>
                <p className="leading-relaxed">
                  Any cancellation must be made in writing and is subject to applicable deductions as per the agreement terms.
                </p>
              </section>

              {/* Intellectual Property */}
              <section>
                <h2 className="mb-4 text-[#1F5E3B]">8. Intellectual Property Rights</h2>
                <p className="leading-relaxed mb-3">
                  All content on this website, including text, graphics, logos, images, and software, is the property 
                  of Rudra Deva Agro Farm Lands and is protected by copyright and intellectual property laws.
                </p>
                <p className="leading-relaxed">
                  You may not reproduce, distribute, modify, or create derivative works from any content on our 
                  website without our express written permission.
                </p>
              </section>

              {/* Limitation of Liability */}
              <section>
                <h2 className="mb-4 text-[#1F5E3B]">9. Limitation of Liability</h2>
                <p className="leading-relaxed mb-3">
                  To the maximum extent permitted by law, Rudra Deva Agro Farm Lands shall not be liable for:
                </p>
                <ul className="space-y-2 list-disc list-inside ml-4">
                  <li>Any indirect, incidental, special, or consequential damages</li>
                  <li>Loss of profits, revenue, or business opportunities</li>
                  <li>Errors or omissions in property information</li>
                  <li>Any unauthorized access to or use of our servers</li>
                  <li>Any interruption or cessation of services</li>
                </ul>
              </section>

              {/* User Account */}
              <section>
                <h2 className="mb-4 text-[#1F5E3B]">10. User Account & Security</h2>
                <p className="leading-relaxed mb-3">
                  If you create an account on our website, you are responsible for:
                </p>
                <ul className="space-y-2 list-disc list-inside ml-4">
                  <li>Maintaining the confidentiality of your login credentials</li>
                  <li>All activities that occur under your account</li>
                  <li>Notifying us immediately of any unauthorized access</li>
                  <li>Providing accurate and complete information</li>
                </ul>
              </section>

              {/* Third Party Links */}
              <section>
                <h2 className="mb-4 text-[#1F5E3B]">11. Third-Party Links</h2>
                <p className="leading-relaxed">
                  Our website may contain links to third-party websites. We are not responsible for the content, 
                  privacy policies, or practices of these third-party sites. Access to such links is at your own risk.
                </p>
              </section>

              {/* Governing Law */}
              <section>
                <h2 className="mb-4 text-[#1F5E3B]">12. Governing Law & Jurisdiction</h2>
                <p className="leading-relaxed">
                  These Terms shall be governed by and construed in accordance with the laws of India. 
                  Any disputes arising from these Terms shall be subject to the exclusive jurisdiction of 
                  the courts located in [Your Jurisdiction], India.
                </p>
              </section>

              {/* Changes to Terms */}
              <section>
                <h2 className="mb-4 text-[#1F5E3B]">13. Changes to Terms</h2>
                <p className="leading-relaxed">
                  We reserve the right to modify these Terms at any time. Changes will be effective immediately 
                  upon posting on this page. Your continued use of the website after changes constitutes your 
                  acceptance of the modified Terms.
                </p>
              </section>

              {/* Contact Information */}
              <section>
                <h2 className="mb-4 text-[#1F5E3B]">14. Contact Us</h2>
                <p className="leading-relaxed mb-2">
                  If you have any questions about these Terms, please contact us at:
                </p>
                <div className="bg-[#f1f3f1] p-4 rounded-lg">
                  <p className="leading-relaxed">
                    <strong>Rudra Deva Agro Farm Lands</strong><br />
                    Email: info@rudradevaagro.com<br />
                    Phone: +91 XXXXX XXXXX
                  </p>
                </div>
              </section>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
