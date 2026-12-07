"use client";

import { formatNumber, t } from "@/lib/text";
import committees from "@/data/committees";
import Avatar from "./Avatar";

export default function MemberCard({ member, onSelect }) {
  const committee = committees.find((c) => c.id === member.committee);

  return (
    <article className={`card member-card${member.board ? " is-board" : ""}`}>
      <Avatar name={member.name} size={member.board ? 88 : 72} />
      <h3>{member.name}</h3>
      <p className="member-role">{member.role}</p>
      <p className="member-meta">
        {committee?.name} · {t("members.level", { n: formatNumber(member.level) })}
      </p>
      <ul className="tag-list">
        {member.skills.slice(0, 3).map((skill) => (
          <li key={skill} className="tag">
            {skill}
          </li>
        ))}
      </ul>
      <button type="button" className="btn btn-outline btn-sm" onClick={() => onSelect(member)}>
        {t("members.viewProfile")}
      </button>
    </article>
  );
}
