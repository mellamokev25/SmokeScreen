import { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { motion, AnimatePresence } from "framer-motion";
import { UploadCloud, Image as ImageIcon, X, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const PLATFORMS = [
  "Google", "YouTube", "Facebook", "Instagram", "TikTok", "LinkedIn", "Other"
];

interface UploadSectionProps {
  onAnalyze: (file: File, platform: string) => void;
  isAnalyzing: boolean;
}

export function UploadSection({ onAnalyze, isAnalyzing }: UploadSectionProps) {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [platform, setPlatform] = useState<string>("Instagram");
  const [error, setError] = useState<string | null>(null);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const selected = acceptedFiles[0];
    if (selected) {
      if (!selected.type.startsWith('image/')) {
        setError("Please upload a valid image file.");
        return;
      }
      setFile(selected);
      setPreview(URL.createObjectURL(selected));
      setError(null);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': ['.png', '.jpg', '.jpeg', '.webp', '.heic'] },
    maxFiles: 1,
    disabled: isAnalyzing
  });

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    setFile(null);
    setPreview(null);
    setError(null);
  };

  const handleSubmit = () => {
    if (file) {
      onAnalyze(file, platform);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-2xl mx-auto"
    >
      <div className="bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-8 backdrop-blur-xl shadow-2xl shadow-black/50">
        
        <div className="mb-8">
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-white mb-2">
            Upload Ad Screenshot
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base">
            Drop a screenshot of any ad you saw online. Our AI will decode its strategy, audience, and spend.
          </p>
        </div>

        {/* Dropzone */}
        <div
          {...getRootProps()}
          className={cn(
            "relative group overflow-hidden rounded-2xl border-2 border-dashed transition-all duration-300 ease-out cursor-pointer",
            isDragActive 
              ? "border-primary bg-primary/10 scale-[1.02]" 
              : "border-white/20 bg-black/20 hover:border-primary/50 hover:bg-white/5",
            preview ? "border-solid border-white/10 p-0" : "p-10 sm:p-16",
            isAnalyzing ? "opacity-50 pointer-events-none" : ""
          )}
        >
          <input {...getInputProps()} />

          <AnimatePresence mode="wait">
            {!preview ? (
              <motion.div 
                key="empty-state"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center text-center"
              >
                <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-primary/20 transition-all duration-300">
                  <UploadCloud className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">
                  {isDragActive ? "Drop image here" : "Drag & drop screenshot"}
                </h3>
                <p className="text-sm text-muted-foreground max-w-xs mx-auto">
                  Supports PNG, JPG, WEBP. Tap to browse files.
                </p>
              </motion.div>
            ) : (
              <motion.div 
                key="preview-state"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="relative w-full aspect-video sm:aspect-[16/9] flex items-center justify-center bg-black/40"
              >
                <img 
                  src={preview} 
                  alt="Preview" 
                  className="max-w-full max-h-full object-contain rounded-xl z-10 relative"
                />
                {/* Blurred background effect */}
                <div 
                  className="absolute inset-0 bg-cover bg-center opacity-30 blur-2xl scale-110"
                  style={{ backgroundImage: `url(${preview})` }}
                />
                
                {!isAnalyzing && (
                  <button
                    onClick={handleClear}
                    className="absolute top-4 right-4 z-20 p-2 bg-black/60 hover:bg-destructive/80 text-white rounded-full backdrop-blur-md transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {error && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="flex items-center gap-2 mt-4 text-destructive text-sm bg-destructive/10 p-3 rounded-lg border border-destructive/20"
          >
            <AlertCircle className="w-4 h-4" />
            <p>{error}</p>
          </motion.div>
        )}

        <AnimatePresence>
          {preview && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-8 space-y-6"
            >
              <div>
                <label className="block text-sm font-medium text-white/80 mb-3">
                  Where did you see this ad?
                </label>
                <div className="flex flex-wrap gap-2 sm:gap-3">
                  {PLATFORMS.map(p => (
                    <button
                      key={p}
                      onClick={() => setPlatform(p)}
                      disabled={isAnalyzing}
                      className={cn(
                        "px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 border",
                        platform === p 
                          ? "bg-primary text-primary-foreground border-primary shadow-[0_0_15px_rgba(139,92,246,0.5)]" 
                          : "bg-white/5 text-muted-foreground border-white/10 hover:bg-white/10 hover:text-white"
                      )}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={handleSubmit}
                disabled={isAnalyzing}
                className={cn(
                  "w-full py-4 px-6 rounded-2xl font-bold text-lg font-display transition-all duration-300 relative overflow-hidden group",
                  isAnalyzing 
                    ? "bg-white/10 text-white/50 cursor-not-allowed" 
                    : "bg-gradient-to-r from-primary to-accent text-white shadow-xl hover:shadow-primary/25 hover:-translate-y-0.5 active:translate-y-0"
                )}
              >
                {isAnalyzing ? (
                  <span className="flex items-center justify-center gap-3">
                    <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Analyzing Intelligence...
                  </span>
                ) : (
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    <ImageIcon className="w-5 h-5" />
                    Analyze Ad Now
                  </span>
                )}
                
                {/* Button shine effect */}
                {!isAnalyzing && (
                  <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/20 to-transparent z-0" />
                )}
              </button>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </motion.div>
  );
}
