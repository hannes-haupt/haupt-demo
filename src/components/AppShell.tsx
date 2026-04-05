"use client";

import { usePathname } from "next/navigation";
import BottomNav from "./BottomNav";

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const showNav =
    pathname !== "/" &&
    pathname !== "/thanks" &&
    pathname !== "/login" &&
    pathname !== "/setup" &&
    pathname !== "/welcome" &&
    pathname !== "/reset";

  return (
    <>
      <div className={`h-full overflow-y-auto ${showNav ? "pb-24" : ""}`}>
        {children}
      </div>
      {showNav ? <BottomNav /> : null}
    </>
  );
}
