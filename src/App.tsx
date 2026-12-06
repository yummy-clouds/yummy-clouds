import { useCallback, useEffect, useState } from 'react';
import { Navbar, type ActiveRoute } from './components/Navbar';
import { ProductDocPage } from './components/ProductDocPage';
import { ProductsDirectory } from './components/ProductsDirectory';
import { SearchModal } from './components/SearchModal';
import { Sidebar } from './components/Sidebar';
import { TableOfContents } from './components/TableOfContents';
import { DEFAULT_PRODUCT_ID, getProductById, PRODUCTS } from './data/products';

interface ParsedHash {
  route: ActiveRoute;
  sectionId?: string;
}

function parseHash(hash: string): ParsedHash {
  const cleaned = hash.replace(/^#\/?/, '').trim();
  if (cleaned === 'products') {
    return { route: { view: 'products' } };
  }
  if (cleaned.startsWith('docs/')) {
    const [, productId = DEFAULT_PRODUCT_ID, sectionId] = cleaned.split('/');
    const matched = getProductById(productId);
    if (matched) {
      return {
        route: { view: 'docs', productId: matched.id },
        sectionId,
      };
    }
  }
  return {
    route: { view: 'docs', productId: DEFAULT_PRODUCT_ID },
  };
}

export function App() {
  const initial = parseHash(window.location.hash);
  const [route, setRoute] = useState<ActiveRoute>(initial.route);
  const [pendingSectionId, setPendingSectionId] = useState<string | undefined>(
    initial.sectionId,
  );
  const [activeSectionId, setActiveSectionId] = useState<string>(
    initial.sectionId ?? PRODUCTS[0].sections[0].id,
  );
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const activeProduct =
    route.view === 'docs'
      ? getProductById(route.productId) ?? PRODUCTS[0]
      : PRODUCTS[0];

  const scrollToSection = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSectionId(sectionId);
    }
  }, []);

  const navigateToProducts = useCallback(() => {
    window.location.hash = '#/products';
    setRoute({ view: 'products' });
    setPendingSectionId(undefined);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigateToProductDoc = useCallback(
    (productId: string, sectionId?: string) => {
      const targetProduct = getProductById(productId) ?? PRODUCTS[0];
      const nextHash = sectionId
        ? `#/docs/${targetProduct.id}/${sectionId}`
        : `#/docs/${targetProduct.id}`;

      if (window.location.hash !== nextHash) {
        window.location.hash = nextHash;
      }

      const switchingViewOrProduct =
        route.view !== 'docs' || route.productId !== targetProduct.id;

      setRoute({ view: 'docs', productId: targetProduct.id });

      if (sectionId) {
        if (switchingViewOrProduct) {
          setPendingSectionId(sectionId);
        } else {
          scrollToSection(sectionId);
        }
      } else {
        setPendingSectionId(undefined);
        setActiveSectionId(targetProduct.sections[0]?.id ?? '');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [route, scrollToSection],
  );

  // Sync with browser hash changes (Back/Forward)
  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseHash(window.location.hash);
      setRoute(parsed.route);
      if (parsed.sectionId) {
        setPendingSectionId(parsed.sectionId);
      } else if (parsed.route.view === 'docs') {
        const prod = getProductById(parsed.route.productId) ?? PRODUCTS[0];
        setActiveSectionId(prod.sections[0]?.id ?? '');
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Scroll to pending section after product view renders
  useEffect(() => {
    if (route.view !== 'docs' || !pendingSectionId) return;
    const timer = window.setTimeout(() => {
      scrollToSection(pendingSectionId);
      setPendingSectionId(undefined);
    }, 50);
    return () => window.clearTimeout(timer);
  }, [route, pendingSectionId, scrollToSection]);

  // Update page title
  useEffect(() => {
    if (route.view === 'products') {
      document.title = 'yummy-clouds Docs · Products';
    } else {
      document.title = `yummy-clouds Docs · ${activeProduct.fullName}`;
    }
  }, [route, activeProduct]);

  // Global keyboard shortcuts for search and modal/drawer dismissal
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setSearchOpen((prev) => !prev);
        return;
      }
      if (event.key === 'Escape') {
        setSearchOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Scrollspy for active documentation section
  useEffect(() => {
    if (route.view !== 'docs') return;

    const sectionElements = Array.from(
      document.querySelectorAll<HTMLElement>('[data-doc-section]'),
    );
    if (sectionElements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              a.boundingClientRect.top - b.boundingClientRect.top,
          );
        if (visible.length > 0) {
          const id = visible[0].target.getAttribute('data-doc-section');
          if (id) setActiveSectionId(id);
        }
      },
      {
        rootMargin: '-90px 0px -65% 0px',
        threshold: 0.05,
      },
    );

    for (const el of sectionElements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, [route, activeProduct.id]);

  return (
    <div className="min-h-screen bg-base-100 text-base-content">
      <Navbar
        products={PRODUCTS}
        route={route}
        onNavigateProducts={navigateToProducts}
        onNavigateProductDoc={(id) => navigateToProductDoc(id)}
        onOpenSearch={() => setSearchOpen(true)}
        onToggleMobileMenu={() => setMobileMenuOpen((prev) => !prev)}
        showMobileMenuToggle={route.view === 'docs'}
      />

      <main className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
        {route.view === 'products' ? (
          <ProductsDirectory
            products={PRODUCTS}
            onSelectProduct={(id) => navigateToProductDoc(id)}
          />
        ) : (
          <div className="flex gap-8">
            <Sidebar
              products={PRODUCTS}
              activeProduct={activeProduct}
              activeSectionId={activeSectionId}
              onSelectProduct={(id) => navigateToProductDoc(id)}
              onSelectSection={(sectionId) =>
                navigateToProductDoc(activeProduct.id, sectionId)
              }
              onViewAllProducts={navigateToProducts}
              mobileOpen={mobileMenuOpen}
              onCloseMobile={() => setMobileMenuOpen(false)}
            />

            <ProductDocPage
              product={activeProduct}
              onNavigateProducts={navigateToProducts}
            />

            <TableOfContents
              sections={activeProduct.sections}
              activeSectionId={activeSectionId}
              onSelectSection={(sectionId) =>
                navigateToProductDoc(activeProduct.id, sectionId)
              }
            />
          </div>
        )}
      </main>

      {searchOpen && (
        <SearchModal
          isOpen={searchOpen}
          products={PRODUCTS}
          onClose={() => setSearchOpen(false)}
          onSelectResult={(productId, sectionId) =>
            navigateToProductDoc(productId, sectionId)
          }
        />
      )}
    </div>
  );
}

export default App;
