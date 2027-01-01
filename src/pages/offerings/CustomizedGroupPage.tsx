import { Sparkles } from "lucide-react";
import { OfferingPageTemplate } from "@/components/OfferingPageTemplate";

const CustomizedGroupPage = () => (
  <OfferingPageTemplate
    icon={Sparkles}
    label="Our Offerings"
    title="Customized Group"
    subtitle="Every community has its own story. Let's build yours."
    intro="Sometimes a ready-made circle is not quite the right fit. We collaborate with organizations, schools, companies, and community groups to design a Conversation Space that reflects your unique context and needs."
    color="bg-rose-50"
    iconColor="text-rose-600"
    features={[
      {
        title: "Tailored Design",
        desc: "We work with you to understand your community's needs and design a conversation format that feels natural and safe for your group.",
      },
      {
        title: "Flexible Format",
        desc: "Whether online or in-person, one session or ongoing — we adapt the space to fit your timeline and your people.",
      },
      {
        title: "Guided Partnership",
        desc: "Our team is with you every step — from planning to facilitation — to ensure the experience is meaningful and lasting.",
      },
    ]}
  />
);

export default CustomizedGroupPage;
