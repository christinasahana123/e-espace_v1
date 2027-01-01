import { motion } from "framer-motion";
import { ShieldCheck, EarOff, HeartHandshake } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/anim/Reveal";

const cards = [
  { icon: ShieldCheck, title: "A judgment-free zone", desc: "Every feeling is valid here. No labels, no advice you didn't ask for — just acceptance." },
  { icon: EarOff, title: "Privacy comes first", desc: "What's shared in the space stays in the space. Your story is yours to tell, at your pace." },
  { icon: HeartHandshake, title: "Gentle, human support", desc: "Real people, kind moderators, and conversations rooted in care and understanding." },
];

export const Boundaries = () => (
  <section id="boundaries" className="section-padding relative overflow-hidden">
    <div className="container-soft">
      <Reveal className="text-center mb-14">
        <span className="text-primary font-medium text-sm uppercase tracking-wide">Space boundaries</span>
        <h2 className="font-display text-3xl md:text-5xl font-semibold mt-3 text-balance">The gentle promises we keep</h2>
      </Reveal>

      <Stagger className="grid md:grid-cols-3 gap-6 perspective">
        {cards.map((c) => (
          <StaggerItem key={c.title}>
            <motion.div
              whileHover={{ rotateX: 6, rotateY: -6, y: -8 }}
              transition={{ type: "spring", stiffness: 200, damping: 18 }}
              className="preserve-3d h-full rounded-[2rem] bg-card p-8 shadow-card-soft border border-border/60"
            >
              <div className="w-16 h-16 rounded-2xl bg-soft-gradient grid place-items-center mb-6">
                <c.icon className="w-8 h-8 text-primary" strokeWidth={1.5} />
              </div>
              <h3 className="font-display text-xl font-semibold mb-2">{c.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{c.desc}</p>
            </motion.div>
          </StaggerItem>
        ))}
      </Stagger>

      <Reveal variant="scale" delay={0.2} className="mt-16">
        <div className="rounded-[2.5rem] bg-primary-gradient p-12 md:p-16 text-center shadow-soft">
          <p className="font-display text-2xl md:text-4xl font-semibold text-primary-foreground leading-snug text-balance">
            "We listen without judgment."
          </p>
        </div>
      </Reveal>
    </div>
  </section>
);
