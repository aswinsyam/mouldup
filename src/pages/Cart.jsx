import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatINR } from '../utils/currency';
import { Button } from '../components/common/Button';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, ShieldCheck, ArrowLeft } from 'lucide-react';

export const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity, clearCart, subtotal, tax, total } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center py-20 px-4 bg-[#050505] text-center">
        <div className="w-16 h-16 rounded-full bg-[#111111] border border-[#292929] flex items-center justify-center text-[#A6A6A6] mb-4">
          <ShoppingBag className="w-8 h-8" />
        </div>
        <h1 className="text-3xl font-barlow font-bold uppercase text-white mb-2">
          YOUR CART IS EMPTY
        </h1>
        <p className="text-sm text-[#A6A6A6] font-inter max-w-md mb-8">
          You have no masterclasses or blueprints in your cart. Explore our store to elevate your training and nutritional knowledge.
        </p>
        <Button to="/ebooks" variant="primary" icon={ArrowRight}>
          Explore E-Book Store
        </Button>
      </div>
    );
  }

  return (
    <div className="w-full bg-[#050505] py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-[#292929]">
          <div>
            <h1 className="text-3xl sm:text-4xl font-barlow font-extrabold uppercase text-white">
              SHOPPING CART
            </h1>
            <span className="text-xs text-[#A6A6A6] font-inter">
              {cartItems.length} {cartItems.length === 1 ? 'Masterclass' : 'Masterclasses'} selected
            </span>
          </div>

          <button
            onClick={clearCart}
            className="text-xs font-barlow font-bold uppercase text-[#A6A6A6] hover:text-[#E50924] transition-colors"
          >
            Clear Cart
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Cart Items List */}
          <div className="lg:col-span-8 space-y-4">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="p-4 sm:p-5 rounded bg-[#111111] border border-[#292929] flex flex-col sm:flex-row items-center justify-between gap-4"
              >
                <div className="flex items-center gap-4 w-full sm:w-auto">
                  <div className="w-20 h-20 rounded bg-[#0E0E0E] overflow-hidden shrink-0">
                    <img
                      src={item.coverImage}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <span className="text-[10px] font-barlow font-bold uppercase text-[#E50924]">
                      {item.category}
                    </span>
                    <h3 className="text-base font-barlow font-bold uppercase text-white line-clamp-1">
                      {item.title}
                    </h3>
                    <span className="text-xs text-[#A6A6A6]">{item.format?.split('+')[0]}</span>
                    <div className="text-sm font-barlow font-bold text-white mt-1 sm:hidden">
                      {formatINR(item.price)}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between w-full sm:w-auto gap-6 pt-3 sm:pt-0 border-t sm:border-0 border-[#292929]">
                  {/* Quantity controls */}
                  <div className="flex items-center gap-2 rounded bg-[#0B0B0B] border border-[#292929] p-1">
                    <button
                      onClick={() => updateQuantity(item.id, -1)}
                      className="p-1 rounded text-[#A6A6A6] hover:text-white hover:bg-[#171717]"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-6 text-center text-xs font-bold text-white">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.id, 1)}
                      className="p-1 rounded text-[#A6A6A6] hover:text-white hover:bg-[#171717]"
                      aria-label="Increase quantity"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Price */}
                  <div className="hidden sm:block text-right min-w-[90px]">
                    <span className="text-lg font-barlow font-bold text-white">
                      {formatINR(item.price * item.quantity)}
                    </span>
                    {item.quantity > 1 && (
                      <span className="block text-[10px] text-[#A6A6A6]">
                        {formatINR(item.price)} each
                      </span>
                    )}
                  </div>

                  {/* Remove */}
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="p-2 rounded text-[#A6A6A6] hover:text-[#E50924] hover:bg-[#171717] transition-colors"
                    title="Remove from cart"
                    aria-label="Remove item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}

            <div className="pt-4">
              <Link
                to="/ebooks"
                className="inline-flex items-center gap-2 text-xs font-barlow font-bold uppercase text-[#C5C7CA] hover:text-white"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Continue Shopping for Blueprints</span>
              </Link>
            </div>
          </div>

          {/* Order Summary Card */}
          <div className="lg:col-span-4">
            <div className="p-6 rounded bg-[#111111] border border-[#292929] sticky top-28">
              <h2 className="text-xl font-barlow font-bold uppercase text-white mb-4 pb-3 border-b border-[#292929]">
                ORDER SUMMARY
              </h2>

              <div className="space-y-3 text-xs text-[#C5C7CA] mb-6">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="text-white font-semibold">{formatINR(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Estimated Tax (18% GST)</span>
                  <span className="text-white font-semibold">{formatINR(tax)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery Format</span>
                  <span className="text-emerald-400 font-semibold">Instant Download (Free)</span>
                </div>
                <div className="pt-3 border-t border-[#292929] flex justify-between items-baseline">
                  <span className="text-sm font-barlow font-bold uppercase text-white">Total</span>
                  <span className="text-2xl font-barlow font-extrabold text-[#E50924]">
                    {formatINR(total)}
                  </span>
                </div>
              </div>

              <Button to="/checkout" variant="primary" className="w-full mb-4" icon={ArrowRight}>
                Proceed to Checkout
              </Button>

              <div className="p-3 rounded bg-[#0B0B0B] border border-[#292929] text-[11px] text-[#A6A6A6] flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#E50924] shrink-0" />
                <span>Secure encrypted digital delivery protocol.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
