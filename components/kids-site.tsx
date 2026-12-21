"use client"

import { useCallback, useEffect, useState } from "react"
import {
  Baby,
  Ban,
  Calendar,
  CalendarCheck,
  CheckCircle2,
  Globe,
  Heart,
  Info,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Users,
  type LucideIcon,
} from "lucide-react"
import { useSiteMode } from "@/components/site-mode"

const STUDIO_MAPS_URL = "https://maps.app.goo.gl/bnawkqrGpbJAu78Y8"
const STUDIO_EMAIL = "ginkgoyogaberlin@gmail.com"
const LITTLE_HUMANS_WHATSAPP_URL =
  "https://wa.me/4915129693732?text=Hi%2C%20I%27d%20like%20to%20reserve%20a%20place%20for%20Little%20Humans%20Yoga!"

/** Poster palette — cream, mint, peach, magenta, deep green, lavender */
const KIDS = {
  cream: "#FBF7F0",
  mint: "#B8D9C8",
  mintSoft: "#C9E4D6",
  mintLight: "#E1EFE3",
  peach: "#F3C9A8",
  peachLight: "#FBEBDD",
  peachDeep: "#E8A878",
  magenta: "#C23A6B",
  pinkNote: "#E8A0B8",
  leaf: "#2F5D4A",
  teal: "#214F52",
  terracotta: "#8E4A36",
  lavender: "#C7BCE4",
  yellow: "#E8D48A",
  orange: "#E9A06A",
  orangeSoft: "#F6D4B0",
}

export type KidsOffering = "little-humans" | "little-humans-yoga" | "kids-yoga"

function readOfferingFromHash(): KidsOffering {
  if (typeof window === "undefined") return "little-humans"
  const hash = window.location.hash.replace("#", "")
  if (hash === "kids-yoga") return "kids-yoga"
  if (hash === "little-humans-yoga") return "little-humans-yoga"
  return "little-humans"
}

function writeOfferingHash(offering: KidsOffering) {
  const url = new URL(window.location.href)
  url.hash = offering
  window.history.replaceState({}, "", url.toString())
}

function MusicNotes() {
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.12] sm:opacity-[0.14]"
      viewBox="0 0 900 1100"
      aria-hidden
    >
      <g fill={KIDS.pinkNote}>
        <path
          className="kids-note kids-note-1"
          d="M160 200c0-10 8-22 22-22h16v200c-14 22-40 34-58 22s-20-40-6-56 36-18 48-8V200zm22 210c-18 0-32 14-32 32s14 32 32 32 32-14 32-32-14-32-32-32z"
        />
        <path
          className="kids-note kids-note-2"
          d="M700 140c0-8 6-18 18-18h14v170c-12 18-36 28-52 18s-16-34-4-46 28-14 40-6V140zm14 176c-14 0-26 12-26 26s12 26 26 26 26-12 26-26-12-26-26-26z"
        />
        <path
          className="kids-note kids-note-3"
          d="M120 720c10-48 56-78 100-62l14 4v140c-14 16-40 22-56 10s-16-34-2-46 32-14 46-4V680c-26-6-50 12-56 40z"
        />
        <path
          className="kids-note kids-note-4"
          d="M760 620c0-8 6-16 16-16h12v130c-10 14-28 22-42 14s-14-28-4-38 24-14 34-6V620zm12 138c-12 0-22 10-22 22s10 22 22 22 22-10 22-22-10-22-22-22z"
        />
      </g>
    </svg>
  )
}

function SparkLeaves() {
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.18]"
      viewBox="0 0 900 1100"
      aria-hidden
    >
      <g fill={KIDS.leaf}>
        <ellipse className="kids-blob" cx="120" cy="180" rx="48" ry="22" transform="rotate(-28 120 180)" />
        <ellipse className="kids-blob-slow" cx="780" cy="220" rx="56" ry="24" transform="rotate(22 780 220)" />
        <ellipse className="kids-blob" cx="820" cy="720" rx="42" ry="18" transform="rotate(-18 820 720)" />
      </g>
      <g stroke={KIDS.yellow} strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.85">
        <path className="kids-note kids-note-1" d="M200 120 l8-18 M208 112 l18 4 M208 112 l14-12" />
        <path className="kids-note kids-note-2" d="M700 90 l6-14 M706 84 l14 3 M706 84 l11-10" />
        <path className="kids-note kids-note-3" d="M160 640 l7-16 M167 632 l15 4 M167 632 l12-11" />
      </g>
    </svg>
  )
}

function LotusBackdrop() {
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.22]"
      viewBox="0 0 900 1100"
      aria-hidden
    >
      <g
        fill="none"
        stroke={KIDS.lavender}
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path
          className="kids-blob-slow"
          d="M450 250 C505 330 515 445 450 560 C385 445 395 330 450 250 Z"
        />
        <path
          className="kids-blob"
          d="M450 560 C340 490 280 390 295 315 C375 340 425 430 450 560 Z"
        />
        <path
          className="kids-blob"
          d="M450 560 C560 490 620 390 605 315 C525 340 475 430 450 560 Z"
        />
        <path
          className="kids-blob-slow"
          d="M450 560 C310 560 205 510 165 445 C255 430 355 475 450 560 Z"
        />
        <path
          className="kids-blob-slow"
          d="M450 560 C590 560 695 510 735 445 C645 430 545 475 450 560 Z"
        />
        <path
          className="kids-blob"
          d="M450 560 C335 615 245 620 190 590 C260 545 350 540 450 560 Z"
        />
        <path
          className="kids-blob"
          d="M450 560 C565 615 655 620 710 590 C640 545 550 540 450 560 Z"
        />
      </g>
    </svg>
  )
}

type KidsSiteProps = {
  t: (key: string) => string
}

export function KidsSite({ t }: KidsSiteProps) {
  const [offering, setOffering] = useState<KidsOffering>(readOfferingFromHash)

  const switchOffering = useCallback((next: KidsOffering) => {
    setOffering(next)
    writeOfferingHash(next)
  }, [])

  useEffect(() => {
    const onHash = () => {
      const next = readOfferingFromHash()
      setOffering(next)
    }
    window.addEventListener("hashchange", onHash)
    return () => window.removeEventListener("hashchange", onHash)
  }, [])

  const isSinging = offering === "little-humans"
  const isLittleHumansYoga = offering === "little-humans-yoga"
  const isKidsYoga = offering === "kids-yoga"

  const accent = isKidsYoga
    ? KIDS.leaf
    : isLittleHumansYoga
      ? KIDS.teal
      : KIDS.magenta

  const mailSubject = isKidsYoga
    ? t("kidsYogaMailSubject")
    : isLittleHumansYoga
      ? t("kidsLittleHumansYogaMailSubject")
      : "Little Humans Singing"

  const indicatorClass = isKidsYoga
    ? "is-yoga"
    : isLittleHumansYoga
      ? "is-humans-yoga"
      : "is-humans"

  return (
    <div
      className="kids-site min-h-screen overflow-x-hidden"
      style={{ background: KIDS.cream, color: KIDS.leaf }}
    >
      <section
        id={offering}
        className="relative overflow-hidden pt-24 pb-12 sm:pt-28 sm:pb-16"
      >
        <div
          className="absolute inset-0 transition-colors duration-500"
          style={{
            background: isKidsYoga
              ? `
                radial-gradient(ellipse 70% 50% at 82% 6%, ${KIDS.yellow}77 0%, transparent 55%),
                radial-gradient(ellipse 55% 40% at 8% 75%, ${KIDS.orangeSoft}88 0%, transparent 52%),
                ${KIDS.cream}
              `
              : isLittleHumansYoga
                ? `
                  radial-gradient(ellipse 68% 48% at 78% 10%, ${KIDS.peach}66 0%, transparent 55%),
                  radial-gradient(ellipse 58% 44% at 15% 74%, ${KIDS.lavender}55 0%, transparent 54%),
                  ${KIDS.cream}
                `
                : `
                  radial-gradient(ellipse 70% 50% at 80% 8%, ${KIDS.yellow}66 0%, transparent 55%),
                  radial-gradient(ellipse 60% 45% at 10% 70%, ${KIDS.mint}55 0%, transparent 50%),
                  ${KIDS.cream}
                `,
          }}
        />
        {isKidsYoga ? (
          <SparkLeaves />
        ) : isLittleHumansYoga ? (
          <LotusBackdrop />
        ) : (
          <MusicNotes />
        )}

        <div className="relative z-10 w-full max-w-lg mx-auto px-4 sm:px-6 flex flex-col items-center text-center gap-4 sm:gap-5">
          <div className="flex flex-col items-center gap-2 sm:gap-2.5 pt-2 sm:pt-4">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden shadow-md border border-[#E8A0B8]/70">
              <img
                src="/images/ginkgo-kids-logo.png"
                alt="Ginkgo Kids Logo"
                className="w-full h-full object-cover"
              />
            </div>
            <h1
              className="kids-fade-up text-4xl leading-[1.1] sm:text-5xl md:text-6xl font-light tracking-tight"
              style={{ color: accent }}
            >
              {t("kidsHeroTitle")}
            </h1>
            <p
              className="kids-fade-up kids-delay-1 text-base sm:text-xl font-light leading-snug px-1"
              style={{ color: KIDS.leaf }}
            >
              {t("kidsHeroTagline")}
            </p>
            <p
              className="kids-fade-up kids-delay-2 text-sm sm:text-base font-light max-w-md px-1"
              style={{ color: accent }}
            >
              {t("kidsHeroSub")}
            </p>
          </div>

          <div
            className="kids-offering-tabs kids-fade-up kids-delay-3"
            role="tablist"
            aria-label={t("kidsTabAria")}
          >
            <div
              className={`kids-offering-tab-indicator ${indicatorClass}`}
              aria-hidden
            />
            <button
              type="button"
              role="tab"
              id="tab-little-humans"
              aria-selected={isSinging}
              aria-controls="panel-little-humans"
              onClick={() => switchOffering("little-humans")}
              className={`kids-offering-tab ${isSinging ? "is-active is-humans" : ""}`}
            >
              <span className="kids-offering-tab-title">
                {t("kidsTabLittleHumans")}
              </span>
              <span className="kids-offering-tab-meta">
                <span className="kids-offering-tab-dot is-humans" aria-hidden />
                <span className="kids-offering-tab-age">
                  {t("kidsTabLittleHumansAge")}
                </span>
              </span>
            </button>
            <button
              type="button"
              role="tab"
              id="tab-little-humans-yoga"
              aria-selected={isLittleHumansYoga}
              aria-controls="panel-little-humans-yoga"
              onClick={() => switchOffering("little-humans-yoga")}
              className={`kids-offering-tab ${isLittleHumansYoga ? "is-active is-humans-yoga" : ""}`}
            >
              <span className="kids-offering-tab-title">
                {t("kidsTabLittleHumansYoga")}
              </span>
              <span className="kids-offering-tab-meta">
                <span className="kids-offering-tab-dot is-humans-yoga" aria-hidden />
                <span className="kids-offering-tab-age">
                  {t("kidsTabLittleHumansYogaAge")}
                </span>
              </span>
            </button>
            <button
              type="button"
              role="tab"
              id="tab-kids-yoga"
              aria-selected={isKidsYoga}
              aria-controls="panel-kids-yoga"
              onClick={() => switchOffering("kids-yoga")}
              className={`kids-offering-tab ${isKidsYoga ? "is-active is-yoga" : ""}`}
            >
              <span className="kids-offering-tab-title">
                {t("kidsTabKidsYoga")}
              </span>
              <span className="kids-offering-tab-meta">
                <span className="kids-offering-tab-dot is-yoga" aria-hidden />
                <span className="kids-offering-tab-age">
                  {t("kidsTabKidsYogaAge")}
                </span>
              </span>
            </button>
          </div>

          <div key={offering} className="w-full kids-offering-panel">
            {isKidsYoga ? (
              <KidsYogaPanel t={t} />
            ) : isLittleHumansYoga ? (
              <LittleHumansYogaPanel t={t} />
            ) : (
              <LittleHumansPanel t={t} />
            )}
          </div>

          <StrollerNotice t={t} />

          <a
            href={STUDIO_MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center gap-3 rounded-[2rem] px-5 sm:px-6 py-3.5 text-left transition-opacity hover:opacity-85 border"
            style={{
              background: "rgba(255, 255, 255, 0.65)",
              borderColor: "rgba(47, 93, 74, 0.12)",
            }}
          >
            <MapPin className="w-5 h-5 flex-shrink-0" style={{ color: "#E24B4B" }} />
            <div className="font-medium text-sm sm:text-[0.95rem] leading-snug min-w-0" style={{ color: KIDS.leaf }}>
              <div className="font-semibold">{t("kidsAddressStudio")}</div>
              <div className="break-words opacity-90">{t("kidsAddressLine")}</div>
            </div>
          </a>

          <div className="w-full flex flex-col gap-2.5">
            {isLittleHumansYoga && (
              <a
                href={LITTLE_HUMANS_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 rounded-full px-5 py-3.5 text-sm font-semibold transition-transform hover:scale-[1.01] text-center"
                style={{
                  background: KIDS.mint,
                  color: KIDS.teal,
                }}
              >
                <MessageCircle className="w-4 h-4 flex-shrink-0" />
                {t("kidsLittleHumansYogaWhatsApp")}
              </a>
            )}
            <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <a
                href={`mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent(mailSubject)}`}
                className="w-full flex items-center justify-center gap-2 rounded-full px-5 py-3.5 text-sm font-medium transition-transform hover:scale-[1.01] text-center"
                style={{
                  background: isKidsYoga
                    ? KIDS.orangeSoft
                    : isLittleHumansYoga
                      ? KIDS.peachLight
                      : KIDS.mint,
                  color: isLittleHumansYoga ? KIDS.teal : KIDS.leaf,
                }}
              >
                <Mail className="w-4 h-4 flex-shrink-0" />
                <span>{t("kidsContactWrite")}</span>
              </a>
              <a
                href={isKidsYoga ? "tel:+4915773625280" : "tel:+4915129693732"}
                className="w-full flex flex-col items-center justify-center gap-0.5 rounded-full px-5 py-3 text-sm font-medium transition-transform hover:scale-[1.01] text-center"
                style={{
                  background: isKidsYoga
                    ? `${KIDS.yellow}99`
                    : isLittleHumansYoga
                      ? KIDS.mintLight
                      : KIDS.mintSoft,
                  color: isLittleHumansYoga ? KIDS.teal : KIDS.leaf,
                }}
              >
                <span className="inline-flex items-center gap-2">
                  <Phone className="w-4 h-4 flex-shrink-0" />
                  <span>{t("kidsContactCall")}</span>
                </span>
                <span className="text-xs sm:text-sm tabular-nums tracking-wide opacity-90">
                  {isKidsYoga ? t("kidsYogaContactPhone") : t("kidsContactPhone")}
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="pt-2 pb-8 sm:pb-10 text-center px-5" style={{ background: KIDS.cream }}>
        <div className="flex flex-col items-center gap-2">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-full overflow-hidden border border-[#E8A0B8]/70 shadow-sm">
              <img
                src="/images/ginkgo-kids-logo.png"
                alt=""
                className="w-full h-full object-cover"
              />
            </div>
            <span className="text-base sm:text-lg font-light tracking-wide" style={{ color: accent }}>
              {t("kidsHeroTitle")}
            </span>
          </div>
          <p className="text-xs font-light" style={{ color: KIDS.leaf, opacity: 0.65 }}>
            {t("kidsFooterNote")}
          </p>
        </div>
      </footer>
    </div>
  )
}

type OfferingDetailItem = {
  icon: LucideIcon
  text: string
  strong?: boolean
}

function OfferingScheduleCard({
  when,
  time,
  whenColor,
  textColor,
  background,
  dividerColor,
  details,
}: {
  when: string
  time: string
  whenColor: string
  textColor: string
  background: string
  dividerColor: string
  details: readonly OfferingDetailItem[]
}) {
  return (
    <div
      className="w-full rounded-[2rem] sm:rounded-[2.25rem] px-6 sm:px-8 py-5 sm:py-6 text-center"
      style={{ background }}
    >
      <p
        className="text-sm sm:text-base font-bold tracking-wider uppercase mb-0.5"
        style={{ color: whenColor }}
      >
        {when}
      </p>
      <p
        className="text-2xl sm:text-4xl font-semibold tabular-nums tracking-tight"
        style={{ color: textColor }}
      >
        {time}
      </p>

      <div
        className="my-4 border-t"
        style={{ borderColor: dividerColor }}
      />

      <ul
        className="space-y-2.5 sm:space-y-3 text-left text-sm sm:text-[0.98rem] font-medium"
        style={{ color: textColor }}
      >
        {details.map(({ icon: Icon, text, strong }) => (
          <li key={text} className="flex items-start gap-3">
            <Icon
              className="w-[1.1rem] h-[1.1rem] mt-0.5 flex-shrink-0"
              style={{ color: strong ? whenColor : textColor }}
              strokeWidth={1.85}
            />
            <span className={`leading-snug ${strong ? "font-semibold" : ""}`}>
              {text}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function LittleHumansPanel({ t }: { t: (key: string) => string }) {
  const details: readonly OfferingDetailItem[] = [
    { icon: Baby, text: t("kidsEventAge") },
    { icon: Globe, text: t("kidsEventLang") },
    { icon: Heart, text: t("kidsEventCarrier") },
    { icon: CheckCircle2, text: t("kidsEventDropIn"), strong: true },
  ]

  return (
    <div
      id="panel-little-humans"
      role="tabpanel"
      aria-labelledby="tab-little-humans"
      className="w-full flex flex-col items-center gap-3.5 sm:gap-4 kids-fade-up"
    >
      <h2 className="sr-only">{t("kidsEventTitle")}</h2>
      <img
        src="/images/little-humans-title.png?v=2"
        alt=""
        className="w-full max-w-[16rem] sm:max-w-[20rem] select-none"
        draggable={false}
      />

      <p
        className="w-full text-sm sm:text-base font-medium leading-relaxed px-6 sm:px-8 py-4 sm:py-5 rounded-[2rem] sm:rounded-[2.25rem] text-center"
        style={{ background: KIDS.mintSoft, color: KIDS.magenta }}
      >
        {t("kidsEventBlurb")}
      </p>

      <OfferingScheduleCard
        when={t("kidsEventWhen")}
        time={t("kidsEventTime")}
        whenColor={KIDS.magenta}
        textColor={KIDS.leaf}
        background={`linear-gradient(160deg, ${KIDS.peach} 0%, #f5d4b8 100%)`}
        dividerColor="rgba(47, 93, 74, 0.14)"
        details={details}
      />

      <WinterNotice
        text={t("kidsEventWinter")}
        background={KIDS.peachLight}
        borderColor={KIDS.peachDeep}
        color={KIDS.magenta}
      />
    </div>
  )
}

function LittleHumansYogaPanel({ t }: { t: (key: string) => string }) {
  const details: readonly OfferingDetailItem[] = [
    { icon: Globe, text: t("kidsLittleHumansYogaLang") },
    { icon: Heart, text: t("kidsLittleHumansYogaDonation") },
    { icon: CalendarCheck, text: t("kidsLittleHumansYogaBooking"), strong: true },
    { icon: Info, text: t("kidsLittleHumansYogaUpdates") },
  ]

  return (
    <div
      id="panel-little-humans-yoga"
      role="tabpanel"
      aria-labelledby="tab-little-humans-yoga"
      className="w-full flex flex-col items-center gap-3.5 sm:gap-4 kids-fade-up"
    >
      <h2 className="sr-only">{t("kidsLittleHumansYogaTitle")}</h2>
      <img
        src="/images/little-humans-yoga-title.png"
        alt=""
        className="w-full max-w-[16rem] sm:max-w-[20rem] select-none"
        draggable={false}
      />

      <p
        className="w-full text-sm sm:text-base font-medium leading-relaxed px-6 sm:px-8 py-4 sm:py-5 rounded-[2rem] sm:rounded-[2.25rem] text-center"
        style={{ background: KIDS.peachLight, color: KIDS.teal }}
      >
        {t("kidsLittleHumansYogaBlurb")}
      </p>

      <OfferingScheduleCard
        when={t("kidsLittleHumansYogaWhen")}
        time={t("kidsLittleHumansYogaTime")}
        whenColor={KIDS.terracotta}
        textColor={KIDS.teal}
        background={`linear-gradient(165deg, ${KIDS.mintLight} 0%, #d5eadc 100%)`}
        dividerColor="rgba(33, 79, 82, 0.14)"
        details={details}
      />

      <WinterNotice
        text={t("kidsLittleHumansYogaWinter")}
        background={KIDS.mintLight}
        borderColor={KIDS.mint}
        color={KIDS.teal}
      />
    </div>
  )
}

function WinterNotice({
  text,
  background,
  borderColor,
  color,
}: {
  text: string
  background: string
  borderColor: string
  color: string
}) {
  return (
    <div
      className="w-full flex items-start gap-3 rounded-[1.75rem] sm:rounded-[2rem] px-5 sm:px-6 py-4 text-left border"
      style={{ background, borderColor, color }}
    >
      <Calendar className="w-5 h-5 mt-0.5 flex-shrink-0" strokeWidth={2} />
      <p className="text-sm sm:text-[0.95rem] font-semibold leading-snug">{text}</p>
    </div>
  )
}

function StrollerNotice({ t }: { t: (key: string) => string }) {
  return (
    <div
      className="w-full flex items-start gap-3 rounded-[1.75rem] sm:rounded-[2rem] px-5 sm:px-6 py-4 text-left border"
      style={{
        background: "#FDF0EA",
        borderColor: "#E8A89A",
        color: KIDS.terracotta,
      }}
    >
      <Ban
        className="w-5 h-5 mt-0.5 flex-shrink-0"
        style={{ color: "#C94A38" }}
        strokeWidth={2}
      />
      <p className="text-sm sm:text-[0.95rem] font-semibold leading-snug">
        {t("kidsLittleHumansYogaStroller")}
      </p>
    </div>
  )
}

function KidsYogaTeacherLink({ t }: { t: (key: string) => string }) {
  const { switchMode, flipping } = useSiteMode()

  const openBenjaminProfile = useCallback(() => {
    if (flipping) return
    const url = new URL(window.location.href)
    url.searchParams.delete("kids")
    url.searchParams.set("member", "benjamin")
    url.hash = "team"
    window.history.replaceState({}, "", url.toString())
    switchMode("yoga")
  }, [flipping, switchMode])

  return (
    <button
      type="button"
      onClick={openBenjaminProfile}
      disabled={flipping}
      className="w-full flex items-center gap-3.5 sm:gap-4 rounded-[2rem] sm:rounded-[2.25rem] px-4 sm:px-5 py-3.5 sm:py-4 text-left transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
      style={{
        background: `linear-gradient(135deg, ${KIDS.cream} 0%, ${KIDS.mintLight} 100%)`,
        color: KIDS.leaf,
        outlineColor: KIDS.leaf,
      }}
      aria-label={`${t("kidsYogaTeacherLabel")} — ${t("kidsYogaTeacherHint")}`}
    >
      <img
        src="/images/benjamin-kids.jpg"
        alt=""
        className="w-14 h-14 sm:w-16 sm:h-16 rounded-full object-cover flex-shrink-0 aspect-square shadow-sm"
        style={{ objectPosition: "center 20%", border: `2px solid ${KIDS.mint}` }}
      />
      <span className="min-w-0 flex flex-col gap-0.5">
        <span
          className="text-[0.7rem] sm:text-xs font-bold tracking-[0.14em] uppercase"
          style={{ color: KIDS.terracotta }}
        >
          {t("kidsYogaTeacherHint")}
        </span>
        <span className="text-base sm:text-lg font-semibold leading-snug tracking-tight">
          {t("kidsYogaTeacherLabel")}
        </span>
      </span>
    </button>
  )
}

function KidsYogaPanel({ t }: { t: (key: string) => string }) {
  const details: readonly OfferingDetailItem[] = [
    { icon: Baby, text: t("kidsYogaAgeLine") },
    { icon: Calendar, text: t("kidsYogaStart") },
    { icon: Globe, text: t("kidsYogaLang") },
    { icon: Users, text: t("kidsYogaParents") },
    { icon: Heart, text: t("kidsYogaDonation") },
  ]

  return (
    <div
      id="panel-kids-yoga"
      role="tabpanel"
      aria-labelledby="tab-kids-yoga"
      className="w-full flex flex-col items-center gap-3.5 sm:gap-4 kids-fade-up"
    >
      <div className="w-full overflow-hidden rounded-[2rem] sm:rounded-[2.25rem] shadow-md">
        <div className="relative aspect-[21/10] sm:aspect-[12/5]">
          <img
            src="/images/kids-yoga-hero.jpg"
            alt=""
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to top, rgba(47,93,74,0.65) 0%, transparent 58%)",
            }}
          />
          <h2
            className="absolute bottom-3 left-0 right-0 px-4 text-2xl sm:text-4xl font-semibold tracking-tight"
            style={{ color: KIDS.cream }}
          >
            {t("kidsYogaTitle")}
          </h2>
        </div>
      </div>

      <p
        className="w-full text-sm sm:text-base font-medium leading-relaxed px-6 sm:px-8 py-4 sm:py-5 rounded-[2rem] sm:rounded-[2.25rem] text-center"
        style={{ background: KIDS.orangeSoft, color: KIDS.leaf }}
      >
        {t("kidsYogaBlurb")}
      </p>

      <KidsYogaTeacherLink t={t} />

      <OfferingScheduleCard
        when={t("kidsYogaWhenDay")}
        time={t("kidsYogaTime")}
        whenColor={KIDS.terracotta}
        textColor={KIDS.leaf}
        background={`linear-gradient(165deg, ${KIDS.mintSoft} 0%, #d8ebe0 100%)`}
        dividerColor="rgba(47, 93, 74, 0.14)"
        details={details}
      />
    </div>
  )
}
