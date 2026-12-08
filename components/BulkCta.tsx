import { Icon } from "./Icon";

export function BulkCta() {
  return (
    <section className="cta-wrap">
      <div className="container">
        <div className="cta">
          <div>
            <h2 className="t-h1 cta__title">Ordering 500+ pieces or need your own branding?</h2>
            <p className="t-body-md cta__text">
              Get tiered bulk pricing, custom printing and a dedicated account manager. We reply within one business day.
            </p>
          </div>
          <div className="cta__actions">
            <a href="#" className="btn btn--accent">Get a bulk quote</a>
            <a href="#" className="btn btn--secondary"><Icon name="chat" />Chat on WhatsApp</a>
          </div>
        </div>
      </div>
    </section>
  );
}
