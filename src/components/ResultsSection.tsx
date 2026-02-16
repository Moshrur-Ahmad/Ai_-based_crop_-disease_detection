import {
  AlertTriangle,
  CheckCircle2,
  Leaf,
  Shield,
  Pill,
  Info,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { useState } from "react";

export interface AnalysisResult {
  disease_detected: boolean;
  disease_name: string;
  confidence: number;
  plant_type: string;
  severity: string;
  symptoms: string[];
  cause: string;
  treatment: string[];
  prevention: string[];
  additional_info: string;
}

const severityColor: Record<string, string> = {
  None: "bg-primary/10 text-primary",
  Mild: "bg-secondary/20 text-secondary-foreground",
  Moderate: "bg-secondary/40 text-secondary-foreground",
  Severe: "bg-destructive/10 text-destructive",
};

const ResultsSection = ({ result }: { result: AnalysisResult }) => {
  const [expandedSection, setExpandedSection] = useState<string | null>("symptoms");

  const toggle = (section: string) =>
    setExpandedSection((prev) => (prev === section ? null : section));

  const sections = [
    {
      id: "symptoms",
      icon: AlertTriangle,
      title: "Symptoms",
      items: result.symptoms,
    },
    {
      id: "treatment",
      icon: Pill,
      title: "Treatment",
      items: result.treatment,
    },
    {
      id: "prevention",
      icon: Shield,
      title: "Prevention",
      items: result.prevention,
    },
  ];

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="glass-card p-8">
          {/* Header */}
          <div className="flex items-start gap-4 mb-8">
            <div
              className={`w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 ${
                result.disease_detected
                  ? "bg-destructive/10"
                  : "bg-primary/10"
              }`}
            >
              {result.disease_detected ? (
                <AlertTriangle className="w-7 h-7 text-destructive" />
              ) : (
                <CheckCircle2 className="w-7 h-7 text-primary" />
              )}
            </div>
            <div className="flex-1">
              <h3 className="font-display text-2xl font-bold text-foreground">
                {result.disease_name}
              </h3>
              <div className="flex flex-wrap items-center gap-3 mt-2">
                <span className="flex items-center gap-1 text-sm text-muted-foreground font-body">
                  <Leaf className="w-4 h-4" />
                  {result.plant_type}
                </span>
                <span
                  className={`text-xs font-semibold px-3 py-1 rounded-full ${
                    severityColor[result.severity] || severityColor.None
                  }`}
                >
                  {result.severity}
                </span>
                <span className="text-xs font-body text-muted-foreground">
                  {result.confidence}% confidence
                </span>
              </div>
            </div>
          </div>

          {/* Confidence bar */}
          <div className="mb-8">
            <div className="flex justify-between text-sm font-body mb-1">
              <span className="text-muted-foreground">Confidence</span>
              <span className="text-foreground font-semibold">{result.confidence}%</span>
            </div>
            <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full rounded-full hero-gradient transition-all duration-700"
                style={{ width: `${result.confidence}%` }}
              />
            </div>
          </div>

          {/* Cause */}
          {result.cause && (
            <div className="mb-6 p-4 bg-accent/50 rounded-xl">
              <div className="flex items-start gap-2">
                <Info className="w-5 h-5 text-accent-foreground mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-display font-semibold text-foreground text-sm mb-1">Cause</p>
                  <p className="text-muted-foreground font-body text-sm">{result.cause}</p>
                </div>
              </div>
            </div>
          )}

          {/* Expandable sections */}
          <div className="space-y-3">
            {sections.map(({ id, icon: Icon, title, items }) =>
              items.length > 0 ? (
                <div key={id} className="border border-border rounded-xl overflow-hidden">
                  <button
                    onClick={() => toggle(id)}
                    className="w-full flex items-center justify-between p-4 hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="w-5 h-5 text-primary" />
                      <span className="font-display font-semibold text-foreground">
                        {title}
                      </span>
                      <span className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
                        {items.length}
                      </span>
                    </div>
                    {expandedSection === id ? (
                      <ChevronUp className="w-4 h-4 text-muted-foreground" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-muted-foreground" />
                    )}
                  </button>
                  {expandedSection === id && (
                    <div className="px-4 pb-4">
                      <ul className="space-y-2">
                        {items.map((item, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2 text-sm font-body text-muted-foreground"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ) : null
            )}
          </div>

          {/* Additional info */}
          {result.additional_info && (
            <p className="mt-6 text-sm text-muted-foreground font-body italic">
              {result.additional_info}
            </p>
          )}
        </div>
      </div>
    </section>
  );
};

export default ResultsSection;
