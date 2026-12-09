// CONTENT BLOCKS
// ---------------------------------------------------------------
// Turns an array of content blocks (from a lesson file) into UI.
//
//   [{ type: 'paragraph', text: '…' }, { type: 'code', … }]
//        ↓
//   <p>…</p> <CodeBlock … />
//
// Each block type has one small rendering function below. To support
// a new block type: add a case to renderBlock() AND a rule in
// content/validateContent.js.

import CodeBlock from './CodeBlock.jsx';
import { useLanguage } from '../../i18n/useLanguage.js';
import InlineText from './InlineText.jsx';
import styles from './ContentBlocks.module.css';

// `t` is the interface text for the current language (for callout labels).
function renderBlock(block, t) {
  switch (block.type) {
    case 'paragraph':
      return (
        <p className={styles.paragraph}>
          <InlineText text={block.text} />
        </p>
      );

    case 'heading':
      return (
        <h3 className={styles.heading}>
          <InlineText text={block.text} />
        </h3>
      );

    case 'list': {
      const ListTag = block.ordered ? 'ol' : 'ul';
      return (
        <ListTag className={styles.list}>
          {block.items.map((item, i) => (
            <li key={i}>
              <InlineText text={item} />
            </li>
          ))}
        </ListTag>
      );
    }

    case 'table':
      return (
        // The wrapper lets wide tables scroll sideways on small screens.
        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                {block.headers.map((header, headerIndex) => (
                  <th key={headerIndex} scope="col">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, rowIndex) => (
                <tr key={rowIndex}>
                  {row.map((cell, cellIndex) => (
                    <td key={cellIndex}>
                      <InlineText text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );

    case 'code':
      return <CodeBlock code={block.code} language={block.language} caption={block.caption} />;

    case 'flow':
      return (
        <figure className={styles.flow}>
          <ol className={styles.flowSteps}>
            {block.steps.map((step, i) => (
              <li key={i} className={styles.flowStep}>
                <span className={styles.flowNumber}>{i + 1}</span>
                <span>
                  <strong className={styles.flowLabel}>{step.label}</strong>
                  {step.detail && <span className={styles.flowDetail}>{step.detail}</span>}
                </span>
              </li>
            ))}
          </ol>
          {block.caption && <figcaption className={styles.caption}>{block.caption}</figcaption>}
        </figure>
      );

    case 'callout':
      return (
        <aside className={`${styles.callout} ${styles[block.variant]}`}>
          <p className={styles.calloutTitle}>{block.title ?? t.callouts[block.variant]}</p>
          <p>
            <InlineText text={block.text} />
          </p>
        </aside>
      );

    default:
      // Unknown types are caught by `npm run check:content`; render nothing here.
      return null;
  }
}

function ContentBlocks({ blocks }) {
  const { t } = useLanguage();

  return (
    <div className={styles.blocks}>
      {blocks.map((block, index) => (
        // Blocks never get reordered at runtime, so the index is a safe key here.
        <div key={index}>{renderBlock(block, t)}</div>
      ))}
    </div>
  );
}

export default ContentBlocks;
