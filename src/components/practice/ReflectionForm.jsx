// WEEKLY REFLECTION
// One text box per reflection prompt of the week. Saved automatically.

import { useId } from 'react';
import { formatDate } from '../../i18n/languages.js';
import { useLanguage } from '../../i18n/useLanguage.js';
import { useProgress } from '../../progress/useProgress.js';
import styles from './practice.module.css';

function ReflectionForm({ week }) {
  const { progress, saveReflection } = useProgress();
  const { t, language } = useLanguage();
  const baseId = useId();
  const reflection = progress.reflections[week.id];

  return (
    <div>
      {week.reflectionPrompts.map((prompt, index) => {
        const id = `${baseId}-${index}`;
        return (
          <div key={index} className={styles.reflection}>
            <label htmlFor={id} className={styles.prompt}>
              {prompt}
            </label>
            <textarea
              id={id}
              className={styles.textarea}
              rows={4}
              value={reflection?.answers?.[index] ?? ''}
              onChange={(event) => saveReflection(week.id, index, event.target.value)}
            />
          </div>
        );
      })}

      <p className={styles.hint}>
        {reflection?.updatedAt
          ? t.reflection.savedAt(formatDate(reflection.updatedAt, language))
          : t.reflection.savedHint}
      </p>
    </div>
  );
}

export default ReflectionForm;
