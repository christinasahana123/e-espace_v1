import { Button } from "@/components/ui/button";
import heroImg from "@/assets/hero-connect.jpg";
import { ArrowRight, Sparkles, ChevronDown } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";

interface HeroProps {
  headline?: React.ReactNode;
  subheading?: string;
  primaryCta?: { label: string; to: string };
  secondaryCta?: { label: string; to: string };
  scrollTarget?: string;
}

export const Hero = ({
  headline,
  subheading,
  primaryCta = { label: "Become a Member", to: "/membership" },
  secondaryCta = { label: "Explore the Space", to: "/offerings" },
  scrollTarget = "#content",
}: HeroProps) => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yImg = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const yText = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  const defaultHeadline = (
    <>
      {["Conversation", "Space", "Welcomes", "You"].map((w, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.6, delay: 0.2 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
          className={`inline-block mr-[0.25em] ${w === "Space" ? "text-primary" : ""}`}
        >
          {w}
        </motion.span>
      ))}
    </>
  );

  return (
    <section id="top" ref={ref} className="relative min-h-screen flex items-center pt-28 pb-16 overflow-hidden">
      <div className="absolute inset-0 bg-hero-gradient -z-20" />
      <div className="absolute inset-0 bg-grain -z-10 opacity-60" />
      <motion.div
        className="absolute -top-20 -left-20 w-[28rem] h-[28rem] rounded-full bg-primary/20 blur-3xl -z-10"
        animate={{ y: [0, -30, 0], x: [0, 20, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-40 -right-20 w-[26rem] h-[26rem] rounded-full bg-peach/50 blur-3xl -z-10"
        animate={{ y: [0, 30, 0], x: [0, -20, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="container-soft grid lg:grid-cols-2 gap-12 items-center px-6">
        <motion.div style={{ y: yText }}>
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-sm text-foreground/70 mb-6"
          >
            <Sparkles className="w-4 h-4 text-primary" />
            Connect with Self
          </motion.span>
          <h1 className="font-display text-4xl md:text-6xl font-semibold leading-[1.08] mb-6 text-balance">
            {headline ?? defaultHeadline}
          </h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="text-lg text-muted-foreground max-w-xl mb-8 leading-relaxed"
          >
            {subheading ?? "A non-judgmental and non-advisory space."}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.2 }}
            className="flex flex-wrap gap-4"
          >
            <Button asChild variant="hero" size="lg">
              <Link to={primaryCta.to}>{primaryCta.label} <ArrowRight className="w-4 h-4" /></Link>
            </Button>
            <Button asChild variant="soft" size="lg">
              <Link to={secondaryCta.to}>{secondaryCta.label}</Link>
            </Button>
          </motion.div>
        </motion.div>

        <motion.div className="relative" style={{ y: yImg, opacity }}>
          <div className="absolute inset-0 bg-primary-gradient rounded-[2.5rem] blur-2xl opacity-30 -z-10" />
          <motion.div
            className="glass rounded-[2.5rem] p-3 shadow-soft"
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            <motion.img
              src={heroImg}
              alt="Diverse people sitting together in a circle, sharing emotions in a safe community"
              width={1280}
              height={960}
              style={{ scale }}
              className="rounded-[2rem] w-full h-auto"
            />
          </motion.div>
        </motion.div>
      </div>

      <motion.a
        href={scrollTarget}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity }}
        aria-label="Scroll down"
      >
        <ChevronDown className="w-7 h-7" />
      </motion.a>
    </section>
  );
};
