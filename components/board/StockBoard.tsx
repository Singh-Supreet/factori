"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Icon } from "../Icon";
import { Filters } from "./Filters";
import { Pagination } from "./Pagination";
import { ProductRow } from "./ProductRow";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { DEFAULT_FILTERS, filterProducts, formatNumber, PRODUCTS, type Filters as FilterState } from "@/lib/products";

type View = "list" | "grid";

// 150 per page on desktop (as in the design); fewer on phones/tablets where rows become cards
const DESKTOP_PAGE_SIZE = 150;
const MOBILE_PAGE_SIZE = 12;

export function StockBoard() {
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);
  const [page, setPage] = useState(1);
  const [view, setView] = useState<View>("list");
  const [added, setAdded] = useState<Set<string>>(() => new Set());
  const tableRef = useRef<HTMLDivElement>(null);

  const isSmall = useMediaQuery("(max-width: 860px)");
  const pageSize = isSmall ? MOBILE_PAGE_SIZE : DESKTOP_PAGE_SIZE;

  // Debounce the search box into the filter state
  useEffect(() => {
    const t = setTimeout(() => {
      setFilters((f) => (f.q === query ? f : { ...f, q: query }));
      setPage(1);
    }, 150);
    return () => clearTimeout(t);
  }, [query]);

  // Keep roughly the same position when crossing the breakpoint
  const prevSize = useRef(pageSize);
  useEffect(() => {
    if (prevSize.current !== pageSize) {
      setPage((p) => Math.floor(((p - 1) * prevSize.current) / pageSize) + 1);
      prevSize.current = pageSize;
    }
  }, [pageSize]);

  const list = useMemo(() => filterProducts(PRODUCTS, filters), [filters]);
  const pages = Math.max(1, Math.ceil(list.length / pageSize));
  const current = Math.min(page, pages);
  const start = (current - 1) * pageSize;
  const slice = list.slice(start, start + pageSize);

  const updateFilters = (patch: Partial<FilterState>) => {
    setFilters((f) => ({ ...f, ...patch }));
    setPage(1);
  };

  const reset = () => {
    setQuery("");
    setFilters(DEFAULT_FILTERS);
    setPage(1);
  };

  const goTo = (p: number) => {
    setPage(p);
    tableRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const toggleAdd = useCallback((id: string) => {
    setAdded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  return (
    <section className="board">
      <div className="container">
        <Filters query={query} filters={filters} onQueryChange={setQuery} onChange={updateFilters} onReset={reset} />

        <div className="results-head">
          <h2 className="t-h3">
            {formatNumber(list.length)} products{" "}
            <span className="results-head__showing">
              {list.length ? `Showing ${formatNumber(start + 1)}–${formatNumber(start + slice.length)}` : "No matches"}
            </span>
          </h2>
          <div className="results-head__actions">
            <div className="view-toggle" role="group" aria-label="View">
              <button className={view === "list" ? "is-active" : undefined} aria-label="List view" aria-pressed={view === "list"} onClick={() => setView("list")}>
                <Icon name="list" />
              </button>
              <button className={view === "grid" ? "is-active" : undefined} aria-label="Grid view" aria-pressed={view === "grid"} onClick={() => setView("grid")}>
                <Icon name="grid" />
              </button>
            </div>
            <button className="btn btn--secondary btn--xs">
              <Icon name="download" />Export CSV
            </button>
          </div>
        </div>

        <div className={`table card${view === "grid" ? " is-grid" : ""}`} ref={tableRef}>
          <div className="table__head">
            <span>Product</span>
            <span className="ta-r">Price</span>
            <span>Stock</span>
            <span>Status</span>
            <span />
          </div>
          <div id="rows">
            {slice.length ? (
              slice.map((p) => <ProductRow key={p.id} product={p} added={added.has(p.id)} onToggleAdd={toggleAdd} />)
            ) : (
              <div className="empty">
                No products match these filters.{" "}
                <button className="reset" type="button" onClick={reset}>Reset filters</button>
              </div>
            )}
          </div>
          <div className="table__foot">
            <span className="t-body-sm muted">
              Page {current} of {pages} · {pageSize} per page
            </span>
            <Pagination page={current} pages={pages} onChange={goTo} />
          </div>
        </div>
      </div>
    </section>
  );
}
