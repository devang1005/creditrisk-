import { AlertCircle } from "lucide-react";

const ProblemSection = () => {
  return (
    <section id="problem" className="py-24 px-4 relative overflow-hidden">{/* Decorative background */}
      {/* Decorative background */}
      <div className="absolute inset-0 bg-gradient-to-b from-secondary/20 via-secondary/40 to-secondary/20"></div>
      <div className="absolute top-0 left-1/4 w-72 h-72 bg-primary/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-primary-light/5 rounded-full blur-3xl"></div>
      
      <div className="relative max-w-5xl mx-auto text-center space-y-8 animate-fade-in-up">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-primary/20 to-primary-light/10 rounded-2xl mb-6 shadow-lg animate-scale-in">
          <AlertCircle className="w-10 h-10 text-primary" />
        </div>
        
        <h2 className="text-5xl md:text-6xl font-bold text-foreground">
          The Challenge
        </h2>
        
        <div className="max-w-4xl mx-auto">
          <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
            Financial institutions face significant losses from inaccurate credit assessments. 
            This project builds a machine learning model to classify loan applicants into 
            <span className="text-primary font-bold"> low, medium, or high risk categories</span>, 
            enabling data-driven lending decisions and reducing default rates.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;
