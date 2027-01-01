import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/anim/Reveal";
import circleImg from "@/assets/gallery/circle.jpg";
import talkImg from "@/assets/gallery/talk.jpg";
import friendsImg from "@/assets/gallery/friends.jpg";
import reflectImg from "@/assets/gallery/reflect.jpg";

const offerings = [
  { img: circleImg, title: "Conversation Circles", desc: "Small, moderated group spaces where you can speak and be heard.", tag: "Community" },
  { img: talkImg, title: "One-to-One Sharing", desc: "Gentle peer connections for those who prefer quieter spaces.", tag: "Connection" },
  { img: friendsImg, title: "Community Meetups", desc: "Warm gatherings that turn online support into real belonging.", tag: "Together" },
  { img: reflectImg, title: "Reflection & Growth", desc: "Prompts, journaling and resources to explore your inner world.", tag: "Growth" },
];

export const Offerings = () => (
  <section id="offerings" className="section-padding relative overflow-hidden">
    <div className="absolute inset-0 bg-soft-gradient -z-10 opacity-50" />
    <div className="container-soft">
      <Reveal className="text-center mb-14">
        <span className="text-primary font-medium text-sm uppercase tracking-wide">Our offerings</span>
        <h2 className="font-display text-3xl md:text-5xl font-semibold mt-3 text-balance">Ways to find your space</h2>
      </Reveal>

      <div className="grid md:grid-cols-2 gap-6">
        {offerings.map((o, i) => (
          <motion.a
            key={o.title}
            href="#join"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: (i % 2) * 0.12, ease: [0.22, 1, 0.36, 1] }}
            whileHover="hover"
            className="group relative rounded-[2rem] overflow-hidden shadow-card-soft border border-border/50 block"
          >
            <div className="relative h-72 md:h-80 overflow-hidden">
              <motion.img
                src={o.img}
                alt={o.title}
                loading="lazy"
                width={800}
                height={700}
                variants={{ hover: { scale: 1.12 } }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent" />
              <span className="absolute top-5 left-5 glass-dark text-white text-xs px-3 py-1 rounded-full">{o.tag}</span>
              <div className="absolute bottom-0 inset-x-0 p-7 text-white">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="font-display text-2xl font-semibold">{o.title}</h3>
                  <motion.span
                    variants={{ hover: { rotate: 45, scale: 1.1 } }}
                    className="w-10 h-10 rounded-full bg-primary grid place-items-center shrink-0"
                  >
                    <ArrowUpRight className="w-5 h-5 text-primary-foreground" />
                  </motion.span>
                </div>
                <p className="text-white/80 text-sm mt-2 max-w-md">{o.desc}</p>
              </div>
            </div>
          </motion.a>
        ))}
      </div>

      <Reveal variant="up" delay={0.1} className="text-center mt-12">
        <Button asChild variant="hero" size="lg"><a href="#join">Join the Space</a></Button>
      </Reveal>
    </div>
  </section>
);
