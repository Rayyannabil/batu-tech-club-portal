"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, LayoutDashboard, LogIn, LogOut } from "lucide-react";
import { useAuth } from "@/components/providers/AuthProvider";
import { t } from "@/lib/text";
import Avatar from "@/components/ui/Avatar";

/** "Sign in" button, or the signed-in user's avatar with a small dropdown. */
export default function UserMenu() {
  const { user, loading, signOut } = useAuth();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);

  // Close the dropdown when clicking outside of it or pressing Escape.
  useEffect(() => {
    if (!open) return;
    const onClick = (event) => !menuRef.current?.contains(event.target) && setOpen(false);
    const onKey = (event) => event.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (loading) return <span className="user-menu-placeholder" aria-hidden="true" />;

  if (!user) {
    return (
      <Link href="/login" className="btn btn-ghost btn-sm">
        <LogIn size={16} aria-hidden="true" />
        {t("nav.login")}
      </Link>
    );
  }

  async function handleSignOut() {
    setOpen(false);
    await signOut();
    router.push("/");
  }

  return (
    <div className="user-menu" ref={menuRef}>
      <button
        type="button"
        className="user-menu-trigger"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label={t("nav.account")}
      >
        <Avatar name={user.name} size={32} />
        <ChevronDown size={16} aria-hidden="true" />
      </button>

      {open && (
        <div className="user-menu-panel" role="menu">
          <div className="user-menu-head">
            <strong>{user.name}</strong>
            <small>{user.email}</small>
          </div>
          <Link href="/dashboard" role="menuitem" onClick={() => setOpen(false)}>
            <LayoutDashboard size={16} aria-hidden="true" />
            {t("nav.dashboard")}
          </Link>
          <button type="button" role="menuitem" onClick={handleSignOut}>
            <LogOut size={16} aria-hidden="true" />
            {t("nav.logout")}
          </button>
        </div>
      )}
    </div>
  );
}
