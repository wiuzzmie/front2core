// KNOWLEDGE CHECKPOINT
// ---------------------------------------------------------------
// Multiple-choice questions with an explanation after each answer.
// Answers are saved in progress, so the result is still there after
// a page refresh. A wrong answer can be retried.

import { useId, useState } from 'react';
import { useLanguage } from '../../i18n/useLanguage.js';
import { useProgress } from '../../progress/useProgress.js';
import { getCheckpointScore } from '../../utils/progressStats.js';
import styles from './Checkpoint.module.css';

function Checkpoint({ lessonId, questions }) {
  const { progress, saveCheckpointAnswer, clearCheckpointAnswer } = useProgress();
  const { t } = useLanguage();
  const answers = progress.checkpointAnswers[lessonId] ?? {};
  const score = getCheckpointScore(questions, answers);

  return (
    <div>
      <p className={styles.intro}>{t.checkpoint.intro}</p>

      {questions.map((question, index) => (
        <CheckpointQuestion
          key={question.id}
          number={index + 1}
          question={question}
          savedAnswer={answers[question.id]}
          onCheck={(optionIndex) => saveCheckpointAnswer(lessonId, question.id, optionIndex)}
          onRetry={() => clearCheckpointAnswer(lessonId, question.id)}
        />
      ))}

      {score.answered === score.total && (
        <p className={styles.score} role="status">
          <strong>{t.checkpoint.score(score.correct, score.total)}</strong>
          {score.correct < score.total && ` ${t.checkpoint.retryHint}`}
        </p>
      )}
    </div>
  );
}

// One question. Kept in the same file because nothing else uses it.
function CheckpointQuestion({ number, question, savedAnswer, onCheck, onRetry }) {
  // `selected` = the option clicked but not yet checked (temporary, so local state).
  const [selected, setSelected] = useState(null);
  const { t } = useLanguage();
  const groupName = useId(); // unique name so radio groups don't interfere with each other

  const isChecked = savedAnswer !== undefined;
  const chosen = isChecked ? savedAnswer : selected;
  const isCorrect = isChecked && savedAnswer === question.correctIndex;

  function handleSubmit(event) {
    event.preventDefault(); // stop the browser from reloading the page
    if (selected !== null) onCheck(selected);
  }

  function handleRetry() {
    setSelected(null);
    onRetry();
  }

  function optionClass(index) {
    if (!isChecked) return styles.option;
    if (index === question.correctIndex) return `${styles.option} ${styles.correct}`;
    if (index === savedAnswer) return `${styles.option} ${styles.incorrect}`;
    return `${styles.option} ${styles.dimmed}`;
  }

  return (
    <form className={styles.question} onSubmit={handleSubmit}>
      <fieldset className={styles.fieldset} disabled={isChecked}>
        <legend className={styles.legend}>
          <span className={styles.number}>{t.checkpoint.question(number)}</span>
          {question.question}
        </legend>

        {question.options.map((option, index) => (
          <label key={index} className={optionClass(index)}>
            <input
              type="radio"
              name={groupName}
              value={index}
              checked={chosen === index}
              onChange={() => setSelected(index)}
            />
            <span>{option}</span>
          </label>
        ))}
      </fieldset>

      {!isChecked && (
        <button type="submit" className={styles.button} disabled={selected === null}>
          {t.checkpoint.check}
        </button>
      )}

      {isChecked && (
        <div className={`${styles.feedback} ${isCorrect ? styles.feedbackCorrect : styles.feedbackIncorrect}`} role="status">
          <p className={styles.feedbackTitle}>{isCorrect ? t.checkpoint.correct : t.checkpoint.incorrect}</p>
          <p>{question.explanation}</p>
          {!isCorrect && (
            <button type="button" className={styles.retry} onClick={handleRetry}>
              {t.checkpoint.retry}
            </button>
          )}
        </div>
      )}
    </form>
  );
}

export default Checkpoint;
