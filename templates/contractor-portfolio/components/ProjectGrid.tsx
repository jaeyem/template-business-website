"use client";

import Image from "@/lib/kit/Image";
import Link from "@/lib/kit/Link";
import { useState } from "react";
import { Modal } from "@/lib/kit/Modal";
import { templateHref } from "@/lib/kit/paths";
import { categories, projects, type Category, type Project } from "../content";
import { TitleBlock } from "./TitleBlock";

export function ProjectGrid() {
  const [filter, setFilter] = useState<Category | "All">("All");
  const [open, setOpen] = useState<Project | null>(null);
  const [photo, setPhoto] = useState(0);
  const shown = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <>
      <div className="filters" role="group" aria-label="Filter projects by type">
        {(["All", ...categories] as const).map((c) => {
          const count = c === "All" ? projects.length : projects.filter((p) => p.category === c).length;
          return (
            <button key={c} type="button" aria-pressed={filter === c} onClick={() => setFilter(c)}>
              {c} <span>{count}</span>
            </button>
          );
        })}
      </div>
      <p className="sr" aria-live="polite">
        Showing {shown.length} projects
      </p>
      <ul className="pgrid">
        {shown.map((p, i) => (
          <li key={p.id} className="pcard">
            <button
              type="button"
              className="pcard__btn"
              onClick={() => {
                setOpen(p);
                setPhoto(0);
              }}
            >
              <span className="pcard__img">
                <Image
                  src={p.images[0].src}
                  alt={p.images[0].alt}
                  sizes="(min-width: 1000px) 31vw, (min-width: 640px) 46vw, 92vw"
                  placeholder={i === 0 ? "empty" : "blur"}
                  quality={i === 0 ? 60 : 50}
                  preload={i === 0}
                />
              </span>
              <span className="pcard__meta">
                <span className="pcard__t">{p.title}</span>
                <span className="pcard__s">
                  {p.category}, {p.location}, {p.year}
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <Modal open={!!open} onClose={() => setOpen(null)} label={open ? `${open.title} details` : "Project details"} className="pm">
        {open && (
          <div className="pm__in">
            <div className="pm__media">
              <Image src={open.images[photo].src} alt={open.images[photo].alt} sizes="(min-width: 1000px) 60vw, 94vw" placeholder="blur" />
              {open.images.length > 1 && (
                <div className="pm__thumbs">
                  {open.images.map((im, i) => (
                    <button key={i} type="button" aria-pressed={i === photo} aria-label={`Show photo ${i + 1}`} onClick={() => setPhoto(i)}>
                      <Image src={im.src} alt="" sizes="96px" quality={60} />
                    </button>
                  ))}
                </div>
              )}
            </div>
            <div className="pm__body">
              <h2 className="pm__h">{open.title}</h2>
              <p className="pm__sum">{open.summary}</p>
              <p>{open.story}</p>
              <dl className="pm__facts">
                <div>
                  <dt>Duration</dt>
                  <dd>{open.duration}</dd>
                </div>
                <div>
                  <dt>Budget range</dt>
                  <dd>{open.budget}</dd>
                </div>
              </dl>
              {open.quote && (
                <blockquote className="pm__quote">
                  <p>“{open.quote.text}”</p>
                  <footer>{open.quote.name}</footer>
                </blockquote>
              )}
              <TitleBlock project={open} />
              <Link href={templateHref("contractor-portfolio", "/contact")} className="btn btn--blue" onClick={() => setOpen(null)}>
                Start a project like this
              </Link>
            </div>
            <button type="button" className="pm__close" onClick={() => setOpen(null)} aria-label="Close project details" autoFocus>
              Close
            </button>
          </div>
        )}
      </Modal>
    </>
  );
}
