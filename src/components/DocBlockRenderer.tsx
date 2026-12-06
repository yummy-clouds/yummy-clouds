import { useState } from 'react';
import { Info, Lightbulb, Sparkles } from 'lucide-react';
import type { DocBlock } from '../types/docs';
import { CodeBlock } from './CodeBlock';

interface DocBlockRendererProps {
  block: DocBlock;
}

function renderInlineCode(text: string) {
  const parts = text.split(/(`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <code
          key={idx}
          className="mx-0.5 rounded-md border border-base-300 bg-[#f5ede0] px-1.5 py-0.5 text-[0.875em] font-medium text-[#7e3b14]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

function OSTabsBlock({
  title,
  tabs,
}: Extract<DocBlock, { type: 'os-tabs' }>) {
  const [activeId, setActiveId] = useState(tabs[0]?.id ?? '');
  const activeTab = tabs.find((tab) => tab.id === activeId) ?? tabs[0];

  if (!activeTab) return null;

  return (
    <div className="my-4 rounded-xl border border-base-300 bg-white p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        {title && (
          <span className="text-sm font-semibold text-base-content">{title}</span>
        )}
        <div role="tablist" className="tabs tabs-box bg-base-200 p-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={tab.id === activeTab.id}
              onClick={() => setActiveId(tab.id)}
              className={`tab tab-sm rounded-lg font-medium transition-colors ${
                tab.id === activeTab.id
                  ? 'tab-active bg-white text-primary shadow-xs'
                  : 'text-base-content/70 hover:text-base-content'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <CodeBlock code={activeTab.code} language={activeTab.language} />

      {activeTab.note && (
        <p className="mt-2 text-xs text-base-content/70">{activeTab.note}</p>
      )}
    </div>
  );
}

export function DocBlockRenderer({ block }: DocBlockRendererProps) {
  switch (block.type) {
    case 'paragraph':
      return (
        <p className="my-3 text-[15px] leading-7 text-base-content/85">
          {renderInlineCode(block.text)}
        </p>
      );

    case 'code':
      return (
        <CodeBlock
          code={block.code}
          language={block.language}
          title={block.title}
          output={block.output}
        />
      );

    case 'os-tabs':
      return <OSTabsBlock type="os-tabs" title={block.title} tabs={block.tabs} />;

    case 'table':
      return (
        <div className="my-4 overflow-x-auto rounded-xl border border-base-300 bg-white">
          <table className="table table-sm w-full">
            <thead className="bg-base-200/75 text-xs uppercase tracking-wider text-base-content/70">
              <tr>
                {block.columns.map((column) => (
                  <th key={column} className="py-3 font-semibold">
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, rIdx) => (
                <tr key={rIdx} className="border-t border-base-300/60 hover:bg-base-200/35">
                  {row.cells.map((cell, cIdx) => {
                    const isCode = row.codeColumns?.includes(cIdx);
                    return (
                      <td key={cIdx} className="py-3 align-top text-sm">
                        {isCode ? (
                          <code className="rounded-md border border-base-300 bg-[#f7f0e4] px-2 py-0.5 text-xs font-medium text-[#7e3b14]">
                            {cell}
                          </code>
                        ) : (
                          <span className="text-base-content/85">{cell}</span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );

    case 'cards':
      return (
        <div className="my-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {block.items.map((item) => (
            <div
              key={item.title}
              className="flex flex-col justify-between rounded-xl border border-base-300 bg-white p-4 transition-colors hover:border-primary/40"
            >
              <div>
                <div className="mb-2 flex items-center justify-between gap-2">
                  <h4 className="font-semibold text-sm text-base-content">
                    {item.title}
                  </h4>
                  {item.badge && (
                    <span className="badge badge-sm border-base-300 bg-base-200 text-[11px] font-medium text-base-content/80">
                      {item.badge}
                    </span>
                  )}
                </div>
                <p className="text-xs leading-5 text-base-content/75">
                  {item.description}
                </p>
              </div>
              {item.code && (
                <div className="mt-3 rounded-lg border border-base-300/80 bg-[#faf5ec] px-3 py-2">
                  <code className="text-xs font-medium text-[#7e3b14] break-all">
                    {item.code}
                  </code>
                </div>
              )}
            </div>
          ))}
        </div>
      );

    case 'list':
      return (
        <div className="my-4 space-y-2.5">
          {block.items.map((item) => (
            <div
              key={item.label}
              className="flex flex-col gap-1.5 rounded-xl border border-base-300 bg-white px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <div className="text-sm font-semibold text-base-content">
                  {item.label}
                </div>
                <div className="text-xs leading-5 text-base-content/75">
                  {item.description}
                </div>
              </div>
              {item.code && (
                <code className="shrink-0 rounded-lg border border-base-300 bg-[#faf5ec] px-2.5 py-1 text-xs font-medium text-[#7e3b14]">
                  {item.code}
                </code>
              )}
            </div>
          ))}
        </div>
      );

    case 'callout': {
      const Icon =
        block.variant === 'tip'
          ? Lightbulb
          : block.variant === 'info'
            ? Info
            : Sparkles;
      return (
        <div className="my-4 flex items-start gap-3 rounded-xl border border-[#e3cbb0] bg-[#fbf3e6] p-4">
          <div className="mt-0.5 rounded-lg bg-white p-1.5 text-primary shadow-2xs border border-[#e8d5be]">
            <Icon className="h-4 w-4" />
          </div>
          <div>
            <h4 className="text-sm font-semibold text-base-content">
              {block.title}
            </h4>
            <p className="mt-1 text-sm leading-6 text-base-content/80">
              {block.text}
            </p>
          </div>
        </div>
      );
    }
  }
}
