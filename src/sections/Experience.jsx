import { Trophy } from 'lucide-react';
import { workExperience, hackathons } from '../data/experience';
import { useLanguage } from '../i18n/LanguageContext';
import SectionTitle from '../components/ui/SectionTitle';
import ExperienceCard from '../components/ui/ExperienceCard';
import SpaceDecor from '../components/ui/SpaceDecor';
import styles from './Experience.module.css';

export default function Experience() {
  const { t } = useLanguage();

  return (
    <section id="experiencia" className={styles.section}>
      <SpaceDecor variant="orbit" className={styles.decorOrbit} />
      <SpaceDecor variant="rings" className={styles.decorRings} />

      <SectionTitle eyebrow={t('experience.eyebrow')}>{t('experience.title')}</SectionTitle>

      <div className={styles.workList}>
        {workExperience.map((item) => (
          <div key={item.id} className={styles.workRow}>
            <div className={`${styles.sideMeta} ${item.current ? styles.sideMetaCurrent : ''}`}>
              <span className={styles.sideLabel}>{item.label}</span>
            </div>

            <div className={styles.rowBody}>
              <ExperienceCard {...item} t={t} />
            </div>
          </div>
        ))}
      </div>

      <div className={styles.hackathonsBlock}>
        <h3 className={styles.subHeading}>
          <Trophy size={14} aria-hidden="true" />
          <span>{t('experience.hackathonsTitle')}</span>
        </h3>
        <div className={styles.hackathonsGrid}>
          {hackathons.map((item) => (
            <div key={item.id} className={styles.hackathonCard}>
              <ExperienceCard {...item} compact t={t} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
