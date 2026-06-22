"use client";

import LiquidMetalHero from './liquid-metal-hero';

export default function LiquidMetalHeroDemo() {
  return (
    <LiquidMetalHero
      badge="✨ Urban Planner & GIS Specialist"
      title="Fluid Spatial Intelligence"
      subtitle="Experience the future of urban systems with spatial analytics, interactive remote sensing dashboards, and data-driven mapping models built for sustainable city infrastructure."
      primaryCtaLabel="Explore Portfolio"
      secondaryCtaLabel="Contact Me"
      onPrimaryCtaClick={() => alert("Primary CTA clicked!")}
      onSecondaryCtaClick={() => alert("Secondary CTA clicked!")}
      features={[
        "GIS & Spatial Analysis",
        "Remote Sensing & GEE", 
        "Sustainable Development"
      ]}
    />
  );
}
