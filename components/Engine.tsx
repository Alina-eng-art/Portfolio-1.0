'use client';
import { useEffect } from 'react';

let started = false;

/** Запускає 3D-сцену та інтерфейс у браузері після гідрації. */
export default function Engine() {
  useEffect(() => {
    if (started) return;
    started = true;
    (async () => {
      const THREE = await import('three');
      const { gsap } = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      Object.assign(window, { THREE, gsap, ScrollTrigger });
      // порядок важливий: main.js запускає все інше
      await import('@/lib/engine/i18n');
      await import('@/lib/engine/scene');
      await import('@/lib/engine/navigator');
      await import('@/lib/engine/menu');
      await import('@/lib/engine/contact');
      await import('@/lib/engine/main');
    })();
  }, []);
  return null;
}
