"use client";

import { useEffect } from "react";
import Lenis from "lenis";

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
    useEffect(() => {
        const lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            // direction: "vertical",
            // smooth: true,
        });

        // Sync Lenis scroll with GSAP ScrollTrigger if needed
        // function raf(time: number) {
        //   lenis.raf(time);
        //   requestAnimationFrame(raf);
        // }
        // requestAnimationFrame(raf);

        // Or use the simplified raf loop
        const raf = (time: number) => {
            lenis.raf(time);
            requestAnimationFrame(raf);
        };
        requestAnimationFrame(raf);

        return () => {
            lenis.destroy();
        };
    }, []);

    return <>{children}</>;
}
