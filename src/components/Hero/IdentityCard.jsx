import { useEffect, useRef } from 'react';

const STEP = 1 / 120;
const SEGMENTS = 15;
const LENGTH = 9.5;
const CARD_MASS_LENGTH = 190;
const ITERATIONS = 20;
const INTRO_SPIN_DURATION = 700;
const MAX_BODY_REACH = SEGMENTS * LENGTH + CARD_MASS_LENGTH - 8;

export default function IdentityCard({ language = 'en', identityData }) {
  const lanyardText = identityData?.lanyardText || 'Tài · Full-stack';
  const photoUrl = identityData?.photoUrl || '/profile-new.jpg';
  const cardName = identityData?.name || 'Nguyễn Tấn Tài';
  const cardRole = identityData?.role || 'FULL-STACK DEVELOPER';
  const boxRef = useRef(null);
  const assemblyRef = useRef(null);
  const ropeRef = useRef(null);
  const cardRef = useRef(null);

  useEffect(() => {
    const box = boxRef.current;
    const assembly = assemblyRef.current;
    const rope = ropeRef.current;
    const card = cardRef.current;
    if (!box || !assembly || !rope || !card) return undefined;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ropePaths = [...rope.querySelectorAll('[data-rope]')];
    const gradient = rope.querySelector('#verlet-lanyard');
    const sheen = rope.querySelector('#lanyard-sheen');
    const points = Array.from({ length: SEGMENTS + 1 }, (_, i) => ({
      x: 200, y: 32 + i * LENGTH, px: 200, py: 32 + i * LENGTH,
      rx: 200, ry: 32 + i * LENGTH,
      w: i === 0 ? 0 : 1,
    }));
    const cardMass = {
      x: 200, y: 32 + SEGMENTS * LENGTH + CARD_MASS_LENGTH,
      px: 200, py: 32 + SEGMENTS * LENGTH + CARD_MASS_LENGTH,
      rx: 200, ry: 32 + SEGMENTS * LENGTH + CARD_MASS_LENGTH, w: 1 / 3,
    };
    let anchorX = 200;
    let frame = 0;
    let lastTime = 0;
    let accumulator = 0;
    let quietFrames = 0;
    let dragged = false;
    let pointerId = null;
    let grabLocalOffset = { x: 0, y: 0 };
    let lastPointer = null;
    let pointerStart = null;
    let cardTop = 235;
    let renderedCardAngle = 0;
    let boxRect = box.getBoundingClientRect();
    let introAnimation = null;

    const resize = () => {
      boxRect = box.getBoundingClientRect();
      cardTop = Number.parseFloat(window.getComputedStyle(card).top) || 235;
      const nextX = box.clientWidth / 2;
      const dx = nextX - anchorX;
      points.forEach((p) => { p.x += dx; p.px += dx; p.rx += dx; });
      cardMass.x += dx; cardMass.px += dx; cardMass.rx += dx;
      anchorX = nextX;
      assembly.style.transformOrigin = `${anchorX}px 32px`;
      rope.setAttribute('viewBox', `0 0 ${boxRect.width} ${boxRect.height}`);
      draw();
    };
    const constrain = () => {
      points[0].x = anchorX; points[0].y = 32;
      for (let i = 0; i < ITERATIONS; i++) {
        points[0].x = anchorX; points[0].y = 32;
        for (let j = 0; j < SEGMENTS; j++) {
          const a = points[j], b = points[j + 1];
          const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1;
          const correction = (d - LENGTH) / d;
          const wa = a.w, wb = b.w, total = wa + wb;
          if (wa) { a.x += dx * correction * wa / total; a.y += dy * correction * wa / total; }
          if (wb) { b.x -= dx * correction * wb / total; b.y -= dy * correction * wb / total; }
        }
        const end = points[SEGMENTS];
        const dx = cardMass.x - end.x, dy = cardMass.y - end.y;
        const distance = Math.hypot(dx, dy) || 1;
        const correction = (distance - CARD_MASS_LENGTH) / distance;
        const wa = end.w, wb = cardMass.w, total = wa + wb;
        if (wa) { end.x += dx * correction * wa / total; end.y += dy * correction * wa / total; }
        if (wb) { cardMass.x -= dx * correction * wb / total; cardMass.y -= dy * correction * wb / total; }

      }
    };
    function draw() {
      const alpha = Math.min(accumulator / STEP, 1);
      const rendered = points.map((p) => ({
        x: p.rx + (p.x - p.rx) * alpha,
        y: p.ry + (p.y - p.ry) * alpha,
      }));
      const renderedMass = {
        x: cardMass.rx + (cardMass.x - cardMass.rx) * alpha,
        y: cardMass.ry + (cardMass.y - cardMass.ry) * alpha,
      };
      const end = rendered[SEGMENTS];
      const commands = [`M ${rendered[0].x} ${rendered[0].y}`];
      for (let i = 1; i < rendered.length - 1; i++) {
        const midX = (rendered[i].x + rendered[i + 1].x) / 2;
        const midY = (rendered[i].y + rendered[i + 1].y) / 2;
        commands.push(`Q ${rendered[i].x} ${rendered[i].y} ${midX} ${midY}`);
      }
      commands.push(`T ${end.x} ${end.y}`);
      const path = commands.join(' ');
      ropePaths.forEach((node) => node.setAttribute('d', path));
      const renderAngle = Math.atan2(-(renderedMass.x - end.x), renderedMass.y - end.y);
      renderedCardAngle = renderAngle;
      const angleDegrees = (renderAngle * 180) / Math.PI;
      if (gradient) gradient.setAttribute('gradientTransform', `rotate(${angleDegrees} .5 .5)`);
      const massSpeed = Math.hypot(cardMass.x - cardMass.px, cardMass.y - cardMass.py);
      if (sheen) sheen.setAttribute('stop-opacity', String(.45 + Math.min(massSpeed * .025, .4)));
      card.style.transform = `translate(calc(-50% + ${end.x - anchorX}px), ${end.y - cardTop}px) rotate(${renderAngle}rad)`;
    }
    function tick(time) {
      const elapsed = Math.min((time - lastTime) / 1000 || 0, .05);
      accumulator += elapsed; lastTime = time;
      let steps = 0;
      while (accumulator >= STEP && steps < 10) {
        let movement = 0;
        for (let i = 1; i <= SEGMENTS; i++) {
          const p = points[i];
          p.rx = p.x; p.ry = p.y;
          const vx = (p.x - p.px) * .995, vy = (p.y - p.py) * .995;
          p.px = p.x; p.py = p.y;
          if (p.w) { p.x += vx; p.y += vy + .13; }
          movement += Math.abs(vx) + Math.abs(vy);
        }
        cardMass.rx = cardMass.x; cardMass.ry = cardMass.y;
        const massVx = (cardMass.x - cardMass.px) * .995;
        const massVy = (cardMass.y - cardMass.py) * .995;
        cardMass.px = cardMass.x; cardMass.py = cardMass.y;
        cardMass.x += massVx; cardMass.y += massVy + .13;
        movement += Math.abs(massVx) + Math.abs(massVy);
        if (dragged && lastPointer) {
          const target = dragTargetFromPointer(lastPointer.x, lastPointer.y);
          cardMass.x += (target.x - cardMass.x) * .4;
          cardMass.y += (target.y - cardMass.y) * .4;
        }
        constrain();
        accumulator -= STEP; steps++;
        quietFrames = movement < .035 && !dragged ? quietFrames + 1 : 0;
      }
      draw();
      if (quietFrames < 40 || dragged) frame = requestAnimationFrame(tick); else frame = 0;
    }
    function wake() { quietFrames = 0; if (!frame && !reduced) { lastTime = performance.now(); frame = requestAnimationFrame(tick); } }
    function currentCardAngle() {
      const end = points[SEGMENTS];
      return Math.atan2(-(cardMass.x - end.x), cardMass.y - end.y);
    }
    function dragTargetFromPointer(clientX, clientY) {
      const angle = currentCardAngle();
      const cos = Math.cos(angle), sin = Math.sin(angle);
      const offsetX = grabLocalOffset.x * cos - grabLocalOffset.y * sin;
      const offsetY = grabLocalOffset.x * sin + grabLocalOffset.y * cos;
      let x = clientX - boxRect.left - offsetX;
      let y = clientY - boxRect.top - offsetY;
      const dx = x - anchorX, dy = y - 32;
      const distance = Math.hypot(dx, dy);
      if (distance > MAX_BODY_REACH) {
        const scale = MAX_BODY_REACH / distance;
        x = anchorX + dx * scale;
        y = 32 + dy * scale;
      }
      return { x, y };
    }
    const pointerDown = (e) => {
      if (e.button !== 0) return;
      introAnimation?.cancel();
      pointerId = e.pointerId; card.setPointerCapture(pointerId); dragged = false;
      const end = points[SEGMENTS];
      const cos = Math.cos(renderedCardAngle), sin = Math.sin(renderedCardAngle);
      const massX = end.x - sin * CARD_MASS_LENGTH;
      const massY = end.y + cos * CARD_MASS_LENGTH;
      const dx = e.clientX - boxRect.left - massX, dy = e.clientY - boxRect.top - massY;
      grabLocalOffset = { x: dx * cos + dy * sin, y: -dx * sin + dy * cos };
      lastPointer = { x: e.clientX, y: e.clientY };
      pointerStart = { x: e.clientX, y: e.clientY };
    };
    const pointerMove = (e) => {
      if (e.pointerId !== pointerId) return;
      if (!dragged) {
        if (Math.hypot(e.clientX - pointerStart.x, e.clientY - pointerStart.y) < 5) return;
        dragged = true;
      }
      lastPointer = { x: e.clientX, y: e.clientY };
      wake();
    };
    const pointerUp = (e) => {
      if (e.pointerId !== pointerId) return;
      const wasDragging = dragged;
      dragged = false; pointerId = null; pointerStart = null; lastPointer = null;
      if (wasDragging) wake();
    };
    card.addEventListener('pointerdown', pointerDown);
    card.addEventListener('pointermove', pointerMove);
    card.addEventListener('pointerup', pointerUp);
    card.addEventListener('pointercancel', pointerUp);
    window.addEventListener('resize', resize);
    resize();
    if (!reduced && typeof assembly.animate === 'function') {
      introAnimation = assembly.animate(
        [{ transform: 'rotate(0deg)' }, { transform: 'rotate(360deg)' }],
        { duration: INTRO_SPIN_DURATION, delay: 350, easing: 'linear', composite: 'add' },
      );
      introAnimation.onfinish = () => {
        introAnimation = null;
        const angularVelocity = (Math.PI * 2) / (INTRO_SPIN_DURATION / 1000);
        points.slice(1).forEach((point) => {
          const dx = point.x - anchorX;
          const dy = point.y - 32;
          const velocityX = -angularVelocity * dy * STEP;
          const velocityY = angularVelocity * dx * STEP;
          point.px = point.x - velocityX;
          point.py = point.y - velocityY;
        });
        const massDx = cardMass.x - anchorX;
        const massDy = cardMass.y - 32;
        cardMass.px = cardMass.x + angularVelocity * massDy * STEP;
        cardMass.py = cardMass.y - angularVelocity * massDx * STEP;
        wake();
      };
    }
    return () => {
      cancelAnimationFrame(frame);
      introAnimation?.cancel();
      window.removeEventListener('resize', resize);
      card.removeEventListener('pointerdown', pointerDown);
      card.removeEventListener('pointermove', pointerMove);
      card.removeEventListener('pointerup', pointerUp);
      card.removeEventListener('pointercancel', pointerUp);
    };
  }, []);

  return (
    <div className="hero-id tile" ref={boxRef}>
      <span className="lanyard-anchor" aria-hidden="true"/>
      <div className="swing-assembly" ref={assemblyRef}>
        <svg className="lanyard-svg" ref={ropeRef} viewBox="0 0 400 600" preserveAspectRatio="none" aria-hidden="true">
          <defs><linearGradient id="verlet-lanyard" x1="0" x2="1"><stop stopColor="#3022b8"/><stop offset=".22" stopColor="#5142e8"/><stop offset=".48" stopColor="#786cff"/><stop id="lanyard-sheen" offset=".5" stopColor="#d9d4ff" stopOpacity=".72"/><stop offset=".72" stopColor="#5b4be8"/><stop offset="1" stopColor="#3022b8"/></linearGradient></defs>
          <path data-rope d="" fill="none" stroke="#3022a8" strokeWidth="31" strokeLinecap="round"/>
          <path data-rope d="" fill="none" stroke="url(#verlet-lanyard)" strokeWidth="24" strokeLinecap="round"/>
          <path data-rope d="" fill="none" stroke="rgba(255,255,255,.36)" strokeWidth="1.8" strokeDasharray="1.5 5.5" strokeLinecap="round"/>
          <text className="lanyard-text"><textPath href="#verlet-text" startOffset="50%">{lanyardText}</textPath></text>
          <path id="verlet-text" data-rope d="" fill="none"/>
        </svg>
        <article className="id-card" ref={cardRef} role="button" tabIndex={0} aria-label={language === 'en' ? 'Drag the ID card to swing it' : 'Kéo thẻ để đung đưa'}>
          <span className="id-slot"/><img draggable="false" onDragStart={(event) => event.preventDefault()} src={photoUrl} alt={language === 'en' ? `Portrait of ${cardName}` : `Chân dung ${cardName}`}/>
          <div className="id-caption"><strong>{cardName}</strong><span>{cardRole}</span></div>
        </article>
      </div>
    </div>
  );
}
