import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, FileText, Search, X } from 'lucide-react';
import type { ProductDoc } from '../types/docs';

interface SearchModalProps {
  isOpen: boolean;
  products: ProductDoc[];
  onClose: () => void;
  onSelectResult: (productId: string, sectionId: string) => void;
}

interface SearchEntry {
  productId: string;
  productName: string;
  sectionId: string;
  sectionTitle: string;
  group: string;
  summary: string;
  searchableText: string;
}

export function SearchModal({
  isOpen,
  products,
  onClose,
  onSelectResult,
}: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const index = useMemo<SearchEntry[]>(() => {
    const entries: SearchEntry[] = [];
    for (const product of products) {
      for (const section of product.sections) {
        const blockText = section.blocks
          .map((block) => {
            if (block.type === 'paragraph') return block.text;
            if (block.type === 'code') return `${block.title ?? ''} ${block.code}`;
            if (block.type === 'callout') return `${block.title} ${block.text}`;
            if (block.type === 'table') {
              return block.rows.map((r) => r.cells.join(' ')).join(' ');
            }
            if (block.type === 'cards') {
              return block.items
                .map((i) => `${i.title} ${i.code ?? ''} ${i.description}`)
                .join(' ');
            }
            if (block.type === 'list') {
              return block.items
                .map((i) => `${i.label} ${i.code ?? ''} ${i.description}`)
                .join(' ');
            }
            if (block.type === 'os-tabs') {
              return block.tabs.map((t) => `${t.label} ${t.code}`).join(' ');
            }
            return '';
          })
          .join(' ');

        entries.push({
          productId: product.id,
          productName: product.name,
          sectionId: section.id,
          sectionTitle: section.title,
          group: section.group,
          summary: section.summary,
          searchableText: `${product.name} ${section.title} ${section.group} ${section.summary} ${blockText}`.toLowerCase(),
        });
      }
    }
    return entries;
  }, [products]);

  const results = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return index;
    return index.filter((item) => item.searchableText.includes(normalized));
  }, [index, query]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 10);
    return () => window.clearTimeout(timer);
  }, []);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/30 px-4 pt-20 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-base-300 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2.5 border-b border-base-300 px-4 py-3">
          <Search className="h-4 w-4 text-primary" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search documentation (e.g. vector, printf, gcc, for)..."
            className="w-full bg-transparent text-sm text-base-content outline-none placeholder:text-base-content/45"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="btn btn-ghost btn-xs btn-square"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-96 overflow-y-auto p-2">
          {results.length === 0 ? (
            <div className="px-4 py-10 text-center text-sm text-base-content/60">
              No matching documentation sections found for &ldquo;{query}&rdquo;.
            </div>
          ) : (
            <ul className="space-y-1">
              {results.map((entry) => (
                <li key={`${entry.productId}-${entry.sectionId}`}>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectResult(entry.productId, entry.sectionId);
                      onClose();
                    }}
                    className="group flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-[#fbf3e6]"
                  >
                    <div className="flex min-w-0 items-start gap-2.5">
                      <FileText className="mt-0.5 h-4 w-4 shrink-0 text-primary/80" />
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-semibold text-base-content">
                            {entry.sectionTitle}
                          </span>
                          <span className="rounded bg-base-200 px-1.5 py-0.5 text-[10px] font-medium text-base-content/70">
                            {entry.productName} · {entry.group}
                          </span>
                        </div>
                        <p className="truncate text-xs text-base-content/65">
                          {entry.summary}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-base-content/35 transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
