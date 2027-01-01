import React from 'react';
import { Button } from '../components/common/Button';
import { Home, Dumbbell } from 'lucide-react';

export const NotFound = () => {
  return (
    <div className="flex min-h-[75vh] items-center justify-center px-4 py-20">
      <div className="w-full max-w-md rounded-lg border border-[#292929] bg-[#111111] p-8 text-center shadow-2xl">
        <div className="mb-2 text-7xl font-barlow font-extrabold tracking-tight text-[#E50924]">
          404
        </div>
        <h1 className="mb-2 text-2xl font-barlow font-bold uppercase text-white sm:text-3xl">
          Page not found
        </h1>
        <p className="mb-6 font-inter text-xs leading-relaxed text-[#A6A6A6]">
          The fitness protocol or route you are looking for has been moved or does not
          exist. Keep your discipline on track and return to our active pages.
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

export default NotFound;
