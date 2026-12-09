// A small circle showing a lesson's state:
//   complete → filled with a tick
//   current  → accent ring (the learner's next step)
//   open     → plain ring (written, not started)
//   soon     → dashed ring (not written yet)

import { useLanguage } from '../../i18n/useLanguage.js';
import styles from './StatusIcon.module.css';

function StatusIcon({ status }) {
  const { t } = useLanguage();

  return (
    <span className={`${styles.icon} ${styles[status]}`} role="img" aria-label={t.status[status]}>
      {status === 'complete' && '✓'}
    </span>
  );
}

export default StatusIcon;
