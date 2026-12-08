// Swap the placeholders for real client logos
const CLIENTS = ["Apollo", "Aprilia", "Bank of Baroda", "Blue Dart", "Client logo", "Client logo", "Client logo"];

export function Clients() {
  const items = [...CLIENTS, ...CLIENTS]; // duplicated for a seamless loop
  return (
    <section className="clients">
      <div className="container clients__head">
        <h2 className="t-h3">Ordered by brands and institutions across India</h2>
        <p className="t-body-sm muted">From hospitals and banks to government bodies</p>
      </div>
      <div className="marquee" aria-label="Client list">
        <div className="marquee__track">
          {items.map((c, i) => (
            <div className="marquee__item" key={i} aria-hidden={i >= CLIENTS.length}>
              <span>{c}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
