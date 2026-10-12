export type FooterLink = {
  label: string;
  href: string;
  external?: boolean;
};

export type FooterLinkGroup = {
  title: string;
  links: FooterLink[];
};

export type FooterProps = {
  brand: string;
  headline: string;
  description: string;
  copyrightName: string;
  note: string;
  className?: string;
};

// Shared product directory: identical across all Journey 18 Miles websites.
const defaultProducts: FooterLink[] = [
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
  { label: "AI Corporate Integration", href: "https://ai.journey18miles.com" },
];

// Shared company and contact links: identical across all Journey 18 Miles websites.
const defaultGroups: FooterLinkGroup[] = [
  {
    title: "Contact",
    links: [
      { label: "admin@journey18miles.com", href: "mailto:admin@journey18miles.com" },
      { label: "LinkedIn", href: "https://linkedin.com", external: true },
      { label: "X / Twitter", href: "https://x.com", external: true },
    ],
  },
];

export function Footer({
  brand,
  headline,
  description,
  copyrightName,
  note,
  className = "",
}: FooterProps) {
  const allGroups: FooterLinkGroup[] = [
    { title: "Products", links: defaultProducts },
    ...defaultGroups,
  ];

  return (
    <footer
      className={`relative overflow-hidden border-t border-zinc-800 bg-zinc-950 px-6 py-16 text-zinc-100 ${className}`}
    >
      {/* Subtle dotted texture, retained from the original footer design. */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        aria-hidden="true"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 30%, white 1px, transparent 1px), radial-gradient(circle at 80% 70%, white 1px, transparent 1px)",
          backgroundSize: "40px 40px, 60px 60px",
        }}
      />

      <div className="relative mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-4">
          {/* Brand / site description */}
          <div className="lg:col-span-2">
            <div className="mb-4 text-xs uppercase tracking-[0.35em] text-zinc-500">
              {brand}
            </div>

            <h2 className="mb-4 text-3xl font-black tracking-tight text-zinc-100">
              {headline}
            </h2>

            <p className="max-w-xl leading-relaxed text-zinc-400">
              {description}
            </p>
            
          </div>

          {allGroups.map((group) => (
            <div key={group.title}>
              <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-zinc-100">
                {group.title}
              </h3>

              <nav
                className="flex flex-col gap-3 text-sm text-zinc-400"
                aria-label={group.title}
              >
                {group.links.map((link) => (
                  <a
                    key={`${link.label}-${link.href}`}
                    href={link.href}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noopener noreferrer" : undefined}
                    className="transition-colors hover:text-zinc-100"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-zinc-800 pt-8 md:flex-row">
          <div className="text-center text-xs uppercase tracking-[0.25em] text-zinc-500 md:text-left">
            © {new Date().getFullYear()} {copyrightName}
          </div>

          <div className="text-center text-xs uppercase tracking-[0.25em] text-zinc-500 md:text-right">
            {note}
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
