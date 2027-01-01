import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, MessageCircleHeart, BookOpen, Users, Star, Image, Mail, Sparkles } from "lucide-react";
import { Hero } from "@/components/Hero";
import { BodilyMapsOfEmotions } from "@/components/BodilyMapsOfEmotions";
import { Testimonials } from "@/components/Testimonials";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Reveal, Stagger, StaggerItem } from "@/components/anim/Reveal";

const previews = [
  {
    icon: MessageCircleHeart,
    title: "Why Conversation Space",
    desc: "Discover why gentle, non-judgmental spaces are at the heart of our community.",
    links: [
      { label: "Genesis of CS", to: "/why/genesis" },
      { label: "Space Boundaries", to: "/why/boundaries" },
      { label: "Interactive Emotion Release", to: "/why" }
    ],
    to: "/why",
    color: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
    badge: "Purpose"
  },
  {
    icon: Users,
    title: "Our Offerings",
    desc: "Dedicated circles for school kids, college students, professionals, and families.",
    links: [
      { label: "School & College Groups", to: "/offerings/college-students" },
      { label: "Working Professionals", to: "/offerings/professionals" },
      { label: "Family Circles", to: "/offerings/family-group" }
    ],
    to: "/offerings",
    color: "bg-sky-500/10 text-sky-600 dark:text-sky-400 border-sky-500/20",
    badge: "Programs"
  },
  {
    icon: Star,
    title: "Community Voices",
    desc: "Hear the honest, warm experiences from members of our safe space.",
    links: [
      { label: "Student Stories", to: "/testimonials" },
      { label: "Parent Testimonials", to: "/testimonials" },
      { label: "Professional Experiences", to: "/testimonials" }
    ],
    to: "/testimonials",
    color: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
    badge: "Impact"
  },
  {
    icon: BookOpen,
    title: "Become a Member",
    desc: "A gentle, private onboarding process with zero clinical promises.",
    links: [
      { label: "Join a Group Circle", to: "/membership" },
      { label: "Confidential Form", to: "/membership" },
      { label: "Free to Begin", to: "/membership" }
    ],
    to: "/membership",
    color: "bg-violet-500/10 text-violet-600 dark:text-violet-400 border-violet-500/20",
    badge: "Join Us"
  },
  {
    icon: Mail,
    title: "Reach Out to Us",
    desc: "Have any questions or need custom group collaborations? We are here to listen.",
    links: [
      { label: "Send a Message", to: "/contact" },
      { label: "Find Our Location", to: "/contact" },
      { label: "Social Connections", to: "/contact" }
    ],
    to: "/contact",
    color: "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20",
    badge: "Support"
  },
];

const Index = () => {
  return (
    <Layout>
      {/* Hero */}
      <Hero scrollTarget="#content" />

      {/* Bodily Maps of Emotions Interactive Visualization */}
      <div id="content">
        <BodilyMapsOfEmotions />
      </div>

      {/* Main Content Area with elegant dynamic background */}
      <div className="relative overflow-hidden py-24 md:py-32">
        {/* Soft floating dynamic auras */}
        <div className="absolute inset-0 bg-soft-gradient -z-20 opacity-30" />
        <div className="absolute inset-0 bg-grain -z-10 opacity-30" />
        <motion.div
          className="absolute top-1/4 left-[-10%] w-[35rem] h-[35rem] rounded-full bg-primary/8 blur-[120px] -z-10"
          animate={{
            x: [0, 30, 0],
            y: [0, -40, 0],
            scale: [1, 1.1, 1]
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-1/4 right-[-10%] w-[35rem] h-[35rem] rounded-full bg-peach/30 blur-[120px] -z-10"
          animate={{
            x: [0, -30, 0],
            y: [0, 40, 0],
            scale: [1, 1.05, 1]
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="container-soft px-6 md:px-10">
          <Stagger className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {previews.map((p, idx) => (
              <StaggerItem key={p.to}>
                <motion.div
                  whileHover={{ y: -8 }}
                  transition={{ type: "spring", stiffness: 220, damping: 18 }}
                  className="h-full"
                >
                  <div className="relative group flex flex-col h-full rounded-[2.25rem] glass border border-white/50 p-8 shadow-card hover:shadow-soft transition-all duration-500 overflow-hidden">
                    {/* Hover Card Glow Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />
                    
                    {/* Header badge & icon */}
                    <div className="flex items-center justify-between mb-6">
                      <div className={`w-14 h-14 rounded-2xl ${p.color} border grid place-items-center`}>
                        <p.icon className="w-7 h-7" strokeWidth={1.5} />
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground bg-muted px-2.5 py-1 rounded-full border border-border/40">
                        {p.badge}
                      </span>
                    </div>

                    {/* Title & Desc */}
                    <h3 className="font-display text-2xl font-bold mb-3 tracking-tight group-hover:text-primary transition-colors duration-300">
                      {p.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-6 flex-1">
                      {p.desc}
                    </p>

                    {/* Interactive Sub-Links */}
                    <ul className="space-y-2.5 mb-8 border-t border-border/40 pt-5">
                      {p.links.map((link) => (
                        <li key={link.label}>
                          <Link
                            to={link.to}
                            className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary font-medium transition-smooth"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-primary/40 group-hover:bg-primary transition-colors" />
                            {link.label}
                          </Link>
                        </li>
                      ))}
                    </ul>

                    {/* Main CTA */}
                    <Link
                      to={p.to}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-primary mt-auto"
                    >
                      Explore Section 
                      <span className="inline-block transform group-hover:translate-x-1.5 transition-transform duration-300">
                        <ArrowRight className="w-4 h-4" />
                      </span>
                    </Link>
                  </div>
                </motion.div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>

      {/* Testimonials Preview */}
      <Testimonials />

      {/* Membership CTA Strip */}
      <section className="px-6 py-24 relative overflow-hidden">
        {/* Soft background glows */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40rem] h-[25rem] rounded-full bg-primary/10 blur-[100px] -z-10" />
        
        <div className="container-soft">
          <Reveal variant="scale">
            <div className="relative rounded-[3rem] bg-primary-gradient p-12 md:p-20 text-center shadow-soft overflow-hidden flex flex-col items-center gap-6">
              {/* Subtle light overlay pattern inside CTA card */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.15),transparent_50%)] -z-10" />
              <div className="absolute inset-0 bg-grain opacity-10 -z-10" />
              
              <span className="inline-flex items-center gap-1 text-primary-foreground/80 font-semibold text-xs uppercase tracking-widest bg-white/10 px-3 py-1 rounded-full border border-white/15">
                <Sparkles className="w-3 h-3" /> Ready to find your space?
              </span>
              <h2 className="font-display text-3.5xl md:text-5xl font-bold text-primary-foreground text-balance max-w-2xl leading-tight">
                Become a part of our warm, peer-led community
              </h2>
              <p className="text-primary-foreground/85 text-base md:text-lg max-w-lg leading-relaxed mt-2">
                Join a dedicated circle designed for school kids, college students, parents, or working professionals. It is gentle, free, and completely judgment-free.
              </p>
              <Button asChild size="lg" className="bg-white text-primary hover:bg-white/95 rounded-full px-10 py-6 text-base font-bold shadow-soft transition-all duration-300 hover:scale-[1.04] mt-4">
                <Link to="/membership">Become a Member <ArrowRight className="w-5 h-5 ml-1.5" /></Link>
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Gallery Teaser */}
      <section className="section-padding bg-soft-gradient/20 relative overflow-hidden border-t border-border/40">
        <div className="container-soft text-center relative z-10">
          <Reveal>
            <span className="text-primary font-bold text-xs uppercase tracking-widest block mb-3">Moments</span>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-balance">Glimpses of belonging</h2>
            <p className="text-muted-foreground text-base md:text-lg max-w-md mx-auto mb-10 leading-relaxed">
              Step inside the warmth, silent comfort, and gentle human connections of our community spaces.
            </p>
            <Button asChild variant="soft" size="lg" className="rounded-full px-8 py-5 border border-primary/20 hover:bg-primary/5 transition-all duration-300">
              <Link to="/gallery"><Image className="w-4 h-4 mr-2" /> View Full Gallery</Link>
            </Button>
          </Reveal>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
