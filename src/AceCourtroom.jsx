import React, { useState, useEffect, useRef } from "react";
import { Howl } from "howler";

// --- AUDIO ENGINE ---
const blipSound = new Howl({
  src: ["https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3"],
  volume: 0.18,
});

const selectSound = new Howl({
  src: ["https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3"],
  volume: 0.35,
});

// --- CERTIFICATE EXHIBITS (CAROUSEL IN INSPECT MODAL) ---
const CERT_EXHIBITS = [
  {
    id: "apex",
    label: "ApexPlanet Certificate",
    exhibitTag: "OFFICE WALL EXHIBIT // ID: APSPL2526054",
    title: "ApexPlanet Software Pvt. Ltd. — Certificate",
    image: "/Evidence/apexcert.webp",
    link: "https://apexplanet.in/internship/verify/certificate/validate/APSPL2526054",
    linkLabel: "Open",
  },
  {
    id: "voc",
    label: "VaultofCodes Certificate",
    exhibitTag: "OFFICE WALL EXHIBIT // VAULTOFCODES",
    title: "VaultofCodes — Web Development Certificate",
    image: "/Evidence/voccert.webp",
    link: "https://lnkd.in/p/gk48MC-q",
    linkLabel: "Open",
  },
];

// --- WALL CERTIFICATE PLACEMENTS ---
const CERT_WALL = {
  id: "cert",
  label: "Internship Certificates",
  image: "/Evidence/cert.webp",
  style: {
    left: "81.4%",
    top: "35.5%",
    width: "5.6%",
    height: "28%",
  },
  evidence: {
    id: "cert",
    title: "Internship Certificates",
    image: "/Evidence/apexcert.webp",
    images: ["/Evidence/apexcert.webp", "/Evidence/voccert.webp"],
    fallbackIcon: "📜",
    summary:
      "Certificates of Completion for the virtual internships in Web Developer at ApexPlanet Software Pvt. Ltd. and VaultofCodes.",
    specs: "Stacks:\n • PHP • MySQL • HTML • CSS • JavaScript \n• Web Development",
    isCertModalTrigger: true,
    inspectDialogue: [
      { speaker: "Phoenix", sprite: "smiling", text: "That's the framed ApexPlanet Software certificate hanging right on the office wall." },
      { speaker: "Phoenix", sprite: "normal", text: "Covers PHP & MySQL web development from January 1 to February 14, 2026 (ID: APSPL2526054)." }
    ]
  },
  dialogue: [
    { speaker: "Phoenix", sprite: "smiling", text: "Aha—you spotted the framed ApexPlanet internship certificate on the wall!" },
    { speaker: "Phoenix", sprite: "normal", text: "I've added it to the Court Record. Click it again anytime to inspect it up close." }
  ]
};

const JAP_CERT_WALL = {
  id: "jap_cert_wall",
  label: "JLPT N5 Certificate",
  image: "/Evidence/jap_cer_wall.webp",
  style: {
    left: "32.0%",
    top: "30%",
    width: "6.4%",
    height: "18.8%",
  },
  evidence: {
    id: "jap_cert_wall",
    title: "JLPT N5 Proficiency Certificate",
    image: "/Evidence/jap_cert_front.webp",
    fallbackIcon: "🇯🇵",
    summary:
      "Framed JLPT N5 certificate mounted in the bookshelf recess beside the office plant.",
    specs: "Level: JLPT N5\nLocation: Bookshelf Alcove Wall",
    link: "https://lnkd.in/p/gH5gPVZ2",
    linkLabel: "Certificate",
    inspectDialogue: [
      { speaker: "Phoenix", sprite: "smiling", text: "That framed N5 certificate fits right into the bookshelf recess." }
    ]
  },
  dialogue: [
    { speaker: "Phoenix", sprite: "smiling", text: "You found the framed JLPT N5 certificate tucked beside the plant." },
    { speaker: "Phoenix", sprite: "normal", text: "I've logged it into the Court Record so you can revisit it anytime." }
  ]
};

// --- DESK EVIDENCE PLACEMENT ---
const ACE_PORTFOLIO_DESK = {
  id: "ace_portfolio",
  label: "Ace Courtroom Engine",
  image: "/Evidence/aceportfolio.webp",
  style: {
    left: "40.3%",
    top: "76%",
    width: "6.2%",
    height: "12.5%",
  },
  dialogue: [
    { speaker: "Phoenix", sprite: "smiling", text: "Look at that binder sitting on the desk right beside the chair and shelf." },
    { speaker: "Phoenix", sprite: "normal", text: "I've added the Ace Courtroom Engine to the Court Record with its source link." }
  ]
};

// --- DESK & ROOM PROPS (INTERACTIVE ONLY, NOT ADDED TO COURT RECORD) ---
const TYPEWRITER_OBJECT = {
  id: "typewriter",
  label: "Typewriter",
  style: {
    left: "12.8%",
    top: "65.3%",
    width: "5%",
    height: "10%",
  },
  dialogue: [
    { speaker: "Phoenix", sprite: "normal", text: "Clack-clack-clack... still jammed on the 'Q' key, just like last week." },
    { speaker: "Phoenix", sprite: "smiling", text: "Good for drafting opening statements, not worth logging as evidence." }
  ]
};

const WINDOW_OBJECTS = [
  {
    id: "window",
    label: "Office Window",
    style: {
      left: "48.5%",
      top: "29%",
      width: "26%",
      height: "37%",
    },
    dialogue: [
      { speaker: "Phoenix", sprite: "normal", text: "Bright afternoon light outside—no rain clouds rolling in for once." },
      { speaker: "Phoenix", sprite: "smiling", text: "Good view to clear my head between briefs, though it doesn't belong in the Court Record." }
    ]
  },
  {
    id: "window_left",
    label: "Office Window",
    style: {
      left: "10.6%",
      top: "29%",
      width: "5%",
      height: "37%",
    },
    dialogue: [
      { speaker: "Phoenix", sprite: "normal", text: "Bright afternoon light outside—no rain clouds rolling in for once." },
      { speaker: "Phoenix", sprite: "smiling", text: "Good view to clear my head between briefs, though it doesn't belong in the Court Record." }
    ]
  }
];

const DOOR_OBJECT = {
  id: "door",
  label: "Office Door",
  style: {
    left: "88.9%",
    top: "20%",
    width: "6%",
    height: "74%",
  },
  dialogue: [
    { speaker: "Phoenix", sprite: "normal", text: "The hallway outside is quiet—no clients waiting with urgent subpoenas right now." },
    { speaker: "Phoenix", sprite: "smiling", text: "Better stay at the desk until the next brief lands." }
  ]
};

const BOOKSHELF_OBJECTS = [
  {
    id: "bookshelf_left",
    label: "Bookshelf",
    style: { left: "42.4%", top: "34%", width: "4.3%", height: "34%" },
    dialogue: [
      { speaker: "Phoenix", sprite: "normal", text: "Case binders, statutes, and reference volumes stacked tight beside the chair." },
      { speaker: "Phoenix", sprite: "smiling", text: "At least the plant on the shelf is surviving better than my filing system." },
    ],
  },
  {
    id: "bookshelf_right",
    label: "Bookshelf",
    style: { left: "23.6%", top: "23%", width: "8.3%", height: "53%" },
    dialogue: [
      { speaker: "Phoenix", sprite: "normal", text: "Case binders, statutes, and reference volumes stacked tight beside the chair." },
      { speaker: "Phoenix", sprite: "smiling", text: "At least the plant on the shelf is surviving better than my filing system." },
    ],
  },
];

// --- PORTFOLIO DATA ---
const ACE_PORTFOLIO_EVIDENCE = {
  id: "ace_portfolio",
  title: "Ace Courtroom Engine",
  image: "/Evidence/aceportfolio.webp",
  fallbackIcon: "⚖️",
  summary:
    "Interactive courtroom visual novel portfolio built with React, Tailwind CSS, and state-driven dialogue.",
  specs: "Engine: React + TypeScript + Howler Audio\nDesign: Single-Screen Stage",
  link: "https://github.com/SKA-2007/aceportfolio",
  linkLabel: "Source",
  inspectDialogue: [
    { speaker: "Phoenix", sprite: "normal", text: "Every dialogue branch and evidence check runs on clean React state." },
    { speaker: "Phoenix", sprite: "smiling", text: "Visitors can inspect the Court Record anytime to explore my projects and skills." }
  ]
};

const BASE_EVIDENCE_ITEMS = [
  {
    id: "badge",
    title: "Programmer's Badge",
    image: "/Evidence/badge.webp",
    fallbackIcon: "🏅",
    summary: "My prized programmer's badge. It proves my credentials as a dedicated software and full-stack developer.",
    specs: "Certified: Full-Stack & Systems Development\nStack: React, Node.js, C, Python, Java",
    link: "https://github.com",
    linkLabel: "GitHub",
    inspectDialogue: [
      { speaker: "Phoenix", sprite: "smiling", text: "Take a look at this programmer's badge!" },
      { speaker: "Phoenix", sprite: "normal", text: "It proves my technical competence across full-stack web apps, low-level logic, and interactive systems." }
    ]
  }
];

const PROFILE_ITEMS = [
  {
    id: "profile_dev",
    title: "Shreesh Kirubanandhan A",
    image: "/Sprites/character.png",
    fallbackIcon: "👨‍💻",
    summary: "Junior Full-Stack Developer & Web Dev Enthusiast building modern applications with PRECISION and DEDICATION.",
    specs: "Focus: Full-Stack Web, Systems, Game Engines\nRegion: Tamil Nadu, India",
    inspectDialogue: [
      { speaker: "Phoenix", sprite: "normal", text: "That's me—always iterating on clean architecture, UI craft, and interactive mechanics." }
    ]
  },
  {
    id: "profile_frontend",
    title: "Frontend & UI Architecture",
    image: "/Evidence/map.png",
    fallbackIcon: "🎨",
    summary: "Component-driven UI, responsive layouts, keyboard navigation, and predictable client state.",
    specs: "Stack: React, Next.js, TypeScript, JavaScript\nStyling: Tailwind CSS, CSS Modules",
    inspectDialogue: [
      { speaker: "Phoenix", sprite: "smiling", text: "Clear layout hierarchy and responsive state keep interfaces smooth across screen sizes." }
    ]
  },
  {
    id: "profile_backend",
    title: "Backend & Core Systems",
    image: "/Evidence/paper.png",
    fallbackIcon: "⚙️",
    summary: "RESTful services, relational and document databases, and low-level systems fundamentals.",
    specs: "Stack: Node.js, Express, Python, C, Java\nData: SQL, SQLite, PostgreSQL, MongoDB",
    inspectDialogue: [
      { speaker: "Phoenix", sprite: "serious", text: "Solid fundamentals in C, Python, and databases keep applications dependable under load." }
    ]
  },
  {
    id: "profile_contact",
    title: "Direct Inquiry & Retainer",
    image: "/Evidence/badge.webp",
    fallbackIcon: "✉️",
    summary: "Open to software engineering internships, collaborative builds, and project inquiries.",
    specs: "Action: Open Contact Form\nChannels: GitHub, LinkedIn, Direct Brief",
    isContactTrigger: true,
    inspectDialogue: [
      { speaker: "Phoenix", sprite: "smiling", text: "Want to collaborate or discuss a role? Open the Contact modal anytime to send a message." }
    ]
  }
];

const INTRO_SCRIPT = [
  {
    speaker: "Phoenix",
    sprite: "normal",
    text: "Welcome to the office. I'm a Full-Stack Developer building modern applications with PRECISION and DEDICATION."
  },
  {
    speaker: "Phoenix",
    sprite: "smiling",
    text: "Open the COURT RECORD [Q] or click the framed certificates on the walls to inspect them!"
  }
];

const INVESTIGATION_ACTIONS = [
  { id: "examine", label: "Examine" },
  { id: "move", label: "Move" },
  { id: "talk", label: "Talk" },
  { id: "present", label: "Present" },
];

const SLOT_COUNT = 8;
const CURSOR_SIZE = 52;
const TOTAL_RECORD_CLUES = 3;

// --- THEME: fonts, dialogue height, custom scrollbar, desktop cursor, animations ---
const ACE_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Lexend:wght@400;500;700;800&family=Share+Tech+Mono&display=swap');

:root { --dlg-h: 172px; }
@media (min-width: 640px) { :root { --dlg-h: 190px; } }

@keyframes aceEvidenceSlideIn {
  0% {
    opacity: 0;
    transform: translate3d(72px, 18px, 0) scale(0.96);
  }
  100% {
    opacity: 1;
    transform: translate3d(0, 0, 0) scale(1);
  }
}

@keyframes aceCommandPopup {
  0% {
    opacity: 0;
    transform: translate3d(0, 14px, 0) scale(0.94);
  }
  70% {
    opacity: 1;
    transform: translate3d(0, -2px, 0) scale(1.015);
  }
  100% {
    opacity: 1;
    transform: translate3d(0, 0, 0) scale(1);
  }
}

@keyframes aceCommandFadeOut {
  0% {
    opacity: 1;
    transform: translate3d(0, 0, 0) scale(1);
  }
  100% {
    opacity: 0;
    transform: translate3d(0, 12px, 0) scale(0.95);
  }
}

@keyframes aceDialogueFade {
  0% {
    opacity: 0;
    transform: translate3d(0, 6px, 0);
  }
  100% {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
}

@keyframes aceDialogueFadeOut {
  0% {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
  100% {
    opacity: 0;
    transform: translate3d(0, 8px, 0);
  }
}

.ace-slide-in {
  animation: aceEvidenceSlideIn 0.36s cubic-bezier(0.16, 1, 0.3, 1) both;
}

.ace-command-popup {
  animation: aceCommandPopup 0.28s cubic-bezier(0.16, 1, 0.3, 1) both;
}

.ace-command-fade-out {
  animation: aceCommandFadeOut 0.2s ease-in both;
  pointer-events: none;
}

.ace-dialogue-fade {
  animation: aceDialogueFade 0.24s ease-out both;
}

.ace-dialogue-fade-out {
  animation: aceDialogueFadeOut 0.2s ease-in both;
  pointer-events: none;
}

@media (min-width: 1024px) and (pointer: fine) {
  .ace-custom-cursor,
  .ace-custom-cursor * {
    cursor: none !important;
  }
  .ace-native-cursor,
  .ace-native-cursor * {
    cursor: auto !important;
  }
  .ace-native-cursor a,
  .ace-native-cursor button {
    cursor: pointer !important;
  }
}

.ace-ui   { font-family: 'Lexend', 'Segoe UI', system-ui, sans-serif; }
.ace-mono { font-family: 'Share Tech Mono', ui-monospace, Menlo, Consolas, monospace; }

.ace-scroll { overflow-y: scroll; }
.ace-scroll::-webkit-scrollbar { width: 14px; }
.ace-scroll::-webkit-scrollbar-track { background: transparent; }
.ace-scroll::-webkit-scrollbar-thumb {
  background: #7b8794;
  border-radius: 999px;
  border: 4px solid transparent;
  background-clip: padding-box;
}
.ace-scroll::-webkit-scrollbar-button:single-button {
  display: block;
  height: 12px;
  background-repeat: no-repeat;
  background-position: center;
  background-size: 8px;
}
.ace-scroll::-webkit-scrollbar-button:single-button:vertical:decrement {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 8 8'%3E%3Cpath d='M4 2 7 6H1z' fill='%2364748b'/%3E%3C/svg%3E");
}
.ace-scroll::-webkit-scrollbar-button:single-button:vertical:increment {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 8 8'%3E%3Cpath d='M4 6 1 2h6z' fill='%2364748b'/%3E%3C/svg%3E");
}
@supports not selector(::-webkit-scrollbar) {
  .ace-scroll { scrollbar-width: thin; scrollbar-color: #7b8794 transparent; }
}
`;

function useExitTransition(isOpen, durationMs = 200) {
  const [shouldRender, setShouldRender] = useState(isOpen);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setShouldRender(true);
      setIsExiting(false);
      return;
    }
    if (!shouldRender) return;

    setIsExiting(true);
    const timer = setTimeout(() => {
      setIsExiting(false);
      setShouldRender(false);
    }, durationMs);

    return () => clearTimeout(timer);
  }, [isOpen, shouldRender, durationMs]);

  return { shouldRender, isExiting };
}

function DesktopCursorSprite({ hidden }) {
  const [state, setState] = useState({ x: -200, y: -200, visible: false, enabled: false });
  const lastPosRef = useRef({ x: -200, y: -200, hasMoved: false });

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px) and (pointer: fine)");
    const syncEnabled = () => setState((prev) => ({ ...prev, enabled: mq.matches }));
    syncEnabled();
    mq.addEventListener("change", syncEnabled);

    const half = CURSOR_SIZE / 2;

    const clampPos = (clientX, clientY) => {
      const maxX = Math.max(half, window.innerWidth - half);
      const maxY = Math.max(half, window.innerHeight - half);
      return {
        x: Math.max(half, Math.min(maxX, clientX)),
        y: Math.max(half, Math.min(maxY, clientY)),
      };
    };

    const onPointerMove = (e) => {
      if (!mq.matches || e.pointerType !== "mouse") return;
      const { x, y } = clampPos(e.clientX, e.clientY);
      lastPosRef.current = { x, y, hasMoved: true };
      setState({ x, y, visible: true, enabled: true });
    };

    const onPointerDown = (e) => {
      if (!mq.matches || e.pointerType !== "mouse") return;
      const { x, y } = clampPos(e.clientX, e.clientY);
      lastPosRef.current = { x, y, hasMoved: true };
      setState((prev) => ({ ...prev, x, y, enabled: true }));
    };

    const onPointerLeave = () => {
      setState((prev) => ({ ...prev, visible: false }));
    };

    const onWindowBlur = () => {
      setState((prev) => ({ ...prev, visible: false }));
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("blur", onWindowBlur);

    return () => {
      mq.removeEventListener("change", syncEnabled);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("blur", onWindowBlur);
    };
  }, []);

  useEffect(() => {
    if (!hidden && state.enabled && lastPosRef.current.hasMoved) {
      setState((prev) => ({
        ...prev,
        x: lastPosRef.current.x,
        y: lastPosRef.current.y,
        visible: true,
      }));
    }
  }, [hidden, state.enabled]);

  if (!state.enabled || hidden || !state.visible) return null;

  return (
    <img
      src="/Sprites/Search/blue.png"
      alt=""
      aria-hidden="true"
      style={{
        width: CURSOR_SIZE,
        height: CURSOR_SIZE,
        transform: `translate3d(${state.x - CURSOR_SIZE / 2}px, ${state.y - CURSOR_SIZE / 2}px, 0)`,
      }}
      className="fixed top-0 left-0 z-[130] pointer-events-none select-none object-contain drop-shadow-[0_2px_6px_rgba(0,0,0,0.65)]"
    />
  );
}

function Brackets() {
  const base = "absolute w-3 h-3 border-[#facc15] pointer-events-none";
  return (
    <>
      <span className={`${base} top-0.5 left-0.5 border-t-2 border-l-2`} />
      <span className={`${base} top-0.5 right-0.5 border-t-2 border-r-2`} />
      <span className={`${base} bottom-0.5 left-0.5 border-b-2 border-l-2`} />
      <span className={`${base} bottom-0.5 right-0.5 border-b-2 border-r-2`} />
    </>
  );
}

function CommandBrackets() {
  const arm = "absolute w-3.5 h-3.5 border-[#f4be2c] pointer-events-none";
  return (
    <>
      <span className={`${arm} -top-[3px] -left-[3px] border-t-[3px] border-l-[3px]`} />
      <span className={`${arm} -top-[3px] -right-[3px] border-t-[3px] border-r-[3px]`} />
      <span className={`${arm} -bottom-[3px] -left-[3px] border-b-[3px] border-l-[3px]`} />
      <span className={`${arm} -bottom-[3px] -right-[3px] border-b-[3px] border-r-[3px]`} />
    </>
  );
}

function InvestigationActionBar({
  activeIndex,
  onHoverIndex,
  onSelect,
  onMouseEnter,
  onMouseLeave,
  isExiting = false,
}) {
  return (
    <div
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className={`ace-ui fixed inset-x-0 bottom-4 sm:bottom-6 z-30 px-3 sm:px-6 flex items-center justify-center ${
        isExiting ? "ace-command-fade-out pointer-events-none" : "pointer-events-none"
      }`}
    >
      <div
        className={`${
          isExiting ? "" : "pointer-events-auto ace-command-popup"
        } w-full max-w-5xl rounded-xl border-2 border-[#1597bd]/85 bg-gradient-to-b from-[#0b1320]/92 to-[#060b14]/95 shadow-[0_14px_34px_rgba(0,0,0,0.82)] px-4 sm:px-8 py-3 sm:py-4`}
      >
        <div
          role="group"
          aria-label="Investigation actions"
          className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-5 w-full"
        >
          {INVESTIGATION_ACTIONS.map((action, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={action.id}
                type="button"
                onMouseEnter={() => onHoverIndex(idx)}
                onFocus={() => onHoverIndex(idx)}
                onClick={() => onSelect(action.id)}
                className={`relative h-10 sm:h-12 rounded-[2px] border transition-colors cursor-pointer flex items-center justify-center text-sm sm:text-lg font-semibold tracking-wide ${
                  isActive
                    ? "bg-gradient-to-b from-[#2f86b7] to-[#1d638c] border-[#8ce3ff] text-white shadow-[0_0_18px_rgba(56,189,248,0.35)]"
                    : "bg-gradient-to-b from-[#23678e] to-[#154866] border-[#5ba8c9]/65 text-slate-100 hover:from-[#2b7aa8] hover:to-[#1a587a]"
                }`}
              >
                {isActive && <CommandBrackets />}
                <span className="drop-shadow-[0_1px_2px_rgba(0,0,0,0.75)]">{action.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function DoubleChevron({ dir = "left" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`w-7 h-7 sm:w-9 sm:h-9 ${dir === "right" ? "-scale-x-100" : ""}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="3.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="12 5 5 12 12 19" />
      <polyline points="20 5 13 12 20 19" />
    </svg>
  );
}

const TAG_CLIP = "polygon(0 50%, 12% 0, 88% 0, 100% 50%, 88% 100%, 12% 100%)";
function SpeakerTag({ name }) {
  return (
    <div
      style={{ clipPath: TAG_CLIP }}
      className="absolute -top-4 left-3 sm:left-6 z-10 p-[2px] bg-cyan-300"
    >
      <div
        style={{ clipPath: TAG_CLIP }}
        className="px-8 py-1 text-xs sm:text-sm font-bold tracking-wide text-white bg-[#0b8fb4]"
      >
        {name}
      </div>
    </div>
  );
}

function ItemPreview({ item, imgClass = "max-h-36 max-w-36", stacked = false }) {
  const [failedMap, setFailedMap] = useState({});

  useEffect(() => {
    setFailedMap({});
  }, [item?.id, item?.image, item?.images]);

  if (!item) return null;

  if (stacked && Array.isArray(item.images) && item.images.length > 0) {
    const validImages = item.images.filter((src) => !failedMap[src]);
    if (validImages.length > 0) {
      const total = validImages.length;
      return (
        <div className="relative w-full h-full flex items-center justify-center">
          {validImages.map((src, i) => {
            const isFront = i === 0;
            const zIndex = total - i;
            const xPct = isFront ? -7 : 8;
            const yPct = isFront ? -9 : 11;
            return (
              <img
                key={src}
                src={src}
                alt={`${item.title} ${i + 1}`}
                onError={() => setFailedMap((prev) => ({ ...prev, [src]: true }))}
                style={{
                  zIndex,
                  transform: `translate3d(${xPct}%, ${yPct}%, 0)`,
                }}
                className="absolute max-h-[64%] w-auto max-w-[88%] object-contain select-none pointer-events-none drop-shadow-[0_10px_18px_rgba(0,0,0,0.38)]"
              />
            );
          })}
        </div>
      );
    }
  }

  const primarySrc = item.image;
  if (primarySrc && !failedMap[primarySrc]) {
    return (
      <img
        src={primarySrc}
        alt={item.title}
        onError={() => setFailedMap((prev) => ({ ...prev, [primarySrc]: true }))}
        className={`${imgClass} object-contain select-none pointer-events-none drop-shadow`}
      />
    );
  }

  return <span className="text-3xl select-none">{item.fallbackIcon || "📁"}</span>;
}

function TypewriterText({ text, isMuted, onComplete, onTypingChange, skipRef }) {
  const [displayed, setDisplayed] = useState("");
  const indexRef = useRef(0);
  const timerRef = useRef(null);

  useEffect(() => {
    setDisplayed("");
    indexRef.current = 0;
    onTypingChange?.(true);

    if (skipRef) {
      skipRef.current = () => {
        if (timerRef.current) clearInterval(timerRef.current);
        indexRef.current = text.length;
        setDisplayed(text);
        onTypingChange?.(false);
        onComplete?.();
      };
    }

    timerRef.current = setInterval(() => {
      indexRef.current += 1;
      setDisplayed(text.slice(0, indexRef.current));

      if (!isMuted && indexRef.current % 2 === 1 && indexRef.current <= text.length) {
        if (blipSound.playing()) blipSound.stop();
        blipSound.play();
      }

      if (indexRef.current >= text.length) {
        clearInterval(timerRef.current);
        onTypingChange?.(false);
        onComplete?.();
      }
    }, 16);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (skipRef) skipRef.current = null;
      onTypingChange?.(false);
    };
  }, [text, isMuted]);

  return <span>{displayed}</span>;
}

function RoomHotspot({ prop, blocked, isHovered, onHover, onLeave, onInteract }) {
  return (
    <div
      style={prop.style}
      onMouseEnter={() => {
        if (blocked) return;
        onHover(prop.id);
      }}
      onMouseLeave={onLeave}
      className={`absolute ${blocked ? "pointer-events-none" : "pointer-events-auto"}`}
    >
      {!blocked && isHovered && (
        <div className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2 z-20 px-2.5 py-0.5 rounded bg-slate-950/95 border border-amber-400/70 text-[11px] font-mono font-bold text-amber-200 whitespace-nowrap shadow-lg">
          {prop.label}
        </div>
      )}

      <button
        type="button"
        disabled={blocked}
        tabIndex={blocked ? -1 : 0}
        onClick={() => onInteract(prop)}
        className={`w-full h-full block rounded cursor-pointer focus:outline-none transition-opacity duration-150 ${
          !blocked && isHovered
            ? "ring-2 ring-amber-300 shadow-[0_0_16px_rgba(251,191,36,0.35)]"
            : ""
        }`}
        aria-label={prop.label}
      />
    </div>
  );
}

// --- MAIN COMPONENT ---
export default function AcePortfolio() {
  const [isMuted, setIsMuted] = useState(false);
  const [isRecordOpen, setIsRecordOpen] = useState(false);
  const [recordTab, setRecordTab] = useState("evidence");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isCertOpen, setIsCertOpen] = useState(false);
  const [certSlideIndex, setCertSlideIndex] = useState(0);
  const [hideCursorSprite, setHideCursorSprite] = useState(false);

  const [unlockedObjects, setUnlockedObjects] = useState([]);
  const [hoveredObject, setHoveredObject] = useState(null);

  // New-evidence slide-in reveal state
  const [pendingEvidenceReveal, setPendingEvidenceReveal] = useState(null);
  const [showEvidenceSlide, setShowEvidenceSlide] = useState(false);

  const [scriptQueue, setScriptQueue] = useState(INTRO_SCRIPT);
  const [scriptInstanceId, setScriptInstanceId] = useState(0);
  const [hasSeenIntro, setHasSeenIntro] = useState(false);
  const [activeCommandIndex, setActiveCommandIndex] = useState(0);
  const [isExamineMode, setIsExamineMode] = useState(false);
  const [moveSpotIndex, setMoveSpotIndex] = useState(0);
  const [lineIdx, setLineIdx] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const [afterDialogueAction, setAfterDialogueAction] = useState(null);
  const [shoutBanner, setShoutBanner] = useState(null);
  const skipTypingRef = useRef(null);

  const [contactForm, setContactForm] = useState({ name: "", email: "", message: "" });
  const [contactSent, setContactSent] = useState(false);

  const evidenceItems = [
    ...BASE_EVIDENCE_ITEMS,
    ...(unlockedObjects.includes(ACE_PORTFOLIO_DESK.id) ? [ACE_PORTFOLIO_EVIDENCE] : []),
    ...(unlockedObjects.includes(CERT_WALL.id) ? [CERT_WALL.evidence] : []),
    ...(unlockedObjects.includes(JAP_CERT_WALL.id) ? [JAP_CERT_WALL.evidence] : []),
  ];

  const isDialogueOpen = Boolean(scriptQueue && scriptQueue.length > 0);
  const isDialogueHidden = !isDialogueOpen;
  const currentLine = isDialogueOpen ? scriptQueue[lineIdx] || scriptQueue[0] : null;
  const hasMoreLines = isDialogueOpen && lineIdx < scriptQueue.length - 1;
  const hasNextText = hasMoreLines || Boolean(afterDialogueAction);
  const hasUnreadDialogue =
    !isRecordOpen &&
    !isContactOpen &&
    !isCertOpen &&
    (isTyping || hasMoreLines || Boolean(pendingEvidenceReveal));
  const isOverlayActive = isRecordOpen || isContactOpen || isCertOpen || showEvidenceSlide;
  const canShowCommandBar = hasSeenIntro && isDialogueHidden && !isOverlayActive;
  const showCommandBar = canShowCommandBar && !isExamineMode;
  const hotspotsBlocked =
    !isDialogueHidden || isOverlayActive || hasUnreadDialogue || (canShowCommandBar && !isExamineMode);
  const activeList = recordTab === "evidence" ? evidenceItems : PROFILE_ITEMS;
  const selectedItem = activeList[selectedIndex] || activeList[0];
  const activeCert = CERT_EXHIBITS[certSlideIndex] || CERT_EXHIBITS[0];
  const useNativeCursor =
    hideCursorSprite ||
    isDialogueOpen ||
    isOverlayActive ||
    (canShowCommandBar && !isExamineMode);

  const dialogueTransition = useExitTransition(Boolean(isDialogueOpen && currentLine), 200);
  const commandBarTransition = useExitTransition(showCommandBar, 200);

  const playSfx = () => {
    if (!isMuted) selectSound.play();
  };

  const exitExamineMode = () => {
    if (!isExamineMode) return;
    playSfx();
    setIsExamineMode(false);
    setHoveredObject(null);
    setHideCursorSprite(false);
  };

  const openCertModal = (initialIndex = 0) => {
    setCertSlideIndex(initialIndex);
    setIsCertOpen(true);
  };

  const stepCertSlide = (delta) => {
    playSfx();
    setCertSlideIndex(
      (prev) => (prev + delta + CERT_EXHIBITS.length) % CERT_EXHIBITS.length
    );
  };

  const toggleRecordTab = () => {
    playSfx();
    setRecordTab((prev) => (prev === "evidence" ? "profiles" : "evidence"));
    setSelectedIndex(0);
  };

  const triggerShout = (label, callback) => {
    setShoutBanner(label);
    setTimeout(() => {
      setShoutBanner(null);
      if (callback) callback();
    }, 750);
  };

  const playScript = (lines, onFinish = null, revealEvidence = null) => {
    setPendingEvidenceReveal(revealEvidence);
    setShowEvidenceSlide(false);
    setScriptQueue(lines);
    setScriptInstanceId((prev) => prev + 1);
    setLineIdx(0);
    setAfterDialogueAction(() => onFinish);
  };

  const handleInvestigationAction = (actionId) => {
    playSfx();
    if (actionId === "examine") {
      setHideCursorSprite(false);
      setIsExamineMode(true);
      setHoveredObject(null);
      return;
    }

    if (actionId === "move") {
      const spots = [
        { name: "Office Wall", note: "Both framed certificates and the JLPT N5 recess are in view." },
        { name: "Counsel Desk", note: "The Ace Courtroom Engine binder and typewriter sit right here." },
        { name: "Window & Door", note: "Afternoon light streams across the floor beside the hallway door." },
      ];
      const spot = spots[moveSpotIndex % spots.length];
      setMoveSpotIndex((prev) => prev + 1);
      playScript([
        { speaker: "Phoenix", sprite: "normal", text: `Shifting focus to ${spot.name}. ${spot.note}` }
      ]);
      return;
    }

    if (actionId === "talk") {
      playScript([
        { speaker: "Phoenix", sprite: "smiling", text: "Every project in the Court Record has a story behind its build." },
        { speaker: "Phoenix", sprite: "normal", text: "Check an item inside the Court Record to hear my notes on it." }
      ]);
      return;
    }

    if (actionId === "present") {
      setRecordTab("evidence");
      setIsRecordOpen(true);
    }
  };

  // Auto-show the slide-in evidence card at the end of the final dialogue line
  useEffect(() => {
    if (pendingEvidenceReveal && !isTyping && !hasMoreLines && !showEvidenceSlide) {
      playSfx();
      setShowEvidenceSlide(true);
    }
  }, [pendingEvidenceReveal, isTyping, hasMoreLines, showEvidenceSlide]);

  const dismissEvidenceSlide = () => {
    if (!pendingEvidenceReveal) return;
    playSfx();
    const revealedId = pendingEvidenceReveal.id;
    setShowEvidenceSlide(false);
    setPendingEvidenceReveal(null);
    setRecordTab("evidence");
    const nextIdx = evidenceItems.findIndex((item) => item.id === revealedId);
    if (nextIdx >= 0) setSelectedIndex(nextIdx);
    if (afterDialogueAction) {
      const action = afterDialogueAction;
      setAfterDialogueAction(null);
      action();
    } else {
      setHasSeenIntro(true);
      setScriptQueue(null);
      setLineIdx(0);
    }
  };

  const advanceDialogue = () => {
    if (showEvidenceSlide) {
      dismissEvidenceSlide();
      return;
    }
    if (isTyping) {
      skipTypingRef.current?.();
      return;
    }
    if (hasMoreLines) {
      playSfx();
      setLineIdx((prev) => prev + 1);
    } else if (afterDialogueAction) {
      const action = afterDialogueAction;
      setAfterDialogueAction(null);
      action();
    } else {
      playSfx();
      setHasSeenIntro(true);
      setScriptQueue(null);
      setLineIdx(0);
    }
  };

  const handleStageClick = (e) => {
    if (!isDialogueOpen || isOverlayActive) return;
    if (e.target.closest("a, button, input, textarea, select, label")) return;
    advanceDialogue();
  };

  const handleInteractApexCert = () => {
    if (hotspotsBlocked) return;
    playSfx();
    const alreadyUnlocked = unlockedObjects.includes(CERT_WALL.id);
    if (!alreadyUnlocked) {
      setUnlockedObjects((prev) => [...prev, CERT_WALL.id]);
      playScript(CERT_WALL.dialogue, null, CERT_WALL.evidence);
    } else {
      openCertModal(0);
    }
  };

  const handleInteractJapCert = () => {
    if (hotspotsBlocked) return;
    playSfx();
    const alreadyUnlocked = unlockedObjects.includes(JAP_CERT_WALL.id);
    if (!alreadyUnlocked) {
      setUnlockedObjects((prev) => [...prev, JAP_CERT_WALL.id]);
      playScript(JAP_CERT_WALL.dialogue, null, JAP_CERT_WALL.evidence);
    } else {
      playScript(JAP_CERT_WALL.dialogue);
    }
  };

  const handleInteractAceDesk = () => {
    if (hotspotsBlocked) return;
    playSfx();
    const alreadyUnlocked = unlockedObjects.includes(ACE_PORTFOLIO_DESK.id);
    if (!alreadyUnlocked) {
      setUnlockedObjects((prev) => [...prev, ACE_PORTFOLIO_DESK.id]);
      playScript(ACE_PORTFOLIO_DESK.dialogue, null, ACE_PORTFOLIO_EVIDENCE);
    } else {
      setRecordTab("evidence");
      const nextIdx = evidenceItems.findIndex((item) => item.id === "ace_portfolio");
      if (nextIdx >= 0) setSelectedIndex(nextIdx);
      setIsRecordOpen(true);
    }
  };

  const handleInteractProp = (prop) => {
    if (hotspotsBlocked) return;
    if (!isMuted) {
      if (blipSound.playing()) blipSound.stop();
      blipSound.play();
    }
    playScript(prop.dialogue);
  };

  const handleCheckItem = (item) => {
    if (!item) return;
    playSfx();
    setIsRecordOpen(false);
    if (item.isContactTrigger) {
      setIsContactOpen(true);
      return;
    }
    if (item.isCertModalTrigger) {
      openCertModal(0);
      return;
    }
    triggerShout("TAKE THAT!", () => {
      playScript(item.inspectDialogue);
    });
  };

  useEffect(() => {
    if (hotspotsBlocked) {
      setHideCursorSprite(false);
      setHoveredObject(null);
    }
  }, [hotspotsBlocked]);

  useEffect(() => {
    if (selectedIndex >= activeList.length) {
      setSelectedIndex(0);
    }
  }, [activeList.length, selectedIndex]);

  useEffect(() => {
    const onKeyDown = (e) => {
      const tag = document.activeElement?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;

      if (e.key === "Escape") {
        if (showEvidenceSlide) {
          dismissEvidenceSlide();
          return;
        }
        setIsExamineMode(false);
        setIsRecordOpen(false);
        setIsContactOpen(false);
        setIsCertOpen(false);
        return;
      }

      if (e.key === "q" || e.key === "Q") {
        e.preventDefault();
        playSfx();
        setIsRecordOpen((prev) => !prev);
        return;
      }

      if (showEvidenceSlide) {
        if (e.key === "f" || e.key === "F" || e.key === " ") {
          e.preventDefault();
          dismissEvidenceSlide();
        }
        return;
      }

      if (hasUnreadDialogue) {
        if (e.key === "f" || e.key === "F" || e.key === " ") {
          e.preventDefault();
          advanceDialogue();
        }
        return;
      }

      if (isDialogueOpen) {
        if (e.key === "f" || e.key === "F" || e.key === " ") {
          e.preventDefault();
          advanceDialogue();
        }
        return;
      }

      if (isCertOpen) {
        if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
          stepCertSlide(1);
        } else if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
          stepCertSlide(-1);
        }
      } else if (isRecordOpen) {
        if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
          playSfx();
          setSelectedIndex((prev) => (prev + 1) % activeList.length);
        } else if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
          playSfx();
          setSelectedIndex((prev) => (prev - 1 + activeList.length) % activeList.length);
        } else if (e.key === "w" || e.key === "W") {
          toggleRecordTab();
        } else if (e.key === "e" || e.key === "E") {
          handleCheckItem(selectedItem);
        }
      } else if (showCommandBar) {
        if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
          e.preventDefault();
          playSfx();
          setActiveCommandIndex((prev) => (prev + 1) % INVESTIGATION_ACTIONS.length);
        } else if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
          e.preventDefault();
          playSfx();
          setActiveCommandIndex(
            (prev) => (prev - 1 + INVESTIGATION_ACTIONS.length) % INVESTIGATION_ACTIONS.length
          );
        } else if (e.key === "1" || e.key === "2" || e.key === "3" || e.key === "4") {
          const idx = Number(e.key) - 1;
          setActiveCommandIndex(idx);
          handleInvestigationAction(INVESTIGATION_ACTIONS[idx].id);
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [
    isCertOpen,
    isRecordOpen,
    recordTab,
    selectedIndex,
    activeList,
    hasNextText,
    hasUnreadDialogue,
    isDialogueOpen,
    showCommandBar,
    isExamineMode,
    showEvidenceSlide,
    pendingEvidenceReveal,
    isTyping,
    isMuted,
  ]);

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!contactForm.name.trim() || !contactForm.email.trim() || !contactForm.message.trim()) {
      setIsContactOpen(false);
      triggerShout("HOLD IT!", () => {
        playScript([
          {
            speaker: "Phoenix",
            sprite: "serious",
            text: "Hold it! Please fill in your name, email, and message before sending!"
          }
        ]);
      });
      return;
    }
    setContactSent(true);
    playSfx();
  };

  return (
    <div
      className={`${
        useNativeCursor ? "ace-native-cursor" : "ace-custom-cursor"
      } h-[100dvh] w-screen overflow-hidden bg-[#060b16] text-slate-100 flex flex-col select-none font-sans relative`}
    >
      <style>{ACE_CSS}</style>
      <DesktopCursorSprite hidden={useNativeCursor} />

      {/* FULL-SCREEN STRETCHED BACKGROUND */}
      <img
        src="/office_background.webp"
        alt="Wright & Co. Law Office"
        className="fixed inset-0 w-full h-full object-fill pointer-events-none select-none z-0"
      />
      <div className="fixed inset-0 z-0 bg-gradient-to-t from-[#050a14]/70 via-transparent to-slate-950/25 pointer-events-none" />

      {/* INTERJECTION SHOUT OVERLAY */}
      {shoutBanner && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 pointer-events-none">
          <div
            className={`px-10 py-5 border-8 font-black italic text-5xl sm:text-7xl md:text-8xl tracking-tighter uppercase shadow-2xl transform -rotate-6 animate-bounce ${
              shoutBanner === "HOLD IT!"
                ? "bg-blue-700 text-amber-300 border-cyan-300"
                : "bg-amber-500 text-slate-950 border-white"
            }`}
          >
            {shoutBanner}
          </div>
        </div>
      )}

      {/* TOP BAR (ALWAYS INTERACTIVE) */}
      <header
        onMouseEnter={() => setHideCursorSprite(true)}
        onMouseLeave={() => setHideCursorSprite(false)}
        className="relative h-14 shrink-0 bg-slate-950/95 border-b border-cyan-500/30 px-4 sm:px-6 flex items-center justify-between z-30"
      >
        <div className="flex items-center gap-3">
          <img
            src="/Evidence/badge.webp"
            alt="Badge"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
            className="w-7 h-7 object-contain"
          />
          <div>
            <h1 className="text-sm sm:text-base font-black tracking-wider text-amber-400 uppercase leading-none">
              SHREESH // WRIGHT &amp; CO. OFFICE
            </h1>
            <p className="text-[11px] font-mono text-slate-400 mt-0.5">
              DESK &amp; DOSSIERS • {unlockedObjects.length}/{TOTAL_RECORD_CLUES} CLUES
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => {
              playSfx();
              setIsRecordOpen((prev) => !prev);
            }}
            className="px-3 py-1.5 rounded bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs sm:text-sm cursor-pointer flex items-center gap-1.5"
          >
            <span className="hidden sm:inline bg-cyan-950 text-cyan-200 px-1.5 py-0.5 rounded text-[10px] font-mono border border-cyan-400/40">
              Q
            </span>
            COURT RECORD
          </button>

          <button
            type="button"
            onClick={() => {
              playSfx();
              setContactSent(false);
              setIsContactOpen(true);
            }}
            className="hidden sm:inline-flex px-3 py-1.5 rounded bg-slate-900 hover:bg-slate-800 text-amber-300 font-bold text-xs sm:text-sm border border-amber-500/40 cursor-pointer"
          >
            CONTACT
          </button>

          <button
            type="button"
            onClick={() => setIsMuted((prev) => !prev)}
            className="w-8 h-8 rounded bg-slate-900 border border-slate-700 flex items-center justify-center text-sm hover:border-amber-400 cursor-pointer"
            title={isMuted ? "Unmute" : "Mute"}
          >
            {isMuted ? "🔇" : "🔊"}
          </button>
        </div>
      </header>

      {/* LAW OFFICE STAGE */}
      <main
        onClick={handleStageClick}
        className={`flex-1 relative flex flex-col justify-between z-10 ${
          isDialogueOpen && !isOverlayActive ? "cursor-pointer" : ""
        }`}
      >
        {/* WALL CERTIFICATES & ROOM PROPS (STAY MOUNTED OVERLAYS) */}
        <div
          className={`fixed inset-x-0 top-14 bottom-[var(--dlg-h)] z-10 pointer-events-none transition-opacity duration-150 ${
            isOverlayActive ? "opacity-85" : "opacity-100"
          }`}
        >
          {/* DESK & ROOM PROPS (INTERACT ONLY — NOT ADDED TO COURT RECORD) */}
          {[TYPEWRITER_OBJECT, ...WINDOW_OBJECTS, DOOR_OBJECT, ...BOOKSHELF_OBJECTS].map((prop) => (
            <RoomHotspot
              key={prop.id}
              prop={prop}
              blocked={hotspotsBlocked}
              isHovered={!hotspotsBlocked && hoveredObject === prop.id}
              onHover={(id) => {
                setHoveredObject(id);
                setHideCursorSprite(false);
              }}
              onLeave={() => {
                setHoveredObject(null);
                setHideCursorSprite(false);
              }}
              onInteract={handleInteractProp}
            />
          ))}

          {/* ACE PORTFOLIO BINDER ON DESK (ADDED TO COURT RECORD AFTER INTERACTING) */}
          <div
            style={ACE_PORTFOLIO_DESK.style}
            onMouseEnter={() => {
              if (hotspotsBlocked) return;
              setHoveredObject(ACE_PORTFOLIO_DESK.id);
              setHideCursorSprite(false);
            }}
            onMouseLeave={() => {
              setHoveredObject(null);
              setHideCursorSprite(false);
            }}
            className={`absolute ${hotspotsBlocked ? "pointer-events-none" : "pointer-events-auto"}`}
          >
            {!hotspotsBlocked && hoveredObject === ACE_PORTFOLIO_DESK.id && (
              <div className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2 z-20 px-2.5 py-0.5 rounded bg-slate-950/95 border border-amber-400/70 text-[11px] font-mono font-bold text-amber-200 whitespace-nowrap shadow-lg">
                {ACE_PORTFOLIO_DESK.label}
                {unlockedObjects.includes(ACE_PORTFOLIO_DESK.id) ? " • RECORD" : " +RECORD"}
              </div>
            )}

            <button
              type="button"
              disabled={hotspotsBlocked}
              tabIndex={hotspotsBlocked ? -1 : 0}
              onClick={handleInteractAceDesk}
              className={`w-full h-full block overflow-hidden rounded cursor-pointer focus:outline-none transition-opacity duration-150 ${
                !hotspotsBlocked && hoveredObject === ACE_PORTFOLIO_DESK.id
                  ? "ring-2 ring-amber-300 shadow-[0_0_16px_rgba(251,191,36,0.4)]"
                  : ""
              }`}
              aria-label={ACE_PORTFOLIO_DESK.label}
            >
              <img
                src={ACE_PORTFOLIO_DESK.image}
                alt={ACE_PORTFOLIO_DESK.label}
                className="w-full h-full object-contain pointer-events-none select-none drop-shadow"
              />
            </button>
          </div>

          {/* JLPT N5 WALL CERTIFICATE (CIRCLED BOOKSHELF RECESS) */}
          <div
            style={JAP_CERT_WALL.style}
            onMouseEnter={() => {
              if (hotspotsBlocked) return;
              setHoveredObject(JAP_CERT_WALL.id);
              setHideCursorSprite(false);
            }}
            onMouseLeave={() => {
              setHoveredObject(null);
              setHideCursorSprite(false);
            }}
            className={`absolute ${hotspotsBlocked ? "pointer-events-none" : "pointer-events-auto"}`}
          >
            {!hotspotsBlocked && hoveredObject === JAP_CERT_WALL.id && (
              <div className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2 z-20 px-2.5 py-0.5 rounded bg-slate-950/95 border border-amber-400/70 text-[11px] font-mono font-bold text-amber-200 whitespace-nowrap shadow-lg">
                {JAP_CERT_WALL.label}
                {unlockedObjects.includes(JAP_CERT_WALL.id) ? " ✓" : " +RECORD"}
              </div>
            )}

            <button
              type="button"
              disabled={hotspotsBlocked}
              tabIndex={hotspotsBlocked ? -1 : 0}
              onClick={handleInteractJapCert}
              className={`w-full h-full block overflow-hidden cursor-pointer transition-opacity duration-150 ${
                !hotspotsBlocked && hoveredObject === JAP_CERT_WALL.id ? "ring-2 ring-amber-300" : ""
              }`}
              aria-label={JAP_CERT_WALL.label}
            >
              <img
                src={JAP_CERT_WALL.image}
                alt={JAP_CERT_WALL.label}
                className="w-full h-full object-contain mix-blend-darken pointer-events-none select-none brightness-[0.95] contrast-[1.06]"
              />
            </button>
          </div>

          {/* APEXPLANET WALL CERTIFICATE */}
          <div
            style={CERT_WALL.style}
            onMouseEnter={() => {
              if (hotspotsBlocked) return;
              setHoveredObject(CERT_WALL.id);
              setHideCursorSprite(false);
            }}
            onMouseLeave={() => {
              setHoveredObject(null);
              setHideCursorSprite(false);
            }}
            className={`absolute ${hotspotsBlocked ? "pointer-events-none" : "pointer-events-auto"}`}
          >
            {!hotspotsBlocked && hoveredObject === CERT_WALL.id && (
              <div className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2 z-20 px-2.5 py-0.5 rounded bg-slate-950/95 border border-amber-400/70 text-[11px] font-mono font-bold text-amber-200 whitespace-nowrap shadow-lg">
                {CERT_WALL.label}
                {unlockedObjects.includes(CERT_WALL.id) ? " • INSPECT" : " +RECORD"}
              </div>
            )}

            <button
              type="button"
              disabled={hotspotsBlocked}
              tabIndex={hotspotsBlocked ? -1 : 0}
              onClick={handleInteractApexCert}
              style={{
                transform: "perspective(700px) rotateY(7deg) rotateX(1deg)",
              }}
              className={`w-full h-full block overflow-hidden cursor-pointer focus:outline-none ${
                !hotspotsBlocked && hoveredObject === CERT_WALL.id
                  ? "ring-2 ring-amber-300 shadow-[0_0_18px_rgba(251,191,36,0.45)]"
                  : ""
              }`}
              aria-label={CERT_WALL.label}
            >
              <img
                src={CERT_WALL.image}
                alt={CERT_WALL.label}
                className="w-full h-full object-fill mix-blend-darken pointer-events-none select-none brightness-[0.95] contrast-[1.05]"
              />
            </button>
          </div>
        </div>

        {/* TOP STAGE OVERLAY: EXIT EXAMINE */}
        {canShowCommandBar && isExamineMode && (
          <div className="absolute top-0 left-0 right-0 z-20 p-3 sm:p-5 flex items-start justify-end gap-3 pointer-events-none">
            <button
              type="button"
              onClick={exitExamineMode}
              onMouseEnter={() => setHideCursorSprite(true)}
              onMouseLeave={() => setHideCursorSprite(false)}
              className="pointer-events-auto ace-ui px-3.5 py-2 rounded-lg bg-slate-950/90 hover:bg-slate-900 border-2 border-amber-400/80 text-amber-300 font-mono text-xs sm:text-sm font-bold shadow-xl cursor-pointer transition-colors flex items-center gap-2"
            >
              <span>✕ EXIT EXAMINE</span>
              <span className="text-[10px] text-slate-400 hidden sm:inline">[ESC]</span>
            </button>
          </div>
        )}

        {/* PHOENIX SPRITE — VISIBLE DURING DIALOGUES & COMMAND BAR (HIDDEN ONLY ON EXAMINE IDLE) */}
        <div
          style={{
            right: "clamp(225px, 8vw, 140px)",
            maxWidth: "calc(100vw - 24px)",
          }}
          className={`fixed bottom-[calc(var(--dlg-h)_-_10px)] z-20 h-64 sm:h-[22rem] md:h-[29rem] flex items-end justify-end pointer-events-none origin-bottom ${
            (isDialogueOpen && currentLine?.speaker === "Phoenix") || (showCommandBar && !isExamineMode)
              ? "opacity-100"
              : "opacity-0"
          }`}
        >
          <img
            src="/Sprites/character.png"
            alt="Phoenix"
            className="h-full w-auto max-w-full -scale-x-100 object-contain object-bottom drop-shadow-[0_18px_28px_rgba(0,0,0,0.92)]"
          />
        </div>
      </main>

      {/* NEW EVIDENCE SLIDE-IN CARD (AUTO-SHOWN AT END OF DIALOGUE, NO BLUR) */}
      {showEvidenceSlide && pendingEvidenceReveal && (
        <div className="fixed inset-0 z-40 bg-[#050a18]/65 flex items-center justify-center p-3 sm:p-6 pb-[calc(var(--dlg-h)_+_16px)]">
          <div
            key={pendingEvidenceReveal.id}
            className="ace-ui ace-slide-in w-full max-w-[1040px] bg-[#e2e8f0] rounded-xl border-2 border-[#cbd5e1] shadow-[0_18px_45px_rgba(0,0,0,0.85)]"
          >
            {/* Header strip */}
            <div className="bg-[#dfe6ee] border-b-2 border-[#cdd6e1] px-3 sm:px-5 py-2.5 flex items-center justify-between gap-2">
              <div
                style={{ clipPath: "polygon(0 0, 90% 0, 100% 100%, 0 100%)" }}
                className="bg-[#0891b2] text-white font-extrabold text-xs sm:text-sm pl-5 pr-10 py-2 tracking-[0.2em] uppercase"
              >
                NEW EVIDENCE ADDED
              </div>
              <span className="ace-mono text-[11px] sm:text-xs font-bold uppercase tracking-wider text-slate-600">
                COURT RECORD UPDATE
              </span>
            </div>

            {/* Inner card */}
            <div className="bg-gradient-to-b from-[#eef4f9] to-white border-2 border-[#22b8cf] m-3 sm:m-4 p-4 sm:p-7 rounded-[3px]">
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-8">
                <div className="sm:col-span-4 bg-[#dde4ed] border-2 border-[#b4bfcc] rounded-md min-h-[160px] sm:min-h-[220px] flex items-center justify-center p-2">
                  <ItemPreview
                    item={pendingEvidenceReveal}
                    imgClass="max-h-40 sm:max-h-52 max-w-full"
                    stacked
                  />
                </div>

                <div className="sm:col-span-8 flex flex-col min-w-0">
                  <div className="bg-[#ffd740] border-b-2 border-[#f0b90b] px-5 py-2.5 mb-3 rounded-[2px]">
                    <h2 className="text-xl sm:text-3xl font-extrabold text-slate-900 tracking-wide truncate">
                      {pendingEvidenceReveal.title}
                    </h2>
                  </div>

                  <div className="ace-scroll max-h-[104px] pr-1 pb-2 text-slate-800 text-sm sm:text-lg font-medium leading-relaxed border-b border-dotted border-slate-400">
                    {pendingEvidenceReveal.summary}
                  </div>

                  <p className="ace-mono mt-2 py-2 text-xs sm:text-base text-slate-600 whitespace-pre-line leading-relaxed tracking-wide border-b border-dotted border-slate-400">
                    {pendingEvidenceReveal.specs}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-end">
                <button
                  type="button"
                  onClick={dismissEvidenceSlide}
                  className="flex items-center gap-2 bg-[#0e7490] hover:bg-[#0c5e75] text-white text-xs sm:text-sm font-bold pl-3 pr-4 py-2 rounded-sm cursor-pointer transition-colors"
                >
                  <span>NEXT</span>
                  <span className="text-[#ffd740] font-black">→</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* COURT RECORD MODAL (NO BLUR, FIXED SIZE) */}
      {isRecordOpen && (
        <div
          onClick={() => setIsRecordOpen(false)}
          className="fixed inset-0 z-40 bg-[#050a18]/75 flex items-center justify-center p-3 sm:p-5 pb-[calc(var(--dlg-h)_+_18px)]"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="ace-ui w-full max-w-[1140px] max-h-[min(730px,100%)] flex flex-col overflow-hidden bg-[#e2e8f0] rounded-xl border-2 border-[#cbd5e1] shadow-[0_18px_45px_rgba(0,0,0,0.85)]"
          >
            {/* Header strip */}
            <div className="shrink-0 bg-[#dfe6ee] border-b-2 border-[#cdd6e1] px-3 sm:px-5 py-2.5 flex items-center justify-between gap-2">
              <div
                style={{ clipPath: "polygon(0 0, 90% 0, 100% 100%, 0 100%)" }}
                className="bg-[#0891b2] text-white font-extrabold text-xs sm:text-sm pl-5 pr-10 py-2 tracking-[0.2em] uppercase"
              >
                {recordTab === "evidence" ? "Evidence" : "Profiles"}
              </div>

              <button
                type="button"
                onClick={toggleRecordTab}
                className="flex items-center gap-2 bg-[#0a7ea3] hover:bg-[#0c8fb8] text-white text-xs sm:text-sm font-bold pl-2 pr-3.5 py-1.5 rounded-sm border-2 border-[#22d3ee]/60 cursor-pointer transition-colors"
              >
                <span className="bg-[#052a3a] text-cyan-100 w-5 h-5 grid place-items-center rounded-sm text-[10px] font-black">
                  W
                </span>
                <span>{recordTab === "evidence" ? "Profiles" : "Evidence"}</span>
              </button>
            </div>

            {/* Inner card */}
            <div className="flex-1 min-h-0 flex flex-col justify-between bg-gradient-to-b from-[#eef4f9] to-white border-2 border-[#22b8cf] m-3 sm:m-4 p-4 sm:p-7 rounded-[3px]">
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-8 mb-5 min-h-0">
                <div className="sm:col-span-4 bg-[#dde4ed] border-2 border-[#b4bfcc] rounded-md h-[165px] sm:h-[250px] flex items-center justify-center p-2 overflow-hidden">
                  <ItemPreview item={selectedItem} imgClass="max-h-40 sm:max-h-56 max-w-full" stacked />
                </div>

                <div className="sm:col-span-8 flex flex-col min-w-0">
                  <div className="bg-[#ffd740] border-b-2 border-[#f0b90b] px-5 py-2.5 mb-3 rounded-[2px] shrink-0">
                    <h2 className="text-xl sm:text-3xl font-extrabold text-slate-900 tracking-wide truncate">
                      {selectedItem.title}
                    </h2>
                  </div>

                  <div className="ace-scroll h-[82px] sm:h-[96px] pr-1 pb-2 text-slate-800 text-sm sm:text-lg font-medium leading-relaxed border-b border-dotted border-slate-400">
                    {selectedItem.summary}
                  </div>

                  <div className="ace-scroll h-[76px] sm:h-[92px] mt-2 py-2 pr-1 ace-mono text-xs sm:text-base text-slate-600 whitespace-pre-line leading-relaxed tracking-wide border-b border-dotted border-slate-400">
                    {selectedItem.specs}
                  </div>
                </div>
              </div>

              {/* Slot bar */}
              <div className="shrink-0 bg-[#2a6384] border-2 border-[#1c93b8] rounded-lg px-2 sm:px-3 py-3 flex items-center gap-1 sm:gap-3">
                <button
                  type="button"
                  onClick={() => {
                    playSfx();
                    setSelectedIndex((prev) => (prev - 1 + activeList.length) % activeList.length);
                  }}
                  className="text-[#e8b923] hover:text-[#ffd84d] cursor-pointer shrink-0 px-1 transition-colors"
                  aria-label="Previous item"
                >
                  <DoubleChevron dir="left" />
                </button>

                <div className="grid grid-cols-4 sm:grid-cols-8 gap-2 sm:gap-3 flex-1 min-w-0">
                  {Array.from({ length: SLOT_COUNT }).map((_, idx) => {
                    const item = activeList[idx] || null;
                    const isSelected = Boolean(item) && idx === selectedIndex;

                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={!item}
                        onClick={() => {
                          if (!item) return;
                          playSfx();
                          setSelectedIndex(idx);
                        }}
                        className={`relative h-14 sm:h-auto sm:aspect-square rounded-[3px] flex items-center justify-center transition-colors ${
                          item
                            ? isSelected
                              ? "bg-[#0d7fae] shadow-[0_0_14px_rgba(250,204,21,0.35)] cursor-pointer"
                              : "bg-[#0c3b52] border border-[#1b6a88] hover:bg-[#12607f] cursor-pointer"
                            : "bg-[#0c3447]/70 border border-[#164d66]/60 cursor-default"
                        }`}
                      >
                        {isSelected && <Brackets />}
                        {item && <ItemPreview item={item} imgClass="h-9 w-9 sm:h-14 sm:w-14" />}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    playSfx();
                    setSelectedIndex((prev) => (prev + 1) % activeList.length);
                  }}
                  className="text-[#e8b923] hover:text-[#ffd84d] cursor-pointer shrink-0 px-1 transition-colors"
                  aria-label="Next item"
                >
                  <DoubleChevron dir="right" />
                </button>
              </div>

              {/* Action bar */}
              <div className="mt-4 h-10 shrink-0 flex items-center justify-end gap-3">
                {selectedItem.isCertModalTrigger && (
                  <button
                    type="button"
                    onClick={() => {
                      playSfx();
                      setIsRecordOpen(false);
                      openCertModal(0);
                    }}
                    className="h-full px-4 bg-amber-300 hover:bg-amber-200 text-slate-900 text-xs sm:text-sm font-bold rounded-sm cursor-pointer transition-colors"
                  >
                    VIEW FULL FRAME
                  </button>
                )}

                {selectedItem.link && (
                  <a
                    href={selectedItem.link}
                    target="_blank"
                    rel="noreferrer"
                    onClick={playSfx}
                    className="h-full px-4 flex items-center bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs sm:text-sm font-bold rounded-sm transition-colors"
                  >
                    {selectedItem.linkLabel || "OPEN"} ↗
                  </a>
                )}

                <button
                  type="button"
                  onClick={() => handleCheckItem(selectedItem)}
                  className="h-full flex items-center gap-2 bg-[#0e7490] hover:bg-[#0c5e75] text-white text-xs sm:text-sm font-bold pl-2 pr-4 rounded-sm cursor-pointer transition-colors"
                >
                  <span className="bg-[#052a3a] text-cyan-100 w-5 h-5 grid place-items-center rounded-sm text-[10px] font-black">
                    E
                  </span>
                  <span>CHECK</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CERTIFICATE INSPECT MODAL (CAROUSEL + UNIQUE LINKS) */}
      {isCertOpen && (
        <div
          onClick={() => setIsCertOpen(false)}
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl bg-[#111827] border-2 border-amber-400/70 rounded-xl p-4 sm:p-6 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-[11px] font-mono uppercase tracking-widest text-amber-300">
                  {activeCert.exhibitTag}
                </p>
                <h2 className="text-lg sm:text-2xl font-black text-white">
                  {activeCert.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsCertOpen(false)}
                className="px-3 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 font-mono text-xs font-bold cursor-pointer"
              >
                ✕ CLOSE
              </button>
            </div>

            <div className="bg-black rounded-lg overflow-hidden border border-slate-700 flex items-center justify-center">
              <img
                src={activeCert.image}
                alt={activeCert.label}
                className="max-h-[54dvh] w-auto object-contain"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => stepCertSlide(-1)}
                  aria-label="Previous certificate"
                  className="px-3.5 py-2 rounded bg-slate-800 hover:bg-slate-700 border border-cyan-500/40 text-amber-300 font-mono text-sm font-bold cursor-pointer transition-colors"
                >
                  ← PREV
                </button>
                <span className="text-xs font-mono text-slate-300 px-1">
                  {certSlideIndex + 1} / {CERT_EXHIBITS.length}
                </span>
                <button
                  type="button"
                  onClick={() => stepCertSlide(1)}
                  aria-label="Next certificate"
                  className="px-3.5 py-2 rounded bg-slate-800 hover:bg-slate-700 border border-cyan-500/40 text-amber-300 font-mono text-sm font-bold cursor-pointer transition-colors"
                >
                  NEXT →
                </button>
              </div>

              <a
                href={activeCert.link}
                target="_blank"
                rel="noreferrer"
                onClick={playSfx}
                className="px-4 py-2 rounded bg-amber-400 hover:bg-amber-300 text-slate-950 font-mono text-xs sm:text-sm font-black uppercase tracking-wide transition-colors"
              >
                {activeCert.linkLabel} ↗
              </a>
            </div>
          </div>
        </div>
      )}

      {/* BOTTOM DIALOGUE TEXTBOX */}
      {dialogueTransition.shouldRender && currentLine && (
        <footer
          key={`${scriptInstanceId}-${dialogueTransition.isExiting ? "exit" : "enter"}`}
          onMouseEnter={() => setHideCursorSprite(true)}
          onMouseLeave={() => setHideCursorSprite(false)}
          className={`ace-ui ${
            dialogueTransition.isExiting ? "ace-dialogue-fade-out" : "ace-dialogue-fade"
          } relative shrink-0 z-30 h-[var(--dlg-h)] px-3 sm:px-6`}
        >
          <div
            onClick={advanceDialogue}
            className="relative h-full cursor-pointer rounded-t-2xl border-2 border-b-0 border-[#1597bd] bg-gradient-to-b from-[#070d22] to-[#040815] shadow-[0_-10px_30px_rgba(2,132,199,0.18)]"
          >
            <SpeakerTag name={currentLine.speaker} />

            <div className="h-full px-5 sm:px-8 pt-7 flex flex-col">
              <div className="flex-1 flex items-center min-h-0">
                <p className="text-[15px] sm:text-xl md:text-2xl text-slate-100 leading-snug tracking-[0.05em] font-normal">
                  <TypewriterText
                    key={`${lineIdx}-${currentLine.text}`}
                    text={currentLine.text}
                    isMuted={isMuted}
                    onTypingChange={setIsTyping}
                    skipRef={skipTypingRef}
                  />
                </p>
              </div>

              <div className="h-9 sm:h-11 border-t border-slate-800 flex items-center justify-end gap-2">
                <span className="ace-mono text-[11px] sm:text-xs tracking-wider uppercase text-cyan-100 drop-shadow-[0_0_8px_rgba(34,211,238,0.75)]">
                  {hasNextText
                    ? "Click here or Press [F] to Continue"
                    : "Click here or Press [F] to Close"}
                </span>
                <span
                  aria-label={hasNextText ? "Next dialogue" : "Close dialogue"}
                  className="text-[#ffd84d] animate-pulse flex items-center drop-shadow-[0_0_10px_rgba(251,191,36,0.75)]"
                >
                  <DoubleChevron dir="right" />
                </span>
              </div>
            </div>

            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-28 sm:w-32 h-1.5 rounded-t bg-slate-600/70" />
          </div>
        </footer>
      )}

      {/* POST-INTRO INVESTIGATION ACTION BAR */}
      {commandBarTransition.shouldRender && (
        <InvestigationActionBar
          activeIndex={activeCommandIndex}
          onHoverIndex={setActiveCommandIndex}
          onSelect={handleInvestigationAction}
          onMouseEnter={() => setHideCursorSprite(true)}
          onMouseLeave={() => setHideCursorSprite(false)}
          isExiting={commandBarTransition.isExiting}
        />
      )}

      {/* CONTACT MODAL */}
      {isContactOpen && (
        <div
          onClick={() => setIsContactOpen(false)}
          className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg bg-[#fdfbf7] text-slate-900 border-4 border-slate-800 rounded-xl p-6 sm:p-8 shadow-2xl relative"
          >
            <button
              type="button"
              onClick={() => setIsContactOpen(false)}
              className="absolute top-4 right-4 text-slate-500 hover:text-slate-900 font-mono font-bold cursor-pointer"
            >
              ✕
            </button>

            <span className="text-xs font-mono font-bold uppercase tracking-widest text-amber-800">
              DEFENSE RETAINER // DIRECT MESSAGE
            </span>
            <h2 className="text-2xl sm:text-3xl font-black uppercase mt-1">
              Submit a Case Brief
            </h2>

            {contactSent ? (
              <div className="mt-6 p-6 rounded-lg bg-emerald-100 border-2 border-emerald-600 text-center space-y-3">
                <div className="inline-block px-3 py-1 border-2 border-emerald-700 text-emerald-800 font-mono font-black uppercase text-sm rounded">
                  VERDICT: RECEIVED
                </div>
                <p className="text-slate-800 text-sm sm:text-base">
                  Thanks for reaching out, <strong>{contactForm.name}</strong>! Your message has been logged.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setContactSent(false);
                    setIsContactOpen(false);
                  }}
                  className="px-5 py-2 bg-slate-900 text-amber-300 font-mono text-xs font-bold uppercase rounded cursor-pointer"
                >
                  Return to Office
                </button>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="mt-5 space-y-4">
                <div>
                  <label className="block text-xs font-mono font-bold uppercase text-slate-700 mb-1">
                    Your Name / Company
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Alex Smith / Tech Corp"
                    value={contactForm.name}
                    onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                    className="w-full bg-white border border-slate-300 focus:border-cyan-600 rounded px-3 py-2 text-sm outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono font-bold uppercase text-slate-700 mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="e.g. alex@example.com"
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    className="w-full bg-white border border-slate-300 focus:border-cyan-600 rounded px-3 py-2 text-sm outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono font-bold uppercase text-slate-700 mb-1">
                    Project Details / Message
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Tell me about your project, ideas, or timeline..."
                    value={contactForm.message}
                    onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                    className="w-full bg-white border border-slate-300 focus:border-cyan-600 rounded px-3 py-2 text-sm outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-amber-300 font-mono text-xs font-bold uppercase tracking-widest rounded shadow cursor-pointer"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
