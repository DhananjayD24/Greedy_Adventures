"use client";

import { useEffect, useId, useRef, useState } from "react";
import { navLinks } from "@/lib/data";
import { MenuIcon, UserIcon } from "./icons";

export function Nav() {
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onClick = (event: MouseEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="nav" data-over="photo" role="banner">
      <a className="brand" href="/">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          alt="Greedy Adventures"
          width={78}
          height={36}
          className="logo-invert"
          src="/media/brand-logo.png"
        />
      </a>
      <nav className="nav-links" aria-label="Primary">
        {navLinks.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>
      <div className="nav-end">
        <div className="acct nav-menu" ref={menuRef}>
          <button
            type="button"
            className="acct-btn nav-menu-btn"
            aria-expanded={open}
            aria-controls={menuId}
            aria-label="Menu"
            onClick={() => setOpen((value) => !value)}
          >
            <MenuIcon />
          </button>
          <div className="acct-menu" id={menuId} hidden={!open}>
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
                {link.label}
              </a>
            ))}
            <button
              type="button"
              data-contact="true"
              aria-haspopup="dialog"
              onClick={() => setOpen(false)}
            >
              Contact us
            </button>
          </div>
        </div>
        <a className="btn btn-white btn-nav" href="/sign-in">
          <UserIcon />
          Sign in
        </a>
      </div>
    </header>
  );
}
