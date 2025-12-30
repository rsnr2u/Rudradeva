import { PageHeader } from '../components/common/PageHeader';
import { Card, CardContent } from '../components/ui/card';
import { RotateCcw, DollarSign, AlertCircle, Clock } from 'lucide-react';

export function RefundPolicyPage() {
  return (
    <div>
      <PageHeader
        title="Refund & Cancellation Policy"
        subtitle="Terms governing cancellations and refunds for property bookings"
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
              <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded">
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                  <p className="text-sm leading-relaxed">
                    <strong>Important:</strong> This policy applies to bookings and purchases made through 
                    Rudra Deva Agro Farm Lands. Please read this policy carefully before making any booking or payment. 
                    By proceeding with a booking, you agree to the terms outlined in this policy.
                  </p>
                </div>
              </div>

              {/* Introduction */}
              <section>
                <h2 className="mb-4 text-[#1F5E3B]">1. Overview</h2>
                <p className="leading-relaxed">
                  This Refund and Cancellation Policy outlines the terms and conditions for cancellation of 
                  bookings and refund of payments made towards the purchase of agricultural land properties 
                  offered by Rudra Deva Agro Farm Lands. This policy is designed to be fair to both our customers 
                  and the company while ensuring transparency in all transactions.
                </p>
              </section>

              {/* Booking Process */}
              <section>
                <h2 className="mb-4 text-[#1F5E3B]">2. Booking Process</h2>
                <p className="leading-relaxed mb-3">
                  When you book a property with us, the following process applies:
                </p>
                <ol className="space-y-2 list-decimal list-inside ml-4">
                  <li>Initial booking amount is paid to reserve the property</li>
                  <li>Booking confirmation is issued within 2-3 business days</li>
                  <li>Sale agreement is prepared and executed</li>
                  <li>Balance payment is made as per the agreed schedule</li>
                  <li>Property documents are transferred upon full payment</li>
                </ol>
              </section>

              {/* Cancellation Policy */}
              <section>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-[#1F5E3B] rounded-lg flex items-center justify-center">
                    <RotateCcw className="w-5 h-5 text-[#D4AF37]" />
                  </div>
                  <h2 className="text-[#1F5E3B]">3. Cancellation Policy</h2>
                </div>

                <h3 className="mb-3">3.1 Cancellation by Customer</h3>
                <p className="leading-relaxed mb-3">
                  Customers may cancel their booking subject to the following terms:
                </p>

                <div className="space-y-4 mb-6">
                  <div className="bg-[#f1f3f1] p-4 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Clock className="w-5 h-5 text-[#1F5E3B]" />
                      <h4 className="font-semibold">Within 7 Days of Booking</h4>
                    </div>
                    <ul className="space-y-1 text-sm ml-7">
                      <li>• 90% refund of the booking amount</li>
                      <li>• 10% deducted as administrative charges</li>
                      <li>• Refund processed within 15-21 business days</li>
                    </ul>
                  </div>

                  <div className="bg-[#f1f3f1] p-4 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Clock className="w-5 h-5 text-[#1F5E3B]" />
                      <h4 className="font-semibold">Between 8-30 Days of Booking</h4>
                    </div>
                    <ul className="space-y-1 text-sm ml-7">
                      <li>• 75% refund of the booking amount</li>
                      <li>• 25% deducted as cancellation charges</li>
                      <li>• Refund processed within 20-30 business days</li>
                    </ul>
                  </div>

                  <div className="bg-[#f1f3f1] p-4 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Clock className="w-5 h-5 text-[#1F5E3B]" />
                      <h4 className="font-semibold">Between 31-60 Days of Booking</h4>
                    </div>
                    <ul className="space-y-1 text-sm ml-7">
                      <li>• 50% refund of the booking amount</li>
                      <li>• 50% deducted as cancellation charges</li>
                      <li>• Refund processed within 30-45 business days</li>
                    </ul>
                  </div>

                  <div className="bg-[#f1f3f1] p-4 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Clock className="w-5 h-5 text-[#1F5E3B]" />
                      <h4 className="font-semibold">After 60 Days of Booking</h4>
                    </div>
                    <ul className="space-y-1 text-sm ml-7">
                      <li>• 25% refund of the booking amount</li>
                      <li>• 75% deducted as cancellation charges</li>
                      <li>• Refund processed within 45-60 business days</li>
                    </ul>
                  </div>

                  <div className="bg-red-50 p-4 rounded-lg border border-red-200">
                    <div className="flex items-center gap-2 mb-2">
                      <AlertCircle className="w-5 h-5 text-red-600" />
                      <h4 className="font-semibold text-red-700">After Sale Agreement Execution</h4>
                    </div>
                    <ul className="space-y-1 text-sm ml-7">
                      <li>• No refund will be processed</li>
                      <li>• Booking amount is non-refundable</li>
                      <li>• Subject to terms in the sale agreement</li>
                    </ul>
                  </div>
                </div>

                <h3 className="mb-3">3.2 Cancellation by Company</h3>
                <p className="leading-relaxed mb-3">
                  The Company reserves the right to cancel bookings in the following circumstances:
                </p>
                <ul className="space-y-2 list-disc list-inside ml-4 mb-3">
                  <li>Failure to provide required KYC documents within specified timeframe</li>
                  <li>Failure to make payments as per agreed schedule</li>
                  <li>Providing false or misleading information</li>
                  <li>Legal disputes affecting the property</li>
                  <li>Force majeure events (natural disasters, government orders, etc.)</li>
                </ul>
                <p className="leading-relaxed">
                  In case of cancellation by the Company (except for customer default), 100% of the paid amount 
                  will be refunded within 30 business days.
                </p>
              </section>

              {/* Refund Process */}
              <section>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-[#1F5E3B] rounded-lg flex items-center justify-center">
                    <DollarSign className="w-5 h-5 text-[#D4AF37]" />
                  </div>
                  <h2 className="text-[#1F5E3B]">4. Refund Process</h2>
                </div>

                <h3 className="mb-3">4.1 How to Request a Refund</h3>
                <p className="leading-relaxed mb-3">
                  To request a refund, you must:
                </p>
                <ol className="space-y-2 list-decimal list-inside ml-4 mb-4">
                  <li>Submit a written cancellation request via email to refunds@rudradevaagro.com</li>
                  <li>Include your booking reference number and reason for cancellation</li>
                  <li>Provide your bank account details for refund transfer</li>
                  <li>Submit any supporting documents if applicable</li>
                </ol>

                <h3 className="mb-3">4.2 Refund Timeline</h3>
                <ul className="space-y-2 list-disc list-inside ml-4 mb-4">
                  <li>Refund requests are processed within 5-7 business days of receipt</li>
                  <li>Approved refunds are credited to the original payment method</li>
                  <li>Bank transfer refunds may take additional 7-15 business days depending on your bank</li>
                  <li>You will receive a confirmation email once the refund is processed</li>
                </ul>

                <h3 className="mb-3">4.3 Refund Method</h3>
                <p className="leading-relaxed mb-3">
                  Refunds will be processed through:
                </p>
                <ul className="space-y-2 list-disc list-inside ml-4">
                  <li>Bank transfer (NEFT/RTGS/IMPS) to your registered bank account</li>
                  <li>Original payment method (if paid via online payment gateway)</li>
                  <li>Cheque/Demand Draft (for large amounts, if requested)</li>
                </ul>
              </section>

              {/* Non-Refundable Items */}
              <section>
                <h2 className="mb-4 text-[#1F5E3B]">5. Non-Refundable Items</h2>
                <p className="leading-relaxed mb-3">
                  The following charges are non-refundable under any circumstances:
                </p>
                <ul className="space-y-2 list-disc list-inside ml-4">
                  <li>Registration charges paid to government authorities</li>
                  <li>Stamp duty and other statutory charges</li>
                  <li>Legal documentation fees</li>
                  <li>Site visit or inspection charges (if applicable)</li>
                  <li>Third-party service charges</li>
                </ul>
              </section>

              {/* Payment Default */}
              <section>
                <h2 className="mb-4 text-[#1F5E3B]">6. Payment Default</h2>
                <p className="leading-relaxed mb-3">
                  In case of payment default:
                </p>
                <ul className="space-y-2 list-disc list-inside ml-4 mb-3">
                  <li>Customers will receive a notice to clear dues within 15 days</li>
                  <li>Failure to pay within the notice period will result in booking cancellation</li>
                  <li>Paid amounts will be forfeited as per the cancellation policy</li>
                  <li>The property will be released for other bookings</li>
                </ul>
                <p className="leading-relaxed">
                  Customers may request a one-time extension of payment deadline by writing to the company, 
                  subject to approval and additional late payment charges.
                </p>
              </section>

              {/* Modification of Booking */}
              <section>
                <h2 className="mb-4 text-[#1F5E3B]">7. Modification of Booking</h2>
                <p className="leading-relaxed mb-3">
                  Modifications to existing bookings are allowed under certain conditions:
                </p>
                <ul className="space-y-2 list-disc list-inside ml-4 mb-3">
                  <li>Change of plot/unit within the same project: Administrative fee of ₹5,000</li>
                  <li>Transfer of booking to another person: Subject to company approval and ₹10,000 fee</li>
                  <li>Change of payment schedule: Subject to availability and mutual agreement</li>
                  <li>Modifications must be requested in writing and approved by the company</li>
                </ul>
                <div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded">
                  <p className="text-sm leading-relaxed">
                    <strong>Note:</strong> Modifications are not permitted after the sale agreement has been executed.
                  </p>
                </div>
              </section>

              {/* Force Majeure */}
              <section>
                <h2 className="mb-4 text-[#1F5E3B]">8. Force Majeure</h2>
                <p className="leading-relaxed">
                  In the event of force majeure circumstances (including but not limited to natural disasters, 
                  pandemics, war, civil unrest, government restrictions), the Company shall not be held liable 
                  for delays or inability to fulfill obligations. In such cases, both parties may mutually agree 
                  on revised terms or cancellation with appropriate refund adjustments.
                </p>
              </section>

              {/* Dispute Resolution */}
              <section>
                <h2 className="mb-4 text-[#1F5E3B]">9. Dispute Resolution</h2>
                <p className="leading-relaxed mb-3">
                  In case of any disputes regarding cancellations or refunds:
                </p>
                <ol className="space-y-2 list-decimal list-inside ml-4">
                  <li>Customer should first contact our customer support team</li>
                  <li>Written complaint should be submitted with all relevant documents</li>
                  <li>The company will respond within 10 business days with a resolution</li>
                  <li>If unresolved, the matter may be escalated to mediation or arbitration</li>
                </ol>
              </section>

              {/* Policy Changes */}
              <section>
                <h2 className="mb-4 text-[#1F5E3B]">10. Changes to This Policy</h2>
                <p className="leading-relaxed">
                  The Company reserves the right to modify this Refund and Cancellation Policy at any time. 
                  Changes will be effective immediately upon posting on our website. However, bookings made 
                  prior to any policy change will be governed by the policy in effect at the time of booking.
                </p>
              </section>

              {/* Contact Information */}
              <section>
                <h2 className="mb-4 text-[#1F5E3B]">11. Contact Us</h2>
                <p className="leading-relaxed mb-3">
                  For cancellation requests, refund inquiries, or any questions regarding this policy, please contact:
                </p>
                <div className="bg-[#f1f3f1] p-6 rounded-lg">
                  <p className="leading-relaxed">
                    <strong>Rudra Deva Agro Farm Lands</strong><br />
                    Refunds & Cancellations Department<br />
                    Email: refunds@rudradevaagro.com<br />
                    Phone: +91 XXXXX XXXXX<br />
                    Office Hours: Monday to Saturday, 9:00 AM - 6:00 PM IST<br />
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
