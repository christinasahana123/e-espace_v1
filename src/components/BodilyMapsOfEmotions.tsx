import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export type EmotionId =
  | "anger"
  | "fear"
  | "disgust"
  | "happiness"
  | "sadness"
  | "surprise"
  | "neutral"
  | "anxiety"
  | "love"
  | "depression"
  | "contempt"
  | "pride"
  | "shame"
  | "envy";

interface ZoneStyle {
  color: string;
  opacity: number;
  scale?: number;
}

interface EmotionConfig {
  id: EmotionId;
  label: string;
  accent: string;
  summary: string;
  zones: {
    head: ZoneStyle;
    face: ZoneStyle;
    throat: ZoneStyle;
    upperChest: ZoneStyle;
    heart: ZoneStyle;
    stomach: ZoneStyle;
    hips: ZoneStyle;
    upperArms: ZoneStyle;
    forearms: ZoneStyle;
    hands: ZoneStyle;
    thighs: ZoneStyle;
    lowerLegs: ZoneStyle;
  };
}

// Thermal color palette matching the Nummenmaa et al. bodily maps research
const C_WHITE_YELLOW = "#fef9c3";
const C_BRIGHT_YELLOW = "#fde047";
const C_AMBER = "#f59e0b";
const C_ORANGE = "#f97316";
const C_RED_ORANGE = "#ea580c";
const C_RED = "#dc2626";
const C_DARK_RED = "#991b1b";
const C_DARK_BLUE = "#1d4ed8";
const C_BLUE = "#2563eb";
const C_CYAN_BLUE = "#0284c7";
const C_CYAN = "#38bdf8";
const C_OFF: ZoneStyle = { color: "#0b0d12", opacity: 0, scale: 0.9 };

const EMOTIONS: EmotionConfig[] = [
  {
    id: "anger",
    label: "Anger",
    accent: "#f97316",
    summary: "Intense heat surging through the head, chest, upper arms, and clenched fists.",
    zones: {
      head: { color: C_BRIGHT_YELLOW, opacity: 0.92, scale: 1.05 },
      face: { color: C_AMBER, opacity: 0.9, scale: 1.05 },
      throat: { color: C_ORANGE, opacity: 0.85, scale: 1 },
      upperChest: { color: C_BRIGHT_YELLOW, opacity: 0.92, scale: 1.08 },
      heart: { color: C_AMBER, opacity: 0.95, scale: 1.1 },
      stomach: { color: C_RED, opacity: 0.72, scale: 1 },
      hips: { color: C_DARK_RED, opacity: 0.25, scale: 0.95 },
      upperArms: { color: C_ORANGE, opacity: 0.88, scale: 1.05 },
      forearms: { color: C_RED_ORANGE, opacity: 0.82, scale: 1.02 },
      hands: { color: C_BRIGHT_YELLOW, opacity: 0.95, scale: 1.12 },
      thighs: C_OFF,
      lowerLegs: { color: C_DARK_RED, opacity: 0.22, scale: 0.95 },
    },
  },
  {
    id: "fear",
    label: "Fear",
    accent: "#f59e0b",
    summary: "Sharp activation in the upper chest and heart, with muted heat in the head.",
    zones: {
      head: { color: C_DARK_RED, opacity: 0.65, scale: 0.98 },
      face: { color: C_RED, opacity: 0.55, scale: 0.95 },
      throat: { color: C_RED_ORANGE, opacity: 0.72, scale: 1 },
      upperChest: { color: C_ORANGE, opacity: 0.9, scale: 1.06 },
      heart: { color: C_BRIGHT_YELLOW, opacity: 0.95, scale: 1.12 },
      stomach: { color: C_RED, opacity: 0.58, scale: 0.96 },
      hips: C_OFF,
      upperArms: { color: C_DARK_RED, opacity: 0.22, scale: 0.92 },
      forearms: C_OFF,
      hands: C_OFF,
      thighs: C_OFF,
      lowerLegs: C_OFF,
    },
  },
  {
    id: "disgust",
    label: "Disgust",
    accent: "#ea580c",
    summary: "Concentrated activation around the face, throat, and stomach/gut.",
    zones: {
      head: { color: C_ORANGE, opacity: 0.88, scale: 1.04 },
      face: { color: C_AMBER, opacity: 0.92, scale: 1.06 },
      throat: { color: C_BRIGHT_YELLOW, opacity: 0.9, scale: 1.08 },
      upperChest: { color: C_DARK_RED, opacity: 0.68, scale: 1 },
      heart: { color: C_RED, opacity: 0.6, scale: 0.98 },
      stomach: { color: C_ORANGE, opacity: 0.9, scale: 1.1 },
      hips: { color: C_DARK_RED, opacity: 0.35, scale: 0.95 },
      upperArms: C_OFF,
      forearms: C_OFF,
      hands: C_OFF,
      thighs: C_OFF,
      lowerLegs: C_OFF,
    },
  },
  {
    id: "happiness",
    label: "Happiness",
    accent: "#fde047",
    summary: "Expansive full-body warmth—brightest in the head and chest, radiating to all limbs.",
    zones: {
      head: { color: C_WHITE_YELLOW, opacity: 0.98, scale: 1.08 },
      face: { color: C_BRIGHT_YELLOW, opacity: 0.95, scale: 1.06 },
      throat: { color: C_AMBER, opacity: 0.9, scale: 1.04 },
      upperChest: { color: C_BRIGHT_YELLOW, opacity: 0.96, scale: 1.12 },
      heart: { color: C_WHITE_YELLOW, opacity: 0.98, scale: 1.14 },
      stomach: { color: C_ORANGE, opacity: 0.88, scale: 1.08 },
      hips: { color: C_RED_ORANGE, opacity: 0.8, scale: 1.04 },
      upperArms: { color: C_ORANGE, opacity: 0.86, scale: 1.05 },
      forearms: { color: C_RED_ORANGE, opacity: 0.82, scale: 1.04 },
      hands: { color: C_AMBER, opacity: 0.84, scale: 1.05 },
      thighs: { color: C_RED_ORANGE, opacity: 0.78, scale: 1.04 },
      lowerLegs: { color: C_RED, opacity: 0.75, scale: 1.02 },
    },
  },
  {
    id: "sadness",
    label: "Sadness",
    accent: "#38bdf8",
    summary: "Faint heaviness in the chest and head, with cool deactivation across arms and legs.",
    zones: {
      head: { color: C_DARK_RED, opacity: 0.55, scale: 0.98 },
      face: { color: C_RED, opacity: 0.45, scale: 0.95 },
      throat: { color: C_DARK_RED, opacity: 0.48, scale: 0.95 },
      upperChest: { color: C_RED, opacity: 0.65, scale: 1 },
      heart: { color: C_RED, opacity: 0.7, scale: 1.02 },
      stomach: { color: C_DARK_RED, opacity: 0.35, scale: 0.95 },
      hips: { color: C_DARK_BLUE, opacity: 0.55, scale: 1 },
      upperArms: { color: C_BLUE, opacity: 0.72, scale: 1 },
      forearms: { color: C_CYAN_BLUE, opacity: 0.78, scale: 1.02 },
      hands: { color: C_CYAN, opacity: 0.75, scale: 1.04 },
      thighs: { color: C_BLUE, opacity: 0.76, scale: 1.04 },
      lowerLegs: { color: C_CYAN_BLUE, opacity: 0.82, scale: 1.05 },
    },
  },
  {
    id: "surprise",
    label: "Surprise",
    accent: "#ef4444",
    summary: "Sudden warm activation in the head and upper chest, with a neutral lower body.",
    zones: {
      head: { color: C_ORANGE, opacity: 0.88, scale: 1.04 },
      face: { color: C_RED_ORANGE, opacity: 0.85, scale: 1.04 },
      throat: { color: C_RED, opacity: 0.72, scale: 1 },
      upperChest: { color: C_RED_ORANGE, opacity: 0.88, scale: 1.08 },
      heart: { color: C_RED, opacity: 0.85, scale: 1.06 },
      stomach: { color: C_DARK_RED, opacity: 0.25, scale: 0.92 },
      hips: C_OFF,
      upperArms: C_OFF,
      forearms: C_OFF,
      hands: C_OFF,
      thighs: { color: C_DARK_BLUE, opacity: 0.22, scale: 0.95 },
      lowerLegs: { color: C_DARK_BLUE, opacity: 0.28, scale: 0.95 },
    },
  },
  {
    id: "neutral",
    label: "Neutral",
    accent: "#60a5fa",
    summary: "Calm baseline state—mostly dark with only a faint, quiet tint across the chest and arms.",
    zones: {
      head: C_OFF,
      face: C_OFF,
      throat: C_OFF,
      upperChest: { color: C_DARK_BLUE, opacity: 0.22, scale: 1 },
      heart: { color: C_DARK_BLUE, opacity: 0.18, scale: 0.98 },
      stomach: { color: C_DARK_BLUE, opacity: 0.14, scale: 0.96 },
      hips: C_OFF,
      upperArms: { color: C_DARK_BLUE, opacity: 0.22, scale: 1 },
      forearms: { color: C_DARK_BLUE, opacity: 0.2, scale: 0.98 },
      hands: C_OFF,
      thighs: { color: C_DARK_BLUE, opacity: 0.15, scale: 0.95 },
      lowerLegs: C_OFF,
    },
  },
  {
    id: "anxiety",
    label: "Anxiety",
    accent: "#facc15",
    summary: "Intense yellow tension centered in the chest, dark red head, and cool deactivation in the legs.",
    zones: {
      head: { color: C_DARK_RED, opacity: 0.7, scale: 1 },
      face: { color: C_RED, opacity: 0.55, scale: 0.98 },
      throat: { color: C_RED, opacity: 0.65, scale: 1 },
      upperChest: { color: C_AMBER, opacity: 0.94, scale: 1.1 },
      heart: { color: C_BRIGHT_YELLOW, opacity: 0.98, scale: 1.15 },
      stomach: { color: C_ORANGE, opacity: 0.78, scale: 1.04 },
      hips: { color: C_DARK_BLUE, opacity: 0.35, scale: 0.98 },
      upperArms: { color: C_DARK_BLUE, opacity: 0.32, scale: 0.96 },
      forearms: { color: C_DARK_BLUE, opacity: 0.25, scale: 0.95 },
      hands: C_OFF,
      thighs: { color: C_DARK_BLUE, opacity: 0.58, scale: 1.02 },
      lowerLegs: { color: C_BLUE, opacity: 0.65, scale: 1.04 },
    },
  },
  {
    id: "love",
    label: "Love",
    accent: "#fde047",
    summary: "Strong, radiant yellow-white glow from head through chest, stomach, and hips, with warm arms.",
    zones: {
      head: { color: C_BRIGHT_YELLOW, opacity: 0.95, scale: 1.06 },
      face: { color: C_AMBER, opacity: 0.92, scale: 1.05 },
      throat: { color: C_AMBER, opacity: 0.9, scale: 1.04 },
      upperChest: { color: C_WHITE_YELLOW, opacity: 0.98, scale: 1.14 },
      heart: { color: C_WHITE_YELLOW, opacity: 1, scale: 1.16 },
      stomach: { color: C_BRIGHT_YELLOW, opacity: 0.95, scale: 1.12 },
      hips: { color: C_AMBER, opacity: 0.88, scale: 1.08 },
      upperArms: { color: C_RED_ORANGE, opacity: 0.84, scale: 1.05 },
      forearms: { color: C_RED, opacity: 0.75, scale: 1.02 },
      hands: { color: C_RED, opacity: 0.68, scale: 1 },
      thighs: { color: C_DARK_RED, opacity: 0.42, scale: 0.98 },
      lowerLegs: C_OFF,
    },
  },
  {
    id: "depression",
    label: "Depression",
    accent: "#0284c7",
    summary: "Deep deactivation—cool blue and cyan across the head, arms, and legs with an empty core.",
    zones: {
      head: { color: C_DARK_BLUE, opacity: 0.78, scale: 1.02 },
      face: { color: C_BLUE, opacity: 0.7, scale: 1 },
      throat: { color: C_DARK_BLUE, opacity: 0.45, scale: 0.96 },
      upperChest: C_OFF,
      heart: C_OFF,
      stomach: { color: C_DARK_BLUE, opacity: 0.3, scale: 0.96 },
      hips: { color: C_BLUE, opacity: 0.72, scale: 1.04 },
      upperArms: { color: C_BLUE, opacity: 0.8, scale: 1.04 },
      forearms: { color: C_CYAN_BLUE, opacity: 0.86, scale: 1.05 },
      hands: { color: C_CYAN, opacity: 0.88, scale: 1.06 },
      thighs: { color: C_CYAN_BLUE, opacity: 0.86, scale: 1.06 },
      lowerLegs: { color: C_CYAN, opacity: 0.92, scale: 1.08 },
    },
  },
  {
    id: "contempt",
    label: "Contempt",
    accent: "#f97316",
    summary: "Warm activation concentrated in the head and face, faint chest heat, and cool hips.",
    zones: {
      head: { color: C_ORANGE, opacity: 0.9, scale: 1.04 },
      face: { color: C_AMBER, opacity: 0.92, scale: 1.05 },
      throat: { color: C_DARK_RED, opacity: 0.45, scale: 0.96 },
      upperChest: { color: C_DARK_RED, opacity: 0.45, scale: 0.96 },
      heart: { color: C_DARK_RED, opacity: 0.35, scale: 0.95 },
      stomach: C_OFF,
      hips: { color: C_DARK_BLUE, opacity: 0.45, scale: 1 },
      upperArms: C_OFF,
      forearms: C_OFF,
      hands: C_OFF,
      thighs: { color: C_DARK_BLUE, opacity: 0.38, scale: 0.98 },
      lowerLegs: C_OFF,
    },
  },
  {
    id: "pride",
    label: "Pride",
    accent: "#fbbf24",
    summary: "Bright yellow-orange expansion across the head, face, and upper chest into the upper arms.",
    zones: {
      head: { color: C_BRIGHT_YELLOW, opacity: 0.95, scale: 1.06 },
      face: { color: C_AMBER, opacity: 0.94, scale: 1.06 },
      throat: { color: C_AMBER, opacity: 0.88, scale: 1.04 },
      upperChest: { color: C_BRIGHT_YELLOW, opacity: 0.95, scale: 1.12 },
      heart: { color: C_AMBER, opacity: 0.92, scale: 1.1 },
      stomach: { color: C_DARK_RED, opacity: 0.32, scale: 0.96 },
      hips: C_OFF,
      upperArms: { color: C_RED_ORANGE, opacity: 0.8, scale: 1.04 },
      forearms: { color: C_DARK_RED, opacity: 0.35, scale: 0.95 },
      hands: C_OFF,
      thighs: C_OFF,
      lowerLegs: C_OFF,
    },
  },
  {
    id: "shame",
    label: "Shame",
    accent: "#fb923c",
    summary: "Warm blushing in the face and head, dim red chest, and cool deactivation in the limbs.",
    zones: {
      head: { color: C_ORANGE, opacity: 0.92, scale: 1.05 },
      face: { color: C_AMBER, opacity: 0.94, scale: 1.06 },
      throat: { color: C_RED, opacity: 0.65, scale: 1 },
      upperChest: { color: C_DARK_RED, opacity: 0.68, scale: 1.02 },
      heart: { color: C_RED, opacity: 0.6, scale: 1 },
      stomach: { color: C_DARK_RED, opacity: 0.38, scale: 0.96 },
      hips: { color: C_DARK_BLUE, opacity: 0.45, scale: 1 },
      upperArms: { color: C_DARK_BLUE, opacity: 0.45, scale: 0.98 },
      forearms: { color: C_BLUE, opacity: 0.52, scale: 1 },
      hands: { color: C_CYAN_BLUE, opacity: 0.58, scale: 1.02 },
      thighs: { color: C_DARK_BLUE, opacity: 0.55, scale: 1.02 },
      lowerLegs: { color: C_BLUE, opacity: 0.62, scale: 1.04 },
    },
  },
  {
    id: "envy",
    label: "Envy",
    accent: "#dc2626",
    summary: "Red-orange tension focused in the head and upper chest, with a dark torso and lower body.",
    zones: {
      head: { color: C_RED_ORANGE, opacity: 0.9, scale: 1.04 },
      face: { color: C_RED, opacity: 0.88, scale: 1.04 },
      throat: { color: C_DARK_RED, opacity: 0.62, scale: 1 },
      upperChest: { color: C_RED, opacity: 0.78, scale: 1.05 },
      heart: { color: C_DARK_RED, opacity: 0.68, scale: 1.02 },
      stomach: C_OFF,
      hips: C_OFF,
      upperArms: C_OFF,
      forearms: C_OFF,
      hands: C_OFF,
      thighs: { color: C_DARK_BLUE, opacity: 0.2, scale: 0.95 },
      lowerLegs: { color: C_DARK_BLUE, opacity: 0.2, scale: 0.95 },
    },
  },
];

// Clean, symmetric front-facing human silhouette (viewBox 0 0 200 440)
const BODY_SILHOUETTE_PATH = `
  M 100 14
  C 112 14, 120 24, 120 38
  C 120 49, 114 58, 109 62
  L 109 73
  C 120 75, 134 79, 141 88
  C 146 95, 149 122, 152 152
  C 155 180, 158 205, 160 222
  C 161 230, 158 238, 152 238
  C 147 238, 145 231, 144 222
  C 142 204, 138 176, 134 148
  L 132 130
  C 130 150, 128 172, 130 194
  C 132 212, 134 228, 131 246
  C 128 282, 125 330, 122 372
  C 121 392, 123 406, 126 416
  C 127 422, 121 426, 114 426
  C 108 426, 106 420, 106 410
  C 105 376, 104 316, 102 254
  L 100 242
  L 98 254
  C 96 316, 95 376, 94 410
  C 94 420, 92 426, 86 426
  C 79 426, 73 422, 74 416
  C 77 406, 79 392, 78 372
  C 75 330, 72 282, 69 246
  C 66 228, 68 212, 70 194
  C 72 172, 70 150, 68 130
  L 66 148
  C 62 176, 58 204, 56 222
  C 55 231, 53 238, 48 238
  C 42 238, 39 230, 40 222
  C 42 205, 45 180, 48 152
  C 51 122, 54 95, 59 88
  C 66 79, 80 75, 91 73
  L 91 62
  C 86 58, 80 49, 80 38
  C 80 24, 88 14, 100 14
  Z
`;

const zoneTransition = {
  duration: 0.75,
  ease: [0.22, 1, 0.36, 1] as const,
};

export const BodilyMapsOfEmotions = () => {
  const [selectedId, setSelectedId] = useState<EmotionId>("neutral");
  const active = EMOTIONS.find((e) => e.id === selectedId) ?? EMOTIONS[6];

  return (
    <section
      className="relative w-full py-16 md:py-24 px-4 md:px-8 overflow-hidden select-none"
      style={{ backgroundColor: "#0b0d12" }}
      aria-label="Bodily Maps of Emotions Interactive Visualization"
    >
      {/* Subtle ambient background glow matching active emotion */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[32rem] h-[32rem] rounded-full blur-[150px] pointer-events-none"
        animate={{ backgroundColor: active.accent, opacity: selectedId === "neutral" ? 0.05 : 0.11 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Heading */}
        <div className="text-center mb-8 md:mb-10">
          <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-emerald-400/90 block mb-2">
            Bodily Maps of Emotions
          </span>
          <h2 className="font-display text-2xl md:text-4xl font-semibold text-white tracking-tight text-balance">
            Where Do You Feel It?
          </h2>
          <p className="text-white/55 text-xs md:text-sm mt-2 max-w-lg mx-auto">
            Select an emotion to explore how physical sensations activate or quiet across the body.
          </p>
        </div>

        {/* Main Visualization Row: Orbit/Body + Right Thermal Legend */}
        <div className="relative flex items-center justify-center">
          {/* Desktop Radial Orbit Stage (hidden on mobile) */}
          <div className="hidden md:block relative w-full max-w-[780px] h-[540px] mx-auto">
            {/* 14 Emotion Nodes in a balanced elliptical orbit */}
            {EMOTIONS.map((emotion, index) => {
              const total = EMOTIONS.length;
              // Start from top (-90 deg) and distribute evenly clockwise
              const angle = (index / total) * Math.PI * 2 - Math.PI / 2;
              const rx = 38; // horizontal radius %
              const ry = 43; // vertical radius %
              const left = 50 + rx * Math.cos(angle);
              const top = 50 + ry * Math.sin(angle);
              const isSelected = emotion.id === selectedId;

              return (
                <motion.button
                  key={emotion.id}
                  type="button"
                  onClick={() => setSelectedId(emotion.id)}
                  style={{
                    left: `${left}%`,
                    top: `${top}%`,
                    borderColor: isSelected ? emotion.accent : "rgba(255,255,255,0.12)",
                    boxShadow: isSelected
                      ? `0 0 18px ${emotion.accent}55, inset 0 0 10px ${emotion.accent}22`
                      : "none",
                  }}
                  whileHover={{ scale: 1.07 }}
                  whileTap={{ scale: 0.96 }}
                  animate={{
                    backgroundColor: isSelected ? "rgba(255,255,255,0.1)" : "rgba(255,255,255,0.03)",
                    color: isSelected ? "#ffffff" : "rgba(255,255,255,0.68)",
                  }}
                  transition={{ duration: 0.25 }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 px-3.5 py-1.5 rounded-full border text-xs font-medium tracking-wide backdrop-blur-md cursor-pointer whitespace-nowrap z-20"
                >
                  <span
                    className="inline-block w-1.5 h-1.5 rounded-full mr-1.5 align-middle"
                    style={{
                      backgroundColor: emotion.accent,
                      opacity: isSelected ? 1 : 0.65,
                    }}
                  />
                  {emotion.label}
                </motion.button>
              );
            })}

            {/* Centerpiece Human Silhouette SVG */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <BodyHeatmapSVG active={active} className="h-[400px] w-auto" />
            </div>
          </div>

          {/* Mobile Centerpiece Body + Slim Legend Side-by-Side */}
          <div className="flex md:hidden items-center justify-center gap-4 w-full py-2">
            <BodyHeatmapSVG active={active} className="h-[320px] w-auto" />
            <ThermalLegend compact />
          </div>

          {/* Desktop Far-Right Thermal Legend */}
          <div className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2">
            <ThermalLegend />
          </div>
        </div>

        {/* Info Label Beneath Body */}
        <div className="mt-4 md:mt-2 text-center min-h-[56px] flex flex-col items-center justify-center px-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.3 }}
              className="max-w-xl"
            >
              <div className="inline-flex items-center gap-2 mb-1">
                <span
                  className="w-2.5 h-2.5 rounded-full"
                  style={{
                    backgroundColor: active.accent,
                    boxShadow: `0 0 10px ${active.accent}`,
                  }}
                />
                <span className="font-display text-base md:text-lg font-semibold text-white">
                  {active.label}
                </span>
              </div>
              <p className="text-xs md:text-sm text-white/65 leading-relaxed">
                {active.summary}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Mobile Scrollable / Wrapped Emotion Chip Grid */}
        <div className="md:hidden mt-6">
          <div className="flex gap-2 overflow-x-auto pb-2 px-1 no-scrollbar snap-x">
            {EMOTIONS.map((emotion) => {
              const isSelected = emotion.id === selectedId;
              return (
                <button
                  key={emotion.id}
                  type="button"
                  onClick={() => setSelectedId(emotion.id)}
                  style={{
                    borderColor: isSelected ? emotion.accent : "rgba(255,255,255,0.14)",
                    boxShadow: isSelected ? `0 0 14px ${emotion.accent}55` : "none",
                    backgroundColor: isSelected ? "rgba(255,255,255,0.1)" : "rgba(255,255,255,0.03)",
                  }}
                  className="shrink-0 snap-center px-3.5 py-2 rounded-full border text-xs font-medium text-white/90 flex items-center gap-1.5 transition-all"
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ backgroundColor: emotion.accent }}
                  />
                  {emotion.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

interface BodyHeatmapSVGProps {
  active: EmotionConfig;
  className?: string;
}

const BodyHeatmapSVG = ({ active, className }: BodyHeatmapSVGProps) => {
  const z = active.zones;

  return (
    <svg
      viewBox="0 0 200 440"
      className={className}
      role="img"
      aria-label={`Bodily thermal map for ${active.label}`}
    >
      <defs>
        <clipPath id="bodily-map-clip">
          <path d={BODY_SILHOUETTE_PATH} />
        </clipPath>
        <filter id="thermal-blur" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="13" />
        </filter>
      </defs>

      {/* Base dark silhouette */}
      <path d={BODY_SILHOUETTE_PATH} fill="#07090d" />

      {/* Clipped & blurred thermal heatmap layers */}
      <g clipPath="url(#bodily-map-clip)">
        <motion.g
          filter="url(#thermal-blur)"
          animate={{
            opacity: [0.88, 1, 0.88],
            scale: [0.992, 1.012, 0.992],
          }}
          transition={{
            duration: 3.8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{ transformOrigin: "100px 210px" }}
        >
          {/* Head */}
          <motion.ellipse
            cx={100}
            cy={34}
            rx={22}
            ry={24}
            animate={{ fill: z.head.color, opacity: z.head.opacity, scale: z.head.scale ?? 1 }}
            transition={zoneTransition}
            style={{ transformOrigin: "100px 34px" }}
          />
          {/* Face */}
          <motion.ellipse
            cx={100}
            cy={40}
            rx={17}
            ry={16}
            animate={{ fill: z.face.color, opacity: z.face.opacity, scale: z.face.scale ?? 1 }}
            transition={zoneTransition}
            style={{ transformOrigin: "100px 40px" }}
          />
          {/* Throat / Neck */}
          <motion.ellipse
            cx={100}
            cy={72}
            rx={18}
            ry={14}
            animate={{ fill: z.throat.color, opacity: z.throat.opacity, scale: z.throat.scale ?? 1 }}
            transition={zoneTransition}
            style={{ transformOrigin: "100px 72px" }}
          />
          {/* Upper Chest */}
          <motion.ellipse
            cx={100}
            cy={110}
            rx={34}
            ry={28}
            animate={{ fill: z.upperChest.color, opacity: z.upperChest.opacity, scale: z.upperChest.scale ?? 1 }}
            transition={zoneTransition}
            style={{ transformOrigin: "100px 110px" }}
          />
          {/* Heart / Center Chest */}
          <motion.ellipse
            cx={100}
            cy={118}
            rx={24}
            ry={24}
            animate={{ fill: z.heart.color, opacity: z.heart.opacity, scale: z.heart.scale ?? 1 }}
            transition={zoneTransition}
            style={{ transformOrigin: "100px 118px" }}
          />
          {/* Stomach / Gut */}
          <motion.ellipse
            cx={100}
            cy={172}
            rx={30}
            ry={32}
            animate={{ fill: z.stomach.color, opacity: z.stomach.opacity, scale: z.stomach.scale ?? 1 }}
            transition={zoneTransition}
            style={{ transformOrigin: "100px 172px" }}
          />
          {/* Hips / Pelvis */}
          <motion.ellipse
            cx={100}
            cy={220}
            rx={34}
            ry={26}
            animate={{ fill: z.hips.color, opacity: z.hips.opacity, scale: z.hips.scale ?? 1 }}
            transition={zoneTransition}
            style={{ transformOrigin: "100px 220px" }}
          />

          {/* Left & Right Upper Arms */}
          <motion.ellipse
            cx={56}
            cy={118}
            rx={15}
            ry={34}
            animate={{ fill: z.upperArms.color, opacity: z.upperArms.opacity, scale: z.upperArms.scale ?? 1 }}
            transition={zoneTransition}
            style={{ transformOrigin: "56px 118px" }}
          />
          <motion.ellipse
            cx={144}
            cy={118}
            rx={15}
            ry={34}
            animate={{ fill: z.upperArms.color, opacity: z.upperArms.opacity, scale: z.upperArms.scale ?? 1 }}
            transition={zoneTransition}
            style={{ transformOrigin: "144px 118px" }}
          />

          {/* Left & Right Forearms */}
          <motion.ellipse
            cx={49}
            cy={178}
            rx={13}
            ry={34}
            animate={{ fill: z.forearms.color, opacity: z.forearms.opacity, scale: z.forearms.scale ?? 1 }}
            transition={zoneTransition}
            style={{ transformOrigin: "49px 178px" }}
          />
          <motion.ellipse
            cx={151}
            cy={178}
            rx={13}
            ry={34}
            animate={{ fill: z.forearms.color, opacity: z.forearms.opacity, scale: z.forearms.scale ?? 1 }}
            transition={zoneTransition}
            style={{ transformOrigin: "151px 178px" }}
          />

          {/* Left & Right Hands / Fists */}
          <motion.circle
            cx={48}
            cy={224}
            r={14}
            animate={{ fill: z.hands.color, opacity: z.hands.opacity, scale: z.hands.scale ?? 1 }}
            transition={zoneTransition}
            style={{ transformOrigin: "48px 224px" }}
          />
          <motion.circle
            cx={152}
            cy={224}
            r={14}
            animate={{ fill: z.hands.color, opacity: z.hands.opacity, scale: z.hands.scale ?? 1 }}
            transition={zoneTransition}
            style={{ transformOrigin: "152px 224px" }}
          />

          {/* Left & Right Thighs */}
          <motion.ellipse
            cx={83}
            cy={285}
            rx={19}
            ry={48}
            animate={{ fill: z.thighs.color, opacity: z.thighs.opacity, scale: z.thighs.scale ?? 1 }}
            transition={zoneTransition}
            style={{ transformOrigin: "83px 285px" }}
          />
          <motion.ellipse
            cx={117}
            cy={285}
            rx={19}
            ry={48}
            animate={{ fill: z.thighs.color, opacity: z.thighs.opacity, scale: z.thighs.scale ?? 1 }}
            transition={zoneTransition}
            style={{ transformOrigin: "117px 285px" }}
          />

          {/* Left & Right Lower Legs & Feet */}
          <motion.ellipse
            cx={86}
            cy={375}
            rx={17}
            ry={54}
            animate={{ fill: z.lowerLegs.color, opacity: z.lowerLegs.opacity, scale: z.lowerLegs.scale ?? 1 }}
            transition={zoneTransition}
            style={{ transformOrigin: "86px 375px" }}
          />
          <motion.ellipse
            cx={114}
            cy={375}
            rx={17}
            ry={54}
            animate={{ fill: z.lowerLegs.color, opacity: z.lowerLegs.opacity, scale: z.lowerLegs.scale ?? 1 }}
            transition={zoneTransition}
            style={{ transformOrigin: "114px 375px" }}
          />
        </motion.g>
      </g>

      {/* Crisp Silhouette Outline */}
      <path
        d={BODY_SILHOUETTE_PATH}
        fill="none"
        stroke="rgba(255,255,255,0.22)"
        strokeWidth="1.4"
      />
    </svg>
  );
};

const ThermalLegend = ({ compact = false }: { compact?: boolean }) => (
  <div className="flex items-center gap-2.5">
    <div
      className={`${compact ? "h-52 w-2.5" : "h-64 w-3"} rounded-full border border-white/15 shrink-0`}
      style={{
        background:
          "linear-gradient(to bottom, #fef9c3 0%, #fde047 16%, #f97316 32%, #dc2626 44%, #0b0d12 52%, #1d4ed8 74%, #38bdf8 100%)",
      }}
    />
    <div
      className={`flex flex-col justify-between ${compact ? "h-52 text-[9px]" : "h-64 text-[10px]"} text-white/60 font-medium leading-tight`}
    >
      <span className="text-yellow-200/90">High Activation</span>
      <span className="text-orange-400/90">Moderate</span>
      <span className="text-white/40">Neutral</span>
      <span className="text-sky-400/90">Deactivation</span>
    </div>
  </div>
);
