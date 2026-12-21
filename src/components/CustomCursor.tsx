import React, { useEffect, useRef, useState } from 'react';

export const CustomCursor: React.FC = () => {
  const cursorDotRef = useRef<HTMLDivElement>(null);
  const cursorRingRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [cursorText, setCursorText] = useState<string | null>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isPointer, setIsPointer] = useState(false);
  const [enabled, setEnabled] = useState(true);

  useEffect(() => {
    // Check touch device or reduced motion
    if (window.matchMedia('(pointer: coarse)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setEnabled(false);
      return;
    }

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let dotX = mouseX;
    let dotY = mouseY;

    const particles: { x: number; y: number; size: number; alpha: number; vx: number; vy: number }[] = [];

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      // Check hovered elements for data-cursor attributes
      const target = e.target as HTMLElement | null;
      const interactiveEl = target?.closest('button, a, [data-cursor], [data-magnetic]') as HTMLElement | null;
      
      if (interactiveEl) {
        setIsPointer(true);
        const label = interactiveEl.getAttribute('data-cursor-label');
        setCursorText(label || null);
        setIsHovered(true);
      } else {
        setIsPointer(false);
        setCursorText(null);
        setIsHovered(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Canvas particle trail setup
    const canvas = canvasRef.current;
    if (canvas) {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    const ctx = canvas?.getContext('2d');

    const handleResize = () => {
      if (canvas) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      }
    };
    window.addEventListener('resize', handleResize);

    let animationFrameId: number;

    const render = () => {
      // Smooth lerp for ring and dot
      dotX += (mouseX - dotX) * 0.35;
      dotY += (mouseY - dotY) * 0.35;
      ringX += (mouseX - ringX) * 0.15;
      ringY += (mouseY - ringY) * 0.15;

      if (cursorDotRef.current) {
        cursorDotRef.current.style.transform = `translate3d(${dotX}px, ${dotY}px, 0)`;
      }
      if (cursorRingRef.current) {
        cursorRingRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }

      // Render particle trail on canvas
      if (ctx && canvas) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Occasionally spawn subtle microscopic particle
        if (Math.random() < 0.4) {
          particles.push({
            x: mouseX + (Math.random() - 0.5) * 10,
            y: mouseY + (Math.random() - 0.5) * 10,
            size: Math.random() * 2 + 1,
            alpha: 0.8,
            vx: (Math.random() - 0.5) * 0.6,
            vy: (Math.random() - 0.5) * 0.6
          });
        }

        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i];
          p.x += p.vx;
          p.y += p.vy;
          p.alpha -= 0.03;

          if (p.alpha <= 0) {
            particles.splice(i, 1);
            continue;
          }

          ctx.fillStyle = `rgba(71, 229, 209, ${p.alpha})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-50" />
      
      {/* Central Luminous Turquoise Point */}
      <div
        ref={cursorDotRef}
        className="fixed top-0 left-0 w-3 h-3 bg-[#47E5D1] rounded-full pointer-events-none z-50 -ml-1.5 -mt-1.5 shadow-[0_0_12px_#47E5D1] transition-opacity duration-200"
        style={{ willChange: 'transform' }}
      />

      {/* Outer Ring & Context Label */}
      <div
        ref={cursorRingRef}
        className={`fixed top-0 left-0 rounded-full pointer-events-none z-50 -ml-6 -mt-6 flex items-center justify-center transition-all duration-200 ${
          isHovered
            ? 'w-16 h-16 bg-[#47E5D1]/10 border-2 border-[#47E5D1] shadow-[0_0_20px_rgba(71,229,209,0.3)]'
            : 'w-12 h-12 border border-[#47E5D1]/40 shadow-[0_0_10px_rgba(71,229,209,0.15)]'
        }`}
        style={{ willChange: 'transform' }}
      >
        {cursorText && (
          <span className="absolute -top-7 px-2 py-0.5 rounded bg-[#07131D] border border-[#47E5D1]/40 text-[9px] font-mono text-[#47E5D1] whitespace-nowrap shadow-md">
            {cursorText}
          </span>
        )}
      </div>
    </>
  );
};
