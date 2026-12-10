import React, { lazy, Suspense, useEffect, useState } from 'react';

const InstitutionalScene = lazy(() => import('./InstitutionalScene'));

/**
 * Lazy-loaded Three.js ambient background with automatic reduced-motion,
 * mobile, and WebGL fallback support.
 */
export default function HeroAmbientCanvas() {
  const [canRender3D, setCanRender3D] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isDesktop = window.innerWidth >= 768;
    let hasWebGL = false;
    try {
      const canvas = document.createElement('canvas');
      hasWebGL = Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'));
    } catch {
      hasWebGL = false;
    }
    setCanRender3D(!prefersReduced && isDesktop && hasWebGL);
  }, []);

  if (!canRender3D) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_78%_35%,rgba(197,155,67,0.16),transparent_55%),radial-gradient(ellipse_at_20%_80%,rgba(37,99,168,0.18),transparent_55%)]"
      />
    );
  }

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden opacity-80">
      <Suspense fallback={null}>
        <InstitutionalScene />
      </Suspense>
    </div>
  );
}

