"use client";
import Link from "next/link";
import { useRef, useState, type CSSProperties } from "react";
import { directions, type Theme } from "./themes";

const formats = ["City billboard", "Digital display", "Wallscape", "Roadside", "Street poster", "Digital corner"];

function Photo({ theme, index = theme.index }: { theme: Theme; index?: number }) {
  const direction = directions[index];
  const campaign = index === theme.index ? theme : undefined;
  if (index >= 3) {
    return (
      <div
        role="img"
        aria-label={campaign?.alt ?? direction.alt}
        className={"photo campaign " + direction.slug + "-photo"}
        style={{ backgroundImage: `url(${campaign?.image ?? "/" + direction.slug + ".webp"})` }}
      >
        <small aria-hidden="true">{formats[index]}</small>
      </div>
    );
  }
  return (
    <div
      role="img"
      aria-label={directions[index].alt}
      className="photo"
      style={{
        backgroundPosition:
          ([121, 376, 631][index] / 796) * 100 + "% " + (79 / 852) * 100 + "%",
      }}
    />
  );
}

export default function Board({
  theme: t,
  preview = false,
}: {
  theme: Theme;
  preview?: boolean;
}) {
  const modal = useRef<HTMLDialogElement>(null);
  const [copied, setCopied] = useState("");
  const [selected, setSelected] = useState(t.index);
  const style = {
    "--paper": t.palette[0],
    "--ink": t.palette[1],
    "--action": t.palette[2],
    "--accent": t.palette[3],
    "--surface": t.palette[4],
  } as CSSProperties;
  const label = t.name + " / " + t.variant.toUpperCase();
  const content = (
    <article className={`board ${t.slug} type-${t.typography}`} data-variant={t.variant} style={style}>
      <header>
        <strong>Advert Boards</strong>
        <small>
          {t.edition ?? "0" + (t.index + 1)}   /   {t.name}{t.variant !== "a" && "   /   " + t.variant.toUpperCase()}
        </small>
      </header>
      <Photo theme={t} />
      <div className="inner">
        <h2>Own the street.</h2>
        <p>{[
          "Find roadside boards by route, reach and weekly rate.",
          "Browse murals and posters by neighbourhood.",
          "Compare digital screens by location, size and time slot.",
        ][t.index - 3] ?? "Compare billboard locations, prices and available dates."}</p>
        <div className="sample">
          {preview ? (
            <span className="cta">Explore boards</span>
          ) : (
            <button className="cta" onClick={() => modal.current?.showModal()}>
              Explore boards
            </button>
          )}
          <div className="type">
            {t.font}　/　{t.weight}
            <br />
            {t.body}　/　Regular 17
          </div>
        </div>
        <section>
          <small aria-live="polite">{copied || "Color palette"}</small>
          <div className="colors">
            {t.palette.map((hex, i) => {
              const chip = (
                <>
                  <i style={{ background: hex }} />
                  {["Canvas", "Ink", "Action", "Accent", "Surface"][i]}
                  <code>{hex}</code>
                </>
              );
              return preview ? (
                <div key={hex}>{chip}</div>
              ) : (
                <button
                  key={hex}
                  title={"Copy " + hex}
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(hex);
                      setCopied(hex + " copied");
                    } catch {
                      setCopied(hex);
                    }
                    setTimeout(() => setCopied(""), 1500);
                  }}
                >
                  {chip}
                </button>
              );
            })}
          </div>
        </section>
        {["Color", "Photo", "Layout"].map((name, i) => (
          <div className="rule" key={name}>
            <small>{name}</small>
            {[t.color, t.photo, t.layout][i]}
          </div>
        ))}
      </div>
      {!preview && (
        <dialog ref={modal} aria-label="Sample boards">
          <header>
            Sample boards
            <button onClick={() => modal.current?.close()}>Close ✕</button>
          </header>
          <Photo theme={t} index={selected} />
          <div className="options">
            {formats.map(
              (name, i) => (
                <button
                  key={name}
                  aria-pressed={selected === i}
                  onClick={() => setSelected(i)}
                >
                  {name}
                </button>
              ),
            )}
          </div>
        </dialog>
      )}
    </article>
  );
  return preview ? (
    <Link href={t.href} aria-label={"Open " + label} className="frame">
      {content}
    </Link>
  ) : (
    <div className="frame single">{content}</div>
  );
}



