"use client";

import { useRef, useState } from "react";
import type { Space } from "../data";
import s from "./detail.module.css";

export default function Gallery({ media }: Pick<Space, "media">) {
  const [index, setIndex] = useState(0);
  const viewer = useRef<HTMLDialogElement>(null);
  const photo = media.gallery[index];
  return (
    <div className={s.gallery}>
      {photo ? <button className={s.zoom} aria-label="Enlarge photo" onClick={() => viewer.current?.showModal()}>
        <img src={photo.src} alt={photo.alt} />
      </button> :
        <video controls playsInline muted poster={media.cover} src={media.locationVideo} aria-label="Illustrative site preview" />}
      <dialog ref={viewer} className={s.viewer} aria-label="Enlarged photo">
        {photo && <img src={photo.src} alt={photo.alt} />}
        <form method="dialog"><button>Close</button></form>
      </dialog>
      <div>
        {media.gallery.map((item, i) => (
          <button key={item.kind} aria-pressed={i === index} onClick={() => setIndex(i)}>{item.kind}</button>
        ))}
        <button aria-pressed={!photo} onClick={() => setIndex(-1)}>▷ Video</button>
      </div>
      <small>Illustrative photos and a video made from the cover image. These are not site surveys.</small>
    </div>
  );
}
