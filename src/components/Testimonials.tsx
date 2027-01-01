import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { Reveal } from "@/components/anim/Reveal";

const items = [
  { quote: "I finally found a place where I felt heard. No one tried to fix me — they just listened.", name: "Aanya", role: "Student", color: "#A7D7A0" },
  { quote: "This space made me feel less alone during my hardest months. It changed everything.", name: "Rohan", role: "Parent", color: "#F4C8A8" },
  { quote: "Warm, calm and genuinely welcoming. I look forward to every conversation here.", name: "Maya", role: "Professional", color: "#9FC4E8" },
  { quote: "For the first time I could say how I really felt, and the world didn't end. It held me.", name: "Karan", role: "Member", color: "#C9B6E4" },
];

export const Testimonials = () => {
  const [[index, dir], setIndex] = useState<[number, number]>([0, 0]);
  const paginate = useCallback((d: number) => setIndex(([i]) => [(i + d + items.length) % items.length, d]), []);

  useEffect(() => {
    const t = setInterval(() => paginate(1), 5000);
    return () => clearInterval(t);
  }, [paginate]);

  const t = items[index];

  return (
    <section id="testimonials" className="section-padding bg-charcoal text-white overflow-hidden">
      <div className="container-soft text-center">
        <Reveal>
          <span className="text-primary font-medium text-sm uppercase tracking-wide">Voices</span>
          <h2 className="font-display text-3xl md:text-5xl font-semibold mt-3 mb-14 text-balance">Stories from our community</h2>
        </Reveal>

        <div className="relative max-w-2xl mx-auto min-h-[20rem]">
          <AnimatePresence mode="wait" custom={dir}>
            <motion.figure
              key={index}
              custom={dir}
              initial={{ opacity: 0, x: dir > 0 ? 80 : -80, scale: 0.92 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: dir > 0 ? -80 : 80, scale: 0.92 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="glass-dark rounded-[2rem] p-10 md:p-14"
            >
              <Quote className="w-10 h-10 text-primary mx-auto mb-6" />
              <blockquote className="text-xl md:text-2xl leading-relaxed font-display mb-8 text-balance">"{t.quote}"</blockquote>
              <figcaption className="flex items-center justify-center gap-3">
                <div className="w-12 h-12 rounded-full grid place-items-center font-semibold text-charcoal" style={{ background: t.color }}>
                  {t.name[0]}
                </div>
                <div className="text-left">
                  <div className="font-medium">{t.name}</div>
                  <div className="text-xs text-white/60">{t.role}</div>
                </div>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>

        <div className="flex items-center justify-center gap-4 mt-8">
          <button onClick={() => paginate(-1)} aria-label="Previous" className="w-11 h-11 rounded-full glass-dark grid place-items-center hover:bg-white/10 transition-smooth">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="flex gap-2">
            {items.map((_, i) => (
              <button
                key={i}
                aria-label={`Go to testimonial ${i + 1}`}
                onClick={() => setIndex([i, i > index ? 1 : -1])}
                className={`h-2 rounded-full transition-all ${i === index ? "w-8 bg-primary" : "w-2 bg-white/30"}`}
              />
            ))}
          </div>
          <button onClick={() => paginate(1)} aria-label="Next" className="w-11 h-11 rounded-full glass-dark grid place-items-center hover:bg-white/10 transition-smooth">
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
};
