import { useState } from 'react';
import { Check, Copy, Terminal } from 'lucide-react';
import type { CodeLanguage } from '../types/docs';

interface CodeBlockProps {
  code: string;
  language: CodeLanguage;
  title?: string;
  output?: string;
}

const KOFI_KEYWORDS = new Set([
  'var',
  'for',
  'if',
  'else',
  'break',
  'continue',
  'true',
  'false',
  'nil',
]);

const KOFI_TYPES = new Set(['int', 'flt', 'bln', 'stg', 'vector']);
const KOFI_BUILTINS = new Set(['printf', 'scanf', 'size', 'add', 'remove']);

function highlightLine(line: string, language: CodeLanguage) {
  if (language === 'bash' || language === 'powershell') {
    const trimmed = line.trimStart();
    if (trimmed.startsWith('#')) {
      return <span className="text-[#8a7564] italic">{line}</span>;
    }
    const tokens = line.split(/(\s+|"[^"]*"|'[^']*')/g);
    return tokens.map((token, idx) => {
      if (!token) return null;
      if (token.startsWith('"') || token.startsWith("'")) {
        return (
          <span key={idx} className="text-[#2a6f4e]">
            {token}
          </span>
        );
      }
      if (token.startsWith('-')) {
        return (
          <span key={idx} className="text-[#8f4c1c]">
            {token}
          </span>
        );
      }
      if (idx === 0 || (idx === 1 && tokens[0] === '')) {
        return (
          <span key={idx} className="font-semibold text-[#6b3410]">
            {token}
          </span>
        );
      }
      return <span key={idx}>{token}</span>;
    });
  }

  if (language === 'kofi') {
    const tokenRegex = /("(?:\\.|[^"])*"|\b\d+(?:\.\d+)?\b|\b[A-Za-z_][A-Za-z0-9_]*\b)/g;
    const parts: React.ReactNode[] = [];
    let lastIndex = 0;
    let match: RegExpExecArray | null;

    while ((match = tokenRegex.exec(line)) !== null) {
      if (match.index > lastIndex) {
        parts.push(line.slice(lastIndex, match.index));
      }
      const token = match[0];
      if (token.startsWith('"')) {
        parts.push(
          <span key={match.index} className="text-[#236b4b]">
            {token}
          </span>,
        );
      } else if (/^\d/.test(token)) {
        parts.push(
          <span key={match.index} className="text-[#9e4716] font-medium">
            {token}
          </span>,
        );
      } else if (KOFI_KEYWORDS.has(token)) {
        parts.push(
          <span key={match.index} className="text-[#93331e] font-semibold">
            {token}
          </span>,
        );
      } else if (KOFI_TYPES.has(token)) {
        parts.push(
          <span key={match.index} className="text-[#1f5c8a] font-medium">
            {token}
          </span>,
        );
      } else if (KOFI_BUILTINS.has(token)) {
        parts.push(
          <span key={match.index} className="text-[#7c4d12] font-semibold">
            {token}
          </span>,
        );
      } else {
        parts.push(token);
      }
      lastIndex = match.index + token.length;
    }

    if (lastIndex < line.length) {
      parts.push(line.slice(lastIndex));
    }
    return parts;
  }

  return line;
}

export function CodeBlock({ code, language, title, output }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const lines = code.split('\n');

  return (
    <div className="my-4 overflow-hidden rounded-xl border border-base-300 bg-[#faf5ec]">
      <div className="flex items-center justify-between border-b border-base-300/80 bg-[#f3eadb] px-4 py-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className="inline-flex items-center rounded-md bg-white/80 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[#7c4d25] border border-base-300">
            {language}
          </span>
          {title && (
            <span className="truncate text-xs font-medium text-base-content/80">
              {title}
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy code to clipboard"
          className="btn btn-xs btn-ghost gap-1.5 text-base-content/75 hover:bg-white/80 hover:text-base-content"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-success" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      <div className="overflow-x-auto p-4 text-[13.5px] leading-6 text-[#2b1a12]">
        <pre className="m-0">
          <code>
            {lines.map((line, idx) => (
              <div key={idx} className="table-row">
                <span className="table-cell select-none pr-4 text-right text-xs text-base-content/35">
                  {idx + 1}
                </span>
                <span className="table-cell whitespace-pre">{highlightLine(line, language)}</span>
              </div>
            ))}
          </code>
        </pre>
      </div>

      {output && (
        <div className="border-t border-base-300/80 bg-white/80 px-4 py-3">
          <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-base-content/60">
            <Terminal className="h-3.5 w-3.5 text-primary" />
            <span>Output</span>
          </div>
          <pre className="m-0 overflow-x-auto text-xs leading-5 text-base-content/85">
            <code>{output}</code>
          </pre>
        </div>
      )}
    </div>
  );
}
