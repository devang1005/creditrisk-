import { HeroSection } from "./HeroSection";
import { Icons } from "@/components/ui/icons";

const Hero = () => {
  return (
    <HeroSection
      badge={{
        text: "Machine Learning Project",
        action: {
          text: "View Details",
          href: "https://creditcardfinance.streamlit.app/",
        },
      }}
      title="Credit Risk Classification"
      description="Predicting loan default probability using machine learning. An AI-powered model that helps banks identify risky borrowers and reduce loan defaults using predictive analytics."
      actions={[
        {
          text: "View on GitHub",
          href: "https://github.com/devang1005/credit-risk-modeling",
          variant: "glow",
          icon: <Icons.gitHub className="h-5 w-5 group-hover:scale-110 transition-transform" />,
        },
      ]}
      image={{
        light: "",
        dark: "",
        alt: "",
      }}
    />
  );
};

export default Hero;
