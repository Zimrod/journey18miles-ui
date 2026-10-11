'use client';

import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

export type NavLink = { label: string; href: string };
export type NavbarAction = { label: string; href: string; external?: boolean };

export type NavbarProps = {
  brand?: string;
  brandHref?: string;
  links?: NavLink[];
  action?: NavbarAction;
  className?: string;
};

const defaultLinks: NavLink[] = [
  { label: "Products", href: "#products" },
  { label: "Technology", href: "#technology" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" }
];

export function Navbar({
  brand = "Journey18Miles",
  brandHref = "/",
  links = defaultLinks,
  action,
  className = ""
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className={`j18m-navbar ${className}`}>
      <div className="j18m-navbar__inner">
        <a className="j18m-brand" href={brandHref} aria-label={`${brand} home`}>
          {brand === "Journey18Miles" ? (
            <>Journey<span>18</span>Miles</>
          ) : brand}
        </a>

        <nav className="j18m-navbar__links" aria-label="Main navigation">
          {links.map((link) => (
            <a key={`${link.label}-${link.href}`} href={link.href}>{link.label}</a>
          ))}
          {action && (
            <a
              className="j18m-navbar__action"
              href={action.href}
              target={action.external ? "_blank" : undefined}
              rel={action.external ? "noopener noreferrer" : undefined}
            >
              {action.label}<ArrowUpRight size={15} aria-hidden="true" />
            </a>
          )}
        </nav>

        <button
          type="button"
          className="j18m-navbar__toggle"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {menuOpen && (
        <nav className="j18m-mobile-nav" aria-label="Mobile navigation">
          {links.map((link) => (
            <a key={`${link.label}-${link.href}`} href={link.href} onClick={() => setMenuOpen(false)}>
              {link.label}
            </a>
          ))}
          {action && (
            <a
              className="j18m-navbar__action"
              href={action.href}
              target={action.external ? "_blank" : undefined}
              rel={action.external ? "noopener noreferrer" : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {action.label}<ArrowUpRight size={15} aria-hidden="true" />
            </a>
          )}
        </nav>
      )}
    </header>
  );
}
