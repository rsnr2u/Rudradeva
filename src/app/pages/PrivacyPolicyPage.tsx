import { PageHeader } from '../components/common/PageHeader';
import { Card, CardContent } from '../components/ui/card';
import { Shield, Eye, Lock, Database, UserCheck, FileText } from 'lucide-react';

export function PrivacyPolicyPage() {
  return (
    <div>
      <PageHeader
        title="Privacy Policy"
        subtitle="How we collect, use, and protect your information"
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
                  At Rudra Deva Agro Farm Lands, we are committed to protecting your privacy and ensuring 
                  the security of your personal information. This Privacy Policy explains how we collect, use, 
                  disclose, and safeguard your information when you visit our website or use our services.
                </p>
                <p className="leading-relaxed">
                  Please read this Privacy Policy carefully. By using our website or services, you consent 
                  to the practices described in this policy.
                </p>
              </section>

              {/* Information We Collect */}
              <section>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-[#1F5E3B] rounded-lg flex items-center justify-center">
                    <Database className="w-5 h-5 text-[#D4AF37]" />
                  </div>
                  <h2 className="text-[#1F5E3B]">2. Information We Collect</h2>
                </div>
                
                <h3 className="mb-3">2.1 Personal Information</h3>
                <p className="leading-relaxed mb-3">
                  We may collect personal information that you voluntarily provide to us, including:
                </p>
                <ul className="space-y-2 list-disc list-inside ml-4 mb-4">
                  <li>Name and contact details (email, phone number, address)</li>
                  <li>Date of birth and age verification</li>
                  <li>Identity proof documents (PAN, Aadhaar, etc.)</li>
                  <li>Financial information for transactions</li>
                  <li>Employment and income details</li>
                  <li>Property preferences and investment requirements</li>
                </ul>

                <h3 className="mb-3">2.2 Automatically Collected Information</h3>
                <p className="leading-relaxed mb-3">
                  When you visit our website, we may automatically collect:
                </p>
                <ul className="space-y-2 list-disc list-inside ml-4">
                  <li>IP address and browser information</li>
                  <li>Device type and operating system</li>
                  <li>Pages visited and time spent on our website</li>
                  <li>Referring website addresses</li>
                  <li>Cookies and similar tracking technologies</li>
                </ul>
              </section>

              {/* How We Use Information */}
              <section>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-[#1F5E3B] rounded-lg flex items-center justify-center">
                    <FileText className="w-5 h-5 text-[#D4AF37]" />
                  </div>
                  <h2 className="text-[#1F5E3B]">3. How We Use Your Information</h2>
                </div>
                <p className="leading-relaxed mb-3">
                  We use the collected information for the following purposes:
                </p>
                <ul className="space-y-2 list-disc list-inside ml-4">
                  <li>To process your enquiries and provide requested services</li>
                  <li>To facilitate property transactions and bookings</li>
                  <li>To verify your identity and conduct KYC procedures</li>
                  <li>To communicate with you about our services, offers, and updates</li>
                  <li>To process payments and maintain transaction records</li>
                  <li>To improve our website and customize user experience</li>
                  <li>To comply with legal obligations and prevent fraud</li>
                  <li>To send marketing communications (with your consent)</li>
                  <li>To analyze website usage and improve our services</li>
                </ul>
              </section>

              {/* Information Sharing */}
              <section>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-[#1F5E3B] rounded-lg flex items-center justify-center">
                    <UserCheck className="w-5 h-5 text-[#D4AF37]" />
                  </div>
                  <h2 className="text-[#1F5E3B]">4. Information Sharing & Disclosure</h2>
                </div>
                <p className="leading-relaxed mb-3">
                  We may share your information with:
                </p>
                <ul className="space-y-2 list-disc list-inside ml-4 mb-4">
                  <li><strong>Service Providers:</strong> Third-party vendors who assist us in operating our business</li>
                  <li><strong>Channel Partners:</strong> Authorized agents involved in property transactions</li>
                  <li><strong>Financial Institutions:</strong> Banks and payment processors for transaction processing</li>
                  <li><strong>Legal Authorities:</strong> When required by law or to protect our rights</li>
                  <li><strong>Business Transfers:</strong> In connection with mergers, acquisitions, or asset sales</li>
                </ul>
                <p className="leading-relaxed">
                  We do not sell, rent, or trade your personal information to third parties for marketing purposes 
                  without your explicit consent.
                </p>
              </section>

              {/* Data Security */}
              <section>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-[#1F5E3B] rounded-lg flex items-center justify-center">
                    <Lock className="w-5 h-5 text-[#D4AF37]" />
                  </div>
                  <h2 className="text-[#1F5E3B]">5. Data Security</h2>
                </div>
                <p className="leading-relaxed mb-3">
                  We implement appropriate technical and organizational measures to protect your personal information:
                </p>
                <ul className="space-y-2 list-disc list-inside ml-4 mb-4">
                  <li>Encryption of sensitive data during transmission</li>
                  <li>Secure servers and access controls</li>
                  <li>Regular security audits and updates</li>
                  <li>Employee training on data protection</li>
                  <li>Limited access to personal information on a need-to-know basis</li>
                </ul>
                <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded">
                  <p className="text-sm leading-relaxed">
                    <strong>Note:</strong> While we strive to protect your personal information, no method of 
                    transmission over the Internet or electronic storage is 100% secure. We cannot guarantee 
                    absolute security of your data.
                  </p>
                </div>
              </section>

              {/* Cookies */}
              <section>
                <h2 className="mb-4 text-[#1F5E3B]">6. Cookies & Tracking Technologies</h2>
                <p className="leading-relaxed mb-3">
                  We use cookies and similar technologies to:
                </p>
                <ul className="space-y-2 list-disc list-inside ml-4 mb-4">
                  <li>Remember your preferences and settings</li>
                  <li>Understand how you use our website</li>
                  <li>Improve website functionality and user experience</li>
                  <li>Deliver relevant advertisements</li>
                </ul>
                <p className="leading-relaxed">
                  You can control cookies through your browser settings. However, disabling cookies may 
                  affect your ability to use certain features of our website.
                </p>
              </section>

              {/* Your Rights */}
              <section>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-[#1F5E3B] rounded-lg flex items-center justify-center">
                    <Shield className="w-5 h-5 text-[#D4AF37]" />
                  </div>
                  <h2 className="text-[#1F5E3B]">7. Your Rights & Choices</h2>
                </div>
                <p className="leading-relaxed mb-3">
                  You have the following rights regarding your personal information:
                </p>
                <ul className="space-y-2 list-disc list-inside ml-4">
                  <li><strong>Access:</strong> Request a copy of the personal information we hold about you</li>
                  <li><strong>Correction:</strong> Request correction of inaccurate or incomplete information</li>
                  <li><strong>Deletion:</strong> Request deletion of your personal information (subject to legal obligations)</li>
                  <li><strong>Opt-out:</strong> Unsubscribe from marketing communications at any time</li>
                  <li><strong>Data Portability:</strong> Request transfer of your data to another service provider</li>
                  <li><strong>Withdrawal of Consent:</strong> Withdraw consent for data processing where applicable</li>
                </ul>
              </section>

              {/* Data Retention */}
              <section>
                <h2 className="mb-4 text-[#1F5E3B]">8. Data Retention</h2>
                <p className="leading-relaxed">
                  We retain your personal information for as long as necessary to fulfill the purposes outlined 
                  in this Privacy Policy, comply with legal obligations, resolve disputes, and enforce our agreements. 
                  When information is no longer needed, we will securely delete or anonymize it.
                </p>
              </section>

              {/* Children's Privacy */}
              <section>
                <h2 className="mb-4 text-[#1F5E3B]">9. Children's Privacy</h2>
                <p className="leading-relaxed">
                  Our services are not intended for individuals under the age of 18. We do not knowingly collect 
                  personal information from children. If we become aware that we have collected information from 
                  a child without parental consent, we will take steps to delete such information.
                </p>
              </section>

              {/* Third Party Websites */}
              <section>
                <h2 className="mb-4 text-[#1F5E3B]">10. Third-Party Websites</h2>
                <p className="leading-relaxed">
                  Our website may contain links to third-party websites. We are not responsible for the privacy 
                  practices of these websites. We encourage you to review their privacy policies before providing 
                  any personal information.
                </p>
              </section>

              {/* International Transfers */}
              <section>
                <h2 className="mb-4 text-[#1F5E3B]">11. International Data Transfers</h2>
                <p className="leading-relaxed">
                  Your information may be transferred to and processed in countries other than your country of 
                  residence. We ensure appropriate safeguards are in place to protect your information in 
                  accordance with this Privacy Policy.
                </p>
              </section>

              {/* Changes to Policy */}
              <section>
                <h2 className="mb-4 text-[#1F5E3B]">12. Changes to This Privacy Policy</h2>
                <p className="leading-relaxed">
                  We may update this Privacy Policy from time to time. The updated version will be indicated by 
                  the "Last Updated" date at the top of this page. We encourage you to review this Privacy Policy 
                  periodically to stay informed about how we protect your information.
                </p>
              </section>

              {/* Contact Information */}
              <section>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-[#1F5E3B] rounded-lg flex items-center justify-center">
                    <Eye className="w-5 h-5 text-[#D4AF37]" />
                  </div>
                  <h2 className="text-[#1F5E3B]">13. Contact Us</h2>
                </div>
                <p className="leading-relaxed mb-3">
                  If you have questions, concerns, or requests regarding this Privacy Policy or our data practices, 
                  please contact us at:
                </p>
                <div className="bg-[#f1f3f1] p-6 rounded-lg">
                  <p className="leading-relaxed">
                    <strong>Rudra Deva Agro Farm Lands</strong><br />
                    Data Protection Officer<br />
                    Email: privacy@rudradevaagro.com<br />
                    Phone: +91 XXXXX XXXXX<br />
                    Address: [Your Complete Address]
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
