export type FooterLink = { label: string; href: string; external?: boolean };
export type FooterLinkGroup = { title: string; links: FooterLink[] };

export type FooterProps = {
  brand?: string;
  headline?: string;
  description?: string;
  groups?: FooterLinkGroup[];
  products?: FooterLink[];
  email?: string;
  copyrightName?: string;
  note?: string;
  className?: string;
};

export const defaultProducts: FooterLink[] = [
  { label: "Gas Retail & Delivery", href: "https://gas.journey18miles.com" },
  { label: "Hardware Retail & Delivery", href: "https://hardware.journey18miles.com" },
  { label: "Grocery Retail & Delivery", href: "https://grocery.journey18miles.com" },
  { label: "Mining Marketplace", href: "https://mining.journey18miles.com" },
  { label: "Parametric Video Engine", href: "https://video.journey18miles.com" },
  { label: "Accommodation Booking", href: "https://stays.journey18miles.com" },
  { label: "Medical Appointments", href: "https://medical.journey18miles.com" },
  { label: "Change Swipe Card", href: "https://swipe.journey18miles.com" },
  { label: "Recursive", href: "https://recursive.journey18miles.com" },
  { label: "Personal Finance", href: "https://finance.journey18miles.com" },
  { label: "AI Corporate Integration", href: "https://ai.journey18miles.com" }
];

const defaultGroups: FooterLinkGroup[] = [
  { title: "Company", links: [
    { label: "Home", href: "https://journey18miles.com" },
    { label: "Services", href: "https://journey18miles.com/#services" },
    { label: "Contact", href: "https://journey18miles.com/#contact" }
  ]},
  { title: "Contact", links: [
    { label: "admin@journey18miles.com", href: "mailto:admin@journey18miles.com" },
    { label: "LinkedIn", href: "https://linkedin.com", external: true },
    { label: "X / Twitter", href: "https://x.com", external: true }
  ]}
];

export function Footer({
  brand = "Journey 18 Miles",
  headline = "Digital products for real-world industries.",
  description = "We build practical digital products, platforms and automation for businesses and the people they serve.",
  groups = defaultGroups,
  products = defaultProducts,
  email = "admin@journey18miles.com",
  copyrightName = "Journey 18 Miles",
  note = "Digital Products • Platforms • Technology",
  className = ""
}: FooterProps) {
  const allGroups = [{ title: "Products", links: products }, ...groups];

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
          {allGroups.map((group) => (
            <div key={group.title}>
              <h3 className="j18m-footer__heading">{group.title}</h3>
              <nav className="j18m-footer__links" aria-label={group.title}>
                {group.links.map((link) => (
                  <a key={`${link.label}-${link.href}`} href={link.href}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noopener noreferrer" : undefined}>{link.label}</a>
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
