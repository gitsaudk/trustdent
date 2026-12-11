import { X } from "lucide-react";
import type { IProductQuery } from "@dentalbro/shared";
import { ACADEMIC_YEAR_LABELS } from "../lib/years";

type ActiveFilterBarProps = {
  filters: IProductQuery;
  onRemove: (key: keyof IProductQuery) => void;
  onReset: () => void;
};

export function ActiveFilterBar({ filters, onRemove, onReset }: ActiveFilterBarProps) {
  const activeFilters: { key: keyof IProductQuery; label: string }[] = [];
  if (filters.year) activeFilters.push({ key: "year", label: ACADEMIC_YEAR_LABELS[filters.year] });
  if (filters.category) activeFilters.push({ key: "category", label: filters.category === "typodonts" ? "PCC & typodonts" : filters.category });
  if (filters.subCategory) activeFilters.push({ key: "subCategory", label: filters.subCategory });
  if (filters.search) activeFilters.push({ key: "search", label: filters.search });

  if (!activeFilters.length) return null;

  return (
    <div className="active-filter-bar" aria-label="Active filters">
      <span className="active-filter-caption">Filtered by</span>
      {activeFilters.map(({ key, label }) => (
        <button className="active-filter-chip" key={key} onClick={() => onRemove(key)}>
          {label}
          <X size={13} strokeWidth={1.75} aria-hidden="true" />
          <span className="visually-hidden">Remove filter</span>
        </button>
      ))}
      <button className="clear-filters-button" onClick={onReset}>Clear all</button>
    </div>
  );
}
