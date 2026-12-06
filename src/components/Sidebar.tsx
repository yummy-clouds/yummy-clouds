import { BookOpen, Layers, X } from 'lucide-react';
import type { ProductDoc } from '../types/docs';

interface SidebarProps {
  products: ProductDoc[];
  activeProduct: ProductDoc;
  activeSectionId: string;
  onSelectProduct: (productId: string) => void;
  onSelectSection: (sectionId: string) => void;
  onViewAllProducts: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export function Sidebar({
  products,
  activeProduct,
  activeSectionId,
  onSelectProduct,
  onSelectSection,
  onViewAllProducts,
  mobileOpen,
  onCloseMobile,
}: SidebarProps) {
  const groups = activeProduct.sections.reduce<Record<string, typeof activeProduct.sections>>(
    (acc, section) => {
      if (!acc[section.group]) {
        acc[section.group] = [];
      }
      acc[section.group].push(section);
      return acc;
    },
    {},
  );

  const navContent = (
    <div className="flex h-full flex-col gap-6 py-2">
      {/* Extensible Product List Switcher */}
      <div className="rounded-xl border border-base-300 bg-white p-3">
        <div className="mb-2 flex items-center justify-between">
          <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-base-content/60">
            <Layers className="h-3.5 w-3.5 text-primary" />
            <span>Products</span>
          </span>
          <button
            type="button"
            onClick={() => {
              onViewAllProducts();
              onCloseMobile();
            }}
            className="text-[11px] font-medium text-primary hover:underline"
          >
            Directory
          </button>
        </div>

        <div className="space-y-1">
          {products.map((product) => {
            const selected = product.id === activeProduct.id;
            return (
              <button
                key={product.id}
                type="button"
                onClick={() => {
                  onSelectProduct(product.id);
                  onCloseMobile();
                }}
                className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-sm transition-colors ${
                  selected
                    ? 'bg-[#fbf3e6] font-semibold text-primary border border-[#e7d1b6]'
                    : 'text-base-content/80 hover:bg-base-200/70 border border-transparent'
                }`}
              >
                <span className="truncate">{product.name}</span>
                <span className="rounded bg-white/90 px-1.5 py-0.5 text-[10px] font-medium text-base-content/65 border border-base-300/80">
                  {product.category === 'Programming Language' ? 'Lang' : product.category}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Section Navigation */}
      <nav aria-label={`${activeProduct.name} documentation sections`} className="space-y-5">
        {Object.entries(groups).map(([groupName, sections]) => (
          <div key={groupName}>
            <div className="mb-1.5 flex items-center gap-1.5 px-2.5 text-[11px] font-semibold uppercase tracking-wider text-base-content/55">
              <BookOpen className="h-3 w-3 text-primary/80" />
              <span>{groupName}</span>
            </div>
            <ul className="space-y-0.5">
              {sections.map((section) => {
                const isActive = section.id === activeSectionId;
                return (
                  <li key={section.id}>
                    <button
                      type="button"
                      onClick={() => {
                        onSelectSection(section.id);
                        onCloseMobile();
                      }}
                      className={`w-full rounded-lg border-l-2 px-3 py-1.5 text-left text-sm transition-colors ${
                        isActive
                          ? 'border-primary bg-[#fbf3e6] font-semibold text-primary'
                          : 'border-transparent text-base-content/75 hover:bg-base-200/65 hover:text-base-content'
                      }`}
                    >
                      {section.title}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
    </div>
  );

  return (
    <>
      {/* Desktop Sticky Sidebar */}
      <aside className="hidden w-64 shrink-0 lg:block">
        <div className="sticky top-20 max-h-[calc(100vh-5.5rem)] overflow-y-auto pr-2">
          {navContent}
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-black/25 backdrop-blur-xs"
            onClick={onCloseMobile}
          />
          <div className="fixed inset-y-0 left-0 w-72 overflow-y-auto border-r border-base-300 bg-base-100 p-4 shadow-xl">
            <div className="mb-3 flex items-center justify-between border-b border-base-300 pb-3">
              <span className="font-display text-sm font-bold text-base-content">
                Documentation Menu
              </span>
              <button
                type="button"
                onClick={onCloseMobile}
                aria-label="Close navigation menu"
                className="btn btn-ghost btn-xs btn-square"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            {navContent}
          </div>
        </div>
      )}
    </>
  );
}
