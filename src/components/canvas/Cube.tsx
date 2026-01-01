"use client";

import { useRef, useMemo } from "react";
import { useThree, useFrame } from "@react-three/fiber";
import { MeshTransmissionMaterial } from "@react-three/drei";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

export default function Cube() {
    const groupRef = useRef<THREE.Group>(null);
    const cubeRefs = useRef<(THREE.Mesh | null)[]>([]);
    const { viewport } = useThree();

    // 3x3x3 grid positions centered at 0
    const spacing = 1.05;
    const positions = useMemo(() => {
        const pos: [number, number, number][] = [];
        for (let x = -1; x <= 1; x++) {
            for (let y = -1; y <= 1; y++) {
                for (let z = -1; z <= 1; z++) {
                    pos.push([x * spacing, y * spacing, z * spacing]);
                }
            }
        }
        return pos;
    }, []);

    useGSAP(() => {
        if (!groupRef.current) return;

        // Main Rotation Timeline
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: "body",
                start: "top top",
                end: "bottom bottom",
                scrub: 1,
            },
            defaults: {
                ease: "power2.inOut",
                duration: 2
            }
        });

        // 1. Hero -> Experience (Rotate X -90)
        tl.to(groupRef.current.rotation, { x: -Math.PI / 2, y: 0, z: 0 }, "stage1");

        // 2. Experience -> Projects (Rotate Y -90)
        tl.to(groupRef.current.rotation, { x: 0, y: -Math.PI / 2, z: 0 }, "stage2");

        // 2.5 Explosion Effect during Projects section
        // We want it to explode as we arrive at Projects and stay exploded briefly ??
        // Or just explode/implode as we pass through.
        // Let's explode as we hit the middle of "stage2" (arriving at projects)
        // Actually, "stage2" ends when we are at Projects.
        // So let's add a state where we hold the rotation and explode.

        // To do this properly with scroll scrubbing, we need to know exactly when we are "in" the Projects section.
        // Our timeline maps the whole scroll.
        // Let's assume equal sections.
        // 0-25%: Hero -> Exp
        // 25-50%: Exp -> Proj
        // 50-75%: Proj -> Skills
        // 75-100%: Skills -> Contact

        // We want explosion to peak at 50% (Projects).
        // So valid range for explosion is approx 40% to 60%.

        // We can animate the separate "explosion" factor using a proxy object or updating refs directly
        const explosionProxy = { value: 0 };

        tl.to(explosionProxy, {
            value: 1,
            duration: 1,
            ease: "power1.out",
            onUpdate: () => {
                updateExplosion(explosionProxy.value);
            }
        }, "stage2-=0.5"); // Start expanding before we finish rotating

        tl.to(explosionProxy, {
            value: 0,
            duration: 1,
            ease: "power1.in",
            onUpdate: () => {
                updateExplosion(explosionProxy.value);
            }
        }, "stage3-=0.5"); // Start collapsing as we leave

        // 3. Projects -> Skills (Rotate Y +90)
        tl.to(groupRef.current.rotation, { x: 0, y: Math.PI / 2, z: 0 }, "stage3");

        // 4. Skills -> Contact (Rotate X +90)
        tl.to(groupRef.current.rotation, { x: Math.PI / 2, y: 0, z: 0 }, "stage4");

        function updateExplosion(val: number) {
            if (!cubeRefs.current) return;
            cubeRefs.current.forEach((mesh, i) => {
                if (!mesh) return;
                const [ox, oy, oz] = positions[i];
                // Move away from center
                // Target = Original * (1 + val * 0.5)
                // val 0 -> 1, expansion max 0.5 units
                const factor = 1 + val * 0.5;
                mesh.position.set(ox * factor, oy * factor, oz * factor);
            });
        }

    }, { dependencies: [positions] });

    useFrame((state) => {
        if (groupRef.current) {
            // Gentle float
            groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;

            // Responsive scale smooth transition
            const targetScale = viewport.width < 5 ? 0.6 : 1; // 5 ThreeJS units is approx 500px depending on camera distance
            groupRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
        }
    });

    return (
        <group ref={groupRef}>
            {positions.map((pos, i) => (
                <mesh
                    key={i}
                    position={pos}
                    ref={(el) => {
                        cubeRefs.current[i] = el;
                    }}
                >
                    <boxGeometry args={[1, 1, 1]} />
                    <MeshTransmissionMaterial
                        color="#ffffff"
                        roughness={0.15}
                        transmission={0.9}
                        thickness={1.5}
                        ior={1.5}
                        chromaticAberration={0.06}
                        anisotropy={0.1}
                        clearcoat={1}
                        attenuationColor="#ffffff"
                        attenuationDistance={0.5}
                    />
                </mesh>
            ))
            }
        </group >
    );
}
