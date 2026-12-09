// TOP NAVIGATION
// <NavLink> is like <Link>, but it knows whether its page is the
// current one, so we can style the active item differently.

import { Link, NavLink } from 'react-router';
import { LANGUAGES } from '../../i18n/languages.js';
import { useLanguage } from '../../i18n/useLanguage.js';
import styles from './TopNav.module.css';

function TopNav() {
  const { t } = useLanguage();

  const navItems = [
    { to: '/', label: t.nav.dashboard, end: true }, // `end`: only active on exactly "/"
    { to: '/roadmap', label: t.nav.roadmap },
    { to: '/progress', label: t.nav.progress },
  ];

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link to="/" className={styles.brand}>
          <span className={styles.mark} aria-hidden="true">◆</span>
          <span className={styles.brandName}>Front2Core</span>
        </Link>

        <div className={styles.right}>
          <nav aria-label={t.layout.mainNav}>
            <ul className={styles.links}>
              {navItems.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) => (isActive ? `${styles.link} ${styles.active}` : styles.link)}
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <LanguageSwitcher />
        </div>
      </div>
    </header>
  );
}

// The EN | BM toggle. Kept in this file because only the nav uses it.
function LanguageSwitcher() {
  const { language, setLanguage, t } = useLanguage();

  return (
    <div className={styles.switcher} role="group" aria-label={t.layout.languageSwitcher}>
      {LANGUAGES.map((option) => (
        <button
          key={option.code}
          type="button"
          lang={option.code}
          title={option.name}
          aria-pressed={language === option.code}
          className={language === option.code ? `${styles.switchButton} ${styles.switchActive}` : styles.switchButton}
          onClick={() => setLanguage(option.code)}
        >
          {option.shortLabel}
        </button>
      ))}
    </div>
  );
}

export default TopNav;
