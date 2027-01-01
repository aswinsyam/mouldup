import React, { Suspense, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';
import { FloatingFAQ } from '../faq/FloatingFAQ';

const PageLoading = () => (
  <div className="w-full min-h-[60vh] flex flex-col items-center justify-center text-center p-6">
    <div
      className="w-10 h-10 border-4 border-[#292929] border-t-[#E50924] rounded-full animate-spin mb-3"
      role="status"
      aria-label="Loading section"
    />
    <p className="text-[11px] font-barlow font-bold uppercase tracking-widest text-[#C5C7CA]">
      Loading protocol...
    </p>
  </div>
);

export const Layout = () => {
  const { pathname } = useLocation();

  // Scroll to top on route change immediately
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [pathname]);

  return (
    <div className="min-h-screen bg-[#050505] text-[#FFFFFF] flex flex-col font-inter selection:bg-[#ED0417] selection:text-white">
      <Header />
      <main className={`flex-1 ${pathname === '/' || pathname === '/ebooks' ? '' : 'pt-16 sm:pt-20'}`}>
        <Suspense fallback={<PageLoading />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <FloatingFAQ />
    </div>
  );
};
