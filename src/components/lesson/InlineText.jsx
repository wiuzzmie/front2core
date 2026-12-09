// INLINE TEXT
// Turns content text into React elements, supporting two formats:
//   **bold**  →  <strong>bold</strong>
//   `code`    →  <code>code</code>
//
// Why not use dangerouslySetInnerHTML with HTML strings? Building real
// React elements is safer (no risk of injecting HTML) and keeps the
// content files simple to write.

const INLINE_PATTERN = /(\*\*[^*]+\*\*|`[^`]+`)/g;

function InlineText({ text }) {
  // split() with a capturing group keeps the matches in the result:
  // 'A **b** c'  →  ['A ', '**b**', ' c']
  const parts = text.split(INLINE_PATTERN);

  return parts.map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={index}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return <code key={index}>{part.slice(1, -1)}</code>;
    }
    return part; // plain text
  });
}

export default InlineText;
