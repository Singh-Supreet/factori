import { Icon } from "../Icon";

interface PaginationProps {
  page: number;
  pages: number;
  onChange: (page: number) => void;
}

/** 1 2 3 … n-1 n, plus neighbours of the current page */
function pageList(page: number, pages: number): (number | "gap")[] {
  const nums = [...new Set([1, 2, 3, pages - 1, pages, page - 1, page, page + 1])]
    .filter((n) => n >= 1 && n <= pages)
    .sort((a, b) => a - b);
  const out: (number | "gap")[] = [];
  let prev = 0;
  for (const n of nums) {
    if (n - prev > 1) out.push("gap");
    out.push(n);
    prev = n;
  }
  return out;
}

export function Pagination({ page, pages, onChange }: PaginationProps) {
  return (
    <nav className="pager" aria-label="Pagination">
      <button className="pager__edge" disabled={page === 1} onClick={() => onChange(page - 1)}>
        <Icon name="chevron-left" size={14} />Previous
      </button>
      {pageList(page, pages).map((n, i) =>
        n === "gap" ? (
          <span key={`gap-${i}`}>…</span>
        ) : (
          <button
            key={n}
            className={`pager__num${n === page ? " is-current" : ""}`}
            aria-current={n === page ? "page" : undefined}
            onClick={() => onChange(n)}
          >
            {n}
          </button>
        ),
      )}
      <button className="pager__edge" disabled={page === pages} onClick={() => onChange(page + 1)}>
        Next<Icon name="chevron-right" size={14} />
      </button>
    </nav>
  );
}
