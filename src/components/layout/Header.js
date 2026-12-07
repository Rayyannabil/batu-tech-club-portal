"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { t } from "@/lib/text";
import { useTheme } from "@/components/providers/ThemeProvider";
import { useAuth } from "@/components/providers/AuthProvider";
import UserMenu from "./UserMenu";
import Avatar from "@/components/ui/Avatar";
import { isActive, mainNav } from "@/lib/navigation";
import { asset } from "@/lib/utils";

export default function Header() {
  const { theme, toggleTheme } = useTheme();
  const { user, signOut } = useAuth();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Add a shadow to the header once the page is scrolled.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // While the mobile menu is open: lock page scrolling and close on Escape.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event) => event.key === "Escape" && setMenuOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
        <a href="#main" className="skip-link">
          {t("nav.skip")}
        </a>

        <div className="container header-inner">
          <Link href="/" className="brand" onClick={closeMenu}>
            <img src={asset("/logo.svg")} alt="" width="40" height="40" />
            <span className="brand-text">
              <strong>{t("site.name")}</strong>
              <small>{t("site.tagline")}</small>
            </span>
          </Link>

          <nav className="main-nav" aria-label="Main">
            <ul>
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={isActive(pathname, item.href) ? "is-active" : undefined}
                    aria-current={isActive(pathname, item.href) ? "page" : undefined}
                  >
                    {t(`nav.${item.key}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="icon-btn"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? t("nav.lightMode") : t("nav.darkMode")}
              title={theme === "dark" ? t("nav.lightMode") : t("nav.darkMode")}
            >
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <div className="desktop-only">
              <UserMenu />
            </div>

            <Link href="/register" className="btn btn-primary btn-sm desktop-only">
              {t("nav.register")}
            </Link>

            <button
              type="button"
              className="icon-btn menu-toggle"
              onClick={() => setMenuOpen(true)}
              aria-label={t("nav.openMenu")}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu (drawer). Kept outside <header> because the header's
          backdrop-filter would otherwise trap position: fixed inside it. */}
      <div className={`drawer-backdrop${menuOpen ? " is-open" : ""}`} onClick={closeMenu} aria-hidden="true" />
      <aside
        id="mobile-menu"
        className={`drawer${menuOpen ? " is-open" : ""}`}
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        <div className="drawer-head">
          <span className="drawer-title">{t("site.name")}</span>
          <button type="button" className="icon-btn" onClick={closeMenu} aria-label={t("nav.closeMenu")}>
            <X size={20} />
          </button>
        </div>

        {user && (
          <div className="drawer-user">
            <Avatar name={user.name} size={40} />
            <div>
              <strong>{user.name}</strong>
              <small>{user.email}</small>
            </div>
          </div>
        )}

        <nav aria-label="Mobile">
          <ul className="drawer-links">
            {[...mainNav, { href: "/faq", key: "faq" }].map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={closeMenu}
                  className={isActive(pathname, item.href) ? "is-active" : undefined}
                >
                  {t(`nav.${item.key}`)}
                </Link>
              </li>
            ))}
            {user && (
              <li>
                <Link
                  href="/dashboard"
                  onClick={closeMenu}
                  className={isActive(pathname, "/dashboard") ? "is-active" : undefined}
                >
                  {t("nav.dashboard")}
                </Link>
              </li>
            )}
          </ul>
        </nav>

        <div className="drawer-actions">
          <Link href="/register" className="btn btn-primary btn-block" onClick={closeMenu}>
            {t("nav.register")}
          </Link>
          {user ? (
            <button
              type="button"
              className="btn btn-outline btn-block"
              onClick={() => {
                closeMenu();
                signOut();
              }}
            >
              {t("nav.logout")}
            </button>
          ) : (
            <Link href="/login" className="btn btn-outline btn-block" onClick={closeMenu}>
              {t("nav.login")}
            </Link>
          )}
        </div>
      </aside>
    </>
  );
}
