// SCENARIO EXERCISE
// Shows a realistic scenario, a few tasks, a place to write an answer
// (saved automatically), and a suggested answer the learner can reveal
// after trying it themselves.

import { useId, useState } from 'react';
import ContentBlocks from '../lesson/ContentBlocks.jsx';
import InlineText from '../lesson/InlineText.jsx';
import { useLanguage } from '../../i18n/useLanguage.js';
import { useProgress } from '../../progress/useProgress.js';
import styles from './practice.module.css';

function ScenarioExercise({ lessonId, exercise }) {
  const { progress, saveExerciseNote } = useProgress();
  const { t } = useLanguage();
  const [showGuidance, setShowGuidance] = useState(false);
  const textareaId = useId();

  const note = progress.exerciseNotes[lessonId] ?? '';

  return (
    <div>
      <div className={styles.scenario}>
        <p className={styles.label}>{t.exercise.scenario}</p>
        <ContentBlocks blocks={exercise.scenario} />
      </div>

      <p className={styles.label}>{t.exercise.tasks}</p>
      <ol className={styles.tasks}>
        {exercise.tasks.map((task, i) => (
          <li key={i}>
            <InlineText text={task} />
          </li>
        ))}
      </ol>

      <label htmlFor={textareaId} className={styles.label}>
        {t.exercise.answer}
      </label>
      {/* A "controlled" textarea: its value always comes from React state. */}
      <textarea
        id={textareaId}
        className={styles.textarea}
        rows={6}
        value={note}
        onChange={(event) => saveExerciseNote(lessonId, event.target.value)}
        placeholder={t.exercise.placeholder}
      />
      <p className={styles.hint}>{t.exercise.saved}</p>

      <button
        type="button"
        className={styles.secondaryButton}
        onClick={() => setShowGuidance((current) => !current)}
        aria-expanded={showGuidance}
      >
        {showGuidance ? t.exercise.hide : t.exercise.show}
      </button>

      {showGuidance && (
        <div className={styles.guidance}>
          <p className={styles.label}>{t.exercise.suggested}</p>
          <ContentBlocks blocks={exercise.guidance} />
        </div>
      )}
    </div>
  );
}

export default ScenarioExercise;
