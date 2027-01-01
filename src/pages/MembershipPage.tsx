import { Layout } from "@/components/Layout";
import { MembershipForm } from "@/components/MembershipForm";
import { motion } from "framer-motion";

const MembershipPage = () => {
  return (
    <Layout>
      {/* Header */}
      <section className="relative pt-36 pb-16 overflow-hidden bg-hero-gradient">
        <div className="absolute inset-0 bg-grain opacity-60 -z-10" />
        <motion.div
          className="absolute -top-10 left-[-5%] w-80 h-80 rounded-full bg-primary/15 blur-3xl -z-10"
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
            Membership
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display text-4xl md:text-6xl font-semibold leading-tight text-balance"
          >
            Join the space, <span className="text-primary">gently.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-muted-foreground text-lg mt-5 max-w-2xl mx-auto leading-relaxed"
          >
            There is no pressure, no judgment — just a warm welcome whenever you are ready. Tell us a little about yourself and we will find the right space for you.
          </motion.p>
        </div>
      </section>

      {/* Full Membership Form */}
      <MembershipForm />
    </Layout>
  );
};

export default MembershipPage;
