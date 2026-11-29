const COLUMNS = [
  {
    className: "footer-showcase1",
    title: "Features",
    links: [
      ["Link Editor", "https://tinyurl.com/app/features/custom-links"],
      ["Link Management", "https://tinyurl.com/app/features/link-management"],
      ["Branded Links", "https://tinyurl.com/app/features/branded-links"],
      ["Short URL Tracking", "https://tinyurl.com/app/features/link-analytics"],
      ["QR Code Generator", "https://tinyurl.com/app/features/qr-code-generator"],
      ["Short URL API", "https://tinyurl.com/app/features/url-shortener-api"],
    ],
  },
  {
    className: "footer-showcase2",
    title: "Resources",
    links: [
      ["Blog", "https://tinyurl.com/app/blog"],
      ["Developers", "https://tinyurl.com/app/dev"],
      ["Our Proven Success", "https://tinyurl.com/app/proven-process"],
      ["About Us", "https://tinyurl.com/app/about-us"],
    ],
  },
  {
    className: "footer-showcase3",
    title: "Contact Us",
    links: [
      ["Help Desk", "https://tinyurl.com/app/helpdesk"],
      ["Contact Sales", "https://tinyurl.com/app/contact-sales"],
      ["Contact Support", "https://tinyurl.com/app/freescout"],
      ["Report Abuse", "https://tinyurl.com/app/freescout"],
    ],
  },
  {
    className: "footer-showcase4",
    title: "Legal",
    links: [
      ["Terms of Service", "https://tinyurl.com/app/terms"],
      ["Privacy Policy", "https://tinyurl.com/app/privacy-policy"],
      ["Cookie Policy", "https://tinyurl.com/app/cookies-policy"],
      ["Accessibility Statement", "https://tinyurl.com/app/accessibility"],
      ["Privacy Manager", "https://tinyurl.com/app/privacy-manager"],
    ],
  },
];

const SOCIALS = [
  ["https://www.facebook.com/p/TinyURL-100063912786274/", "fa-facebook-f", "Facebook"],
  ["https://www.instagram.com/tinyurl_official/", "fa-instagram", "Instagram"],
  ["https://www.linkedin.com/company/tinyurl/", "fa-linkedin-in", "LinkedIn"],
  ["https://x.com/tinyurl", "fa-x-twitter", "X"],
];

export default function Footer() {
  return (
    <footer>
      <div className="footer-showcase">
        {COLUMNS.map((column) => (
          <div key={column.title} className={column.className}>
            <h3>{column.title}</h3>
            {column.links.map(([label, href]) => (
              <p key={label}>
                <a href={href}>{label}</a>
              </p>
            ))}
          </div>
        ))}

        <div className="footer-end">
          <div className="social-icons">
            {SOCIALS.map(([href, icon, label]) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
              >
                <i className={`fa-brands ${icon}`}></i>
              </a>
            ))}
          </div>
          <div className="footer-company">
            <h2 className="footer-logo">TINYURL</h2>
            <p>
              © 2026 TinyURL LLC<br /> &ensp;All rights reserved
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
