import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { ArrowLeft, CalendarDays, Home, UserMinus, VolumeX, HeartCrack, HeartHandshake, Sparkles } from "lucide-react";

const milestones = [
  {
    year: "2019",
    icon: CalendarDays,
    title: "Before",
    desc: "Life moved fast. Few of us paused to ask how we truly felt. Conversations stayed on the surface, and the deeper emotions were quietly carried alone.",
  },
  {
    year: "2020",
    icon: Home,
    title: "Lockdown",
    desc: "The world stopped. Doors closed and routines fell away. We were physically safe but emotionally uncharted.",
  },
  {
    year: "—",
    icon: UserMinus,
    title: "Isolation",
    desc: "Distance became the norm. Many faced their days alone — without the small moments of human connection that once went unnoticed.",
  },
  {
    year: "—",
    icon: VolumeX,
    title: "Silence",
    desc: "Conversations grew quiet. Feelings stayed unspoken. The weight of unshared emotions grew heavier by the day.",
  },
  {
    year: "—",
    icon: HeartCrack,
    title: "Emotional Burden",
    desc: "The weight we carried in private began to grow heavier. Anxiety, loneliness, grief — all of it gathered quietly in the spaces between words.",
  },
  {
    year: "—",
    icon: HeartHandshake,
    title: "Need for Connection",
    desc: "We realised how deeply we longed to be heard. Not fixed. Not advised. Just heard — with kindness and without judgment.",
  },
  {
    year: "Today",
    icon: Sparkles,
    title: "Birth of Conversation Space",
    desc: "A safe, judgment-free space where every emotion belongs. Where strangers become listeners, and listeners become community.",
  },
];

const GenesisPage = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start center", "end center"] });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <Layout>
      {/* Header */}
      <section className="relative pt-36 pb-20 overflow-hidden bg-hero-gradient">
        <div className="absolute inset-0 bg-grain opacity-60 -z-10" />
        <div className="container-soft px-6">
          <motion.div
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6"
          >
            <Link to="/why" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-smooth">
              <ArrowLeft className="w-4 h-4" /> Back to Why CS
            </Link>
          </motion.div>
          <div className="text-center">
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-primary font-medium text-sm uppercase tracking-widest block mb-4"
            >
              Our Story
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-display text-4xl md:text-6xl font-semibold leading-tight text-balance"
            >
              The <span className="text-primary">Genesis</span> of Conversation Space
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-muted-foreground text-lg mt-5 max-w-2xl mx-auto leading-relaxed"
            >
              Every space begins with a feeling. Ours began with silence — and the courage to break it.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding">
        <div className="container-soft">
          <div ref={ref} className="relative max-w-3xl mx-auto">
            {/* Static track */}
            <div className="absolute left-5 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-1/2" />
            {/* Animated fill */}
            <motion.div
              style={{ height: lineHeight }}
              className="absolute left-5 md:left-1/2 top-0 w-px bg-gradient-to-b from-primary to-green-deep md:-translate-x-1/2"
            />

            <div className="space-y-14">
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
                  <div className={`glass rounded-3xl p-7 [direction:ltr] ${i % 2 ? "md:text-right" : ""}`}>
                    <span className="text-xs font-semibold text-primary tracking-wide">{m.year}</span>
                    <h3 className="font-display text-xl font-semibold mt-1 mb-2">{m.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{m.desc}</p>
                  </div>
                  <div className="hidden md:block" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-6">
        <div className="container-soft text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="font-display text-2xl md:text-3xl font-semibold text-balance max-w-xl mx-auto mb-8">
              The story continues — with every conversation you choose to have.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button asChild variant="hero" size="lg">
                <Link to="/membership">Join the Space</Link>
              </Button>
              <Button asChild variant="soft" size="lg">
                <Link to="/why/boundaries">Space Boundaries</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default GenesisPage;
