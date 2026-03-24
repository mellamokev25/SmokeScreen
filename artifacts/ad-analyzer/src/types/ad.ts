export interface AdAnalysis {
  targetAudience: string;
  advertisingGoal: string;
  whyShownToViewer: string;
  marketingStrategy: string;
  marketingTactics: string[];
  estimatedAdSpend: string;
  honestyRating: { score: number; assessment: string };
  qualityRating: { score: number; assessment: string };
  platform: string;
  adFormat: string;
  findMoreInfo: { tool: string; description: string; url?: string }[];
  summary: string;
}
