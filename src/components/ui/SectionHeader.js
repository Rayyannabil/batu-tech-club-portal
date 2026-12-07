import Link from "next/link";

/** Title + subtitle above a section, with an optional "View all" link. */
export default function SectionHeader({ title, subtitle, link, linkLabel, center = false }) {
  return (
    <div className={`section-header${center ? " is-center" : ""}`}>
      <div>
        <h2>{title}</h2>
        {subtitle && <p>{subtitle}</p>}
      </div>
      {link && (
        <Link href={link} className="btn btn-outline btn-sm">
          {linkLabel}
        </Link>
      )}
    </div>
  );
}
