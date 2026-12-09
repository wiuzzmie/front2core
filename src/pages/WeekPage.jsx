// WEEK PAGE  (/weeks/:weekId)
// The week's objectives, its lessons and the weekly reflection.

import { Link, useParams } from 'react-router';
import { getAllWeeks, getLessonsForWeek, getWeekById } from '../content/index.js';
import { useLanguage } from '../i18n/useLanguage.js';
import LessonList from '../components/lesson/LessonList.jsx';
import ReflectionForm from '../components/practice/ReflectionForm.jsx';
import NotFoundPage from './NotFoundPage.jsx';
import shared from './pages.module.css';
import styles from './WeekPage.module.css';

function WeekPage() {
  const { weekId } = useParams();
  const { t, language } = useLanguage();
  const week = getWeekById(weekId, language);

  if (!week) return <NotFoundPage />;

  const { phase } = week;
  const allWeeks = getAllWeeks(language);
  const index = allWeeks.findIndex((w) => w.id === week.id);
  const previousWeek = allWeeks[index - 1];
  const nextWeek = allWeeks[index + 1];

  return (
    <div className={styles.page}>
      <title>{`${t.common.week(week.number)}: ${week.title} · Front2Core`}</title>

      <header className={shared.header}>
        <p className={shared.eyebrow}>
          <Link to={`/roadmap#${phase.id}`}>
            {t.common.phase(phase.number)}: {phase.title}
          </Link>
        </p>
        <h1 className={shared.title}>
          {t.common.week(week.number)}: {week.title}
        </h1>
        <p className={shared.lead}>{week.summary}</p>
      </header>

      <section className={shared.section} aria-labelledby="objectives-heading">
        <h2 id="objectives-heading" className={shared.sectionTitle}>{t.week.objectives}</h2>
        <ul className={styles.objectives}>
          {week.objectives.map((objective) => (
            <li key={objective}>{objective}</li>
          ))}
        </ul>
      </section>

      <section className={shared.section} aria-labelledby="lessons-heading">
        <h2 id="lessons-heading" className={shared.sectionTitle}>{t.week.lessons}</h2>
        <LessonList lessons={getLessonsForWeek(week.id, language)} />
      </section>

      <section className={shared.section} aria-labelledby="reflection-heading">
        <h2 id="reflection-heading" className={shared.sectionTitle}>{t.week.reflection}</h2>
        <p className={`${shared.muted} ${styles.reflectionIntro}`}>{t.week.reflectionIntro}</p>
        <ReflectionForm week={week} />
      </section>

      <nav className={shared.pager} aria-label={t.week.pagerLabel}>
        {previousWeek && (
          <Link to={`/weeks/${previousWeek.id}`} className={shared.pagerLink}>
            <span>← {t.common.week(previousWeek.number)}</span>
            <strong>{previousWeek.title}</strong>
          </Link>
        )}
        {nextWeek && (
          <Link to={`/weeks/${nextWeek.id}`} className={shared.pagerLink}>
            <span>{t.common.week(nextWeek.number)} →</span>
            <strong>{nextWeek.title}</strong>
          </Link>
        )}
      </nav>
    </div>
  );
}

export default WeekPage;
