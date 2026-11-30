"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";

export function MainNavigation({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  return (
    <div className="navigation-controls" onKeyDown={(event) => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        toggle.current?.focus();
      }
    }}>
      <button ref={toggle} className="menu" type="button" aria-expanded={open} aria-controls="navigation"
        onClick={() => setOpen(!open)}>
        {open ? "Chiudi" : "Menu"}
      </button>
      <nav id="navigation" className={open ? "mainnav open" : "mainnav"}
        aria-label="Navigazione principale" onClick={(event) => {
          if (event.target instanceof Element && event.target.closest("a")) setOpen(false);
        }}>
        {children}
      </nav>
    </div>
  );
}

const subscribe = () => () => {};
const clientReady = () => true;
const serverReady = () => false;

export function DraftForm({ children, reply }: { children: ReactNode; reply: string }) {
  const ready = useSyncExternalStore(subscribe, clientReady, serverReady);
  const [submitted, setSubmitted] = useState(false);

  return (
    <form onSubmit={(event) => {
      event.preventDefault();
      setSubmitted(true);
    }}>
      <fieldset disabled={!ready}>{children}</fieldset>
      <div className={submitted ? "grazie" : "draft-status"} role="status">{submitted ? reply : ""}</div>
    </form>
  );
}

export function AnimatedFigure({ kind, label, children }: { kind: "conv" | "cost"; label: string; children: ReactNode }) {
  const figure = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = figure.current;
    if (!element || !("IntersectionObserver" in window) ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        setVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.15 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <figure ref={figure} className={visible ? kind + " animate vis" : kind} role="img" aria-label={label}>
      {children}
    </figure>
  );
}

export function LegacyHashRedirect({ routes }: { routes: Record<string, string> }) {
  useEffect(() => {
    function redirect() {
      const id = window.location.hash.slice(1);
      if (Object.hasOwn(routes, id)) window.location.replace(routes[id]);
    }
    redirect();
    window.addEventListener("hashchange", redirect);
    return () => window.removeEventListener("hashchange", redirect);
  }, [routes]);
  return null;
}
