import { Fragment } from "react";

const INLINE_TOKEN_RE =
  /(\[[^\]]+\]\(https?:\/\/[^\s)]+\)|`[^`]+`|\*\*[^*]+\*\*|https?:\/\/[^\s<>()]+|[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/g;

function renderInlineTokens(text, keyPrefix) {
  const parts = [];
  let lastIndex = 0;
  let match;

  INLINE_TOKEN_RE.lastIndex = 0;
  while ((match = INLINE_TOKEN_RE.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(
        <Fragment key={`${keyPrefix}-t-${lastIndex}`}>
          {text.slice(lastIndex, match.index)}
        </Fragment>
      );
    }

    const token = match[0];
    const tokenKey = `${keyPrefix}-m-${match.index}`;

    if (token.startsWith("[") && token.includes("](")) {
      const splitIdx = token.indexOf("](");
      const label = token.slice(1, splitIdx);
      const url = token.slice(splitIdx + 2, -1);
      parts.push(
        <a
          key={tokenKey}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="editorial-link break-words"
        >
          {label}
        </a>
      );
    } else if (token.startsWith("**") && token.endsWith("**")) {
      parts.push(
        <strong key={tokenKey} className="font-semibold theme-text">
          {token.slice(2, -2)}
        </strong>
      );
    } else if (token.startsWith("`") && token.endsWith("`")) {
      parts.push(
        <code
          key={tokenKey}
          className="font-mono-meta text-[0.85em] px-1 py-0.5 rounded bg-[var(--color-bg-elevated)] border border-[var(--color-border)]"
        >
          {token.slice(1, -1)}
        </code>
      );
    } else if (token.startsWith("http://") || token.startsWith("https://")) {
      const cleaned = token.replace(/[.,;:!?)]+$/, "");
      const trailing = token.slice(cleaned.length);
      parts.push(
        <Fragment key={tokenKey}>
          <a
            href={cleaned}
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-link break-all"
          >
            {cleaned}
          </a>
          {trailing}
        </Fragment>
      );
    } else if (token.includes("@")) {
      parts.push(
        <a
          key={tokenKey}
          href={`mailto:${token}`}
          className="editorial-link break-all"
        >
          {token}
        </a>
      );
    } else {
      parts.push(<Fragment key={tokenKey}>{token}</Fragment>);
    }

    lastIndex = INLINE_TOKEN_RE.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(
      <Fragment key={`${keyPrefix}-end`}>{text.slice(lastIndex)}</Fragment>
    );
  }

  return parts;
}

/**
 * Safely renders plain/markdown-like chat text into React elements without HTML injection.
 */
const ChatMessageText = ({ content }) => {
  const blocks = String(content || "")
    .trim()
    .split(/\n{2,}/);

  return (
    <div className="space-y-2.5 text-[13.5px] leading-relaxed break-words">
      {blocks.map((block, blockIdx) => {
        const lines = block
          .split("\n")
          .map((l) => l.trimEnd())
          .filter(Boolean);

        const isBulletList =
          lines.length > 0 && lines.every((l) => /^[-*•]\s+/.test(l));
        const isNumberedList =
          lines.length > 0 && lines.every((l) => /^\d+\.\s+/.test(l));

        if (isBulletList) {
          return (
            <ul key={blockIdx} className="space-y-1.5 pl-4 list-disc">
              {lines.map((line, lineIdx) => (
                <li key={lineIdx} className="theme-text-muted">
                  {renderInlineTokens(
                    line.replace(/^[-*•]\s+/, ""),
                    `${blockIdx}-${lineIdx}`
                  )}
                </li>
              ))}
            </ul>
          );
        }

        if (isNumberedList) {
          return (
            <ol key={blockIdx} className="space-y-1.5 pl-4 list-decimal">
              {lines.map((line, lineIdx) => (
                <li key={lineIdx} className="theme-text-muted">
                  {renderInlineTokens(
                    line.replace(/^\d+\.\s+/, ""),
                    `${blockIdx}-${lineIdx}`
                  )}
                </li>
              ))}
            </ol>
          );
        }

        return (
          <p key={blockIdx} className="whitespace-pre-line">
            {renderInlineTokens(block, `p-${blockIdx}`)}
          </p>
        );
      })}
    </div>
  );
};

export default ChatMessageText;
