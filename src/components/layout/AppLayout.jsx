// APP LAYOUT
// The frame shared by every page: top navigation + the page itself.
// <Outlet /> is where React Router places the current page's component.

import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router';
import TopNav from './TopNav.jsx';
import { useLanguage } from '../../i18n/useLanguage.js';
import styles from './AppLayout.module.css';

function AppLayout() {
  const { pathname } = useLocation();
  const { t } = useLanguage();

  // Single-page apps don't reload between pages, so the browser keeps the
  // old scroll position. Scroll to the top whenever the page (path) changes.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className={styles.app}>
      <a href="#main" className={styles.skipLink}>
        {t.layout.skipToContent}
      </a>
      <TopNav />
      <main id="main" className={styles.main}>
        <Outlet />
      </main>
      <footer className={styles.footer}>{t.layout.footer}</footer>
    </div>
  );
}

export default AppLayout;
