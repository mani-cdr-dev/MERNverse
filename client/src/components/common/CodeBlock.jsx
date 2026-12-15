import { useState } from 'react';
import { Check, Copy, Terminal } from 'lucide-react';
import styles from './CodeBlock.module.css';

/**
 * Lightweight, accessible CodeBlock component for Milestone 1.
 * Displays language label, optional filename, copy-to-clipboard action,
 * optional line numbers, and safe horizontal scrolling on small screens.
 */
export function CodeBlock({
  code = '',
  language = 'text',
  filename,
  showLineNumbers = true,
}) {
  const [copied, setCopied] = useState(false);

  const normalizedCode = code.trimEnd();
  const lines = normalizedCode.split('\n');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(normalizedCode);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback for environments where Clipboard API is restricted
      setCopied(false);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.meta}>
          <Terminal size={14} className={styles.icon} aria-hidden="true" />
          <span className={styles.language}>{language.toUpperCase()}</span>
          {filename && <span className={styles.filename}>{filename}</span>}
        </div>
        <button
          type="button"
          className={styles.copyBtn}
          onClick={handleCopy}
          aria-label={`Copy ${language} code to clipboard`}
        >
          {copied ? (
            <>
              <Check size={14} className={styles.copiedIcon} aria-hidden="true" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy size={14} aria-hidden="true" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      <div className={styles.scrollArea} tabIndex={0}>
        <pre className={styles.pre}>
          <code className={styles.code}>
            {lines.map((line, index) => (
              <div key={index} className={styles.line}>
                {showLineNumbers && (
                  <span className={styles.lineNumber} aria-hidden="true">
                    {index + 1}
                  </span>
                )}
                <span className={styles.lineText}>{line || ' '}</span>
              </div>
            ))}
          </code>
        </pre>
      </div>
    </div>
  );
}
