import { UserPlus, Users, MessageCircleHeart } from "lucide-react";
import { motion } from "framer-motion";
import { Reveal } from "@/components/anim/Reveal";

const steps = [
  { icon: UserPlus, title: "Join", desc: "Sign up in moments and tell us a little about how you're feeling." },
  { icon: Users, title: "Connect", desc: "Find a circle that resonates and meet people who truly understand." },
  { icon: MessageCircleHeart, title: "Share", desc: "Open up at your own pace, gently held in a moderated, kind space." },
];

export const JourneySteps = () => (
  <section id="how" className="section-padding relative overflow-hidden">
    <div className="absolute inset-0 bg-soft-gradient -z-10" />
    <div className="container-soft text-center">
      <Reveal>
        <span className="text-primary font-medium text-sm uppercase tracking-wide">The journey</span>
        <h2 className="font-display text-3xl md:text-5xl font-semibold mt-3 mb-16 text-balance">
          Become part of something meaningful
        </h2>
      </Reveal>

      <div className="relative grid md:grid-cols-3 gap-10 md:gap-6">
        <div className="hidden md:block absolute top-16 left-[16%] right-[16%] h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
        {steps.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, delay: i * 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex flex-col items-center"
          >
            <motion.div
              whileHover={{ scale: 1.08, rotate: 3 }}
              transition={{ type: "spring", stiffness: 260, damping: 18 }}
              className="w-32 h-32 rounded-full bg-primary-gradient grid place-items-center shadow-soft mb-6 relative"
            >
              <motion.span
                className="absolute inset-0 rounded-full border-2 border-primary/30"
                animate={{ scale: [1, 1.25, 1], opacity: [0.6, 0, 0.6] }}
                transition={{ duration: 3, repeat: Infinity, delay: i * 0.5 }}
              />
              <s.icon className="w-12 h-12 text-primary-foreground" strokeWidth={1.5} />
            </motion.div>
            <span className="text-xs text-muted-foreground mb-1">Step {i + 1}</span>
            <h3 className="font-display text-2xl font-semibold mb-2">{s.title}</h3>
            <p className="text-muted-foreground leading-relaxed max-w-xs">{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);
