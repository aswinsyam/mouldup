import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatINR } from '../utils/currency';
import { validateEmail, validatePhone } from '../utils/validation';
import { Button } from '../components/common/Button';
import { ShieldCheck, ArrowLeft, CreditCard, Smartphone, Building, GraduationCap, MessageCircle } from 'lucide-react';
import { studentOfferWhatsAppUrl } from '../data/studentOffer';

export const Checkout = () => {
  const { cartItems, subtotal, tax, total, clearCart } = useCart();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    paymentMethod: 'upi',
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  if (cartItems.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center py-20 px-4 bg-[#050505] text-center">
        <h2 className="text-2xl font-barlow font-bold uppercase text-white mb-2">
          NO ITEMS FOR CHECKOUT
        </h2>
        <p className="text-sm text-[#A6A6A6] mb-6">
          Please add a masterclass or blueprint to your cart before proceeding.
        </p>
        <Button to="/ebooks" variant="primary">
          Return to E-Book Store
        </Button>
      </div>
    );
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Full name is required.';
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required for digital link delivery.';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please provide a valid email format.';
    }
    if (!formData.phone.trim()) {
      newErrors.phone = 'Mobile number is required.';
    } else if (!validatePhone(formData.phone)) {
      newErrors.phone = 'Please enter a valid 10-digit number.';
    }
    if (!formData.city.trim()) newErrors.city = 'City is required.';
    if (!formData.pincode.trim()) {
      newErrors.pincode = 'Pincode is required.';
    } else if (!/^\d{6}$/.test(formData.pincode.trim())) {
      newErrors.pincode = 'Please enter a valid 6-digit pincode.';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);

    // Demonstration checkout simulation
    setTimeout(() => {
      const orderId = `MOULD-${Math.floor(100000 + Math.random() * 900000)}`;
      const orderSummary = {
        orderId,
        // Only the fields needed for the receipt and digital delivery are
        // persisted; full shipping address is intentionally not stored.
        customer: {
          name: formData.name.trim(),
          email: formData.email.trim(),
        },
        items: cartItems,
        total: total,
        date: new Date().toLocaleDateString('en-IN', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        }),
      };

      try {
        // Store temporary demonstration receipt
        sessionStorage.setItem('mould_last_order', JSON.stringify(orderSummary));
      } catch (error) {
        console.error('Failed to store order receipt', error);
      }

      clearCart();
      setLoading(false);
      navigate('/order-success');
    }, 1200);
  };

  return (
    <div className="w-full bg-[#050505] py-16">
      <div className="page-shell">
        <div className="mb-8 pb-4 border-b border-[#292929] flex items-center justify-between">
          <div>
            <h1 className="text-3xl sm:text-4xl font-barlow font-extrabold uppercase text-white">
              DIGITAL CHECKOUT
            </h1>
            <span className="text-xs text-[#A6A6A6]">
              Encrypted 256-Bit SSL Prototype Demonstration
            </span>
          </div>

          <Link
            to="/cart"
            className="inline-flex items-center gap-1.5 text-xs font-barlow font-bold uppercase text-[#C5C7CA] hover:text-white"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Cart</span>
          </Link>
        </div>

        {/* Prototype Payment Warning Box */}
        <div className="p-4 rounded bg-[#171717] border border-[#292929] mb-8 text-xs text-[#C5C7CA] flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-[#E50924] shrink-0 mt-0.5" />
          <div>
            <span className="text-white font-bold font-barlow uppercase block">
              Payment Gateway Integration Notice
            </span>
            <span>
              This is a frontend demonstration checkout. In production, payment processing is routed through Razorpay, Stripe, or Cashfree with server-verified webhook confirmation prior to generating download tokens.
            </span>
          </div>
        </div>

        <form onSubmit={handlePlaceOrder}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Customer Details & Payment Options */}
            <div className="lg:col-span-8 space-y-6">
              {/* Personal Information */}
              <div className="p-6 rounded bg-[#111111] border border-[#292929]">
                <h3 className="text-lg font-barlow font-bold uppercase text-white mb-4 pb-2 border-b border-[#292929]">
                  1. Customer Details (For License & Delivery)
                </h3>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-barlow font-bold uppercase tracking-wider text-[#C5C7CA] mb-1">
                      Full Legal Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Aditya Verma"
                      className={`w-full px-4 py-2.5 rounded bg-[#0B0B0B] border text-white text-sm focus:outline-none focus:border-[#C5C7CA] ${
                        errors.name ? 'border-[#E50924]' : 'border-[#292929]'
                      }`}
                    />
                    {errors.name && <p className="text-xs text-[#E50924] mt-1">{errors.name}</p>}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-barlow font-bold uppercase tracking-wider text-[#C5C7CA] mb-1">
                        Email Address (Digital Delivery Target) *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="name@domain.com"
                        className={`w-full px-4 py-2.5 rounded bg-[#0B0B0B] border text-white text-sm focus:outline-none focus:border-[#C5C7CA] ${
                          errors.email ? 'border-[#E50924]' : 'border-[#292929]'
                        }`}
                      />
                      {errors.email && <p className="text-xs text-[#E50924] mt-1">{errors.email}</p>}
                    </div>

                    <div>
                      <label className="block text-xs font-barlow font-bold uppercase tracking-wider text-[#C5C7CA] mb-1">
                        Mobile Phone Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="10-digit number"
                        className={`w-full px-4 py-2.5 rounded bg-[#0B0B0B] border text-white text-sm focus:outline-none focus:border-[#C5C7CA] ${
                          errors.phone ? 'border-[#E50924]' : 'border-[#292929]'
                        }`}
                      />
                      {errors.phone && <p className="text-xs text-[#E50924] mt-1">{errors.phone}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-barlow font-bold uppercase tracking-wider text-[#C5C7CA] mb-1">
                        City *
                      </label>
                      <input
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                        placeholder="Bangalore"
                        className={`w-full px-4 py-2.5 rounded bg-[#0B0B0B] border text-white text-sm focus:outline-none focus:border-[#C5C7CA] ${
                          errors.city ? 'border-[#E50924]' : 'border-[#292929]'
                        }`}
                      />
                      {errors.city && <p className="text-xs text-[#E50924] mt-1">{errors.city}</p>}
                    </div>

                    <div>
                      <label className="block text-xs font-barlow font-bold uppercase tracking-wider text-[#C5C7CA] mb-1">
                        State
                      </label>
                      <input
                        type="text"
                        name="state"
                        value={formData.state}
                        onChange={handleChange}
                        placeholder="Karnataka"
                        className="w-full px-4 py-2.5 rounded bg-[#0B0B0B] border border-[#292929] text-white text-sm focus:outline-none focus:border-[#C5C7CA]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-barlow font-bold uppercase tracking-wider text-[#C5C7CA] mb-1">
                        Pincode *
                      </label>
                      <input
                        type="text"
                        name="pincode"
                        value={formData.pincode}
                        onChange={handleChange}
                        placeholder="560001"
                        className={`w-full px-4 py-2.5 rounded bg-[#0B0B0B] border text-white text-sm focus:outline-none focus:border-[#C5C7CA] ${
                          errors.pincode ? 'border-[#E50924]' : 'border-[#292929]'
                        }`}
                      />
                      {errors.pincode && <p className="text-xs text-[#E50924] mt-1">{errors.pincode}</p>}
                    </div>
                  </div>
                </div>
              </div>

              {/* Payment Method Selector (Simulation) */}
              <div className="p-6 rounded bg-[#111111] border border-[#292929]">
                <h3 className="text-lg font-barlow font-bold uppercase text-white mb-4 pb-2 border-b border-[#292929]">
                  2. Select Payment Method (Demonstration)
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <label
                    className={`p-4 rounded border cursor-pointer flex flex-col justify-between transition-colors ${
                      formData.paymentMethod === 'upi'
                        ? 'bg-[#E50924]/10 border-[#E50924]'
                        : 'bg-[#0B0B0B] border-[#292929] hover:border-[#C5C7CA]'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <Smartphone className="w-5 h-5 text-[#E50924]" />
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="upi"
                        checked={formData.paymentMethod === 'upi'}
                        onChange={handleChange}
                        className="text-[#E50924] focus:ring-0"
                      />
                    </div>
                    <span className="font-barlow font-bold text-sm uppercase text-white">
                      UPI / GPay / PhonePe
                    </span>
                    <span className="text-[10px] text-[#A6A6A6]">Instant Virtual QR</span>
                  </label>

                  <label
                    className={`p-4 rounded border cursor-pointer flex flex-col justify-between transition-colors ${
                      formData.paymentMethod === 'card'
                        ? 'bg-[#E50924]/10 border-[#E50924]'
                        : 'bg-[#0B0B0B] border-[#292929] hover:border-[#C5C7CA]'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <CreditCard className="w-5 h-5 text-[#E50924]" />
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="card"
                        checked={formData.paymentMethod === 'card'}
                        onChange={handleChange}
                        className="text-[#E50924] focus:ring-0"
                      />
                    </div>
                    <span className="font-barlow font-bold text-sm uppercase text-white">
                      Credit / Debit Card
                    </span>
                    <span className="text-[10px] text-[#A6A6A6]">Visa, Mastercard, RuPay</span>
                  </label>

                  <label
                    className={`p-4 rounded border cursor-pointer flex flex-col justify-between transition-colors ${
                      formData.paymentMethod === 'netbanking'
                        ? 'bg-[#E50924]/10 border-[#E50924]'
                        : 'bg-[#0B0B0B] border-[#292929] hover:border-[#C5C7CA]'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <Building className="w-5 h-5 text-[#E50924]" />
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="netbanking"
                        checked={formData.paymentMethod === 'netbanking'}
                        onChange={handleChange}
                        className="text-[#E50924] focus:ring-0"
                      />
                    </div>
                    <span className="font-barlow font-bold text-sm uppercase text-white">
                      Net Banking
                    </span>
                    <span className="text-[10px] text-[#A6A6A6]">All Major Indian Banks</span>
                  </label>
                </div>
              </div>
            </div>

            {/* Order Review Sticky Column */}
            <div className="lg:col-span-4">
              <div className="p-6 rounded bg-[#111111] border border-[#292929] sticky top-28">
                <h3 className="text-xl font-barlow font-bold uppercase text-white mb-4 pb-3 border-b border-[#292929]">
                  REVIEW ORDER
                </h3>

                <div className="space-y-3 mb-6 max-h-60 overflow-y-auto pr-1">
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex justify-between text-xs py-2 border-b border-[#292929]/50">
                      <div>
                        <span className="text-white font-medium block">{item.title}</span>
                        <span className="text-[10px] text-[#A6A6A6]">Qty: {item.quantity}</span>
                      </div>
                      <span className="text-[#C5C7CA] font-semibold">
                        {formatINR(item.price * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="space-y-2.5 text-xs text-[#C5C7CA] mb-6 pt-2">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="text-white font-semibold">{formatINR(subtotal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Tax (18% GST)</span>
                    <span className="text-white font-semibold">{formatINR(tax)}</span>
                  </div>
                  <div className="pt-3 border-t border-[#292929] flex justify-between items-baseline">
                    <span className="text-sm font-barlow font-bold uppercase text-white">Total Amount</span>
                    <span className="text-2xl font-barlow font-extrabold text-[#E50924]">
                      {formatINR(total)}
                    </span>
                  </div>
                </div>

                <div className="mb-4 rounded-md border border-[#E50924]/30 bg-[#0B0B0B] p-3">
                  <div className="flex items-start gap-2">
                    <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-[#E50924]" />
                    <div>
                      <p className="text-[11px] font-barlow font-bold uppercase tracking-wider text-[#E50924]">
                        Student Offer Available
                      </p>
                      <p className="mt-1 text-[11px] leading-relaxed text-[#A6A6A6]">
                        Optional. Ask the coaching team about eligibility. It does not
                        change this order total or payment method. You can continue
                        without it.
                      </p>
                    </div>
                  </div>
                  <Button
                    href={studentOfferWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="outline-red"
                    size="sm"
                    icon={MessageCircle}
                    className="mt-2 w-full"
                  >
                    Ask on WhatsApp
                  </Button>
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  className="w-full mb-4"
                  disabled={loading}
                >
                  {loading ? 'Processing Transaction...' : `Simulate Payment (${formatINR(total)})`}
                </Button>

                <p className="text-[10px] text-center text-[#A6A6A6] italic">
                  By clicking, you confirm this is a prototype testing simulation.
                </p>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
