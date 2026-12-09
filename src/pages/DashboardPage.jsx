// DASHBOARD  (/)
// Designed to fit on one screen on a laptop:
//   [ Up next (hero)              ] [ Progress ring ]
//   [ 3D journey through the 6 phases                 ]
//   [ This week: 3 lesson cards                       ]
// On small screens the blocks stack and the page scrolls.

import { Link } from 'react-router';
import { getAllLessons, getLessonsForWeek, getPhases } from '../content/index.js';
import { useLanguage } from '../i18n/useLanguage.js';
import { useProgress } from '../progress/useProgress.js';
import { getCompletionStats, getCurrentLesson, getLessonStatus, getPhaseStats } from '../utils/progressStats.js';
import JourneyMap from '../components/dashboard/JourneyMap.jsx';
import StatusIcon from '../components/ui/StatusIcon.jsx';
import shared from './pages.module.css';
import styles from './DashboardPage.module.css';

function DashboardPage() {
  const { progress } = useProgress();
  const { t, language } = useLanguage();
  const allLessons = getAllLessons(language);

  // Everything below is CALCULATED from progress. We don't store it
  // separately, so it can never get out of sync.
  const overall = getCompletionStats(allLessons, progress.completedLessons);
  const phaseStats = getPhaseStats(getPhases(language), progress.completedLessons);
  const currentLesson = getCurrentLesson(allLessons, progress.completedLessons);

  return (
    <div className={styles.page}>
      <title>{`${t.dashboard.eyebrow} · Front2Core`}</title>
      {/* The page still has a main heading for screen readers, but it is not shown */}
      <h1 className={shared.visuallyHidden}>{t.dashboard.title}</h1>

      <div className={styles.top}>
        <ContinueLearning lesson={currentLesson} hasStarted={overall.completed > 0} />
        <OverallRing overall={overall} />
      </div>

      <section className={styles.journey} aria-labelledby="journey-heading">
        <h2 id="journey-heading" className={styles.blockTitle}>{t.dashboard.journey}</h2>
        <JourneyMap phaseStats={phaseStats} currentPhaseId={currentLesson?.phase.id} />
      </section>

      {currentLesson && <ThisWeek lesson={currentLesson} />}
    </div>
  );
}

// The main action: a dark banner with slowly drifting coloured shapes.
function ContinueLearning({ lesson, hasStarted }) {
  const { t } = useLanguage();

  const shapes = (
    <span className={styles.shapes} aria-hidden="true">
      <span /><span /><span />
    </span>
  );

  // Finished every lesson
  if (!lesson) {
    return (
      <section className={styles.hero}>
        {shapes}
        <p className={styles.heroEyebrow}>{t.dashboard.courseCompleteEyebrow}</p>
        <h2 className={styles.heroTitle}>{t.dashboard.courseCompleteTitle}</h2>
        <Link to="/progress" className={styles.heroButton}>{t.dashboard.reviewProgress}</Link>
      </section>
    );
  }

  const { week, phase } = lesson;

  return (
    <section
      className={styles.hero}
      aria-labelledby="continue-heading"
      style={{ '--phase': `var(--color-phase-${phase.number})` }}
    >
      {shapes}
      <p className={styles.heroEyebrow}>
        {hasStarted ? t.dashboard.upNext : t.dashboard.startHere} · {t.common.week(week.number)} ·{' '}
        {t.common.phase(phase.number)}: {phase.title}
      </p>
      <h2 id="continue-heading" className={styles.heroTitle}>{lesson.title}</h2>

      {lesson.hasContent ? (
        <div className={styles.heroAction}>
          <Link to={`/lessons/${lesson.id}`} className={styles.heroButton}>
            {hasStarted ? t.dashboard.continue : t.dashboard.startFirst}
          </Link>
          <span className={styles.heroMeta}>~{t.common.minutes(lesson.estimatedMinutes)}</span>
        </div>
      ) : (
        <div className={styles.heroAction}>
          <span className={styles.heroMeta}>{t.dashboard.beingWritten}</span>
          <Link to={`/weeks/${week.id}`} className={styles.heroButton}>
            {t.dashboard.writeReflection(week.number)}
          </Link>
        </div>
      )}
    </section>
  );
}

// Overall progress as a big ring (a conic gradient filled up to --fill)
function OverallRing({ overall }) {
  const { t } = useLanguage();

  return (
    <section className={styles.ringCard} aria-labelledby="overall-heading">
      <h2 id="overall-heading" className={styles.blockTitle}>{t.dashboard.overall}</h2>
      <div
        className={styles.ring}
        style={{ '--fill': `${overall.percent}%` }}
        role="img"
        aria-label={`${overall.completed} ${t.dashboard.ofLessonsComplete(overall.total)}`}
      >
        <span className={styles.ringInner}>
          <strong>{overall.percent}%</strong>
          <span>{overall.completed}/{overall.total}</span>
        </span>
      </div>
      <Link to="/progress" className={shared.textLink}>{t.nav.progress} →</Link>
    </section>
  );
}

// This week's lessons as a row of small cards
function ThisWeek({ lesson }) {
  const { progress } = useProgress();
  const { t, language } = useLanguage();
  const { week } = lesson;
  const lessons = getLessonsForWeek(week.id, language);

  return (
    <section className={styles.week} aria-labelledby="week-heading">
      <div className={styles.weekHeader}>
        <h2 id="week-heading" className={styles.blockTitle}>{t.dashboard.thisWeek(week.number, week.title)}</h2>
        <Link to={`/weeks/${week.id}`} className={shared.textLink}>{t.dashboard.weekOverview}</Link>
      </div>
      <ol className={styles.weekCards}>
        {lessons.map((l) => {
          const status = getLessonStatus(l, progress.completedLessons, lesson.id);
          const body = (
            <>
              <StatusIcon status={status} />
              <span className={styles.weekCardText}>
                <span className={styles.weekCardTitle}>{l.title}</span>
                <span className={styles.weekCardMeta}>
                  {l.hasContent ? t.common.minutes(l.estimatedMinutes) : t.common.comingSoon}
                </span>
              </span>
            </>
          );
          return (
            <li key={l.id}>
              {l.hasContent ? (
                <Link
                  to={`/lessons/${l.id}`}
                  className={`${styles.weekCard} ${status === 'current' ? styles.weekCardCurrent : ''}`}
                >
                  {body}
                </Link>
              ) : (
                <span className={`${styles.weekCard} ${styles.weekCardSoon}`}>{body}</span>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}

export default DashboardPage;
