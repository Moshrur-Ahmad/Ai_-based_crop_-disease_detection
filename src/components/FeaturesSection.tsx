import { Camera, Brain, FileText, Sprout } from "lucide-react";

const features = [
  {
    icon: Camera,
    title: "Snap a Photo",
    description: "Take a clear picture of the affected leaf or plant part using your phone or camera.",
  },
  {
    icon: Brain,
    title: "AI Analysis",
    description: "Our advanced AI model analyzes the image to detect diseases with high accuracy.",
  },
  {
    icon: FileText,
    title: "Get Report",
    description: "Receive a detailed report with disease name, severity, and confidence score.",
  },
  {
    icon: Sprout,
    title: "Take Action",
    description: "Follow recommended treatments and prevention measures to protect your crops.",
  },
];

const FeaturesSection = () => {
  return (
    <section id="features" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            How It Works
          </h2>
          <p className="text-muted-foreground font-body text-lg max-w-lg mx-auto">
            Four simple steps to diagnose crop diseases instantly
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="glass-card p-6 text-center group hover:shadow-lg transition-shadow duration-300"
            >
              <div className="relative mb-6">
                <span className="absolute -top-2 -left-2 w-7 h-7 rounded-full hero-gradient text-primary-foreground text-xs font-display font-bold flex items-center justify-center">
                  {index + 1}
                </span>
                <div className="w-14 h-14 mx-auto rounded-2xl bg-accent flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                  <feature.icon className="w-7 h-7 text-primary" />
                </div>
              </div>
              <h3 className="font-display text-lg font-semibold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-muted-foreground font-body text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
