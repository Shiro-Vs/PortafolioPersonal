import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from './useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

// Simula acercarse a un "planeta": en escritorio cada <section> entra con
// un zoom-in marcado, como si el viaje espacial se detuviera ahí. En móvil
// se simplifica a solo fade (ver comentario más abajo) por rendimiento.
export function useSpaceEntrance() {
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;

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
