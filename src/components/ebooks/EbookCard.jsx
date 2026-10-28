import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Star, ArrowRight, Check } from 'lucide-react';
import { formatINR } from '../../utils/currency';
import { useCart } from '../../context/CartContext';
import { Button } from '../common/Button';

export const EbookCard = ({ ebook }) => {
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const [added, setAdded] = useState(false);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(ebook);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleBuyNow = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(ebook);
    navigate('/checkout');
  };

  return (
    <div className="flex flex-col justify-between rounded bg-[#111111] border border-[#292929] overflow-hidden group hover:border-[#C5C7CA]/40 transition-all duration-300">
      {/* Cover Image */}
      <Link to={`/ebooks/${ebook.slug}`} className="block relative aspect-[4/3] bg-[#0E0E0E] overflow-hidden">
        <img
          src={ebook.coverImage}
          alt={ebook.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute top-3 left-3 px-2 py-0.5 rounded bg-black/80 backdrop-blur-sm border border-[#292929] text-[10px] font-barlow font-bold uppercase text-[#E50924]">
          {ebook.category}
        </div>
        <div className="absolute top-3 right-3 px-2 py-0.5 rounded bg-black/80 backdrop-blur-sm border border-[#292929] text-[10px] font-barlow font-bold uppercase text-white flex items-center gap-1">
          <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
          <span>{ebook.rating}</span>
        </div>
      </Link>

      {/* Body Details */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <Link to={`/ebooks/${ebook.slug}`}>
            <h4 className="text-lg font-barlow font-bold uppercase text-white tracking-wide hover:text-[#E50924] transition-colors line-clamp-1 mb-2">
              {ebook.title}
            </h4>
          </Link>

          <p className="text-xs text-[#A6A6A6] line-clamp-2 leading-relaxed mb-4">
            {ebook.tagline || ebook.description}
          </p>

          <div className="flex items-center gap-3 text-[11px] text-[#A6A6A6] font-barlow uppercase mb-4">
            <span>{ebook.pages} Pages</span>
            <span>•</span>
            <span className="text-[#C5C7CA]">{ebook.format.split('+')[0]}</span>
          </div>
        </div>

        {/* Pricing and Action Buttons */}
        <div>
          <div className="p-3 rounded bg-[#0B0B0B] border border-[#292929] flex items-baseline justify-between mb-4">
            <div>
              <span className="text-2xl font-barlow font-extrabold text-white">
                {formatINR(ebook.price)}
              </span>
              {ebook.originalPrice && (
                <span className="text-xs text-[#A6A6A6] line-through ml-2">
                  {formatINR(ebook.originalPrice)}
                </span>
              )}
            </div>
            <span className="text-[10px] text-[#E50924] font-barlow font-bold uppercase tracking-wider">
              Digital Instant Download
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={handleAddToCart}
              className={`py-2 px-3 rounded text-xs font-barlow font-bold uppercase tracking-wider border transition-all flex items-center justify-center gap-1.5 ${
                added
                  ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400'
                  : 'bg-[#171717] border-[#292929] text-[#C5C7CA] hover:border-[#C5C7CA] hover:text-white'
              }`}
            >
              {added ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Added!</span>
                </>
              ) : (
                <>
                  <ShoppingCart className="w-3.5 h-3.5" />
                  <span>Add to Cart</span>
                </>
              )}
            </button>

            <Button onClick={handleBuyNow} variant="primary" size="sm" className="w-full text-xs">
              Buy Now
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
