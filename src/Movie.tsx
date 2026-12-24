import { useEffect, useRef, useState } from "react";
import { image } from "./content";
import { useCase } from "./Template";
export function Movie({ hero = false }: { hero?: boolean }) {
  const { t, current } = useCase(),
    ref = useRef<HTMLVideoElement>(null),
    manual = useRef<boolean | null>(null);
  const [playing, setPlaying] = useState(false),
    [muted, mute] = useState(true),
    [error, fail] = useState(false);
  const name = hero ? "TOUCH GRASS" : "DISCONNECTED",
    url =
      import.meta.env.BASE_URL +
      "media/videos/" +
      (hero ? "touch-grass" : "disconnected") +
      ".mp4";
  const blocked = current !== null;
  function play() {
    const v = ref.current!;
    if (!v.hasAttribute("src")) v.src = url;
    v.play().catch(() => setPlaying(false));
  }
  useEffect(() => {
    const v = ref.current!,
      motion = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    function sync() {
      if (
        blocked ||
        document.hidden ||
        !visible ||
        manual.current === false ||
        (motion.matches && manual.current !== true)
      )
        v.pause();
      else play();
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(v);
    function restore() {
      v.controls = false;
    }
    document.addEventListener("visibilitychange", sync);
    motion.addEventListener("change", sync);
    document.addEventListener("fullscreenchange", restore);
    v.addEventListener("webkitendfullscreen", restore);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      motion.removeEventListener("change", sync);
      document.removeEventListener("fullscreenchange", restore);
      v.removeEventListener("webkitendfullscreen", restore);
    };
  }, [blocked]);
  async function full() {
    const v = ref.current! as HTMLVideoElement & {
      webkitEnterFullscreen?: () => void;
    };
    if (!v.hasAttribute("src")) v.src = url;
    v.controls = true;
    try {
      if (v.requestFullscreen) await v.requestFullscreen();
      else if (v.webkitEnterFullscreen) v.webkitEnterFullscreen();
      else window.open(url, "_blank", "noopener");
    } catch {
      v.controls = false;
      window.open(url, "_blank", "noopener");
    }
  }
  const video = (
    <video
      ref={ref}
      className={hero ? "movie" : undefined}
      aria-label={name}
      muted={muted}
      loop
      playsInline
      preload={hero ? "metadata" : "none"}
      poster={image(name, true)}
      src={hero ? url : undefined}
      onPlay={() => setPlaying(true)}
      onPause={() => setPlaying(false)}
      onError={() => fail(true)}
    />
  );
  const toggle = error ? (
    <a href={url}>{t("error")}</a>
  ) : (
    <button
      className={"round toggle" + (hero ? " glass" : "")}
      aria-label={t(playing ? "pause" : "start") + " · " + name}
      onClick={() => {
        const v = ref.current!;
        manual.current = v.paused;
        if (v.paused) play();
        else v.pause();
      }}
    >
      <svg viewBox="0 0 20 20" fill="currentColor">
        <path
          d={playing ? "M4 2H8V18H4ZM12 2H16V18H12Z" : "M4 2L18 10L4 18Z"}
        />
      </svg>
    </button>
  );
  if (hero)
    return (
      <>
        {video}
        <div className="footline mono">
          <div>
            <span>{t("category")}</span>
            <br />
            <span>{t("date")}</span>
          </div>
          <a href="#world">
            <span className="round glass">↓</span>
            <span>{t("scroll")}</span>
          </a>
          <div className="controls">
            <span>TOUCH GRASS   /   00:08</span>
            {toggle}
          </div>
        </div>
      </>
    );
  return (
    <div className="cinema">
      {video}
      <div className="glass controls">
        {toggle}
        <button
          className="round"
          id="replay"
          aria-label={t("replay")}
          onClick={() => {
            ref.current!.currentTime = 0;
            manual.current = true;
            play();
          }}
        >
          ↺
        </button>
        <button
          className="round"
          id="sound"
          aria-label={t(muted ? "sound" : "mute")}
          onClick={() => {
            ref.current!.muted = !muted;
            mute(!muted);
          }}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path
              d={
                "M2 9H6L12 4V20L6 15H2Z M16 8" +
                (muted ? "L22 16M22 8L16 16" : "Q20 12 16 16M19 5Q26 12 19 19")
              }
            />
          </svg>
        </button>
        <button
          className="round"
          id="full"
          aria-label={t("full")}
          onClick={full}
        >
          <svg viewBox="0 0 20 20">
            <path
              stroke="currentColor"
              strokeWidth="2"
              fill="none"
              d="M1 7V1H7M13 1H19V7M19 13V19H13M7 19H1V13"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}
