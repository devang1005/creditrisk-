import { Card } from "@/components/ui/card";
import { Lightbulb, TrendingUp, Shield, Clock } from "lucide-react";

const Conclusion = () => {
  const insights = [
    {
      icon: TrendingUp,
      text: "Machine learning significantly outperforms traditional credit scoring methods"
    },
    {
      icon: Shield,
      text: "Reduces financial risk by accurately identifying high-risk borrowers"
    },
    {
      icon: Clock,
      text: "Enables faster, data-driven lending decisions in real-time"
    }
  ];

  return (
    <section className="py-20 px-4 bg-secondary/30">
      <div className="max-w-5xl mx-auto space-y-12">
        <div className="text-center space-y-6 animate-fade-in-up">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-primary/20 to-primary-light/10 rounded-2xl mb-4 shadow-lg animate-scale-in animate-delay-100">
            <Lightbulb className="w-10 h-10 text-primary" />
          </div>
          
          <h2 className="text-5xl md:text-6xl font-bold text-foreground">
            Key Insights
          </h2>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 animate-fade-in-up animate-delay-200">
          {insights.map((insight, index) => (
            <Card 
              key={index}
              className="relative p-8 space-y-5 border-2 border-transparent hover:border-primary/30 transition-all duration-500 hover:shadow-[var(--shadow-card-hover)] bg-gradient-to-br from-card to-secondary/20 group overflow-hidden hover-lift"
            >
              {/* Decorative element */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-primary-light to-primary transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-700"></div>
              
              <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br from-primary/20 to-primary-light/10 rounded-2xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg">
                <insight.icon className="w-7 h-7 text-primary" />
              </div>
              
              <p className="text-lg text-foreground leading-relaxed group-hover:text-primary/90 transition-colors duration-300">
                {insight.text}
              </p>
            </Card>
          ))}
        </div>
        
        <div className="text-center animate-fade-in-up animate-delay-300">
          <Card className="relative p-12 bg-gradient-to-br from-primary/10 via-primary/5 to-transparent border-2 border-primary/20 overflow-hidden group">
            {/* Glow effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
            
            <p className="relative text-xl md:text-2xl text-foreground leading-relaxed">
              This project demonstrates how <span className="font-bold text-primary">machine learning</span> can 
              transform credit evaluation, enabling financial institutions to make 
              <span className="font-bold text-primary"> faster, more accurate, and data-driven</span> lending 
              decisions that benefit both lenders and borrowers.
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Conclusion;
