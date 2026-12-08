import { Icon, type IconName } from "./Icon";

const REASONS: { icon: IconName; title: string; text: string }[] = [
  { icon: "receipt", title: "GST invoice on every order", text: "Input credit claimable, raised against your verified GSTIN." },
  { icon: "truck", title: "Dispatch within 24 hours", text: "On every ready-stock order, shipped from Bengaluru." },
  { icon: "badge", title: "Shortfall refunded, never substituted", text: "No different size or shade sent to make up a count." },
  { icon: "user", title: "A named account manager", text: "From confirmation to delivery, not a ticket queue." },
];

export function WhyBuyers() {
  return (
    <section className="why">
      <div className="container">
        <h2 className="t-h2">Why buyers order from factori</h2>
        <div className="why__grid">
          {REASONS.map((r) => (
            <article className="why__item" key={r.title}>
              <Icon name={r.icon} size={20} />
              <h3 className="t-label-lg">{r.title}</h3>
              <p className="t-body-sm">{r.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
