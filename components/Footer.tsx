import { Logo } from "./Logo";
import { NewsletterForm } from "./NewsletterForm";

const COLUMNS: { title: string; links: string[] }[] = [
  { title: "Buy", links: ["All products", "Ready stock", "Bulk price tiers", "Order a sample", "Request a quote", "Live stock board", "Track an order"] },
  { title: "Manufacture", links: ["Contract manufacturing", "Private label", "Experience centres", "Launch your store", "Become a partner"] },
  { title: "Company", links: ["About us", "Clients", "Careers", "Blog", "Contact us"] },
  { title: "Help", links: ["My account", "Orders & invoices", "Shipping policy", "Returns & refunds", "Pricing & payments"] },
];

const LEGAL = ["User agreement", "Privacy", "Shipping", "Refunds", "Sitemap"];

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <Logo inverse />
            <p>
              Sushiva Exports Private Limited<br />
              Bommasandra – Jigani Road, Bagaluru, Bengaluru,<br />
              Karnataka 562106
            </p>
            <p className="footer__contact">
              +91 974 707 4444 · contact@factori.com<br />
              Mon–Sat, 9 am – 7 pm IST
            </p>
          </div>
          {COLUMNS.map((col) => (
            <div className="footer__col" key={col.title}>
              <h4>{col.title}</h4>
              {col.links.map((l) => (
                <a href="#" key={l}>{l}</a>
              ))}
            </div>
          ))}
        </div>

        <div className="footer__news">
          <div>
            <h4 className="t-label-lg">Stock and price movements, once a month</h4>
            <p className="t-body-sm">When new ready stock drops, when prices move, and lead times for the season ahead.</p>
          </div>
          <NewsletterForm />
        </div>

        <div className="footer__bottom">
          <p>© 2026 Sushiva Exports Private Limited, trading as factori.com. Prices exclude GST unless stated.</p>
          <nav>
            {LEGAL.map((l) => (
              <a href="#" key={l}>{l}</a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
