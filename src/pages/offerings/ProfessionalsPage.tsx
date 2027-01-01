import { Briefcase } from "lucide-react";
import { OfferingPageTemplate } from "@/components/OfferingPageTemplate";

const ProfessionalsPage = () => (
  <OfferingPageTemplate
    icon={Briefcase}
    label="Our Offerings"
    title="Professionals"
    subtitle="You deserve a space to exhale, too."
    intro="High performance does not have to mean silent suffering. Our professionals space is a confidential, peer-driven circle for working adults to decompress, reflect, and reconnect with what truly matters — away from targets and titles."
    color="bg-violet-50"
    iconColor="text-violet-600"
    features={[
      {
        title: "Confidential Peer Circles",
        desc: "A private space where working professionals can speak candidly without career repercussion — only warmth and understanding.",
      },
      {
        title: "Burnout & Stress",
        desc: "Voice the weight of overwork, people-pleasing and impossible standards — and find solidarity in shared experience.",
      },
      {
        title: "Reconnecting with Self",
        desc: "Beyond job titles and deliverables, rediscover who you are — in a space that sees you as a person first.",
      },
    ]}
  />
);

export default ProfessionalsPage;
