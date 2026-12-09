// ROADMAP  (/roadmap)
// The full 12-week journey: 6 phases, each with 2 weeks.

import { useEffect } from 'react';
import { Link, useLocation } from 'react-router';
import { getAllLessons, getPhases } from '../content/index.js';
import { useLanguage } from '../i18n/useLanguage.js';
import { useProgress } from '../progress/useProgress.js';
import { getCompletionStats, getCurrentLesson } from '../utils/progressStats.js';
import ProgressBar from '../components/ui/ProgressBar.jsx';
import shared from './pages.module.css';
import styles from './RoadmapPage.module.css';

function RoadmapPage() {
  const { progress } = useProgress();
  const { t, language } = useLanguage();
  const allLessons = getAllLessons(language);
  const currentWeekId = getCurrentLesson(allLessons, progress.completedLessons)?.week.id;
  const { hash } = useLocation();

  // Links like /roadmap#phase-3 (from the dashboard) should scroll to that phase.
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash]);

  return (
    <>
      <title>{`${t.roadmap.eyebrow} · Front2Core`}</title>

      <header className={shared.header}>
        <p className={shared.eyebrow}>{t.roadmap.eyebrow}</p>
        <h1 className={shared.title}>{t.roadmap.title}</h1>
        <p className={shared.lead}>{t.roadmap.lead}</p>
      </header>

      <ol className={styles.phases}>
        {getPhases(language).map((phase) => (
          <li key={phase.id} id={phase.id} className={styles.phase}>
            <div className={styles.phaseHeader}>
              <p className={styles.phaseNumber}>
                <span className={shared.phaseDot} style={{ background: `var(--color-phase-${phase.number})` }} />
                {t.common.phase(phase.number)} · {t.roadmap.weeksRange(phase.weeks[0].number, phase.weeks.at(-1).number)}
              </p>
              <h2 className={styles.phaseTitle}>{phase.title}</h2>
              <p className={shared.muted}>{phase.summary}</p>
            </div>

            <ol className={styles.weeks}>
              {phase.weeks.map((week) => {
                const stats = getCompletionStats(week.lessons, progress.completedLessons);
                const writtenCount = allLessons.filter((l) => l.week.id === week.id && l.hasContent).length;
                const isCurrent = week.id === currentWeekId;

                return (
                  <li key={week.id}>
                    <Link to={`/weeks/${week.id}`} className={`${styles.week} ${isCurrent ? styles.current : ''}`}>
                      <span className={styles.weekNumber}>{t.common.week(week.number)}</span>
                      <span className={styles.weekBody}>
                        <span className={styles.weekTitle}>
                          {week.title}
                          {isCurrent && <span className={styles.youAreHere}>{t.roadmap.youAreHere}</span>}
                        </span>
                        <span className={styles.weekSummary}>{week.summary}</span>
                        <span className={styles.topics}>{week.lessons.map((l) => l.title).join(' · ')}</span>
                      </span>
                      <span className={styles.weekStatus}>
                        {writtenCount === 0 ? (
                          <span className={shared.muted}>{t.common.comingSoon}</span>
                        ) : (
                          <>
                            <span>{t.roadmap.done(stats.completed, stats.total)}</span>
                            <ProgressBar percent={stats.percent} label={t.common.week(week.number)} color={`var(--color-phase-${phase.number})`} />
                          </>
                        )}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ol>
          </li>
        ))}
      </ol>
    </>
  );
}

export default RoadmapPage;
