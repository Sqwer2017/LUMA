import { useEffect } from 'react';
import { useLocation, useSearchParams } from 'react-router';
import { HeroSection } from '../components/HeroSection';
import { CategorySection } from '../components/CategorySection';
import { CatalogSection, type SortOption } from '../components/CatalogSection';
import { EditorialSection } from '../components/EditorialSection';
import type { CategorySlug, MaterialType } from '../types';

const VALID_CATEGORIES = new Set<CategorySlug>([
  'table-lamps',
  'floor-lamps',
  'pendant-lights',
  'wall-sconces',
]);

const VALID_MATERIALS = new Set<MaterialType>(['Brass', 'Ceramic', 'Opal Glass', 'Oak']);

const VALID_SORTS = new Set<SortOption>(['featured', 'price-asc', 'price-desc']);

export function HomePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();

  const rawCategory = searchParams.get('category') as CategorySlug | null;
  const rawMaterial = searchParams.get('material') as MaterialType | null;
  const rawSort = searchParams.get('sort') as SortOption | null;

  const category = rawCategory && VALID_CATEGORIES.has(rawCategory) ? rawCategory : null;
  const material = rawMaterial && VALID_MATERIALS.has(rawMaterial) ? rawMaterial : null;
  const sort: SortOption = rawSort && VALID_SORTS.has(rawSort) ? rawSort : 'featured';

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  }, [location.hash]);

  const updateParams = (updates: {
    category?: CategorySlug | null;
    material?: MaterialType | null;
    sort?: SortOption;
  }) => {
    const next = new URLSearchParams(searchParams);

    if ('category' in updates) {
      if (updates.category) next.set('category', updates.category);
      else next.delete('category');
    }
    if ('material' in updates) {
      if (updates.material) next.set('material', updates.material);
      else next.delete('material');
    }
    if ('sort' in updates) {
      if (updates.sort && updates.sort !== 'featured') next.set('sort', updates.sort);
      else next.delete('sort');
    }

    setSearchParams(next, { replace: true });
  };

  const handleCategoryFromCards = (slug: CategorySlug) => {
    updateParams({ category: slug });
    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleResetFilters = () => {
    setSearchParams(new URLSearchParams(), { replace: true });
  };

  return (
    <main className="page-enter">
      <HeroSection />
      <CategorySection
        activeCategory={category}
        onSelectCategory={handleCategoryFromCards}
      />
      <CatalogSection
        category={category}
        material={material}
        sort={sort}
        onCategoryChange={(cat) => updateParams({ category: cat })}
        onMaterialChange={(mat) => updateParams({ material: mat })}
        onSortChange={(s) => updateParams({ sort: s })}
        onResetFilters={handleResetFilters}
      />
      <EditorialSection />
    </main>
  );
}
