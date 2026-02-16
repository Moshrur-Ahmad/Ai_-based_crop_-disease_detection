import { Leaf, Shield, Zap } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = ({ onScrollToUpload }: { onScrollToUpload: () => void }) => {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <img src={heroBg} alt="Lush green farmland" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-foreground/60" />
        <div className="absolute inset-0 hero-gradient opacity-40" />
      </div>

      <div className="relative z-10 container mx-auto px-4 py-20">
        <div className="max-w-3xl">
          <div className="flex items-center gap-2 mb-6">
            <div className="pulse-dot" />
            <span className="text-primary-foreground/80 font-body text-sm tracking-wider uppercase">
              AI-Powered Detection
            </span>
          </div>

          <h1 className="font-display text-5xl md:text-7xl font-bold text-primary-foreground leading-tight mb-6">
            Protect Your Crops
            <br />
            <span className="text-secondary">With AI</span>
          </h1>

          <p className="text-primary-foreground/75 text-lg md:text-xl max-w-xl mb-10 font-body leading-relaxed">
            Upload a photo of your crop and our AI instantly identifies diseases,
            suggests treatments, and helps you save your harvest.
          </p>

          <div className="flex flex-wrap gap-4 mb-12">
            <button
              onClick={onScrollToUpload}
              className="hero-gradient text-primary-foreground px-8 py-4 rounded-xl font-display font-semibold text-lg hover:opacity-90 transition-opacity shadow-lg"
            >
              Scan Your Crop Now
            </button>
            <a
              href="#features"
              className="border border-primary-foreground/30 text-primary-foreground/90 px-8 py-4 rounded-xl font-display font-medium text-lg hover:bg-primary-foreground/10 transition-colors"
            >
              Learn More
            </a>
          </div>

          <div className="flex flex-wrap gap-8">
            {[
              { icon: Zap, label: "Instant Results" },
              { icon: Shield, label: "95%+ Accuracy" },
              { icon: Leaf, label: "100+ Diseases" },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2 text-primary-foreground/70">
                <Icon className="w-5 h-5 text-secondary" />
                <span className="font-body text-sm">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
