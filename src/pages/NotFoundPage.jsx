// Shown for unknown URLs, and for unknown lesson or week ids.

import { Link } from 'react-router';
import { useLanguage } from '../i18n/useLanguage.js';
import shared from './pages.module.css';

function NotFoundPage() {
  const { t } = useLanguage();

  return (
    <header className={shared.header}>
      <title>{`${t.notFound.title} · Front2Core`}</title>
      <p className={shared.eyebrow}>404</p>
      <h1 className={shared.title}>{t.notFound.title}</h1>
      <p className={shared.lead}>{t.notFound.lead}</p>
      <p className={shared.lead}>
        <Link to="/">{t.notFound.goDashboard}</Link> · <Link to="/roadmap">{t.notFound.browseRoadmap}</Link>
      </p>
    </header>
  );
}

export default NotFoundPage;
