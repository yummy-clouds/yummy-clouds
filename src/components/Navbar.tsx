import { ChevronDown, LayoutGrid, Menu, Search } from 'lucide-react';
import type { ProductDoc } from '../types/docs';

export type ActiveRoute =
  | { view: 'docs'; productId: string }
  | { view: 'products' };

interface NavbarProps {
  products: ProductDoc[];
  route: ActiveRoute;
  onNavigateProducts: () => void;
  onNavigateProductDoc: (productId: string) => void;
  onOpenSearch: () => void;
  onToggleMobileMenu: () => void;
  showMobileMenuToggle: boolean;
}

export function Navbar({
  products,
  route,
  onNavigateProducts,
  onNavigateProductDoc,
  onOpenSearch,
  onToggleMobileMenu,
  showMobileMenuToggle,
}: NavbarProps) {
  const activeProduct =
    route.view === 'docs'
      ? products.find((p) => p.id === route.productId) ?? products[0]
      : undefined;

  return (
    <header className="sticky top-0 z-40 border-b border-base-300 bg-base-100/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2.5">
          {showMobileMenuToggle && (
            <button
              type="button"
              onClick={onToggleMobileMenu}
              aria-label="Open documentation navigation"
              className="btn btn-ghost btn-sm btn-square lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          )}

          <button
            type="button"
            onClick={() => onNavigateProductDoc(products[0].id)}
            className="flex items-center gap-2.5 rounded-xl py-1 pr-2 text-left transition-opacity hover:opacity-85"
          >
            <img
              src="/logo.jpg"
              alt="yummy-clouds logo"
              className="h-9 w-9 rounded-xl border border-base-300 object-cover shadow-2xs"
            />
            <div className="leading-tight">
              <div className="flex items-center gap-1.5">
                <span className="font-display text-base font-bold text-base-content">
                  yummy-clouds
                </span>
                <span className="hidden rounded-md bg-base-200 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-primary sm:inline-block border border-base-300">
                  Docs
                </span>
              </div>
              <span className="hidden text-[11px] text-base-content/60 sm:block">
                Developer Documentation
              </span>
            </div>
          </button>
        </div>

        <nav className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onNavigateProducts}
            className={`btn btn-sm gap-1.5 rounded-lg border ${
              route.view === 'products'
                ? 'border-primary/40 bg-[#f6ead9] text-primary'
                : 'border-transparent bg-transparent text-base-content/80 hover:bg-base-200'
            }`}
          >
            <LayoutGrid className="h-4 w-4" />
            <span>Products</span>
            <span className="badge badge-xs border-base-300 bg-white text-base-content/75">
              {products.length}
            </span>
          </button>

          <div className="dropdown dropdown-end">
            <button
              type="button"
              tabIndex={0}
              className={`btn btn-sm gap-1.5 rounded-lg border ${
                route.view === 'docs'
                  ? 'border-base-300 bg-white text-base-content shadow-2xs'
                  : 'border-base-300/70 bg-base-200/70 text-base-content/80'
              }`}
            >
              <span className="font-medium">
                {activeProduct ? activeProduct.name : 'Select product'}
              </span>
              <ChevronDown className="h-3.5 w-3.5 text-base-content/60" />
            </button>
            <ul
              tabIndex={0}
              className="dropdown-content menu z-50 mt-2 w-64 rounded-xl border border-base-300 bg-white p-2 shadow-lg"
            >
              <li className="menu-title px-2 py-1 text-[11px] uppercase tracking-wider text-base-content/55">
                Products
              </li>
              {products.map((product) => {
                const isSelected =
                  route.view === 'docs' && route.productId === product.id;
                return (
                  <li key={product.id}>
                    <button
                      type="button"
                      onClick={() => {
                        onNavigateProductDoc(product.id);
                        if (document.activeElement instanceof HTMLElement) {
                          document.activeElement.blur();
                        }
                      }}
                      className={`flex items-center justify-between rounded-lg px-2.5 py-2 text-left ${
                        isSelected
                          ? 'bg-[#fbf3e6] font-semibold text-primary'
                          : 'text-base-content hover:bg-base-200/70'
                      }`}
                    >
                      <div>
                        <div className="text-sm">{product.name}</div>
                        <div className="text-[11px] font-normal text-base-content/60">
                          {product.category}
                        </div>
                      </div>
                      <span className="badge badge-xs border-base-300 bg-base-100 text-base-content/70">
                        {product.status}
                      </span>
                    </button>
                  </li>
                );
              })}
              <li className="mt-1 border-t border-base-300/70 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    onNavigateProducts();
                    if (document.activeElement instanceof HTMLElement) {
                      document.activeElement.blur();
                    }
                  }}
                  className="text-xs font-medium text-primary hover:bg-base-200/60"
                >
                  View all products →
                </button>
              </li>
            </ul>
          </div>

          <button
            type="button"
            onClick={onOpenSearch}
            className="flex h-8 items-center gap-2 rounded-lg border border-base-300 bg-white px-2.5 text-xs text-base-content/65 transition-colors hover:border-primary/40 hover:text-base-content sm:w-48 md:w-56"
          >
            <Search className="h-3.5 w-3.5 shrink-0" />
            <span className="hidden flex-1 truncate text-left sm:inline">
              Search docs...
            </span>
            <kbd className="hidden rounded border border-base-300 bg-base-200 px-1.5 py-0.5 text-[10px] font-medium text-base-content/70 md:inline">
              Ctrl K
            </kbd>
          </button>
        </nav>
      </div>
    </header>
  );
}
