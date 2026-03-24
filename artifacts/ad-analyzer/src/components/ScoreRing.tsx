import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ScoreRingProps {
  score: number; // 1 to 10
  label: string;
  description?: string;
  className?: string;
}

export function ScoreRing({ score, label, description, className }: ScoreRingProps) {
  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  // Score is 1-10, convert to percentage
  const percentage = (score / 10) * 100;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  // Determine color based on score
  let colorClass = "text-primary";
  let strokeClass = "stroke-primary";
  if (score < 4) {
    colorClass = "text-destructive";
    strokeClass = "stroke-destructive";
  } else if (score < 7) {
    colorClass = "text-yellow-500";
    strokeClass = "stroke-yellow-500";
  } else {
    colorClass = "text-emerald-400";
    strokeClass = "stroke-emerald-400";
  }

  return (
    <div className={cn("flex flex-col items-center justify-center p-6 bg-white/5 border border-white/10 rounded-3xl backdrop-blur-md shadow-xl", className)}>
      <div className="relative w-32 h-32 mb-4">
        {/* Background track */}
        <svg className="w-full h-full transform -rotate-90">
          <circle
            cx="64"
            cy="64"
            r={radius}
            stroke="currentColor"
            strokeWidth="8"
            fill="transparent"
            className="text-white/10"
          />
          {/* Animated progress */}
          <motion.circle
            cx="64"
            cy="64"
            r={radius}
            stroke="currentColor"
            strokeWidth="8"
            fill="transparent"
            strokeLinecap="round"
            className={strokeClass}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
            style={{ strokeDasharray: circumference }}
          />
        </svg>
        
        {/* Center Score Text */}
        <div className="absolute inset-0 flex items-center justify-center flex-col">
          <motion.span 
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, type: "spring" }}
            className={cn("text-3xl font-bold font-display", colorClass)}
          >
            {score}
          </motion.span>
          <span className="text-xs font-medium text-muted-foreground uppercase tracking-widest mt-0.5">
            / 10
          </span>
        </div>
      </div>
      
      <h4 className="text-lg font-bold text-foreground font-display text-center">{label}</h4>
      {description && (
        <p className="text-sm text-muted-foreground text-center mt-2 leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
