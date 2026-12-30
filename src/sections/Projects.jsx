import gsap from 'gsap';
import { projects } from '../data/projects';
import { isMobileViewport, useGsapScrollTrigger } from '../hooks/useGsapScrollTrigger';
import { useLanguage } from '../i18n/LanguageContext';
import SectionTitle from '../components/ui/SectionTitle';
import ProjectCard from '../components/ui/ProjectCard';
import SpaceDecor from '../components/ui/SpaceDecor';
import styles from './Projects.module.css';

export default function Projects() {
  const { t } = useLanguage();
  const scope = useGsapScrollTrigger((scopeRef) => {
    const cards = gsap.utils.toArray(`.${styles.grid} > *`, scopeRef.current);
    gsap.set(cards, { opacity: 0, y: 32, scale: 0.9, rotate: -1.5 });
    gsap.to(cards, {
      opacity: 1,
      y: 0,
      scale: 1,
      rotate: 0,
      duration: 0.6,
      stagger: 0.08,
      ease: 'back.out(1.6)',
      scrollTrigger: {
        trigger: scopeRef.current,
        start: isMobileViewport() ? 'top 100%' : 'top 75%',
      },
    });
  });

  return (
    <section id="proyectos" className={styles.section} ref={scope}>
      <SpaceDecor variant="gridPulse" className={styles.decorTopRight} />
      <SpaceDecor variant="constellation" className={styles.decorBottomLeft} />
      <SectionTitle eyebrow={t('projects.eyebrow')}>{t('projects.title')}</SectionTitle>
      <div className={styles.grid}>
        {projects.map((project) => (
          <ProjectCard key={project.id} {...project} t={t} />
        ))}
      </div>
    </section>
  );
}
