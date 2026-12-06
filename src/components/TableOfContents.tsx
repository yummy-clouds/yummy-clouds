import { ArrowUp } from 'lucide-react';
import type { DocSection } from '../types/docs';

interface TableOfContentsProps {
  sections: DocSection[];
  activeSectionId: string;
  onSelectSection: (sectionId: string) => void;
}

export function TableOfContents({
  sections,
  activeSectionId,
  onSelectSection,
}: TableOfContentsProps) {
  return (
    <aside className="hidden w-52 shrink-0 xl:block">
      <div className="sticky top-20 max-h-[calc(100vh-5.5rem)] overflow-y-auto pl-2">
        <div className="mb-2.5 text-[11px] font-semibold uppercase tracking-wider text-base-content/55">
          On This Page
        </div>
        <ul className="space-y-1 border-l border-base-300">
          {sections.map((section) => {
            const isActive = section.id === activeSectionId;
            return (
              <li key={section.id}>
                <button
                  type="button"
                  onClick={() => onSelectSection(section.id)}
                  className={`-ml-px block w-full border-l-2 py-1 pl-3 text-left text-xs transition-colors ${
                    isActive
                      ? 'border-primary font-semibold text-primary'
                      : 'border-transparent text-base-content/65 hover:border-base-content/30 hover:text-base-content'
                  }`}
                >
                  {section.title}
                </button>
              </li>
            );
          })}
        </ul>

        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-base-content/60 hover:text-primary"
        >
          <ArrowUp className="h-3.5 w-3.5" />
          <span>Back to top</span>
        </button>
      </div>
    </aside>
  );
}
