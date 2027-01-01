import { Layout } from "@/components/Layout";
import { Testimonials } from "@/components/Testimonials";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { Reveal } from "@/components/anim/Reveal";

const extendedTestimonials = [
  { quote: "I finally found a place where I felt heard. No one tried to fix me — they just listened.", name: "Aanya", role: "Student", color: "#A7D7A0" },
  { quote: "This space made me feel less alone during my hardest months. It changed everything.", name: "Rohan", role: "Parent", color: "#F4C8A8" },
  { quote: "Warm, calm and genuinely welcoming. I look forward to every conversation here.", name: "Maya", role: "Professional", color: "#9FC4E8" },
  { quote: "For the first time I could say how I really felt, and the world didn't end. It held me.", name: "Karan", role: "Member", color: "#C9B6E4" },
  { quote: "My daughter opened up in ways I never imagined possible. This space gave her words for her feelings.", name: "Priya", role: "Parent", color: "#F4C8A8" },
  { quote: "As a professional, I never thought I'd find a safe place to speak about my exhaustion. I was wrong.", name: "Arjun", role: "Professional", color: "#9FC4E8" },
  { quote: "The moderators are kind, the community is real, and the conversations are life-changing.", name: "Divya", role: "College Student", color: "#A7D7A0" },
  { quote: "I was skeptical at first, but within one session I felt like I had found my people.", name: "Rahul", role: "Member", color: "#C9B6E4" },
];

const TestimonialsPage = () => {
  return (
    <Layout>
      {/* Header */}
      <section className="relative pt-36 pb-20 overflow-hidden bg-hero-gradient">
        <div className="absolute inset-0 bg-grain opacity-60 -z-10" />
        <div className="container-soft px-6 text-center">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-primary font-medium text-sm uppercase tracking-widest block mb-4"
          >
            Voices
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display text-4xl md:text-6xl font-semibold leading-tight text-balance"
          >
            Stories from our <span className="text-primary">community</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-muted-foreground text-lg mt-5 max-w-2xl mx-auto leading-relaxed"
          >
            Real words from real people. No scripts, no performances — just the honest experience of being heard.
          </motion.p>
        </div>
      </section>

      {/* Featured Carousel */}
      <Testimonials />

      {/* Extended Grid */}
      <section className="section-padding">
        <div className="container-soft">
          <Reveal className="text-center mb-12">
            <h2 className="font-display text-2xl md:text-3xl font-semibold">More voices</h2>
            <p className="text-muted-foreground mt-3">Every story is unique. Every person is heard.</p>
          </Reveal>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {extendedTestimonials.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: (i % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="glass rounded-[1.75rem] p-7 flex flex-col gap-4"
              >
                <Quote className="w-7 h-7 text-primary opacity-60 shrink-0" />
                <p className="text-foreground/85 leading-relaxed text-sm flex-1">"{t.quote}"</p>
                <div className="flex items-center gap-3 pt-2 border-t border-border/50">
                  <div
                    className="w-10 h-10 rounded-full grid place-items-center font-semibold text-charcoal text-sm shrink-0"
                    style={{ background: t.color }}
                  >
                    {t.name[0]}
                  </div>
                  <div>
                    <div className="font-medium text-sm">{t.name}</div>
                    <div className="text-xs text-muted-foreground">{t.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default TestimonialsPage;
