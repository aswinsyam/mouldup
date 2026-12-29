import React, { useEffect, useRef, useState } from 'react';

const LOADING_STEPS = [
  'FORGING DISCIPLINE...',
  'CALIBRATING BIOMECHANICS...',
  'SHAPING THE MINDSET...',
  'READY TO ASCEND.'
];

export const Preloader = () => {
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState(LOADING_STEPS[0]);
  const [isFading, setIsFading] = useState(false);
  const [isMounted, setIsMounted] = useState(true);
  const timeoutsRef = useRef([]);

  useEffect(() => {
    const scheduleTimeout = (callback, delay) => {
      const id = setTimeout(() => {
        timeoutsRef.current = timeoutsRef.current.filter((timeoutId) => timeoutId !== id);
        callback();
      }, delay);
      timeoutsRef.current.push(id);
      return id;
    };

    // Progress interval with dynamic acceleration
    const startTime = Date.now();
    const duration = 1600; // 1.6 seconds total loading duration

    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const rawProgress = Math.min(100, Math.round((elapsed / duration) * 100));

      setProgress(rawProgress);

      // Update status phrases based on progress threshold
      if (rawProgress < 30) {
        setStatusText(LOADING_STEPS[0]);
      } else if (rawProgress < 65) {
        setStatusText(LOADING_STEPS[1]);
      } else if (rawProgress < 95) {
        setStatusText(LOADING_STEPS[2]);
      } else {
        setStatusText(LOADING_STEPS[3]);
      }

      if (rawProgress >= 100) {
        clearInterval(interval);
        // Start fade out transition
        scheduleTimeout(() => {
          setIsFading(true);
          // Unmount after transition finishes
          scheduleTimeout(() => {
            setIsMounted(false);
          }, 650);
        }, 150);
      }
    }, 25);

    // Fallback safety timeout to prevent any freeze
    const safetyTimeout = setTimeout(() => {
      clearInterval(interval);
      setProgress(100);
      setIsFading(true);
      scheduleTimeout(() => {
        setIsMounted(false);
      }, 650);
    }, 2400);

    return () => {
      clearInterval(interval);
      clearTimeout(safetyTimeout);
      timeoutsRef.current.forEach(clearTimeout);
      timeoutsRef.current = [];
    };
  }, []);

  if (!isMounted) return null;

  return (
    <div
      className={`fixed inset-0 z-[99999] bg-[#050505] flex flex-col items-center justify-center overflow-hidden transition-all duration-700 ease-out select-none ${
        isFading ? 'opacity-0 scale-105 pointer-events-none' : 'opacity-100 scale-100'
      }`}
      aria-label="Loading MOULD UP"
    >
      {/* Background Radial Glow Atmosphere */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_center,_rgba(237,4,23,0.18)_0%,_rgba(5,5,5,0.98)_70%)] pointer-events-none" />
      
      {/* Pulsing Backlight behind Logo */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[240px] sm:w-[340px] h-[180px] sm:h-[240px] bg-[#ED0417]/15 rounded-full blur-[80px] pointer-events-none animate-pulse-glow" />

      {/* Main Preloader Content */}
      <div className="relative z-10 w-full max-w-md mx-auto px-4 flex flex-col items-center text-center">
        {/* Circular 3D MOULD UP Badge Container with Specular Light Sweep & Pulse Ring */}
        <div className="relative w-44 h-44 sm:w-52 sm:h-52 md:w-60 md:h-60 flex items-center justify-center">
          {/* Subtle Outer Neon Pulse Ring */}
          <div className="absolute inset-1.5 sm:inset-2 rounded-full border border-[#ED0417]/30 animate-ping opacity-20 pointer-events-none" />

          {/* Badge Image */}
          <img
            src="/pre.png"
            alt="MOULD UP — Build Your Body. Shape Your Mind."
            className="w-full h-full object-contain filter drop-shadow-[0_0_35px_rgba(237,4,23,0.55)] transition-transform duration-1000 ease-out hover:scale-105"
          />

          {/* Shimmering Specular Light Sweep Overlay */}
          <div className="absolute inset-2 sm:inset-3 rounded-full pointer-events-none overflow-hidden">
            <div className="w-1/2 h-full bg-gradient-to-r from-transparent via-white/15 to-transparent skew-x-[-25deg] animate-light-sweep" />
          </div>
        </div>

        {/* Loading Progress Bar Container */}
        <div className="w-full max-w-[240px] sm:max-w-[280px] mt-4 sm:mt-5 flex flex-col items-center">
          {/* Laser-guided Progress Bar */}
          <div className="w-full h-[3px] bg-white/[0.08] rounded-full overflow-hidden relative shadow-inner p-[1px]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#8B0000] via-[#ED0417] to-[#FF384D] shadow-[0_0_15px_#ED0417] transition-all duration-75 ease-out relative"
              style={{ width: `${progress}%` }}
            >
              {/* Glowing Laser Head at the leading edge */}
              <span className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-white shadow-[0_0_10px_#FFFFFF,0_0_20px_#ED0417]" />
            </div>
          </div>

          {/* Numerical Counter & Status Cues */}
          <div className="w-full flex items-center justify-between mt-2.5 px-1 text-xs">
            <span className="font-barlow font-bold uppercase tracking-[0.22em] text-[#C5C7CA] text-[10px] sm:text-[11px]">
              {statusText}
            </span>
            <span className="font-barlow font-black text-xs sm:text-sm tracking-wider text-[#ED0417] drop-shadow-[0_0_8px_rgba(237,4,23,0.7)]">
              {progress}%
            </span>
          </div>
        </div>

        {/* Ambient Subtle Tagline Indicator */}
        <div className="mt-5 sm:mt-6 flex items-center gap-2.5 opacity-60">
          <span className="h-[1px] w-6 sm:w-10 bg-gradient-to-r from-transparent to-[#ED0417]" />
          <span className="font-barlow font-semibold uppercase tracking-[0.28em] text-[9px] sm:text-[10px] text-[#A6A6A6]">
            Elite Performance System
          </span>
          <span className="h-[1px] w-6 sm:w-10 bg-gradient-to-l from-transparent to-[#ED0417]" />
        </div>
      </div>
    </div>
  );
};

export default Preloader;