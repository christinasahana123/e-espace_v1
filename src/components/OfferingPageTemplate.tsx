import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight, LucideIcon } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/anim/Reveal";

interface Feature {
  title: string;
  desc: string;
}

interface OfferingPageTemplateProps {
  icon: LucideIcon;
  label: string;
  title: string;
  subtitle: string;
  intro: string;
  color: string;
  iconColor: string;
  features: Feature[];
}

export const OfferingPageTemplate = ({
  icon: Icon,
  label,
  title,
  subtitle,
  intro,
  color,
  iconColor,
  features,
}: OfferingPageTemplateProps) => {
  return (
    <Layout>
      {/* Header */}
      <section className="relative pt-36 pb-20 overflow-hidden bg-hero-gradient">
        <div className="absolute inset-0 bg-grain opacity-60 -z-10" />
        <motion.div
          className="absolute top-10 left-[-10%] w-80 h-80 rounded-full bg-primary/15 blur-3xl -z-10"
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="container-soft px-6">
          <motion.div
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6"
          >
            <Link to="/offerings" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-smooth">
              <ArrowLeft className="w-4 h-4" /> All Offerings
            </Link>
          </motion.div>
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className={`w-20 h-20 rounded-2xl ${color} grid place-items-center mx-auto mb-6`}
            >
              <Icon className={`w-10 h-10 ${iconColor}`} strokeWidth={1.5} />
            </motion.div>
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-primary font-medium text-sm uppercase tracking-widest block mb-3"
            >
              {label}
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-display text-4xl md:text-6xl font-semibold leading-tight text-balance"
            >
              {title}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.35 }}
              className="text-primary font-medium text-lg mt-2"
            >
              {subtitle}
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.45 }}
              className="text-muted-foreground text-base mt-4 max-w-2xl mx-auto leading-relaxed"
            >
              {intro}
            </motion.p>
          </div>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="section-padding">
        <div className="container-soft">
          <Reveal className="text-center mb-12">
            <h2 className="font-display text-2xl md:text-3xl font-semibold">What this space offers</h2>
          </Reveal>
          <Stagger className="grid md:grid-cols-3 gap-6">
            {features.map((f) => (
              <StaggerItem key={f.title}>
                <div className="h-full rounded-[1.75rem] bg-card border border-border/60 p-7 shadow-card-soft">
                  <div className={`w-12 h-12 rounded-xl ${color} grid place-items-center mb-4`}>
                    <Icon className={`w-6 h-6 ${iconColor}`} strokeWidth={1.5} />
                  </div>
                  <h3 className="font-display text-lg font-semibold mb-2">{f.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{f.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-20">
        <div className="container-soft">
          <Reveal variant="scale">
            <div className="rounded-[2.5rem] bg-primary-gradient p-12 md:p-14 text-center shadow-soft">
              <p className="font-display text-2xl md:text-3xl font-semibold text-primary-foreground text-balance max-w-lg mx-auto mb-6">
                Ready to join this space?
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90 rounded-full px-8 font-semibold">
                  <Link to="/membership">Become a Member <ArrowRight className="w-4 h-4 ml-1" /></Link>
                </Button>
                <Button asChild size="lg" className="bg-white/20 text-white hover:bg-white/30 rounded-full px-8 font-semibold border border-white/30">
                  <Link to="/offerings">All Offerings</Link>
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </Layout>
  );
};
