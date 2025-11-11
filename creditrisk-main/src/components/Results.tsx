import { Card } from "@/components/ui/card";
import { TrendingUp, Award, Target, Zap } from "lucide-react";

const Results = () => {
  const metrics = [
    {
      icon: Award,
      label: "Accuracy",
      value: "93%",
      color: "text-primary"
    },
    {
      icon: TrendingUp,
      label: "AUC Score",
      value: "0.91",
      color: "text-primary-light"
    },
    {
      icon: Target,
      label: "Precision",
      value: "0.87",
      color: "text-primary"
    },
    {
      icon: Zap,
      label: "Best Model",
      value: "XGBoost",
      color: "text-primary-dark"
    }
  ];

  return (
    <section id="results" className="py-20 px-4">
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="text-center space-y-4 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            Model Performance
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Exceptional accuracy in predicting credit risk
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 animate-fade-in-up animate-delay-200">
          {metrics.map((metric, index) => (
            <Card 
              key={index}
              className="relative p-8 text-center space-y-6 border-2 border-transparent hover:border-primary/40 transition-all duration-500 hover:shadow-[var(--shadow-card-hover)] bg-gradient-to-br from-card via-secondary/10 to-primary/5 group overflow-hidden hover-lift"
            >
              {/* Animated background gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              {/* Decorative corner */}
              <div className="absolute -top-8 -right-8 w-24 h-24 bg-primary/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700"></div>
              
              <div className="relative">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary/20 to-primary-light/10 rounded-2xl group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 shadow-lg">
                  <metric.icon className={`w-8 h-8 ${metric.color}`} />
                </div>
              </div>
              
              <div className="relative space-y-2">
                <div className={`text-5xl font-bold ${metric.color} group-hover:scale-110 transition-transform duration-300`}>
                  {metric.value}
                </div>
                <div className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                  {metric.label}
                </div>
              </div>
            </Card>
          ))}
        </div>
        
        <div className="max-w-4xl mx-auto text-center animate-fade-in-up animate-delay-300">
          <Card className="relative p-10 bg-gradient-to-br from-primary/10 via-primary/5 to-transparent border-2 border-primary/20 overflow-hidden group">
            {/* Animated shimmer effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
            
            <p className="relative text-xl md:text-2xl text-foreground leading-relaxed">
              The <span className="font-bold text-primary">XGBoost classifier</span> achieved 
              the best accuracy, showing excellent predictive power on unseen data. This model 
              can significantly reduce loan defaults by identifying high-risk applicants with 
              <span className="font-bold text-primary text-2xl md:text-3xl"> 93% accuracy</span>.
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Results;
