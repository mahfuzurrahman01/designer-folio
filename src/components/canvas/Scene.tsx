"use client";

import { Canvas } from "@react-three/fiber";
import { Environment, PerspectiveCamera } from "@react-three/drei";
import { Suspense } from "react";
import Cube from "./Cube";

export default function Scene() {
    return (
        <div className="fixed inset-0 z-0">
            <Canvas
                gl={{ antialias: true, alpha: true }}
                dpr={[1, 1.5]}
            >
                <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={50} />
                <ambientLight intensity={0.5} />
                <directionalLight position={[10, 10, 5]} intensity={1} />

                <Suspense fallback={null}>
                    <group position={[0, 0, 0]}>
                        <Cube />
                    </group>
                    <Environment preset="city" />
                </Suspense>
            </Canvas>
        </div>
    );
}
