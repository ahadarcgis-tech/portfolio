"use client";

import IntroAnimation from "./scroll-morph-hero";

export default function ScrollMorphDemo() {
    return (
        <div className="w-full h-[800px] border border-white/10 rounded-2xl overflow-hidden relative bg-[#0a0a0a]">
            <IntroAnimation />
        </div>
    );
}
