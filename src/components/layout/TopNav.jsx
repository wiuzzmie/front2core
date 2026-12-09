// TOP NAVIGATION
// <NavLink> is like <Link>, but it knows whether its page is the
// current one, so we can style the active item differently.

import { Link, NavLink } from 'react-router';
import { t } from '../../text/uiText.js';
import styles from './TopNav.module.css';

function TopNav() {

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

        </div>
      </div>
    </header>
  );
}

export default TopNav;
