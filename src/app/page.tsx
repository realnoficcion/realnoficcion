"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale } from "@/components/locale-provider";
import { WordMosaicHero } from "@/components/word-mosaic-hero";
import { CrosshairCursor } from "@/components/crosshair-cursor";
import { DraggableWindow } from "@/components/draggable-window";

/* ---------- file icons ---------- */

function CdIcon({ label, onClick, active }: { label: string; onClick?: () => void; active?: boolean }) {
  return (
    <button type="button" className={`file ${active ? "is-active" : ""}`} onClick={onClick}>
      <svg
        className="file-svg"
        width="96"
        height="80"
        viewBox="0 0 96 80"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <ellipse cx="48" cy="74" rx="22" ry="2" fill="none" stroke="#0a0a0a" strokeWidth="0.6" opacity="0.4" />
        <g transform="translate(48 38)">
          <circle r="30" fill="#fff" stroke="#0a0a0a" strokeWidth="1" />
          <circle r="22" fill="none" stroke="#0a0a0a" strokeWidth="0.5" opacity="0.4" />
          <circle r="12" fill="none" stroke="#0a0a0a" strokeWidth="1" />
          <circle r="4.5" fill="#fff" stroke="#0a0a0a" strokeWidth="1" />
          <circle r="1" fill="#0a0a0a" />
          <path d="M -18 -22 A 30 30 0 0 1 22 -18" fill="none" stroke="#0a0a0a" strokeWidth="0.8" opacity="0.6" strokeLinecap="round" />
        </g>
      </svg>
      <span className="file-label">{label}</span>
    </button>
  );
}

function FolderIcon({ label, onClick, active }: { label: string; onClick?: () => void; active?: boolean }) {
  return (
    <button type="button" className={`file ${active ? "is-active" : ""}`} onClick={onClick}>
      <svg
        className="file-svg"
        width="96"
        height="80"
        viewBox="0 0 96 80"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <line x1="10" y1="76" x2="86" y2="76" stroke="#0a0a0a" strokeWidth="0.6" opacity="0.35" />
        <path
          d="M 6 20 L 6 18 Q 6 14 10 14 L 32 14 Q 34 14 35.5 15.5 L 40 20 L 86 20 Q 90 20 90 24 L 90 68 Q 90 72 86 72 L 10 72 Q 6 72 6 68 Z"
          fill="none"
          stroke="#0a0a0a"
          strokeWidth="1"
          strokeLinejoin="round"
        />
        <path
          d="M 16 28 L 16 22 L 80 22 L 80 28"
          fill="none"
          stroke="#0a0a0a"
          strokeWidth="0.8"
          opacity="0.6"
        />
        <path
          d="M 6 30 L 6 28 Q 6 26 8 26 L 88 26 Q 90 26 90 28 L 90 68 Q 90 72 86 72 L 10 72 Q 6 72 6 68 Z"
          fill="#fff"
          stroke="#0a0a0a"
          strokeWidth="1"
          strokeLinejoin="round"
        />
        <line x1="14" y1="38" x2="40" y2="38" stroke="#0a0a0a" strokeWidth="0.8" />
      </svg>
      <span className="file-label">{label}</span>
    </button>
  );
}

function AlbumIcon({ label, cover, onClick, active }: { label: string; cover: string; onClick: () => void; active?: boolean }) {
  return (
    <button type="button" className={`file album-file ${active ? "is-active" : ""}`} onClick={onClick}>
      <img src={cover} alt={label} className="album-cover" />
      <span className="file-label">{label}</span>
    </button>
  );
}

function MailIcon({ label, href }: { label: string; href: string }) {
  return (
    <a className="file" href={href}>
      <svg
        className="file-svg"
        width="96"
        height="80"
        viewBox="0 0 96 80"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <line x1="10" y1="76" x2="86" y2="76" stroke="#0a0a0a" strokeWidth="0.6" opacity="0.35" />
        <rect x="8" y="20" width="80" height="48" rx="1" ry="1" fill="#fff" stroke="#0a0a0a" strokeWidth="1" />
        <path d="M 8 20 L 48 50 L 88 20" fill="none" stroke="#0a0a0a" strokeWidth="1" />
        <line x1="8" y1="68" x2="38" y2="44" stroke="#0a0a0a" strokeWidth="0.8" opacity="0.5" />
        <line x1="88" y1="68" x2="58" y2="44" stroke="#0a0a0a" strokeWidth="0.8" opacity="0.5" />
      </svg>
      <span className="file-label">{label}</span>
    </a>
  );
}

function WavIcon({ label, onClick, active }: { label: string; onClick?: () => void; active?: boolean }) {
  return (
    <button type="button" className={`file ${active ? "is-active" : ""}`} onClick={onClick}>
      <svg
        className="file-svg"
        width="96"
        height="80"
        viewBox="0 0 96 80"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <line x1="18" y1="76" x2="78" y2="76" stroke="#0a0a0a" strokeWidth="0.6" opacity="0.35" />
        <path
          d="M 20 8 L 62 8 L 76 22 L 76 72 L 20 72 Z"
          fill="#fff"
          stroke="#0a0a0a"
          strokeWidth="1"
          strokeLinejoin="round"
        />
        <path d="M 62 8 L 62 22 L 76 22" fill="none" stroke="#0a0a0a" strokeWidth="1" />
        <g stroke="#0a0a0a" strokeWidth="1" strokeLinecap="round">
          <line x1="28" y1="48" x2="28" y2="56" />
          <line x1="32" y1="42" x2="32" y2="62" />
          <line x1="36" y1="46" x2="36" y2="58" />
          <line x1="40" y1="38" x2="40" y2="66" />
          <line x1="44" y1="44" x2="44" y2="60" />
          <line x1="48" y1="40" x2="48" y2="64" />
          <line x1="52" y1="46" x2="52" y2="58" />
          <line x1="56" y1="42" x2="56" y2="62" />
          <line x1="60" y1="48" x2="60" y2="56" />
          <line x1="64" y1="44" x2="64" y2="60" />
          <line x1="68" y1="48" x2="68" y2="56" />
        </g>
      </svg>
      <span className="file-label">{label}</span>
    </button>
  );
}

function PhotoIcon({ label, onClick, active }: { label: string; onClick?: () => void; active?: boolean }) {
  return (
    <button type="button" className={`file ${active ? "is-active" : ""}`} onClick={onClick}>
      <svg
        className="file-svg"
        width="96"
        height="80"
        viewBox="0 0 96 80"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <line x1="12" y1="76" x2="84" y2="76" stroke="#0a0a0a" strokeWidth="0.6" opacity="0.35" />
        <rect x="10" y="12" width="76" height="56" fill="#fff" stroke="#0a0a0a" strokeWidth="1" />
        <circle cx="30" cy="30" r="4" fill="none" stroke="#0a0a0a" strokeWidth="1" />
        <path d="M 14 60 L 36 42 L 54 56 L 68 46 L 82 58 L 82 64 L 14 64 Z" fill="#fff" stroke="#0a0a0a" strokeWidth="1" strokeLinejoin="round" />
      </svg>
      <span className="file-label">{label}</span>
    </button>
  );
}

function VideoIcon({ label, onClick, active }: { label: string; onClick?: () => void; active?: boolean }) {
  return (
    <button type="button" className={`file ${active ? "is-active" : ""}`} onClick={onClick}>
      <svg
        className="file-svg"
        width="96"
        height="80"
        viewBox="0 0 96 80"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <line x1="12" y1="76" x2="84" y2="76" stroke="#0a0a0a" strokeWidth="0.6" opacity="0.35" />
        <rect x="8" y="16" width="72" height="48" fill="#fff" stroke="#0a0a0a" strokeWidth="1" />
        <g fill="none" stroke="#0a0a0a" strokeWidth="0.8">
          <rect x="12" y="20" width="4" height="4" />
          <rect x="12" y="30" width="4" height="4" />
          <rect x="12" y="40" width="4" height="4" />
          <rect x="12" y="50" width="4" height="4" />
          <rect x="72" y="20" width="4" height="4" />
          <rect x="72" y="30" width="4" height="4" />
          <rect x="72" y="40" width="4" height="4" />
          <rect x="72" y="50" width="4" height="4" />
        </g>
        <path d="M 36 28 L 56 40 L 36 52 Z" fill="#0a0a0a" />
        <path d="M 80 28 L 90 22 L 90 58 L 80 52 Z" fill="#fff" stroke="#0a0a0a" strokeWidth="1" strokeLinejoin="round" />
      </svg>
      <span className="file-label">{label}</span>
    </button>
  );
}

function TxtIcon({ label, onClick }: { label: string; onClick?: () => void }) {
  return (
    <button type="button" className="file" onClick={onClick}>
      <svg
        className="file-svg"
        width="96"
        height="80"
        viewBox="0 0 96 80"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <line x1="18" y1="76" x2="78" y2="76" stroke="#0a0a0a" strokeWidth="0.6" opacity="0.35" />
        <path
          d="M 20 8 L 62 8 L 76 22 L 76 72 L 20 72 Z"
          fill="#fff"
          stroke="#0a0a0a"
          strokeWidth="1"
          strokeLinejoin="round"
        />
        <path d="M 62 8 L 62 22 L 76 22" fill="none" stroke="#0a0a0a" strokeWidth="1" />
        <line x1="28" y1="32" x2="68" y2="32" stroke="#0a0a0a" strokeWidth="0.6" />
        <line x1="28" y1="38" x2="68" y2="38" stroke="#0a0a0a" strokeWidth="0.6" />
        <line x1="28" y1="44" x2="60" y2="44" stroke="#0a0a0a" strokeWidth="0.6" />
        <line x1="28" y1="50" x2="68" y2="50" stroke="#0a0a0a" strokeWidth="0.6" />
        <line x1="28" y1="56" x2="54" y2="56" stroke="#0a0a0a" strokeWidth="0.6" />
      </svg>
      <span className="file-label">{label}</span>
    </button>
  );
}

/* ---------- perma parallax (now with banco carro) ---------- */

function PermaSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const centerRef = useRef<HTMLDivElement | null>(null);
  const leftRef = useRef<HTMLDivElement | null>(null);
  const rightRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      const rect = section.getBoundingClientRect();
      target.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      target.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    const onLeave = () => {
      target.x = 0;
      target.y = 0;
    };

    const tick = () => {
      current.x += (target.x - current.x) * 0.08;
      current.y += (target.y - current.y) * 0.08;

      const tiltY = current.x * 18;
      const tiltX = -current.y * 12;
      const tx = current.x * 60;
      const ty = current.y * 40;

      if (centerRef.current) {
        centerRef.current.style.transform = `perspective(1000px) translate3d(${tx}px, ${ty}px, 0) rotateY(${tiltY}deg) rotateX(${tiltX}deg)`;
      }
      if (leftRef.current) {
        leftRef.current.style.transform = `translate3d(${-current.x * 30}px, ${-current.y * 20}px, 0)`;
      }
      if (rightRef.current) {
        rightRef.current.style.transform = `translate3d(${-current.x * 30}px, ${-current.y * 20}px, 0)`;
      }

      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    section.addEventListener("mousemove", onMove);
    section.addEventListener("mouseleave", onLeave);
    return () => {
      cancelAnimationFrame(rafId);
      section.removeEventListener("mousemove", onMove);
      section.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <section className="perma-section" ref={sectionRef}>
      <div className="perma-side perma-side-left" ref={leftRef}>
        <span className="perma-stamp">file · permadeath.ep</span>
        <span className="perma-serial">sha-256 · 9f3a · 48khz / 24bit · demo</span>
        <span className="perma-rule" aria-hidden="true" />
      </div>

      <div className="perma-center" ref={centerRef}>
        <span className="perma-mark tl" aria-hidden="true" />
        <span className="perma-mark tr" aria-hidden="true" />
        <span className="perma-mark bl" aria-hidden="true" />
        <span className="perma-mark br" aria-hidden="true" />
        <img src="/assets/banco.png" alt="back seat" className="perma-cover" />
      </div>

      <div className="perma-side perma-side-right" ref={rightRef}>
        <span className="perma-stamp big">rnf · 03 · 2026</span>
      </div>
    </section>
  );
}

/* ---------- data ---------- */

interface VideoItem {
  id: string;
  name: string;
  type: "clip" | "live";
  year: string;
  orientation: "portrait" | "landscape";
  /** inline video file (e.g. cloudinary mp4/mov) — used when youtubeId is absent */
  src?: string;
  /** youtube video id — when set, player uses the youtube embed instead */
  youtubeId?: string;
}

const VIDEOS: VideoItem[] = [
  { id: "crashes", name: "crashes", type: "clip", year: "2024", orientation: "landscape", youtubeId: "Up40D6tpBsE" },
  { id: "goptun",  name: "goptun",  type: "clip", year: "2025", orientation: "portrait",  src: "https://res.cloudinary.com/dafuplasf/video/upload/v1790831033/GOPTUN_web_tzdbkp.mp4" },
  { id: "pingo",   name: "pingo",   type: "clip", year: "2025", orientation: "portrait",  src: "https://res.cloudinary.com/dafuplasf/video/upload/v1790829771/Pingo_reels_d3prfe.mov" },
  { id: "liar",    name: "liar",    type: "clip", year: "2024", orientation: "landscape", src: "https://res.cloudinary.com/dafuplasf/video/upload/v1790829764/LIAR_VID_jppebq.mov" },
];

interface Show {
  date: string;
  city: string;
  venue: string;
  note?: string;
}

const UPCOMING: Show[] = [
  { date: "2027-03-21", city: "São Paulo", venue: "Autódromo de Interlagos", note: "Lollapalooza BR" },
];

const PAST: Show[] = [
  { date: "2026-09-05", city: "São Paulo", venue: "GopTun", note: "Festival Não Existe" },
  { date: "2026-09-19", city: "São Paulo", venue: "Ephigenia", note: "Indietronica" },
  { date: "2026-09-11", city: "São Paulo", venue: "Picles" },
  { date: "2026-08-26", city: "São Paulo", venue: "Mamãe bar" },
  { date: "2026-08-13", city: "São Paulo", venue: "Porta" },
];

function formatDate(iso: string): string {
  const d = new Date(iso + "T20:00:00");
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const yy = String(d.getFullYear()).slice(-2);
  return `${dd}·${mm}·${yy}`;
}

const SOUNDCLOUD_URL = "https://on.soundcloud.com/sFVF2jcvvF8yTZq9YA";
const SOUNDCLOUD_PASSWORD = "permadeath";

interface AlbumRelease {
  id: string;
  title: string;
  cover: string;
  bandcampAlbumId: string;
  bandcampUrl: string;
}

const ALBUMS: AlbumRelease[] = [
  {
    id: "crashes",
    title: "crashes",
    cover: "/assets/crashes.jpg",
    bandcampAlbumId: "1784948708",
    bandcampUrl: "https://realnoficcion.bandcamp.com/album/crashes",
  },
  {
    id: "trauma-club",
    title: "trauma club",
    cover: "/assets/trauma-club.jpg",
    bandcampAlbumId: "2298610610",
    bandcampUrl: "https://realnoficcion.bandcamp.com/album/trauma-club",
  },
];

/* ---------- soundcloud password gate ---------- */

function SoundcloudGate() {
  const [mode, setMode] = useState<"idle" | "prompt" | "error">("idle");
  const [value, setValue] = useState("");
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (mode === "prompt" && inputRef.current) {
      inputRef.current.focus();
    }
  }, [mode]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (value.trim().toLowerCase() === SOUNDCLOUD_PASSWORD) {
      window.open(SOUNDCLOUD_URL, "_blank", "noopener,noreferrer");
      setMode("idle");
      setValue("");
    } else {
      setMode("error");
      setTimeout(() => setMode("prompt"), 700);
    }
  };

  if (mode === "idle") {
    return (
      <button
        type="button"
        className="single-listen"
        onClick={() => setMode("prompt")}
      >
        <span className="arrow">▸</span> listen on soundcloud
      </button>
    );
  }

  return (
    <form className={`single-gate ${mode === "error" ? "is-error" : ""}`} onSubmit={submit}>
      <input
        ref={inputRef}
        type="password"
        className="single-gate-input"
        placeholder={mode === "error" ? "wrong password · try again" : "enter password"}
        value={value}
        onChange={(e) => {
          setValue(e.target.value);
          if (mode === "error") setMode("prompt");
        }}
        onBlur={() => {
          if (!value) setMode("idle");
        }}
        autoComplete="off"
      />
      <button type="submit" className="single-gate-submit" aria-label="submit">
        →
      </button>
    </form>
  );
}


/* photos — polaroide 1 opens the gallery, polaroide 2 closes it */
const PHOTOS: string[] = [
  "/assets/photos/gal-pol1.jpg",
  "/assets/photos/gal-1.jpg",
  "/assets/photos/gal-2.jpg",
  "/assets/photos/gal-3.jpg",
  "/assets/photos/gal-4.jpg",
  "/assets/photos/gal-5.jpg",
  "/assets/photos/gal-6.jpg",
  "/assets/photos/gal-7.jpg",
  "/assets/photos/gal-8.jpg",
  "/assets/photos/gal-9.jpg",
  "/assets/photos/gal-10.jpg",
  "/assets/photos/gal-11.jpg",
  "/assets/photos/gal-12.jpg",
  "/assets/photos/gal-13.jpg",
  "/assets/photos/gal-14.jpg",
  "/assets/photos/gal-pol2.jpg",
];

/* words used by the word-mosaic hero — lyrics from permadeath ep */
const HERO_WORDS = [
  "preparado", "pra", "virar", "fogo",
  "arrodeado", "de", "dor",
  "quem", "e", "de", "ponta", "fuma", "logo",
  "zero", "esplendor",
  "nao", "tem", "roubo", "mais", "bonito",
  "do", "que", "corpo", "de", "bandido",
  "dando", "grau", "desimpedido",
  "no", "reflexo", "duvidoso",
  "no", "reflexo", "duvidoso",
  "um", "pingo", "de", "acido", "sobre", "meus", "olhos",
  "foi", "tudo", "que", "nao", "tive",
  "no", "lugar", "disso", "tive",
  "mel", "sobre", "meu", "rosto",
  "mas", "como", "era", "bom",
  "entupir", "o", "pulmao",
  "mas", "como", "era", "bom",
  "o", "mal", "foi", "esse",
  "preferia", "nao",
  "por", "tanto", "nao", "faca", "tipo",
  "nao", "me", "elogie", "nao",
  "nao", "tenho", "estilo",
  "rodeado", "dos", "homens", "de", "banda",
  "com", "seus", "brincos", "de", "missanga",
  "e", "gente", "que", "nao", "zanga",
  "eu", "nao", "tenho", "bens",
  "eu", "nao", "tenho", "bens",
];

/* ========================================================== */

export default function Home() {
  const { t } = useLocale();

  const [singleOpen, setSingleOpen] = useState(false);
  const [showsOpen, setShowsOpen] = useState(false);
  const [videosOpen, setVideosOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [photosOpen, setPhotosOpen] = useState(false);
  const [currentVideo, setCurrentVideo] = useState<VideoItem | null>(null);
  const [photoIdx, setPhotoIdx] = useState(0);
  const [photoAspect, setPhotoAspect] = useState<number | null>(null);
  const [showsPos, setShowsPos] = useState<{ x: number; y: number } | null>(null);
  const [videosPos, setVideosPos] = useState<{ x: number; y: number } | null>(null);
  const [currentAlbum, setCurrentAlbum] = useState<AlbumRelease | null>(null);
  const openSingle   = () => setSingleOpen(true);
  const openShows    = () => setShowsOpen(true);
  const openVideos   = () => setVideosOpen(true);
  const openAbout    = () => setAboutOpen(true);
  const openPhotos   = () => {
    setPhotoAspect(null);
    setPhotoIdx(0);
    setPhotosOpen(true);
  };
  const openVideo    = (v: VideoItem)    => setCurrentVideo(v);
  const openAlbum    = (a: AlbumRelease) => setCurrentAlbum(a);

  const closeSingle      = () => setSingleOpen(false);
  const closeShows       = () => setShowsOpen(false);
  const closeVideos      = () => setVideosOpen(false);
  const closeAbout       = () => setAboutOpen(false);
  const closePhotos      = () => setPhotosOpen(false);
  const closeVideoPlayer = () => setCurrentVideo(null);
  const closeAlbumPlayer = () => setCurrentAlbum(null);

  useEffect(() => {
    const t = window.setTimeout(() => setSingleOpen(true), 1200);

    const isDesktop = window.innerWidth > 760;
    if (isDesktop) {
      /* fixed composition: shows → top-left, videos → bottom-right.
         values are offsets from the viewport edges, not from the center. */
      const vw = window.innerWidth;
      const vh = window.innerHeight;

      const SHOWS_W = 480;
      const SHOWS_H = 360;
      const VIDEOS_W = 560;
      const VIDEOS_H = 300;

      /* keep both windows inside the first viewport so the browser doesn't
         auto-scroll past the hero when they appear */
      const safeBottom = Math.max(240, vh - VIDEOS_H - 80);
      /* shows sits at top-left but around the middle height of the ep window,
         with a small jitter so it doesn't look pixel-perfect */
      const jitter = (range: number) => Math.round((Math.random() - 0.5) * range);
      setShowsPos({
        x: 40 + jitter(30),
        y: 290 + jitter(50),
      });
      setVideosPos({
        x: Math.max(40, vw - VIDEOS_W - 40),
        y: safeBottom,
      });

      const t2 = window.setTimeout(() => {
        setShowsOpen(true);
        setVideosOpen(true);
        requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: "auto" }));
      }, 1800);
      return () => {
        window.clearTimeout(t);
        window.clearTimeout(t2);
      };
    }

    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!photosOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        setPhotoAspect(null);
        setPhotoIdx((i) => (i - 1 + PHOTOS.length) % PHOTOS.length);
      } else if (e.key === "ArrowRight") {
        setPhotoAspect(null);
        setPhotoIdx((i) => (i + 1) % PHOTOS.length);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [photosOpen]);

  const nextPhoto = () => {
    setPhotoAspect(null);
    setPhotoIdx((i) => (i + 1) % PHOTOS.length);
  };
  const prevPhoto = () => {
    setPhotoAspect(null);
    setPhotoIdx((i) => (i - 1 + PHOTOS.length) % PHOTOS.length);
  };

  /* pick window width based on aspect: portrait → 360, square → 460, landscape → 620 */
  const photoWinWidth =
    photoAspect === null
      ? 460
      : photoAspect > 1.15
      ? 620
      : photoAspect < 0.85
      ? 360
      : 460;

  const centerX = typeof window !== "undefined" ? window.innerWidth / 2 : 400;
  const centerY = typeof window !== "undefined" ? window.innerHeight / 2 : 300;

  return (
    <main>
      <CrosshairCursor />

      <header className="chrome">
        <div className="chrome-left">
          <span className="pink">real no ficcíon</span>
        </div>
        <div className="chrome-right">
          <a href="https://www.instagram.com/_stroka" target="_blank" rel="noreferrer">instagram</a>
          <span className="sep">·</span>
          <a href="https://open.spotify.com/intl-pt/artist/3YQGp0xoC2GtuMBXEQ0OnK" target="_blank" rel="noreferrer">spotify</a>
          <span className="sep">·</span>
          <a href={SOUNDCLOUD_URL} target="_blank" rel="noreferrer">soundcloud</a>
        </div>
      </header>

      {/* ======= single — permadeath (uses perma.png cover) ======= */}
      <DraggableWindow
        title="~/rnf/eps/permadeath.ep"
        open={singleOpen}
        onClose={closeSingle}
        initialX={Math.max(40, centerX - 310)}
        initialY={120}
        width={620}
      >
        <div className="single-pop">
          <img src="/assets/perma.png" alt="permadeath cover" className="single-cover" />
          <div className="single-right">
            <div>
              <div className="single-label">// {t.single.label}</div>
              <div className="single-title">{t.single.title}</div>
              <div className="single-sub">real no ficcíon · {t.single.out}</div>
            </div>

            <div className="single-meta">
              <div className="single-row"><span className="k">{t.labels.cat}</span><span className="v">rnf — 03</span></div>
              <div className="single-row"><span className="k">{t.labels.year}</span><span className="v">2026</span></div>
              <div className="single-row"><span className="k">{t.labels.format}</span><span className="v">ep · 2 tracks · demos</span></div>
            </div>

            <div className="single-tracks">
              <div className="single-label">// tracklist</div>
              <ol className="tracks">
                <li><span className="n">01</span><span className="t">not supposed to be friends__demo</span></li>
                <li><span className="n">02</span><span className="t">permadeath__demo</span></li>
              </ol>
            </div>

            <SoundcloudGate />
            <div className="single-note">unreleased · private link · password required</div>
          </div>
        </div>
      </DraggableWindow>

      {/* ======= shows ======= */}
      <DraggableWindow
        title="~/rnf/shows/agenda.log"
        open={showsOpen}
        onClose={closeShows}
        initialX={showsPos?.x ?? 160}
        initialY={showsPos?.y ?? 120}
        width={480}
      >
        <div className="shows-pop">
          <div className="shows-block">
            <div className="single-label">// {t.shows.upcoming}</div>
            {UPCOMING.length === 0 ? (
              <div className="shows-empty">{t.shows.empty}</div>
            ) : (
              <ul className="shows-list">
                {UPCOMING.map((s) => (
                  <li key={`u-${s.date}-${s.venue}`}>
                    <span className="show-date">{formatDate(s.date)}</span>
                    <span className="show-main">
                      {s.city} <span className="show-venue">· {s.venue}</span>
                    </span>
                    {s.note && <span className="show-note">{s.note}</span>}
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div className="shows-block">
            <div className="single-label">// {t.shows.archive}</div>
            <ul className="shows-list shows-list-past">
              {PAST.map((s) => (
                <li key={`p-${s.date}-${s.venue}`}>
                  <span className="show-date">{formatDate(s.date)}</span>
                  <span className="show-main">
                    {s.city} <span className="show-venue">· {s.venue}</span>
                  </span>
                  {s.note && <span className="show-note">{s.note}</span>}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </DraggableWindow>

      {/* ======= videos ======= */}
      <DraggableWindow
        title="~/rnf/videos/"
        open={videosOpen}
        onClose={closeVideos}
        initialX={videosPos?.x ?? 200}
        initialY={videosPos?.y ?? 160}
        width={560}
      >
        <div className="videos-pop">
          <div className="single-label">// {VIDEOS.length} files</div>
          <div className="file-grid">
            {VIDEOS.map((v) => (
              <button
                type="button"
                key={v.id}
                className="file-tile"
                onClick={() => openVideo(v)}
              >
                <span className="file-tile-name">{v.name}</span>
                <span className="file-tile-meta">
                  <span>[{v.type}]</span>
                  <span>{v.year}</span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </DraggableWindow>

      {currentVideo && (() => {
        const portrait = currentVideo.orientation === "portrait";
        const winWidth = portrait ? 360 : 640;
        const wrapClass = portrait ? "video-frame-wrap portrait" : "video-frame-wrap";
        const ext = currentVideo.youtubeId ? "yt" : "mp4";
        return (
          <DraggableWindow
            title={`~/rnf/videos/${currentVideo.id}.${ext}`}
            open={true}
            onClose={closeVideoPlayer}
            initialX={Math.max(20, centerX - winWidth / 2)}
            initialY={Math.max(20, centerY - (portrait ? 320 : 210))}
            width={winWidth}
          >
            <div className="video-pop-bare">
              <div className={wrapClass}>
                {currentVideo.youtubeId ? (
                  <iframe
                    key={currentVideo.id}
                    className="video-frame"
                    src={`https://www.youtube.com/embed/${currentVideo.youtubeId}?autoplay=1&rel=0&modestbranding=1`}
                    title={currentVideo.name}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <video
                    key={currentVideo.id}
                    className="video-frame"
                    src={currentVideo.src}
                    controls
                    autoPlay
                    playsInline
                  />
                )}
              </div>
            </div>
          </DraggableWindow>
        );
      })()}

      {currentAlbum && (
        <DraggableWindow
          title={`~/rnf/albums/${currentAlbum.id}.bc`}
          open={true}
          onClose={closeAlbumPlayer}
          initialX={Math.max(20, centerX - 230)}
          initialY={Math.max(20, centerY - 260)}
          width={460}
        >
          <div className="album-pop">
            <iframe
              key={currentAlbum.id}
              className="bandcamp-frame"
              src={`https://bandcamp.com/EmbeddedPlayer/album=${currentAlbum.bandcampAlbumId}/size=large/bgcol=ffffff/linkcol=0a0a0a/artwork=small/transparent=true/`}
              title={currentAlbum.title}
              seamless
            />
            <a
              className="album-external"
              href={currentAlbum.bandcampUrl}
              target="_blank"
              rel="noreferrer"
            >
              → open in bandcamp
            </a>
          </div>
        </DraggableWindow>
      )}

      {/* ======= about ======= */}
      <DraggableWindow
        title="~/rnf/about.txt"
        open={aboutOpen}
        onClose={closeAbout}
        initialX={240}
        initialY={200}
        width={440}
      >
        <div className="about-pop">
          <div>
            <div className="single-label">// real no ficcíon</div>
            <div className="about-h pink">real no ficcíon</div>
          </div>
          <p className="about-p">{t.about.short}</p>
          <p className="about-p dim">{t.about.long}</p>
          <div className="about-links">
            <a
              className="about-link"
              href="https://www.instagram.com/_stroka"
              target="_blank"
              rel="noreferrer"
            >
              instagram
            </a>
            <a
              className="about-link"
              href="https://open.spotify.com/intl-pt/artist/3YQGp0xoC2GtuMBXEQ0OnK"
              target="_blank"
              rel="noreferrer"
            >
              spotify
            </a>
            <a
              className="about-link"
              href={SOUNDCLOUD_URL}
              target="_blank"
              rel="noreferrer"
            >
              soundcloud
            </a>
          </div>
        </div>
      </DraggableWindow>

      {/* ======= photos — one at a time, window adapts to photo aspect ======= */}
      <DraggableWindow
        title={`~/rnf/photos/${String(photoIdx + 1).padStart(2, "0")}.jpg`}
        open={photosOpen}
        onClose={closePhotos}
        initialX={Math.max(20, centerX - photoWinWidth / 2)}
        initialY={80}
        width={photoWinWidth}
      >
        <div className="photo-viewer">
          <div className="photo-wrap">
            <img
              key={PHOTOS[photoIdx]}
              src={PHOTOS[photoIdx]}
              alt=""
              className="photo-img"
              onClick={nextPhoto}
              onLoad={(e) => {
                const img = e.currentTarget;
                if (img.naturalWidth && img.naturalHeight) {
                  setPhotoAspect(img.naturalWidth / img.naturalHeight);
                }
              }}
            />
          </div>
          <div className="photo-meta">
            <button
              type="button"
              className="photo-nav-btn"
              onClick={prevPhoto}
              aria-label="previous"
            >
              ← prev
            </button>
            <span className="photo-counter">
              {String(photoIdx + 1).padStart(2, "0")} / {String(PHOTOS.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              className="photo-nav-btn"
              onClick={nextPhoto}
              aria-label="next"
            >
              next →
            </button>
          </div>
        </div>
      </DraggableWindow>

      {/* ======= hero — perma.png as source for the word mosaic ======= */}
      <section className="hero">
        <WordMosaicHero
          imageSrc="/assets/perma.png"
          words={HERO_WORDS}
          width={1500}
          rowHeight={11}
          threshold={135}
          invert={false}
        />

        <div className="hero-caption">
          <div>
            <strong>permadeath</strong> · ep · 2026
          </div>
          <div className="r">
            real no ficcíon · demos on soundcloud
          </div>
        </div>
        <div className="scroll-hint">{t.scroll}</div>
      </section>

      {/* ======= desktop with files ======= */}
      <section className="desk-section">
        <div className="files files-left">
          {ALBUMS.map((a) => (
            <AlbumIcon
              key={a.id}
              label={a.title}
              cover={a.cover}
              onClick={() => openAlbum(a)}
              active={currentAlbum?.id === a.id}
            />
          ))}
          <div className="file-spacer" aria-hidden="true" />
          <MailIcon label={t.sections.mail} href="mailto:contato@realnoficcion.com" />
        </div>

        <div className="desk-stage">
          <img src="/assets/perma.png" alt="permadeath — real no ficcíon" />
          <div className="desk-stage-caption">rnf · desktop · 2026</div>
        </div>

        <div className="files files-right">
          <WavIcon   label="permadeath.ep"       onClick={openSingle} active={singleOpen} />
          <FolderIcon label={t.sections.shows}   onClick={openShows}  active={showsOpen} />
          <VideoIcon label={t.sections.videos}   onClick={openVideos} active={videosOpen || currentVideo !== null} />
          <PhotoIcon label={t.sections.photos}   onClick={openPhotos} active={photosOpen} />
        </div>
      </section>

      {/* ======= perma parallax — banco carro ======= */}
      <PermaSection />

      <footer className="site-footer">
        <div>{t.footer}</div>
        <div>
          <a href={SOUNDCLOUD_URL} target="_blank" rel="noreferrer">
            soundcloud
          </a>
          {" · "}
          <a
            href="https://open.spotify.com/intl-pt/artist/3YQGp0xoC2GtuMBXEQ0OnK"
            target="_blank"
            rel="noreferrer"
          >
            spotify
          </a>
          {" · "}
          <a
            href="https://www.instagram.com/_stroka"
            target="_blank"
            rel="noreferrer"
          >
            instagram
          </a>
        </div>
      </footer>
    </main>
  );
}
