"use client";

import { useRouter } from "next/navigation";
import { withSession } from "../../lib/session";
import { useSessionId } from "../../lib/useSessionId";

export default function WelcomePage() {
  const router = useRouter();
  const sessionId = useSessionId();

  return (
    <main className="flex h-full flex-col px-6 py-6">
      <div className="flex flex-1 flex-col items-center justify-center text-center">
        <p
          className="text-[2.6rem] italic leading-none text-neutral-900"
          style={{ fontFamily: '"Snell Roundhand", "Brush Script MT", cursive' }}
        >
          Willkommen!
        </p>

        <div className="mt-28 text-center">
          <div className="text-lg font-semibold tracking-[0.28em] text-neutral-900">
            HAUPT
          </div>
        </div>
      </div>

      <div className="rounded-[28px] bg-white px-6 py-7 shadow-[0_4px_14px_rgba(0,0,0,0.05),0_-1px_4px_rgba(0,0,0,0.03)]">
        <button
          type="button"
          onClick={() => router.push(withSession("/home", sessionId))}
          className="mx-auto block rounded-full bg-[#5B6F45] px-12 py-3 text-sm font-semibold text-white"
        >
          Start
        </button>
      </div>
    </main>
  );
}
