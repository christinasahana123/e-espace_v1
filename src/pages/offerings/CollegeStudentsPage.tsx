import { Users } from "lucide-react";
import { OfferingPageTemplate } from "@/components/OfferingPageTemplate";

const CollegeStudentsPage = () => (
  <OfferingPageTemplate
    icon={Users}
    label="Our Offerings"
    title="College Students"
    subtitle="You are more than your grades and your pressure."
    intro="The college years are exhilarating and exhausting. Academic stress, relationship shifts, identity questions — our college student space is a place to breathe, share, and rediscover yourself among peers who truly understand."
    color="bg-sky-50"
    iconColor="text-sky-600"
    features={[
      {
        title: "Peer Listening Circles",
        desc: "Moderated small groups where students share openly and listen without judgment — building real connection beyond campus life.",
      },
      {
        title: "Stress & Pressure Release",
        desc: "A space to voice the weight of expectations, deadlines and comparisons — and feel lighter for having spoken.",
      },
      {
        title: "Identity & Belonging",
        desc: "Explore questions about who you are and where you belong, in a warm, inclusive community that holds space for every story.",
      },
    ]}
  />
);

export default CollegeStudentsPage;
