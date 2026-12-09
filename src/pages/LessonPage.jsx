// LESSON PAGE  (/lessons/:lessonId)
// ---------------------------------------------------------------
// Layout on wide screens:  [ week sidebar ] [ lesson article ]
// On smaller screens the sidebar is hidden.
//
// The lesson is shown ONE STEP AT A TIME (8 steps), instead of one long
// page, so it feels lighter to read. The current step is kept in the
// URL hash (e.g. #how-it-works) so a link or a reload opens the same step.

import { useRef, useState } from 'react';
import { Link, useParams } from 'react-router';
import { getAdjacentLessons, getAllLessons, getLessonById, getLessonsForWeek } from '../content/index.js';
import { formatDate } from '../i18n/languages.js';
import { useLanguage } from '../i18n/useLanguage.js';
import { useProgress } from '../progress/useProgress.js';
import ContentBlocks from '../components/lesson/ContentBlocks.jsx';
import LessonList from '../components/lesson/LessonList.jsx';
import { LESSON_SECTIONS } from '../components/lesson/lessonSections.js';
import Checkpoint from '../components/practice/Checkpoint.jsx';
import ScenarioExercise from '../components/practice/ScenarioExercise.jsx';
import NotFoundPage from './NotFoundPage.jsx';
import shared from './pages.module.css';
import styles from './LessonPage.module.css';

function LessonPage() {
  const { lessonId } = useParams(); // the ":lessonId" part of the URL
  const { t, language } = useLanguage();
  const lesson = getLessonById(lessonId, language);

  if (!lesson) return <NotFoundPage />;

  const { week, phase, content } = lesson;
  const weekLessons = getLessonsForWeek(week.id, language);
  const isFallback = content && lesson.contentLanguage !== language;

  return (
    // --phase: this phase's colour, used by the CSS of the header, stepper and diagrams
    <div className={styles.layout} style={{ '--phase': `var(--color-phase-${phase.number})` }}>
      <title>{`${lesson.title} · Front2Core`}</title>

      {/* ── Left: other lessons this week ── */}
      <aside className={styles.sidebar} aria-label={t.lesson.weekLessons(week.number)}>
        <Link to={`/weeks/${week.id}`} className={styles.sidebarTitle}>
          {t.common.week(week.number)} · {week.title}
        </Link>
        <LessonList lessons={weekLessons} activeLessonId={lesson.id} compact />
      </aside>

      {/* ── Middle: the lesson ──
          key={lesson.id} tells React this is a NEW article when the lesson
          changes, so local state (e.g. "show suggested answer") resets.
          lang={…} tells the browser which language the text is in. */}
      <article key={lesson.id} className={styles.article} lang={content ? lesson.contentLanguage : language}>
        <header className={styles.header}>
          <p className={shared.eyebrow}>
            <Link to="/roadmap">{t.common.phase(phase.number)}</Link>
            {' · '}
            <Link to={`/weeks/${week.id}`}>{t.common.week(week.number)}</Link>
            {' · '}
            {t.lesson.lessonOf(lesson.positionInWeek, weekLessons.length)}
          </p>
          <h1 className={styles.title}>{lesson.title}</h1>

          {content && (
            <>
              <p className={styles.meta}>
                {t.lesson.minRead(content.estimatedMinutes)}
                {content.status === 'draft' && <span className={styles.draft}>{t.common.draft}</span>}
              </p>
              {isFallback && (
                <p className={styles.fallback} lang={language}>
                  {t.lesson.notTranslated}
                </p>
              )}
              <p className={shared.lead}>{content.summary}</p>
            </>
          )}
        </header>

        {content ? (
          <LessonBody lesson={lesson} />
        ) : (
          <>
            <ComingSoon week={week} />
            <LessonPager lessonId={lesson.id} />
          </>
        )}
      </article>
    </div>
  );
}

// The 8 sections, shown one at a time, with a stepper on top and
// Back / Next buttons below. The last step also shows the completion box.
function LessonBody({ lesson }) {
  const { t } = useLanguage();
  const { content } = lesson;
  const topRef = useRef(null);

  // Start at the step named in the URL hash, if any (lazy initial state).
  const [step, setStep] = useState(() => {
    const index = LESSON_SECTIONS.findIndex((s) => `#${s.id}` === window.location.hash);
    return index === -1 ? 0 : index;
  });

  const section = LESSON_SECTIONS[step];
  const isLast = step === LESSON_SECTIONS.length - 1;

  function goTo(index) {
    setStep(index);
    // replaceState updates the URL without adding a history entry for every step
    window.history.replaceState(null, '', `#${LESSON_SECTIONS[index].id}`);
    topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function renderSectionContent() {
    if (section.key) return <ContentBlocks blocks={content.sections[section.key]} />;
    if (section.id === 'exercise') return <ScenarioExercise lessonId={lesson.id} exercise={content.exercise} />;
    if (section.id === 'checkpoint') return <Checkpoint lessonId={lesson.id} questions={content.checkpoint} />;
    if (section.id === 'references') return <References references={content.references} />;
    return null;
  }

  return (
    <>
      <nav ref={topRef} className={styles.stepper} aria-label={t.lesson.stepsLabel}>
        <ol>
          {LESSON_SECTIONS.map((s, index) => (
            <li key={s.id}>
              <button
                type="button"
                onClick={() => goTo(index)}
                className={`${styles.stepButton} ${index < step ? styles.stepDone : ''}`}
                aria-current={index === step ? 'step' : undefined}
                title={t.lessonSections[s.id]}
              >
                <span aria-hidden="true">{s.icon}</span>
                <span className={styles.visuallyHidden}>{t.lessonSections[s.id]}</span>
              </button>
            </li>
          ))}
        </ol>
        <div className={styles.stepTrack} aria-hidden="true">
          <div style={{ width: `${((step + 1) / LESSON_SECTIONS.length) * 100}%` }} />
        </div>
      </nav>

      {/* key={section.id}: a fresh section element each step, so the fade-in animation replays */}
      <section key={section.id} id={section.id} className={styles.section} aria-labelledby={`${section.id}-heading`}>
        <p className={styles.stepCount}>{t.lesson.stepOf(step + 1, LESSON_SECTIONS.length)}</p>
        <h2 id={`${section.id}-heading`} className={styles.sectionTitle}>
          <span className={styles.sectionIcon} aria-hidden="true">{section.icon}</span>
          {t.lessonSections[section.id]}
        </h2>
        {renderSectionContent()}
      </section>

      <div className={styles.stepNav}>
        {step > 0 ? (
          <button type="button" className={shared.secondaryButton} onClick={() => goTo(step - 1)}>
            ← {t.lesson.previousStep}
          </button>
        ) : <span />}
        {!isLast && (
          <button type="button" className={shared.primaryButton} onClick={() => goTo(step + 1)}>
            {t.lesson.nextStep}: {t.lessonSections[LESSON_SECTIONS[step + 1].id]} →
          </button>
        )}
      </div>

      {isLast && (
        <>
          <CompletionBox lessonId={lesson.id} />
          <LessonPager lessonId={lesson.id} />
        </>
      )}
    </>
  );
}

function References({ references }) {
  return (
    <ul className={styles.references}>
      {references.map((ref) => (
        <li key={ref.url}>
          {/* rel="noopener noreferrer" is a security best practice for target="_blank".
              lang="en": the linked pages and their titles are in English. */}
          <a href={ref.url} target="_blank" rel="noopener noreferrer" lang="en">
            {ref.title} ↗
          </a>
          <span className={styles.refSource}>{ref.source}</span>
          {ref.description && <p className={styles.refDescription}>{ref.description}</p>}
        </li>
      ))}
    </ul>
  );
}

function CompletionBox({ lessonId }) {
  const { progress, isLessonComplete, markLessonComplete, markLessonIncomplete } = useProgress();
  const { t, language } = useLanguage();
  const [justCompleted, setJustCompleted] = useState(false); // show the celebration only right after clicking
  const completedAt = progress.completedLessons[lessonId];

  if (isLessonComplete(lessonId)) {
    const done = Object.keys(progress.completedLessons).length;
    const total = getAllLessons(language).length;

    return (
      <div className={`${styles.completion} ${styles.completionDone} ${justCompleted ? styles.celebrate : ''}`}>
        {justCompleted && <span className={styles.confetti} aria-hidden="true">🎉</span>}
        <p>
          <strong>{t.lesson.completed}</strong>
          <span className={shared.muted}> · {formatDate(completedAt, language)}</span>
          {justCompleted && <span className={styles.celebrateText} role="status">{t.lesson.celebrate(done, total)}</span>}
        </p>
        <button type="button" className={styles.undo} onClick={() => { setJustCompleted(false); markLessonIncomplete(lessonId); }}>
          {t.lesson.markIncomplete}
        </button>
      </div>
    );
  }

  return (
    <div className={styles.completion}>
      <p>
        <strong>{t.lesson.finishedTitle}</strong>
        <span className={shared.muted}> {t.lesson.finishedHint}</span>
      </p>
      <button type="button" className={shared.primaryButton} onClick={() => { setJustCompleted(true); markLessonComplete(lessonId); }}>
        {t.lesson.markComplete}
      </button>
    </div>
  );
}

function ComingSoon({ week }) {
  const { t } = useLanguage();

  return (
    <div className={shared.panel}>
      <p>
        <strong>{t.lesson.comingSoonTitle}</strong>
      </p>
      <p className={shared.muted}>{t.lesson.comingSoonBody}</p>
      <p style={{ marginTop: 'var(--space-4)' }}>
        <Link to={`/weeks/${week.id}`} className={shared.secondaryButton}>
          {t.lesson.goToWeek(week.number)}
        </Link>
      </p>
    </div>
  );
}

function LessonPager({ lessonId }) {
  const { t, language } = useLanguage();
  const { previous, next } = getAdjacentLessons(lessonId, language);

  return (
    <nav className={shared.pager} aria-label={t.lesson.pagerLabel}>
      {previous && (
        <Link to={`/lessons/${previous.id}`} className={shared.pagerLink}>
          <span>{t.lesson.previous}</span>
          <strong>{previous.title}</strong>
        </Link>
      )}
      {next && (
        <Link to={`/lessons/${next.id}`} className={`${shared.pagerLink} ${next.hasContent ? '' : shared.pagerDisabled}`}>
          <span>{next.hasContent ? t.lesson.next : t.lesson.nextComingSoon}</span>
          <strong>{next.title}</strong>
        </Link>
      )}
    </nav>
  );
}

export default LessonPage;
