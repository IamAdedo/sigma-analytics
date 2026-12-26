"use client";

import { useState } from "react";
import Link from "next/link";

export function BrandMark() {
  return (
    <Link className="brand" href="/" aria-label="Sigma Analytics home">
      <span className="brand-mark" aria-hidden="true">Σ</span>
      <span className="brand-name">SIGMA <span>ANALYTICS</span></span>
    </Link>
  );
}

export default function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <BrandMark />
        <button
          className="nav-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="site-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span></span><span></span><span></span>
        </button>
        <nav className={`site-nav${open ? " open" : ""}`} id="site-nav" aria-label="Primary">
          <Link href="/#services" onClick={() => setOpen(false)}>Services</Link>
          <Link href="/#work" onClick={() => setOpen(false)}>Work</Link>
          <Link href="/#process" onClick={() => setOpen(false)}>Process</Link>
          <Link href="/#about" onClick={() => setOpen(false)}>About</Link>
          <Link className="btn btn-primary btn-small" href="/#contact" onClick={() => setOpen(false)}>
            Start a project
          </Link>
        </nav>
      </div>
    </header>
  );
}
