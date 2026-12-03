import { useState, type ReactNode } from 'react';
import { Check, Copy } from 'lucide-react';

interface AiMessageRendererProps {
  content: string;
}

function renderInlineFormatting(text: string): ReactNode[] {
  const parts: ReactNode[] = [];
  const tokenRegex = /(`[^`]+`|\*\*[^*]+\*\*)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let keyIdx = 0;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    const token = match[0];
    if (token.startsWith('`') && token.endsWith('`')) {
      parts.push(
        <code
          key={`c-${keyIdx++}`}
          className="rounded bg-[var(--bg-surface)] px-1.5 py-0.5 font-mono text-[0.85em] text-[#FF8C00]"
        >
          {token.slice(1, -1)}
        </code>
      );
    } else if (token.startsWith('**') && token.endsWith('**')) {
      parts.push(
        <strong key={`b-${keyIdx++}`} className="font-semibold text-[var(--text-primary)]">
          {token.slice(2, -2)}
        </strong>
      );
    }
    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return parts;
}

function CodeBlock({ language, code }: { language: string; code: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // clipboard unavailable
    }
  };

  return (
    <div className="my-2.5 overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[#0B0F17]">
      <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-3 py-1.5 text-[11px] text-slate-400">
        <span className="font-mono uppercase">{language || 'code'}</span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[11px] text-slate-300 transition hover:bg-white/10 hover:text-white"
        >
          {copied ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <pre className="overflow-x-auto p-3 font-mono text-xs leading-relaxed text-slate-100">
        <code>{code}</code>
      </pre>
    </div>
  );
}

function renderTextBlock(block: string, blockKey: string): ReactNode {
  const lines = block.split('\n');
  const elements: ReactNode[] = [];
  let listItems: { ordered: boolean; text: string }[] = [];

  const flushList = (idx: number) => {
    if (listItems.length === 0) return;
    const isOrdered = listItems[0].ordered;
    const Tag = isOrdered ? 'ol' : 'ul';
    elements.push(
      <Tag
        key={`${blockKey}-list-${idx}`}
        className={`my-1.5 space-y-1 pl-5 ${isOrdered ? 'list-decimal' : 'list-disc'}`}
      >
        {listItems.map((item, i) => (
          <li key={i} className="leading-relaxed">
            {renderInlineFormatting(item.text)}
          </li>
        ))}
      </Tag>
    );
    listItems = [];
  };

  lines.forEach((rawLine, idx) => {
    const line = rawLine.trimEnd();
    const bulletMatch = line.match(/^\s*[-*•]\s+(.+)$/);
    const orderedMatch = line.match(/^\s*\d+\.\s+(.+)$/);

    if (bulletMatch) {
      if (listItems.length > 0 && listItems[0].ordered) flushList(idx);
      listItems.push({ ordered: false, text: bulletMatch[1] });
      return;
    }

    if (orderedMatch) {
      if (listItems.length > 0 && !listItems[0].ordered) flushList(idx);
      listItems.push({ ordered: true, text: orderedMatch[1] });
      return;
    }

    flushList(idx);

    if (!line.trim()) {
      return;
    }

    const headingMatch = line.match(/^#{1,3}\s+(.+)$/);
    if (headingMatch) {
      elements.push(
        <h4
          key={`${blockKey}-h-${idx}`}
          className="mt-2 mb-1 text-sm font-bold text-[var(--text-primary)]"
        >
          {renderInlineFormatting(headingMatch[1])}
        </h4>
      );
      return;
    }

    elements.push(
      <p key={`${blockKey}-p-${idx}`} className="my-1 leading-relaxed">
        {renderInlineFormatting(line)}
      </p>
    );
  });

  flushList(lines.length);
  return <div key={blockKey}>{elements}</div>;
}

export function AiMessageRenderer({ content }: AiMessageRendererProps) {
  const segments: Array<{ type: 'text' | 'code'; content: string; lang?: string }> = [];
  const fenceRegex = /```([a-zA-Z0-9+#_-]*)\n([\s\S]*?)```/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = fenceRegex.exec(content)) !== null) {
    if (match.index > lastIndex) {
      segments.push({ type: 'text', content: content.slice(lastIndex, match.index) });
    }
    segments.push({
      type: 'code',
      lang: match[1] || 'code',
      content: match[2].replace(/\n$/, ''),
    });
    lastIndex = fenceRegex.lastIndex;
  }

  if (lastIndex < content.length) {
    segments.push({ type: 'text', content: content.slice(lastIndex) });
  }

  if (segments.length === 0) {
    return <p className="whitespace-pre-wrap leading-relaxed">{content}</p>;
  }

  return (
    <div className="space-y-1.5 text-sm">
      {segments.map((seg, idx) =>
        seg.type === 'code' ? (
          <CodeBlock key={`code-${idx}`} language={seg.lang || 'code'} code={seg.content} />
        ) : (
          renderTextBlock(seg.content, `txt-${idx}`)
        )
      )}
    </div>
  );
}
