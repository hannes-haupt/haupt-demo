"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import AddedToast from "../../components/AddedToast";

const heroImage = "/ai-gericht-photos/special/mittagsmenue.png";

const specials = [
  {
    title: "BURGER DELUX",
    href: "/item/burger-deluxe",
    image: "/ai-gericht-photos/special/burger-deluxe.png",
  },
  {
    title: "HAUPT Special",
    href: "/item/haupt-special",
    image: "/ai-gericht-photos/special/haupt-special.png",
  },
  {
    title: "FISH Special",
    href: "/item/hoegis-special",
    image: "/ai-gericht-photos/special/hoegis-special.png",
  },
];

const categories = [
  {
    title: "Burger",
    href: "/category/burger",
    image: "/ai-gericht-photos/kategorien/burger.png",
  },
  {
    title: "Extras",
    href: "/category/extras",
    image: "/ai-gericht-photos/kategorien/extras.png",
  },
  {
    title: "Getränke",
    href: "/category/getraenke",
    image: "/ai-gericht-photos/kategorien/getraenke.png",
  },
  {
    title: "Veggie",
    href: "/category/veggie",
    image: "/ai-gericht-photos/kategorien/veggie.png",
  },
];

export default function HomeClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [showToast, setShowToast] = useState(false);
  const [guestName, setGuestName] = useState<string | null>(null);

  useEffect(() => {
    const toast = searchParams.get("toast");
    if (toast === "order") {
      setShowToast(true);
      const timer = window.setTimeout(() => {
        setShowToast(false);
        router.replace("/home");
      }, 2000);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [searchParams, router]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const storedName = window.sessionStorage.getItem("guestName");
    if (storedName) setGuestName(storedName);
  }, []);

  return (
    <main className="min-h-screen px-6 py-6 pb-24">
      <AddedToast />
      <header>
        <p className="text-xl font-semibold text-neutral-900">
          {guestName ? `Hallo, ${guestName}` : "Hallo"}
        </p>
      </header>

      <section className="mt-5">
        <div className="relative h-[170px] w-[364px] overflow-hidden rounded-2xl bg-white shadow-[0_4px_10px_rgba(0,0,0,0.06),0_-2px_6px_rgba(0,0,0,0.04)]">
          <div className="absolute left-0 top-0 h-[170px] w-[252px]">
            <svg
              width="252"
              height="170"
              viewBox="0 0 252 170"
              preserveAspectRatio="none"
              aria-hidden
            >
              <defs>
                <pattern
                  id="heroImagePattern"
                  patternUnits="userSpaceOnUse"
                  width="252"
                  height="170"
                >
                  <image
                    href={heroImage}
                    x="-24"
                    y="0"
                    width="252"
                    height="170"
                    preserveAspectRatio="xMidYMid meet"
                  />
                </pattern>
              </defs>
              <path
                d="M0 0H252V0C210 18 180 55 188 86C196 120 160 135 130 152C95 170 70 170 0 170Z"
                fill="url(#heroImagePattern)"
              />
            </svg>
          </div>
          <div className="relative flex h-full flex-col items-end justify-between px-5 py-4 text-right">
            <div>
              <p className="text-2xl font-semibold text-neutral-900">
                Mittags Menü
              </p>
              <p className="mt-1 text-base font-semibold text-neutral-700">
                12€
              </p>
            </div>
            <Link
              href="/item/mittagsmenue"
              className="rounded-full bg-[#5B6F45] px-6 py-2 text-xs font-semibold text-white"
            >
              Mehr Infos
            </Link>
          </div>
        </div>
      </section>

      <section className="mt-8">
        <h2 className="text-lg font-semibold">Specials</h2>
        <div className="relative mt-3">
          <div className="flex gap-4 overflow-x-auto pb-8 pr-12 pl-6 pt-4">
            {specials.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="relative min-w-[200px] rounded-2xl bg-white shadow-[0_4px_12px_rgba(0,0,0,0.06),0_-2px_8px_rgba(0,0,0,0.03)]"
              >
                <div className="flex h-[180px] w-[200px] items-center justify-center rounded-2xl bg-white">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-contain p-4"
                  />
                </div>
                <div className="absolute bottom-4 right-4 flex h-[36px] w-[36px] items-center justify-center rounded-full bg-[#5B6F45] text-white shadow-md">
                  →
                </div>
              </Link>
            ))}
          </div>
          <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-white to-white/0" />
        </div>
      </section>

      <section className="mt-8">
        <h2 className="text-lg font-semibold">Kategorien</h2>
        <div className="mt-4 grid grid-cols-2 place-items-center gap-4">
          {categories.map((category) => (
            <Link
              key={category.title}
              href={category.href}
              className="group relative flex h-[160px] w-[160px] flex-col overflow-hidden rounded-2xl bg-white shadow-[0_4px_10px_rgba(0,0,0,0.06),0_-2px_6px_rgba(0,0,0,0.04)] transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div className="relative z-10 h-10 border-b border-neutral-100 bg-white px-3 py-3 text-center text-sm font-semibold text-neutral-900 shadow-[0_2px_4px_rgba(0,0,0,0.04)]">
                {category.title}
              </div>
              <div className="flex flex-1 items-center justify-center bg-white">
                <img
                  src={category.image}
                  alt={category.title}
                  className="h-full w-full -mt-2 object-contain p-3"
                />
              </div>
              <div className="pointer-events-none absolute bottom-3 right-3 flex h-[35px] w-[35px] items-center justify-center rounded-full bg-[#5B6F45] text-white shadow-md">
                →
              </div>
            </Link>
          ))}
        </div>
      </section>

      {showToast ? (
        <div className="fixed bottom-[88px] left-1/2 z-50 w-[calc(100%-48px)] max-w-[382px] -translate-x-1/2 rounded-xl bg-white px-4 py-3 shadow-[0_4px_10px_rgba(0,0,0,0.06),0_-2px_6px_rgba(0,0,0,0.04)]">
          <p className="text-sm font-semibold text-[#5B6F45]">
            Bestellung gesendet ✓
          </p>
        </div>
      ) : null}
    </main>
  );
}
