import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight, ShieldCheck, AlertCircle, Users } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/anim/Reveal";

const boundaryPoints = [
  {
    number: "01",
    icon: ShieldCheck,
    text: "This is not a counselling session or in lieu of any Psychotherapy.",
  },
  {
    number: "02",
    icon: AlertCircle,
    text: "This group is not for people under treatment for clinical depression, under medication for any psychotherapy or under intoxication.",
  },
  {
    number: "03",
    icon: Users,
    text: "Anyone who wishes to reach out & connect with others and share their personal stories are welcome.",
  },
];

const BoundariesPage = () => {
  return (
    <Layout>
      {/* Header */}
      <section className="relative pt-36 pb-20 overflow-hidden bg-hero-gradient">
        <div className="absolute inset-0 bg-grain opacity-60 -z-10" />
        <motion.div
          className="absolute -top-10 right-[-5%] w-72 h-72 rounded-full bg-primary/15 blur-3xl -z-10"
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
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
              Space Boundaries
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-display text-4xl md:text-6xl font-semibold leading-tight text-balance"
            >
              The gentle promises <span className="text-primary">we keep</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-muted-foreground text-lg mt-5 max-w-2xl mx-auto leading-relaxed"
            >
              Conversation Space is built on trust. These boundaries are not rules — they are the foundations of safety that allow every conversation to flourish.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Space Boundaries */}
      <section className="section-padding">
        <div className="container-soft">
          <Reveal className="text-center mb-12">
            <h2 className="font-display text-2xl md:text-3xl font-semibold text-foreground">
              Space boundaries:
            </h2>
          </Reveal>
          <Stagger className="grid md:grid-cols-3 gap-6 perspective">
            {boundaryPoints.map((point) => (
              <StaggerItem key={point.number}>
                <motion.div
                  whileHover={{ rotateX: 4, rotateY: -4, y: -10 }}
                  transition={{ type: "spring", stiffness: 200, damping: 18 }}
                  className="preserve-3d h-full rounded-[2rem] bg-card p-8 md:p-10 shadow-card-soft border border-border/60 flex flex-col"
                >
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-16 h-16 rounded-2xl bg-soft-gradient grid place-items-center">
                      <point.icon className="w-8 h-8 text-primary" strokeWidth={1.5} />
                    </div>
                    <span className="font-display text-sm font-semibold text-primary/70 bg-primary/10 px-3 py-1 rounded-full">
                      {point.number}
                    </span>
                  </div>
                  <p className="text-foreground/90 text-base md:text-lg leading-relaxed flex-1">
                    {point.text}
                  </p>
                </motion.div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Quote Banner */}
      <section className="px-6 pb-20">
        <div className="container-soft">
          <Reveal variant="scale" delay={0.2}>
            <div className="rounded-[2.5rem] bg-primary-gradient p-12 md:p-16 text-center shadow-soft">
              <p className="font-display text-2xl md:text-4xl font-semibold text-primary-foreground leading-snug text-balance">
                "Everyone deserves a respectful space to connect."
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Bottom CTAs */}
      <section className="py-12 px-6">
        <div className="container-soft text-center">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button asChild variant="hero" size="lg">
              <Link to="/membership">Become a Member <ArrowRight className="w-4 h-4 ml-1" /></Link>
            </Button>
            <Button asChild variant="soft" size="lg">
              <Link to="/why/genesis">Genesis of CS</Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default BoundariesPage;
