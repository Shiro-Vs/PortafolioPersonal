import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../i18n/LanguageContext';
import SectionTitle from '../components/ui/SectionTitle';
import Button from '../components/ui/Button';
import Footer from '../components/Footer';
import MailIcon from '../assets/icons/social/mail.svg?react';
import LinkedInIcon from '../assets/icons/social/linkedin.svg?react';
import WhatsAppIcon from '../assets/icons/social/whatsapp.svg?react';
import avatarPensando from '../assets/images/contact/avatar-pensando.webp';
import styles from './Contact.module.css';

const CONTACT_EMAIL = 'robert.vs@outlook.com';

const CONTACT_LINKS = [
  {
    label: CONTACT_EMAIL,
    href: `mailto:${CONTACT_EMAIL}`,
    icon: MailIcon,
  },
  {
    label: 'linkedin.com/in/shirovs',
    href: 'https://www.linkedin.com/in/shirovs',
    icon: LinkedInIcon,
  },
  {
    label: '+51 937 385 728',
    href: 'https://wa.me/51937385728',
    icon: WhatsAppIcon,
  },
];

export default function Contact() {
  const { t } = useLanguage();
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [formHeight, setFormHeight] = useState(null);
  const formRef = useRef(null);
  const messageRef = useRef(null);

  useEffect(() => {
    const el = formRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return undefined;
    const observer = new ResizeObserver(([entry]) => setFormHeight(entry.contentRect.height));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    if (status === 'sending') return;
    const form = e.currentTarget;
    const fields = Object.fromEntries(new FormData(form));
    setStatus('sending');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(fields),
      });
      // Se exige el { ok: true } de la función: un hosting estático podría
      // responder 200 con index.html sin haber enviado nada.
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(`Contact failed: ${res.status}`);
    } catch {
      // No se limpia el formulario: la persona conserva lo que escribió.
      setStatus('error');
      return;
    }

    form.reset();
    if (messageRef.current) messageRef.current.style.height = '';
    setStatus('sent');
  }

  function handleMessageInput(e) {
    const el = e.target;
    el.style.height = 'auto';
    el.style.height = `${el.scrollHeight}px`;
  }

  return (
    <section id="contacto" className={styles.section}>
      <div className={styles.inner}>
        <SectionTitle eyebrow={t('contact.eyebrow')}>{t('contact.title')}</SectionTitle>

        <div className={styles.layout}>
          <div
            className={styles.contactColumn}
            style={formHeight ? { maxHeight: `${formHeight}px` } : undefined}
          >
            <ul className={styles.contactLinks}>
              {CONTACT_LINKS.map(({ label, href, icon: Icon }) => (
                <li key={href}>
                  <a href={href} target="_blank" rel="noreferrer" className={styles.contactLink}>
                    <span className={styles.contactIcon} aria-hidden="true">
                      <Icon width={20} height={20} />
                    </span>
                    {label}
                  </a>
                </li>
              ))}
            </ul>

            <img
              src={avatarPensando}
              alt=""
              aria-hidden="true"
              width={700}
              height={1296}
              loading="lazy"
              className={styles.thinkingAvatar}
            />
          </div>

          <motion.form
            ref={formRef}
            className={`${styles.form} ${styles.formCard}`}
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          >
            <h3 className={styles.formHeading}>{t('contact.formHeading')}</h3>
            <label className={styles.field}>
              {t('contact.nameLabel')}
              <input type="text" name="nombre" autoComplete="name" maxLength={100} required />
            </label>
            <label className={styles.field}>
              {t('contact.emailLabel')}
              <input type="email" name="correo" autoComplete="email" maxLength={254} required />
            </label>
            <label className={styles.field}>
              {t('contact.messageLabel')}
              <textarea
                ref={messageRef}
                name="mensaje"
                rows={4}
                maxLength={5000}
                required
                onInput={handleMessageInput}
                className={styles.message}
              />
            </label>
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className={styles.honeypot}
            />
            <Button type="submit" variant="primary" aria-disabled={status === 'sending'}>
              {t(status === 'sending' ? 'contact.sending' : 'contact.submit')}
            </Button>
            <p className={styles.status} role="status" aria-live="polite">
              {status === 'sent' && t('contact.successMessage')}
              {status === 'error' && (
                <span className={styles.statusError}>
                  {t('contact.errorMessage')} <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
                </span>
              )}
            </p>
          </motion.form>
        </div>
      </div>
      <Footer />
    </section>
  );
}
