import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';
import { FloatingFAQ } from '../faq/FloatingFAQ';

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
      <main className={`flex-1 ${pathname === '/' || pathname === '/ebooks' ? '' : 'pt-20'}`}>
        <Outlet />
      </main>
      <Footer />
      <FloatingFAQ />
    </div>
  );
};
