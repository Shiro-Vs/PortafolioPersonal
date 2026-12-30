import gsap from 'gsap';
import { highlights } from '../data/highlights';
import { isMobileViewport, useGsapScrollTrigger } from '../hooks/useGsapScrollTrigger';
import { useLanguage } from '../i18n/LanguageContext';
import styles from './Highlights.module.css';

export default function Highlights() {
  const { t } = useLanguage();
  const scope = useGsapScrollTrigger((scopeRef) => {
    const items = gsap.utils.toArray(`.${styles.item}`, scopeRef.current);
    gsap.set(items, { opacity: 0, y: 16 });
    gsap.to(items, {
      opacity: 1,
      y: 0,
      duration: 0.45,
      stagger: 0.07,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: scopeRef.current,
        start: isMobileViewport() ? 'top 100%' : 'top 82%',
      },
    });
  });

  return (
    <section id="destacados" className={styles.section} ref={scope}>
      <div className={styles.strip}>
        {highlights.map(({ id, Icon }) => (
          <div key={id} className={styles.item}>
            <Icon size={20} aria-hidden="true" className={styles.icon} />
            <span className={styles.value}>{t(`highlights.${id}.value`)}</span>
            <span className={styles.label}>{t(`highlights.${id}.label`)}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
