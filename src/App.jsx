import { useState, useCallback, useRef, useEffect } from 'react';
import Navbar from './components/Navbar';
import AmbientBackground from './components/AmbientBackground';
import HeroContent from './components/HeroContent';
import BrandStrip from './components/BrandStrip';

export default function App() {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, mouseX: 0, mouseY: 0 });
  const [isMobile, setIsMobile] = useState(false);
  const containerRef = useRef(null);
  const rafRef = useRef(null);

  // Detect mobile viewport
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleMouseMove = useCallback((e) => {
    if (isMobile) return; // Disable tilt on mobile
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      const centerX = x - 0.5;
      const centerY = y - 0.5;
      const maxTilt = 12;
      setTilt({
        rotateX: -centerY * maxTilt,
        rotateY: centerX * maxTilt,
        mouseX: centerX,
        mouseY: centerY,
      });
    });
  }, [isMobile]);

  const handleMouseLeave = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    setTilt({ rotateX: 0, rotateY: 0, mouseX: 0, mouseY: 0 });
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative w-full min-h-screen overflow-hidden"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* 3D Perspective Container — only active on desktop */}
      {isMobile ? (
        /* Mobile: simple flat layout, no perspective transforms */
        <div className="relative w-full min-h-screen flex flex-col">
          <Navbar />
          <AmbientBackground tilt={{ mouseX: 0, mouseY: 0 }} />
          <HeroContent tilt={{ mouseX: 0, mouseY: 0 }} isMobile={true} />
          <BrandStrip />
        </div>
      ) : (
        /* Desktop: 3D tilt perspective */
        <>
          <div
            className="absolute inset-0 w-full h-full"
            style={{
              perspective: '1200px',
              perspectiveOrigin: '50% 50%',
            }}
          >
            <div
              className="relative w-full h-full"
              style={{
                transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
                transition: 'transform 0.15s ease-out',
                transformStyle: 'preserve-3d',
              }}
            >
              <AmbientBackground tilt={tilt} />
              <HeroContent tilt={tilt} isMobile={false} />
            </div>
          </div>
          <Navbar />
          <BrandStrip />
        </>
      )}
    </section>
  );
}
