import { Layout } from "@/components/Layout";
import { Gallery } from "@/components/Gallery";
import { motion } from "framer-motion";

const GalleryPage = () => {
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
            Gallery
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display text-4xl md:text-6xl font-semibold leading-tight text-balance"
          >
            Moments of <span className="text-primary">connection</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-muted-foreground text-lg mt-5 max-w-2xl mx-auto leading-relaxed"
          >
            A glimpse into the warmth, belonging, and humanity within our community. Click any image to view it fully.
          </motion.p>
        </div>
      </section>

      {/* Gallery Component */}
      <Gallery />
    </Layout>
  );
};

export default GalleryPage;
