"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { categories } from "@/lib/products";
import { mainNav, site } from "@/lib/site";
import { Icon } from "./icons";
import { LogoImage } from "./logo";
import { SearchDialog } from "./search-dialog";
import { SocialTiles } from "./social-links";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);

  // Ferme le menu mobile à chaque changement de page.
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMenuOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      const typing = ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName);
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) {
        e.preventDefault();
        setSearchOpen(true);
      }
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    const onOpen = () => setSearchOpen(true);
    window.addEventListener("vm:open-search", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("vm:open-search", onOpen);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
  }, [menuOpen]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      {/* Barre supérieure : réseaux, e-mail, téléphones */}
      <div className="bg-brand-600 text-white">
        <div className="container-page flex h-11 items-center justify-between gap-4">
          <SocialTiles />
          <a
            href={`mailto:${site.email}`}
            className="hidden items-center gap-2.5 text-[0.95rem] font-medium transition hover:text-brand-100 md:inline-flex"
          >
            <Icon name="mail" size={22} strokeWidth={1.5} />
            {site.email}
          </a>
          <p className="inline-flex items-center gap-2.5 text-sm font-medium sm:text-[0.95rem]">
            <Icon name="phone" size={20} strokeWidth={1.6} className="shrink-0" />
            <a href={`tel:${site.phones[0].href}`} className="transition hover:text-brand-100">
              {site.phones[0].label}
            </a>
            <span aria-hidden="true" className="hidden opacity-60 lg:inline">/</span>
            <a href={`tel:${site.phones[1].href}`} className="hidden transition hover:text-brand-100 lg:inline">
              {site.phones[1].label}
            </a>
          </p>
        </div>
      </div>

      <header
        className={`sticky top-0 z-50 border-b transition-all duration-300 ${
          scrolled
            ? "border-slate-200/80 bg-white/95 shadow-[0_8px_30px_-12px_rgb(10_26_53/0.25)] backdrop-blur-xl"
            : "border-slate-100 bg-white"
        }`}
      >
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-ink-900 focus:px-4 focus:py-2 focus:text-white"
        >
          Aller au contenu
        </a>
        <div className={`container-page flex items-center justify-between gap-6 transition-all duration-300 ${scrolled ? "h-16" : "h-[4.75rem]"}`}>
          <LogoImage className={`w-auto transition-all duration-300 ${scrolled ? "h-11" : "h-14"}`} />

          <nav aria-label="Navigation principale" className="hidden flex-1 lg:block">
            <ul className="flex items-center justify-end gap-1 xl:gap-3">
              {mainNav.map((item) =>
                item.href === "/produits" ? (
                  <li key={item.href} className="group relative">
                    <Link
                      href={item.href}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      aria-haspopup="true"
                      className={navCls(isActive(item.href))}
                    >
                      {item.label}
                      {isActive(item.href) && <ActiveBar />}
                    </Link>
                    <div className="invisible absolute right-0 top-full w-[44rem] pt-3 opacity-0 transition-all duration-200 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100 xl:left-1/2 xl:right-auto xl:-translate-x-1/2">
                      <div className="grid grid-cols-[1fr_15rem] overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-ink-900/10">
                        <ul className="grid grid-cols-2 gap-1 p-3">
                          {categories.map((c) => (
                            <li key={c.slug}>
                              <Link
                                href={`/produits/${c.slug}`}
                                className="group/item flex items-center gap-3 rounded-xl p-2.5 transition hover:bg-brand-50"
                              >
                                <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-white ring-1 ring-slate-200">
                                  <Image src={c.image} alt="" fill sizes="56px" className="object-contain p-1 transition-transform duration-300 group-hover/item:scale-110" />
                                </span>
                                <span>
                                  <span className="block text-sm font-bold text-ink-900">{c.name}</span>
                                  <span className="line-clamp-2 text-xs leading-snug text-slate-500">{c.short}</span>
                                </span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                        <div className="flex flex-col justify-between bg-ink-900 bg-blueprint p-5 text-white">
                          <div>
                            <p className="text-xs font-semibold uppercase tracking-widest text-brand-300">Sur mesure</p>
                            <p className="mt-2 text-lg font-bold leading-snug">Une pièce introuvable ? Nous la fabriquons.</p>
                          </div>
                          <Link href="/devis" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-brand-200">
                            Envoyer vos plans <Icon name="arrowRight" size={16} />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </li>
                ) : (
                  <li key={item.href}>
                    <Link href={item.href} aria-current={isActive(item.href) ? "page" : undefined} className={navCls(isActive(item.href))}>
                      {item.label}
                      {isActive(item.href) && <ActiveBar />}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            {/* Sur l'accueil, la recherche est dans le bandeau ; ailleurs, icône dans l'en-tête. */}
            {(pathname !== "/" || scrolled) && (
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Rechercher (Ctrl + K)"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 text-slate-500 transition hover:border-brand-300 hover:text-brand-700"
              >
                <Icon name="search" size={19} />
              </button>
            )}
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Ouvrir le menu"
              aria-expanded={menuOpen}
              aria-controls="menu-mobile"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-ink-900 text-white lg:hidden"
            >
              <Icon name="menu" size={22} />
            </button>
          </div>
        </div>
      </header>

      {/* Menu mobile */}
      <div
        id="menu-mobile"
        className={`fixed inset-0 z-[60] lg:hidden ${menuOpen ? "visible" : "invisible"}`}
        aria-hidden={!menuOpen}
      >
        <div
          className={`absolute inset-0 bg-ink-950/60 backdrop-blur-sm transition-opacity duration-300 ${menuOpen ? "opacity-100" : "opacity-0"}`}
          onClick={() => setMenuOpen(false)}
        />
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className={`absolute inset-y-0 right-0 flex w-full max-w-sm flex-col bg-white shadow-2xl transition-transform duration-300 ease-out ${
            menuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex h-[4.5rem] items-center justify-between border-b border-slate-100 px-5">
            <LogoImage className="h-11 w-auto" />
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Fermer le menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-ink-900"
            >
              <Icon name="close" size={22} />
            </button>
          </div>
          <nav aria-label="Navigation mobile" className="flex-1 overflow-y-auto px-3 py-4">
            <ul className="space-y-1">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    tabIndex={menuOpen ? 0 : -1}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={`flex items-center justify-between rounded-xl px-4 py-3.5 text-lg font-bold ${
                      isActive(item.href) ? "bg-brand-50 text-brand-700" : "text-ink-900"
                    }`}
                  >
                    {item.label}
                    <Icon name="chevronRight" size={18} className="text-slate-400" />
                  </Link>
                  {item.href === "/produits" && (
                    <ul className="mb-2 ml-4 border-l border-slate-200 pl-3">
                      {categories.map((c) => (
                        <li key={c.slug}>
                          <Link
                            href={`/produits/${c.slug}`}
                            tabIndex={menuOpen ? 0 : -1}
                            className="block rounded-lg px-3 py-2 text-[0.95rem] text-slate-600"
                          >
                            {c.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </nav>
          <div className="space-y-3 border-t border-slate-100 p-5">
            <Link
              href="/devis"
              tabIndex={menuOpen ? 0 : -1}
              className="flex h-12 items-center justify-center rounded-xl bg-accent-500 font-bold text-white"
            >
              Demander un devis
            </Link>
            <a
              href={`tel:${site.phones[0].href}`}
              tabIndex={menuOpen ? 0 : -1}
              className="flex h-12 items-center justify-center gap-2 rounded-xl border border-slate-200 font-semibold text-ink-900"
            >
              <Icon name="phone" size={18} /> {site.phones[0].label}
            </a>
          </div>
        </div>
      </div>

      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}

function navCls(active: boolean) {
  return `relative inline-flex items-center px-2.5 py-2 text-[0.95rem] font-semibold uppercase tracking-wide transition-colors xl:px-3 xl:text-base ${
    active ? "text-accent-500" : "text-brand-700 hover:text-accent-500"
  }`;
}

function ActiveBar() {
  return <span aria-hidden="true" className="absolute inset-x-2.5 -bottom-1 h-[3px] rounded-full bg-accent-500 xl:inset-x-3" />;
}
