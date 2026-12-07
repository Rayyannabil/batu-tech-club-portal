"use client";

import Link from "next/link";
import { useState } from "react";
import { Mail } from "lucide-react";
import PageHero from "@/components/layout/PageHero";
import { formatNumber, t } from "@/lib/text";
import Avatar from "@/components/ui/Avatar";
import EmptyState from "@/components/ui/EmptyState";
import FilterChips from "@/components/ui/FilterChips";
import MemberCard from "@/components/ui/MemberCard";
import Modal from "@/components/ui/Modal";
import SearchInput from "@/components/ui/SearchInput";
import committees from "@/data/committees";
import members from "@/data/members";
import { normalize } from "@/lib/utils";

export default function MembersView() {
  const [query, setQuery] = useState("");
  const [committee, setCommittee] = useState("all");
  const [selected, setSelected] = useState(null);

  const search = normalize(query);
  const results = members.filter((member) => {
    const matchesCommittee = committee === "all" || member.committee === committee;
    const haystack = normalize([member.name, member.role, ...member.skills].join(" "));
    return matchesCommittee && haystack.includes(search);
  });

  const board = results.filter((m) => m.board);
  const team = results.filter((m) => !m.board);
  const selectedCommittee = selected && committees.find((c) => c.id === selected.committee);

  return (
    <>
      <PageHero title={t("members.title")} subtitle={t("members.subtitle")} crumbs={[{ label: t("nav.members") }]} />

      <section className="section section-tight">
        <div className="container">
          <div className="toolbar">
            <SearchInput
              id="member-search"
              value={query}
              onChange={setQuery}
              placeholder={t("members.searchPlaceholder")}
            />
            <span className="results-count">{t("members.count", { n: formatNumber(results.length) })}</span>
          </div>
          <FilterChips
            label={t("about.committeesTitle")}
            value={committee}
            onChange={setCommittee}
            options={[
              { value: "all", label: t("common.all") },
              ...committees.map((c) => ({ value: c.id, label: c.name })),
            ]}
          />

          {results.length === 0 && (
            <EmptyState
              onReset={() => {
                setQuery("");
                setCommittee("all");
              }}
            />
          )}

          {board.length > 0 && (
            <>
              <h2 className="section-title">{t("members.board")}</h2>
              <div className="grid grid-4">
                {board.map((member) => (
                  <MemberCard key={member.id} member={member} onSelect={setSelected} />
                ))}
              </div>
            </>
          )}

          {team.length > 0 && (
            <>
              <h2 className="section-title">{t("members.team")}</h2>
              <div className="grid grid-4">
                {team.map((member) => (
                  <MemberCard key={member.id} member={member} onSelect={setSelected} />
                ))}
              </div>
            </>
          )}

          <div className="cta-banner cta-banner-soft">
            <div>
              <h2>{t("members.joinTitle")}</h2>
              <p>{t("members.joinText")}</p>
            </div>
            <Link href="/contact" className="btn btn-primary btn-lg">
              {t("members.joinButton")}
            </Link>
          </div>
        </div>
      </section>

      <Modal open={Boolean(selected)} onClose={() => setSelected(null)} title={selected ? selected.name : ""}>
        {selected && (
          <div className="profile">
            <Avatar name={selected.name} size={96} />
            <h2>{selected.name}</h2>
            <p className="member-role">{selected.role}</p>
            <p className="member-meta">
              {selectedCommittee?.name} · {t("members.level", { n: formatNumber(selected.level) })}
            </p>
            <p>{selected.bio}</p>
            <h3>{t("members.skills")}</h3>
            <ul className="tag-list">
              {selected.skills.map((skill) => (
                <li key={skill} className="tag">
                  {skill}
                </li>
              ))}
            </ul>
            <a href={`mailto:${selected.email}`} className="btn btn-primary">
              <Mail size={16} aria-hidden="true" /> {selected.email}
            </a>
          </div>
        )}
      </Modal>
    </>
  );
}
