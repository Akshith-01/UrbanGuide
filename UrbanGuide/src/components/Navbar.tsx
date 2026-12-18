import { MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <MapPin className="w-6 h-6 text-primary" />
            <span className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              UrbanGuide
            </span>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <a href="/" className="text-foreground hover:text-primary transition-colors">
              Home
            </a>
            <a href="/map" className="text-foreground hover:text-primary transition-colors">
              Explore Map
            </a>
            <a href="/ai" className="text-foreground hover:text-primary transition-colors">
              AI Recommendations
            </a>
            <a href="/emergency" className="text-foreground hover:text-primary transition-colors">
              Emergency
            </a>
          </div>
          
          <Button size="sm">Sign In</Button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
