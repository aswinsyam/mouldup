import React, { useState } from 'react';
import { useParams, Link, useNavigate, Navigate } from 'react-router-dom';
import { ebooksData } from '../data/ebooks';
import { useCart } from '../context/CartContext';
import { formatINR } from '../utils/currency';
import { Button } from '../components/common/Button';
import { EbookCard } from '../components/ebooks/EbookCard';
import {
  ArrowLeft,
  ShoppingCart,
  Check,
  Star,
  FileText,
  ShieldCheck,
  Download,
  Users,
  Sparkles,
  ArrowRight
} from 'lucide-react';

export const EbookDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const ebook = ebooksData.find((item) => item.id === id || item.slug === id);

  if (!ebook) {
    return <Navigate to="/ebooks" replace />;
  }

  const relatedEbooks = ebooksData
    .filter((item) => item.id !== ebook.id)
    .slice(0, 3);

  const handleAddToCart = () => {
    addToCart(ebook);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleBuyNow = () => {
    addToCart(ebook);
    navigate('/checkout');
  };

  return (
    <div className="w-full bg-[#050505]">
      {/* Top Breadcrumb Nav */}
      <section className="py-6 bg-[#080808] border-b border-[#292929]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <Link
            to="/ebooks"
            className="inline-flex items-center gap-2 text-xs font-barlow font-bold uppercase tracking-wider text-[#A6A6A6] hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-[#E50924]" />
            <span>Back to E-Book Store</span>
          </Link>
          <span className="text-xs font-barlow font-bold uppercase text-[#E50924] px-2.5 py-1 rounded bg-[#171717] border border-[#292929]">
            {ebook.category}
          </span>
        </div>
      </section>

      {/* Main Product Showcase */}
      <section className="py-16 bg-[#0B0B0B] border-b border-[#292929]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Product Cover Showcase */}
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] rounded overflow-hidden bg-[#111111] border border-[#292929] shadow-2xl">
                <img
                  src={ebook.coverImage}
                  alt={ebook.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4 px-3 py-1 rounded bg-black/85 backdrop-blur-md text-white font-barlow font-bold text-xs uppercase flex items-center gap-1.5 border border-[#292929]">
                  <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                  <span>{ebook.rating} ({ebook.reviewsCount} reviews)</span>
                </div>
              </div>

              {/* Delivery specifications */}
              <div className="mt-4 p-4 rounded bg-[#111111] border border-[#292929] space-y-2 text-xs text-[#A6A6A6]">
                <div className="flex items-center justify-between">
                  <span>Format:</span>
                  <span className="text-white font-semibold">{ebook.format}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Page Count:</span>
                  <span className="text-white font-semibold">{ebook.pages} Pages</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Access:</span>
                  <span className="text-emerald-400 font-semibold">Lifetime Instant Digital Access</span>
                </div>
              </div>
            </div>

            {/* Product Purchase Actions & Narrative */}
            <div className="lg:col-span-7">
              <span className="text-xs font-barlow font-bold uppercase tracking-widest text-[#E50924] block mb-2">
                OFFICIAL DIGITAL PUBLICATION
              </span>

              <h1 className="text-3xl sm:text-5xl font-barlow font-extrabold uppercase tracking-tight text-white mb-4">
                {ebook.title}
              </h1>

              <p className="text-base text-[#C5C7CA] font-inter leading-relaxed mb-6">
                {ebook.tagline}
              </p>

              {/* Pricing Box */}
              <div className="p-6 rounded bg-[#111111] border border-[#292929] mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-baseline gap-3">
                    <span className="text-4xl font-barlow font-extrabold text-white">
                      {formatINR(ebook.price)}
                    </span>
                    {ebook.originalPrice && (
                      <span className="text-lg text-[#A6A6A6] line-through">
                        {formatINR(ebook.originalPrice)}
                      </span>
                    )}
                  </div>
                  <span className="text-xs text-[#A6A6A6] block mt-1">
                    Inclusive of all taxes • Secure Digital Delivery
                  </span>
                </div>

                <div className="flex items-center gap-3 w-full sm:w-auto">
                  <button
                    onClick={handleAddToCart}
                    className={`flex-1 sm:flex-initial py-3 px-5 rounded text-xs font-barlow font-bold uppercase tracking-wider border transition-all flex items-center justify-center gap-2 ${
                      added
                        ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400'
                        : 'bg-[#171717] border-[#292929] text-[#C5C7CA] hover:border-[#C5C7CA] hover:text-white'
                    }`}
                  >
                    {added ? <Check className="w-4 h-4" /> : <ShoppingCart className="w-4 h-4" />}
                    <span>{added ? 'Added to Cart!' : 'Add to Cart'}</span>
                  </button>

                  <Button onClick={handleBuyNow} variant="primary" size="md" className="flex-1 sm:flex-initial">
                    Buy Now
                  </Button>
                </div>
              </div>

              {/* Intended Audience */}
              <div className="p-5 rounded bg-[#111111] border border-[#292929] mb-6">
                <h4 className="text-sm font-barlow font-bold uppercase tracking-wider text-white flex items-center gap-2 mb-2">
                  <Users className="w-4 h-4 text-[#E50924]" />
                  <span>Who This Masterclass Is For:</span>
                </h4>
                <p className="text-xs text-[#C5C7CA] font-inter leading-relaxed">
                  {ebook.intendedAudience}
                </p>
              </div>

              {/* Core Features */}
              {ebook.features && (
                <div className="space-y-2 mb-8">
                  <h4 className="text-xs font-barlow font-bold uppercase tracking-wider text-[#A6A6A6]">
                    Included Deliverables:
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#E5E2E1]">
                    {ebook.features.map((feat, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-[#E50924] shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Table of Contents & Description */}
      <section className="py-16 bg-[#111111] border-b border-[#292929]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <span className="text-xs font-barlow font-bold uppercase tracking-widest text-[#E50924] block mb-1">
              CURRICULUM PREVIEW
            </span>
            <h2 className="text-3xl font-barlow font-bold uppercase text-white">
              TABLE OF CONTENTS
            </h2>
          </div>

          <div className="space-y-3">
            {ebook.tableOfContents.map((chapter, idx) => (
              <div
                key={idx}
                className="p-4 rounded bg-[#171717] border border-[#292929] flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <FileText className="w-4 h-4 text-[#E50924] shrink-0" />
                  <span className="text-sm font-barlow font-semibold text-white uppercase tracking-wide">
                    {chapter}
                  </span>
                </div>
                <span className="text-xs font-barlow text-[#A6A6A6] uppercase">Preview Ready</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Products */}
      {relatedEbooks.length > 0 && (
        <section className="py-16 bg-[#080808]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h3 className="text-2xl font-barlow font-bold uppercase text-white mb-8">
              Related Masterclasses & Blueprints
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedEbooks.map((rel) => (
                <EbookCard key={rel.id} ebook={rel} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
