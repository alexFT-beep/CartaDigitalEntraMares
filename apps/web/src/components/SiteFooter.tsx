import { ENTRE_MARES_BRAND } from "@entre-mares/shared";

interface SocialDefinition {
  key: keyof typeof ENTRE_MARES_BRAND.socialLinks;
  label: string;
  svgPath: string;
}

// Iconos y enlaces heredados literalmente de feature/carta-digital (js/app.js)
const SOCIAL_DEFINITIONS: readonly SocialDefinition[] = [
  {
    key: "instagram",
    label: "Instagram de Entre Mares",
    svgPath:
      "M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3Z"
  },
  {
    key: "tiktok",
    label: "TikTok de Entre Mares",
    svgPath:
      "M16.6 5.82s.51.5 0 0A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6c0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64c0 3.33 2.76 5.7 5.69 5.7c3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48Z"
  },
  {
    key: "facebook",
    label: "Facebook de Entre Mares",
    svgPath:
      "M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z"
  }
];

export function SiteFooter() {
  const address = ENTRE_MARES_BRAND.address.trim();
  const schedule = ENTRE_MARES_BRAND.schedule.trim();
  const hasFooterInfo = Boolean(address || schedule);

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div
          id="social-links"
          className="social-links"
          aria-label="Redes sociales de Entre Mares"
        >
          {SOCIAL_DEFINITIONS.map((item) => {
            const url = ENTRE_MARES_BRAND.socialLinks[item.key].trim();
            if (!url) return null;

            return (
              <a
                key={item.key}
                className="social-circle-link"
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.label}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path fill="currentColor" d={item.svgPath} />
                </svg>
              </a>
            );
          })}
        </div>

        <p className="footer-brand">
          <span className="footer-brand-name">{ENTRE_MARES_BRAND.name}</span>
          <span className="footer-brand-sep" aria-hidden="true">
            ·
          </span>
          <span className="footer-brand-sub">{ENTRE_MARES_BRAND.subtitle}</span>
        </p>

        <p className="footer-bio">
          En Entre Mares celebramos la riqueza de la cocina marina peruana y la fusión nikkei,
          preparando ceviches frescos, arroces llenos de sabor y makis artesanales hechos al
          momento para compartir en buena mesa.
        </p>

        {hasFooterInfo ? (
          <div id="footer-info" className="footer-info">
            {address ? <p>{address}</p> : null}
            {schedule ? <p>{schedule}</p> : null}
          </div>
        ) : null}
      </div>
    </footer>
  );
}
