import { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Checkbox } from './ui/checkbox';
import {
  CreditCard,
  Lock,
  CheckCircle2,
  Heart,
  Award,
  Clock,
  Shield,
  AlertCircle
} from 'lucide-react';

interface CourseItem {
  id: string;
  title: string;
  price: number;
  ceCredits?: number;
  duration: string;
}

interface PaymentCheckoutProps {
  course: CourseItem;
  onComplete?: () => void;
}

export function PaymentCheckout({ course, onComplete }: PaymentCheckoutProps) {
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'paypal' | 'scholarship'>('card');
  const [applyScholarship, setApplyScholarship] = useState(false);
  const [donationAmount, setDonationAmount] = useState(0);
  const [processing, setProcessing] = useState(false);

  // Form state
  const [cardNumber, setCardNumber] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [cvv, setCvv] = useState('');
  const [zipCode, setZipCode] = useState('');

  const subtotal = course.price;
  const scholarshipDiscount = applyScholarship ? course.price * 0.5 : 0; // 50% scholarship
  const total = subtotal - scholarshipDiscount + donationAmount;

  const handlePayment = async () => {
    setProcessing(true);

    // Simulate payment processing
    setTimeout(() => {
      setProcessing(false);
      alert(`Payment Successful!\nAmount: $${total.toFixed(2)}\n(This is a simulation - no actual payment was processed)`);
      onComplete?.();
    }, 2000);
  };

  return (
    <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Main Payment Section */}
      <div className="lg:col-span-2 space-y-6">
        {/* Payment Method Selection */}
        <Card className="p-6">
          <h2 className="text-2xl font-bold mb-6">Payment Method</h2>

          <div className="space-y-3 mb-6">
            <button
              onClick={() => setPaymentMethod('card')}
              className={`w-full p-4 border-2 rounded-lg flex items-center gap-3 transition-all ${
                paymentMethod === 'card'
                  ? 'border-purple-500 bg-purple-50 dark:bg-purple-900/20'
                  : 'border-border hover:border-purple-300'
              }`}
            >
              <div className={`h-5 w-5 rounded-full border-2 flex items-center justify-center ${
                paymentMethod === 'card' ? 'border-purple-500' : 'border-border'
              }`}>
                {paymentMethod === 'card' && (
                  <div className="h-3 w-3 bg-purple-500 rounded-full" />
                )}
              </div>
              <CreditCard className="h-5 w-5" />
              <span className="font-semibold">Credit / Debit Card</span>
              <div className="ml-auto flex gap-2">
                <div className="h-6 w-10 bg-blue-600 rounded flex items-center justify-center text-white text-xs font-bold">
                  VISA
                </div>
                <div className="h-6 w-10 bg-orange-500 rounded flex items-center justify-center text-white text-xs font-bold">
                  MC
                </div>
              </div>
            </button>

            <button
              onClick={() => setPaymentMethod('paypal')}
              className={`w-full p-4 border-2 rounded-lg flex items-center gap-3 transition-all ${
                paymentMethod === 'paypal'
                  ? 'border-purple-500 bg-purple-50 dark:bg-purple-900/20'
                  : 'border-border hover:border-purple-300'
              }`}
            >
              <div className={`h-5 w-5 rounded-full border-2 flex items-center justify-center ${
                paymentMethod === 'paypal' ? 'border-purple-500' : 'border-border'
              }`}>
                {paymentMethod === 'paypal' && (
                  <div className="h-3 w-3 bg-purple-500 rounded-full" />
                )}
              </div>
              <div className="h-6 w-20 bg-blue-600 rounded flex items-center justify-center text-white text-sm font-bold">
                PayPal
              </div>
              <span className="font-semibold">PayPal</span>
            </button>

            <button
              onClick={() => setPaymentMethod('scholarship')}
              className={`w-full p-4 border-2 rounded-lg flex items-center gap-3 transition-all ${
                paymentMethod === 'scholarship'
                  ? 'border-purple-500 bg-purple-50 dark:bg-purple-900/20'
                  : 'border-border hover:border-purple-300'
              }`}
            >
              <div className={`h-5 w-5 rounded-full border-2 flex items-center justify-center ${
                paymentMethod === 'scholarship' ? 'border-purple-500' : 'border-border'
              }`}>
                {paymentMethod === 'scholarship' && (
                  <div className="h-3 w-3 bg-purple-500 rounded-full" />
                )}
              </div>
              <Award className="h-5 w-5 text-yellow-500" />
              <span className="font-semibold">Apply for Scholarship</span>
            </button>
          </div>

          {/* Card Form */}
          {paymentMethod === 'card' && (
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Card Number</label>
                <Input
                  placeholder="1234 5678 9012 3456"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                  maxLength={19}
                />
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="col-span-1">
                  <label className="text-sm font-medium mb-2 block">Expiry</label>
                  <Input
                    placeholder="MM/YY"
                    value={expiryDate}
                    onChange={(e) => setExpiryDate(e.target.value)}
                    maxLength={5}
                  />
                </div>
                <div className="col-span-1">
                  <label className="text-sm font-medium mb-2 block">CVV</label>
                  <Input
                    type="password"
                    placeholder="123"
                    value={cvv}
                    onChange={(e) => setCvv(e.target.value)}
                    maxLength={4}
                  />
                </div>
                <div className="col-span-1">
                  <label className="text-sm font-medium mb-2 block">ZIP Code</label>
                  <Input
                    placeholder="12345"
                    value={zipCode}
                    onChange={(e) => setZipCode(e.target.value)}
                    maxLength={5}
                  />
                </div>
              </div>
            </div>
          )}

          {/* PayPal */}
          {paymentMethod === 'paypal' && (
            <div className="text-center py-8">
              <div className="h-16 w-16 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <CreditCard className="h-8 w-8 text-blue-600 dark:text-blue-400" />
              </div>
              <p className="text-muted-foreground mb-4">
                You'll be redirected to PayPal to complete your purchase securely.
              </p>
              <Button className="bg-blue-600 hover:bg-blue-700">
                Continue with PayPal
              </Button>
            </div>
          )}

          {/* Scholarship Application */}
          {paymentMethod === 'scholarship' && (
            <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
              <div className="flex gap-3">
                <Award className="h-5 w-5 text-yellow-600 dark:text-yellow-400 flex-shrink-0 mt-0.5" />
                <div className="text-sm">
                  <p className="font-semibold text-yellow-900 dark:text-yellow-100 mb-2">
                    Scholarship Program
                  </p>
                  <p className="text-yellow-700 dark:text-yellow-300 mb-3">
                    As a 501(c)(3) non-profit, we offer scholarships to make education accessible.
                    Applications are reviewed within 3-5 business days.
                  </p>
                  <Button variant="outline" className="border-yellow-600 text-yellow-700 dark:text-yellow-300">
                    Start Application
                  </Button>
                </div>
              </div>
            </div>
          )}
        </Card>

        {/* Optional Donation */}
        <Card className="p-6 bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 border-2 border-purple-200 dark:border-purple-800">
          <div className="flex items-start gap-4">
            <div className="h-12 w-12 bg-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
              <Heart className="h-6 w-6 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold mb-2">Support Our Mission (Optional)</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Help us provide free education to those in need. Every donation makes a difference.
              </p>

              <div className="flex gap-2 flex-wrap mb-4">
                {[5, 10, 25, 50].map(amount => (
                  <Button
                    key={amount}
                    variant={donationAmount === amount ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setDonationAmount(amount)}
                    className={donationAmount === amount ? 'bg-purple-600 hover:bg-purple-700' : ''}
                  >
                    ${amount}
                  </Button>
                ))}
                <Input
                  type="number"
                  placeholder="Custom"
                  className="w-24"
                  onChange={(e) => setDonationAmount(Number(e.target.value) || 0)}
                />
              </div>

              {donationAmount > 0 && (
                <div className="flex items-center gap-2 text-sm text-green-600 dark:text-green-400">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Thank you for your ${donationAmount} donation!</span>
                </div>
              )}
            </div>
          </div>
        </Card>

        {/* Security Notice */}
        <div className="flex items-center gap-3 text-sm text-muted-foreground">
          <Shield className="h-5 w-5" />
          <span>Secure 256-bit SSL encryption. Your payment information is safe.</span>
        </div>
      </div>

      {/* Order Summary Sidebar */}
      <div className="lg:col-span-1">
        <div className="sticky top-6 space-y-4">
          <Card className="p-6">
            <h3 className="font-semibold mb-4">Order Summary</h3>

            {/* Course Info */}
            <div className="mb-6">
              <h4 className="font-medium mb-2 line-clamp-2">{course.title}</h4>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="h-4 w-4" />
                <span>{course.duration}</span>
              </div>
              {course.ceCredits && (
                <Badge className="bg-green-500 text-white mt-2">
                  {course.ceCredits} CE Credits
                </Badge>
              )}
            </div>

            {/* Price Breakdown */}
            <div className="space-y-3 py-4 border-t border-b border-border">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-semibold">${subtotal.toFixed(2)}</span>
              </div>

              {/* Scholarship Option */}
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-2">
                  <Checkbox
                    checked={applyScholarship}
                    onCheckedChange={(checked) => setApplyScholarship(checked as boolean)}
                  />
                  <div>
                    <label className="text-sm font-medium cursor-pointer">
                      Need-based discount
                    </label>
                    <p className="text-xs text-muted-foreground">50% off for qualified applicants</p>
                  </div>
                </div>
              </div>

              {applyScholarship && scholarshipDiscount > 0 && (
                <div className="flex items-center justify-between text-green-600 dark:text-green-400">
                  <span>Scholarship Discount</span>
                  <span className="font-semibold">-${scholarshipDiscount.toFixed(2)}</span>
                </div>
              )}

              {donationAmount > 0 && (
                <div className="flex items-center justify-between text-purple-600 dark:text-purple-400">
                  <span className="flex items-center gap-1">
                    <Heart className="h-4 w-4" />
                    Donation
                  </span>
                  <span className="font-semibold">+${donationAmount.toFixed(2)}</span>
                </div>
              )}
            </div>

            {/* Total */}
            <div className="flex items-center justify-between text-lg font-bold pt-4">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>

            {/* Payment Button */}
            <Button
              onClick={handlePayment}
              disabled={processing || (paymentMethod === 'card' && (!cardNumber || !expiryDate || !cvv || !zipCode))}
              className="w-full mt-6 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white h-12 text-base"
            >
              {processing ? (
                <>Processing...</>
              ) : (
                <>
                  <Lock className="h-5 w-5 mr-2" />
                  Complete Purchase
                </>
              )}
            </Button>

            {/* Tax Deductible Notice */}
            {donationAmount > 0 && (
              <p className="text-xs text-center text-muted-foreground mt-3">
                Your donation is tax-deductible
              </p>
            )}
          </Card>

          {/* Course Includes */}
          <Card className="p-4">
            <h4 className="font-semibold mb-3">This course includes:</h4>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-green-500" />
                <span>Lifetime access</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-green-500" />
                <span>HD video content</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-green-500" />
                <span>Downloadable resources</span>
              </div>
              {course.ceCredits && (
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-green-500" />
                  <span>CE Certificate</span>
                </div>
              )}
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-green-500" />
                <span>Community forum access</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-green-500" />
                <span>Mobile friendly</span>
              </div>
            </div>
          </Card>

          {/* Money Back Guarantee */}
          <Card className="p-4 bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800">
            <div className="flex gap-3">
              <AlertCircle className="h-5 w-5 text-green-600 dark:text-green-400 flex-shrink-0" />
              <div className="text-sm">
                <p className="font-semibold text-green-900 dark:text-green-100 mb-1">
                  30-Day Money-Back Guarantee
                </p>
                <p className="text-green-700 dark:text-green-300 text-xs">
                  Not satisfied? Get a full refund within 30 days, no questions asked.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

// Sample usage component
export function PaymentExample() {
  return (
    <PaymentCheckout
      course={{
        id: 'ce-advanced-001',
        title: 'Advanced NMT for Lower Back Pain',
        price: 199.99,
        ceCredits: 4,
        duration: '4 hours'
      }}
      onComplete={() => console.log('Payment completed!')}
    />
  );
}
