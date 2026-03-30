import { SiInstagram, SiWhatsapp } from "react-icons/si";

export default function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";

  const handleNav = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-card border-t border-border pt-12 pb-6">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/assets/infinitum_events_logo-019d3f46-6267-7059-920a-2879baa52965.png"
                alt="Infinitum Events"
                className="h-14 w-auto object-contain"
              />
              <div className="flex flex-col leading-tight">
                <span className="font-display font-bold text-base text-foreground">
                  Infinitum Events
                </span>
                <span className="text-xs text-primary font-semibold">
                  Presents JTL 2026
                </span>
              </div>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Junior Talent League 2026 — Organized by Infinitum Events,
              Visakhapatnam's premier platform for young talent to shine.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-bold text-foreground mb-4 uppercase tracking-wide text-sm">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {[
                ["About", "#about"],
                ["Events", "#events"],
                ["Prizes", "#prizes"],
                ["Register", "#register"],
                ["Contact", "#contact"],
              ].map(([label, href]) => (
                <li key={href}>
                  <button
                    type="button"
                    onClick={() => handleNav(href)}
                    className="text-muted-foreground hover:text-primary transition-colors text-sm"
                    data-ocid="footer.link"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-bold text-foreground mb-4 uppercase tracking-wide text-sm">
              Connect
            </h4>
            <div className="space-y-3">
              <a
                href="https://wa.me/917013262019"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-muted-foreground hover:text-green-400 transition-colors text-sm"
                data-ocid="footer.link"
              >
                <SiWhatsapp className="w-4 h-4" />
                +91 70132 62019
              </a>
              <a
                href="https://instagram.com/infinitumevents_"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-muted-foreground hover:text-pink-400 transition-colors text-sm"
                data-ocid="footer.link"
              >
                <SiInstagram className="w-4 h-4" />
                @infinitumevents_
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-border pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <p>© {year} Infinitum Events. All rights reserved.</p>
          <p>
            Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
              className="text-primary hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
