import { useState } from "react";
import { z } from "zod";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Instagram, Twitter, Facebook } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Reveal, Stagger, StaggerItem } from "@/components/anim/Reveal";

const schema = z.object({
  name: z.string().trim().min(1).max(80),
  email: z.string().trim().email().max(160),
  message: z.string().trim().min(5).max(800),
});

const cards = [
  { icon: Mail, label: "Email us", value: "hello@eandespace.com" },
  { icon: Phone, label: "Call us", value: "+91 90000 00000" },
  { icon: MapPin, label: "Find us", value: "A safe space, everywhere" },
];

export const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const r = schema.safeParse(form);
    if (!r.success) { toast.error("Please fill in all fields correctly."); return; }
    toast.success("Message sent. We'll get back to you soon. 💚");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="section-padding relative overflow-hidden">
      <div className="container-soft">
        <Reveal className="text-center mb-14">
          <span className="text-primary font-medium text-sm uppercase tracking-wide">Contact</span>
          <h2 className="font-display text-3xl md:text-5xl font-semibold mt-3 text-balance">We'd love to hear from you</h2>
        </Reveal>

        <Stagger className="grid sm:grid-cols-3 gap-5 mb-12">
          {cards.map((c) => (
            <StaggerItem key={c.label}>
              <motion.div
                whileHover={{ y: -8 }}
                animate={{ y: [0, -6, 0] }}
                transition={{ y: { duration: 4, repeat: Infinity, ease: "easeInOut" } }}
                className="glass rounded-3xl p-6 text-center shadow-card-soft"
              >
                <div className="w-14 h-14 rounded-2xl bg-soft-gradient grid place-items-center mx-auto mb-4">
                  <c.icon className="w-6 h-6 text-primary" />
                </div>
                <div className="text-xs text-muted-foreground mb-1">{c.label}</div>
                <div className="font-medium">{c.value}</div>
              </motion.div>
            </StaggerItem>
          ))}
        </Stagger>

        <div className="grid lg:grid-cols-2 gap-6 items-stretch">
          <Reveal variant="right" className="h-full">
            <div className="rounded-[2rem] overflow-hidden h-full min-h-[22rem] shadow-card-soft border border-border/50">
              <iframe
                title="E & E Space location"
                src="https://www.openstreetmap.org/export/embed.html?bbox=72.77%2C18.92%2C72.92%2C19.10&layer=mapnik"
                className="w-full h-full min-h-[22rem] grayscale-[0.2]"
                loading="lazy"
              />
            </div>
          </Reveal>

          <Reveal variant="left">
            <form onSubmit={onSubmit} className="glass rounded-[2rem] p-8 space-y-5 shadow-card-soft">
              <div>
                <Label htmlFor="cname">Name</Label>
                <Input id="cname" value={form.name} maxLength={80} onChange={(e) => setForm({ ...form, name: e.target.value })} className="mt-1.5 rounded-xl" />
              </div>
              <div>
                <Label htmlFor="cemail">Email</Label>
                <Input id="cemail" type="email" value={form.email} maxLength={160} onChange={(e) => setForm({ ...form, email: e.target.value })} className="mt-1.5 rounded-xl" />
              </div>
              <div>
                <Label htmlFor="cmsg">Message</Label>
                <Textarea id="cmsg" rows={4} value={form.message} maxLength={800} onChange={(e) => setForm({ ...form, message: e.target.value })} className="mt-1.5 rounded-xl" />
              </div>
              <Button type="submit" variant="hero" size="lg" className="w-full">Send Message</Button>
              <div className="flex gap-3 justify-center pt-2">
                {[Instagram, Twitter, Facebook].map((Icon, i) => (
                  <motion.a key={i} href="#" aria-label="social" whileHover={{ scale: 1.15, y: -3 }} className="w-11 h-11 grid place-items-center rounded-full bg-soft-gradient">
                    <Icon className="w-4 h-4 text-primary" />
                  </motion.a>
                ))}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
