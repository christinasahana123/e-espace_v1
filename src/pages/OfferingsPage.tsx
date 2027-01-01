import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { ArrowRight, GraduationCap, Users, Home, Briefcase, Sparkles } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/anim/Reveal";

const offerings = [
  {
    icon: GraduationCap,
    title: "School Kids",
    desc: "A safe, nurturing space where children can express themselves, build emotional vocabulary, and feel understood.",
    color: "bg-emerald-50",
    iconColor: "text-emerald-600",
    to: "/offerings/school-kids",
  },
  {
    icon: Users,
    title: "College Students",
    desc: "Navigating academic pressure, identity and relationships? Find peers who genuinely understand.",
    color: "bg-sky-50",
    iconColor: "text-sky-600",
    to: "/offerings/college-students",
  },
  {
    icon: Home,
    title: "Family Group",
    desc: "Strengthen family bonds through conversations that bring understanding and connection home.",
    color: "bg-amber-50",
    iconColor: "text-amber-600",
    to: "/offerings/family-group",
  },
  {
    icon: Briefcase,
    title: "Professionals",
    desc: "A confidential space for working adults to decompress, share, and reconnect with themselves.",
    color: "bg-violet-50",
    iconColor: "text-violet-600",
    to: "/offerings/professionals",
  },
  {
    icon: Sparkles,
    title: "Customized Group",
    desc: "Have a specific community in mind? We collaborate to create a tailored Conversation Space just for you.",
    color: "bg-rose-50",
    iconColor: "text-rose-600",
    to: "/offerings/customized-group",
  },
];

const OfferingsPage = () => {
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
        <div className="container-soft px-6 text-center">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-primary font-medium text-sm uppercase tracking-widest block mb-4"
          >
            Our Offerings
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display text-4xl md:text-6xl font-semibold leading-tight text-balance"
          >
            Find your <span className="text-primary">space</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-muted-foreground text-lg mt-5 max-w-2xl mx-auto leading-relaxed"
          >
            Every person carries a different story. We create dedicated spaces for each chapter — so wherever you are in life, there is a place for you here.
          </motion.p>
        </div>
      </section>

      {/* Offering Cards */}
      <section className="section-padding">
        <div className="container-soft">
          <Stagger className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {offerings.map((o) => (
              <StaggerItem key={o.to}>
                <motion.div
                  whileHover={{ y: -8 }}
                  transition={{ type: "spring", stiffness: 260, damping: 20 }}
                  className="h-full"
                >
                  <Link
                    to={o.to}
                    className="group flex flex-col h-full rounded-[2rem] bg-card border border-border/60 p-8 shadow-card-soft hover:shadow-soft transition-all duration-300"
                  >
                    <div className={`w-16 h-16 rounded-2xl ${o.color} grid place-items-center mb-6`}>
                      <o.icon className={`w-8 h-8 ${o.iconColor}`} strokeWidth={1.5} />
                    </div>
                    <h3 className="font-display text-xl font-semibold mb-3">{o.title}</h3>
                    <p className="text-muted-foreground leading-relaxed flex-1 text-sm">{o.desc}</p>
                    <div className="flex items-center gap-1.5 mt-6 text-primary font-medium text-sm">
                      Know More <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                    </div>
                  </Link>
                </motion.div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-20">
        <div className="container-soft">
          <Reveal variant="scale">
            <div className="rounded-[2.5rem] bg-primary-gradient p-12 md:p-16 text-center shadow-soft">
              <p className="font-display text-2xl md:text-3xl font-semibold text-primary-foreground text-balance max-w-lg mx-auto mb-6">
                Not sure which space is right for you?
              </p>
              <p className="text-primary-foreground/80 max-w-md mx-auto mb-8 leading-relaxed">
                Reach out to us and we will help you find the perfect circle.
              </p>
              <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90 rounded-full px-8 font-semibold">
                <Link to="/contact">Contact Us <ArrowRight className="w-4 h-4 ml-1" /></Link>
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </Layout>
  );
};

export default OfferingsPage;
