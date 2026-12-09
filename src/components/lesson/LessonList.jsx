// LESSON LIST
// A list of lessons with their status. Used on the Dashboard, the Week
// page and the lesson sidebar, so the lists look and behave the same.
//
// Props:
//   lessons         - lessons from getAllLessons() / getLessonsForWeek()
//   activeLessonId  - optional: highlight the lesson currently open
//   compact         - optional: smaller version for the sidebar

import { Link } from 'react-router';
import StatusIcon from '../ui/StatusIcon.jsx';
import { getAllLessons } from '../../content/index.js';
import { useLanguage } from '../../i18n/useLanguage.js';
import { useProgress } from '../../progress/useProgress.js';
import { getCurrentLesson, getLessonStatus } from '../../utils/progressStats.js';
import styles from './LessonList.module.css';

function LessonList({ lessons, activeLessonId, compact = false }) {
  const { progress } = useProgress();
  const { t } = useLanguage();
  const currentLesson = getCurrentLesson(getAllLessons(), progress.completedLessons);

  return (
    <ol className={`${styles.list} ${compact ? styles.compact : ''}`}>
      {lessons.map((lesson) => {
        const status = getLessonStatus(lesson, progress.completedLessons, currentLesson?.id);
        const isActive = lesson.id === activeLessonId;

        return (
          <li key={lesson.id} className={`${styles.item} ${isActive ? styles.active : ''}`}>
            <StatusIcon status={status} />

            <span className={styles.text}>
              {lesson.hasContent ? (
                <Link
                  to={`/lessons/${lesson.id}`}
                  className={styles.title}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {lesson.title}
                </Link>
              ) : (
                <span className={`${styles.title} ${styles.disabled}`}>{lesson.title}</span>
              )}

              {!compact && (
                <span className={styles.meta}>
                  {lesson.hasContent ? t.common.minutes(lesson.estimatedMinutes) : t.common.comingSoon}
                  {status === 'current' && <span className={styles.upNext}> · {t.common.upNext}</span>}
                </span>
              )}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

export default LessonList;
