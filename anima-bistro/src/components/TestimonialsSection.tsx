const testimonials = [
  {
    quote:
      "The truffle tagliatelle was the finest pasta I've had outside of Rome. L'Anima is a masterclass in Italian cuisine.",
    author: "Sophie Laurent",
    role: "Food Critic, Le Guide Gourmet",
    avatar: "SL",
    color: "#c4704f",
  },
  {
    quote:
      "Impeccable service, a wine list that would make a Florentine weep with joy, and dishes that taste like pure love.",
    author: "Marco Bianchi",
    role: "Michelin Inspector, Italy",
    avatar: "MB",
    color: "#7c9a6e",
  },
  {
    quote:
      "The delivery experience was astonishing — pizza arrived piping hot, and the packaging is the most elegant I've seen.",
    author: "Anna Müller",
    role: "Verified Guest",
    avatar: "AM",
    color: "#c9a96e",
  },
];

export default function TestimonialsSection() {
  return (
    <section
      className="py-24 lg:py-28 overflow-hidden"
      style={{ background: "#fafaf9" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="ornament-divider mb-6">
            <span
              className="text-xs tracking-[0.3em] uppercase font-medium"
              style={{ color: "#c9a96e" }}
            >
              Le Recensioni
            </span>
          </div>
          <h2
            className="font-serif text-4xl sm:text-5xl font-bold mb-4"
            style={{ color: "#1c1917" }}
          >
            What Our Guests Say
          </h2>
          <div className="flex items-center justify-center gap-1 mt-4">
            {Array.from({ length: 5 }).map((_, i) => (
              <span key={i} style={{ color: "#c9a96e", fontSize: "20px" }}>
                ★
              </span>
            ))}
            <span className="ml-2 text-sm font-medium" style={{ color: "#78716c" }}>
              4.9 / 5 · 847 reviews
            </span>
          </div>
        </div>

        {/* Testimonials grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={t.author}
              className="group p-8 rounded-3xl hover-lift transition-all duration-300"
              style={{
                background: "#fff",
                border: "1px solid #e7e5e4",
                boxShadow: "0 2px 24px rgba(28,25,23,0.04)",
              }}
            >
              {/* Quote mark */}
              <div
                className="font-serif text-5xl leading-none mb-4 font-bold"
                style={{ color: t.color, opacity: 0.3 }}
              >
                "
              </div>
              <p
                className="text-sm leading-relaxed mb-8 italic font-elegant text-lg"
                style={{ color: "#44403c", fontFamily: "'Cormorant Garamond', Georgia, serif" }}
              >
                {t.quote}
              </p>
              <div className="flex items-center gap-4">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold shrink-0"
                  style={{ background: t.color, color: "#fafaf9" }}
                >
                  {t.avatar}
                </div>
                <div>
                  <div
                    className="text-sm font-semibold"
                    style={{ color: "#1c1917" }}
                  >
                    {t.author}
                  </div>
                  <div className="text-xs" style={{ color: "#a8a29e" }}>
                    {t.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
