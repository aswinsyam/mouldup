import React, { useState } from 'react';
import { CheckCircle2, ShieldAlert, BookOpen, Home } from 'lucide-react';
import { formatINR } from '../utils/currency';
import { createOrderReference, readLastOrder } from '../utils/orderStorage';
import { Button } from '../components/common/Button';

export const OrderSuccess = () => {
  // Read once on mount and derive a stable reference. The reference never
  // changes on re-renders and is never generated during render output.
  const [receipt] = useState(() => {
    const order = readLastOrder();
    const reference =
      order && typeof order.orderId === 'string' && order.orderId.trim()
        ? order.orderId
        : createOrderReference();

    return { order, reference };
  });

  const { order, reference } = receipt;

  return (
    <div className="w-full bg-[#050505] min-h-[80vh] py-16 flex items-center justify-center">
      <div className="max-w-2xl w-full mx-4 p-8 rounded bg-[#111111] border border-[#292929] shadow-2xl text-center">
        {/* Animated Badge */}
        <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto mb-4 animate-bounce">
          <CheckCircle2 className="w-8 h-8" />
        </div>

        <span className="text-xs font-barlow font-bold uppercase tracking-widest text-[#E50924] block mb-1">
          CHECKOUT PROTOTYPE SIMULATION COMPLETE
        </span>

        <h1 className="text-3xl sm:text-4xl font-barlow font-extrabold uppercase text-white mb-2">
          ORDER CONFIRMATION
        </h1>

        <p className="text-xs text-[#A6A6A6] font-inter max-w-md mx-auto mb-6">
          Your order receipt and simulated digital access tokens have been generated.
        </p>

        {order ? (
          <div className="p-5 rounded bg-[#0B0B0B] border border-[#292929] text-left mb-6 space-y-3 text-xs">
            <div className="flex justify-between border-b border-[#292929] pb-2">
              <span className="text-[#A6A6A6]">Order Reference:</span>
              <span className="text-white font-mono font-bold">{reference}</span>
            </div>
            <div className="flex justify-between border-b border-[#292929] pb-2">
              <span className="text-[#A6A6A6]">Customer:</span>
              <span className="text-white font-semibold">
                {order.customer?.name} ({order.customer?.email})
              </span>
            </div>
            <div className="flex justify-between border-b border-[#292929] pb-2">
              <span className="text-[#A6A6A6]">Order Date:</span>
              <span className="text-white">{order.date}</span>
            </div>
            <div className="flex justify-between border-b border-[#292929] pb-2">
              <span className="text-[#A6A6A6]">Total Paid (Simulated):</span>
              <span className="text-[#E50924] font-barlow font-bold text-base">
                {formatINR(order.total)}
              </span>
            </div>

            <div className="pt-2">
              <span className="text-[11px] font-barlow font-bold uppercase text-[#C5C7CA] block mb-2">
                Purchased Digital Deliverables:
              </span>
              <ul className="space-y-1.5">
                {order.items.map((item) => (
                  <li key={item.id} className="flex justify-between text-xs text-[#E5E2E1]">
                    <span>• {item.title} (x{item.quantity})</span>
                    <span className="text-emerald-400 font-semibold">[Demo Download Ready]</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ) : (
          <div className="p-4 rounded bg-[#0B0B0B] border border-[#292929] mb-6 text-xs text-[#C5C7CA]">
            <span>Order Reference: {reference} • Status: Simulated Paid</span>
          </div>
        )}

        {/* Payment & Security Notice */}
        <div className="p-4 rounded bg-[#171717] border border-[#292929] text-left text-xs text-[#A6A6A6] flex items-start gap-3 mb-8">
          <ShieldAlert className="w-5 h-5 text-[#E50924] shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            <strong className="text-white">Security & Production Notice:</strong> This is a client-side frontend prototype demonstration. Actual digital download licensing and payments must be authorized through a secure server-side payment gateway webhook (e.g. Razorpay/Stripe) before exposing production download links.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Button to="/ebooks" variant="primary" icon={BookOpen} iconPosition="left">
            Explore More Masterclasses
          </Button>
          <Button to="/" variant="secondary" icon={Home} iconPosition="left">
            Return to Homepage
          </Button>
        </div>
      </div>
    </div>
  );
};