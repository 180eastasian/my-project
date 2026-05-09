"use client";

import { useState, useEffect, useRef } from "react";

// ── Font size scales ──────────────────────────────────────────
const SCALES = {
  small: {
    base: 13,
    title: 26,
    sub: 13,
    label: 10,
    item: 12,
    hint: 10,
    fridge: 140,
    fridgeTop: 80,
    fridgeBot: 95,
  },
  normal: {
    base: 15,
    title: 32,
    sub: 15,
    label: 11,
    item: 14,
    hint: 11,
    fridge: 170,
    fridgeTop: 95,
    fridgeBot: 115,
  },
  large: {
    base: 19,
    title: 40,
    sub: 18,
    label: 14,
    item: 18,
    hint: 14,
    fridge: 220,
    fridgeTop: 120,
    fridgeBot: 145,
  },
};

// ── Translations ──────────────────────────────────────────────
const T = {
  en: {
    appTitle: "🧊 Fridge Tracker",
    appSub: "Click the fridge to manage your food timers",
    myFridge: "My Fridge",
    freezer: "FREEZER",
    cooler: "COOLER",
    nothingYet: "Nothing here yet",
    addItem: "ADD ITEM",
    itemPlaceholder: "Item name (e.g. Leftover pasta)",
    hrs: "hrs",
    min: "min",
    coolerOpt: "🥦 Cooler",
    freezerOpt: "❄️ Freezer",
    addBtn: "+ Add",
    addHint:
      "Set hours and/or minutes. Soonest to expire rises to the top. When expired → 🗑️ Throw out.",
    throwOut: "🗑️ Throw out",
    guideTitle: "Spoilage Guide",
    guideSub: "Common foods with no expiry date — how long do they last?",
    searchPlaceholder: "Search food…",
    colFood: "FOOD",
    colFridge: "FRIDGE",
    colFreezer: "FREEZER",
    noResults: (s) => `No results for "${s}"`,
    guideWarning: "⚠️ Times are approximate. If it smells off, throw it out.",
    fridgeLabel: "FRIDGE",
  },
  mn: {
    appTitle: "🧊 Хөргөгч Хянагч",
    appSub: "Хоолны таймераа удирдахын тулд хөргөгч дээр дарна уу",
    myFridge: "Миний Хөргөгч",
    freezer: "ХӨЛДӨӨГЧ",
    cooler: "ХӨРГӨГЧ",
    nothingYet: "Одоогоор юм алга",
    addItem: "БАРАА НЭМЭХ",
    itemPlaceholder: "Барааны нэр (жнь: Үлдсэн хоол)",
    hrs: "цаг",
    min: "мин",
    coolerOpt: "🥦 Хөргөгч",
    freezerOpt: "❄️ Хөлдөөгч",
    addBtn: "+ Нэмэх",
    addHint:
      "Цаг ба/эсвэл минут оруулна уу. Хугацаа дуусахад ойр зүйл дээш гарна. Дуусвал → 🗑️ Хаях.",
    throwOut: "🗑️ Хаях",
    guideTitle: "Гэмтэлийн Заавар",
    guideSub:
      "Дуусах хугацаагүй нийтлэг хүнсний бүтээгдэхүүн — хэр удаан хадгалах вэ?",
    searchPlaceholder: "Хоол хайх…",
    colFood: "ХООЛ",
    colFridge: "ХӨРГӨГЧ",
    colFreezer: "ХӨЛДӨӨГЧ",
    noResults: (s) => `"${s}" олдсонгүй`,
    guideWarning: "⚠️ Хугацаа ойролцоо байна. Муу үнэртвэл хаяарай.",
    fridgeLabel: "ХӨРГӨГЧ",
  },
};

// ── Spoilage data ─────────────────────────────────────────────
const SPOILAGE_GUIDE = [
  {
    emoji: "🥚",
    en: "Eggs",
    mn: "Өндөг",
    fridge: "3–5 долоо хоног / 3–5 weeks",
    freezer: "1 жил / 1 year",
  },
  {
    emoji: "🥛",
    en: "Milk (opened)",
    mn: "Сүү (нээсэн)",
    fridge: "5–7 өдөр / 5–7 days",
    freezer: "3 сар / 3 months",
  },
  {
    emoji: "🧀",
    en: "Hard cheese",
    mn: "Хатуу бяслаг",
    fridge: "3–4 долоо хоног / 3–4 weeks",
    freezer: "6 сар / 6 months",
  },
  {
    emoji: "🥩",
    en: "Raw beef",
    mn: "Түүхий үхрийн мах",
    fridge: "3–5 өдөр / 3–5 days",
    freezer: "6–12 сар / 6–12 months",
  },
  {
    emoji: "🍗",
    en: "Raw chicken",
    mn: "Түүхий тахиа",
    fridge: "1–2 өдөр / 1–2 days",
    freezer: "9 сар / 9 months",
  },
  {
    emoji: "🐟",
    en: "Raw fish",
    mn: "Түүхий загас",
    fridge: "1–2 өдөр / 1–2 days",
    freezer: "3–6 сар / 3–6 months",
  },
  {
    emoji: "🥬",
    en: "Leafy greens",
    mn: "Навчит ногоо",
    fridge: "3–7 өдөр / 3–7 days",
    freezer: "Тохиромжгүй / Not ideal",
  },
  {
    emoji: "🥕",
    en: "Carrots",
    mn: "Лууван",
    fridge: "3–4 долоо хоног / 3–4 weeks",
    freezer: "1 жил / 1 year",
  },
  {
    emoji: "🧅",
    en: "Onions (cut)",
    mn: "Сонгино (хэрчсэн)",
    fridge: "7–10 өдөр / 7–10 days",
    freezer: "6 сар / 6 months",
  },
  {
    emoji: "🍋",
    en: "Lemons",
    mn: "Нимбэг",
    fridge: "3–4 долоо хоног / 3–4 weeks",
    freezer: "3 сар / 3 months",
  },
  {
    emoji: "🧈",
    en: "Butter",
    mn: "Цөцгийн тос",
    fridge: "1–3 сар / 1–3 months",
    freezer: "1 жил / 1 year",
  },
  {
    emoji: "🥣",
    en: "Cooked rice",
    mn: "Чанасан будаа",
    fridge: "4–6 өдөр / 4–6 days",
    freezer: "6 сар / 6 months",
  },
  {
    emoji: "🍲",
    en: "Leftovers",
    mn: "Үлдсэн хоол",
    fridge: "3–4 өдөр / 3–4 days",
    freezer: "2–3 сар / 2–3 months",
  },
  {
    emoji: "🥫",
    en: "Opened canned food",
    mn: "Нээсэн лааз хоол",
    fridge: "3–4 өдөр / 3–4 days",
    freezer: "2 сар / 2 months",
  },
  {
    emoji: "🧄",
    en: "Garlic (peeled)",
    mn: "Часнай (хальсласан)",
    fridge: "1–2 долоо хоног / 1–2 weeks",
    freezer: "1 жил / 1 year",
  },
  {
    emoji: "🥑",
    en: "Avocado (cut)",
    mn: "Авокадо (хэрчсэн)",
    fridge: "1–2 өдөр / 1–2 days",
    freezer: "4 сар / 4 months",
  },
  {
    emoji: "🍓",
    en: "Berries",
    mn: "Жимс",
    fridge: "3–7 өдөр / 3–7 days",
    freezer: "1 жил / 1 year",
  },
  {
    emoji: "🍞",
    en: "Bread",
    mn: "Талх",
    fridge: "1–2 долоо хоног / 1–2 weeks",
    freezer: "3 сар / 3 months",
  },
];

// ── Helpers ───────────────────────────────────────────────────
function pad(n) {
  return n < 10 ? "0" + n : "" + n;
}

function formatTimeLang(ms, lang) {
  if (ms <= 0) return null;
  const s = Math.floor(ms / 1000);
  const d = Math.floor(s / 86400);
  const h = Math.floor((s % 86400) / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  if (lang === "mn") {
    if (d > 0) return `${d}д ${h}ц`;
    if (h > 0) return `${h}ц ${m}м`;
    return `${m}м ${pad(sec)}с`;
  }
  if (d > 0) return `${d}d ${h}h`;
  if (h > 0) return `${h}h ${m}m`;
  return `${m}m ${pad(sec)}s`;
}

function urgencyLevel(ms) {
  if (ms <= 0) return "expired";
  if (ms < 3600000) return "urgent";
  if (ms < 10800000) return "soon";
  return "ok";
}

function exclamations(ms) {
  if (ms <= 0) return "";
  if (ms < 1800000) return "!!!";
  if (ms < 3600000) return "!!";
  if (ms < 10800000) return "!";
  return "";
}

// ── ItemRow ───────────────────────────────────────────────────
function ItemRow({ item, onRemove, lang, sc }) {
  const [now, setNow] = useState(Date.now());
  const t = T[lang];
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const ms = item.endsAt - now;
  const level = urgencyLevel(ms);
  const ex = exclamations(ms);
  const timeStr = formatTimeLang(ms, lang);
  const isExpired = ms <= 0;

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "10px",
        padding: `${sc.base * 0.65}px ${sc.base}px`,
        borderRadius: "14px",
        border: `2px solid ${isExpired ? "#dc2626" : level === "urgent" ? "#fca5a5" : level === "soon" ? "#fcd34d" : "var(--border)"}`,
        background: isExpired
          ? "rgba(220,38,38,0.08)"
          : level === "urgent"
            ? "rgba(254,242,242,0.7)"
            : level === "soon"
              ? "rgba(255,251,235,0.7)"
              : "var(--item-bg)",
        animation:
          !isExpired && level === "urgent"
            ? "pulseRed 1.2s ease-in-out infinite"
            : "none",
        transition: "border-color 0.4s, background 0.4s",
      }}
    >
      <span
        style={{
          fontWeight: "700",
          fontSize: `${sc.item - 1}px`,
          color: "#dc2626",
          minWidth: `${sc.base * 2}px`,
          letterSpacing: "-1px",
          textAlign: "right",
          flexShrink: 0,
        }}
      >
        {ex}
      </span>
      <span
        style={{
          flex: 1,
          fontSize: `${sc.item}px`,
          fontWeight: "600",
          color: isExpired ? "#9ca3af" : "var(--fg)",
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap",
          textDecoration: isExpired ? "line-through" : "none",
        }}
        title={item.name}
      >
        {item.name}
      </span>
      {isExpired ? (
        <div
          style={{
            background: "#dc2626",
            color: "white",
            fontSize: `${sc.item - 1}px`,
            fontWeight: "800",
            padding: `4px ${sc.base}px`,
            borderRadius: "20px",
            whiteSpace: "nowrap",
            flexShrink: 0,
          }}
        >
          {t.throwOut}
        </div>
      ) : (
        <span
          style={{
            fontSize: `${sc.item - 1}px`,
            fontWeight: "700",
            fontVariantNumeric: "tabular-nums",
            color:
              level === "urgent"
                ? "#dc2626"
                : level === "soon"
                  ? "#d97706"
                  : "var(--muted)",
            whiteSpace: "nowrap",
            flexShrink: 0,
          }}
        >
          {timeStr}
        </span>
      )}
      <button
        onClick={() => onRemove(item.id)}
        style={{
          background: "none",
          border: "none",
          cursor: "pointer",
          color: "var(--muted)",
          fontSize: `${sc.item + 4}px`,
          lineHeight: 1,
          padding: "0 3px",
          opacity: 0.45,
          fontFamily: "inherit",
          flexShrink: 0,
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.opacity = 1;
          e.currentTarget.style.color = "#dc2626";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.opacity = 0.45;
          e.currentTarget.style.color = "var(--muted)";
        }}
      >
        ×
      </button>
    </div>
  );
}

// ── ZonePanel ─────────────────────────────────────────────────
function ZonePanel({ title, icon, color, items, onRemove, lang, sc }) {
  const t = T[lang];
  const sorted = [...items].sort((a, b) => {
    const aMs = a.endsAt - Date.now(),
      bMs = b.endsAt - Date.now();
    if (aMs <= 0 && bMs <= 0) return a.endsAt - b.endsAt;
    if (aMs <= 0) return 1;
    if (bMs <= 0) return -1;
    return aMs - bMs;
  });
  return (
    <div style={{ flex: 1, padding: `${sc.base}px`, minWidth: 0 }}>
      <div
        style={{
          fontSize: `${sc.label}px`,
          fontWeight: "700",
          letterSpacing: "1px",
          color: "var(--muted)",
          marginBottom: `${sc.base * 0.8}px`,
          display: "flex",
          alignItems: "center",
          gap: "8px",
        }}
      >
        <span
          style={{
            width: `${sc.base * 1.8}px`,
            height: `${sc.base * 1.8}px`,
            borderRadius: "6px",
            background: color,
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: `${sc.base}px`,
          }}
        >
          {icon}
        </span>
        {title}
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "8px",
          minHeight: "50px",
        }}
      >
        {sorted.length === 0 ? (
          <div
            style={{
              fontSize: `${sc.item}px`,
              color: "var(--muted)",
              textAlign: "center",
              padding: `${sc.base}px 0`,
              opacity: 0.7,
            }}
          >
            {t.nothingYet}
          </div>
        ) : (
          sorted.map((item) => (
            <ItemRow
              key={item.id}
              item={item}
              onRemove={onRemove}
              lang={lang}
              sc={sc}
            />
          ))
        )}
      </div>
    </div>
  );
}

// ── SpoilageGuide ─────────────────────────────────────────────
function SpoilageGuide({ lang, sc }) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const t = T[lang];
  const filtered = SPOILAGE_GUIDE.filter((g) => {
    const q = search.toLowerCase();
    return g.en.toLowerCase().includes(q) || g.mn.toLowerCase().includes(q);
  });

  return (
    <div
      style={{
        width: "100%",
        maxWidth: "640px",
        borderRadius: "16px",
        border: "2px solid var(--border)",
        background: "var(--card)",
        overflow: "hidden",
        marginTop: "20px",
      }}
    >
      <button
        onClick={() => setOpen((v) => !v)}
        style={{
          width: "100%",
          padding: `${sc.base}px ${sc.base * 1.2}px`,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: "none",
          border: "none",
          cursor: "pointer",
          fontFamily: "inherit",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <span style={{ fontSize: `${sc.base * 1.4}px` }}>📋</span>
          <div style={{ textAlign: "left" }}>
            <div
              style={{
                fontSize: `${sc.base}px`,
                fontWeight: "800",
                color: "var(--fg)",
              }}
            >
              {t.guideTitle}
            </div>
            <div
              style={{
                fontSize: `${sc.hint}px`,
                color: "var(--muted)",
                fontWeight: "600",
                marginTop: "2px",
              }}
            >
              {t.guideSub}
            </div>
          </div>
        </div>
        <span
          style={{
            fontSize: `${sc.base + 4}px`,
            color: "var(--muted)",
            transition: "transform 0.2s",
            transform: open ? "rotate(180deg)" : "rotate(0deg)",
          }}
        >
          ▾
        </span>
      </button>

      {open && (
        <div
          style={{
            borderTop: "2px solid var(--border)",
            padding: `${sc.base}px ${sc.base * 1.2}px`,
          }}
        >
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t.searchPlaceholder}
            style={{
              width: "100%",
              padding: `${sc.base * 0.6}px ${sc.base}px`,
              borderRadius: "10px",
              border: "2px solid var(--border)",
              background: "var(--bg)",
              color: "var(--fg)",
              fontSize: `${sc.base}px`,
              fontWeight: "600",
              fontFamily: "inherit",
              outline: "none",
              marginBottom: `${sc.base}px`,
            }}
          />
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr 1fr",
              gap: "8px",
              padding: `0 6px ${sc.base * 0.6}px`,
              borderBottom: "1px solid var(--border)",
              marginBottom: "8px",
            }}
          >
            {[t.colFood, t.colFridge, t.colFreezer].map((h) => (
              <span
                key={h}
                style={{
                  fontSize: `${sc.label - 1}px`,
                  fontWeight: "800",
                  letterSpacing: "0.8px",
                  color: "var(--muted)",
                }}
              >
                {h}
              </span>
            ))}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
            {filtered.length === 0 ? (
              <div
                style={{
                  fontSize: `${sc.base}px`,
                  color: "var(--muted)",
                  padding: `${sc.base}px 6px`,
                }}
              >
                {t.noResults(search)}
              </div>
            ) : (
              filtered.map((g) => (
                <div
                  key={g.en}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr 1fr",
                    gap: "8px",
                    padding: `${sc.base * 0.55}px 6px`,
                    borderRadius: "8px",
                    transition: "background 0.15s",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.background = "var(--item-bg)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.background = "transparent")
                  }
                >
                  <span
                    style={{
                      fontSize: `${sc.item}px`,
                      fontWeight: "600",
                      color: "var(--fg)",
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                    }}
                  >
                    <span style={{ fontSize: `${sc.base + 2}px` }}>
                      {g.emoji}
                    </span>
                    {lang === "mn" ? g.mn : g.en}
                  </span>
                  <span
                    style={{
                      fontSize: `${sc.item - 1}px`,
                      color: "#15803d",
                      fontWeight: "700",
                    }}
                  >
                    {g.fridge}
                  </span>
                  <span
                    style={{
                      fontSize: `${sc.item - 1}px`,
                      color: "#1d4ed8",
                      fontWeight: "700",
                    }}
                  >
                    {g.freezer}
                  </span>
                </div>
              ))
            )}
          </div>
          <p
            style={{
              fontSize: `${sc.hint}px`,
              color: "var(--muted)",
              marginTop: `${sc.base}px`,
              lineHeight: "1.6",
            }}
          >
            {t.guideWarning}
          </p>
        </div>
      )}
    </div>
  );
}

// ── Main ──────────────────────────────────────────────────────
export default function Home() {
  const [lang, setLang] = useState("en");
  const [size, setSize] = useState("normal");
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState([]);
  const [name, setName] = useState("");
  const [inputHours, setInputHours] = useState("");
  const [inputMins, setInputMins] = useState("");
  const [zone, setZone] = useState("cooler");
  const [blink, setBlink] = useState(true);
  const [wiggle, setWiggle] = useState(false);
  const nameRef = useRef(null);

  const t = T[lang];
  const sc = SCALES[size];

  useEffect(() => {
    const id = setInterval(() => {
      setBlink(false);
      setTimeout(() => setBlink(true), 150);
    }, 3500);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const urgent = items.some((i) => {
      const ms = i.endsAt - Date.now();
      return ms > 0 && urgencyLevel(ms) !== "ok";
    });
    if (urgent && !open) {
      const id = setInterval(() => {
        setWiggle(true);
        setTimeout(() => setWiggle(false), 500);
      }, 4000);
      return () => clearInterval(id);
    }
  }, [items, open]);

  function addItem() {
    const h = parseFloat(inputHours) || 0;
    const m = parseFloat(inputMins) || 0;
    const totalMs = h * 3600000 + m * 60000;
    if (!name.trim() || totalMs <= 0) return;
    setItems((prev) => [
      ...prev,
      { id: Date.now(), name: name.trim(), zone, endsAt: Date.now() + totalMs },
    ]);
    setName("");
    setInputHours("");
    setInputMins("");
    nameRef.current?.focus();
  }

  function removeItem(id) {
    setItems((prev) => prev.filter((i) => i.id !== id));
  }

  const freezerItems = items.filter((i) => i.zone === "freezer");
  const coolerItems = items.filter((i) => i.zone === "cooler");
  const hasUrgent = items.some((i) => {
    const ms = i.endsAt - Date.now();
    return ms > 0 && urgencyLevel(ms) !== "ok";
  });

  const inp = {
    padding: `${sc.base * 0.65}px ${sc.base}px`,
    borderRadius: "12px",
    border: "2px solid var(--border)",
    background: "var(--bg)",
    color: "var(--fg)",
    fontSize: `${sc.base}px`,
    fontWeight: "600",
    fontFamily: "inherit",
    outline: "none",
    width: "100%",
  };

  const controlBtn = (active) => ({
    padding: `6px 14px`,
    borderRadius: "9px",
    border: "none",
    cursor: "pointer",
    fontFamily: "inherit",
    fontSize: `${sc.label}px`,
    fontWeight: "800",
    letterSpacing: "0.4px",
    background: active ? "var(--fridge-dark)" : "transparent",
    color: active ? "white" : "var(--muted)",
    transition: "all 0.2s",
  });

  return (
    <>
      <style>{`
        :root{--bg:#f0f9ff;--fg:#1a2a35;--card:#ffffff;--border:#c8dfe8;--muted:#7a9aaa;--item-bg:rgba(248,252,255,0.8);--fridge-body:#cce8f4;--fridge-border:#8ac4da;--fridge-dark:#5a9ab5;--freezer-bg:#dbeeff;--cooler-bg:#dcfce7;}
        @media(prefers-color-scheme:dark){:root{--bg:#0d1f28;--fg:#e8f4f8;--card:#162330;--border:#2a4a5a;--muted:#5a8a9a;--item-bg:rgba(22,40,55,0.8);--fridge-body:#1a3545;--fridge-border:#3a7090;--fridge-dark:#2a5a75;--freezer-bg:#0d2240;--cooler-bg:#0d2a1a;}}
        *{box-sizing:border-box;margin:0;padding:0;}
        body{background:var(--bg);color:var(--fg);font-family:'Nunito','Trebuchet MS',sans-serif;min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;padding:40px 16px 80px;}
        @keyframes pulseRed{0%,100%{opacity:1}50%{opacity:0.7}}
        @keyframes wiggle{0%,100%{transform:rotate(0deg)}20%{transform:rotate(-3deg)}40%{transform:rotate(3deg)}60%{transform:rotate(-2deg)}80%{transform:rotate(2deg)}}
        @keyframes fadeIn{from{opacity:0;transform:scale(0.96) translateY(10px)}to{opacity:1;transform:scale(1) translateY(0)}}
        @keyframes slideUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}
        input[type=number]::-webkit-inner-spin-button,input[type=number]::-webkit-outer-spin-button{-webkit-appearance:none;margin:0}
        input[type=number]{-moz-appearance:textfield}
      `}</style>
      <link
        href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&display=swap"
        rel="stylesheet"
      />

      {/* ── Top controls bar ── */}
      <div
        style={{
          position: "fixed",
          top: "14px",
          right: "14px",
          zIndex: 1000,
          display: "flex",
          alignItems: "center",
          gap: "8px",
        }}
      >
        {/* Font size */}
        <div
          style={{
            display: "flex",
            gap: "3px",
            background: "var(--card)",
            border: "2px solid var(--border)",
            borderRadius: "12px",
            padding: "4px",
          }}
        >
          <button
            onClick={() => setSize("small")}
            style={controlBtn(size === "small")}
          >
            A−
          </button>
          <button
            onClick={() => setSize("normal")}
            style={controlBtn(size === "normal")}
          >
            A
          </button>
          <button
            onClick={() => setSize("large")}
            style={controlBtn(size === "large")}
          >
            A+
          </button>
        </div>

        {/* Language */}
        <div
          style={{
            display: "flex",
            gap: "3px",
            background: "var(--card)",
            border: "2px solid var(--border)",
            borderRadius: "12px",
            padding: "4px",
          }}
        >
          {["en", "mn"].map((l) => (
            <button
              key={l}
              onClick={() => setLang(l)}
              style={controlBtn(lang === l)}
            >
              {l === "en" ? "ENG" : "МОН"}
            </button>
          ))}
        </div>
      </div>

      {/* ── Title ── */}
      <div
        style={{
          textAlign: "center",
          marginBottom: `${sc.base * 2}px`,
          animation: "slideUp 0.6s ease",
        }}
      >
        <h1
          style={{
            fontSize: `${sc.title}px`,
            fontWeight: "900",
            color: "var(--fridge-dark)",
            letterSpacing: "-0.5px",
            marginBottom: "8px",
          }}
        >
          {t.appTitle}
        </h1>
        <p
          style={{
            fontSize: `${sc.sub}px`,
            color: "var(--muted)",
            fontWeight: "600",
          }}
        >
          {t.appSub}
        </p>
      </div>

      {/* ── Cartoon Fridge ── */}
      <div
        onClick={() => setOpen(true)}
        style={{
          cursor: "pointer",
          animation: wiggle ? "wiggle 0.5s ease" : "slideUp 0.7s ease",
          userSelect: "none",
          marginBottom: `${sc.base * 1.8}px`,
          position: "relative",
        }}
      >
        <div
          style={{
            width: `${sc.fridge}px`,
            background: "var(--fridge-body)",
            border: "4px solid var(--fridge-border)",
            borderRadius: "22px 22px 16px 16px",
            boxShadow:
              "5px 8px 0 var(--fridge-border), inset 3px 3px 0 rgba(255,255,255,0.3)",
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
          }}
        >
          {/* Freezer */}
          <div
            style={{
              height: `${sc.fridgeTop}px`,
              background: "var(--freezer-bg)",
              borderBottom: "4px solid var(--fridge-border)",
              position: "relative",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexDirection: "column",
              gap: "6px",
            }}
          >
            <div
              style={{
                display: "flex",
                gap: `${sc.fridge * 0.1}px`,
                marginTop: "-4px",
              }}
            >
              {[0, 1].map((i) => (
                <div
                  key={i}
                  style={{
                    width: `${sc.fridge * 0.085}px`,
                    height: blink ? `${sc.fridge * 0.085}px` : "2px",
                    background: "#2a5a75",
                    borderRadius: blink ? "50%" : "2px",
                    position: "relative",
                    transition: "height 0.08s",
                  }}
                >
                  {blink && (
                    <div
                      style={{
                        position: "absolute",
                        top: "25%",
                        left: "25%",
                        width: "35%",
                        height: "35%",
                        background: "white",
                        borderRadius: "50%",
                      }}
                    />
                  )}
                </div>
              ))}
            </div>
            <div
              style={{
                width: `${sc.fridge * 0.22}px`,
                height: `${sc.fridgeTop * 0.18}px`,
                border: `3px solid #2a5a75`,
                borderTop: "none",
                borderRadius: "0 0 18px 18px",
              }}
            />
            <div
              style={{
                position: "absolute",
                bottom: "14px",
                left: `${sc.fridge * 0.11}px`,
                width: `${sc.fridge * 0.09}px`,
                height: `${sc.fridgeTop * 0.08}px`,
                background: "rgba(255,140,140,0.45)",
                borderRadius: "50%",
              }}
            />
            <div
              style={{
                position: "absolute",
                bottom: "14px",
                right: `${sc.fridge * 0.11}px`,
                width: `${sc.fridge * 0.09}px`,
                height: `${sc.fridgeTop * 0.08}px`,
                background: "rgba(255,140,140,0.45)",
                borderRadius: "50%",
              }}
            />
            <div
              style={{
                position: "absolute",
                right: `${sc.fridge * 0.085}px`,
                top: "24px",
                width: `${sc.fridge * 0.056}px`,
                height: `${sc.fridgeTop * 0.35}px`,
                background: "var(--fridge-dark)",
                borderRadius: "5px",
                border: "2px solid var(--fridge-border)",
              }}
            />
          </div>
          {/* Cooler */}
          <div
            style={{
              height: `${sc.fridgeBot}px`,
              background: "var(--cooler-bg)",
              position: "relative",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span
              style={{
                fontSize: `${sc.label}px`,
                fontWeight: "800",
                color: "var(--fridge-dark)",
                letterSpacing: "1.5px",
                opacity: 0.6,
              }}
            >
              {t.fridgeLabel}
            </span>
            <div
              style={{
                position: "absolute",
                right: `${sc.fridge * 0.085}px`,
                top: "50%",
                transform: "translateY(-50%)",
                width: `${sc.fridge * 0.056}px`,
                height: `${sc.fridgeBot * 0.35}px`,
                background: "var(--fridge-dark)",
                borderRadius: "5px",
                border: "2px solid var(--fridge-border)",
              }}
            />
          </div>
          {/* Feet */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-around",
              padding: `0 ${sc.fridge * 0.12}px`,
            }}
          >
            {[0, 1].map((i) => (
              <div
                key={i}
                style={{
                  width: `${sc.fridge * 0.12}px`,
                  height: `${sc.fridge * 0.065}px`,
                  background: "var(--fridge-dark)",
                  borderRadius: "0 0 6px 6px",
                }}
              />
            ))}
          </div>
        </div>
        {hasUrgent && (
          <div
            style={{
              position: "absolute",
              top: "-6px",
              right: "-6px",
              width: `${sc.base * 1.4}px`,
              height: `${sc.base * 1.4}px`,
              background: "#dc2626",
              borderRadius: "50%",
              border: "3px solid var(--bg)",
              animation: "pulseRed 1s infinite",
            }}
          />
        )}
      </div>

      {/* ── Spoilage Guide ── */}
      <SpoilageGuide lang={lang} sc={sc} />

      {/* ── Modal ── */}
      {open && (
        <div
          onClick={(e) => e.target === e.currentTarget && setOpen(false)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.42)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "16px",
            zIndex: 999,
          }}
        >
          <div
            style={{
              background: "var(--card)",
              border: "2px solid var(--border)",
              borderRadius: "20px",
              width: "100%",
              maxWidth: "640px",
              maxHeight: "88vh",
              overflowY: "auto",
              animation: "fadeIn 0.25s ease",
              boxShadow: "0 20px 60px rgba(0,0,0,0.28)",
            }}
          >
            {/* Header */}
            <div
              style={{
                padding: `${sc.base}px ${sc.base * 1.3}px`,
                borderBottom: "2px solid var(--border)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div
                style={{ display: "flex", alignItems: "center", gap: "10px" }}
              >
                <span style={{ fontSize: `${sc.base * 1.5}px` }}>🧊</span>
                <span
                  style={{
                    fontSize: `${sc.base * 1.2}px`,
                    fontWeight: "800",
                    color: "var(--fg)",
                  }}
                >
                  {t.myFridge}
                </span>
              </div>
              <button
                onClick={() => setOpen(false)}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  fontSize: `${sc.base * 1.5}px`,
                  color: "var(--muted)",
                  lineHeight: 1,
                  fontFamily: "inherit",
                  padding: "4px",
                }}
              >
                ×
              </button>
            </div>

            {/* Zones */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                borderBottom: "2px solid var(--border)",
              }}
            >
              <div style={{ borderRight: "2px solid var(--border)" }}>
                <ZonePanel
                  title={t.freezer}
                  icon="❄️"
                  color="var(--freezer-bg)"
                  items={freezerItems}
                  onRemove={removeItem}
                  lang={lang}
                  sc={sc}
                />
              </div>
              <ZonePanel
                title={t.cooler}
                icon="🥦"
                color="var(--cooler-bg)"
                items={coolerItems}
                onRemove={removeItem}
                lang={lang}
                sc={sc}
              />
            </div>

            {/* Add item */}
            <div style={{ padding: `${sc.base}px ${sc.base * 1.3}px` }}>
              <p
                style={{
                  fontSize: `${sc.label}px`,
                  fontWeight: "800",
                  letterSpacing: "1px",
                  color: "var(--muted)",
                  marginBottom: `${sc.base * 0.8}px`,
                }}
              >
                {t.addItem}
              </p>
              <input
                ref={nameRef}
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && addItem()}
                placeholder={t.itemPlaceholder}
                style={{ ...inp, marginBottom: `${sc.base * 0.7}px` }}
              />

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr 130px auto",
                  gap: "10px",
                  alignItems: "center",
                }}
              >
                <div style={{ position: "relative" }}>
                  <input
                    type="number"
                    value={inputHours}
                    onChange={(e) => setInputHours(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && addItem()}
                    placeholder="0"
                    min="0"
                    style={inp}
                  />
                  <span
                    style={{
                      position: "absolute",
                      right: "10px",
                      top: "50%",
                      transform: "translateY(-50%)",
                      fontSize: `${sc.hint}px`,
                      fontWeight: "700",
                      color: "var(--muted)",
                      pointerEvents: "none",
                    }}
                  >
                    {t.hrs}
                  </span>
                </div>
                <div style={{ position: "relative" }}>
                  <input
                    type="number"
                    value={inputMins}
                    onChange={(e) => setInputMins(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && addItem()}
                    placeholder="0"
                    min="0"
                    max="59"
                    style={inp}
                  />
                  <span
                    style={{
                      position: "absolute",
                      right: "10px",
                      top: "50%",
                      transform: "translateY(-50%)",
                      fontSize: `${sc.hint}px`,
                      fontWeight: "700",
                      color: "var(--muted)",
                      pointerEvents: "none",
                    }}
                  >
                    {t.min}
                  </span>
                </div>
                <select
                  value={zone}
                  onChange={(e) => setZone(e.target.value)}
                  style={{ ...inp, cursor: "pointer" }}
                >
                  <option value="cooler">{t.coolerOpt}</option>
                  <option value="freezer">{t.freezerOpt}</option>
                </select>
                <button
                  onClick={addItem}
                  style={{
                    padding: `${sc.base * 0.65}px ${sc.base * 1.2}px`,
                    borderRadius: "12px",
                    border: "none",
                    background: "var(--fridge-dark)",
                    color: "white",
                    fontSize: `${sc.base}px`,
                    fontWeight: "800",
                    cursor: "pointer",
                    fontFamily: "inherit",
                    whiteSpace: "nowrap",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.8")}
                  onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
                >
                  {t.addBtn}
                </button>
              </div>

              <p
                style={{
                  fontSize: `${sc.hint}px`,
                  color: "var(--muted)",
                  marginTop: `${sc.base * 0.7}px`,
                  lineHeight: "1.6",
                }}
              >
                {t.addHint}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
