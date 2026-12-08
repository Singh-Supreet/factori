export type StockStatus = "ready" | "low";

export type Category =
  | "T-shirts"
  | "Hoodies"
  | "Uniforms"
  | "Bags & travel"
  | "Corporate gifting"
  | "Home & textiles";

export interface Product {
  id: string;
  name: string;
  colours: number;
  category: Category;
  price: number;
  mrp: number;
  ready: number;
  raw: number;
  status: StockStatus;
}

export type SortKey = "price-asc" | "price-desc" | "stock-desc" | "name-asc";

export const CATEGORIES: Category[] = [
  "T-shirts",
  "Hoodies",
  "Uniforms",
  "Bags & travel",
  "Corporate gifting",
  "Home & textiles",
];

export const READY_COUNT = 8593; // "8,593 products in ready stock"
const LOW_COUNT = 412;

const catalogue: Record<Category, { items: string[]; price: [number, number] }> = {
  "T-shirts": { items: ["Round Neck Cotton T-Shirt", "Polo T-Shirt", "Oversized Drop Shoulder T-Shirt", "Dri-Fit Sports T-Shirt", "V-Neck Bio-Wash T-Shirt"], price: [90, 420] },
  Hoodies: { items: ["Fleece Pullover Hoodie", "Zip-Up Hoodie", "Oversized Hoodie", "Sweatshirt Crew Neck"], price: [380, 1250] },
  Uniforms: { items: ["Corporate Formal Shirt", "Hospital Scrub Set", "Chef Coat", "Security Guard Uniform", "School Uniform Shirt"], price: [240, 980] },
  "Bags & travel": { items: ["Laptop Backpack", "Canvas Tote Bag", "Duffle Bag", "Jute Shopping Bag", "Trolley Cabin Bag"], price: [120, 2400] },
  "Corporate gifting": { items: ["Insulated Steel Bottle", "Executive Diary Set", "Coffee Mug Gift Box", "Welcome Kit Combo"], price: [150, 1800] },
  "Home & textiles": { items: ["Cotton Bath Towel", "Bedsheet Double Set", "Cushion Cover Pack", "Kitchen Apron"], price: [110, 1500] },
};
const fabrics = ["Cotton", "Polyester", "Poly-Cotton", "Bamboo", "Organic Cotton"];
const gsm = [140, 160, 180, 200, 220, 240];

/** The six rows shown in the design, kept verbatim and first in the list. */
const FEATURED_NAMES = [
  "Classic Happy Holi Splash Polyester T-Shirt 140 GSM",
  "Color Splash Happy Holi Polyester T-Shirt 140 GSM",
  "Colorful Handprint Happy Holi Festival Polyester T-Shirt",
  "Happy Holi Festival of Colors Polyester T-Shirt 140 GSM",
  "Holi Celebration Colors Polyester T-Shirt 140 GSM",
  "Holi Hai Color Splash Polyester T-Shirt 140 GSM",
];

/** Deterministic mock data so server and client render the same list. */
function generateProducts(): Product[] {
  let seed = 42;
  const rand = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  const pick = <T,>(arr: T[]): T => arr[Math.floor(rand() * arr.length)];

  const products: Product[] = FEATURED_NAMES.map((name, i) => ({
    id: `ZN${4625 + i}`,
    name,
    colours: 7,
    category: "T-shirts",
    price: 83,
    mrp: 309,
    ready: 25193,
    raw: 54617,
    status: "ready",
  }));

  let idn = 4631;
  const make = (status: StockStatus): Product => {
    const category = pick(CATEGORIES);
    const c = catalogue[category];
    const base = pick(c.items);
    const name =
      category === "T-shirts" || category === "Hoodies"
        ? `${pick(fabrics)} ${base} ${pick(gsm)} GSM`
        : `${pick(fabrics)} ${base}`;
    const price = Math.round(c.price[0] + rand() * (c.price[1] - c.price[0]));
    const off = 0.35 + rand() * 0.4;
    const ready = status === "ready" ? Math.round(600 + rand() * 30000) : Math.round(20 + rand() * 450);
    return {
      id: `ZN${idn++}`,
      name,
      colours: 1 + Math.floor(rand() * 12),
      category,
      price: Math.max(price, 84),
      mrp: Math.round(price / (1 - off)),
      ready,
      raw: Math.round(ready * (0.5 + rand() * 2.5)),
      status,
    };
  };

  for (let i = products.length; i < READY_COUNT; i++) products.push(make("ready"));
  for (let i = 0; i < LOW_COUNT; i++) products.push(make("low"));
  return products;
}

export const PRODUCTS: Product[] = generateProducts();

export interface Filters {
  q: string;
  category: Category | "all";
  status: StockStatus | "all";
  sort: SortKey;
}

export const DEFAULT_FILTERS: Filters = { q: "", category: "all", status: "ready", sort: "price-asc" };

const sorters: Record<SortKey, (a: Product, b: Product) => number> = {
  "price-asc": (a, b) => a.price - b.price,
  "price-desc": (a, b) => b.price - a.price,
  "stock-desc": (a, b) => b.ready - a.ready,
  "name-asc": (a, b) => a.name.localeCompare(b.name),
};

export function filterProducts(list: Product[], f: Filters): Product[] {
  const q = f.q.trim().toLowerCase();
  return list
    .filter(
      (p) =>
        (f.category === "all" || p.category === f.category) &&
        (f.status === "all" || p.status === f.status) &&
        (!q || p.name.toLowerCase().includes(q) || p.id.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)),
    )
    .sort(sorters[f.sort]); // stable sort keeps the featured rows first
}

export const formatNumber = (n: number) => n.toLocaleString("en-IN");
