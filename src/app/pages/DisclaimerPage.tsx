import { PageHeader } from '../components/common/PageHeader';
import { Card, CardContent } from '../components/ui/card';
import { AlertTriangle, ShieldAlert } from 'lucide-react';

export function DisclaimerPage() {
  return (
    <div>
      <PageHeader
        title="Disclaimer"
        subtitle="Important legal information and limitations"
      />

      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <Card className="border border-gray-200">
          <CardContent className="p-8 md:p-12">
            <div className="space-y-8 text-gray-700">
              {/* Last Updated */}
              <p className="text-sm text-gray-500">
                Last Updated: December 26, 2024
              </p>

              {/* Important Notice */}
              <div className="bg-red-50 border-l-4 border-red-400 p-4 rounded">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-red-800 mb-2">Important Notice</h3>
                    <p className="text-sm leading-relaxed">
                      Please read this disclaimer carefully before using the website or services of 
                      Rudra Deva Agro Farm Lands. By accessing this website or using our services, 
                      you acknowledge and agree to the terms of this disclaimer.
                    </p>
                  </div>
                </div>
              </div>

              {/* General Disclaimer */}
              <section>
                <h2 className="mb-4 text-[#1F5E3B]">1. General Disclaimer</h2>
                <p className="leading-relaxed mb-3">
                  The information provided on this website and through our services is for general 
                  information purposes only. While we strive to keep the information up-to-date and 
                  accurate, we make no representations or warranties of any kind, express or implied, 
                  about the completeness, accuracy, reliability, suitability, or availability with 
                  respect to the website or the information, products, services, or related graphics 
                  contained on the website for any purpose.
                </p>
                <p className="leading-relaxed">
                  Any reliance you place on such information is strictly at your own risk.
                </p>
              </section>

              {/* Website Content */}
              <section>
                <h2 className="mb-4 text-[#1F5E3B]">2. Website Content & Accuracy</h2>
                <p className="leading-relaxed mb-3">
                  While we make every effort to ensure that the information on this website is accurate 
                  and up-to-date, we do not guarantee:
                </p>
                <ul className="space-y-2 list-disc list-inside ml-4 mb-3">
                  <li>The accuracy, completeness, or timeliness of any content</li>
                  <li>That property descriptions, images, or specifications are error-free</li>
                  <li>That all listed properties are currently available</li>
                  <li>That measurements, dimensions, or area calculations are exact</li>
                  <li>That amenities or features mentioned will be provided as described</li>
                </ul>
                <p className="leading-relaxed">
                  Property details are subject to change without notice. We recommend conducting your own 
                  due diligence and physical inspection before making any purchase decision.
                </p>
              </section>

              {/* Investment Disclaimer */}
              <section>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-[#1F5E3B] rounded-lg flex items-center justify-center">
                    <ShieldAlert className="w-5 h-5 text-[#D4AF37]" />
                  </div>
                  <h2 className="text-[#1F5E3B]">3. Investment & Financial Disclaimer</h2>
                </div>
                <p className="leading-relaxed mb-3">
                  Agricultural land investments carry inherent risks, and you should carefully consider 
                  the following:
                </p>
                <ul className="space-y-2 list-disc list-inside ml-4 mb-3">
                  <li>Rudra Deva Agro Farm Lands does not provide investment advice or financial planning services</li>
                  <li>Past performance or projected returns are not indicative of future results</li>
                  <li>Land values may fluctuate based on market conditions and other factors</li>
                  <li>Agricultural income is subject to various external factors including weather, soil conditions, and market demand</li>
                  <li>We do not guarantee any specific returns or appreciation on property investments</li>
                  <li>You should consult with qualified financial advisors before making investment decisions</li>
                </ul>
                <div className="bg-yellow-50 border border-yellow-200 p-4 rounded">
                  <p className="text-sm leading-relaxed">
                    <strong>Important:</strong> All investments in real estate, including agricultural land, 
                    involve risk. You may lose part or all of your investment. You should not invest money 
                    that you cannot afford to lose.
                  </p>
                </div>
              </section>

              {/* Legal & Regulatory */}
              <section>
                <h2 className="mb-4 text-[#1F5E3B]">4. Legal & Regulatory Compliance</h2>
                <p className="leading-relaxed mb-3">
                  While we make reasonable efforts to ensure all properties comply with applicable laws:
                </p>
                <ul className="space-y-2 list-disc list-inside ml-4 mb-3">
                  <li>We do not guarantee that all properties have clear titles or are free from encumbrances</li>
                  <li>We do not warrant that all necessary approvals and permits have been obtained</li>
                  <li>Customers are responsible for conducting their own legal due diligence</li>
                  <li>We recommend engaging independent legal counsel for property transactions</li>
                  <li>Land use regulations and agricultural laws may change after purchase</li>
                </ul>
                <p className="leading-relaxed">
                  It is the buyer's responsibility to verify all legal aspects, obtain necessary approvals, 
                  and ensure compliance with applicable laws and regulations.
                </p>
              </section>

              {/* Third-Party Information */}
              <section>
                <h2 className="mb-4 text-[#1F5E3B]">5. Third-Party Information & Links</h2>
                <p className="leading-relaxed mb-3">
                  Our website may contain links to third-party websites or information from external sources:
                </p>
                <ul className="space-y-2 list-disc list-inside ml-4 mb-3">
                  <li>We do not endorse or assume responsibility for third-party content</li>
                  <li>Links to external websites are provided for convenience only</li>
                  <li>We are not responsible for the accuracy of information from third-party sources</li>
                  <li>We do not control and are not liable for third-party websites or their content</li>
                </ul>
                <p className="leading-relaxed">
                  You should review the terms and policies of any third-party websites you visit.
                </p>
              </section>

              {/* Limitation of Liability */}
              <section>
                <h2 className="mb-4 text-[#1F5E3B]">6. Limitation of Liability</h2>
                <p className="leading-relaxed mb-3">
                  To the maximum extent permitted by law, Rudra Deva Agro Farm Lands shall not be liable for:
                </p>
                <ul className="space-y-2 list-disc list-inside ml-4 mb-3">
                  <li>Any direct, indirect, incidental, special, or consequential damages</li>
                  <li>Loss of profits, revenue, data, or business opportunities</li>
                  <li>Damages arising from use or inability to use our website or services</li>
                  <li>Errors, omissions, or inaccuracies in property information</li>
                  <li>Delays in delivery or project completion</li>
                  <li>Changes in property values or market conditions</li>
                  <li>Actions or omissions of third-party service providers</li>
                  <li>Force majeure events or circumstances beyond our control</li>
                </ul>
                <p className="leading-relaxed">
                  This limitation applies even if we have been advised of the possibility of such damages.
                </p>
              </section>

              {/* No Professional Advice */}
              <section>
                <h2 className="mb-4 text-[#1F5E3B]">7. No Professional Advice</h2>
                <p className="leading-relaxed mb-3">
                  The information provided on this website does not constitute:
                </p>
                <ul className="space-y-2 list-disc list-inside ml-4 mb-3">
                  <li>Legal advice or legal services</li>
                  <li>Financial or investment advice</li>
                  <li>Tax planning or accounting advice</li>
                  <li>Agricultural or farming advice</li>
                  <li>Real estate appraisal or valuation services</li>
                </ul>
                <p className="leading-relaxed">
                  You should seek professional advice from qualified experts in respective fields before 
                  making any decisions based on information from our website.
                </p>
              </section>

              {/* Property Conditions */}
              <section>
                <h2 className="mb-4 text-[#1F5E3B]">8. Property Condition & Warranties</h2>
                <p className="leading-relaxed mb-3">
                  Regarding property conditions and warranties:
                </p>
                <ul className="space-y-2 list-disc list-inside ml-4 mb-3">
                  <li>Properties are sold on an "as-is, where-is" basis unless specified otherwise</li>
                  <li>We do not guarantee soil quality, water availability, or agricultural productivity</li>
                  <li>Environmental conditions and natural features may change over time</li>
                  <li>We are not responsible for hidden defects or latent conditions</li>
                  <li>Buyers should conduct independent inspections and surveys</li>
                </ul>
                <p className="leading-relaxed">
                  Any representations made by sales agents should be verified independently and confirmed 
                  in writing in the sale agreement.
                </p>
              </section>

              {/* Project Timelines */}
              <section>
                <h2 className="mb-4 text-[#1F5E3B]">9. Project Timelines & Completion</h2>
                <p className="leading-relaxed">
                  Projected timelines for project development, amenity construction, or document handover 
                  are estimates only. Actual timelines may vary due to various factors including regulatory 
                  approvals, weather conditions, force majeure events, or other unforeseen circumstances. 
                  We shall not be liable for delays beyond our reasonable control.
                </p>
              </section>

              {/* Photographs & Illustrations */}
              <section>
                <h2 className="mb-4 text-[#1F5E3B]">10. Photographs & Illustrations</h2>
                <p className="leading-relaxed">
                  Images, photographs, videos, and illustrations on this website are for representational 
                  purposes only. Actual properties, amenities, or surroundings may differ from the images 
                  shown. Computer-generated images and artistic impressions are indicative and may not 
                  reflect the final appearance.
                </p>
              </section>

              {/* Channel Partners */}
              <section>
                <h2 className="mb-4 text-[#1F5E3B]">11. Channel Partners & Agents</h2>
                <p className="leading-relaxed mb-3">
                  Regarding our channel partners and agents:
                </p>
                <ul className="space-y-2 list-disc list-inside ml-4">
                  <li>We are not responsible for verbal representations made by unauthorized persons</li>
                  <li>Channel partners act independently and we are not liable for their actions</li>
                  <li>You should verify the credentials of anyone claiming to represent us</li>
                  <li>All commitments must be in writing to be enforceable</li>
                </ul>
              </section>

              {/* Website Availability */}
              <section>
                <h2 className="mb-4 text-[#1F5E3B]">12. Website Availability & Technical Issues</h2>
                <p className="leading-relaxed">
                  We do not guarantee that our website will be available at all times or that it will be 
                  free from errors, viruses, or other harmful components. We reserve the right to modify, 
                  suspend, or discontinue any part of the website at any time without notice. We shall not 
                  be liable for any loss or damage arising from website downtime or technical issues.
                </p>
              </section>

              {/* Governing Law */}
              <section>
                <h2 className="mb-4 text-[#1F5E3B]">13. Governing Law</h2>
                <p className="leading-relaxed">
                  This disclaimer is governed by the laws of India. Any disputes arising from or relating 
                  to this disclaimer shall be subject to the exclusive jurisdiction of the courts in 
                  [Your Jurisdiction], India.
                </p>
              </section>

              {/* Changes to Disclaimer */}
              <section>
                <h2 className="mb-4 text-[#1F5E3B]">14. Changes to This Disclaimer</h2>
                <p className="leading-relaxed">
                  We reserve the right to modify this disclaimer at any time without prior notice. Changes 
                  will be effective immediately upon posting on this page. Your continued use of the website 
                  after changes constitutes acceptance of the modified disclaimer.
                </p>
              </section>

              {/* Contact Information */}
              <section>
                <h2 className="mb-4 text-[#1F5E3B]">15. Contact Information</h2>
                <p className="leading-relaxed mb-3">
                  If you have any questions or concerns about this disclaimer, please contact us:
                </p>
                <div className="bg-[#f1f3f1] p-6 rounded-lg">
                  <p className="leading-relaxed">
                    <strong>Rudra Deva Agro Farm Lands</strong><br />
                    Legal Department<br />
                    Email: legal@rudradevaagro.com<br />
                    Phone: +91 XXXXX XXXXX<br />
                    Address: [Your Complete Address]
                  </p>
                </div>
              </section>

              {/* Acknowledgment */}
              <section className="border-t-2 border-gray-200 pt-6">
                <h2 className="mb-4 text-[#1F5E3B]">Acknowledgment</h2>
                <p className="leading-relaxed">
                  By using this website or our services, you acknowledge that you have read, understood, 
                  and agree to be bound by this disclaimer. If you do not agree with any part of this 
                  disclaimer, you should not use our website or services.
                </p>
              </section>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
