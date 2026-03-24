import { motion } from "framer-motion";
import { 
  Target, Target as GoalIcon, ShieldAlert, Sparkles, 
  Lightbulb, Coins, Compass, ExternalLink, RotateCcw,
  LayoutTemplate
} from "lucide-react";
import type { AdAnalysis } from "@/types/ad";
import { ScoreRing } from "./ScoreRing";

interface ResultsSectionProps {
  data: AdAnalysis;
  imagePreview: string;
  onReset: () => void;
}

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
};

export function ResultsSection({ data, imagePreview, onReset }: ResultsSectionProps) {
  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="w-full max-w-6xl mx-auto space-y-6 sm:space-y-8 pb-20"
    >
      {/* Header / Summary / Scores Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
        
        {/* Left: Image & Summary */}
        <motion.div variants={itemVariants} className="lg:col-span-7 flex flex-col gap-6">
          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-8 backdrop-blur-xl flex flex-col sm:flex-row gap-6 h-full">
            <div className="w-full sm:w-1/3 shrink-0 rounded-2xl overflow-hidden bg-black/40 border border-white/5 relative aspect-[4/5] sm:aspect-auto">
               <img 
                 src={imagePreview} 
                 alt="Analyzed ad" 
                 className="w-full h-full object-cover absolute inset-0 opacity-50 blur-xl scale-110" 
               />
               <img 
                 src={imagePreview} 
                 alt="Analyzed ad" 
                 className="w-full h-full object-contain relative z-10" 
               />
            </div>
            <div className="flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-muted-foreground w-fit mb-4">
                <LayoutTemplate className="w-3.5 h-3.5" />
                {data.platform} • {data.adFormat}
              </div>
              <h2 className="text-2xl sm:text-3xl font-display font-bold text-white mb-4">Analysis Summary</h2>
              <p className="text-white/80 leading-relaxed text-sm sm:text-base">
                {data.summary}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right: Scores */}
        <motion.div variants={itemVariants} className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <ScoreRing 
            score={data.honestyRating.score} 
            label="Honesty Score" 
            description={data.honestyRating.assessment}
            className="h-full"
          />
          <ScoreRing 
            score={data.qualityRating.score} 
            label="Quality Rating" 
            description={data.qualityRating.assessment}
            className="h-full"
          />
        </motion.div>
      </div>

      {/* Core Insights Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
        <AnalysisCard 
          icon={<Target className="w-6 h-6 text-fuchsia-400" />}
          title="Target Audience"
          content={data.targetAudience}
          gradient="from-fuchsia-500/20 to-transparent"
        />
        <AnalysisCard 
          icon={<GoalIcon className="w-6 h-6 text-emerald-400" />}
          title="Advertising Goal"
          content={data.advertisingGoal}
          gradient="from-emerald-500/20 to-transparent"
        />
        <AnalysisCard 
          icon={<ShieldAlert className="w-6 h-6 text-orange-400" />}
          title="Why You Saw This"
          content={data.whyShownToViewer}
          gradient="from-orange-500/20 to-transparent"
        />
        <AnalysisCard 
          icon={<Coins className="w-6 h-6 text-blue-400" />}
          title="Estimated Spend"
          content={data.estimatedAdSpend}
          gradient="from-blue-500/20 to-transparent"
        />
      </div>

      {/* Tactics & Strategy Full Width */}
      <motion.div variants={itemVariants} className="bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-8 backdrop-blur-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px] -z-10" />
        
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 rounded-xl bg-white/5 border border-white/10">
              <Compass className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-xl sm:text-2xl font-display font-bold">Marketing Strategy</h3>
          </div>
          <p className="text-white/80 leading-relaxed max-w-4xl text-sm sm:text-base">
            {data.marketingStrategy}
          </p>
        </div>

        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 rounded-xl bg-white/5 border border-white/10">
              <Sparkles className="w-6 h-6 text-accent" />
            </div>
            <h3 className="text-xl sm:text-2xl font-display font-bold">Key Tactics Used</h3>
          </div>
          <div className="flex flex-wrap gap-2 sm:gap-3">
            {data.marketingTactics.map((tactic, i) => (
              <span 
                key={i} 
                className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm sm:text-base text-white/90 font-medium hover:bg-white/10 transition-colors"
              >
                {tactic}
              </span>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Find More Info */}
      <motion.div variants={itemVariants} className="space-y-6">
        <div className="flex items-center gap-3 px-2">
          <Lightbulb className="w-6 h-6 text-yellow-400" />
          <h3 className="text-2xl font-display font-bold">Research This Ad</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {data.findMoreInfo.map((info, i) => (
            <a 
              key={i}
              href={info.url || '#'} 
              target="_blank" 
              rel="noreferrer"
              className={cn(
                "group p-5 rounded-2xl border transition-all duration-300 flex flex-col h-full",
                info.url 
                  ? "bg-white/5 border-white/10 hover:border-primary/50 hover:bg-white/10 cursor-pointer" 
                  : "bg-white/5 border-white/10 opacity-80 cursor-default"
              )}
            >
              <div className="flex justify-between items-start mb-3">
                <h4 className="font-bold text-lg font-display group-hover:text-primary transition-colors">
                  {info.tool}
                </h4>
                {info.url && <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />}
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed mt-auto">
                {info.description}
              </p>
            </a>
          ))}
        </div>
      </motion.div>

      {/* Action Footer */}
      <motion.div variants={itemVariants} className="flex justify-center pt-8 border-t border-white/10">
        <button
          onClick={onReset}
          className="flex items-center gap-2 px-8 py-4 rounded-full bg-white/10 hover:bg-white/15 border border-white/10 text-white font-semibold transition-all hover:scale-105 active:scale-95"
        >
          <RotateCcw className="w-5 h-5" />
          Analyze Another Ad
        </button>
      </motion.div>

    </motion.div>
  );
}

function AnalysisCard({ icon, title, content, gradient }: { icon: React.ReactNode, title: string, content: string, gradient: string }) {
  return (
    <motion.div 
      variants={itemVariants}
      className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl relative overflow-hidden group hover:border-white/20 transition-colors h-full flex flex-col"
    >
      <div className={cn("absolute inset-0 bg-gradient-to-br opacity-50 -z-10", gradient)} />
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2.5 rounded-xl bg-white/10 border border-white/10 group-hover:scale-110 transition-transform">
          {icon}
        </div>
        <h3 className="text-xl font-display font-bold">{title}</h3>
      </div>
      <p className="text-white/70 leading-relaxed text-sm sm:text-base mt-auto">
        {content}
      </p>
    </motion.div>
  );
}
