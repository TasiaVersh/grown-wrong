import {
  useCase,
  Header,
  Metadata,
  Heading,
  EditorialImage,
  Ribbon,
  Folio,
  Lightbox,
} from "./Template";
import { Movie } from "./Movie";
import { contacts } from "./content";
export function Hero() {
  const { t } = useCase();
  return (
    <section id="cover">
      <Folio name="cover" />
      <header>
        <div className="brand">
          <svg viewBox="0 0 56 34">
            <use href="#mark" />
          </svg>
          TASIA VERSH
        </div>
      </header>
      <Movie hero />
      <div className="shade"></div>
      <div className="covercopy">
        <div className="label">GROWN WRONG</div>
        <Heading
          level={1}
          lines="TOO MUCH|FOR THIS|WORLD"
          heights={[82, 91, 84]}
        />
        <div className="slogan">{t("slogan")}</div>
      </div>
    </section>
  );
}
export function VideoSection() {
  const { t } = useCase();
  return (
    <section id="film">
      <Folio name="film" />
      <Heading level={2} lines="DISCONNECTED" heights={[79]} />
      <Movie />
      <div className="discrow">
        <div className="disc"></div>
        <strong>
          PLEASE DO NOT
          <br />
          DISCONNECT.
        </strong>
        <EditorialImage id={7} />
      </div>
    </section>
  );
}
export function Credits() {
  const { t } = useCase();
  return (
    <section id="end">
      <Folio name="end" />
      <div className="spread">
        <Heading level={2} lines="BEHIND THE|CAMPAIGN" heights={[82, 80]} />
        <p>{t("behind")}</p>
      </div>
      <div className="spread">
        <Metadata kind="credits" />
        <Metadata kind="info" />
      </div>
      <div className="cta">
        <h3>{t("cta")}</h3>
        <div>{t("talk")}</div>
      </div>
    </section>
  );
}
export function Portraits() {
  const { t } = useCase();
  return (
    <section id="faces">
      <Folio name="faces" />
      <Heading level={2} lines="DIGITAL FACES" heights={[71]} />
      <div className="portraits">
        <EditorialImage id={8} />
        <EditorialImage id={9} />
        <EditorialImage id={10} />
        <EditorialImage id={11} />
      </div>
      <div className="motto">TOO HUMAN TO BE PERFECT.</div>
    </section>
  );
}
export function Introduction() {
  const { t } = useCase();
  return (
    <section id="world">
      <Folio name="world" />
      <div className="spread">
        <EditorialImage id={1} />
        <div className="story">
          <Heading
            level={2}
            lines="THE WORLD IS|TOO SMALL."
            heights={[72, 84]}
          />
          <p>{t("intro")}</p>
          <p>{t("idea")}</p>
          <Metadata kind="meta" />
        </div>
      </div>
    </section>
  );
}
export function Objects() {
  const { t } = useCase();
  return (
    <section id="objects">
      <Folio name="objects" />
      <Heading level={2} lines="OBJECTS OF|OBSESSION" heights={[86, 77]} />
      <div className="items">
        <EditorialImage id={12} />
        <EditorialImage id={14} />
        <EditorialImage id={15} />
      </div>
    </section>
  );
}
export function Playground() {
  const { t } = useCase();
  return (
    <section id="play">
      <Folio name="play" />
      <div className="playhead">
        <Heading level={2} lines="DIGITAL|PLAYGROUND" heights={[93, 68]} />
        <p>{t("aero")}</p>
      </div>
      <div className="duo">
        <EditorialImage id={2} />
        <EditorialImage id={3} />
      </div>
      <EditorialImage id={4} />
      <div className="duo second">
        <EditorialImage id={5} />
        <EditorialImage id={6} />
      </div>
      <div className="motto">REALITY HAS A SIZE PROBLEM.</div>
    </section>
  );
}
export default function Campaign() {
  const { t } = useCase();
  return (
    <>
      <svg
        width="0"
        height="0"
        style={{ position: "absolute" }}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="metal" x2="0" y2="1">
            <stop stopColor="#6484a1" />
            <stop offset=".25" stopColor="#fff" />
            <stop offset=".42" stopColor="#c1dfef" />
            <stop offset=".49" stopColor="#17375f" />
            <stop offset=".55" stopColor="#8ba8be" />
            <stop offset=".68" stopColor="white" />
            <stop offset="1" stopColor="#7399a7" />
          </linearGradient>
          <symbol id="mark" viewBox="0 0 56 34">
            <g
              stroke="currentColor"
              fill="none"
              strokeWidth="2.4"
              transform="rotate(-22 28 17)"
            >
              <ellipse cx="28" cy="17" rx="27" ry="10" />
              <ellipse cx="28" cy="17" rx="17" ry="14" />
              <ellipse cx="28" cy="17" rx="7" ry="14" />
            </g>
          </symbol>
          <symbol id="star" viewBox="0 0 60 60">
            <path
              fill="white"
              d="M30 0Q32 28 60 30Q32 32 30 60Q28 32 0 30Q28 28 30 0"
            />
          </symbol>
        </defs>
      </svg>
      <Header />
      <main>
        <Hero />
        <Introduction />
        <Ribbon text="NORMAL WAS NEVER AN OPTION." />
        <Playground />
        <VideoSection />
        <Portraits />
        <Ribbon text="MORE IS MORE." />
        <Objects />
        <Credits />
      </main>
      <footer>
        <span className="brand">TASIA VERSH</span>
        <span>{t("creator")}</span>
        <span>2026</span>
        {contacts.map((c) => (
          <a key={c.url} href={c.url}>
            {c.name}
          </a>
        ))}
        <a href="#cover">{t("up")}</a>
      </footer>
      <Lightbox />
    </>
  );
}
