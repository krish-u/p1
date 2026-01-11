import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  href: string;
  variant: "primary" | "wellness" | "nutrition" | "secondary" | "accent";
  delay?: number;
}

const variantStyles = {
  primary: {
    bg: "bg-primary-light",
    icon: "bg-primary text-primary-foreground",
    hover: "hover:shadow-[0_8px_32px_-8px_hsl(174_58%_45%/0.35)]",
  },
  wellness: {
    bg: "bg-wellness-light",
    icon: "bg-wellness text-wellness-foreground",
    hover: "hover:shadow-[0_8px_32px_-8px_hsl(270_50%_60%/0.35)]",
  },
  nutrition: {
    bg: "bg-nutrition-light",
    icon: "bg-nutrition text-nutrition-foreground",
    hover: "hover:shadow-[0_8px_32px_-8px_hsl(35_90%_55%/0.35)]",
  },
  secondary: {
    bg: "bg-secondary-light",
    icon: "bg-secondary text-secondary-foreground",
    hover: "hover:shadow-[0_8px_32px_-8px_hsl(15_85%_65%/0.35)]",
  },
  accent: {
    bg: "bg-accent-light",
    icon: "bg-accent text-accent-foreground",
    hover: "hover:shadow-[0_8px_32px_-8px_hsl(145_50%_50%/0.35)]",
  },
};

export function FeatureCard({
  icon: Icon,
  title,
  description,
  href,
  variant,
  delay = 0,
}: FeatureCardProps) {
  const styles = variantStyles[variant];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
    >
      <Link to={href} className="block">
        <div
          className={`group relative p-6 rounded-2xl ${styles.bg} border border-border/50 transition-all duration-300 hover:-translate-y-1 ${styles.hover}`}
        >
          <div
            className={`w-14 h-14 rounded-xl ${styles.icon} flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110`}
          >
            <Icon className="w-7 h-7" />
          </div>
          <h3 className="text-xl font-bold mb-2 text-foreground">{title}</h3>
          <p className="text-muted-foreground leading-relaxed">{description}</p>
          <div className="mt-4 flex items-center text-sm font-semibold text-primary group-hover:gap-2 transition-all">
            Explore
            <svg
              className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
