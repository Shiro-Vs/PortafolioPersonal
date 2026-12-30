import styles from './SpaceDecor.module.css';

const VARIANTS = {
  orbit: (
    <svg viewBox="0 0 220 220" fill="none" className={styles.spinSlow}>
      <circle cx="110" cy="110" r="56" stroke="currentColor" strokeWidth="1" strokeDasharray="4 6" />
      <circle cx="110" cy="110" r="92" stroke="currentColor" strokeWidth="0.75" opacity="0.5" />
      <path d="M110 42v16M110 162v16M42 110h16M162 110h16" stroke="currentColor" strokeWidth="1" opacity="0.6" />
      <circle cx="110" cy="110" r="3" fill="currentColor" />
      <circle cx="56" cy="152" r="2.5" fill="currentColor" opacity="0.75" />
      <circle cx="176" cy="64" r="2.2" fill="currentColor" opacity="0.65" />
    </svg>
  ),
  constellation: (
    <svg viewBox="0 0 240 180" fill="none" className={styles.floatSlow}>
      <path
        d="M28 132 L78 78 L142 96 L196 36 M78 78 L112 32 L196 36 M142 96 L184 144"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeDasharray="3 5"
        opacity="0.55"
      />
      <circle cx="28" cy="132" r="3" fill="currentColor" className={styles.twinkle} />
      <circle cx="78" cy="78" r="3.5" fill="currentColor" />
      <circle cx="142" cy="96" r="2.5" fill="currentColor" className={styles.twinkleDelay} />
      <circle cx="196" cy="36" r="4" fill="currentColor" />
      <circle cx="112" cy="32" r="2.2" fill="currentColor" opacity="0.7" />
      <circle cx="184" cy="144" r="2.5" fill="currentColor" className={styles.twinkle} />
      <circle cx="196" cy="36" r="10" stroke="currentColor" strokeWidth="0.75" opacity="0.4" />
    </svg>
  ),
  rings: (
    <svg viewBox="0 0 240 200" fill="none" className={styles.floatReverse}>
      <ellipse
        cx="120"
        cy="100"
        rx="92"
        ry="34"
        transform="rotate(-22 120 100)"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="5 6"
      />
      <ellipse
        cx="120"
        cy="100"
        rx="66"
        ry="24"
        transform="rotate(-22 120 100)"
        stroke="currentColor"
        strokeWidth="0.75"
        opacity="0.55"
      />
      <circle cx="120" cy="100" r="18" stroke="currentColor" strokeWidth="1" opacity="0.7" />
      <circle cx="120" cy="100" r="4" fill="currentColor" opacity="0.8" />
      <circle cx="198" cy="68" r="3.5" fill="currentColor" className={styles.twinkle} />
      <circle cx="44" cy="134" r="2.5" fill="currentColor" opacity="0.6" />
    </svg>
  ),
  gridPulse: (
    <svg viewBox="0 0 200 200" fill="none" className={styles.driftSlow}>
      <path d="M30 40h10M35 35v10" stroke="currentColor" strokeWidth="1.2" opacity="0.75" />
      <path d="M90 40h10M95 35v10" stroke="currentColor" strokeWidth="1.2" opacity="0.45" />
      <path d="M150 40h10M155 35v10" stroke="currentColor" strokeWidth="1.2" opacity="0.75" />
      <path d="M30 100h10M35 95v10" stroke="currentColor" strokeWidth="1.2" opacity="0.45" />
      <path d="M150 100h10M155 95v10" stroke="currentColor" strokeWidth="1.2" opacity="0.45" />
      <path d="M30 160h10M35 155v10" stroke="currentColor" strokeWidth="1.2" opacity="0.6" />
      <path d="M90 160h10M95 155v10" stroke="currentColor" strokeWidth="1.2" opacity="0.75" />
      <rect
        x="82"
        y="87"
        width="26"
        height="26"
        transform="rotate(45 95 100)"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.75"
      />
      <rect
        x="72"
        y="77"
        width="46"
        height="46"
        transform="rotate(45 95 100)"
        stroke="currentColor"
        strokeWidth="0.75"
        strokeDasharray="3 5"
        opacity="0.45"
      />
    </svg>
  ),
  compass: (
    <svg viewBox="0 0 200 200" fill="none" className={styles.spinReverse}>
      <path
        d="M100 18 L110 90 L182 100 L110 110 L100 182 L90 110 L18 100 L90 90 Z"
        stroke="currentColor"
        strokeWidth="0.9"
        opacity="0.65"
      />
      <circle cx="100" cy="100" r="46" stroke="currentColor" strokeWidth="0.8" strokeDasharray="3 6" opacity="0.6" />
      <circle cx="100" cy="100" r="76" stroke="currentColor" strokeWidth="0.7" opacity="0.35" />
      <circle cx="100" cy="100" r="3" fill="currentColor" />
    </svg>
  ),
};

export default function SpaceDecor({ variant = 'orbit', className = '' }) {
  return (
    <div className={`${styles.decor} ${className}`} aria-hidden="true">
      {VARIANTS[variant] ?? VARIANTS.orbit}
    </div>
  );
}
