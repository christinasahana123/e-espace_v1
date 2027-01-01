import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/anim/Reveal";
import { ArrowRight, Quote } from "lucide-react";

const WhyPage = () => {
  return (
    <Layout>
      {/* Page Header */}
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
            Our Purpose
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display text-4xl md:text-6xl font-semibold leading-tight text-balance"
          >
            Why <span className="text-primary">Conversation Space</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-muted-foreground text-lg mt-5 max-w-2xl mx-auto leading-relaxed"
          >
            We all carry emotions that often remain unspoken. Conversation Space exists to create a safe, warm home for those feelings — and the people who hold them.
          </motion.p>
        </div>
      </section>

      {/* Reading Passage */}
      <section className="section-padding">
        <div className="container-soft">
          <motion.article
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl mx-auto glass rounded-[2.25rem] p-8 sm:p-10 md:p-14 border border-border/50 shadow-card-soft relative overflow-hidden"
          >
            <div className="w-12 h-12 rounded-2xl bg-soft-gradient grid place-items-center mb-7">
              <Quote className="w-6 h-6 text-primary" strokeWidth={1.5} />
            </div>

            <div className="space-y-6">
              <p className="font-display text-xl md:text-2xl font-medium text-foreground leading-relaxed">
                Do you wish you had a space where you could talk about your inner thoughts, feelings, insecurities, fears &amp; doubts? A space where you would not be judged.
              </p>

              <div className="h-px w-16 bg-primary/30 rounded-full" />

              <p className="text-base md:text-lg text-muted-foreground leading-[1.85]">
                This Conversation space is aimed at creating a safe space among individuals to connect about our experiences of life by sharing our dilemmas, our confusions, the questions that come back to us ever so often which we may not have answers to, the angst &amp; hurts of daily living, our initiatives &amp; failures, exchanging notes on our fears, occasions where we do not feel strong enough, expressing feelings, making new meaningful connections, offering our reflections and learning from others.
              </p>

              <p className="text-base md:text-lg text-muted-foreground leading-[1.85]">
                The space gives an opportunity to pay attention to what happens inside us and observe in a non-judgmental way. Getting in touch with one’s emotion helps individuals to feel lighter, liberated and connected.
              </p>
            </div>
          </motion.article>
        </div>
      </section>

      {/* Navigation Buttons */}
      <section className="py-20 px-6">
        <div className="container-soft">
          <Reveal className="text-center mb-10">
            <h2 className="font-display text-2xl md:text-3xl font-semibold text-balance">Explore our story further</h2>
            <p className="text-muted-foreground mt-3 max-w-lg mx-auto">Understand how Conversation Space came to be, and the gentle boundaries that make it safe.</p>
          </Reveal>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button asChild variant="hero" size="lg">
              <Link to="/why/genesis">
                Genesis of CS <ArrowRight className="w-4 h-4 ml-1" />
              </Link>
            </Button>
            <Button asChild variant="soft" size="lg">
              <Link to="/why/boundaries">
                Space Boundaries <ArrowRight className="w-4 h-4 ml-1" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default WhyPage;
