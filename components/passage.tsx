"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import type { MouseEvent, ReactNode } from "react";

const PassageContext = createContext<(href: string) => void>(() => {});

export function PassageProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [departure, setDeparture] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const recovery = useRef<ReturnType<typeof setTimeout> | null>(null);
  const leaving = departure === pathname;

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
      if (recovery.current) clearTimeout(recovery.current);
    },
    [],
  );

  useEffect(() => {
    if (departure !== null && departure !== pathname) {
      if (recovery.current) clearTimeout(recovery.current);
      queueMicrotask(() => setDeparture(null));
    }
  }, [departure, pathname]);

  function navigate(href: string) {
    if (leaving) return;
    if (timer.current) clearTimeout(timer.current);
    if (recovery.current) clearTimeout(recovery.current);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      router.push(href);
      return;
    }
    setDeparture(pathname);
    timer.current = setTimeout(() => router.push(href), 420);
    recovery.current = setTimeout(() => setDeparture(null), 1800);
  }

  return (
    <PassageContext.Provider value={navigate}>
      {children}
      <div
        className={`passage-veil ${leaving ? "is-leaving" : ""}`}
        aria-hidden="true"
      >
        <span className="passage-mark">傑</span>
      </div>
    </PassageContext.Provider>
  );
}

export function PassageLink({
  href,
  children,
  className,
  label,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  label?: string;
}) {
  const navigate = useContext(PassageContext);
  function onClick(event: MouseEvent<HTMLAnchorElement>) {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    )
      return;
    event.preventDefault();
    navigate(href);
  }
  return (
    <Link
      href={href}
      onClick={onClick}
      className={className}
      aria-label={label}
    >
      {children}
    </Link>
  );
}
