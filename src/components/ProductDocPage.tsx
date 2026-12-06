import { useState } from 'react';
import { Check, ChevronRight, Hash, LayoutGrid } from 'lucide-react';
import type { ProductDoc } from '../types/docs';
import { DocBlockRenderer } from './DocBlockRenderer';

interface ProductDocPageProps {
  product: ProductDoc;
  onNavigateProducts: () => void;
}

export function ProductDocPage({
  product,
  onNavigateProducts,
}: ProductDocPageProps) {
  const [copiedSectionId, setCopiedSectionId] = useState<string | null>(null);

  const handleCopyAnchor = async (sectionId: string) => {
    const url = `${window.location.origin}${window.location.pathname}#/docs/${product.id}/${sectionId}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopiedSectionId(sectionId);
      window.setTimeout(() => setCopiedSectionId(null), 1600);
    } catch {
      setCopiedSectionId(null);
    }
  };

  return (
    <article className="min-w-0 flex-1 pb-16">
      {/* Breadcrumb */}
      <div className="mb-5 flex flex-wrap items-center gap-1.5 text-xs text-base-content/60">
        <button
          type="button"
          onClick={onNavigateProducts}
          className="font-medium hover:text-primary"
        >
          yummy-clouds
        </button>
        <ChevronRight className="h-3.5 w-3.5" />
        <button
          type="button"
          onClick={onNavigateProducts}
          className="font-medium hover:text-primary"
        >
          Products
        </button>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="font-semibold text-base-content">{product.name}</span>
      </div>

      {/* Product Hero Banner */}
      <header className="mb-10 rounded-2xl border border-base-300 bg-gradient-to-br from-white via-[#fdf9f2] to-[#f6ead9] p-6 sm:p-8">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <span className="badge border-[#e3cbb0] bg-[#fbf3e6] text-xs font-semibold text-primary">
            {product.category}
          </span>
          <span className="badge badge-success badge-outline text-xs font-medium">
            {product.status}
          </span>
          {product.badges.map((badge) => (
            <span
              key={badge}
              className="badge border-base-300 bg-white text-xs text-base-content/75"
            >
              {badge}
            </span>
          ))}
        </div>

        <h1 className="font-display text-3xl font-extrabold tracking-tight text-base-content sm:text-4xl">
          {product.fullName}
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-7 text-base-content/80">
          {product.tagline}
        </p>

        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          {product.highlights.map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-base-300/90 bg-white/90 p-3.5"
            >
              <div className="text-[11px] font-semibold uppercase tracking-wider text-base-content/55">
                {item.label}
              </div>
              <div className="mt-1 font-display text-sm font-bold text-base-content">
                {item.value}
              </div>
              <p className="mt-1 text-xs leading-5 text-base-content/70">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </header>

      {/* Documentation Sections */}
      <div className="space-y-12">
        {product.sections.map((section) => (
          <section
            key={section.id}
            id={section.id}
            data-doc-section={section.id}
            className="border-t border-base-300/70 pt-8 first:border-t-0 first:pt-0"
          >
            <div className="mb-2 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <h2 className="font-display text-2xl font-bold text-base-content">
                  {section.title}
                </h2>
                <button
                  type="button"
                  onClick={() => handleCopyAnchor(section.id)}
                  aria-label={`Copy link to ${section.title}`}
                  title="Copy section link"
                  className="btn btn-ghost btn-xs btn-square text-base-content/45 hover:text-primary"
                >
                  {copiedSectionId === section.id ? (
                    <Check className="h-3.5 w-3.5 text-success" />
                  ) : (
                    <Hash className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>
              <span className="hidden rounded-md bg-base-200 px-2 py-0.5 text-[11px] font-medium text-base-content/65 sm:inline-block">
                {section.group}
              </span>
            </div>

            <p className="mb-4 text-sm text-base-content/65">{section.summary}</p>

            <div>
              {section.blocks.map((block, bIdx) => (
                <DocBlockRenderer key={bIdx} block={block} />
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* Footer Card */}
      <footer className="mt-14 flex flex-col items-start justify-between gap-4 rounded-2xl border border-base-300 bg-white p-6 sm:flex-row sm:items-center">
        <div>
          <div className="text-xs font-semibold uppercase tracking-wider text-primary">
            yummy-clouds Documentation
          </div>
          <p className="mt-1 text-sm text-base-content/75">
            Explore all documented tools and languages in the yummy-clouds product catalog.
          </p>
        </div>
        <button
          type="button"
          onClick={onNavigateProducts}
          className="btn btn-sm btn-outline border-base-300 bg-base-100 text-base-content hover:border-primary hover:bg-[#fbf3e6] hover:text-primary"
        >
          <LayoutGrid className="h-4 w-4" />
          <span>Browse Products</span>
        </button>
      </footer>
    </article>
  );
}
