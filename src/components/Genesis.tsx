import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { CalendarDays, Home, UserMinus, VolumeX, HeartCrack, HeartHandshake, Sparkles } from "lucide-react";

const milestones = [
  { year: "2019", icon: CalendarDays, title: "Before", desc: "Life moved fast. Few of us paused to ask how we truly felt." },
  { year: "2020", icon: Home, title: "Lockdown", desc: "The world stopped. Doors closed and routines fell away." },
  { year: "—", icon: UserMinus, title: "Isolation", desc: "Distance became the norm. Many faced their days alone." },
  { year: "—", icon: VolumeX, title: "Silence", desc: "Conversations grew quiet. Feelings stayed unspoken." },
  { year: "—", icon: HeartCrack, title: "Emotional burden", desc: "The weight we carried in private began to grow heavier." },
  { year: "—", icon: HeartHandshake, title: "Need for connection", desc: "We realised how deeply we longed to be heard." },
  { year: "Today", icon: Sparkles, title: "Birth of E & E Space", desc: "A safe, judgment-free space where every emotion belongs." },
];

export const Genesis = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start center", "end center"] });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="genesis" className="section-padding relative overflow-hidden">
      <div className="container-soft">
        <div className="text-center mb-16">
          <span className="text-primary font-medium text-sm uppercase tracking-wide">Our story</span>
          <h2 className="font-display text-3xl md:text-5xl font-semibold mt-3 text-balance">The genesis of E &amp; E Space</h2>
        </div>

        <div ref={ref} className="relative max-w-3xl mx-auto">
          {/* Track */}
          <div className="absolute left-5 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-1/2" />
          <motion.div
            style={{ height: lineHeight }}
            className="absolute left-5 md:left-1/2 top-0 w-px bg-gradient-to-b from-primary to-green-deep md:-translate-x-1/2"
          />

          <div className="space-y-12">
            {milestones.map((m, i) => (
              <motion.div
                key={m.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className={`relative pl-16 md:pl-0 md:grid md:grid-cols-2 md:gap-10 items-center ${i % 2 ? "md:[direction:rtl]" : ""}`}
              >
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className="absolute left-0 md:left-1/2 top-1 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 w-10 h-10 rounded-full bg-primary-gradient grid place-items-center shadow-soft z-10"
                >
                  <m.icon className="w-5 h-5 text-primary-foreground" />
                </motion.div>
                <div className={`glass rounded-3xl p-6 [direction:ltr] ${i % 2 ? "md:text-right" : ""}`}>
                  <span className="text-xs font-semibold text-primary tracking-wide">{m.year}</span>
                  <h3 className="font-display text-xl font-semibold mt-1 mb-1">{m.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{m.desc}</p>
                </div>
                <div className="hidden md:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
