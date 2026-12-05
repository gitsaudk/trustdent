import type { IProductQuery } from "@dentalbro/shared";

type ActiveFilterBarProps = {
  filters: IProductQuery;
  onRemove: (key: keyof IProductQuery) => void;
  onReset: () => void;
};

export function ActiveFilterBar({ filters, onRemove, onReset }: ActiveFilterBarProps) {
  const activeFilters: { key: keyof IProductQuery; label: string }[] = [];
  if (filters.year) activeFilters.push({ key: "year", label: filters.year.replace("-", " ") });
  if (filters.category) activeFilters.push({ key: "category", label: filters.category });
  if (filters.subCategory) activeFilters.push({ key: "subCategory", label: filters.subCategory });
  if (filters.search) activeFilters.push({ key: "search", label: `Search: ${filters.search}` });

  if (!activeFilters.length) return null;

  return (
    <div className="active-filter-bar" aria-label="Active filters">
      <span className="active-filter-caption">Showing:</span>
      {activeFilters.map(({ key, label }) => (
        <button className="active-filter-chip" key={key} onClick={() => onRemove(key)}>
          {label}<span aria-hidden="true"> ×</span>
        </button>
      ))}
      <button className="clear-filters-button" onClick={onReset}>Clear all</button>
    </div>
  );
}
