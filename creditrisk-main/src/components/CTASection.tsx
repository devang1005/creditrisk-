import { Button } from "@/components/ui/button";
import { Mail } from "lucide-react";

const CTASection = () => {
  return (
    <section className="relative py-28 px-4 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary-light/5"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[100px]"></div>
      
      <div className="relative max-w-5xl mx-auto text-center space-y-10 animate-fade-in-up">
        <div className="space-y-6">
          <h2 className="text-5xl md:text-6xl font-bold text-foreground">
            Explore More
          </h2>
          
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto">
            Connect with me to discuss this project and explore collaboration opportunities
          </p>
        </div>
        
        <div className="flex justify-center pt-6">
          <Button 
            size="lg" 
            variant="outline"
            className="text-lg px-12 py-7 border-2 border-primary/30 hover:border-primary text-foreground hover:bg-primary/5 backdrop-blur-sm transition-all duration-500 hover:scale-105 shadow-lg group"
            asChild
          >
            <a href="https://www.linkedin.com/in/devang-ai/" target="_blank" rel="noopener noreferrer">
              <Mail className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
              Contact Me
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
