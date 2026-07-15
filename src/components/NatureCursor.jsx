import React, { useEffect, useRef } from 'react';

const NatureCursor = () => {
  const cursorDotRef = useRef(null);
  const cursorOutlineRef = useRef(null);
  const trailsRef = useRef([]);

  useEffect(() => {
    const cursorDot = cursorDotRef.current;
    const cursorOutline = cursorOutlineRef.current;
    if (!cursorDot || !cursorOutline) return;

    let mouseX = -100;
    let mouseY = -100;
    let outlineX = -100;
    let outlineY = -100;

    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      
      cursorDot.style.left = `${mouseX}px`;
      cursorDot.style.top = `${mouseY}px`;

      // Spawn a trail leaf particle periodically
      if (Math.random() > 0.6) {
        spawnTrailParticle(mouseX, mouseY);
      }
    };

    const spawnTrailParticle = (x, y) => {
      const leaf = document.createElement('div');
      leaf.className = 'fixed pointer-events-none z-50 transition-all duration-1000 ease-out';
      
      const size = Math.random() * 8 + 4;
      const rotation = Math.random() * 360;
      const colors = ['#4f772d', '#90a955', '#e67e22', '#0ea5e9'];
      const color = colors[Math.floor(Math.random() * colors.length)];
      
      leaf.style.width = `${size}px`;
      leaf.style.height = `${size * 0.6}px`;
      leaf.style.background = color;
      leaf.style.borderRadius = '50% 0';
      leaf.style.left = `${x}px`;
      leaf.style.top = `${y}px`;
      leaf.style.transform = `translate(-50%, -50%) rotate(${rotation}deg)`;
      leaf.style.opacity = '0.75';
      leaf.style.filter = 'blur(0.5px)';
      
      document.body.appendChild(leaf);

      const targetX = x + (Math.random() - 0.5) * 60;
      const targetY = y + Math.random() * 60 + 20; // Drifts down
      const targetRotation = rotation + (Math.random() - 0.5) * 180;

      setTimeout(() => {
        leaf.style.left = `${targetX}px`;
        leaf.style.top = `${targetY}px`;
        leaf.style.transform = `translate(-50%, -50%) rotate(${targetRotation}deg) scale(0.1)`;
        leaf.style.opacity = '0';
      }, 50);

      setTimeout(() => {
        leaf.remove();
      }, 1050);
    };

    const onMouseDown = () => {
      cursorOutline.style.transform = 'translate(-50%, -50%) scale(0.7)';
      cursorOutline.style.backgroundColor = 'rgba(79, 119, 45, 0.15)';
    };

    const onMouseUp = () => {
      cursorOutline.style.transform = 'translate(-50%, -50%) scale(1.2)';
      cursorOutline.style.backgroundColor = 'transparent';
    };

    // Handle hovering elements
    const onMouseOverLink = () => {
      cursorOutline.style.width = '55px';
      cursorOutline.style.height = '55px';
      cursorOutline.style.borderColor = '#e67e22';
      cursorOutline.style.backgroundColor = 'rgba(230, 126, 34, 0.05)';
      cursorDot.style.backgroundColor = '#e67e22';
    };

    const onMouseLeaveLink = () => {
      cursorOutline.style.width = '35px';
      cursorOutline.style.height = '35px';
      cursorOutline.style.borderColor = '#4f772d';
      cursorOutline.style.backgroundColor = 'transparent';
      cursorDot.style.backgroundColor = '#4f772d';
    };

    const setupHoverListeners = () => {
      const interactives = document.querySelectorAll('a, button, [role="button"], input, select, textarea, .group');
      interactives.forEach(el => {
        el.addEventListener('mouseenter', onMouseOverLink);
        el.addEventListener('mouseleave', onMouseLeaveLink);
      });
    };

    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mousedown', onMouseDown);
    document.addEventListener('mouseup', onMouseUp);

    // Initial setup
    setupHoverListeners();

    // Check periodically for dynamically added elements
    const interval = setInterval(setupHoverListeners, 2000);

    // Smooth outline follow
    const updateOutline = () => {
      const ease = 0.15;
      outlineX += (mouseX - outlineX) * ease;
      outlineY += (mouseY - outlineY) * ease;

      cursorOutline.style.left = `${outlineX}px`;
      cursorOutline.style.top = `${outlineY}px`;

      requestAnimationFrame(updateOutline);
    };
    updateOutline();

    return () => {
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mousedown', onMouseDown);
      document.removeEventListener('mouseup', onMouseUp);
      clearInterval(interval);
    };
  }, []);

  return (
    <>
      {/* Small dot */}
      <div
        ref={cursorDotRef}
        className="fixed w-2 h-2 rounded-full pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 hidden md:block"
        style={{
          background: '#4f772d',
          transition: 'width 0.2s, height 0.2s, background-color 0.2s',
          boxShadow: '0 0 8px rgba(79, 119, 45, 0.4)',
        }}
      />
      {/* Large circle */}
      <div
        ref={cursorOutlineRef}
        className="fixed w-9 h-9 border-2 rounded-full pointer-events-none z-[9998] -translate-x-1/2 -translate-y-1/2 hidden md:block"
        style={{
          borderColor: '#4f772d',
          transition: 'width 0.3s, height 0.3s, border-color 0.3s, background-color 0.3s, transform 0.15s',
          boxShadow: '0 0 12px rgba(79, 119, 45, 0.15)',
        }}
      />
    </>
  );
};

export default NatureCursor;
