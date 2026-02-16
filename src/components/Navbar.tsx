import { Leaf } from "lucide-react";

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <a href="/" className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl hero-gradient flex items-center justify-center">
            <Leaf className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="font-display text-xl font-bold text-foreground">
            CropGuard<span className="text-primary">AI</span>
          </span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          <a href="#features" className="font-body text-sm text-muted-foreground hover:text-foreground transition-colors">
            How it Works
          </a>
          <a href="#upload" className="font-body text-sm text-muted-foreground hover:text-foreground transition-colors">
            Detect Disease
          </a>
        </div>

        <a
          href="#upload"
          className="hero-gradient text-primary-foreground px-5 py-2 rounded-lg font-display text-sm font-semibold hover:opacity-90 transition-opacity"
        >
          Get Started
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
