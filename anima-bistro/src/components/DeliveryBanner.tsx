import Image from "next/image";

const features = [
  {
    icon: "🚴",
    title: "Free Delivery",
    subtitle: "over €40",
    description: "Complimentary delivery for all orders above €40 within our delivery zone.",
    id: "feature-delivery",
  },
  {
    icon: "📍",
    title: "Real-Time Tracking",
    subtitle: "Live GPS",
    description: "Follow your order every step of the way with our real-time GPS tracking.",
    id: "feature-tracking",
  },
  {
    icon: "🔥",
    title: "Hot & Fresh",
    subtitle: "Guaranteed",
    description: "Eco-thermal packaging ensures your meal arrives at perfect temperature.",
    id: "feature-fresh",
  },
];

export default function DeliveryBanner() {
  return (
    <section
      id="delivery"
      className="py-24 lg:py-32 relative overflow-hidden"
      style={{ background: "#1c1917" }}
    >
      {/* Decorative blobs */}
      <div
        className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-10 blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(circle, #c4704f 0%, transparent 70%)" }}
      />
      <div
        className="absolute bottom-0 left-0 w-72 h-72 rounded-full opacity-10 blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(circle, #7c9a6e 0%, transparent 70%)" }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text & Features */}
          <div>
            {/* Badge */}
            <div
              className="inline-flex items-center gap-2 mb-8 px-4 py-1.5 rounded-full text-xs tracking-[0.2em] uppercase font-medium"
              style={{
                background: "rgba(196,112,79,0.15)",
                border: "1px solid rgba(196,112,79,0.3)",
                color: "#e8a98a",
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#c4704f]" />
              Delivery Service
            </div>

            <h2
              className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6"
              style={{ color: "#fafaf9" }}
            >
              Bring L&apos;Anima
              <br />
              <span
                className="font-elegant italic font-light"
                style={{ color: "#c9a96e" }}
              >
                to Your Home.
              </span>
            </h2>

            <p className="text-base mb-12 max-w-md leading-relaxed" style={{ color: "#a8a29e" }}>
              Can&apos;t make it to the bistro? We bring the full L&apos;Anima experience
              directly to you — same dishes, same quality, same soul.
            </p>

            {/* Features micro-grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-12">
              {features.map((f) => (
                <div
                  key={f.id}
                  id={f.id}
                  className="group p-5 rounded-2xl transition-all duration-300 hover:scale-[1.03] cursor-default"
                  style={{
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.08)",
                  }}
                >
                  <div className="text-3xl mb-3">{f.icon}</div>
                  <div
                    className="font-serif text-base font-semibold leading-snug"
                    style={{ color: "#fafaf9" }}
                  >
                    {f.title}
                  </div>
                  <div
                    className="text-xs font-medium mb-2"
                    style={{ color: "#c4704f" }}
                  >
                    {f.subtitle}
                  </div>
                  <p className="text-xs leading-relaxed" style={{ color: "#78716c" }}>
                    {f.description}
                  </p>
                </div>
              ))}
            </div>

            {/* CTA */}
            <a
              href="#"
              id="order-online-btn"
              className="group inline-flex items-center gap-3 px-8 py-4 rounded-full text-sm font-semibold transition-all duration-300 hover:scale-[1.04] hover:shadow-2xl"
              style={{
                background: "#c4704f",
                color: "#fafaf9",
                boxShadow: "0 8px 32px rgba(196,112,79,0.35)",
              }}
            >
              Order Online Now
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </a>

            <p className="mt-4 text-xs" style={{ color: "#57534e" }}>
              Available Mon–Sun · 11:30–22:30 · Zone up to 8 km
            </p>
          </div>

          {/* Right: Image collage */}
          <div className="relative hidden lg:block">
            {/* Main image */}
            <div
              className="relative rounded-3xl overflow-hidden hover-lift"
              style={{
                height: "480px",
                boxShadow: "0 32px 80px rgba(0,0,0,0.5)",
              }}
            >
              <Image
                src="/pasta.jpg"
                alt="Handmade Italian pasta delivered fresh to your door"
                fill
                className="object-cover"
                quality={85}
              />
              <div
                className="absolute inset-0"
                style={{
                  background: "linear-gradient(180deg, transparent 50%, rgba(28,25,23,0.7) 100%)",
                }}
              />
              <div className="absolute bottom-6 left-6 right-6">
                <div className="font-serif text-xl font-semibold" style={{ color: "#fafaf9" }}>
                  Tagliatelle al Tartufo
                </div>
                <div className="text-sm" style={{ color: "#a8a29e" }}>
                  Signature Handmade Pasta
                </div>
              </div>
            </div>

            {/* Floating pizza thumbnail */}
            <div
              className="absolute -bottom-6 -left-8 rounded-2xl overflow-hidden border-4 hover-lift"
              style={{
                width: "180px",
                height: "180px",
                borderColor: "#1c1917",
                boxShadow: "0 16px 40px rgba(0,0,0,0.4)",
              }}
            >
              <Image
                src="/pizza.jpg"
                alt="Stone-baked Neapolitan pizza"
                fill
                className="object-cover"
                quality={80}
              />
            </div>

            {/* Floating stat badge */}
            <div
              className="absolute -top-6 -right-4 px-5 py-3 rounded-2xl"
              style={{
                background: "#c4704f",
                boxShadow: "0 8px 24px rgba(196,112,79,0.4)",
              }}
            >
              <div className="font-serif text-2xl font-bold" style={{ color: "#fafaf9" }}>
                ≤ 30
              </div>
              <div className="text-xs tracking-wide uppercase" style={{ color: "rgba(255,255,255,0.8)" }}>
                Minutes
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
