import { useState } from "react";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CheckCircle2, Check } from "lucide-react";
import { toast } from "sonner";
import { Reveal } from "@/components/anim/Reveal";

const schema = z.object({
  name: z.string().trim().min(1, "Please share your name").max(80),
  email: z.string().trim().email("Please enter a valid email").max(160),
  phone: z.string().trim().min(7, "Please enter a valid phone number").max(20),
  city: z.string().trim().min(1, "Please enter your city").max(80),
  age: z.string().trim().max(3).optional().or(z.literal("")),
  group: z.string().min(1, "Please choose a group"),
  reason: z.string().trim().min(5, "Tell us a little more").max(800),
  agreed: z.literal(true, { errorMap: () => ({ message: "Please agree to continue" }) }),
});

const fieldVariants = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] as const } }),
};

interface MembershipFormProps {
  compact?: boolean;
}

export const MembershipForm = ({ compact = false }: MembershipFormProps) => {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", city: "", age: "", group: "", reason: "" });
  const [agreed, setAgreed] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = schema.safeParse({ ...form, agreed });
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.issues.forEach((i) => { fieldErrors[i.path[0] as string] = i.message; });
      setErrors(fieldErrors);
      toast.error("Please check the form and try again.");
      return;
    }
    setErrors({});
    setSubmitted(true);
    toast.success("Welcome to Conversation Space 💚");
  };

  const update = (k: string, v: string) => setForm((p) => ({ ...p, [k]: v }));

  return (
    <section id="join" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-soft-gradient -z-10 opacity-60" />
      <div className="container-soft">
        <div className={`grid ${compact ? "" : "lg:grid-cols-2"} gap-12 items-center`}>
          {!compact && (
            <Reveal variant="right">
              <span className="text-primary font-medium text-sm uppercase tracking-wide">Membership</span>
              <h2 className="font-display text-3xl md:text-5xl font-semibold mt-3 mb-5 text-balance">Join the space, gently.</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Tell us a little about you. There's no pressure, no judgment — just a warm welcome whenever you're ready.
              </p>
              <ul className="space-y-3 text-foreground/80">
                {["Private and confidential", "Moderated, kind communities", "Free to begin"].map((t) => (
                  <li key={t} className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-primary" /> {t}</li>
                ))}
              </ul>
            </Reveal>
          )}

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="glass rounded-[2rem] p-7 md:p-10 shadow-soft"
          >
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-10"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, damping: 12, delay: 0.1 }}
                    className="w-20 h-20 rounded-full bg-primary-gradient grid place-items-center mx-auto mb-6 shadow-soft"
                  >
                    <Check className="w-9 h-9 text-primary-foreground" strokeWidth={3} />
                  </motion.div>
                  <h3 className="font-display text-2xl font-semibold mb-3">Thank you for joining Conversation Space</h3>
                  <p className="text-muted-foreground">Our team will connect with you soon. Take care until then. 💚</p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={onSubmit}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                  className="space-y-4"
                >
                  <motion.div custom={0} variants={fieldVariants}>
                    <Label htmlFor="mf-name">Full Name</Label>
                    <Input id="mf-name" value={form.name} onChange={(e) => update("name", e.target.value)} maxLength={80} className="mt-1.5 rounded-xl" placeholder="Your full name" />
                    {errors.name && <p className="text-xs text-destructive mt-1">{errors.name}</p>}
                  </motion.div>

                  <motion.div custom={1} variants={fieldVariants} className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="mf-email">Email</Label>
                      <Input id="mf-email" type="email" value={form.email} onChange={(e) => update("email", e.target.value)} maxLength={160} className="mt-1.5 rounded-xl" placeholder="you@example.com" />
                      {errors.email && <p className="text-xs text-destructive mt-1">{errors.email}</p>}
                    </div>
                    <div>
                      <Label htmlFor="mf-phone">Phone Number</Label>
                      <Input id="mf-phone" type="tel" value={form.phone} onChange={(e) => update("phone", e.target.value)} maxLength={20} className="mt-1.5 rounded-xl" placeholder="+91 XXXXX XXXXX" />
                      {errors.phone && <p className="text-xs text-destructive mt-1">{errors.phone}</p>}
                    </div>
                  </motion.div>

                  <motion.div custom={2} variants={fieldVariants} className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="mf-city">City</Label>
                      <Input id="mf-city" value={form.city} onChange={(e) => update("city", e.target.value)} maxLength={80} className="mt-1.5 rounded-xl" placeholder="Your city" />
                      {errors.city && <p className="text-xs text-destructive mt-1">{errors.city}</p>}
                    </div>
                    <div>
                      <Label htmlFor="mf-age">Age <span className="text-muted-foreground text-xs">(optional)</span></Label>
                      <Input id="mf-age" inputMode="numeric" value={form.age} onChange={(e) => update("age", e.target.value.replace(/\D/g, ""))} maxLength={3} className="mt-1.5 rounded-xl" />
                    </div>
                  </motion.div>

                  <motion.div custom={3} variants={fieldVariants}>
                    <Label>Select Group</Label>
                    <Select value={form.group} onValueChange={(v) => update("group", v)}>
                      <SelectTrigger className="mt-1.5 rounded-xl"><SelectValue placeholder="Choose your group" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="school-kids">School Kids</SelectItem>
                        <SelectItem value="college-students">College Students</SelectItem>
                        <SelectItem value="family-group">Family Group</SelectItem>
                        <SelectItem value="professionals">Professionals</SelectItem>
                        <SelectItem value="customized-group">Customized Group</SelectItem>
                      </SelectContent>
                    </Select>
                    {errors.group && <p className="text-xs text-destructive mt-1">{errors.group}</p>}
                  </motion.div>

                  <motion.div custom={4} variants={fieldVariants}>
                    <Label htmlFor="mf-reason">Why would you like to join?</Label>
                    <Textarea id="mf-reason" value={form.reason} onChange={(e) => update("reason", e.target.value)} maxLength={800} rows={4} className="mt-1.5 rounded-xl" placeholder="A few words about what you hope to find here..." />
                    {errors.reason && <p className="text-xs text-destructive mt-1">{errors.reason}</p>}
                  </motion.div>

                  <motion.div custom={5} variants={fieldVariants} className="flex items-start gap-3 pt-1">
                    <Checkbox
                      id="mf-agree"
                      checked={agreed}
                      onCheckedChange={(v) => setAgreed(!!v)}
                      className="mt-0.5"
                    />
                    <label htmlFor="mf-agree" className="text-sm text-muted-foreground leading-relaxed cursor-pointer">
                      I understand that this is a peer support community and not a counselling or therapy service. I agree to participate respectfully.
                    </label>
                  </motion.div>
                  {errors.agreed && <p className="text-xs text-destructive">{errors.agreed}</p>}

                  <motion.div custom={6} variants={fieldVariants}>
                    <Button type="submit" variant="hero" size="lg" className="w-full">Submit Membership Request</Button>
                  </motion.div>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
