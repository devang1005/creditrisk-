import { Card } from "@/components/ui/card";
import { Sparkles, Brain, BarChart3 } from "lucide-react";

const Methodology = () => {
  const steps = [
    {
      icon: Sparkles,
      number: "01",
      title: "Data Cleaning & Feature Engineering",
      description: "Preprocessed raw data, handled missing values, and engineered meaningful features to improve model performance"
    },
    {
      icon: Brain,
      number: "02",
      title: "Model Training",
      description: "Trained multiple algorithms including Logistic Regression, Random Forest, and XGBoost to find the best performer"
    },
    {
      icon: BarChart3,
      number: "03",
      title: "Evaluation & Validation",
      description: "Assessed models using Accuracy, Precision, Recall, and ROC-AUC scores on test data"
    }
  ];

  return (
    <section className="py-20 px-4 bg-secondary/30">
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="text-center space-y-4 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            How It Works
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A systematic approach to building an accurate credit risk model
          </p>
        </div>
        
        <div className="relative">
          {/* Connection line */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-primary-light to-primary -translate-x-1/2 opacity-20"></div>
          
          <div className="space-y-12 animate-fade-in-up animate-delay-200">
            {steps.map((step, index) => (
              <Card 
                key={index}
                className="relative p-10 border-2 border-transparent hover:border-primary/30 transition-all duration-500 hover:shadow-[var(--shadow-card-hover)] bg-gradient-to-r from-card to-secondary/20 group overflow-hidden"
              >
                {/* Progress indicator */}
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-primary via-primary-light to-primary transform origin-top scale-y-0 group-hover:scale-y-100 transition-transform duration-700"></div>
                
                <div className="flex flex-col md:flex-row gap-8 items-start md:items-center">
                  <div className="flex items-center gap-8">
                    <div className="relative flex items-center justify-center w-24 h-24 bg-gradient-to-br from-primary/15 to-primary-light/10 rounded-2xl shrink-0 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg">
                      <step.icon className="w-12 h-12 text-primary relative z-10" />
                      {/* Glow effect */}
                      <div className="absolute inset-0 bg-primary/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    </div>
                    
                    <div className="hidden md:block text-7xl font-bold bg-gradient-to-br from-primary/20 to-primary-light/10 bg-clip-text text-transparent">
                      {step.number}
                    </div>
                  </div>
                  
                  <div className="flex-1 space-y-3">
                    <h3 className="text-2xl md:text-3xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">
                      {step.title}
                    </h3>
                    <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Methodology;
