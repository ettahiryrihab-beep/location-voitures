import { useId } from "react";

const BEIGE = "#E9DDBB";

// 4 silhouettes (vue de profil, face à droite)
const MODELS = {
  porsche: {
    body: "M52 196C50 178 62 168 84 164L112 158C128 120 170 100 236 94C300 88 360 92 404 112C436 126 470 138 520 146C548 150 560 162 560 182L560 196Z",
    glass: "M170 130C196 110 244 102 296 102C340 104 372 112 396 130Z",
    belt: "M70 170C200 160 380 152 548 160",
    wheels: [150, 460],
    lamp: [528, 152],
  },
  coupe: {
    body: "M44 198C42 184 58 176 86 172L150 164C190 128 250 112 320 110C380 108 420 120 452 138L516 150C548 156 560 168 560 190L560 198Z",
    glass: "M196 142C230 122 280 118 330 120C366 122 392 132 414 146Z",
    belt: "M60 176C200 166 380 156 548 166",
    wheels: [150, 462],
    lamp: [530, 156],
  },
  suv: {
    body: "M48 200L48 160C48 148 58 142 74 140L120 132L168 84C178 72 196 68 214 68L388 68C410 68 424 74 436 88L470 128L522 138C546 142 558 154 558 172L558 200Z",
    glass: "M180 124L206 86C210 80 218 78 226 78L384 78C394 78 402 82 408 90L436 124Z",
    belt: "M64 140L520 138",
    wheels: [150, 456],
    lamp: [528, 146],
  },
  sedan: {
    body: "M44 198C44 180 58 170 80 166L132 158C170 118 230 104 300 102C350 100 392 108 420 124L486 142C530 150 556 160 558 182L558 198Z",
    glass: "M176 134C208 116 256 110 304 110C344 110 376 116 400 130Z",
    belt: "M64 168C200 158 380 150 540 160",
    wheels: [148, 466],
    lamp: [526, 152],
  },
};

function pickModel(name = "", category) {
  if (name.toLowerCase().includes("porsche")) return "porsche";
  if (category === "SUV") return "suv";
  if (category === "Berline") return "sedan";
  return "coupe";
}

function Wheel({ cx }) {
  return (
    <g transform={`translate(${cx} 196)`}>
      <circle r="46" fill="#070504" />
      <circle r="37" fill="#0f0c0b" stroke="#2a2420" strokeWidth="2" />
      <circle r="25" fill="#171210" stroke={BEIGE} strokeWidth="2.5" />
      {[0, 72, 144, 216, 288].map((a) => (
        <line key={a} y1="-22" y2="-6" stroke={BEIGE} strokeWidth="3" strokeLinecap="round" transform={`rotate(${a})`} />
      ))}
      <circle r="5" fill={BEIGE} />
    </g>
  );
}

// Voiture dessinée en SVG, noir + beige. Pas besoin de photo.
export default function CarArt({ name, category, className = "" }) {
  const uid = useId().replace(/:/g, "");
  const m = MODELS[pickModel(name, category)];

  return (
    <svg viewBox="0 0 600 260" className={className} role="img" aria-label={name || "Voiture"}>
      <defs>
        <linearGradient id={`b${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8a7a66" />
          <stop offset="0.45" stopColor="#3a3029" />
          <stop offset="1" stopColor="#0d0a08" />
        </linearGradient>
        <linearGradient id={`g${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={BEIGE} stopOpacity="0.55" />
          <stop offset="1" stopColor={BEIGE} stopOpacity="0.12" />
        </linearGradient>
        <radialGradient id={`l${uid}`}>
          <stop offset="0" stopColor={BEIGE} stopOpacity="0.8" />
          <stop offset="1" stopColor={BEIGE} stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx="300" cy="238" rx="255" ry="11" fill="#000" opacity="0.7" />
      <ellipse cx="300" cy="238" rx="200" ry="3" fill={BEIGE} opacity="0.18" />

      <path d={m.body} fill={`url(#b${uid})`} stroke={BEIGE} strokeWidth="2.4" strokeLinejoin="round" />
      <path d={m.glass} fill={`url(#g${uid})`} />
      <path d={m.belt} stroke={BEIGE} strokeWidth="1.5" opacity="0.55" fill="none" />

      {m.wheels.map((x) => <Wheel key={x} cx={x} />)}

      <circle cx={m.lamp[0] + 14} cy={m.lamp[1] + 3} r="22" fill={`url(#l${uid})`} />
      <rect x={m.lamp[0]} y={m.lamp[1]} width="28" height="6" rx="3" fill={BEIGE} />
      <rect x="46" y={m.lamp[1] + 4} width="14" height="5" rx="2.5" fill={BEIGE} opacity="0.5" />
    </svg>
  );
}