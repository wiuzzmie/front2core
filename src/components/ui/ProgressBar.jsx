// A thin horizontal bar showing a percentage.
// `color` is optional, e.g. 'var(--color-phase-2)'.

import styles from './ProgressBar.module.css';

function ProgressBar({ percent, label, color }) {
  return (
    <div
      className={styles.track}
      role="progressbar"
      aria-valuenow={percent}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label}
    >
      <div
        className={styles.fill}
        style={{ width: `${percent}%`, background: color }}
      />
    </div>
  );
}

export default ProgressBar;
