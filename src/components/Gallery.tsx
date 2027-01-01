import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { Reveal } from "@/components/anim/Reveal";
import circleImg from "@/assets/gallery/circle.jpg";
import talkImg from "@/assets/gallery/talk.jpg";
import aloneImg from "@/assets/gallery/alone.jpg";
import handsImg from "@/assets/gallery/hands.jpg";
import friendsImg from "@/assets/gallery/friends.jpg";
import reflectImg from "@/assets/gallery/reflect.jpg";

const images = [
  { src: circleImg, alt: "People sharing in a circle", w: 800, h: 1000 },
  { src: talkImg, alt: "Two people in conversation", w: 800, h: 700 },
  { src: friendsImg, alt: "Friends laughing together", w: 800, h: 800 },
  { src: reflectImg, alt: "A person reflecting peacefully", w: 800, h: 1100 },
  { src: handsImg, alt: "Hands reaching out in support", w: 800, h: 600 },
  { src: aloneImg, alt: "A person by a window", w: 800, h: 900 },
];

export const Gallery = () => {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section id="gallery" className="section-padding">
      <div className="container-soft">
        <Reveal className="text-center mb-14">
          <span className="text-primary font-medium text-sm uppercase tracking-wide">Gallery</span>
          <h2 className="font-display text-3xl md:text-5xl font-semibold mt-3 text-balance">Moments of connection</h2>
        </Reveal>

        <div className="columns-2 md:columns-3 gap-4 [column-fill:_balance]">
          {images.map((img, i) => (
            <motion.button
              key={i}
              onClick={() => setActive(i)}
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ scale: 1.02 }}
              className="mb-4 block w-full overflow-hidden rounded-2xl shadow-card-soft group break-inside-avoid"
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                width={img.w}
                height={img.h}
                className="w-full h-auto transition-transform duration-700 group-hover:scale-105"
              />
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            className="fixed inset-0 z-[100] bg-charcoal/80 backdrop-blur-md grid place-items-center p-6"
          >
            <button onClick={() => setActive(null)} aria-label="Close" className="absolute top-6 right-6 w-11 h-11 rounded-full glass-dark grid place-items-center text-white">
              <X className="w-5 h-5" />
            </button>
            <motion.img
              key={active}
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              src={images[active].src}
              alt={images[active].alt}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85vh] max-w-full rounded-2xl shadow-soft"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
