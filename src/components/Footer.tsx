export type FooterLink = { label: string; href: string; external?: boolean };
export type FooterLinkGroup = { title: string; links: FooterLink[] };

export type FooterProps = {
  brand?: string;
  headline?: string;
  description?: string;
  groups?: FooterLinkGroup[];
  email?: string;
  copyrightName?: string;
  note?: string;
  className?: string;
};

const defaultGroups: FooterLinkGroup[] = [
  { title: "Company", links: [
    { label: "Home", href: "/" },
    { label: "Products", href: "/#products" },
    { label: "Services", href: "/#services" }
  ]},
  { title: "Contact", links: [
    { label: "Email us", href: "mailto:admin@journey18miles.com" },
    { label: "LinkedIn", href: "https://linkedin.com", external: true },
    { label: "X", href: "https://x.com", external: true }
  ]}
];

export function Footer({
  brand = "Journey 18 Miles",
  headline = "Digital products for real-world industries.",
  description = "We build practical digital products, platforms and automation for businesses and the people they serve.",
  groups = defaultGroups,
  email = "admin@journey18miles.com",
  copyrightName = "Journey 18 Miles",
  note = "Digital Products • Platforms • Technology",
  className = ""
}: FooterProps) {
  return (
    <footer className={`j18m-footer ${className}`}>
      <div className="j18m-footer__texture" aria-hidden="true" />
      <div className="j18m-footer__inner">
        <div className="j18m-footer__grid">
          <div className="j18m-footer__brand">
            <div className="j18m-eyebrow">{brand}</div>
            <h2>{headline}</h2>
            <p>{description}</p>
            <a className="j18m-footer__email" href={`mailto:${email}`}>{email}</a>
          </div>

          {groups.map((group) => (
            <div key={group.title}>
              <h3 className="j18m-footer__heading">{group.title}</h3>
              <nav className="j18m-footer__links" aria-label={group.title}>
                {group.links.map((link) => (
                  <a
                    key={`${link.label}-${link.href}`}
                    href={link.href}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noopener noreferrer" : undefined}
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            </div>
          ))}
        </div>

        <div className="j18m-footer__bottom">
          <span>© {new Date().getFullYear()} {copyrightName}</span>
          <span>{note}</span>
        </div>
      </div>
    </footer>
  );
}
