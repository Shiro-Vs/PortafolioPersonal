import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { isMobileViewport } from './useGsapScrollTrigger';
import { useReducedMotion } from './useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

// En escritorio cada <section> entra con un fade y un leve desplazamiento.
// En móvil se omite: las secciones ya animan su contenido, y sumar ambos
// fades dejaba la pantalla vacía durante el scroll.
export function useSpaceEntrance() {
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || isMobileViewport()) return;

    const ctx = gsap.context(() => {
      // Omitimos la primera sección (Hero), que ya anima al montar.
      const sections = gsap.utils.toArray('main > section').slice(1);

      sections.forEach((section) => {
        gsap.fromTo(
          section,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 85%',
              once: true,
            },
          },
        );
      });
    });

    return () => ctx.revert();
  }, [reduced]);
}
