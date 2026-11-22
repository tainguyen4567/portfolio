import { useEffect } from 'react';

// A small, dependency-free click sparkle inspired by React Bits' interaction effects.
export default function ClickSpark() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const onPointerDown = (event) => {
      if (!(event.target instanceof Element) || !event.target.closest('a, button')) return;
      const layer = document.createElement('span');
      layer.className = 'click-spark';
      layer.style.left = `${event.clientX}px`;
      layer.style.top = `${event.clientY}px`;
      for (let index = 0; index < 8; index += 1) {
        const ray = document.createElement('i');
        ray.style.setProperty('--angle', `${index * 45}deg`);
        layer.append(ray);
      }
      document.body.append(layer);
      layer.addEventListener('animationend', () => layer.remove(), { once: true });
    };

    document.addEventListener('pointerdown', onPointerDown, { passive: true });
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, []);

  return null;
}
