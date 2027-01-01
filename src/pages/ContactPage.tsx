import { Layout } from "@/components/Layout";
import { Contact } from "@/components/Contact";
import { motion } from "framer-motion";

const ContactPage = () => {
  return (
    <Layout>
      {/* Header */}
      <section className="relative pt-36 pb-16 overflow-hidden bg-hero-gradient">
        <div className="absolute inset-0 bg-grain opacity-60 -z-10" />
        <div className="container-soft px-6 text-center">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-primary font-medium text-sm uppercase tracking-widest block mb-4"
          >
            Contact Us
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display text-4xl md:text-6xl font-semibold leading-tight text-balance"
          >
            We'd love to <span className="text-primary">hear from you</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-muted-foreground text-lg mt-5 max-w-2xl mx-auto leading-relaxed"
          >
            Have a question, a thought, or simply want to know more? Reach out — we respond with warmth and care.
          </motion.p>
        </div>
      </section>

      {/* Full Contact Component */}
      <Contact />
    </Layout>
  );
};

export default ContactPage;
