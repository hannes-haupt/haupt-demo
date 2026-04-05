"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { withSession } from "../../../lib/session";

const categoryLabels: Record<string, string> = {
  burger: "Burger",
  extras: "Extras",
  getraenke: "Getränke",
  veggie: "Veggie",
};

const categoryItems: Record<string, { name: string; slug: string }[]> = {
  burger: [
    { name: "Burger", slug: "burger" },
    { name: "Veggie Burger", slug: "veggie-burger" },
    { name: "Chicken Burger", slug: "chicken-burger" },
    { name: "Fish Burger", slug: "fish-burger" },
  ],
  extras: [
    { name: "Pommes", slug: "pommes" },
    { name: "Chicken Nuggets", slug: "chicken-nuggets" },
    { name: "Cookie", slug: "cookie" },
    { name: "Brownie", slug: "brownie" },
  ],
  getraenke: [
    { name: "Cola", slug: "cola" },
    { name: "Fanta", slug: "fanta" },
    { name: "Sprite", slug: "sprite" },
    { name: "Ice Tea", slug: "ice-tea" },
  ],
  veggie: [
    { name: "Veggie Wrap", slug: "veggie-wrap" },
    { name: "Salat", slug: "salat" },
    { name: "Kartoffelsalat", slug: "kartoffelsalat" },
    { name: "Veggie Burger", slug: "veggie-burger" },
  ],
};

const itemImages: Record<string, string> = {
  burger: "/ai-gericht-photos/burger/classic.png",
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

export default function CategoryPage({
  params,
}: {
  params?: { id?: string };
}) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session");
  const pathId = pathname.split("/").filter(Boolean).slice(-1)[0];
  const id = params?.id ?? pathId;
  const title = id
    ? categoryLabels[id] ?? `${id.charAt(0).toUpperCase()}${id.slice(1)}`
    : "Kategorie";
  const items = categoryItems[id ?? ""] ?? categoryItems.burger;

  return (
    <main className="min-h-screen px-6 py-6 pb-24">
      <header className="flex items-center gap-3">
        <Link
          href={withSession("/home", sessionId)}
          className="text-lg font-semibold text-[#5B6F45]"
          aria-label="Zurück"
        >
          ←
        </Link>
        <h1 className="text-2xl font-semibold text-neutral-900">{title}</h1>
      </header>

      <section className="mt-6 grid grid-cols-2 place-items-center gap-4">
        {items.map((item) => (
          <Link
            key={item.slug}
            href={withSession(`/item/${item.slug}`, sessionId)}
            className="relative flex h-[160px] w-[160px] flex-col overflow-hidden rounded-2xl bg-white shadow-[0_4px_10px_rgba(0,0,0,0.06),0_-2px_6px_rgba(0,0,0,0.04)]"
          >
            <div className="relative z-10 h-10 border-b border-neutral-100 bg-white px-3 py-3 text-center text-sm font-semibold text-neutral-900 shadow-[0_2px_4px_rgba(0,0,0,0.04)]">
              {item.name}
            </div>
            <div className="flex flex-1 items-start justify-center bg-white pt-0">
              <img
                src={itemImages[item.slug] ?? itemImages.burger}
                alt={item.name}
                className="h-full w-full -mt-2 object-contain p-2 object-top"
              />
            </div>
            <div className="pointer-events-none absolute bottom-3 right-3 flex h-[35px] w-[35px] items-center justify-center rounded-full bg-[#5B6F45] text-white shadow-md">
              →
            </div>
          </Link>
        ))}
      </section>
    </main>
  );
}
