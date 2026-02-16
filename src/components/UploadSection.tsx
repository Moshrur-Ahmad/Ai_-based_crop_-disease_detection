import { useCallback, useState, forwardRef } from "react";
import { Upload, ImageIcon, X, Loader2 } from "lucide-react";

interface UploadSectionProps {
  onAnalyze: (base64: string) => void;
  isAnalyzing: boolean;
}

const UploadSection = forwardRef<HTMLDivElement, UploadSectionProps>(
  ({ onAnalyze, isAnalyzing }, ref) => {
    const [preview, setPreview] = useState<string | null>(null);
    const [dragOver, setDragOver] = useState(false);
    const [fileName, setFileName] = useState<string>("");

    const processFile = useCallback(
      (file: File) => {
        if (!file.type.startsWith("image/")) return;
        setFileName(file.name);
        const reader = new FileReader();
        reader.onload = (e) => {
          const result = e.target?.result as string;
          setPreview(result);
        };
        reader.readAsDataURL(file);
      },
      []
    );

    const handleDrop = useCallback(
      (e: React.DragEvent) => {
        e.preventDefault();
        setDragOver(false);
        const file = e.dataTransfer.files[0];
        if (file) processFile(file);
      },
      [processFile]
    );

    const handleFileInput = useCallback(
      (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) processFile(file);
      },
      [processFile]
    );

    const handleAnalyze = () => {
      if (!preview) return;
      const base64 = preview.split(",")[1];
      onAnalyze(base64);
    };

    const clearImage = () => {
      setPreview(null);
      setFileName("");
    };

    return (
      <section ref={ref} id="upload" className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Upload Your Crop Image
            </h2>
            <p className="text-muted-foreground font-body text-lg max-w-lg mx-auto">
              Take a clear photo of the affected leaf or plant part for the best results
            </p>
          </div>

          <div className="max-w-2xl mx-auto">
            {!preview ? (
              <label
                className={`upload-zone flex flex-col items-center justify-center min-h-[320px] ${
                  dragOver ? "drag-over" : ""
                }`}
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragOver(true);
                }}
                onDragLeave={() => setDragOver(false)}
                onDrop={handleDrop}
              >
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleFileInput}
                />
                <div className="w-16 h-16 rounded-2xl hero-gradient flex items-center justify-center mb-6 animate-float">
                  <Upload className="w-8 h-8 text-primary-foreground" />
                </div>
                <p className="font-display text-xl font-semibold text-foreground mb-2">
                  Drag & drop your image here
                </p>
                <p className="text-muted-foreground font-body text-sm mb-4">
                  or click to browse files
                </p>
                <div className="flex items-center gap-2 text-muted-foreground/60 text-xs font-body">
                  <ImageIcon className="w-4 h-4" />
                  <span>Supports JPG, PNG, WEBP</span>
                </div>
              </label>
            ) : (
              <div className="glass-card p-6">
                <div className="relative rounded-xl overflow-hidden mb-6">
                  <img
                    src={preview}
                    alt="Crop preview"
                    className="w-full max-h-[400px] object-contain bg-muted rounded-xl"
                  />
                  {!isAnalyzing && (
                    <button
                      onClick={clearImage}
                      className="absolute top-3 right-3 w-8 h-8 rounded-full bg-foreground/70 flex items-center justify-center text-background hover:bg-foreground/90 transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground font-body truncate max-w-[200px]">
                    {fileName}
                  </span>
                  <button
                    onClick={handleAnalyze}
                    disabled={isAnalyzing}
                    className="hero-gradient text-primary-foreground px-6 py-3 rounded-xl font-display font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center gap-2"
                  >
                    {isAnalyzing ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Analyzing...
                      </>
                    ) : (
                      <>
                        <ImageIcon className="w-5 h-5" />
                        Analyze Crop
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    );
  }
);

UploadSection.displayName = "UploadSection";

export default UploadSection;
