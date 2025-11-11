import React from 'react';
import { Github, Linkedin } from "lucide-react";

const Footer: React.FC = () => {
  return (
    <footer className="relative py-16 px-4 bg-gradient-to-b from-secondary/30 to-secondary/50 border-t border-border/50">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-3 text-muted-foreground text-lg">
            <span className="font-medium">© 2025 Devang Patel</span>
            <span className="text-border">•</span>
            
          </div>
          
          <div className="flex items-center gap-5">
            <a 
              href="https://github.com/devang1005" 
              target="_blank" 
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 hover:bg-primary text-primary hover:text-primary-foreground transition-all duration-300 hover:scale-110 shadow-lg hover:shadow-[var(--shadow-card-hover)]"
              aria-label="GitHub"
            >
              <Github className="w-6 h-6 group-hover:rotate-12 transition-transform" />
            </a>
            <a 
              href="https://www.linkedin.com/in/devang-ai/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 hover:bg-primary text-primary hover:text-primary-foreground transition-all duration-300 hover:scale-110 shadow-lg hover:shadow-[var(--shadow-card-hover)]"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-6 h-6 group-hover:rotate-12 transition-transform" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
