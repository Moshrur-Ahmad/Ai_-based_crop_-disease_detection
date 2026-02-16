import { Leaf } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-12 bg-foreground/5 border-t border-border">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Leaf className="w-5 h-5 text-primary" />
            <span className="font-display font-bold text-foreground">
              CropGuard<span className="text-primary">AI</span>
            </span>
          </div>
          <p className="text-sm text-muted-foreground font-body">
            © 2026 CropGuardAI. Protecting crops with artificial intelligence.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
