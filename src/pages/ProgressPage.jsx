// PROGRESS PAGE  (/progress)
// A summary of what the learner has done, what needs another look,
// and their reflections. Everything is calculated from saved progress.
//
// Layout: a dark banner with the key numbers, coloured phase cards,
// then "to review", a timeline of completed lessons, and reflections.

import { Link } from 'react-router';
import { getAllLessons, getAllWeeks, getLessonById, getPhases } from '../content/index.js';
import { formatDate } from '../i18n/languages.js';
import { useLanguage } from '../i18n/useLanguage.js';
import { useProgress } from '../progress/useProgress.js';
import { getCheckpointScore, getCompletionStats, getPhaseStats } from '../utils/progressStats.js';
import InlineText from '../components/lesson/InlineText.jsx';
import { PHASE_ICONS } from '../components/dashboard/phaseIcons.js';
import shared from './pages.module.css';
import styles from './ProgressPage.module.css';

function ProgressPage() {
  const { progress, resetProgress } = useProgress();
  const { t, language } = useLanguage();
  const allLessons = getAllLessons(language);
  const writtenLessons = allLessons.filter((lesson) => lesson.hasContent);

  const overall = getCompletionStats(allLessons, progress.completedLessons);
  const phaseStats = getPhaseStats(getPhases(language), progress.completedLessons);

  // Checkpoint questions of a written lesson. Question ids and answers are the
  // same in every language, so scores are the same whichever language is shown.
  const questionsFor = (lessonId) => getLessonById(lessonId, language).content.checkpoint;

  // Checkpoint totals across all written lessons
  const checkpointTotals = writtenLessons.reduce(
    (totals, lesson) => {
      const score = getCheckpointScore(questionsFor(lesson.id), progress.checkpointAnswers[lesson.id]);
      return { answered: totals.answered + score.answered, correct: totals.correct + score.correct };
    },
    { answered: 0, correct: 0 },
  );

  const reviewItems = getReviewItems(writtenLessons, progress, questionsFor, t);

  const completedLessons = allLessons
    .filter((lesson) => lesson.id in progress.completedLessons)
    .map((lesson) => ({ ...lesson, completedAt: progress.completedLessons[lesson.id] }));

  const allWeeks = getAllWeeks(language);
  const weeksWithReflections = allWeeks.filter((week) =>
    Object.values(progress.reflections[week.id]?.answers ?? {}).some((text) => text.trim() !== ''),
  );

  function handleReset() {
    // window.confirm shows the browser's built-in "OK / Cancel" dialog.
    if (window.confirm(t.progress.resetConfirm)) {
      resetProgress();
    }
  }

  return (
    <div className={styles.page}>
      <title>{`${t.progress.eyebrow} · Front2Core`}</title>

      {/* ── Banner: overall ring + key numbers ── */}
      <section className={styles.hero} aria-labelledby="progress-title">
        <span className={styles.heroGlow} aria-hidden="true" />
        <div
          className={styles.ring}
          style={{ '--fill': `${overall.percent}%` }}
          role="img"
          aria-label={`${overall.completed} ${t.dashboard.ofLessonsComplete(overall.total)}`}
        >
          <span className={styles.ringInner}>
            <strong>{overall.percent}%</strong>
          </span>
        </div>

        <div className={styles.heroText}>
          <p className={styles.heroEyebrow}>{t.progress.eyebrow}</p>
          <h1 id="progress-title" className={styles.heroTitle}>{t.progress.title}</h1>

          <dl className={styles.stats}>
            <div>
              <dt>📘 {t.progress.statLessons}</dt>
              <dd>{overall.completed}<span> / {overall.total}</span></dd>
            </div>
            <div>
              <dt>✅ {t.progress.statCheckpoint}</dt>
              <dd>{checkpointTotals.correct}<span> {t.progress.answered(checkpointTotals.answered)}</span></dd>
            </div>
            <div>
              <dt>✍️ {t.progress.statReflections}</dt>
              <dd>{weeksWithReflections.length}<span> {t.progress.ofWeeks(allWeeks.length)}</span></dd>
            </div>
          </dl>
        </div>
      </section>

      {/* ── By phase: one coloured card per phase ── */}
      <section className={shared.section} aria-labelledby="phase-heading">
        <h2 id="phase-heading" className={shared.sectionTitle}>{t.progress.byPhase}</h2>
        <ul className={styles.phaseGrid}>
          {phaseStats.map(({ phase, completed, total, percent }) => (
            <li key={phase.id}>
              <Link
                to={`/roadmap#${phase.id}`}
                className={`${styles.phaseCard} ${total > 0 && completed === total ? styles.phaseDone : ''}`}
                style={{ '--color': `var(--color-phase-${phase.number})`, '--fill': `${percent}%` }}
              >
                <span className={styles.phaseIcon} aria-hidden="true">{PHASE_ICONS[phase.number]}</span>
                <span className={styles.phaseLabel}>{t.common.phase(phase.number)}</span>
                <span className={styles.phaseName}>{phase.title}</span>
                <span className={styles.phaseBar} aria-hidden="true" />
                <span className={styles.phaseCount}>{completed}/{total} · {percent}%</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* ── Areas to review ── */}
      <section className={shared.section} aria-labelledby="review-heading">
        <h2 id="review-heading" className={shared.sectionTitle}>{t.progress.review}</h2>
        {reviewItems.length === 0 ? (
          <p className={styles.empty}><span aria-hidden="true">🎉</span> {t.progress.reviewEmpty}</p>
        ) : (
          <ul className={styles.reviewList}>
            {reviewItems.map((item) => (
              <li key={item.lesson.id}>
                <Link to={`/lessons/${item.lesson.id}#checkpoint`} className={styles.reviewCard}>
                  <span aria-hidden="true">🔁</span>
                  <span>
                    <strong>{item.lesson.title}</strong>
                    <span className={styles.reviewReason}>{item.reason}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* ── Completed lessons ── */}
      <section className={shared.section} aria-labelledby="completed-heading">
        <h2 id="completed-heading" className={shared.sectionTitle}>{t.progress.completed}</h2>
        {completedLessons.length === 0 ? (
          <p className={styles.empty}>
            {t.progress.completedEmpty} <Link to="/">{t.progress.startFromDashboard}</Link>
          </p>
        ) : (
          <ol className={styles.timeline}>
            {completedLessons.map((lesson) => (
              <li key={lesson.id} style={{ '--color': `var(--color-phase-${lesson.phase.number})` }}>
                <span className={styles.timelineDot} aria-hidden="true">✓</span>
                <Link to={`/lessons/${lesson.id}`} className={styles.timelineTitle}>{lesson.title}</Link>
                <span className={styles.timelineMeta}>
                  {t.common.phase(lesson.phase.number)} · {t.common.week(lesson.week.number)} · {formatDate(lesson.completedAt, language)}
                </span>
              </li>
            ))}
          </ol>
        )}
      </section>

      {/* ── Reflections ── */}
      <section className={shared.section} aria-labelledby="reflections-heading">
        <h2 id="reflections-heading" className={shared.sectionTitle}>{t.progress.reflections}</h2>
        {weeksWithReflections.length === 0 ? (
          <p className={styles.empty}>{t.progress.reflectionsEmpty}</p>
        ) : (
          <ul className={styles.reviewList}>
            {weeksWithReflections.map((week) => (
              <li key={week.id}>
                <Link to={`/weeks/${week.id}`} className={styles.reviewCard}>
                  <span aria-hidden="true">✍️</span>
                  <span>
                    <strong>{t.common.week(week.number)}: {week.title}</strong>
                    <span className={styles.reviewReason}>
                      {t.progress.lastEdited(formatDate(progress.reflections[week.id].updatedAt, language))}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* ── Storage note and reset ── */}
      <section className={`${shared.panel} ${styles.storage}`} aria-labelledby="storage-heading">
        <h2 id="storage-heading" className={styles.storageTitle}>{t.progress.storageTitle}</h2>
        <p className={shared.muted}>
          <InlineText text={t.progress.storageBody} />
        </p>
        <button type="button" className={styles.reset} onClick={handleReset}>
          {t.progress.reset}
        </button>
      </section>
    </div>
  );
}

/**
 * Lessons worth another look:
 *  - checkpoint has wrong answers, or
 *  - the lesson is marked complete but its checkpoint was skipped.
 */
function getReviewItems(writtenLessons, progress, questionsFor, t) {
  return writtenLessons.flatMap((lesson) => {
    const score = getCheckpointScore(questionsFor(lesson.id), progress.checkpointAnswers[lesson.id]);
    const isComplete = lesson.id in progress.completedLessons;

    if (score.answered > score.correct) {
      return [{ lesson, reason: t.progress.missed(score.answered - score.correct) }];
    }
    if (isComplete && score.answered < score.total) {
      return [{ lesson, reason: t.progress.checkpointNotFinished }];
    }
    return [];
  });
}

export default ProgressPage;
