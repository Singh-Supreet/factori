import type { ReactNode } from "react";
import { CountUp } from "./CountUp";
import { Icon } from "./Icon";

const STATS: { value: ReactNode; label: string }[] = [
  { value: <CountUp to={8593} />, label: "Products in ready stock" },
  { value: <CountUp to={151} />, label: "Categories across six families" },
  { value: <CountUp to={24} suffix=" h" />, label: "Dispatch on ready stock" },
  { value: "GST", label: "Invoice on every order" },
];

export function Hero() {
  return (
    <section className="hero">
      <div className="hero__media" aria-hidden="true" />
      <div className="container hero__inner">
        <div className="hero__eyebrow">
          <span className="live-dot" />
          <span className="t-overline">Live stock board</span>
          <span className="hero__updated">Updated 4 mins ago</span>
        </div>
        <div className="hero__top">
          <h1 className="t-display-xl hero__title">
            Ready stock and <br />
            factory prices, live.
          </h1>
          <div className="hero__side">
            <p className="t-body-lg hero__lead">
              See what’s on the shelf, what’s in raw material and what it costs at the factory, across 8,593 products.
              Prices exclude GST.
            </p>
            <div className="hero__ctas">
              <a href="#" className="btn btn--accent">Request a bulk quote</a>
              <a href="#" className="link-inverse">Price list <Icon name="download" /></a>
            </div>
          </div>
        </div>
        <dl className="stats">
          {STATS.map((s) => (
            <div className="stat" key={s.label}>
              <dt className="stat__value">{s.value}</dt>
              <dd className="stat__label">{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
