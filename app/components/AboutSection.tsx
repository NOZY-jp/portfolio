"use client";

import SkillBadge from "./SkillBadge";
import { useScrollAnimation } from "../hooks/useScrollAnimation";

interface Skill {
  name: string;
  category?: "language" | "framework" | "tool" | "other";
  level?: "beginner" | "intermediate" | "advanced" | "expert";
}

interface AboutSectionProps {
  title: string;
  description: string;
  skills?: Skill[];
}

export default function AboutSection({
  title,
  description,
  skills = [],
}: AboutSectionProps) {
  const { ref, isVisible } = useScrollAnimation(0.2);

  return (
    <section ref={ref} className="w-full max-w-4xl mx-auto px-4 py-12">
      <div
        className={`bg-card-bg border-2 border-card-border rounded-2xl p-8 md:p-10 shadow-xl transition-all duration-700 ${
          isVisible
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-10"
        }`}
      >
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 pb-4 border-b border-purple-accent/30">
          {title}
        </h2>

        <p className="text-lg text-foreground/90 leading-relaxed mb-8 whitespace-pre-line">
          {description}
        </p>

        {skills.length > 0 && (
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-purple-accent mb-4">
              Skills & Technologies
            </h3>
            <div className="flex flex-wrap gap-3">
              {skills.map((skill, index) => (
                <div
                  key={index}
                  className="transition-all duration-500"
                  style={{
                    transitionDelay: isVisible ? `${index * 50}ms` : "0ms",
                    opacity: isVisible ? 1 : 0,
                    transform: isVisible
                      ? "translateY(0)"
                      : "translateY(20px)",
                  }}
                >
                  <SkillBadge
                    name={skill.name}
                    category={skill.category}
                    level={skill.level}
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
