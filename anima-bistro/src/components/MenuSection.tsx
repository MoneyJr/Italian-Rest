"use client";
import { useState } from "react";

type MenuItem = {
  name: string;
  description: string;
  price: string;
  badge?: string;
};

type MenuCategory = {
  id: string;
  label: string;
  emoji: string;
  items: MenuItem[];
};

const menuData: MenuCategory[] = [
  {
    id: "antipasti",
    label: "Antipasti",
    emoji: "🫒",
    items: [
      {
        name: "Burrata Pugliese",
        description: "Creamy burrata from Puglia, heirloom tomatoes, aged balsamic, basil oil",
        price: "€16",
        badge: "Chef's Choice",
      },
      {
        name: "Carpaccio di Manzo",
        description: "Thinly sliced Piedmontese beef, rocket, shaved Grana Padano, truffle oil",
        price: "€19",
      },
      {
        name: "Bruschetta al Tartufo",
        description: "Sourdough crostini, black truffle cream, wild mushrooms, fresh thyme",
        price: "€14",
        badge: "Seasonal",
      },
      {
        name: "Fritto Misto di Mare",
        description: "Lightly fried Adriatic calamari, prawns, zucchini, citrus aioli",
        price: "€22",
      },
      {
        name: "Vitello Tonnato",
        description: "Slow-roasted veal, creamy tuna sauce, caper berries, crispy capers",
        price: "€18",
      },
    ],
  },
  {
    id: "pasta",
    label: "Primi / Pasta",
    emoji: "🍝",
    items: [
      {
        name: "Tagliatelle al Tartufo",
        description: "Handmade egg tagliatelle, Umbrian black truffle, Parmigiano Reggiano 24-month",
        price: "€28",
        badge: "Signature",
      },
      {
        name: "Cacio e Pepe",
        description: "Tonnarelli pasta, Pecorino Romano DOP, Sichuan & Tellicherry black pepper",
        price: "€22",
      },
      {
        name: "Pappardelle al Cinghiale",
        description: "Wide pappardelle, slow-braised Tuscan wild boar ragù, juniper, red wine",
        price: "€26",
        badge: "Chef's Choice",
      },
      {
        name: "Ravioli di Ricotta",
        description: "Hand-folded ricotta & spinach ravioli, sage browned butter, hazelnuts",
        price: "€24",
      },
      {
        name: "Risotto ai Funghi Porcini",
        description: "Carnaroli risotto, dried & fresh porcini, mascarpone, Parmigiano mantecato",
        price: "€25",
      },
    ],
  },
  {
    id: "pizza",
    label: "Pizza",
    emoji: "🍕",
    items: [
      {
        name: "Margherita DOP",
        description: "San Marzano D.O.P. tomatoes, fior di latte mozzarella, fresh basil, EVO oil",
        price: "€18",
        badge: "Classic",
      },
      {
        name: "Pizza al Tartufo Bianco",
        description: "Bianco base, stracciatella, black truffle shavings, fresh rocket, lemon zest",
        price: "€32",
        badge: "Signature",
      },
      {
        name: "Diavola Piccante",
        description: "San Marzano tomato, fior di latte, Calabrian 'Nduja, Gaeta olives, chilli oil",
        price: "€22",
      },
      {
        name: "Prosciutto e Burrata",
        description: "Tomato base, burrata, 24-month Prosciutto di Parma, cherry tomatoes, basil",
        price: "€26",
        badge: "Chef's Choice",
      },
      {
        name: "Quattro Formaggi",
        description: "Fior di latte, Gorgonzola DOP, Pecorino Romano, Parmigiano Reggiano, honey",
        price: "€24",
      },
    ],
  },
  {
    id: "dolci",
    label: "Dolci & Wine",
    emoji: "🍷",
    items: [
      {
        name: "Tiramisù Classico",
        description: "Savoiardi, Illy espresso, Marsala Mascarpone cream, bitter cocoa — made in-house",
        price: "€12",
        badge: "Must Try",
      },
      {
        name: "Panna Cotta al Pistacchio",
        description: "Silky Sicilian pistachio panna cotta, wild berry coulis, toasted pistachios",
        price: "€11",
      },
      {
        name: "Barolo Chinato",
        description: "Cogno Barolo Chinato digestif — quinine, spice, aged Nebbiolo — served 60ml",
        price: "€16",
        badge: "Digestif",
      },
      {
        name: "Brunello di Montalcino",
        description: "Biondi-Santi, Tuscany 2018 — earthy cherry, leather, violet, full-bodied",
        price: "€28 / glass",
        badge: "Fine Wine",
      },
      {
        name: "Affogato al Caffè",
        description: "Double Illy espresso shot poured over premium Madagascan vanilla gelato",
        price: "€9",
      },
    ],
  },
];

export default function MenuSection() {
  const [activeTab, setActiveTab] = useState("antipasti");
  const [cart, setCart] = useState<Record<string, number>>({});

  const activeCategory = menuData.find((c) => c.id === activeTab)!;

  const addToCart = (itemName: string) => {
    setCart((prev) => ({ ...prev, [itemName]: (prev[itemName] || 0) + 1 }));
  };

  const totalItems = Object.values(cart).reduce((a, b) => a + b, 0);

  return (
    <section id="menu" className="py-24 lg:py-32" style={{ background: "#fafaf9" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="ornament-divider mb-6">
            <span className="text-xs tracking-[0.3em] uppercase font-medium" style={{ color: "#c4704f" }}>
              Il Menù
            </span>
          </div>
          <h2
            className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold mb-4"
            style={{ color: "#1c1917" }}
          >
            A Taste of Italy
          </h2>
          <p className="text-base max-w-xl mx-auto" style={{ color: "#78716c" }}>
            Each dish is crafted from 100% imported Italian ingredients, seasonal
            produce, and recipes passed down through generations.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex justify-center mb-12">
          <div
            className="inline-flex items-center p-1.5 rounded-2xl gap-1"
            style={{ background: "#f5f5f0", border: "1px solid #e7e5e4" }}
          >
            {menuData.map((cat) => (
              <button
                key={cat.id}
                id={`tab-${cat.id}`}
                onClick={() => setActiveTab(cat.id)}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-250"
                style={{
                  background: activeTab === cat.id ? "#1c1917" : "transparent",
                  color: activeTab === cat.id ? "#fafaf9" : "#78716c",
                  boxShadow:
                    activeTab === cat.id
                      ? "0 2px 12px rgba(28,25,23,0.2)"
                      : "none",
                  transform: activeTab === cat.id ? "scale(1.02)" : "scale(1)",
                }}
              >
                <span>{cat.emoji}</span>
                <span className="hidden sm:inline">{cat.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Cart Summary (if items added) */}
        {totalItems > 0 && (
          <div
            className="flex items-center justify-between mb-8 px-5 py-4 rounded-2xl"
            style={{
              background: "#eef3eb",
              border: "1px solid #a3b899",
            }}
          >
            <div className="flex items-center gap-3">
              <span className="text-xl">🛒</span>
              <span className="text-sm font-medium" style={{ color: "#1c1917" }}>
                {totalItems} item{totalItems !== 1 ? "s" : ""} in your preview order
              </span>
            </div>
            <button
              className="text-xs font-medium px-4 py-2 rounded-full transition-all hover:opacity-80"
              style={{ background: "#7c9a6e", color: "#fafaf9" }}
              onClick={() => setCart({})}
            >
              Clear
            </button>
          </div>
        )}

        {/* Menu Items Grid */}
        <div
          key={activeTab}
          className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-0"
          style={{ animation: "fadeInUp 0.4s cubic-bezier(0.22, 1, 0.36, 1) both" }}
        >
          {activeCategory.items.map((item, i) => (
            <div
              key={item.name}
              className="group py-6"
              style={{
                borderBottom: "1px solid #e7e5e4",
                animationDelay: `${i * 60}ms`,
              }}
            >
              <div className="flex items-start justify-between gap-4">
                {/* Name + description */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2.5 mb-1 flex-wrap">
                    <h3
                      className="font-serif text-lg font-semibold leading-snug"
                      style={{ color: "#1c1917" }}
                    >
                      {item.name}
                    </h3>
                    {item.badge && (
                      <span
                        className="text-xs font-medium px-2.5 py-0.5 rounded-full shrink-0"
                        style={{
                          background:
                            item.badge === "Signature" || item.badge === "Chef's Choice"
                              ? "#fdf0ea"
                              : item.badge === "Fine Wine" || item.badge === "Digestif"
                              ? "#eef3eb"
                              : "#fdf0ea",
                          color:
                            item.badge === "Signature" || item.badge === "Chef's Choice"
                              ? "#c4704f"
                              : item.badge === "Fine Wine" || item.badge === "Digestif"
                              ? "#7c9a6e"
                              : "#c4704f",
                        }}
                      >
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <p className="text-sm leading-relaxed" style={{ color: "#a8a29e" }}>
                    {item.description}
                  </p>
                </div>

                {/* Price + Add */}
                <div className="flex flex-col items-end gap-2 shrink-0 pt-0.5">
                  <span
                    className="font-serif text-lg font-semibold tabular-nums"
                    style={{ color: "#1c1917" }}
                  >
                    {item.price}
                  </span>
                  <button
                    id={`add-${item.name.toLowerCase().replace(/\s+/g, "-")}`}
                    onClick={() => addToCart(item.name)}
                    className="text-xs font-medium px-3 py-1.5 rounded-full border transition-all duration-250 opacity-0 group-hover:opacity-100 hover:scale-105"
                    style={{
                      borderColor: cart[item.name] ? "#7c9a6e" : "#d6d3d1",
                      color: cart[item.name] ? "#7c9a6e" : "#78716c",
                      background: cart[item.name] ? "#eef3eb" : "transparent",
                    }}
                  >
                    {cart[item.name] ? `✓ ${cart[item.name]} added` : "+ Add"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer CTA */}
        <div className="text-center mt-14">
          <p className="text-sm mb-5" style={{ color: "#a8a29e" }}>
            Full menu available in-house. Prices include VAT. Allergen info on request.
          </p>
          <a
            href="#contact"
            id="menu-reserve-btn"
            className="inline-flex items-center gap-3 px-8 py-3.5 rounded-full text-sm font-semibold transition-all duration-300 hover:scale-[1.04] hover:shadow-lg"
            style={{
              background: "#1c1917",
              color: "#fafaf9",
              boxShadow: "0 4px 20px rgba(28,25,23,0.15)",
            }}
          >
            Reserve Your Table
            <span>→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
