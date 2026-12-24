import {
  createContext,
  useContext,
  useState,
  useRef,
  useEffect,
  useLayoutEffect,
  type CSSProperties,
  type ReactNode,
} from "react";
import { copy, pics, chapters, image } from "./content";
type Key = Exclude<keyof typeof copy, "sections" | "meta" | "credits" | "info">;
const pad = (n: number) => String(n).padStart(2, "0");
const Context = createContext<{
  ru: 0 | 1;
  language: (lang: 0 | 1) => void;
  t: (key: Key) => string;
  current: number | null;
  show: (i: number | null) => void;
} | null>(null);
export const useCase = () => useContext(Context)!;
export function CaseTemplate({ children }: { children: ReactNode }) {
  const [ru, language] = useState<0 | 1>(() => {
    try {
      return localStorage.getItem("gw-language") === "ru" ? 1 : 0;
    } catch {
      return 0;
    }
  });
  const [current, show] = useState<number | null>(null);
  const t = (key: Key) => copy[key][ru];
  useLayoutEffect(() => {
    const lang = ru ? "ru" : "en";
    document.documentElement.lang = lang;
    document.title =
      "GROWN WRONG — TOO MUCH FOR THIS WORLD | " +
      (ru ? "ТАСЯ ВЕРШ" : "TASIA VERSH");
    document
      .querySelectorAll(
        'meta[name=description],meta[property="og:description"]',
      )
      .forEach((m) => m.setAttribute("content", t("description")));
    document
      .querySelector('meta[property="og:title"]')
      ?.setAttribute("content", document.title);
    try {
      localStorage.setItem("gw-language", lang);
    } catch {}
  }, [ru]);
  useEffect(() => {
    const get = (s: string) =>
      Array.from(document.querySelectorAll<HTMLElement>(s));
    const io = new IntersectionObserver((entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("seen");
          io.unobserve(e.target);
        }
      }),
    );
    get(".reveal,h2,.cta").forEach((el) => {
      el.classList.add("reveal");
      io.observe(el);
    });
    const floats = get(".bubble,#f3,#f9,.label"),
      links = get("nav a"),
      sections = get("section");
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    function update() {
      const i =
        sections.filter(
          (s) => s.getBoundingClientRect().top <= innerHeight * 0.42,
        ).length - 1;
      links.forEach((a, j) => a.classList.toggle("active", i === j));
      floats.forEach((el, j) => {
        if (motion.matches || innerWidth <= 760) {
          el.style.translate = "";
          return;
        }
        const r = el.parentElement!.getBoundingClientRect();
        if (r.bottom > 0 && r.top < innerHeight)
          el.style.translate =
            "0 " +
            Math.max(
              -24,
              Math.min(
                24,
                (r.top + r.height / 2 - innerHeight / 2) *
                  (j % 2 ? 0.045 : -0.035),
              ),
            ) +
            "px";
      });
    }
    function pop(e: PointerEvent) {
      for (const b of floats) {
        if (!b.classList.contains("bubble") || b.classList.contains("pop"))
          continue;
        const r = b.getBoundingClientRect();
        if (
          Math.hypot(
            e.clientX - r.left - r.width / 2,
            e.clientY - r.top - r.height / 2,
          ) <
          r.width / 2
        ) {
          b.classList.add("pop");
          setTimeout(() => b.classList.remove("pop"), 1300);
        }
      }
    }
    addEventListener("pointermove", pop);
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    update();
    return () => {
      io.disconnect();
      removeEventListener("pointermove", pop);
      removeEventListener("scroll", update);
      removeEventListener("resize", update);
    };
  }, []);
  return (
    <Context.Provider value={{ ru, language, current, show, t }}>
      {children}
    </Context.Provider>
  );
}
export function LanguageSwitcher() {
  const { ru, language } = useCase();
  return (
    <div className="glass">
      <button
        data-lang="ru"
        lang="ru"
        aria-label="Русский"
        aria-pressed={!!ru}
        onClick={() => language(1)}
      >
        RU
      </button>
      /
      <button
        data-lang="en"
        lang="en"
        aria-label="English"
        aria-pressed={!ru}
        onClick={() => language(0)}
      >
        EN
      </button>
    </div>
  );
}
export function Header() {
  const { t, ru } = useCase(),
    [open, set] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    function close(e: MouseEvent) {
      if (!btn.current?.contains(e.target as Node)) set(false);
    }
    function escape(e: KeyboardEvent) {
      if (open && e.key === "Escape") {
        set(false);
        btn.current?.focus();
      }
    }
    document.addEventListener("click", close);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("click", close);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);
  return (
    <>
      <div className="tools">
        <LanguageSwitcher />
        <button
          ref={btn}
          className="glass"
          id="menu"
          onClick={() => set(!open)}
          aria-controls="index"
          aria-expanded={open}
          aria-label={t(open ? "close" : "menu")}
        >
          <span>{t("menu")}</span>
          <i />
        </button>
      </div>
      <nav hidden={!open} id="index" aria-label={t("menu")}>
        {chapters.map((id, i) => (
          <a key={id} href={"#" + id}>
            <b>{pad(i + 1)}</b>
            <span>{copy.sections[ru][i]}</span>
          </a>
        ))}
      </nav>
    </>
  );
}
const bubbles = [
  [0, 85, 16, 9],
  [0, 92, 17, 3],
  [0, 77, 73, 4],
  [0, 33, 12, 3.8],
  [1, 43, 71, 8],
  [2, 50, 31, 9],
  [3, 86, 60, 8],
  [4, 50, 30, 7],
  [5, 81, 6, 11],
  [5, 4, 79, 6],
];
export function Folio({ name }: { name: string }) {
  const i = chapters.indexOf(name);
  return (
    <>
      {i > 0 && (
        <div className="folio row mono">
          <span>
            <b>
              {pad(i + 1)} / {pad(chapters.length)}
            </b>
            {copy.sections[0][i]}
          </span>
          <span>GW — 001</span>
        </div>
      )}
      {bubbles.map(
        ([k, x, y, w], j) =>
          k === i && (
            <i
              key={j}
              className="bubble"
              aria-hidden="true"
              style={
                {
                  "--x": x + "%",
                  "--y": y + "%",
                  "--w": w + "vw",
                  "--t": -j * 1.6 + "s",
                } as CSSProperties
              }
            />
          ),
      )}
    </>
  );
}
export function Heading({
  level,
  lines,
  heights,
}: {
  level: 1 | 2;
  lines: string;
  heights: number[];
}) {
  const H = level === 1 ? "h1" : "h2";
  return (
    <H aria-label={lines.replaceAll("|", " ")}>
      {lines.split("|").map((line, i) => (
        <svg
          key={line}
          aria-hidden="true"
          className="type"
          viewBox={"0 0 500 " + heights[i]}
          preserveAspectRatio="none"
        >
          <text x="0" y="73" textLength="494" lengthAdjust="spacingAndGlyphs">
            {line}
          </text>
        </svg>
      ))}
      {level === 1 && (
        <svg className="orbit" viewBox="0 0 550 105" aria-hidden="true">
          <path
            fill="none"
            stroke="url(#metal)"
            strokeWidth="4"
            d="M81 57C-42 97 15 117 246 82S622 -20 397 17"
          />
          <use href="#star" x="459" y="0" width="46" height="46" />
        </svg>
      )}
    </H>
  );
}
export function Ribbon({ text }: { text: string }) {
  const line = ("  ✳   " + text).repeat(5);
  return (
    <div className="ribbon" aria-label={text}>
      <span aria-hidden="true">{line}</span>
      <span aria-hidden="true">{line}</span>
    </div>
  );
}
export function Metadata({ kind }: { kind: "credits" | "meta" | "info" }) {
  const { ru } = useCase();
  return (
    <dl id={kind}>
      {copy[kind][ru].map((row) => {
        const [key, value] = row.split("|");
        return (
          <div key={key}>
            <dt>{key}</dt>
            <dd>{value || (ru ? "Тася Верш" : "Tasia Versh")}</dd>
          </div>
        );
      })}
    </dl>
  );
}
export function EditorialImage({ id }: { id: number }) {
  const { ru, t, show } = useCase(),
    i = pics.findIndex((p) => p[0] === id),
    p = pics[i],
    name = p[1],
    alt = p[ru ? 3 : 2],
    wide = id === 4 || id === 7,
    w = wide ? 2048 : 1344;
  return (
    <figure id={"f" + id}>
      <div
        className="reveal"
        style={
          {
            "--fx": ["open", "rise", "slide", "focusin"][i % 4],
          } as CSSProperties
        }
      >
        <button
          className="photo"
          aria-label={t("zoom") + " · " + alt}
          onClick={() => show(i)}
        >
          <img
            width={w}
            height={wide ? 1152 : 2016}
            loading="lazy"
            src={image(name)}
            srcSet={image(name, true) + " 768w, " + image(name) + " " + w + "w"}
            sizes={wide ? "100vw" : "(max-width:700px) 90vw, 48vw"}
            alt={alt}
          />
        </button>
        <figcaption>
          {pad(id)}   /   {name}
        </figcaption>
      </div>
    </figure>
  );
}
export function Lightbox() {
  const { current, show, ru, t } = useCase(),
    dlg = useRef<HTMLDialogElement>(null),
    view = useRef<HTMLDivElement>(null),
    touch = useRef(0);
  const [zoom, set] = useState(false),
    i = current ?? 0,
    p = pics[i];
  const move = (d: number) => show((i + d + pics.length) % pics.length);
  useLayoutEffect(() => {
    set(false);
    if (current !== null && !dlg.current!.open) dlg.current!.showModal();
  }, [current]);
  useLayoutEffect(() => {
    const v = view.current!;
    v.scrollTo(
      (v.scrollWidth - v.clientWidth) / 2,
      (v.scrollHeight - v.clientHeight) / 2,
    );
  }, [zoom, current]);
  return (
    <dialog
      id="gallery"
      aria-label={t("gallery")}
      ref={dlg}
      onClose={() => show(null)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") move(1);
        if (e.key === "ArrowLeft") move(-1);
      }}
    >
      <div className="row">
        <span aria-live="polite">
          {pad(i + 1)} / {pics.length} — {p[1]}
        </span>
        <button
          id="close"
          className="round glass"
          aria-label={t("close")}
          onClick={() => dlg.current!.close()}
        >
          ×
        </button>
      </div>
      <div
        id="view"
        ref={view}
        className={zoom ? "zoom" : ""}
        onClick={() => set(!zoom)}
        onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          const dx = e.changedTouches[0].clientX - touch.current;
          if (!zoom && Math.abs(dx) > 55) move(dx > 0 ? -1 : 1);
        }}
      >
        {current !== null && (
          <img id="large" src={image(p[1])} alt={p[ru ? 3 : 2]} />
        )}
      </div>
      <div className="row">
        <button
          id="prev"
          className="round glass"
          onClick={() => move(-1)}
          aria-label={t("prev")}
        >
          ←
        </button>
        <button
          id="zoom"
          className="round glass"
          onClick={() => set(!zoom)}
          aria-label={t(zoom ? "out" : "zoom")}
        >
          {zoom ? "−" : "+"}
        </button>
        <button
          id="next"
          className="round glass"
          onClick={() => move(1)}
          aria-label={t("next")}
        >
          →
        </button>
      </div>
    </dialog>
  );
}
