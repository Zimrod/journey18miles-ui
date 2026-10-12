"use client";

import { useState } from "react";
import { Menu, X, ArrowUpRight, User } from "lucide-react";
import { useAuth } from "./AuthContext";
import { AuthModal } from "./AuthModal";

export type NavLink = {
  label: string;
  href: string;
  external?: boolean;
};

export type NavbarAction = {
  label: string;
  href: string;
  external?: boolean;
};

export type NavbarProps = {
  brand: string;
  brandHref?: string;
  links: NavLink[];
  action?: NavbarAction;
  /** Enable login/register and the signed-in user menu. Requires AuthProvider above this component. */
  authEnabled?: boolean;
  className?: string;
};

function NavbarAuth() {
  const { user, logout } = useAuth();
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  return (
    <>
      <div className="j18m-navbar__account">
        {user ? (
          <>
            <button
              type="button"
              className="j18m-navbar__account-button"
              onClick={() => setUserMenuOpen((open) => !open)}
              aria-expanded={userMenuOpen}
              aria-label="Open account menu"
            >
              <User size={18} aria-hidden="true" />
              <span>{user.name || user.email?.split("@")[0] || "Account"}</span>
            </button>

            {userMenuOpen && (
              <div className="j18m-navbar__account-menu">
                <div className="j18m-navbar__account-details">
                  <p>{user.name || user.email}</p>
                  {user.email && <p>{user.email}</p>}
                </div>
                <button
                  type="button"
                  className="j18m-navbar__account-logout"
                  onClick={() => {
                    setUserMenuOpen(false);
                    logout();
                  }}
                >
                  Log out
                </button>
              </div>
            )}
          </>
        ) : (
          <button
            type="button"
            className="j18m-navbar__auth-button"
            onClick={() => setAuthModalOpen(true)}
          >
            <User size={17} aria-hidden="true" />
            <span>Log in / Register</span>
          </button>
        )}
      </div>

      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
      />
    </>
  );
}

function MobileNavbarAuth({ onNavigate }: { onNavigate: () => void }) {
  const { user, logout } = useAuth();
  const [authModalOpen, setAuthModalOpen] = useState(false);

  return (
    <>
      {user ? (
        <div className="j18m-mobile-nav__account">
          <span className="j18m-mobile-nav__account-label">
            {user.name || user.email}
          </span>
          <button
            type="button"
            className="j18m-mobile-nav__auth-button"
            onClick={() => {
              onNavigate();
              logout();
            }}
          >
            Log out
          </button>
        </div>
      ) : (
        <button
          type="button"
          className="j18m-mobile-nav__auth-button"
          onClick={() => {
            onNavigate();
            setAuthModalOpen(true);
          }}
        >
          Log in / Register
        </button>
      )}

      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
      />
    </>
  );
}

export function Navbar({
  brand,
  brandHref = "/",
  links,
  action,
  authEnabled = false,
  className = "",
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className={`j18m-navbar ${className}`}>
      <div className="j18m-navbar__inner">
        <a className="j18m-brand" href={brandHref} aria-label={`${brand} home`}>
          {brand}
        </a>

        <nav className="j18m-navbar__links" aria-label="Main navigation">
          {links.map((link) => (
            <a
              key={`${link.label}-${link.href}`}
              href={link.href}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noopener noreferrer" : undefined}
            >
              {link.label}
            </a>
          ))}

          {action && (
            <a
              className="j18m-navbar__action"
              href={action.href}
              target={action.external ? "_blank" : undefined}
              rel={action.external ? "noopener noreferrer" : undefined}
            >
              {action.label}
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          )}

          {authEnabled && <NavbarAuth />}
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
            <a
              key={`${link.label}-${link.href}`}
              href={link.href}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noopener noreferrer" : undefined}
              onClick={() => setMenuOpen(false)}
            >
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
              {action.label}
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          )}

          {authEnabled && (
            <MobileNavbarAuth onNavigate={() => setMenuOpen(false)} />
          )}
        </nav>
      )}
    </header>
  );
}
