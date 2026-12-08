import type { ReactNode } from "react";
import { Icon } from "../Icon";
import { CATEGORIES, formatNumber, READY_COUNT, type Category, type Filters as FilterState, type SortKey, type StockStatus } from "@/lib/products";

interface FiltersProps {
  query: string;
  filters: FilterState;
  onQueryChange: (q: string) => void;
  onChange: (patch: Partial<FilterState>) => void;
  onReset: () => void;
}

const POPULAR: Category[] = CATEGORIES;

function Select({ label, value, onChange, children }: { label: string; value: string; onChange: (v: string) => void; children: ReactNode }) {
  return (
    <label className="select">
      <span className="select__label">{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        {children}
      </select>
      <Icon name="chevron-down" className="select__chev" />
    </label>
  );
}

export function Filters({ query, filters, onQueryChange, onChange, onReset }: FiltersProps) {
  return (
    <div className="filters card">
      <div className="filters__row">
        <label className="search">
          <Icon name="search" size={20} />
          <input
            type="search"
            placeholder="Search by product name, ID, colour or fabric…"
            autoComplete="off"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
          />
        </label>

        <Select label="Category" value={filters.category} onChange={(v) => onChange({ category: v as Category | "all" })}>
          <option value="all">All categories</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </Select>

        <Select label="Stock status" value={filters.status} onChange={(v) => onChange({ status: v as StockStatus | "all" })}>
          <option value="ready">Ready stock</option>
          <option value="low">Low stock</option>
          <option value="all">All statuses</option>
        </Select>

        <Select label="Sort by" value={filters.sort} onChange={(v) => onChange({ sort: v as SortKey })}>
          <option value="price-asc">Price: low to high</option>
          <option value="price-desc">Price: high to low</option>
          <option value="stock-desc">Stock: most ready</option>
          <option value="name-asc">Name: A to Z</option>
        </Select>

        <button className="reset" type="button" onClick={onReset}>
          <Icon name="reset" />Reset
        </button>
      </div>

      <div className="chips" role="group" aria-label="Popular categories">
        <span className="chips__label">Popular:</span>
        <button className={`chip${filters.category === "all" ? " is-active" : ""}`} onClick={() => onChange({ category: "all" })}>
          All products <span className="chip__count">{formatNumber(READY_COUNT)}</span>
        </button>
        {POPULAR.map((c) => (
          <button key={c} className={`chip${filters.category === c ? " is-active" : ""}`} onClick={() => onChange({ category: c })}>
            {c}
          </button>
        ))}
        <a href="#" className="chips__more">
          144 categories <Icon name="arrow-right" size={14} />
        </a>
      </div>
    </div>
  );
}
