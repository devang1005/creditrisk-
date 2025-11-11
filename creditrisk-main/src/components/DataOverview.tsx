import { Database, Users, Target } from "lucide-react";
import { Card } from "@/components/ui/card";

const DataOverview = () => {
  const dataPoints = [
    {
      icon: Database,
      title: "50,000",
      subtitle: "Loan Applicant Records",
      description: "Comprehensive dataset covering diverse borrower profiles"
    },
    {
      icon: Users,
      title: "Key Features",
      subtitle: "Age • Income • Credit History",
      description: "Loan Amount • Employment Status • More"
    },
    {
      icon: Target,
      title: "Goal",
      subtitle: "Predict Credit Risk",
      description: "Classify into Low, Medium, or High Risk categories"
    }
  ];

  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="text-center space-y-4 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            Data Overview
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A robust dataset powering intelligent credit decisions
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 animate-fade-in-up animate-delay-200">
          {dataPoints.map((point, index) => (
            <Card 
              key={index}
              className="relative p-10 text-center space-y-6 border-2 border-transparent hover:border-primary/30 transition-all duration-500 hover:shadow-[var(--shadow-card-hover)] bg-gradient-to-br from-card to-secondary/30 group overflow-hidden hover-lift"
            >
              {/* Decorative corner gradient */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary/10 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="relative">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-primary/15 to-primary-light/10 rounded-2xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg">
                  <point.icon className="w-10 h-10 text-primary" />
                </div>
              </div>
              
              <div className="relative space-y-3">
                <h3 className="text-4xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">
                  {point.title}
                </h3>
                
                <p className="text-xl font-semibold bg-gradient-to-r from-primary to-primary-light bg-clip-text text-transparent">
                  {point.subtitle}
                </p>
                
                <p className="text-base text-muted-foreground leading-relaxed">
                  {point.description}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DataOverview;
