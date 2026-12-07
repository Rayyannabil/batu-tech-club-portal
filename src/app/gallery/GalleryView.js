"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Expand } from "lucide-react";
import PageHero from "@/components/layout/PageHero";
import { formatNumber, t } from "@/lib/text";
import FilterChips from "@/components/ui/FilterChips";
import Modal from "@/components/ui/Modal";
import gallery from "@/data/gallery";
import { asset } from "@/lib/utils";

const ALBUMS = ["all", "events", "workshops", "competitions", "campus"];

export default function GalleryView() {
  const [album, setAlbum] = useState("all");
  const [index, setIndex] = useState(null); // index of the open photo, or null

  const photos = album === "all" ? gallery : gallery.filter((p) => p.album === album);
  const current = index !== null ? photos[index] : null;

  const show = (step) => setIndex((i) => (i + step + photos.length) % photos.length);

  // Arrow keys move between photos while the lightbox is open.
  useEffect(() => {
    if (index === null) return;
    const onKey = (event) => {
      if (event.key === "ArrowRight") show(1);
      if (event.key === "ArrowLeft") show(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <>
      <PageHero title={t("gallery.title")} subtitle={t("gallery.subtitle")} crumbs={[{ label: t("nav.gallery") }]} />

      <section className="section section-tight">
        <div className="container">
          <FilterChips
            label={t("gallery.title")}
            value={album}
            onChange={(value) => {
              setAlbum(value);
              setIndex(null);
            }}
            options={ALBUMS.map((value) => ({
              value,
              label: value === "all" ? t("common.all") : t(`gallery.albums.${value}`),
              count: value === "all" ? gallery.length : gallery.filter((p) => p.album === value).length,
            }))}
          />

          <ul className="masonry">
            {photos.map((photo, i) => (
              <li key={photo.image + photo.album}>
                <button type="button" className="masonry-item" onClick={() => setIndex(i)}>
                  <img src={asset(photo.image)} alt={photo.caption} loading="lazy" />
                  <span className="masonry-caption">
                    <span>{photo.caption}</span>
                    <Expand size={16} aria-hidden="true" />
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Modal
        open={current !== null}
        onClose={() => setIndex(null)}
        title={current ? current.caption : ""}
        className="lightbox"
      >
        {current && (
          <figure className="lightbox-figure">
            <img src={asset(current.image)} alt={current.caption} />
            <figcaption>
              <span>{current.caption}</span>
              <span className="muted">
                {t("gallery.position", { current: formatNumber(index + 1), total: formatNumber(photos.length) })}
              </span>
            </figcaption>
            <button
              type="button"
              className="lightbox-nav is-prev"
              onClick={() => show(-1)}
              aria-label={t("gallery.previous")}
            >
              <ChevronLeft size={24} />
            </button>
            <button
              type="button"
              className="lightbox-nav is-next"
              onClick={() => show(1)}
              aria-label={t("gallery.next")}
            >
              <ChevronRight size={24} />
            </button>
          </figure>
        )}
      </Modal>
    </>
  );
}
