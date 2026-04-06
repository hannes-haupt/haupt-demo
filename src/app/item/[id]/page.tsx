"use client";

import { useMemo, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { addToCart } from "../../../lib/cart";
import { withSession } from "../../../lib/session";
import { useSessionId } from "../../../lib/useSessionId";

const basePrices: Record<string, number> = {
  burger: 8.9,
  "veggie-burger": 8.5,
  "chicken-burger": 9.2,
  "fish-burger": 9.0,
  pommes: 3.2,
  "chicken-nuggets": 4.4,
  cookie: 2.0,
  brownie: 2.4,
  cola: 2.6,
  fanta: 2.6,
  sprite: 2.6,
  "ice-tea": 2.8,
  "veggie-wrap": 7.4,
  salat: 6.5,
  kartoffelsalat: 5.2,
  "burger-deluxe": 8.0,
  "haupt-special": 8.0,
  "hoegis-special": 8.0,
  mittagsmenue: 12.0,
};

const nameOverrides: Record<string, string> = {
  "veggie-burger": "Veggie Burger",
  "chicken-burger": "Chicken Burger",
  "fish-burger": "Fish Burger",
  "chicken-nuggets": "Chicken Nuggets",
  "ice-tea": "Ice Tea",
  "veggie-wrap": "Veggie Wrap",
  kartoffelsalat: "Kartoffelsalat",
};

const burgerSizes = [
  { label: "Small", delta: 0.0 },
  { label: "Medium", delta: 1.0 },
  { label: "Large", delta: 2.0 },
];

const drinkSizes = [
  { label: "250ml", price: 2.2 },
  { label: "500ml", price: 2.8 },
  { label: "1L", price: 3.6 },
];

const treatPieces = [
  { label: "1", multiplier: 1.0 },
  { label: "2", multiplier: 1.8 },
  { label: "3", multiplier: 2.6 },
];

const itemImages: Record<string, string> = {
  burger: "/ai-gericht-photos/burger/classic.png",
  "burger-deluxe": "/ai-gericht-photos/special/burger-deluxe.png",
  "haupt-special": "/ai-gericht-photos/special/haupt-special.png",
  "hoegis-special": "/ai-gericht-photos/special/hoegis-special.png",
  mittagsmenue: "/ai-gericht-photos/special/mittagsmenue.png",
  "veggie-burger": "/ai-gericht-photos/veggie/veggie-burger.png",
  "chicken-burger": "/ai-gericht-photos/burger/chicken-burger.png",
  "fish-burger": "/ai-gericht-photos/burger/fish-burger.png",
  pommes: "/ai-gericht-photos/extra/pommes.png",
  "chicken-nuggets": "/ai-gericht-photos/extra/chicken-nuggets.png",
  cookie: "/ai-gericht-photos/extra/cookie.png",
  brownie: "/ai-gericht-photos/extra/brownie.png",
  cola: "/ai-gericht-photos/getraenke/cola.png",
  fanta: "/ai-gericht-photos/getraenke/fanta.png",
  sprite: "/ai-gericht-photos/getraenke/sprite.png",
  "ice-tea": "/ai-gericht-photos/getraenke/ice-tea.png",
  "veggie-wrap": "/ai-gericht-photos/veggie/veggie-wrap.png",
  salat: "/ai-gericht-photos/veggie/salat.png",
  kartoffelsalat: "/ai-gericht-photos/veggie/kartoffelsalat.png",
};

const specialSlugs = new Set([
  "burger-deluxe",
  "haupt-special",
  "hoegis-special",
]);

function formatCurrency(value: number) {
  return new Intl.NumberFormat("de-DE", {
    style: "currency",
    currency: "EUR",
  }).format(value);
}

function titleFromSlug(slug: string) {
  if (nameOverrides[slug]) return nameOverrides[slug];
  return slug
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function OptionCards({
  title,
  requiredLabel = "(Pflicht)",
  options,
  selected,
  onSelect,
}: {
  title: string;
  requiredLabel?: string;
  options: { label: string; subLabel: string }[];
  selected: string;
  onSelect: (value: string) => void;
}) {
  return (
    <section className="mt-6">
      <h2 className="text-base font-semibold text-neutral-900">
        {title}{" "}
        <span className="font-normal text-neutral-700">{requiredLabel}</span>
      </h2>
      <div className="mt-4 grid grid-cols-3 gap-3">
        {options.map((option) => {
          const isSelected = option.label === selected;
          return (
            <button
              key={option.label}
              type="button"
              onClick={() => onSelect(option.label)}
              className={`relative h-[50px] w-[112px] rounded-[10px] border p-2 text-left shadow-sm transition ${
                isSelected
                  ? "border-2 border-[#607D50] bg-[#607D50]/10"
                  : "border-neutral-200 bg-white"
              }`}
            >
              {isSelected ? (
                <span className="absolute right-2 top-2 text-xs font-semibold text-[#607D50]">
                  ✓
                </span>
              ) : null}
              <div className="flex h-full flex-col justify-center gap-0.5 leading-tight px-3">
                <div className="text-sm font-semibold text-black">
                  {option.label}
                </div>
                <div className="text-sm text-neutral-700">
                  {option.subLabel}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}

export default function ItemPage() {
  const params = useParams();
  const router = useRouter();
  const sessionId = useSessionId();
  const slug = typeof params?.id === "string" ? params.id : "";
  const title = slug ? titleFromSlug(slug) : "Item";

  const isBurger = slug.includes("burger");
  const isDrink = ["cola", "fanta", "sprite", "ice-tea"].includes(slug);
  const isTreat = ["cookie", "brownie"].includes(slug);
  const isMenu = slug === "mittagsmenue";
  const isSpecial = specialSlugs.has(slug);

  const [quantity, setQuantity] = useState(1);
  const [burgerSize, setBurgerSize] = useState(burgerSizes[0].label);
  const [drinkSize, setDrinkSize] = useState(drinkSizes[0].label);
  const [pieces, setPieces] = useState(treatPieces[0].label);
  const [extras, setExtras] = useState<string[]>([]);
  const [comment, setComment] = useState("");

  const basePrice = useMemo(() => basePrices[slug] ?? 6.0, [slug]);

  const price = useMemo(() => {
    if (isDrink) {
      const size = drinkSizes.find((s) => s.label === drinkSize);
      return size?.price ?? basePrice;
    }
    if (isTreat) {
      const piece = treatPieces.find((p) => p.label === pieces);
      return basePrice * (piece?.multiplier ?? 1);
    }
    if (isBurger) {
      const size = burgerSizes.find((s) => s.label === burgerSize);
      return basePrice + (size?.delta ?? 0);
    }
    return basePrice;
  }, [basePrice, isDrink, isTreat, isBurger, drinkSize, pieces, burgerSize]);

  const extrasPrice = useMemo(() => {
    if (!(isBurger || isMenu || isSpecial)) return 0;
    return extras.reduce((sum, extra) => {
      if (extra === "Extra Bacon") return sum + 1.5;
      if (extra === "Extra Käse") return sum + 1.0;
      return sum;
    }, 0);
  }, [extras, isBurger, isMenu, isSpecial]);

  const total = (price + extrasPrice) * quantity;

  const options = useMemo(() => {
    if (isBurger) {
      return {
        size: burgerSize,
        extras: extras.slice().sort(),
        comment: comment.trim() || undefined,
      };
    }
    if (isDrink) {
      return { size: drinkSize };
    }
    if (isTreat) {
      return { pieces };
    }
    return {};
  }, [isBurger, isDrink, isTreat, burgerSize, extras, comment, drinkSize, pieces]);

  function handleAdd() {
    const optionsKey = JSON.stringify(options);
    const lineId = `${slug || "item"}::${optionsKey}`;
    addToCart(
      {
      id: lineId,
      name: title,
      price,
      quantity,
      options,
      },
      sessionId
    );
    window.sessionStorage.setItem(
      "addedToast",
      JSON.stringify({ name: title })
    );
    router.push(withSession("/home", sessionId));
  }

  return (
    <main className="fixed inset-x-0 top-0 bottom-[72px] z-50 flex justify-center overflow-x-hidden bg-[#f8f8f8] touch-pan-y">
      <div className="relative h-full w-full max-w-[430px] overflow-x-hidden overflow-y-auto bg-[#f8f8f8]">
        <button
          type="button"
          onClick={() => router.back()}
          aria-label="Schließen"
          className="absolute right-6 top-6 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-[#5B6F45] text-xl font-semibold text-white shadow-sm"
        >
          ×
        </button>
        <div className="relative z-10 flex h-[180px] items-center justify-center bg-[#f8f8f8]">
          <img
            src={itemImages[slug] ?? itemImages.burger}
            alt={title}
            className="h-full w-full scale-[1.08] object-contain px-2 py-1"
          />
        </div>

        <div className="-mt-3 flex min-h-[calc(100%-168px)] flex-col rounded-t-3xl bg-white shadow-[0_-8px_20px_rgba(0,0,0,0.08)]">
          <div className="flex-1 px-5 pb-[12px] pt-4">
            {!isMenu && !isSpecial ? (
              <header className="flex items-start justify-between gap-4">
                <div>
                  <h1 className="text-[2rem] font-semibold leading-none text-neutral-900">
                    {title}
                  </h1>
                  <p className="mt-1 text-sm text-neutral-700">
                    Eine leckere Auswahl, frisch zubereitet.
                  </p>
                </div>
                <span className="rounded-md bg-neutral-100 px-2 py-1 text-sm font-semibold text-neutral-700">
                  {formatCurrency(basePrice)}
                </span>
              </header>
            ) : null}

            {isMenu ? (
              <section className="mt-3 space-y-3">
                <p className="text-xs text-neutral-700">Mo–Fr · 11:30 – 14:30</p>
                <div className="flex items-start justify-between gap-4">
                  <h2 className="text-2xl font-semibold text-neutral-900">
                    Mittags Menü
                  </h2>
                  <span className="rounded-md bg-neutral-100 px-2 py-1 text-sm font-semibold text-neutral-700">
                    {formatCurrency(basePrice)}
                  </span>
                </div>
                <p className="text-sm text-neutral-700">
                  Rindsuppe als Vorspeise, danach knuspriges Schnitzel mit
                  Pommes.
                </p>
                <div>
                  <h3 className="text-base font-semibold text-neutral-900">
                    Bestehend aus
                  </h3>
                  <div className="mt-3 grid grid-cols-3 gap-3">
                    {["Rindsuppe", "Schnitzel", "Pommes"].map((item) => (
                      <div
                        key={item}
                        className="rounded-xl border border-neutral-200 bg-white px-3 py-2 text-sm text-neutral-700 shadow-[0_4px_10px_rgba(0,0,0,0.06),0_-2px_6px_rgba(0,0,0,0.04)]"
                      >
                        • {item}
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            ) : null}

            {isSpecial ? (
              <section className="mt-3 space-y-3">
                <p className="text-xs text-neutral-700">Spezial der Woche</p>
                <div className="flex items-start justify-between gap-4">
                  <h2 className="text-2xl font-semibold text-neutral-900">
                    {title}
                  </h2>
                  <span className="rounded-md bg-neutral-100 px-2 py-1 text-sm font-semibold text-neutral-700">
                    {formatCurrency(basePrice)}
                  </span>
                </div>
                <p className="text-sm text-neutral-700">
                  Premium-Burger mit saftigem Patty, Cheddar und Signature-Sauce.
                </p>
                <div className="flex gap-3">
                  {["20% Rabatt", "Nur heute"].map((tag) => (
                    <div
                      key={tag}
                      className="rounded-xl border border-neutral-200 bg-white px-3 py-2 text-xs font-semibold text-neutral-700 shadow-[0_4px_10px_rgba(0,0,0,0.06),0_-2px_6px_rgba(0,0,0,0.04)]"
                    >
                      • {tag}
                    </div>
                  ))}
                </div>
              </section>
            ) : null}

            {isBurger && !isSpecial ? (
              <OptionCards
                title="Größe"
                options={burgerSizes.map((size) => ({
                  label: size.label,
                  subLabel: formatCurrency(
                    (basePrices[slug] ?? 6.0) + size.delta
                  ),
                }))}
                selected={burgerSize}
                onSelect={setBurgerSize}
              />
            ) : null}

            {(isBurger || isMenu || isSpecial) ? (
              <section className="mt-5">
                <h2 className="text-base font-semibold text-neutral-900">
                  Extras{" "}
                  <span className="font-normal text-neutral-700">(optional)</span>
                </h2>
                <div className="mt-2 space-y-2">
                  {[
                    { label: "Extra Käse", price: "+1,00 €" },
                    { label: "Extra Bacon", price: "+1,50 €" },
                  ].map((extra) => (
                    <label
                      key={extra.label}
                      className="flex items-center justify-between text-sm"
                    >
                      <span className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={extras.includes(extra.label)}
                          onChange={(event) => {
                            setExtras((current) =>
                              event.target.checked
                                ? [...current, extra.label]
                                : current.filter((item) => item !== extra.label)
                            );
                          }}
                        />
                        <span>{extra.label}</span>
                      </span>
                      <span className="text-neutral-700">{extra.price}</span>
                    </label>
                  ))}
                </div>

                <label className="mt-4 block text-sm font-semibold text-neutral-900">
                  Kommentar für Küche (optional)
                </label>
                <textarea
                  value={comment}
                  onChange={(event) => setComment(event.target.value)}
                  className="mt-2 h-11 w-full rounded-xl border border-neutral-200 px-3 py-2 text-base text-neutral-900 placeholder:text-neutral-500"
                  placeholder="Kommentar für Küche (optional)"
                />
              </section>
            ) : null}

            {isDrink ? (
              <OptionCards
                title="Größe"
                options={drinkSizes.map((size) => ({
                  label: size.label,
                  subLabel: formatCurrency(size.price),
                }))}
                selected={drinkSize}
                onSelect={setDrinkSize}
              />
            ) : null}

            {isTreat ? (
              <OptionCards
                title="Stück"
                options={treatPieces.map((piece) => ({
                  label: piece.label,
                  subLabel: formatCurrency(
                    (basePrices[slug] ?? 6.0) * piece.multiplier
                  ),
                }))}
                selected={pieces}
                onSelect={setPieces}
              />
            ) : null}
          </div>

          <div className="sticky bottom-0 border-t border-neutral-100 bg-white px-5 py-2 shadow-[0_-3px_8px_rgba(0,0,0,0.06)]">
            <div className="flex items-center gap-4">
              <div className="flex items-center rounded-xl bg-white shadow-sm">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="h-12 w-12 rounded-l-xl bg-neutral-100 text-xl font-semibold"
                >
                  −
                </button>
                <span className="min-w-[48px] text-center text-base font-semibold">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="h-12 w-12 rounded-r-xl bg-neutral-100 text-xl font-semibold"
                >
                  +
                </button>
              </div>
              <button
                type="button"
                onClick={handleAdd}
                className="flex-1 rounded-xl bg-[#5B6F45] px-4 py-3 text-sm font-semibold text-white"
              >
                {formatCurrency(total)}
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
