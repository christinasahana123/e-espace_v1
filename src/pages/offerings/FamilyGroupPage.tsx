import { Home } from "lucide-react";
import { OfferingPageTemplate } from "@/components/OfferingPageTemplate";

const FamilyGroupPage = () => (
  <OfferingPageTemplate
    icon={Home}
    label="Our Offerings"
    title="Family Group"
    subtitle="Home is where the conversations should feel safest."
    intro="Families are complex, beautiful, and sometimes hard. Our family group space brings parents, siblings and loved ones into a shared circle — where understanding replaces distance and connection becomes possible again."
    color="bg-amber-50"
    iconColor="text-amber-600"
    features={[
      {
        title: "Family Conversation Circles",
        desc: "Moderated sessions where family members can share feelings in a structured, calm environment guided by empathy.",
      },
      {
        title: "Cross-generational Understanding",
        desc: "Bridge the gap between parents and children, grandparents and grandchildren — through honest, kind dialogue.",
      },
      {
        title: "Rebuilding Connection",
        desc: "For families navigating distance, grief, change or conflict — a gentle space to come back to each other.",
      },
    ]}
  />
);

export default FamilyGroupPage;
