import { Calculator, Home, Grid3X3 } from "lucide-react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";

export function Navigation() {
  const [location] = useLocation();

  return (
    <header className="bg-card border-b border-border shadow-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2 no-underline">
            <div className="w-8 h-8 rounded-lg gradient-bg flex items-center justify-center">
              <Calculator className="text-primary-foreground w-4 h-4" />
            </div>
            <h1 className="text-xl font-bold text-foreground">Unit Converter</h1>
          </Link>
          
          <nav className="hidden md:flex items-center space-x-6">
            <Link href="/">
              <Button 
                variant="ghost" 
                size="sm"
                className={`text-sm font-medium transition-colors ${
                  location === "/" ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
                data-testid="nav-home"
              >
                <Home className="w-4 h-4 mr-2" />
                Home
              </Button>
            </Link>
          </nav>
          
          <Button variant="ghost" size="sm" className="md:hidden" data-testid="nav-menu">
            <Grid3X3 className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </header>
  );
}
