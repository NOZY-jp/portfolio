interface SkillBadgeProps {
  name: string;
  category?: "language" | "framework" | "tool" | "other";
  level?: "beginner" | "intermediate" | "advanced" | "expert";
}

export default function SkillBadge({
  name,
  category = "other",
  level,
}: SkillBadgeProps) {
  const getCategoryColor = () => {
    switch (category) {
      case "language":
        return "from-purple-accent to-purple-light";
      case "framework":
        return "from-purple-light to-purple-medium";
      case "tool":
        return "from-purple-medium to-purple-dark";
      default:
        return "from-purple-accent/50 to-purple-medium/50";
    }
  };

  const getLevelDots = () => {
    if (!level) return null;

    const levels = {
      beginner: 1,
      intermediate: 2,
      advanced: 3,
      expert: 4,
    };

    const dots = levels[level];
    return (
      <div className="flex gap-0.5 ml-2">
        {[...Array(4)].map((_, i) => (
          <div
            key={i}
            className={`w-1 h-1 rounded-full ${
              i < dots ? "bg-foreground" : "bg-foreground/20"
            }`}
          ></div>
        ))}
      </div>
    );
  };

  return (
    <div
      className={`group relative px-4 py-2 rounded-lg bg-gradient-to-br ${getCategoryColor()} border border-purple-accent/20 shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300`}
    >
      <div className="flex items-center gap-1">
        <span className="text-sm font-medium text-foreground">{name}</span>
        {getLevelDots()}
      </div>
      {level && (
        <span className="absolute -top-6 left-1/2 -translate-x-1/2 px-2 py-0.5 bg-purple-dark rounded text-xs text-foreground/70 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
          {level}
        </span>
      )}
    </div>
  );
}
