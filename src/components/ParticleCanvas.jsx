import React, { useRef, useEffect, useCallback } from 'react';

const ParticleCanvas = ({ mode = 'stars', density = 60, className = '' }) => {
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const animFrameRef = useRef(null);
  const mouseRef = useRef({ x: -1000, y: -1000, vx: 0, vy: 0, lastX: 0, lastY: 0 });

  const createParticle = useCallback((canvas) => {
    const base = {
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: 0,
      vy: 0,
      life: Math.random() * 100,
      maxLife: 100 + Math.random() * 200,
    };

    switch (mode) {
      case 'stars':
        return {
          ...base,
          size: Math.random() * 2.5 + 0.5,
          opacity: Math.random() * 0.8 + 0.2,
          twinkleSpeed: Math.random() * 0.03 + 0.01,
          color: Math.random() > 0.7 ? '#e67e22' : Math.random() > 0.4 ? '#4f772d' : '#90a955',
        };
      case 'fireflies':
        return {
          ...base,
          size: Math.random() * 5 + 3,
          opacity: 0,
          vx: (Math.random() - 0.5) * 0.8,
          vy: (Math.random() - 0.5) * 0.6,
          glowSize: Math.random() * 20 + 10,
          phase: Math.random() * Math.PI * 2,
          speed: Math.random() * 0.03 + 0.01,
          color: Math.random() > 0.4 ? '#4f772d' : '#e67e22',
        };
      case 'leaves':
        return {
          ...base,
          y: -20 - Math.random() * 100,
          x: Math.random() * canvas.width,
          size: Math.random() * 10 + 5,
          vy: Math.random() * 1.5 + 0.5,
          vx: Math.random() * 1.2 - 0.6,
          rotation: Math.random() * 360,
          rotSpeed: (Math.random() - 0.5) * 3,
          sway: Math.random() * 3 + 1,
          swaySpeed: Math.random() * 0.03 + 0.01,
          color: ['#4f772d', '#90a955', '#31572c', '#80b918', '#e67e22'][Math.floor(Math.random() * 5)],
        };
      case 'bubbles':
        return {
          ...base,
          y: canvas.height + 20 + Math.random() * 100,
          size: Math.random() * 8 + 3,
          vy: -(Math.random() * 1.2 + 0.5),
          vx: (Math.random() - 0.5) * 0.5,
          opacity: Math.random() * 0.4 + 0.15,
          wobble: Math.random() * Math.PI * 2,
          wobbleSpeed: Math.random() * 0.04 + 0.015,
          color: ['#0ea5e9', '#0284c7', '#38bdf8'][Math.floor(Math.random() * 3)],
        };
      case 'butterflies':
        return {
          ...base,
          size: Math.random() * 5 + 4,
          vy: -(Math.random() * 0.8 + 0.4),
          vx: (Math.random() - 0.5) * 1.2,
          wingPhase: Math.random() * Math.PI * 2,
          wingSpeed: Math.random() * 0.15 + 0.1,
          opacity: Math.random() * 0.4 + 0.5,
          color: ['#e67e22', '#fbbf24', '#0ea5e9', '#f472b6'][Math.floor(Math.random() * 4)],
        };
      default:
        return base;
    }
  }, [mode]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const resize = () => {
      const rect = canvas.parentElement.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
    };
    resize();
    window.addEventListener('resize', resize);

    // Initialize particles
    particlesRef.current = Array.from({ length: density }, () => createParticle(canvas));

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      const currentX = e.clientX - rect.left;
      const currentY = e.clientY - rect.top;
      
      mouseRef.current.vx = currentX - mouseRef.current.lastX;
      mouseRef.current.vy = currentY - mouseRef.current.lastY;
      mouseRef.current.lastX = currentX;
      mouseRef.current.lastY = currentY;
      mouseRef.current.x = currentX;
      mouseRef.current.y = currentY;
    };
    canvas.parentElement.addEventListener('mousemove', handleMouseMove);

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particlesRef.current.forEach((p, i) => {
        p.life++;

        // Basic physics / mouse interaction
        const dx = mouseRef.current.x - p.x;
        const dy = mouseRef.current.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 120) {
          const force = (120 - dist) / 120;
          // Push particles away from mouse
          p.vx -= (dx / dist) * force * 0.4;
          p.vy -= (dy / dist) * force * 0.4;
        }

        switch (mode) {
          case 'stars': {
            p.opacity = 0.3 + Math.sin(p.life * p.twinkleSpeed) * 0.5;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fillStyle = p.color;
            ctx.globalAlpha = Math.max(0, p.opacity);
            ctx.fill();
            // Glow
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size * 3.5, 0, Math.PI * 2);
            const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 3.5);
            grad.addColorStop(0, p.color);
            grad.addColorStop(1, 'transparent');
            ctx.fillStyle = grad;
            ctx.globalAlpha = Math.max(0, p.opacity * 0.4);
            ctx.fill();
            break;
          }
          case 'fireflies': {
            p.phase += p.speed;
            p.opacity = Math.max(0, (Math.sin(p.phase) + 1) * 0.45);
            p.x += p.vx + Math.sin(p.life * 0.02) * 0.4;
            p.y += p.vy + Math.cos(p.life * 0.015) * 0.3;
            
            p.vx *= 0.96;
            p.vy *= 0.96;

            // Glow
            const glow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.glowSize);
            glow.addColorStop(0, p.color);
            glow.addColorStop(0.3, p.color + '50');
            glow.addColorStop(1, 'transparent');
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.glowSize, 0, Math.PI * 2);
            ctx.fillStyle = glow;
            ctx.globalAlpha = Math.max(0, p.opacity);
            ctx.fill();
            // Core
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fillStyle = '#fff';
            ctx.globalAlpha = Math.max(0, p.opacity * 1.6);
            ctx.fill();

            // Wrap bounds
            if (p.x < -30) p.x = canvas.width + 30;
            if (p.x > canvas.width + 30) p.x = -30;
            if (p.y < -30) p.y = canvas.height + 30;
            if (p.y > canvas.height + 30) p.y = -30;
            break;
          }
          case 'leaves': {
            p.x += p.vx + Math.sin(p.life * p.swaySpeed) * p.sway;
            p.y += p.vy;
            p.rotation += p.rotSpeed;
            p.vx *= 0.98;

            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate((p.rotation * Math.PI) / 180);
            ctx.globalAlpha = 0.7;
            ctx.fillStyle = p.color;

            // Draw premium leaf shape
            ctx.beginPath();
            ctx.moveTo(0, -p.size);
            ctx.quadraticCurveTo(p.size * 0.6, -p.size * 0.3, p.size * 0.2, p.size);
            ctx.quadraticCurveTo(-p.size * 0.6, -p.size * 0.3, 0, -p.size);
            ctx.fill();

            // Leaf vein
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(0, -p.size);
            ctx.lineTo(0, p.size * 0.8);
            ctx.stroke();

            ctx.restore();
            if (p.y > canvas.height + 30 || p.x < -30 || p.x > canvas.width + 30) {
              particlesRef.current[i] = createParticle(canvas);
            }
            break;
          }
          case 'bubbles': {
            p.wobble += p.wobbleSpeed;
            p.x += p.vx + Math.sin(p.wobble) * 0.4;
            p.y += p.vy;
            p.vx *= 0.97;

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.strokeStyle = p.color;
            ctx.lineWidth = 1.0;
            ctx.globalAlpha = Math.max(0, p.opacity);
            ctx.stroke();

            // Refraction highlight
            ctx.beginPath();
            ctx.arc(p.x - p.size * 0.3, p.y - p.size * 0.3, p.size * 0.22, 0, Math.PI * 2);
            ctx.fillStyle = '#fff';
            ctx.globalAlpha = Math.max(0, p.opacity * 0.85);
            ctx.fill();

            if (p.y < -30 || p.x < -30 || p.x > canvas.width + 30) {
              particlesRef.current[i] = createParticle(canvas);
            }
            break;
          }
          case 'butterflies': {
            p.wingPhase += p.wingSpeed;
            p.x += p.vx + Math.sin(p.life * 0.02) * 0.8;
            p.y += p.vy + Math.cos(p.life * 0.01) * 0.2;
            p.vx *= 0.95;
            p.vy *= 0.98;

            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.globalAlpha = p.opacity;

            // Wing flutter factor (0 to 1)
            const flutter = Math.abs(Math.sin(p.wingPhase));

            // Draw butterfly wings
            ctx.fillStyle = p.color;
            
            // Left wing
            ctx.beginPath();
            ctx.ellipse(-p.size * 0.6 * flutter, -p.size * 0.3, p.size * 0.8 * flutter, p.size * 0.7, Math.PI / 10, 0, Math.PI * 2);
            ctx.ellipse(-p.size * 0.5 * flutter, p.size * 0.4, p.size * 0.5 * flutter, p.size * 0.5, -Math.PI / 8, 0, Math.PI * 2);
            ctx.fill();

            // Right wing
            ctx.beginPath();
            ctx.ellipse(p.size * 0.6 * flutter, -p.size * 0.3, p.size * 0.8 * flutter, p.size * 0.7, -Math.PI / 10, 0, Math.PI * 2);
            ctx.ellipse(p.size * 0.5 * flutter, p.size * 0.4, p.size * 0.5 * flutter, p.size * 0.5, Math.PI / 8, 0, Math.PI * 2);
            ctx.fill();

            // Body
            ctx.fillStyle = '#132a13';
            ctx.beginPath();
            ctx.ellipse(0, 0, p.size * 0.15, p.size * 0.8, 0, 0, Math.PI * 2);
            ctx.fill();

            ctx.restore();

            if (p.y < -30 || p.x < -30 || p.x > canvas.width + 30) {
              particlesRef.current[i] = createParticle(canvas);
            }
            break;
          }
        }
        ctx.globalAlpha = 1;
      });

      animFrameRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animFrameRef.current);
      window.removeEventListener('resize', resize);
      canvas.parentElement?.removeEventListener('mousemove', handleMouseMove);
    };
  }, [mode, density, createParticle]);

  return (
    <canvas
      ref={canvasRef}
      className={`particle-canvas ${className}`}
      style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 1 }}
    />
  );
};

export default ParticleCanvas;
