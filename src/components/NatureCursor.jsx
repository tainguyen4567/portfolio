import { useEffect, useRef } from 'react';

const interactiveSelector = 'a, button, input, select, textarea, [role="button"]';

const NatureCursor = () => {
  const cursorDotRef = useRef(null);
  const cursorOutlineRef = useRef(null);

  useEffect(() => {
    const cursorDot = cursorDotRef.current;
    const cursorOutline = cursorOutlineRef.current;
    const canUseCustomCursor = window.matchMedia(
      '(min-width: 768px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
    ).matches;

    if (!cursorDot || !cursorOutline || !canUseCustomCursor) return undefined;

    cursorDot.hidden = false;
    cursorOutline.hidden = false;

    let mouseX = -100;
    let mouseY = -100;
    let outlineX = -100;
    let outlineY = -100;
    let animationFrame;
    let lastTrailTime = 0;
    let trailDirection = 1;
    const trailNodes = new Set();

    const createLeafTrail = (event) => {
      const now = window.performance.now();
      if (now - lastTrailTime < 78 || trailNodes.size >= 10) return;
      lastTrailTime = now;
      trailDirection *= -1;

      const leaf = document.createElement('span');
      leaf.className = 'cursor-leaf-trail';
      leaf.style.left = `${event.clientX}px`;
      leaf.style.top = `${event.clientY}px`;
      document.body.appendChild(leaf);
      trailNodes.add(leaf);

      const drift = trailDirection * (12 + Math.random() * 10);
      const rotation = trailDirection * (55 + Math.random() * 35);
      const animation = leaf.animate(
        [
          {
            opacity: 0.42,
            transform: `translate3d(-50%, -50%, 0) rotate(${rotation * 0.15}deg) scale(0.82)`,
          },
          {
            opacity: 0,
            transform: `translate3d(calc(-50% + ${drift}px), calc(-50% + 24px), 0) rotate(${rotation}deg) scale(0.25)`,
          },
        ],
        {
          duration: 720,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          fill: 'forwards',
        },
      );

      animation.onfinish = () => {
        trailNodes.delete(leaf);
        leaf.remove();
      };
    };

    const onPointerMove = (event) => {
      mouseX = event.clientX;
      mouseY = event.clientY;
      cursorDot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      createLeafTrail(event);
    };

    const setInteractiveState = (isInteractive) => {
      cursorOutline.style.width = isInteractive ? '52px' : '36px';
      cursorOutline.style.height = isInteractive ? '52px' : '36px';
      cursorOutline.style.borderColor = '#2d7047';
      cursorOutline.style.backgroundColor = isInteractive
        ? 'rgba(63, 133, 83, 0.1)'
        : 'transparent';
      cursorDot.style.backgroundColor = '#3e8754';
    };

    const onPointerOver = (event) => {
      if (event.target.closest?.(interactiveSelector)) setInteractiveState(true);
    };

    const onPointerOut = (event) => {
      if (
        event.target.closest?.(interactiveSelector)
        && !event.relatedTarget?.closest?.(interactiveSelector)
      ) {
        setInteractiveState(false);
      }
    };

    const updateOutline = () => {
      outlineX += (mouseX - outlineX) * 0.16;
      outlineY += (mouseY - outlineY) * 0.16;
      cursorOutline.style.transform = `translate3d(${outlineX}px, ${outlineY}px, 0) translate(-50%, -50%)`;
      animationFrame = window.requestAnimationFrame(updateOutline);
    };

    document.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerover', onPointerOver, { passive: true });
    document.addEventListener('pointerout', onPointerOut, { passive: true });
    animationFrame = window.requestAnimationFrame(updateOutline);

    return () => {
      document.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerover', onPointerOver);
      document.removeEventListener('pointerout', onPointerOut);
      window.cancelAnimationFrame(animationFrame);
      trailNodes.forEach((leaf) => leaf.remove());
      trailNodes.clear();
    };
  }, []);

  return (
    <>
      <div
        ref={cursorDotRef}
        hidden
        aria-hidden="true"
        className="fixed top-0 left-0 w-2 h-2 rounded-full pointer-events-none z-[9999]"
        style={{
          background: '#3e8754',
          borderRadius: '100% 0 100% 0',
          boxShadow: '0 0 10px rgba(62, 135, 84, 0.28)',
          willChange: 'transform',
        }}
      />
      <div
        ref={cursorOutlineRef}
        hidden
        aria-hidden="true"
        className="fixed top-0 left-0 w-9 h-9 border-2 rounded-full pointer-events-none z-[9998]"
        style={{
          borderColor: '#2d7047',
          transition: 'width 180ms, height 180ms, border-color 180ms, background-color 180ms',
          boxShadow: '0 0 14px rgba(45, 112, 71, 0.12)',
          willChange: 'transform',
        }}
      />
    </>
  );
};

export default NatureCursor;
