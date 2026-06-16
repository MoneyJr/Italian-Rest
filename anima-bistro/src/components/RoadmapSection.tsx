import Image from "next/image";

const steps = [
  {
    number: "01",
    title: "Select Your Experience",
    description:
      "Choose gourmet delivery or reserve a premium table online. Browse our seasonal menu, pick your favourites, and customise your dining experience to perfection.",
    icon: "🍽️",
    cta: "Reserve a Table",
    ctaHref: "#contact",
    ctaId: "step1-cta",
  },
  {
    number: "02",
    title: "Artisanal Preparation",
    description:
      "Our chefs prepare every dish using 100% imported Italian ingredients and freshly handmade dough — rolled the same morning it's served. No shortcuts, ever.",
    icon: "👨‍🍳",
    cta: "View Menu",
    ctaHref: "#menu",
    ctaId: "step2-cta",
  },
  {
    number: "03",
    title: "Express Delivery & Joy",
    description:
      "Dispatched in specialised eco-friendly thermal packaging straight to your door within 30 minutes — or served hot at your reserved table, right on time.",
    icon: "🛵",
    cta: "Order Now",
    ctaHref: "#delivery",
    ctaId: "step3-cta",
  },
];

export default function RoadmapSection() {
  return (
    <section
      id="experience"
      className="py-24 lg:py-32 overflow-hidden"
      style={{ background: "#f5f5f0" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="ornament-divider mb-6">
            <span
              className="text-xs tracking-[0.3em] uppercase font-medium"
              style={{ color: "#7c9a6e" }}
            >
              Come Funziona
            </span>
          </div>
          <h2
            className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold mb-4"
            style={{ color: "#1c1917" }}
          >
            Your Journey Begins Here
          </h2>
          <p className="text-base max-w-lg mx-auto" style={{ color: "#78716c" }}>
            From your first click to the last bite — a seamless, elegant experience
            built around the art of Italian hospitality.
          </p>
        </div>

        {/* Steps */}
        <div className="relative grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-6">
          {/* Connector line (desktop) */}
          <div
            className="hidden lg:block absolute top-12 left-[calc(16.66%+2rem)] right-[calc(16.66%+2rem)]"
            style={{
              height: "1px",
              background:
                "repeating-linear-gradient(90deg, #d6d3d1 0, #d6d3d1 6px, transparent 6px, transparent 14px)",
            }}
          />

          {steps.map((step, i) => (
            <div
              key={step.number}
              className="relative flex flex-col hover-lift"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              {/* Card */}
              <div
                className="flex-1 p-8 rounded-3xl flex flex-col"
                style={{
                  background: "#fafaf9",
                  border: "1px solid #e7e5e4",
                  boxShadow: "0 2px 24px rgba(28,25,23,0.04)",
                }}
              >
                {/* Step number + icon */}
                <div className="flex items-center justify-between mb-8">
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl"
                    style={{
                      background:
                        i === 0
                          ? "#fdf0ea"
                          : i === 1
                          ? "#f5f5f0"
                          : "#eef3eb",
                    }}
                  >
                    {step.icon}
                  </div>
                  <span
                    className="font-serif text-5xl font-bold tabular-nums leading-none"
                    style={{ color: "#e7e5e4" }}
                  >
                    {step.number}
                  </span>
                </div>

                {/* Content */}
                <h3
                  className="font-serif text-2xl font-bold mb-3 leading-snug"
                  style={{ color: "#1c1917" }}
                >
                  {step.title}
                </h3>
                <p
                  className="text-sm leading-relaxed flex-1 mb-8"
                  style={{ color: "#78716c" }}
                >
                  {step.description}
                </p>

                {/* CTA */}
                <a
                  href={step.ctaHref}
                  id={step.ctaId}
                  className="inline-flex items-center gap-2 text-sm font-medium group"
                  style={{ color: i === 2 ? "#7c9a6e" : "#c4704f" }}
                >
                  {step.cta}
                  <span className="transition-transform duration-250 group-hover:translate-x-1">
                    →
                  </span>
                </a>

                {/* Bottom accent line */}
                <div
                  className="absolute bottom-0 left-8 right-8 h-0.5 rounded-full"
                  style={{
                    background:
                      i === 0
                        ? "#c4704f"
                        : i === 1
                        ? "#c9a96e"
                        : "#7c9a6e",
                    opacity: 0.4,
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Trust bar */}
        <div
          className="mt-16 py-6 px-8 rounded-2xl flex flex-wrap items-center justify-center gap-x-12 gap-y-4"
          style={{
            background: "#fafaf9",
            border: "1px solid #e7e5e4",
          }}
        >
          {[
            { icon: "🌿", text: "100% Organic Ingredients" },
            { icon: "🇮🇹", text: "Imported from Italy" },
            { icon: "♻️", text: "Eco-Friendly Packaging" },
            { icon: "⏱️", text: "30-Minute Guarantee" },
          ].map((item) => (
            <div key={item.text} className="flex items-center gap-2.5">
              <span className="text-lg">{item.icon}</span>
              <span className="text-sm font-medium" style={{ color: "#78716c" }}>
                {item.text}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
