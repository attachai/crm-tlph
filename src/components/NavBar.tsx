"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useRef, useEffect } from "react";
import { cn } from "@/lib/utils";
import { site, type NavItem } from "@/content/site";
import { Container } from "@/components/Container";

const nav = site.nav;

export function NavBar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/80 backdrop-blur">
      <Container className="flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="grid h-9 w-9 place-items-center rounded-2xl bg-brand-500 text-sm font-bold text-white">
            TP
          </div>
          <div className="hidden sm:block">
            <div className="text-sm font-semibold leading-4 text-slate-900">
              {site.name}
            </div>
            <div className="text-xs text-slate-500">{site.description}</div>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {nav.map((item) => (
            <DesktopNavItem key={item.label} item={item} pathname={pathname} />
          ))}
          <Link
            href="/appointment"
            className="ml-2 rounded-xl bg-brand-500 px-4 py-2 text-sm font-medium text-white hover:bg-brand-600"
          >
            นัดหมาย
          </Link>
        </nav>

        <button
          className="inline-flex items-center justify-center rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          เมนู
        </button>
      </Container>

      {open ? (
        <div className="border-t border-slate-200 bg-white md:hidden">
          <Container className="py-4">
            <div className="space-y-2">
              {nav.map((item) => (
                <MobileNavItem
                  key={item.label}
                  item={item}
                  onNavigate={() => setOpen(false)}
                />
              ))}
              <Link
                href="/appointment"
                onClick={() => setOpen(false)}
                className="block rounded-xl bg-brand-500 px-4 py-3 text-center text-sm font-medium text-white"
              >
                นัดหมาย
              </Link>
            </div>
          </Container>
        </div>
      ) : null}
    </header>
  );
}

function DesktopNavItem({ item, pathname }: { item: NavItem; pathname: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const active =
    item.href && (pathname === item.href || pathname.startsWith(item.href + "/"));

  const handleMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setIsOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => setIsOpen(false), 150);
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  if (item.children?.length) {
    return (
      <div
        className="relative"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <button
          className={cn(
            "rounded-xl px-3 py-2 text-sm font-medium text-slate-700 hover:bg-brand-50 hover:text-brand-600",
            active && "bg-brand-50 text-brand-600"
          )}
          type="button"
          onClick={() => setIsOpen((v) => !v)}
        >
          {item.label}
          <span className="ml-1 text-slate-400">▾</span>
        </button>

        {isOpen && (
          <div className="absolute left-0 top-full pt-1">
            <div className="max-h-[70vh] w-[320px] overflow-y-auto rounded-2xl border border-slate-200 bg-white p-2 shadow-lg">
              <div className="grid gap-1">
                {item.children.map((c) => (
                  <DesktopNavLink
                    key={c.label}
                    item={c}
                    pathname={pathname}
                    onNavigate={() => setIsOpen(false)}
                  />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <Link
      href={item.href ?? "#"}
      className={cn(
        "rounded-xl px-3 py-2 text-sm font-medium text-slate-700 hover:bg-brand-50 hover:text-brand-600",
        active && "bg-brand-50 text-brand-600"
      )}
    >
      {item.label}
    </Link>
  );
}

function DesktopNavLink({
  item,
  pathname,
  onNavigate,
}: {
  item: NavItem;
  pathname: string;
  onNavigate?: () => void;
}) {
  const active =
    item.href && (pathname === item.href || pathname.startsWith(item.href + "/"));

  if (item.children?.length) {
    return (
      <div className="rounded-xl border border-slate-100 p-2">
        <div className="text-xs font-semibold text-slate-900">{item.label}</div>
        <div className="mt-1 grid gap-1">
          {item.children.map((c) => (
            <DesktopNavLink
              key={c.label}
              item={c}
              pathname={pathname}
              onNavigate={onNavigate}
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <Link
      href={item.href ?? "#"}
      onClick={onNavigate}
      className={cn(
        "block rounded-xl px-3 py-2 text-sm text-slate-700 hover:bg-brand-50 hover:text-brand-600",
        active && "bg-brand-50 text-brand-600"
      )}
    >
      {item.label}
    </Link>
  );
}

function MobileNavItem({
  item,
  onNavigate,
}: {
  item: NavItem;
  onNavigate: () => void;
}) {
  const [expanded, setExpanded] = useState(false);

  if (item.children?.length) {
    return (
      <div className="rounded-2xl border border-slate-200">
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="flex w-full items-center justify-between px-4 py-3 text-left text-sm font-medium text-slate-900"
        >
          <span>{item.label}</span>
          <span className="text-slate-500">{expanded ? "−" : "+"}</span>
        </button>
        {expanded ? (
          <div className="border-t border-slate-200 p-2">
            <div className="grid gap-1">
              {item.children.map((c) => (
                <MobileNavItem key={c.label} item={c} onNavigate={onNavigate} />
              ))}
            </div>
          </div>
        ) : null}
      </div>
    );
  }

  return (
    <Link
      href={item.href ?? "#"}
      onClick={onNavigate}
      className="block rounded-xl px-4 py-3 text-sm text-slate-700 hover:bg-slate-50"
    >
      {item.label}
    </Link>
  );
}
