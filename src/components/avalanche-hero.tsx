import { Link } from "@tanstack/react-router";

import PixelFlowField from "@/components/smoothui/pixel-flow-field";
import { Button } from "@/components/ui/button";

export function AvalancheHero() {
  return (
    <section className="av-hero-flow" aria-labelledby="home-hero-title">
      <h1 className="sr-only" id="home-hero-title">
        Avalanche
      </h1>
      <div className="av-hero-flow-stage">
        <PixelFlowField
          className="av-hero-flow-field"
          cellSize={8}
          colors={["var(--site-line)", "var(--site-saffron)", "var(--site-ink)"]}
          gap={2}
          pointerRadius={150}
          pointerStrength={0.9}
          shape="square"
          speed={0.8}
          text="Avalanche"
          weight={800}
        />
      </div>
      <div className="av-hero-flow-bar">
        <p>Websites, identities and analytics for brands that want to be seen.</p>
        <div className="av-hero-flow-actions">
          <Button asChild className="av-button av-button-primary">
            <Link to="/contact">Start a project</Link>
          </Button>
          <Button asChild className="av-button av-button-outline">
            <Link to="/portfolio">View our work</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
