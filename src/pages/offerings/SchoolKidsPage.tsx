import { GraduationCap } from "lucide-react";
import { OfferingPageTemplate } from "@/components/OfferingPageTemplate";

const SchoolKidsPage = () => (
  <OfferingPageTemplate
    icon={GraduationCap}
    label="Our Offerings"
    title="School Kids"
    subtitle="A safe space to feel, express and belong."
    intro="Children carry big emotions in small bodies. Our school kids programme creates a warm, guided space where children aged 8–16 can talk about what they feel — freely, safely, and without judgment."
    color="bg-emerald-50"
    iconColor="text-emerald-600"
    features={[
      {
        title: "Emotional Vocabulary",
        desc: "Children learn to name and understand their feelings through gentle, age-appropriate conversations and creative expression.",
      },
      {
        title: "Peer Connection",
        desc: "Small, moderated groups help children feel less alone and build the confidence to share and listen.",
      },
      {
        title: "Safe Expression",
        desc: "A guided, judgment-free environment where every feeling is valid and every child is heard with care.",
      },
    ]}
  />
);

export default SchoolKidsPage;
