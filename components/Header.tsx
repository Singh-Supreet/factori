"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Icon } from "./Icon";
import { Logo } from "./Logo";
import { NAV_ITEMS } from "./nav";

export function Header() {
  const [open, setOpen] = useState(false);
  const openBtn = useRef<HTMLButtonElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);

  const close = useCallback(() => setOpen(false), []);

  // Focus handling, body scroll lock, Esc to close, auto-close on desktop widths
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (open) closeBtn.current?.focus();
    else if (wasOpen.current) openBtn.current?.focus();
    wasOpen.current = open;

    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    const mq = window.matchMedia("(min-width: 1101px)");
    const onMq = (e: MediaQueryListEvent) => e.matches && close();
    document.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open, close]);

  return (
    <>
      <header className="header">
        <div className="container header__inner">
          <Logo />
          <nav className="nav" aria-label="Primary">
            {NAV_ITEMS.map((item) => (
              <a key={item.label} href={item.href} className={item.active ? "is-active" : undefined} aria-current={item.active ? "page" : undefined}>
                {item.label}
              </a>
            ))}
          </nav>
          <div className="header__actions">
            <button className="icon-btn" aria-label="Search"><Icon name="search" size={20} /></button>
            <a href="#" className="header__login">Log in</a>
            <a href="#" className="btn btn--brand btn--sm">Get a quote</a>
            <button
              ref={openBtn}
              className="icon-btn menu-btn"
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen(true)}
            >
              <Icon name="menu" size={20} />
            </button>
          </div>
        </div>
      </header>

      <div className={`mobile-menu${open ? " is-open" : ""}`} id="mobile-menu" aria-hidden={!open}>
        <div className="mobile-menu__backdrop" onClick={close} />
        <div className="mobile-menu__panel" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="mobile-menu__top">
            <Logo />
            <button ref={closeBtn} className="icon-btn" aria-label="Close menu" onClick={close}>
              <Icon name="close" size={20} />
            </button>
          </div>
          <nav aria-label="Mobile">
            {NAV_ITEMS.map((item) => (
              <a key={item.label} href={item.href} className={item.active ? "is-active" : undefined} aria-current={item.active ? "page" : undefined} onClick={close}>
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mobile-menu__cta">
            <a href="#" className="btn btn--brand">Get a quote</a>
            <a href="#" className="btn btn--secondary">Log in</a>
          </div>
        </div>
      </div>
    </>
  );
}
