import { ExternalLink } from 'lucide-react';
import ReactIcon from '../../assets/icons/tech/react.svg?react';
import Python from '../../assets/icons/tech/python.svg?react';
import Django from '../../assets/icons/tech/django.svg?react';
import Java from '../../assets/icons/tech/java.svg?react';
import Spring from '../../assets/icons/tech/spring.svg?react';
import Html from '../../assets/icons/tech/html.svg?react';
import Css from '../../assets/icons/tech/css.svg?react';
import JavaScript from '../../assets/icons/tech/javascript.svg?react';
import Angular from '../../assets/icons/tech/angular.svg?react';
import Laravel from '../../assets/icons/tech/laravel.svg?react';
import Livewire from '../../assets/icons/tech/livewire.svg?react';
import MySQL from '../../assets/icons/tech/mysql.svg?react';
import TechIcon from './TechIcon';
import styles from './ExperienceCard.module.css';

const TAG_ICONS = {
  React: ReactIcon,
  Python,
  Django,
  Java,
  'Spring Boot': Spring,
  HTML: Html,
  CSS: Css,
  JavaScript,
  Angular,
  Laravel,
  Livewire,
  MySQL,
};

export default function ExperienceCard({ id, current = false, compact = false, tags, link, t }) {
  return (
    <article className={`${styles.panel} ${compact ? styles.compact : ''}`}>
      <div className={styles.header}>
        <div>
          <h3 className={styles.role}>{t(`experience.items.${id}.role`)}</h3>
          <p className={styles.org}>{t(`experience.items.${id}.org`)}</p>
        </div>
        <span className={`${styles.period} ${current ? styles.periodCurrent : ''}`}>
          {t(`experience.items.${id}.period`)}
        </span>
      </div>

      <p className={styles.description}>{t(`experience.items.${id}.description`)}</p>

      {tags.length > 0 && (
        <div className={styles.tags}>
          {tags.map((tag) => (
            <span key={tag} className={styles.tag}>
              {TAG_ICONS[tag] && <TechIcon icon={TAG_ICONS[tag]} size={14} />}
              {tag}
            </span>
          ))}
        </div>
      )}

      {link && (
        <a href={link} target="_blank" rel="noreferrer" className={styles.link}>
          <span>{t('experience.visitSite')}</span>
          <ExternalLink size={15} aria-hidden="true" />
        </a>
      )}
    </article>
  );
}
