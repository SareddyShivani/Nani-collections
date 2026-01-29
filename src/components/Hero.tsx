import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-hero min-h-[80vh] flex items-center justify-center">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto py-16 space-y-8 animate-slide-up">
          <span className="inline-block px-4 py-1.5 rounded-full bg-secondary text-sm font-medium text-muted-foreground">
            New Collection 2025
          </span>
          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-semibold leading-tight tracking-tight">
            Curated for the
            <span className="text-gradient-pink block">Modern Woman</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-md leading-relaxed">
            Discover our handpicked selection of premium women's fashion, designed to elevate your everyday style.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <Button variant="hero">
              Shop Collection
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button variant="hero-outline">
              View Lookbook
            </Button>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap justify-center gap-8 md:gap-12 pt-8 border-t border-border w-full">
            <div>
              <p className="font-display text-3xl font-semibold">50K+</p>
              <p className="text-sm text-muted-foreground">Happy Customers</p>
            </div>
            <div>
              <p className="font-display text-3xl font-semibold">4.9</p>
              <p className="text-sm text-muted-foreground">Average Rating</p>
            </div>
            <div>
              <p className="font-display text-3xl font-semibold">200+</p>
              <p className="text-sm text-muted-foreground">Premium Products</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
