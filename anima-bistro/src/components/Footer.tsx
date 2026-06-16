"use client";
import Link from "next/link";

const hours = [
  { day: "Monday", time: "Closed", closed: true },
  { day: "Tuesday – Thursday", time: "12:00 – 22:30" },
  { day: "Friday – Saturday", time: "12:00 – 23:30" },
  { day: "Sunday", time: "12:00 – 21:30" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" style={{ background: "#1c1917" }}>
      {/* Inline styles for CSS-only hover effects (no JS handlers needed) */}
      <style>{`
        .footer-social-link {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.875rem;
          background: rgba(255,255,255,0.06);
          border: 1px solid rgba(255,255,255,0.1);
          color: #78716c;
          transition: border-color 0.25s, color 0.25s, transform 0.25s;
        }
        .footer-social-link:hover {
          border-color: #c4704f;
          color: #c4704f;
          transform: scale(1.1);
        }
        .footer-legal-link {
          font-size: 0.75rem;
          color: #44403c;
          transition: color 0.2s;
        }
        .footer-legal-link:hover {
          color: #a8a29e;
        }
        .footer-email-link,
        .footer-phone-link {
          font-size: 0.875rem;
          font-weight: 500;
          color: #a8a29e;
          text-decoration: none;
          border-bottom: 1px solid transparent;
          transition: border-color 0.25s, color 0.25s;
        }
        .footer-email-link:hover,
        .footer-phone-link:hover {
          color: #fafaf9;
          border-bottom-color: #c4704f;
        }
      `}</style>

      {/* Top section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">

          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="mb-6">
              <div className="font-serif text-3xl font-bold" style={{ color: "#fafaf9" }}>
                L&apos;Anima
              </div>
              <div
                className="text-xs tracking-[0.3em] uppercase font-light"
                style={{ color: "#78716c" }}
              >
                Bistro
              </div>
            </div>
            <p className="text-sm leading-relaxed mb-8" style={{ color: "#57534e" }}>
              Authentic Italian cuisine, crafted with soul since 1998. Every dish tells
              a story of tradition, passion, and the finest ingredients from Italy.
            </p>
            {/* Social icons — hover via CSS class, no JS handlers */}
            <div className="flex items-center gap-4">
              {[
                { label: "Instagram", href: "#", symbol: "◉" },
                { label: "Facebook",  href: "#", symbol: "◈" },
                { label: "TripAdvisor", href: "#", symbol: "◎" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="footer-social-link"
                >
                  {s.symbol}
                </a>
              ))}
            </div>
          </div>

          {/* Opening Hours */}
          <div>
            <h3
              className="text-xs tracking-[0.25em] uppercase font-semibold mb-6"
              style={{ color: "#c4704f" }}
            >
              Öffnungszeiten
            </h3>
            <div className="flex flex-col gap-3">
              {hours.map((h) => (
                <div key={h.day} className="flex justify-between items-baseline gap-4">
                  <span className="text-sm" style={{ color: "#57534e" }}>
                    {h.day}
                  </span>
                  <span
                    className="text-sm font-medium shrink-0"
                    style={{ color: h.closed ? "#57534e" : "#a8a29e" }}
                  >
                    {h.time}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Location & Contact */}
          <div>
            <h3
              className="text-xs tracking-[0.25em] uppercase font-semibold mb-6"
              style={{ color: "#c4704f" }}
            >
              Kontakt & Adresse
            </h3>
            <div className="flex flex-col gap-5">
              <div>
                <div className="text-xs tracking-wide uppercase mb-1" style={{ color: "#57534e" }}>
                  Address
                </div>
                <address className="not-italic text-sm leading-relaxed" style={{ color: "#a8a29e" }}>
                  Via dell&apos;Anima, 12
                  <br />
                  80121 Napoli, Italy
                </address>
              </div>
              <div>
                <div className="text-xs tracking-wide uppercase mb-1" style={{ color: "#57534e" }}>
                  Reservierungen
                </div>
                <a
                  href="tel:+390817891234"
                  id="footer-phone"
                  className="footer-phone-link"
                >
                  +39 081 789 1234
                </a>
              </div>
              <div>
                <div className="text-xs tracking-wide uppercase mb-1" style={{ color: "#57534e" }}>
                  Email
                </div>
                <a
                  href="mailto:info@lanima-bistro.it"
                  id="footer-email"
                  className="footer-email-link"
                >
                  info@lanima-bistro.it
                </a>
              </div>
            </div>
          </div>

          {/* Newsletter / Booking */}
          <div>
            <h3
              className="text-xs tracking-[0.25em] uppercase font-semibold mb-6"
              style={{ color: "#c4704f" }}
            >
              Tischreservierung
            </h3>
            <p className="text-sm mb-5 leading-relaxed" style={{ color: "#57534e" }}>
              Reserve your table online or call us directly. We look forward to
              welcoming you.
            </p>
            <a
              href="tel:+390817891234"
              id="footer-book-btn"
              className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold mb-4 transition-all duration-300 hover:scale-[1.02] hover:opacity-90"
              style={{ background: "#fafaf9", color: "#1c1917" }}
            >
              📞 Book by Phone
            </a>
            <a
              href="#"
              id="footer-online-btn"
              className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-medium transition-all duration-300 hover:scale-[1.02] hover:opacity-80"
              style={{
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.1)",
                color: "#a8a29e",
              }}
            >
              🌐 Book Online
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div
        className="border-t"
        style={{ borderColor: "rgba(255,255,255,0.06)" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs" style={{ color: "#44403c" }}>
            © {currentYear} L&apos;Anima Bistro. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {[
              { label: "Impressum",           href: "#" },
              { label: "Datenschutz",         href: "#" },
              { label: "AGB",                 href: "#" },
              { label: "Cookie-Einstellungen",href: "#" },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                id={`footer-${link.label.toLowerCase().replace(/[^a-z]/g, "")}`}
                className="footer-legal-link"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
