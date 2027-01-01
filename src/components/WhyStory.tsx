import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import aloneImg from "@/assets/gallery/alone.jpg";
import circleImg from "@/assets/gallery/circle.jpg";

// 3D Tilt Card Component for scrolling image cards (preserved from original)
const TiltCard = ({ children, className }: { children: React.ReactNode; className?: string }) => {
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement, MouseEvent>) {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left - width / 2;
    const mouseY = e.clientY - rect.top - height / 2;
    setRotateX(-(mouseY / height) * 12);
    setRotateY((mouseX / width) * 12);
  }

  function handleMouseLeave() {
    setRotateX(0);
    setRotateY(0);
  }

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ rotateX, rotateY }}
      transition={{ type: "spring", stiffness: 120, damping: 20 }}
      style={{
        transformStyle: "preserve-3d",
        perspective: "1000px",
      }}
      className={className}
    >
      <div style={{ transform: "translateZ(30px)", transformStyle: "preserve-3d" }}>
        {children}
      </div>
    </motion.div>
  );
};

// Silhouette sub-component that cross-fades between postures & reacts to progress
const Silhouette = ({ progress, posture, breathDuration }: { progress: number; posture: "closed" | "open" | "upward"; breathDuration: number }) => {
  return (
    <div className="relative w-[240px] h-[300px] md:w-[400px] md:h-[480px] flex items-center justify-center select-none pointer-events-none">
      {/* Background glow filter - gets warmer as progress increases */}
      <motion.div
        className="absolute inset-0 filter blur-[45px] opacity-40 mix-blend-screen"
        animate={{
          scale: [0.95, 1.03, 0.95, 1.05, 0.95],
          opacity: [0.35, 0.6, 0.45, 0.65, 0.35]
        }}
        transition={{
          duration: breathDuration,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <svg viewBox="0 0 300 400" className="w-full h-full">
          <g fill="currentColor" className={
            posture === "upward" 
              ? "text-amber-500" 
              : progress < 0.35
                ? "text-cyan-500"
                : progress < 0.75
                  ? "text-emerald-500"
                  : "text-amber-500"
          }>
            {posture === "closed" && (
              <>
                <circle cx="150" cy="120" r="22" />
                <path d="M 110 300 Q 115 220 130 170 Q 150 160 170 170 Q 185 220 190 300 Z" />
              </>
            )}
            {posture === "open" && (
              <>
                <circle cx="150" cy="105" r="22" />
                <path d="M 100 300 Q 110 200 135 150 Q 150 145 165 150 Q 190 200 200 300 Z" />
              </>
            )}
            {posture === "upward" && (
              <>
                <circle cx="155" cy="90" r="22" />
                <path d="M 95 300 Q 105 195 138 140 Q 155 130 172 140 Q 195 195 205 300 Z" />
              </>
            )}
          </g>
        </svg>
      </motion.div>

      {/* Main vector line-art silhouette */}
      <svg viewBox="0 0 300 400" className="w-full h-full relative z-10 drop-shadow-[0_0_25px_rgba(255,255,255,0.1)]">
        <defs>
          {/* Fills */}
          <linearGradient id="bodyGradClosed" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0e7490" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#0f766e" stopOpacity="0.15" />
          </linearGradient>
          <linearGradient id="bodyGradOpen" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#10b981" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#065f46" stopOpacity="0.15" />
          </linearGradient>
          <linearGradient id="bodyGradUpward" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#d97706" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#78350f" stopOpacity="0.15" />
          </linearGradient>

          {/* Strokes */}
          <linearGradient id="strokeClosed" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#0d9488" stopOpacity="0.9" />
          </linearGradient>
          <linearGradient id="strokeOpen" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#34d399" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#059669" stopOpacity="0.95" />
          </linearGradient>
          <linearGradient id="strokeUpward" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#fbbf24" />
            <stop offset="100%" stopColor="#ea580c" />
          </linearGradient>
        </defs>

        <g>
          {/* Closed / Bowed Posture Group */}
          <motion.g
            animate={{ opacity: posture === "closed" ? 1 : 0 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
          >
            <circle cx="150" cy="120" r="22" fill="url(#bodyGradClosed)" stroke="url(#strokeClosed)" strokeWidth="1.5" />
            <path
              d="M 110 300 C 112 240, 125 180, 135 170 C 142 163, 148 163, 150 163 C 152 163, 158 163, 165 170 C 175 180, 188 240, 190 300 C 190 300, 150 310, 110 300 Z"
              fill="url(#bodyGradClosed)"
              stroke="url(#strokeClosed)"
              strokeWidth="1.5"
            />
            <path d="M 128 185 C 135 195, 165 195, 172 185" fill="none" stroke="url(#strokeClosed)" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
          </motion.g>

          {/* Open / Restful Posture Group */}
          <motion.g
            animate={{ opacity: posture === "open" ? 1 : 0 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
          >
            <circle cx="150" cy="105" r="22" fill="url(#bodyGradOpen)" stroke="url(#strokeOpen)" strokeWidth="1.5" />
            <path
              d="M 100 300 C 105 220, 122 160, 138 150 C 144 146, 148 145, 150 145 C 152 145, 156 146, 162 150 C 178 160, 195 220, 200 300 C 200 300, 150 305, 100 300 Z"
              fill="url(#bodyGradOpen)"
              stroke="url(#strokeOpen)"
              strokeWidth="1.5"
            />
            <path d="M 122 168 C 135 160, 165 160, 178 168" fill="none" stroke="url(#strokeOpen)" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
          </motion.g>

          {/* Looking Upward Posture Group */}
          <motion.g
            animate={{ opacity: posture === "upward" ? 1 : 0 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
          >
            <circle cx="155" cy="90" r="22" fill="url(#bodyGradUpward)" stroke="url(#strokeUpward)" strokeWidth="1.5" />
            <path
              d="M 95 300 C 100 210, 124 150, 142 140 C 148 136, 152 134, 155 134 C 158 134, 162 136, 168 140 C 186 150, 200 210, 205 300 C 205 300, 150 302, 95 300 Z"
              fill="url(#bodyGradUpward)"
              stroke="url(#strokeUpward)"
              strokeWidth="1.5"
            />
            <path d="M 120 156 C 138 148, 172 148, 185 156" fill="none" stroke="url(#strokeUpward)" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
          </motion.g>
        </g>
      </svg>
    </div>
  );
};

// The 8 Emotions with their respective reflection texts
const EMOTIONS = [
  { id: "fear", word: "Fear", reflection: "Many of us carry fear without realizing how heavy it has become. Conversation creates space to acknowledge it, understand it, and slowly let it become lighter." },
  { id: "doubt", word: "Doubt", reflection: "Doubt makes us feel like we are walking on shaking ground. Sharing our uncertainties helps us realize we don't have to have all the answers." },
  { id: "loneliness", word: "Loneliness", reflection: "Loneliness whispers that we are the only ones. Yet, when we speak, we often find someone else was listening all along." },
  { id: "anxiety", word: "Anxiety", reflection: "Anxiety fills the room with silent noise. Giving voice to it helps clear the air, returning us back to the present moment." },
  { id: "stress", word: "Stress", reflection: "Stress binds our thoughts and tightens our shoulders. Releasing it in conversation helps us remember how to breathe again." },
  { id: "expectations", word: "Expectations", reflection: "The weight of what we 'should' be can feel like a heavy armor. Letting go of external demands allows us to step into who we truly are." },
  { id: "failure", word: "Failure", reflection: "We carry failure as a mark of shame, forgetting it is just a step along the path. Speaking of our falls is how we help each other rise." },
  { id: "guilt", word: "Guilt", reflection: "Guilt holds us hostage to the past. Finding a safe space to share it lets us find forgiveness and move forward." },
];

// Relative desktop positioning around center (50%, 50%)
const desktopPositions = [
  { left: "15%", top: "25%" },
  { left: "10%", top: "48%" },
  { left: "18%", top: "70%" },
  { right: "15%", top: "22%" },
  { right: "10%", top: "45%" },
  { right: "18%", top: "68%" },
  { left: "30%", top: "12%" },
  { right: "30%", top: "12%" },
];

// Pre-generated static values for background dust particles
const DUST_PARTICLES = Array.from({ length: 35 }).map((_, idx) => ({
  id: idx,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 3 + 1,
  delay: Math.random() * 10,
  duration: Math.random() * 15 + 12,
}));

// Pre-generated swirling final vortex particles
const VORTEX_PARTICLES = Array.from({ length: 45 }).map((_, i) => {
  const angle = Math.random() * Math.PI * 2;
  const radius = Math.random() * 110 + 40;
  const speed = Math.random() * 4 + 2.5;
  return {
    id: i,
    angle,
    radius,
    speed,
    size: Math.random() * 2.5 + 0.8,
  };
});

export const WhyStory = () => {
  const [releasedEmotions, setReleasedEmotions] = useState<Set<string>>(new Set());
  const [activeEmotion, setActiveEmotion] = useState<string | null>(null);
  const [releasingEmotion, setReleasingEmotion] = useState<string | null>(null);
  const [particles, setParticles] = useState<Array<{ id: number; dx: number; dy: number; size: number }>>([]);
  const [isMobile, setIsMobile] = useState(false);
  const [mobileRadius, setMobileRadius] = useState(120);

  // Cinematic end sequence states
  const [isTransitioningToFinal, setIsTransitioningToFinal] = useState(false);
  const [isFinalState, setIsFinalState] = useState(false);
  const [showLightExpand, setShowLightExpand] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      const isMob = window.innerWidth < 768;
      setIsMobile(isMob);
      setMobileRadius(Math.min(135, window.innerWidth * 0.35));
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleOrbClick = (id: string) => {
    if (activeEmotion || releasingEmotion || isTransitioningToFinal || isFinalState) return;
    setActiveEmotion(id);
  };

  const handleRelease = (id: string) => {
    // 1. Close card, trigger shrinking back & floating upwards release
    setActiveEmotion(null);
    setReleasingEmotion(id);

    // 2. Generate glowing burst particles
    const burstParticles = Array.from({ length: 22 }).map((_, i) => ({
      id: Date.now() + i,
      dx: (Math.random() - 0.5) * 200,
      dy: Math.random() * 160 + 60,
      size: Math.random() * 4.5 + 1.5,
    }));
    setParticles(burstParticles);

    // 3. Complete the release after float/particles dissolve completes
    setTimeout(() => {
      setReleasedEmotions((prev) => {
        const next = new Set(prev);
        next.add(id);
        
        // Auto trigger final state if all 8 emotions released
        if (next.size === EMOTIONS.length) {
          setTimeout(() => {
            triggerFinalState();
          }, 400);
        }
        return next;
      });
      setReleasingEmotion(null);
      setParticles([]);
    }, 1200);
  };

  const triggerFinalState = () => {
    setIsTransitioningToFinal(true);

    // Sequence of transitions for a magical narrative release
    // Step 1: Silence phase (1.5 seconds)
    setTimeout(() => {
      // Step 2: Light expansion swell
      setShowLightExpand(true);

      // Step 3: Transition fully into golden healing state
      setTimeout(() => {
        setIsFinalState(true);
        setIsTransitioningToFinal(false);
      }, 1000);
    }, 1500);
  };

  // Determine current posture state
  const getPosture = (): "closed" | "open" | "upward" => {
    if (isFinalState || isTransitioningToFinal) return "upward";
    if (releasedEmotions.size > 0) return "open";
    return "closed";
  };

  // Dynamic breathe duration: slows down as burdens are released
  const getBreathDuration = () => {
    return 6 + releasedEmotions.size * 0.85;
  };

  const activeEmotionData = EMOTIONS.find((e) => e.id === activeEmotion);
  const releasedCount = releasedEmotions.size;
  const ambientWarmthOpacity = Math.min(0.4, (releasedCount / EMOTIONS.length) * 0.4);

  return (
    <section className="bg-[#0a0a0b] text-white overflow-hidden relative">
      {/* Immersive Cinematic Interactive Section */}
      <div
        id="why"
        className="relative h-[calc(100vh-56px)] md:h-screen md:min-h-[800px] w-full flex flex-col items-center justify-center pt-14 pb-4 md:py-20 px-4 md:px-8 border-b border-white/5 select-none"
      >
        {/* Animated Cinematic Background Elements */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0b] via-[#090b11] to-[#0a0a0b] -z-20" />
        
        {/* Soft moving background ambient mesh gradient */}
        <motion.div
          className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(16,185,129,0.06)_0%,rgba(6,182,212,0.04)_50%,transparent_100%)] pointer-events-none -z-10"
          animate={{
            scale: [1, 1.1, 0.95, 1],
            opacity: [0.7, 0.9, 0.8, 0.7],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Ambient Aurora Glow Layer 1 */}
        <motion.div
          className="absolute top-[-10%] left-[-15%] w-[65%] h-[75%] rounded-full bg-gradient-to-tr from-cyan-900/10 via-emerald-950/5 to-transparent blur-[140px] -z-10 pointer-events-none"
          animate={{
            scale: [1, 1.12, 0.93, 1],
            x: [0, 20, -15, 0],
            y: [0, -15, 25, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Ambient Aurora Glow Layer 2 (Warmer, reacts to healing progress) */}
        <div
          className="absolute bottom-[-10%] right-[-15%] w-[70%] h-[75%] rounded-full bg-gradient-to-bl from-amber-950/10 via-emerald-900/5 to-transparent blur-[140px] -z-10 pointer-events-none transition-opacity duration-1000"
          style={{ opacity: 0.3 + ambientWarmthOpacity }}
        />

        {/* Ambient Healing Light Swell (Progressive visual change) */}
        <div
          className="absolute inset-0 bg-gradient-to-tr from-amber-500/5 via-transparent to-emerald-500/5 blur-3xl opacity-0 transition-opacity duration-1000 pointer-events-none -z-10"
          style={{ opacity: ambientWarmthOpacity }}
        />

        {/* Slow Moving Background Dust Particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
          {DUST_PARTICLES.map((p) => (
            <motion.div
              key={p.id}
              className="absolute rounded-full bg-white/20 blur-[0.5px]"
              style={{
                left: `${p.x}%`,
                top: `${p.y}%`,
                width: p.size,
                height: p.size,
              }}
              animate={{
                y: [0, -140],
                x: [0, Math.random() * 40 - 20],
                opacity: [0, 0.5, 0],
              }}
              transition={{
                duration: p.duration,
                repeat: Infinity,
                delay: p.delay,
                ease: "linear",
              }}
            />
          ))}
        </div>

        {/* Cinematic Light Expand Flash Overlay */}
        <AnimatePresence>
          {showLightExpand && (
            <motion.div
              initial={{ scale: 0.1, opacity: 0 }}
              animate={{
                scale: [0.1, 2.5],
                opacity: [0, 0.85, 0],
              }}
              transition={{ duration: 2.0, ease: "easeOut" }}
              onAnimationComplete={() => setShowLightExpand(false)}
              className="fixed inset-0 bg-radial-light pointer-events-none z-50 mix-blend-screen"
              style={{
                background: "radial-gradient(circle, rgba(245,158,11,0.45) 0%, rgba(16,185,129,0.2) 50%, transparent 100%)",
                filter: "blur(50px)",
              }}
            />
          )}
        </AnimatePresence>

        {/* Main Interface Content */}
        {!isFinalState ? (
          <>
            {/* Header Text - Fades out during final transition */}
            <motion.div
              animate={{ opacity: isTransitioningToFinal ? 0 : 1 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-4 md:mb-20 px-4 md:px-6 max-w-2xl z-10"
            >
              <motion.span
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
                className="text-emerald-400 font-medium text-xs md:text-sm uppercase tracking-[0.25em] block mb-2 md:mb-4"
              >
                Why E &amp; E Space
              </motion.span>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, delay: 0.2 }}
                className="font-display text-2xl md:text-4xl lg:text-5xl font-semibold leading-tight tracking-tight text-white text-balance"
              >
                What Are You Carrying Today?
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, delay: 0.4 }}
                className="text-white/60 text-xs md:text-base mt-2 md:mt-5 max-w-xl mx-auto leading-relaxed font-sans"
              >
                {isMobile ? "Tap an emotion to gently let it go." : "We all carry emotions that often remain unspoken. Tap on each emotion to gently let it go and discover how conversations can lighten the weight we carry."}
              </motion.p>
            </motion.div>

            {/* Interactive Canvas Area - flex-1 fills remaining space */}
            <div className="flex-1 w-full max-w-4xl flex items-center justify-center relative">
              {/* Floating Embers Dissolve Animation */}
              {particles.map((p) => (
                <motion.div
                  key={p.id}
                  className="absolute rounded-full pointer-events-none"
                  initial={{ x: 0, y: 0, scale: 1, opacity: 0.8 }}
                  animate={{
                    x: p.dx,
                    y: -p.dy,
                    scale: 0,
                    opacity: 0,
                  }}
                  transition={{ duration: 1.3, ease: "easeOut" }}
                  style={{
                    width: p.size,
                    height: p.size,
                    left: "50%",
                    top: "50%",
                    background: "radial-gradient(circle, rgba(251,191,36,0.85) 0%, rgba(16,185,129,0.3) 100%)",
                    boxShadow: "0 0 10px rgba(251,191,36,0.5)",
                    zIndex: 40,
                  }}
                />
              ))}

              {/* Centerpiece: Serene silhouette */}
              <motion.div
                animate={{
                  scale: [1, 1.015, 1, 1.02, 1],
                }}
                transition={{
                  duration: getBreathDuration(),
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative z-10"
              >
                <Silhouette
                  progress={releasedCount / EMOTIONS.length}
                  posture={getPosture()}
                  breathDuration={getBreathDuration()}
                />
              </motion.div>

              {/* Floating Emotion Orbs */}
              <AnimatePresence>
                {!isTransitioningToFinal &&
                  EMOTIONS.map((emotion, index) => {
                    const isReleased = releasedEmotions.has(emotion.id);
                    const isActive = activeEmotion === emotion.id;
                    const isReleasing = releasingEmotion === emotion.id;

                    // Skip rendering if fully released
                    if (isReleased) return null;

                    // If currently unfolding into card, we handle rendering via the overlay modal
                    if (isActive) return null;

                    // Special temporary floating orb that shrinks and dissolves after clicking "Continue"
                    if (isReleasing) {
                      return (
                        <motion.div
                          key={`releasing-${emotion.id}`}
                          initial={{ scale: 1.1, opacity: 0.8, x: 0, y: 0 }}
                          animate={{
                            y: -120,
                            scale: 0.2,
                            opacity: 0,
                          }}
                          transition={{ duration: 1.1, ease: "easeInOut" }}
                          className="absolute w-16 h-16 rounded-full flex items-center justify-center z-30"
                          style={{
                            left: "calc(50% - 2rem)",
                            top: "calc(50% - 2rem)",
                            background: "rgba(255, 255, 255, 0.05)",
                            border: "1px solid rgba(255, 255, 255, 0.2)",
                            backdropFilter: "blur(12px)",
                            boxShadow: "0 0 25px rgba(255, 255, 255, 0.2)",
                          }}
                        >
                          <div className="w-2.5 h-2.5 rounded-full bg-white/70 shadow-[0_0_8px_rgba(255,255,255,0.6)]" />
                        </motion.div>
                      );
                    }

                    return (
                      <Orb
                        key={emotion.id}
                        emotion={emotion}
                        index={index}
                        isMobile={isMobile}
                        mobileRadius={mobileRadius}
                        onClick={handleOrbClick}
                        isDimmed={!!activeEmotion}
                      />
                    );
                  })}
              </AnimatePresence>

              {/* Shared Layout Card Unfolding Overlay */}
              <AnimatePresence>
                {activeEmotionData && (
                  <div className="absolute inset-0 flex items-center justify-center z-40 p-4">
                    {/* Dark backplate for card focus */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 bg-[#0a0a0b]/60 backdrop-blur-sm pointer-events-none rounded-3xl"
                    />

                    <motion.div
                      layoutId={`orb-${activeEmotionData.id}`}
                      className="w-full max-w-sm glass-dark rounded-[2.2rem] p-7 md:p-9 border border-white/10 shadow-2xl relative flex flex-col items-center text-center overflow-hidden z-50 cursor-default"
                      style={{
                        background: "rgba(10, 10, 12, 0.85)",
                        backdropFilter: "blur(30px)",
                      }}
                    >
                      {/* Premium Top Highlight Border */}
                      <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent" />

                      <motion.h3
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.15, duration: 0.6 }}
                        className="font-display text-xl md:text-2xl font-medium tracking-wide text-white uppercase mb-4"
                      >
                        {activeEmotionData.word}
                      </motion.h3>

                      <motion.p
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.25, duration: 0.7 }}
                        className="text-white/70 leading-relaxed text-sm md:text-base font-sans mb-7 px-1 max-w-xs"
                      >
                        {activeEmotionData.reflection}
                      </motion.p>

                      <motion.button
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.35, duration: 0.6 }}
                        onClick={() => handleRelease(activeEmotionData.id)}
                        className="px-6 py-2.5 rounded-full bg-white text-black font-semibold text-xs md:text-sm hover:bg-white/90 active:scale-95 transition-all shadow-lg flex items-center gap-1 cursor-pointer"
                      >
                        Continue →
                      </motion.button>
                    </motion.div>
                  </div>
                )}
              </AnimatePresence>
            </div>

            {/* Flexible Progression Prompt (Fades in after releasing 3 emotions) */}
            <AnimatePresence>
              {releasedCount >= 3 && !activeEmotion && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.9 }}
                  className="absolute bottom-4 md:bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 md:gap-2.5 z-30 w-full text-center px-4"
                >
                  <span className="text-white/40 text-[10px] md:text-xs font-sans tracking-widest uppercase">
                    Every emotion deserves to be heard.
                  </span>
                  <button
                    onClick={triggerFinalState}
                    className="text-emerald-400 hover:text-emerald-300 text-xs md:text-sm font-semibold tracking-wider flex items-center gap-1 cursor-pointer transition-colors hover:underline active:scale-95"
                  >
                    Continue Your Journey →
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </>
        ) : (
          /* Magical Final Healing Screen */
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.6 }}
            className="flex flex-col items-center text-center max-w-2xl px-6 relative z-10"
          >
            {/* Swirling vortex background particles around center */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
              <motion.div
                className="w-[300px] h-[300px] md:w-[400px] md:h-[400px] relative flex items-center justify-center"
                animate={{ rotate: 360 }}
                transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
              >
                {VORTEX_PARTICLES.map((p) => (
                  <motion.div
                    key={p.id}
                    className="absolute rounded-full bg-amber-400/25 blur-[0.5px]"
                    style={{
                      width: p.size,
                      height: p.size,
                      transform: `rotate(${p.angle}rad) translate(${p.radius}px) rotate(-${p.angle}rad)`,
                    }}
                    animate={{
                      y: [0, -35, 0],
                      opacity: [0.15, 0.7, 0.15],
                    }}
                    transition={{
                      duration: p.speed,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                ))}
              </motion.div>
            </div>

            {/* Silhouette glowing calmly in the upward looking pose */}
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: [1, 1.02, 1] }}
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
              className="mb-4 md:mb-8 z-10"
            >
              <Silhouette progress={1} posture="upward" breathDuration={10} />
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.5, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-2xl md:text-5xl font-bold tracking-tight text-white mb-3 md:mb-5 text-balance z-10"
            >
              Healing begins when emotions are shared.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.5, delay: 1.4, ease: [0.16, 1, 0.3, 1] }}
              className="text-white/70 text-sm md:text-lg max-w-lg mb-8 md:mb-12 font-sans italic leading-relaxed z-10"
            >
              Every conversation creates space for understanding, connection, and hope.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.0, delay: 2.2 }}
              className="z-10"
            >
              <motion.a
                href="#join"
                className="px-8 py-3 rounded-full bg-gradient-to-r from-emerald-500 to-amber-500 text-white font-semibold tracking-wider text-sm md:text-base hover:from-emerald-400 hover:to-amber-400 transition-all shadow-lg active:scale-98"
                animate={{
                  boxShadow: [
                    "0 0 0 0px rgba(16, 185, 129, 0.4)",
                    "0 0 0 14px rgba(16, 185, 129, 0)",
                    "0 0 0 0px rgba(16, 185, 129, 0)",
                  ],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                Start Your Conversation
              </motion.a>
            </motion.div>
          </motion.div>
        )}
      </div>

      {/* Scrolling scenes (Preserved narrative structure) */}
      <div className="relative z-10 pb-24">
        <div className="container-soft px-6 py-24 grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8 }}
          >
            <TiltCard className="rounded-[2rem] overflow-hidden glass-dark p-2 cursor-grab active:cursor-grabbing">
              <img
                src={aloneImg}
                alt="A person sitting alone by a window"
                loading="lazy"
                width={800}
                height={900}
                className="rounded-[1.6rem] w-full h-auto object-cover select-none"
              />
            </TiltCard>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="font-display text-3xl md:text-4xl font-semibold mb-4 text-emerald-300">It often begins in silence.</h3>
            <p className="text-white/70 leading-relaxed text-lg font-sans">
              We carry so much quietly — the weight of feelings we never say out loud. Sometimes all it takes is one space, and one person who listens.
            </p>
          </motion.div>
        </div>

        <div className="container-soft px-6 grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8 }}
            className="md:order-2"
          >
            <TiltCard className="rounded-[2rem] overflow-hidden glass-dark p-2 cursor-grab active:cursor-grabbing">
              <img
                src={circleImg}
                alt="People gathering in a conversation circle"
                loading="lazy"
                width={800}
                height={1000}
                className="rounded-[1.6rem] w-full h-auto object-cover select-none"
              />
            </TiltCard>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8 }}
            className="md:order-1"
          >
            <h3 className="font-display text-3xl md:text-4xl font-semibold mb-4 text-emerald-300">Then people begin to gather.</h3>
            <p className="text-white/70 leading-relaxed text-lg font-sans">
              One by one, strangers become a circle. The silence softens into conversation, and the conversation becomes belonging.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// Sub-component for individual floating orbs
interface OrbProps {
  emotion: { id: string; word: string; reflection: string };
  index: number;
  isMobile: boolean;
  mobileRadius: number;
  onClick: (id: string) => void;
  isDimmed: boolean;
}

const Orb = ({ emotion, index, isMobile, mobileRadius, onClick, isDimmed }: OrbProps) => {
  const [isHovered, setIsHovered] = useState(false);

  // Organic sine/cosine drift offset paths
  const driftX = [0, 9, -7, 6, -9, 0];
  const driftY = [0, -11, 9, -7, 11, 0];

  const floatTransition = {
    duration: 10 + (index % 3) * 3,
    repeat: Infinity,
    ease: "easeInOut",
    delay: index * 0.35,
  };

  const posStyle = {
    left: desktopPositions[index]?.left,
    top: desktopPositions[index]?.top,
    right: desktopPositions[index]?.right,
    position: "absolute" as const,
  };

  // Computes circular positioning on mobile dynamically relative to center
  const getLayoutClass = () => {
    if (isMobile) {
      const angle = (index * 2 * Math.PI) / EMOTIONS.length - Math.PI / 2;
      const x = Math.cos(angle) * mobileRadius;
      const y = Math.sin(angle) * mobileRadius;
      return {
        left: `calc(50% + ${x}px - 2rem)`,
        top: `calc(50% + ${y}px - 2rem)`,
        position: "absolute" as const,
      };
    }
    return posStyle;
  };

  // Staggered fade and rise entry when entering viewport
  const entryVariants = {
    hidden: { opacity: 0, scale: 0.3 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 70,
        damping: 15,
        delay: index * 0.25,
      },
    },
  };

  return (
    <motion.div
      variants={entryVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      style={getLayoutClass()}
      animate={{
        x: driftX,
        y: driftY,
      }}
      transition={floatTransition}
      className={`z-20 ${isDimmed ? "opacity-20 pointer-events-none" : "opacity-100"} transition-all duration-700`}
    >
      <motion.button
        onClick={() => onClick(emotion.id)}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="w-16 h-16 rounded-full flex items-center justify-center relative cursor-pointer group glass-dark shadow-glow select-none outline-none focus:outline-none"
        style={{
          background: "rgba(255, 255, 255, 0.03)",
          borderColor: "rgba(255, 255, 255, 0.08)",
          backdropFilter: "blur(12px)",
        }}
        whileHover={{
          scale: 1.15,
          borderColor: "rgba(255, 255, 255, 0.28)",
          boxShadow: "0 0 25px rgba(255, 255, 255, 0.16)",
        }}
        layoutId={`orb-${emotion.id}`}
      >
        {/* Top reflection highlight for glassmorphism bubble realism */}
        <div
          className="absolute inset-0.5 rounded-full bg-gradient-to-b from-white/12 to-transparent pointer-events-none"
          style={{ clipPath: "ellipse(85% 40% at 50% 0%)" }}
        />

        {/* Inner glow */}
        <div className="absolute inset-0 rounded-full bg-radial-glow opacity-30 group-hover:opacity-60 transition-opacity duration-500" />

        <AnimatePresence mode="wait">
          {!isHovered ? (
            <motion.div
              key="dot"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0 }}
              transition={{ duration: 0.35 }}
              className="w-2.5 h-2.5 rounded-full bg-white/50 group-hover:bg-white/80 transition-colors shadow-[0_0_10px_rgba(255,255,255,0.4)]"
            />
          ) : (
            <motion.span
              key="word"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ duration: 0.3 }}
              className="text-[10px] md:text-xs font-semibold text-white/95 tracking-widest text-center px-1 select-none uppercase font-sans leading-none"
            >
              {emotion.word}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    </motion.div>
  );
};
