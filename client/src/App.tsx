import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Navigation } from "@/components/navigation";
import Home from "@/pages/home";
import ConverterPage from "@/pages/converter";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/convert/:category">
        {(params) => <ConverterPage category={params.category} />}
      </Route>
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="min-h-screen bg-background">
          <Navigation />
          <main>
            <Router />
          </main>
          <footer className="bg-card border-t border-border mt-16">
            <div className="max-w-6xl mx-auto px-4 py-8">
              <div className="text-center">
                <div className="flex items-center justify-center space-x-2 mb-4">
                  <div className="w-6 h-6 rounded gradient-bg flex items-center justify-center">
                    <span className="text-primary-foreground text-xs">⚡</span>
                  </div>
                  <span className="font-semibold text-foreground">Unit Converter</span>
                </div>
                <p className="text-sm text-muted-foreground mb-4">
                  Fast, accurate, and free unit conversions. No registration required.
                </p>
                <div className="flex justify-center space-x-6 text-sm text-muted-foreground">
                  <span>Made with ❤️ for everyone</span>
                </div>
              </div>
            </div>
          </footer>
        </div>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
