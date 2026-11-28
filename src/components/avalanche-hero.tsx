import { lazy, Suspense, useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";

const PixelFlowField = lazy(() => import("@/components/smoothui/pixel-flow-field"));

function useDesktopField() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(min-width: 701px)");
    const update = () => setEnabled(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return enabled;
}

export function AvalancheHero() {
  const showField = useDesktopField();

  return (
    <section className="av-hero-flow" aria-labelledby="home-hero-title">
      <h1 className="av-hero-flow-title" id="home-hero-title">
        Avalanche
      </h1>
      <div className="av-hero-flow-stage" aria-hidden="true">
        {showField ? (
          <Suspense fallback={null}>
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
          </Suspense>
        ) : (
          <span className="av-hero-flow-static" aria-hidden="true">
            Avalanche
          </span>
        )}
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
