import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { UploadSection } from "@/components/UploadSection";
import { ResultsSection } from "@/components/ResultsSection";
import { useToast } from "@/hooks/use-toast";
import { SmokeScreenLogo } from "@/components/SmokeScreenLogo";

import type { AdAnalysis } from "@/types/ad";

export default function Home() {
  const [analysisResult, setAnalysisResult] = useState<AdAnalysis | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isPending, setIsPending] = useState(false);
  const { toast } = useToast();

  const handleAnalyze = async (file: File, platform: string) => {
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
    setIsPending(true);

    try {
      const formData = new FormData();
      formData.append("image", file);
      formData.append("platform", platform);

      const response = await fetch("/api/ads/analyze", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error((errData as any)?.error || "Analysis failed");
      }

      const data: AdAnalysis = await response.json();
      setAnalysisResult(data);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err: any) {
      toast({
        title: "Analysis Failed",
        description: err?.message || "We couldn't analyze this ad right now. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsPending(false);
    }
  };

  const handleReset = () => {
    setAnalysisResult(null);
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
      setPreviewUrl(null);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen relative overflow-hidden pb-12">
      {/* Abstract Background Effects */}
      <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 rounded-full blur-[120px] mix-blend-screen opacity-50 animate-float" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-accent/10 rounded-full blur-[150px] mix-blend-screen opacity-50 animate-float" style={{ animationDelay: "2s" }} />
      </div>

      {/* Header */}
      <header className="w-full border-b border-white/5 bg-black/20 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <SmokeScreenLogo size="sm" />
          <nav className="hidden sm:flex items-center gap-6">
            <a href="#" className="text-sm font-medium text-white/60 hover:text-white transition-colors">How it works</a>
            <a href="#" className="text-sm font-medium text-white/60 hover:text-white transition-colors">Privacy</a>
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-20">

        <AnimatePresence mode="wait">
          {!analysisResult ? (
            <motion.div
              key="upload"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20, filter: "blur(10px)" }}
              className="w-full flex flex-col items-center"
            >
              {/* Hero Text */}
              <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="text-4xl sm:text-5xl md:text-6xl font-display font-extrabold text-transparent bg-clip-text bg-gradient-to-b from-white to-white/60 mb-6"
                >
                  See Through Every Ad<br className="hidden sm:block" /> You're Being Shown.
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="text-lg sm:text-xl text-white/60 max-w-2xl mx-auto leading-relaxed"
                >
                  Upload a screenshot of any ad from Google, TikTok, Instagram, or YouTube.
                  SmokeScreen uncovers the target audience, marketing tactics, and estimated budget instantly.
                </motion.p>
              </div>

              {/* Upload Component */}
              <UploadSection
                onAnalyze={handleAnalyze}
                isAnalyzing={isPending}
              />

              {/* Loading Overlay */}
              <AnimatePresence>
                {isPending && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
                  >
                    <div className="bg-card border border-white/10 p-8 rounded-3xl shadow-2xl max-w-sm w-full flex flex-col items-center text-center">
                      <div className="w-16 h-16 relative mb-6">
                        <div className="absolute inset-0 border-4 border-primary/20 rounded-full" />
                        <div className="absolute inset-0 border-4 border-primary rounded-full border-t-transparent animate-spin" />
                      </div>
                      <h3 className="text-xl font-bold font-display mb-2 text-white">Clearing the SmokeScreen...</h3>
                      <p className="text-muted-foreground text-sm">Extracting text, identifying the platform, and reverse-engineering the audience profile...</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ) : (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="w-full"
            >
              <ResultsSection
                data={analysisResult}
                imagePreview={previewUrl || ""}
                onReset={handleReset}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
