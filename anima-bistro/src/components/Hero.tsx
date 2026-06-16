import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero.jpg"
          alt="L'Anima Bistro interior - warm candlelit Italian restaurant"
          fill
          priority
          className="object-cover"
          quality={90}
        />
        {/* Multi-layer overlay for warmth and depth */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, rgba(28,25,23,0.72) 0%, rgba(28,25,23,0.45) 60%, rgba(196,112,79,0.18) 100%)",
          }}
        />
        {/* Bottom fade for smooth section transition */}
        <div
          className="absolute bottom-0 left-0 right-0 h-48"
          style={{
            background:
              "linear-gradient(to top, #fafaf9 0%, rgba(250,250,249,0.7) 40%, transparent 100%)",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-24 pb-32">
        <div className="max-w-3xl">
          {/* Badge */}
          <div
            className="inline-flex items-center gap-2.5 mb-8 px-4 py-2 rounded-full text-xs font-medium tracking-[0.2em] uppercase"
            style={{
              background: "rgba(250,250,249,0.12)",
              backdropFilter: "blur(12px)",
              WebkitBackdropFilter: "blur(12px)",
              border: "1px solid rgba(255,255,255,0.2)",
              color: "rgba(255,255,255,0.9)",
            }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{ background: "#c4704f" }}
            />
            Est. 1998 — Milano
          </div>

          {/* Main headline */}
          <h1
            className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[0.95] tracking-tight mb-8"
            style={{ color: "#fafaf9" }}
          >
            Cucina
            <br />
            <span
              className="font-elegant italic font-light"
              style={{ color: "#e8d5b0", fontSize: "0.95em" }}
            >
              Italiana.
            </span>
            <br />
            <span className="text-4xl sm:text-5xl md:text-6xl font-medium tracking-wide">
              Crafted With Soul.
            </span>
          </h1>

          {/* Subheadline */}
          <p
            className="text-base sm:text-lg max-w-xl leading-relaxed mb-12 font-light"
            style={{ color: "rgba(255,255,255,0.8)" }}
          >
            An authentic culinary journey through Italy, redefined for the modern
            palate. Experience handmade pasta, stone-baked pizza, and curated wines
            in the heart of the city.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <a
              href="#contact"
              id="hero-book-btn"
              className="group flex items-center gap-3 px-8 py-4 rounded-full text-sm font-semibold tracking-wide transition-all duration-300 hover:scale-[1.04] hover:shadow-2xl"
              style={{
                background: "#fafaf9",
                color: "#1c1917",
                boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
              }}
            >
              Book a Table
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </a>

            <a
              href="#menu"
              id="hero-menu-btn"
              className="group flex items-center gap-3 px-2 py-4 text-sm font-medium tracking-wide border-b"
              style={{
                color: "rgba(255,255,255,0.9)",
                borderColor: "rgba(255,255,255,0.3)",
              }}
            >
              Explore Menu
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-1.5">
                ↗
              </span>
            </a>
          </div>

          {/* Stats row */}
          <div
            className="flex items-center gap-8 mt-16 pt-8"
            style={{ borderTop: "1px solid rgba(255,255,255,0.15)" }}
          >
            {[
              { value: "25+", label: "Years of Craft" },
              { value: "100%", label: "Italian Imports" },
              { value: "4.9★", label: "Guest Rating" },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col">
                <span
                  className="font-serif text-2xl font-bold"
                  style={{ color: "#fafaf9" }}
                >
                  {stat.value}
                </span>
                <span
                  className="text-xs tracking-wide uppercase"
                  style={{ color: "rgba(255,255,255,0.55)" }}
                >
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
        style={{ color: "rgba(255,255,255,0.5)" }}
      >
        <span className="text-xs tracking-[0.2em] uppercase">Scroll</span>
        <div
          className="w-px h-10 animate-pulse"
          style={{ background: "rgba(255,255,255,0.3)" }}
        />
      </div>
    </section>
  );
}
