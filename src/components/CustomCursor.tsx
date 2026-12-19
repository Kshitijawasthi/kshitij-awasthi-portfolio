import { useEffect, useRef } from 'react';

/** A tiny, friendly AI companion cursor tuned to the portfolio's cyan/graphite palette. */
export default function CustomCursor() {
  const buddyRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);
  const sparkleOneRef = useRef<HTMLDivElement>(null);
  const sparkleTwoRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!finePointer.matches) return;

    const root = document.documentElement;
    const buddy = buddyRef.current;
    const trail = trailRef.current;
    const sparkleOne = sparkleOneRef.current;
    const sparkleTwo = sparkleTwoRef.current;
    const label = labelRef.current;
    if (!buddy || !trail || !sparkleOne || !sparkleTwo || !label) return;

    root.classList.add('has-byte-cursor');

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let trailX = targetX;
    let trailY = targetY;
    let sparkleOneX = targetX;
    let sparkleOneY = targetY;
    let sparkleTwoX = targetX;
    let sparkleTwoY = targetY;
    let frame = 0;
    let visible = false;

    const place = (element: HTMLElement, x: number, y: number, xOffset = 0, yOffset = 0) => {
      element.style.transform = `translate3d(${x + xOffset}px, ${y + yOffset}px, 0) translate(-50%, -50%)`;
    };

    const animate = () => {
      const trailEase = reducedMotion.matches ? 1 : 0.16;
      const sparkleEase = reducedMotion.matches ? 1 : 0.12;
      trailX += (targetX - trailX) * trailEase;
      trailY += (targetY - trailY) * trailEase;
      sparkleOneX += (targetX - sparkleOneX) * sparkleEase;
      sparkleOneY += (targetY - sparkleOneY) * sparkleEase;
      sparkleTwoX += (targetX - sparkleTwoX) * (sparkleEase * 0.72);
      sparkleTwoY += (targetY - sparkleTwoY) * (sparkleEase * 0.72);

      place(trail, trailX, trailY, -7, 8);
      place(sparkleOne, sparkleOneX, sparkleOneY, -18, -13);
      place(sparkleTwo, sparkleTwoX, sparkleTwoY, 15, 17);

      const moving =
        Math.abs(targetX - trailX) > 0.12 ||
        Math.abs(targetY - trailY) > 0.12 ||
        Math.abs(targetX - sparkleOneX) > 0.2 ||
        Math.abs(targetY - sparkleOneY) > 0.2 ||
        Math.abs(targetX - sparkleTwoX) > 0.2 ||
        Math.abs(targetY - sparkleTwoY) > 0.2;

      if (moving && visible) frame = window.requestAnimationFrame(animate);
      else frame = 0;
    };

    const onPointerMove = (event: PointerEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
      place(buddy, targetX, targetY);
      if (!visible) {
        visible = true;
        root.classList.add('byte-cursor-visible');
      }
      if (!frame) frame = window.requestAnimationFrame(animate);
    };

    const onPointerOver = (event: PointerEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;

      const project = target.closest('.project-card');
      const skillTab = target.closest('.skill-tab');
      const button = target.closest('button, [role="button"]');
      const link = target.closest('a, .icon-link');
      const interactive = project || skillTab || button || link;

      root.classList.toggle('byte-cursor-hovering', Boolean(interactive));
      root.classList.toggle('byte-cursor-project', Boolean(project));

      if (project) label.textContent = 'LET’S EXPLORE';
      else if (skillTab) label.textContent = 'SWITCH';
      else if (button) label.textContent = 'LET’S GO';
      else if (link) label.textContent = 'OPEN';
      else label.textContent = '';
    };

    const onPointerLeave = () => {
      visible = false;
      root.classList.remove(
        'byte-cursor-visible',
        'byte-cursor-hovering',
        'byte-cursor-project',
        'byte-cursor-pressed',
      );
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
    };
    const onPointerDown = () => root.classList.add('byte-cursor-pressed');
    const onPointerUp = () => root.classList.remove('byte-cursor-pressed');

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerover', onPointerOver, { passive: true });
    document.addEventListener('pointerleave', onPointerLeave);
    window.addEventListener('blur', onPointerLeave);
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerover', onPointerOver);
      document.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('blur', onPointerLeave);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      if (frame) window.cancelAnimationFrame(frame);
      root.classList.remove(
        'has-byte-cursor',
        'byte-cursor-visible',
        'byte-cursor-hovering',
        'byte-cursor-project',
        'byte-cursor-pressed',
      );
    };
  }, []);

  return (
    <div className="byte-cursor" aria-hidden="true">
      <div className="byte-cursor-trail" ref={trailRef} />
      <div className="byte-cursor-spark byte-cursor-spark-one" ref={sparkleOneRef} />
      <div className="byte-cursor-spark byte-cursor-spark-two" ref={sparkleTwoRef} />
      <div className="byte-buddy" ref={buddyRef}>
        <div className="byte-buddy-aura" />
        <div className="byte-buddy-antenna"><i /></div>
        <div className="byte-buddy-shell">
          <span className="byte-buddy-eyes"><i /><i /></span>
          <i className="byte-buddy-cheek byte-buddy-cheek-left" />
          <i className="byte-buddy-cheek byte-buddy-cheek-right" />
          <i className="byte-buddy-mouth" />
        </div>
        <span className="byte-buddy-label" ref={labelRef} />
        <span className="byte-buddy-twinkle">✦</span>
      </div>
    </div>
  );
}
