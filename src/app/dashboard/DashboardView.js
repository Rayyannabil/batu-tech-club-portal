"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  CalendarCheck,
  CalendarClock,
  CalendarDays,
  CircleHelp,
  Hourglass,
  Images,
  LogOut,
  Newspaper,
  Ticket,
  Trash2,
  UserPlus,
} from "lucide-react";
import { useAuth } from "@/components/providers/AuthProvider";
import { formatDate, formatNumber, t, tError } from "@/lib/text";
import Alert from "@/components/ui/Alert";
import Avatar from "@/components/ui/Avatar";
import DemoNotice from "@/components/ui/DemoNotice";
import EmptyState from "@/components/ui/EmptyState";
import EventCard from "@/components/ui/EventCard";
import { cancelRegistration, listUserRegistrations } from "@/lib/db";
import { getEvent, getUpcoming, isPast } from "@/lib/events";
import { useNow } from "@/lib/hooks";

const QUICK_LINKS = [
  { href: "/events", key: "events", Icon: CalendarDays },
  { href: "/register", key: "register", Icon: UserPlus },
  { href: "/news", key: "news", Icon: Newspaper },
  { href: "/gallery", key: "gallery", Icon: Images },
  { href: "/faq", key: "faq", Icon: CircleHelp },
];

export default function DashboardView() {
  const { user, loading, signOut, signedOutByUser } = useAuth();
  const router = useRouter();
  const now = useNow();

  const [registrations, setRegistrations] = useState(null); // null = still loading
  const [error, setError] = useState(null);
  const [notice, setNotice] = useState(null);

  // Protected page: send visitors who aren't signed in to the login page.
  useEffect(() => {
    if (!loading && !user) router.replace(signedOutByUser.current ? "/" : "/login?next=/dashboard");
  }, [loading, user, router, signedOutByUser]);

  // Load the user's registrations.
  useEffect(() => {
    if (!user) return;
    let active = true;
    listUserRegistrations(user)
      .then((list) => active && setRegistrations(list))
      .catch((err) => active && setError(err.code));
    return () => {
      active = false;
    };
  }, [user]);

  if (loading || !user || !now) {
    return (
      <div className="container section">
        <div className="skeleton skeleton-banner" aria-hidden="true" />
      </div>
    );
  }

  // Attach the event data to each registration.
  const rows = (registrations ?? [])
    .map((registration) => ({ ...registration, event: getEvent(registration.eventId) }))
    .filter((row) => row.event);
  const upcomingRows = rows
    .filter((row) => !isPast(row.event, now))
    .sort((a, b) => new Date(a.event.start) - new Date(b.event.start));
  const attended = rows.length - upcomingRows.length;
  const next = upcomingRows[0]?.event;
  const daysToNext = next ? Math.ceil((new Date(next.start) - now) / 86_400_000) : null;

  const registeredIds = new Set(rows.map((row) => row.eventId));
  const recommended = getUpcoming(now)
    .filter((event) => !registeredIds.has(event.id))
    .slice(0, 3);

  async function handleCancel(row) {
    if (!window.confirm(t("dashboard.cancelConfirm", { event: row.event.title }))) return;
    try {
      await cancelRegistration(row.id);
      setRegistrations((list) => list.filter((r) => r.id !== row.id));
      setNotice(t("dashboard.cancelled"));
    } catch (err) {
      setError(err.code);
    }
  }

  async function handleSignOut() {
    await signOut(); // the effect above then sends the user to the home page
  }

  const stats = [
    { label: t("dashboard.stats.total"), value: formatNumber(rows.length), Icon: Ticket },
    { label: t("dashboard.stats.upcoming"), value: formatNumber(upcomingRows.length), Icon: CalendarClock },
    { label: t("dashboard.stats.attended"), value: formatNumber(attended), Icon: CalendarCheck },
    {
      label: t("dashboard.stats.nextEvent"),
      value: next
        ? daysToNext <= 0
          ? t("dashboard.today")
          : t("dashboard.inDays", { n: formatNumber(daysToNext) })
        : t("dashboard.none"),
      Icon: Hourglass,
    },
  ];

  return (
    <section className="dashboard section-tight">
      <div className="container dashboard-grid">
        {/* ---------- Sidebar ---------- */}
        <aside className="dashboard-side">
          <div className="card profile-card">
            <Avatar name={user.name} size={72} />
            <strong>{user.name}</strong>
            <small>{user.email}</small>
            <button type="button" className="btn btn-outline btn-sm" onClick={handleSignOut}>
              <LogOut size={16} aria-hidden="true" /> {t("nav.logout")}
            </button>
          </div>

          <nav className="card quick-links" aria-label={t("dashboard.quickLinks")}>
            <h2>{t("dashboard.quickLinks")}</h2>
            <ul>
              {QUICK_LINKS.map(({ href, key, Icon }) => (
                <li key={href}>
                  <Link href={href}>
                    <Icon size={18} aria-hidden="true" />
                    {t(`nav.${key}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        {/* ---------- Main ---------- */}
        <div className="dashboard-main">
          <div className="welcome-banner">
            <div>
              <h1>{t("dashboard.greeting", { name: user.name.split(" ")[0] })}</h1>
              <p>{t("dashboard.subtitle")}</p>
            </div>
            <Link href="/events" className="btn btn-accent">
              {t("dashboard.browse")}
            </Link>
          </div>

          <DemoNotice />
          {notice && <Alert type="success">{notice}</Alert>}
          {error && <Alert type="error">{tError(error)}</Alert>}

          <div className="grid grid-4 stat-cards">
            {stats.map(({ label, value, Icon }) => (
              <div key={label} className="card stat-card">
                <span className="feature-icon">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <div>
                  <small>{label}</small>
                  <strong>{value}</strong>
                </div>
              </div>
            ))}
          </div>

          <div className="card table-card">
            <h2>{t("dashboard.myRegistrations")}</h2>

            {registrations === null && !error ? (
              <div className="skeleton skeleton-block" aria-hidden="true" />
            ) : rows.length === 0 ? (
              <EmptyState icon={Ticket} title={t("dashboard.empty")} text="">
                <Link href="/events" className="btn btn-primary btn-sm">
                  {t("dashboard.browse")}
                </Link>
              </EmptyState>
            ) : (
              <div className="table-wrap">
                <table className="table">
                  <thead>
                    <tr>
                      <th scope="col">{t("dashboard.table.event")}</th>
                      <th scope="col">{t("dashboard.table.date")}</th>
                      <th scope="col">{t("dashboard.table.reference")}</th>
                      <th scope="col">{t("dashboard.table.status")}</th>
                      <th scope="col">
                        <span className="sr-only">{t("dashboard.table.actions")}</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((row) => {
                      const ended = isPast(row.event, now);
                      return (
                        <tr key={row.id}>
                          <td data-label={t("dashboard.table.event")}>
                            <Link href={`/events/${row.event.id}`} className="table-link">
                              {row.event.title}
                            </Link>
                          </td>
                          <td data-label={t("dashboard.table.date")}>{formatDate(row.event.start)}</td>
                          <td data-label={t("dashboard.table.reference")}>
                            <code>{row.reference}</code>
                          </td>
                          <td data-label={t("dashboard.table.status")}>
                            <span className={`status ${ended ? "status-ended" : "status-confirmed"}`}>
                              {ended ? t("dashboard.status.ended") : t("dashboard.status.confirmed")}
                            </span>
                          </td>
                          <td className="table-actions">
                            {!ended && (
                              <button
                                type="button"
                                className="btn btn-danger-ghost btn-sm"
                                onClick={() => handleCancel(row)}
                              >
                                <Trash2 size={16} aria-hidden="true" /> {t("dashboard.cancel")}
                              </button>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {recommended.length > 0 && (
            <div>
              <h2 className="section-title">{t("dashboard.recommended")}</h2>
              <div className="grid grid-3">
                {recommended.map((event) => (
                  <EventCard key={event.id} event={event} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
