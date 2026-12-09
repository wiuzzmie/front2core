// CODE BLOCK
// Shows a code sample with an optional caption and a Copy button.

import { useState } from 'react';
import { useLanguage } from '../../i18n/useLanguage.js';
import styles from './CodeBlock.module.css';

function CodeBlock({ code, language, caption }) {
  const [copied, setCopied] = useState(false);
  const { t } = useLanguage();

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000); // reset the label after 2 seconds
    } catch {
      // Clipboard can be blocked (e.g. non-HTTPS pages). Copying is optional.
    }
  }

  return (
    <figure className={styles.figure}>
      <div className={styles.header}>
        <span className={styles.language}>{language}</span>
        <button type="button" className={styles.copy} onClick={handleCopy}>
          {copied ? t.code.copied : t.code.copy}
        </button>
      </div>
      <pre className={styles.pre}>
        <code>{code}</code>
      </pre>
      {caption && <figcaption className={styles.caption}>{caption}</figcaption>}
    </figure>
  );
}

export default CodeBlock;
