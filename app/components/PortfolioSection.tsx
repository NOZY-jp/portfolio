"use client";

import PortfolioCard from "./PortfolioCard";
import { useScrollAnimation } from "../hooks/useScrollAnimation";

interface Portfolio {
  title: string;
  description: string;
  technologies: string[];
  imageUrl?: string;
  projectUrl?: string;
  githubUrl?: string;
}

interface PortfolioSectionProps {
  portfolios: Portfolio[];
}

export default function PortfolioSection({
  portfolios,
}: PortfolioSectionProps) {
  const { ref, isVisible } = useScrollAnimation(0.1);

  return (
    <section ref={ref} className="w-full max-w-6xl mx-auto px-4 py-12">
      <h2
        className={`text-3xl md:text-4xl font-bold text-foreground mb-10 text-center transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        Portfolio
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {portfolios.map((portfolio, index) => (
          <PortfolioCard key={index} {...portfolio} />
        ))}
      </div>
    </section>
  );
}
