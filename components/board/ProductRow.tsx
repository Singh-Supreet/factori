import { memo } from "react";
import { Icon } from "../Icon";
import { formatNumber, type Product } from "@/lib/products";

interface ProductRowProps {
  product: Product;
  added: boolean;
  onToggleAdd: (id: string) => void;
}

function ProductRowBase({ product: p, added, onToggleAdd }: ProductRowProps) {
  const off = Math.round((1 - p.price / p.mrp) * 100);
  const pct = Math.min(100, Math.round((p.ready / (p.ready + p.raw)) * 100));

  return (
    <div className="row">
      <div className="prod">
        <div className="prod__thumb" aria-hidden="true" />
        <div style={{ minWidth: 0 }}>
          <div className="prod__name" title={p.name}>{p.name}</div>
          <div className="prod__meta">
            {p.id} · {p.colours} colour{p.colours > 1 ? "s" : ""}
          </div>
        </div>
      </div>

      <div className="price">
        <div>
          <span className="price__now">₹{formatNumber(p.price)}</span>
          <span className="price__mrp">₹{formatNumber(p.mrp)}</span>
        </div>
        <div className="price__off">{off}% off MRP</div>
      </div>

      <div className="stock">
        <div className="stock__ready">{formatNumber(p.ready)} pcs ready</div>
        <div className={`bar${p.status === "low" ? " bar--low" : ""}`}>
          <span style={{ width: `${Math.max(pct, 4)}%` }} />
        </div>
        <div className="stock__raw">{formatNumber(p.raw)} pcs in raw material</div>
      </div>

      <div className="status">
        <span className={`pill pill--${p.status}`}>{p.status === "ready" ? "Ready stock" : "Low stock"}</span>
      </div>

      <div className="row__actions">
        <button className="btn-view" type="button">
          <Icon name="eye" />View
        </button>
        <button
          className={`btn-add${added ? " is-added" : ""}`}
          type="button"
          aria-label={added ? "Remove from quote" : "Add to quote"}
          aria-pressed={added}
          onClick={() => onToggleAdd(p.id)}
        >
          <Icon name={added ? "check" : "plus"} />
        </button>
      </div>
    </div>
  );
}

export const ProductRow = memo(ProductRowBase);
