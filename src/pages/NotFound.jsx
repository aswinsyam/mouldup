import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/common/Button';
import { ArrowLeft, Home, Compass, Dumbbell } from 'lucide-react';

export const NotFound = () => {
  return (
    <div className="w-full bg-[#050505] min-h-[75vh] flex items-center justify-center py-20 px-4 text-center">
      <div className="max-w-md w-full p-8 rounded bg-[#111111] border border-[#292929] shadow-2xl">
        <div className="text-7xl font-barlow font-extrabold text-[#E50924] mb-2 tracking-tight">
          404
        </div>
        <h1 className="text-2xl sm:text-3xl font-barlow font-bold uppercase text-white mb-2">
          PAGE NOT FOUND
        </h1>
        <p className="text-xs text-[#A6A6A6] font-inter leading-relaxed mb-6">
          The fitness protocol or route you are looking for has been moved or does not exist. Keep your discipline on track and return to our active pages.
        </p>

        <div className="space-y-3">
          <Button to="/" variant="primary" className="w-full" icon={Home} iconPosition="left">
            Return to Homepage
          </Button>
          <Button to="/coaching" variant="secondary" className="w-full" icon={Dumbbell} iconPosition="left">
            Explore Coaching Plans
          </Button>
          <Button to="/ebooks" variant="ghost" className="w-full">
            Browse E-Book Store
          </Button>
        </div>
      </div>
    </div>
  );
};
