import Script from "next/script";
import InvitationClientHooks from "./InvitationClientHooks";

const WEDDING_CONFIG = {
  couple: {
    bride: "Kathija Zulaikha",
    groom: "Ijaz Ahamed",
    date: "2027-01-15",
    venue: "Buhari Blue Lagoon, Rani Mahal 5/72, Raja Nagar, Neelankarai, Chennai-115",
    whatsapp: "",
    hashtag: "#IjazWedsKathija",
  },
  invite: {
    blessing: "",
    brideFather: "",
    brideMother: "",
    groomFather: "",
    groomMother: "",
    showGrandparents: false,
    brideGF: "",
    brideGM: "",
    groomGF: "",
    groomGM: "",
  },
  events: [],
  story: {
    show: true,
    customHashtag: "",
    tags: [],
  },
  gallery: {
    show: true,
    layout: "4",
    photos: [
      "/assets/demo/Arch_Demo2.webp",
      "/assets/demo/Arch_demo.webp",
      "/assets/demo/landscape_demo.webp",
      "/assets/demo/hero-arch_demo.webp",
    ],
  },
  thingsToKnow: [],
  rsvp: {
    mode: "whatsapp",
    heading: "Join the Celebration",
    subtext:
      "Your presence will make our day complete. Join us at Buhari Blue Lagoon, Neelankarai on 15 January 2027 as we begin our new chapter together, and bless us with your love and good wishes.",
    btnText: "Yes, I'll be there",
    whatsapp: "",
  },
  music: {
    enabled: true,
    src: "/assets/song/Template_09.mp3",
    name: "Template 09",
  },
  calendarUrls: {
    google:
      "https://calendar.google.com/calendar/render?action=TEMPLATE&text=IjazAhamed%20weds%20KathijaZulaikha&dates=20270115/20270116&location=Buhari%20Blue%20Lagoon%2C%20Neelankarai%2C%20Chennai",
    apple:
      "data:text/calendar;charset=utf8,BEGIN:VCALENDAR%0AVERSION:2.0%0APRODID:-//Wedding//EN%0ABEGIN:VEVENT%0ADTSTART;VALUE=DATE:20270115%0ADTEND;VALUE=DATE:20270116%0ASUMMARY:IjazAhamed%20weds%20KathijaZulaikha%0ALOCATION:Buhari%20Blue%20Lagoon%5C%2C%20Neelankarai%5C%2C%20Chennai%0ASTATUS:CONFIRMED%0AEND:VEVENT%0AEND:VCALENDAR",
  },
};

/* ─────────────────────────────────────────────────────────────
   VENUE MAP — edit here only
   • VENUE_QUERY drives both the embedded map and the directions links.
   • For an exact pin, open the venue in Google Maps → Share →
     "Embed a map" → copy the src="…" into MAP_EMBED_URL, and
     Share → "Send a link" into MAP_DIRECTIONS_URL.
───────────────────────────────────────────────────────────── */
const VENUE_NAME = "Buhari Blue Lagoon";
const VENUE_ADDRESS = "Rani Mahal 5/72, Raja Nagar, Neelankarai, Chennai-115";
const WEDDING_DATE_LABEL = "15 January 2027";
const VENUE_QUERY = encodeURIComponent(
  `${VENUE_NAME}, Rani Mahal 5/72, Raja Nagar, Neelankarai, Chennai 600115`
);
const MAP_EMBED_URL = `https://www.google.com/maps?q=${VENUE_QUERY}&output=embed`;
const MAP_DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${VENUE_QUERY}`;

export default function Home() {
  return (
    <>
      <Script id="wedding-config-init" strategy="beforeInteractive">
        {`window.__WEDDING_CONFIG__ = ${JSON.stringify(WEDDING_CONFIG)};`}
      </Script>

      {/* ═══════════════════════════════════
           INTRO
      ═══════════════════════════════════ */}
      <section className="intro" id="intro" aria-label="Opening scene">
        {/* Background layers */}
        <img
          className="intro-bg intro-bg-dark"
          id="introBgDark"
          alt=""
          aria-hidden="true"
          decoding="async"
          fetchPriority="high"
        />
        <img
          className="intro-bg intro-bg-lit"
          id="introBgLit"
          alt=""
          aria-hidden="true"
          decoding="async"
        />

        {/* Glow system */}
        <div className="intro-vignette" aria-hidden="true" />
        <div className="intro-dark-vignette" aria-hidden="true" />
        <div className="intro-warm-glow" aria-hidden="true" />
        <div className="intro-jhoomer-glow" aria-hidden="true" />
        <div className="intro-rose-scatter" aria-hidden="true" />

        {/* Particles (lit only) */}
        <div className="intro-dust" id="introDust" aria-hidden="true" />
        <div className="intro-petals" id="introPetals" aria-hidden="true" />

        {/* Floral clusters — bottom corners, lit only */}
        <img
          className="intro-floral-left"
          id="introFloralLeft"
          alt=""
          aria-hidden="true"
          decoding="async"
        />
        <img
          className="intro-floral-right"
          id="introFloralRight"
          alt=""
          aria-hidden="true"
          decoding="async"
        />

        {/* Diyas — arch gate floor, lit only */}
        <div className="diya-wrap diya-left" id="diyaWrapLeft">
          <img
            className="diya-img"
            id="introDiyaLeft"
            alt=""
            aria-hidden="true"
            decoding="async"
          />
          <div className="diya-floor-glow" />
        </div>
        <div className="diya-wrap diya-right" id="diyaWrapRight">
          <img
            className="diya-img"
            id="introDiyaRight"
            alt=""
            aria-hidden="true"
            decoding="async"
          />
          <div className="diya-floor-glow" />
        </div>

        {/* Jhoomer — lit only */}
        <img
          className="intro-jhoomer"
          id="introJhoomer"
          alt=""
          aria-hidden="true"
          decoding="async"
        />

        {/* Rope anchor glow */}
        <div className="rope-anchor-glow" aria-hidden="true" />

        {/* ROPE — the hero interaction */}
        <button
          className="rope-button"
          id="ropeButton"
          type="button"
          aria-label="Pull the rope to light our celebration"
        >
          <img
            className="rope-img"
            id="ropeImg"
            alt=""
            aria-hidden="true"
            draggable={false}
          />
          <span className="rope-halo" aria-hidden="true" />
        </button>

        {/* Instruction (dark state) */}
        <div className="intro-instruction" id="introInstruction" aria-hidden="true">
          <div className="pull-ritual-cue" />
          <span className="pull-label">Pull to light us up</span>
        </div>
        <div className="pull-feedback" id="pullFeedback" aria-hidden="true">
          A little deeper to wake the lights
        </div>

        {/* Text reveal */}
        <div className="intro-reveal" id="introReveal" aria-live="polite">
          <h1 className="names intro-reveal-item" id="introNames">
            <span className="word">Ijaz Ahamed</span>{" "} <br />
            <span className="word amp-wrap heart-wrap" aria-label="and">
              {/* <span className="heart-line" aria-hidden="true" /> */}
              <svg
                className="heart-icon"
                viewBox="0 0 24 24"
                aria-hidden="true"
                focusable="false"
              >
                <defs>
                  <linearGradient id="introHeartGold" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#ffe3a0" />
                    <stop offset="55%" stopColor="#f0c86a" />
                    <stop offset="100%" stopColor="#c98f3a" />
                  </linearGradient>
                </defs>
                <path
                  d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                  fill="url(#introHeartGold)"
                  stroke="rgba(255,236,190,.85)"
                  strokeWidth=".5"
                />
              </svg>
              {/* <span className="heart-line" aria-hidden="true" /> */}
            </span>
            <br />
            <span className="word">Kathija Zulaikha</span>
          </h1>
          <div className="ornament intro-reveal-item" id="introOrnament">
            <span />
            <i />
            <span />
          </div>
          {/* <p className="date intro-reveal-item" id="introDate">
            15 January 2027
          </p>
          <p className="venue intro-reveal-item" id="introVenue">
            Buhari Blue Lagoon, Rani Mahal 5/72, Raja Nagar, Neelankarai, Chennai-115
          </p> */}
        </div>

        {/* Lotus CTA */}
        <div className="lotus-cta-group" id="lotusCTAGroup">
          <button
            className="lotus-button"
            id="lotusButton"
            type="button"
            aria-label="Click the lotus to meet the couple"
          >
            <img
              className="lotus-glow-burst"
              id="lotusGlowBurst"
              alt=""
              aria-hidden="true"
              decoding="async"
            />
            <img
              className="lotus-icon-img"
              id="lotusIconImg"
              alt=""
              aria-hidden="true"
              draggable={false}
            />
            <img
              className="lotus-open-img"
              id="lotusOpenImg"
              alt=""
              aria-hidden="true"
              draggable={false}
            />
          </button>
          <p className="lotus-cta-label" id="lotusButtonText" aria-hidden="true">
            <span className="cta-click">Click</span>
            <span className="cta-tap">Tap</span> the lotus to meet the couple
          </p>
        </div>

        <button className="skip-intro" id="skipIntro" type="button">
          skip intro
        </button>
      </section>

      {/* ═══════════════════════════════════
           PAGE SHELL
      ═══════════════════════════════════ */}
      <main className="page-shell">
        <section className="section invite-section" id="invite" aria-labelledby="inviteTitle">
          {/* Layer 1 — Pichwai background, ken-burns */}
          <div className="invite-bg" aria-hidden="true" />

          {/* Layer 2 — Dark vignette */}
          <div className="invite-vignette" aria-hidden="true" />

          {/* Rose petal shower, spawned from bird positions */}
          <canvas className="invite-petals" id="invitePetals" aria-hidden="true" />

          {/* Birds — spritesheet, two birds chasing left→right */}
          <div className="invite-birds" id="inviteBirds" aria-hidden="true">
            <div className="inv-bird inv-bird--a" id="invBirdA" />
            <div className="inv-bird inv-bird--b" id="invBirdB" />
          </div>

          {/* Layer 3 — Arch PNG as floating frame (card-wrap contains ONLY the arch) */}
          <div className="invite-card-wrap">
            <img
              className="invite-arch-frame"
              src="/assets/invite/pn-inv-fr-card-m-v01.webp"
              alt=""
              aria-hidden="true"
              decoding="async"
              draggable={false}
            />
          </div>

          {/* Layer 4 — Text, absolutely positioned within the section */}
          <div className="invite-text-content">
            {/* Grandparents blessing — shown when HAS_GRANDPARENTS = true in script.js */}
            <div className="inv-blessing">
              <p className="inv-overline">With the blessings of</p>
              <p>Late Smt. Kamla Kapoor &amp; Shri Harish Kapoor</p>
              <p>Smt. Leela Sharma &amp; Shri Mohan Sharma</p>
            </div>

            {/* Alternative top block — shown when HAS_GRANDPARENTS = false in script.js */}
            <div className="inv-blessing-alt">
              <p className="inv-blessing-alt-line1">With the blessings of the divine</p>
              <p className="inv-blessing-alt-line2">and the love of our families</p>
            </div>

            <p className="inv-kicker">Together with their families</p>

            <img
              className="inv-lotus-div"
              src="/assets/invite/pn-inv-div-lotus-divider-x-v01.webp"
              alt=""
              aria-hidden="true"
              decoding="async"
            />

            <h2 className="inv-names" id="inviteTitle">
              <span className="inv-person inv-groom">
                <span className="inv-person-name inv-groom-name">Ijaz Ahamed</span>
                <span className="inv-parents inv-groom-parents">
                  (S/O Mr. Mohammed Shaik Abdul Khader &amp; Mrs. Shajitha Parveen)
                </span>
              </span>
              <span className="inv-amp" aria-hidden="true">&amp;</span>
              <span className="inv-person inv-bride">
                <span className="inv-person-name inv-bride-name">Kathija Zulaikha</span>
                <span className="inv-parents inv-bride-parents">
                  (D/O Mr. Jamal Mohammed Sharfuddin &amp; Mrs. Shakila Banu)
                </span>
              </span>
            </h2>

            <img
              className="inv-lotus-div"
              src="/assets/invite/pn-inv-div-lotus-divider-x-v01.webp"
              alt=""
              aria-hidden="true"
              decoding="async"
            />

            <p className="inv-occasion">invite you to celebrate their wedding</p>
          </div>

          {/* CTA outside the arch — floats on the Pichwai background */}
          {/* <div className="inv-cta">
            <a className="inv-btn" href="#events">
              View Events
            </a>
          </div> */}
        </section>

        <section className="date-reveal-section" aria-labelledby="dateRevealTitle">
          <div className="date-scratch-card" id="dateScratchCard">
            {/* Gold lotus crest at the top of the arch */}
            <svg className="dsc-lotus" viewBox="0 0 60 36" fill="none" aria-hidden="true" focusable="false">
              <defs>
                <linearGradient id="dscLotusGold" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#fff0c2" />
                  <stop offset="60%" stopColor="#f0c86a" />
                  <stop offset="100%" stopColor="#c98f3a" />
                </linearGradient>
              </defs>
              <g fill="url(#dscLotusGold)" stroke="rgba(90,24,48,.55)" strokeWidth=".6">
                <ellipse cx="30" cy="22" rx="5.2" ry="13" transform="rotate(-62 30 33)" />
                <ellipse cx="30" cy="22" rx="5.2" ry="13" transform="rotate(62 30 33)" />
                <ellipse cx="30" cy="22" rx="5.4" ry="14" transform="rotate(-32 30 33)" />
                <ellipse cx="30" cy="22" rx="5.4" ry="14" transform="rotate(32 30 33)" />
                <ellipse cx="30" cy="20" rx="5.8" ry="15" />
              </g>
            </svg>

            <p className="date-reveal-kicker">A little surprise</p>
            {/* <h2 className="date-reveal-title" id="dateRevealTitle">Scratch to &ldquo;Reveal&rdquo;</h2> */}

            <div className="dsc-divider" aria-hidden="true">
              <span />
              <i />
              <span />
            </div>

            <div className="date-scratch-area">
              <time
                className="date-scratch-value"
                id="scratchDate"
                dateTime={WEDDING_CONFIG.couple.date}
              >
                {WEDDING_DATE_LABEL}
              </time>
              <canvas
                className="date-scratch-canvas"
                id="dateScratchCanvas"
                role="button"
                tabIndex={0}
                aria-pressed="false"
                aria-label="Scratch to reveal the wedding date"
                aria-describedby="dateScratchHint"
              >
                Scratch to reveal the wedding date.
              </canvas>
            </div>
            <p className="date-scratch-hint" id="dateScratchHint">
              Scratch the card with your finger or cursor to reveal the date
            </p>
          </div>
        </section>

        <section className="nikkah-section" id="events" aria-labelledby="nikkahTitle">
          <div className="nikkah-card">
            <p className="nikkah-eyebrow">Wedding Day Schedule</p>
            <h2 className="nikkah-title" id="nikkahTitle">
              Nikkah Ceremony
            </h2>
            <div className="nikkah-divider" aria-hidden="true">
              <span />
              <i />
              <span />
            </div>
            <p className="nikkah-time">
              <time dateTime="18:00">6:00 PM</time>
              <span aria-hidden="true"> – </span>
              <time dateTime="19:30">7:30 PM</time>
            </p>
            <p className="nikkah-dinner">Followed by dinner</p>
          </div>
        </section>

        {false && (
        <section className="section events-section" id="events-template" aria-labelledby="evtTitle">
          {/* Background gradient */}
          <div className="evt-bg" aria-hidden="true" />
          {/* Rose watercolor texture at very low opacity */}
          <div className="evt-tex-overlay" aria-hidden="true" />
          {/* Starfield canvas — open night sky feel */}
          <canvas className="evt-stars" id="evtStars" aria-hidden="true" />
          <div className="evt-bg-vignette" aria-hidden="true" />
          <div className="evt-birds" id="evtBirds" aria-hidden="true" />

          {/* Jhoomer — top center, pendulum sway */}
          <div className="evt-jhoomer-wrap" aria-hidden="true">
            <div className="evt-jhoomer-inner">
              <img
                className="evt-jhoomer-img"
                src="/assets/shared/pn-shr-mot-jhoomer-hanging-x-v01.webp"
                alt=""
                decoding="async"
                loading="lazy"
                draggable={false}
              />
            </div>
          </div>

          {/* Floral corners — proper individual assets, no mirror hack */}
          <img
            className="evt-corner evt-corner--tl"
            src="/assets/shared/pn-shr-div-floral-corner-top-left-x-v01.webp"
            alt=""
            aria-hidden="true"
            decoding="async"
            loading="lazy"
            draggable={false}
          />
          <img
            className="evt-corner evt-corner--tr"
            src="/assets/shared/pn-shr-div-floral-corner-top-right-x-v01.webp"
            alt=""
            aria-hidden="true"
            decoding="async"
            loading="lazy"
            draggable={false}
          />

          {/* Floral border — bottom edge */}
          <div className="evt-floral-border evt-floral-border--bot" aria-hidden="true">
            <img
              src="/assets/shared/pn-shr-div-floral-border-horizontal-x-v01.webp"
              alt=""
              decoding="async"
              loading="lazy"
              draggable={false}
            />
          </div>

          {/* Warm ambient glow */}
          <div className="evt-glow-mid" aria-hidden="true" />

          {/* LEFT COLUMN (top → bottom) */}
          <img
            className="evt-bananaleaf"
            src="/assets/shared/Banaleaf.webp"
            alt=""
            aria-hidden="true"
            decoding="async"
            loading="lazy"
            draggable={false}
          />
          <img
            className="evt-peacock"
            id="evtPeacock"
            src="/assets/shared/pn-shr-mot-peacock-main-x-v01.webp"
            alt=""
            aria-hidden="true"
            decoding="async"
            loading="lazy"
            draggable={false}
          />
          <img
            className="evt-diya evt-diya--l"
            src="/assets/shared/Diya.webp"
            alt=""
            aria-hidden="true"
            decoding="async"
            loading="lazy"
            draggable={false}
          />

          {/* RIGHT COLUMN (top → bottom) */}
          <img
            className="evt-chhatri"
            src="/assets/shared/pn-shr-mot-chhatri-ornate-x-v01.webp"
            alt=""
            aria-hidden="true"
            decoding="async"
            loading="lazy"
            draggable={false}
          />
          <img
            className="evt-elephant"
            id="evtElephant"
            src="/assets/shared/pn-shr-mot-elephant-main-x-v01.webp"
            alt=""
            aria-hidden="true"
            decoding="async"
            loading="lazy"
            draggable={false}
          />
          <img
            className="evt-diya evt-diya--r"
            src="/assets/shared/Diya.webp"
            alt=""
            aria-hidden="true"
            decoding="async"
            loading="lazy"
            draggable={false}
          />

          {/* BOTTOM CENTRE */}
          <img
            className="evt-cow"
            src="/assets/shared/pn-shr-mot-cow-main-x-v01.webp"
            alt=""
            aria-hidden="true"
            decoding="async"
            loading="lazy"
            draggable={false}
          />

          {/* Floating lotus accents */}
          <img
            className="evt-lotus evt-lotus--1"
            src="/assets/shared/pn-shr-mot-lotus-flower-x-v01.webp"
            alt=""
            aria-hidden="true"
            decoding="async"
            loading="lazy"
            draggable={false}
          />
          <img
            className="evt-lotus evt-lotus--2"
            src="/assets/shared/pn-shr-mot-lotus-flower-x-v01.webp"
            alt=""
            aria-hidden="true"
            decoding="async"
            loading="lazy"
            draggable={false}
          />

          {/* Section header */}
          <div className="evt-header reveal-item" id="evtHeader">
            <p className="evt-eyebrow">Celebration Journey</p>
            <h2 className="evt-title" id="evtTitle">
              Our Events
            </h2>
            <img
              className="evt-divider"
              src="/assets/event/pn-evt-div-lotus-vine-x-v01.webp"
              alt=""
              aria-hidden="true"
              decoding="async"
            />
          </div>

          {/* Ceremonial journey — vine path + event cards */}
          <div className="evt-journey">
            <div className="evt-path-wrap" id="evtPathWrap" aria-hidden="true">
              <img
                className="evt-path-vine"
                src="/assets/event/pn-evt-pth-ceremonial-vine-m-v01.webp"
                alt=""
                aria-hidden="true"
                decoding="async"
              />
            </div>
            <div className="evt-stops" id="evtStops" role="list" />
          </div>
        </section>
        )}

        {/* ═══════════════════════════════════
             MEET THE COUPLE — Secret Garden Reveal
        ═══════════════════════════════════ */}
        <section className="section cpl-section" id="couple" aria-labelledby="cplTitle">
          {/* Sticky stage — stays pinned while the trees part */}
          <div className="cpl-stage" id="cplStage">
          {/* Background: Secret Garden painting */}
          <div className="cpl-bg" aria-hidden="true" />
          {/* Soft vignette */}
          <div className="cpl-vignette" aria-hidden="true" />

          {/* Tree overlays — these part on scroll */}
          <div className="cpl-tree cpl-tree--left" id="cplTreeLeft" aria-hidden="true">
            <img
              src="/assets/meet_the_couple/pn-cpl-ovl-tree-left-m-v01.webp"
              alt=""
              decoding="async"
              draggable={false}
            />
          </div>
          <div className="cpl-tree cpl-tree--right" id="cplTreeRight" aria-hidden="true">
            <img
              src="/assets/meet_the_couple/pn-cpl-ovl-tree-right-m-v01.webp"
              alt=""
              decoding="async"
              draggable={false}
            />
          </div>

          {/* Content — revealed as trees part */}
          <div className="cpl-content" id="cplContent">
            <div className="cpl-header reveal-item">
              {/* <p className="cpl-eyebrow">A love story</p> */}
              <h2 className="cpl-title" id="cplTitle">
                Our Fairy Tale
              </h2>
              <div className="cpl-ornament" aria-hidden="true">
                <span />
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 22 22"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <ellipse cx="11" cy="8" rx="2.8" ry="5.8" fill="rgba(216,169,87,.78)" transform="rotate(0   11 11)" />
                  <ellipse cx="11" cy="8" rx="2.8" ry="5.8" fill="rgba(216,169,87,.58)" transform="rotate(60  11 11)" />
                  <ellipse cx="11" cy="8" rx="2.8" ry="5.8" fill="rgba(216,169,87,.58)" transform="rotate(-60 11 11)" />
                  <ellipse cx="11" cy="8" rx="2.2" ry="4.8" fill="rgba(216,169,87,.38)" transform="rotate(120 11 11)" />
                  <ellipse cx="11" cy="8" rx="2.2" ry="4.8" fill="rgba(216,169,87,.38)" transform="rotate(-120 11 11)" />
                  <ellipse cx="11" cy="8" rx="1.8" ry="4.2" fill="rgba(216,169,87,.26)" transform="rotate(180 11 11)" />
                  <circle cx="11" cy="11" r="2.0" fill="rgba(216,169,87,.88)" />
                </svg>
                <span />
              </div>
            </div>

            <div className="cpl-story reveal-item">
              <p className="cpl-story-body">
                An Arranged Beginning, A Love Story in the Making…
                What began as an arranged match took a little detour, a few crossed wires, until one unexpected call changed everything, bringing two hearts back to where they were always meant to be.
                And just like that, an arranged marriage turned into a love story.
                Because some stories don't follow a script, they simply find their way back to where their heart belongs!
                If it's meant to be, it will always find its way.
                And ours did. ♥️
              </p>
              <div className="cpl-tags" id="cplTags" aria-hidden="true" />
              <p className="cpl-story-htag" id="cplHashtag" hidden />
            </div>
          </div>
          </div>
        </section>

        {false && (
        <section className="section gallery-section" id="gallery" aria-labelledby="galTitle">
          {/* Courtyard background */}
          <div className="gal-bg" aria-hidden="true" />
          <div className="gal-bg-vignette" aria-hidden="true" />

          {/* Section header */}
          <div className="gal-header reveal-item">
            <p className="eyebrow gal-eyebrow">Memories</p>
            <h2 className="section-title gal-title" id="galTitle">
              Gallery Wall
            </h2>
          </div>

          {/* Hanging frames wall — rendered by JS */}
          <div className="gal-wall" id="galWall" role="list" aria-label="Photo gallery" />

          {/* Lightbox overlay */}
          <div
            className="gal-lightbox"
            id="galLightbox"
            role="dialog"
            aria-modal="true"
            aria-label="Photo viewer"
            hidden
          >
            <button className="gal-lb-close" id="galLbClose" aria-label="Close photo viewer">
              &#x2715;
            </button>
            <button className="gal-lb-prev" id="galLbPrev" aria-label="Previous photo">
              &#8249;
            </button>
            <button className="gal-lb-next" id="galLbNext" aria-label="Next photo">
              &#8250;
            </button>
            <div className="gal-lb-inner">
              <img className="gal-lb-img" id="galLbImg" alt="" decoding="async" />
              <p className="gal-lb-caption" id="galLbCaption" />
            </div>
          </div>
        </section>
        )}
        {false && (
        <section className="section ttk-section" id="things" aria-labelledby="ttkTitle">
          <div className="ttk-border-top" aria-hidden="true" />
          <div className="ttk-border-bot" aria-hidden="true" />

          {/* Pichwai animal motif backdrop */}
          <div className="ttk-motif-layer" aria-hidden="true">
            <img
              className="ttk-motif ttk-motif--peacock"
              src="/assets/shared/pn-shr-mot-peacock-main-x-v01.webp"
              alt=""
              draggable={false}
            />
            <img
              className="ttk-motif ttk-motif--elephant ttk-motif--elephant-l"
              src="/assets/shared/pn-shr-mot-elephant-main-x-v01.webp"
              alt=""
              draggable={false}
            />
            <img
              className="ttk-motif ttk-motif--elephant ttk-motif--elephant-r"
              src="/assets/shared/pn-shr-mot-elephant-main-x-v01.webp"
              alt=""
              draggable={false}
            />
            <img
              className="ttk-motif ttk-motif--cow"
              src="/assets/hero/pn-shr-mot-cow-main-x-v01.webp"
              alt=""
              draggable={false}
            />
          </div>
          
          <div className="ttk-inner">
            <div className="ttk-header reveal-item">
              <span className="ttk-eyebrow">Guest Essentials</span>
              <h2 className="ttk-heading" id="ttkTitle">
                Things to Know
              </h2>
              <div className="ttk-ornament" aria-hidden="true">
                <span />
                <i />
                <img
                  className="ttk-lotus-divider"
                  src="/assets/invite/pn-inv-div-lotus-divider-x-v01.webp"
                  alt=""
                  draggable={false}
                  width={36}
                  height={36}
                />
                <i />
                <span />
              </div>
              <p className="ttk-subline">
                A few thoughtful details to help you celebrate in ease.
              </p>
            </div>
            <div className="ttk-grid" id="ttkGrid" role="list" aria-label="Guest information cards" />
          </div>
        </section>
        )}

        {/* ═══════════════════════════════════
             RSVP — Royal Night Finale
        ═══════════════════════════════════ */}
        <section className="section rsvp-section" id="rsvp" aria-labelledby="rsvpHeadline">
          {/* Background: palace courtyard at night */}
          <div className="rsvp-bg" aria-hidden="true" />

          {/* Subtle readability veil */}
          <div className="rsvp-veil" aria-hidden="true" />

          {/* Live animation canvas: fireworks */}
          <canvas className="rsvp-fireworks-canvas" id="rsvpFireworksCanvas" aria-hidden="true" />

          {/* Ambient lamp glows (lower courtyard) */}
          <div className="rsvp-lamp-glows" aria-hidden="true">
            <span className="rsvp-lamp rsvp-lamp--l" />
            <span className="rsvp-lamp rsvp-lamp--r" />
            <span className="rsvp-lamp rsvp-lamp--cl" />
            <span className="rsvp-lamp rsvp-lamp--cr" />
          </div>

          {/* Lotus divider */}
          <div className="rsvp-lotus-top" aria-hidden="true">
            <img
              src="/assets/rsvp/pn-rsvp-div-finale-lotus-x-v01.webp"
              alt=""
              decoding="async"
              loading="lazy"
            />
          </div>

          {/* Content block */}
          <div className="rsvp-content">
            {/* <p className="rsvp-eyebrow rsvp-reveal" aria-hidden="true">
              JOIN THE CELEBRATION
            </p> */}

            <h2 className="rsvp-headline rsvp-reveal" id="rsvpHeadline">
              <span className="rsvp-hl-will">Join The</span>
              <span className="rsvp-hl-join">Celebration</span>
            </h2>

            <p className="rsvp-body rsvp-reveal">
              Your presence will make our day complete. Join us at Buhari Blue Lagoon, Neelankarai on 15 January 2027
              as we begin our new chapter together, and bless us with your love and good wishes.
            </p>

            {/*
              ── "I WILL BE THERE" (WhatsApp RSVP) — currently disabled ──
              To enable: delete this comment wrapper (the opening and closing markers).
              Set couple.whatsapp / rsvp.btnText in WEDDING_CONFIG above.

            <div className="rsvp-cta-wrap rsvp-reveal">
              <a
                className="rsvp-btn-primary"
                href="https://wa.me/910000000000?text=Yes%2C%20I%27ll%20be%20there%20%E2%80%94%20IjazAhamed%20%26%20KathijaZulaikha%27s%20celebration!"
                target="_blank"
                rel="noreferrer"
                aria-label="RSVP — Yes, I'll be there. Opens WhatsApp."
              >
                <span className="rsvp-btn-inner">YES, I&apos;LL BE THERE</span>
              </a>
              <p className="rsvp-helper">
                You&apos;ll be redirected to WhatsApp to confirm your attendance.
              </p>
            </div>
            */}

            {/*
              ── SAVE THE DATE: Add to Google Calendar + Add to Apple Calendar — currently disabled ──
              To enable: delete this comment wrapper (the opening and closing markers).
              script.js wires these two buttons by id (rsvpGcalBtn / rsvpIcalBtn),
              using WEDDING_CONFIG.calendarUrls and couple.date.

            <div className="rsvp-std rsvp-reveal">
              <p className="rsvp-std-heading">SAVE THE DATE</p>
              <div className="rsvp-std-btns">
                <a
                  className="rsvp-cal-btn"
                  id="rsvpGcalBtn"
                  href="#"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Add to Google Calendar"
                >
                  <svg className="rsvp-cal-icon" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                    <rect x="2" y="3" width="16" height="15" rx="2" stroke="currentColor" strokeWidth="1.4" />
                    <path d="M7 1v4M13 1v4M2 8h16" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                  </svg>
                  Add to Google Calendar
                </a>
                <a
                  className="rsvp-cal-btn"
                  id="rsvpIcalBtn"
                  href="#"
                  download="kathijazulaikha-ijazahamed-wedding.ics"
                  aria-label="Add to Apple Calendar"
                >
                  <svg className="rsvp-cal-icon" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                    <rect x="2" y="3" width="16" height="15" rx="2" stroke="currentColor" strokeWidth="1.4" />
                    <path d="M7 1v4M13 1v4M2 8h16" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                    <path d="M10 11v3M8.5 14h3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                  </svg>
                  Add to Apple Calendar
                </a>
              </div>
            </div>
            */}

            {/* ── Venue map + directions ── */}
            <div className="rsvp-map rsvp-reveal">
              <p className="rsvp-std-heading">THE VENUE</p>

              <div className="rsvp-map-card">
                <div className="rsvp-map-frame">
                  <iframe
                    className="rsvp-map-iframe"
                    src={MAP_EMBED_URL}
                    title={`Map showing ${VENUE_NAME}, Neelankarai, Chennai`}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                    aria-hidden="true"
                    tabIndex={-1}
                  />
                </div>
                <div className="rsvp-map-info">
                  <p className="rsvp-map-name">{VENUE_NAME}</p>
                  <p className="rsvp-map-addr">{VENUE_ADDRESS}</p>
                  <p className="rsvp-map-date">{WEDDING_DATE_LABEL}</p>
                </div>
                <a
                  className="rsvp-map-card-link"
                  href={MAP_DIRECTIONS_URL}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Get directions to ${VENUE_NAME} in Google Maps`}
                />
              </div>

              <p className="rsvp-map-helper">Tap the venue card to open directions in Google Maps.</p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════
             CLOSING — Love note farewell
        ═══════════════════════════════════ */}
        <section className="section closing-section" id="closing" aria-labelledby="closingTitle">
          <div className="closing-bg" aria-hidden="true" />
          <div className="closing-veil" aria-hidden="true" />

          <div className="closing-content reveal-item">
            <div className="rsvp-closing-frame">
              <span className="rsvp-corner rsvp-corner--tr" aria-hidden="true" />
              <span className="rsvp-corner rsvp-corner--bl" aria-hidden="true" />

              <img
                className="closing-lotus"
                src="/assets/invite/pn-inv-div-lotus-divider-x-v01.webp"
                alt=""
                aria-hidden="true"
                decoding="async"
                loading="lazy"
              />

              <p className="closing-eyebrow">With all our love</p>

              <h2 className="closing-names" id="closingTitle">
                Ijaz 
                <br />&amp; Kathija
              </h2>

              <div className="closing-ornament" aria-hidden="true">
                <span />
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 22 22"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <ellipse cx="11" cy="8" rx="2.8" ry="5.8" fill="rgba(216,169,87,.72)" transform="rotate(0   11 11)" />
                  <ellipse cx="11" cy="8" rx="2.8" ry="5.8" fill="rgba(216,169,87,.52)" transform="rotate(60  11 11)" />
                  <ellipse cx="11" cy="8" rx="2.8" ry="5.8" fill="rgba(216,169,87,.52)" transform="rotate(-60 11 11)" />
                  <ellipse cx="11" cy="8" rx="2.2" ry="4.8" fill="rgba(216,169,87,.34)" transform="rotate(120 11 11)" />
                  <ellipse cx="11" cy="8" rx="2.2" ry="4.8" fill="rgba(216,169,87,.34)" transform="rotate(-120 11 11)" />
                  <ellipse cx="11" cy="8" rx="1.8" ry="4.2" fill="rgba(216,169,87,.22)" transform="rotate(180 11 11)" />
                  <circle cx="11" cy="11" r="2.0" fill="rgba(216,169,87,.85)" />
                </svg>
                <span />
              </div>

              <p className="closing-line">You make this moment complete.</p>
              <p className="closing-date">15 · January · 2027</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer wedding-footer">
        <p className="ft-credit">
          Crafted with love for Ijaz Ahamed &amp; Kathija Zulaikha&apos;s Wedding
        </p>
        <p className="ft-developed">
          &copy; DEVELOPED BY{" "}
          <a href="https://packcetra.com/" target="_blank" rel="noreferrer">
            PACKCETRA
          </a>
        </p>
        <p className="ft-promo">Love this invitation? We&apos;d be delighted to craft yours.</p>
        <a
          className="ft-whatsapp"
          href="https://wa.me/917305323544?text=Hello%20Packcetra%2C%20I%20loved%20this%20wedding%20invitation%20and%20would%20like%20to%20know%20more."
          target="_blank"
          rel="noreferrer"
          aria-label="Chat with Packcetra on WhatsApp at +91 73053 23544"
        >
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M20.1 11.7a8.1 8.1 0 0 1-12 7.1L3 20l1.3-4.9a8.1 8.1 0 1 1 15.8-3.4Z"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinejoin="round"
            />
            <path
              d="M8.2 7.9c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4 0 .5l-.5.7c-.2.2-.2.4 0 .6.4.7 1 1.3 1.7 1.7.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.6-.1l1.6.8c.2.1.3.3.3.5 0 .4-.2 1.1-.6 1.4-.5.5-1.2.7-2 .5-1-.2-2.2-.8-3.4-1.9-1-.9-1.8-2.1-2-3.1-.2-.9.1-1.6.6-2.1Z"
              fill="currentColor"
            />
          </svg>
          <span>CHAT ON WHATSAPP &middot; +91 73053 23544</span>
        </a>
      </footer>

      <nav className="floating-menu" id="floatingMenu" aria-label="Navigation">
        {/* Circular Pichwai menu panel */}
        <div className="menu-panel" id="menuPanel" role="dialog" aria-label="Site navigation">
          <div className="menu-bg-circle">
            <img
              className="menu-bg-img"
              src="/assets/shared/Menu_background.webp"
              alt=""
              aria-hidden="true"
              draggable={false}
            />
          </div>
          <div className="menu-nav-header" aria-hidden="true">
            Navigation
          </div>
          <div className="menu-lotus-top" aria-hidden="true">
            <svg viewBox="0 0 32 16" fill="none" xmlns="http://www.w3.org/2000/svg" width="28">
              <ellipse cx="16" cy="14" rx="6" ry="5" fill="#d8a957" opacity=".7" />
              <ellipse cx="8" cy="12" rx="5" ry="4" fill="#d8a957" opacity=".5" />
              <ellipse cx="24" cy="12" rx="5" ry="4" fill="#d8a957" opacity=".5" />
            </svg>
          </div>
          {/* <nav className="menu-links" aria-label="Page sections">
            <a className="menu-link" href="#" id="menuHome">
              Home
            </a>
            <div className="menu-divider" aria-hidden="true" />
            <a className="menu-link" href="#invite">
              Invite
            </a>
            <div className="menu-divider" aria-hidden="true" />
            <a className="menu-link" href="#events">
              Events
            </a>
            <div className="menu-divider" aria-hidden="true" />
            <a className="menu-link" href="#couple">
              Meet the Couple
            </a>
            <div className="menu-divider" aria-hidden="true" />
            <a className="menu-link" href="#gallery">
              Gallery
            </a>
            <div className="menu-divider" aria-hidden="true" />
            <a className="menu-link" href="#things">
              Things to Know
            </a>
            <div className="menu-divider" aria-hidden="true" />
            <a className="menu-link" href="#rsvp">
              RSVP
            </a>
          </nav> */}
        </div>

        {/* Music toggle button (above compass) */}
        <button
          className="music-toggle"
          id="musicToggle"
          type="button"
          aria-label="Play music"
          aria-pressed="false"
        >
          <img
            className="music-icon-img"
            src="/assets/shared/music_icon.webp"
            alt=""
            aria-hidden="true"
            draggable={false}
          />
        </button>

        {/* Compass toggle button */}
        <button
          className="menu-toggle"
          id="menuToggle"
          type="button"
          aria-label="Open navigation"
          aria-expanded="false"
        >
          <img
            className="compass-img"
            src="/assets/shared/compass.webp"
            alt="Navigation compass"
            draggable={false}
          />
        </button>
      </nav>

      {/* Background music — starts on rope pull */}
      <audio id="bgMusic" src="/assets/song/Template_09.mp3" loop preload="none" />

      <InvitationClientHooks />
      <Script src="/script.js" strategy="afterInteractive" />
    </>
  );
}