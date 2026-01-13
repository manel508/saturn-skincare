import React, { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useScroll, useTexture } from '@react-three/drei';
import * as THREE from 'three';

const SaturnModel = () => {
    const planetRef = useRef();
    const groupRef = useRef();
    const ringsGroupRef = useRef();
    const mouseRef = useRef({ x: 0, y: 0 });
    const scroll = useScroll();

    // Load textures
    const [planetTexture, ringsTexture] = useTexture([
        '/assets/saturn_main.png',
        '/assets/saturn_rings.png'
    ]);

    const { viewport } = useThree();
    const isMobile = viewport.width < 5; // Simple heuristic for mobile vs desktop in R3F space
    const scale = isMobile ? 0.7 : 1;

    useFrame((state) => {
        const t = state.clock.getElapsedTime();
        const { x, y } = state.mouse;

        // Smooth mouse following for subtle tilt
        mouseRef.current.x = THREE.MathUtils.lerp(mouseRef.current.x, x, 0.05);
        mouseRef.current.y = THREE.MathUtils.lerp(mouseRef.current.y, y, 0.05);

        // Continuous rotation
        if (planetRef.current) {
            planetRef.current.rotation.y = t * 0.1;
            // Mouse-tilt interaction (subtle)
            planetRef.current.rotation.x = mouseRef.current.y * 0.15;
            planetRef.current.rotation.z = mouseRef.current.x * 0.1;
        }

        if (ringsGroupRef.current) {
            ringsGroupRef.current.rotation.z = t * 0.02;
            // Mouse-tilt applies to the group for consistency
            ringsGroupRef.current.rotation.y = mouseRef.current.x * 0.05;
        }

        // Smooth Parallax Scroll
        if (groupRef.current) {
            const scrollOffset = scroll.offset;

            // Lerp position for buttery smooth movement
            groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, -scrollOffset * (isMobile ? 3 : 4), 0.1);
            groupRef.current.position.z = THREE.MathUtils.lerp(groupRef.current.position.z, scrollOffset * (isMobile ? 1 : 2), 0.1);

            // Subtle rotation tilt on scroll
            groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, 0.4 + scrollOffset * 0.5, 0.1);
        }
    });

    return (
        <group ref={groupRef} rotation={[0.4, 0, -0.2]} scale={scale}>
            {/* The Planet */}
            <mesh ref={planetRef}>
                <sphereGeometry args={[1.5, 64, 64]} />
                <meshStandardMaterial
                    map={planetTexture}
                    roughness={0.8}
                    metalness={0.1}
                    color="#ffffff"
                />
            </mesh>

            {/* Atmospheric Glow */}
            <mesh>
                <sphereGeometry args={[1.55, 32, 32]} />
                <meshStandardMaterial
                    color="#b099d1"
                    transparent
                    opacity={0.1}
                    side={THREE.BackSide}
                />
            </mesh>

            {/* Refined Rings Group */}
            <group ref={ringsGroupRef} rotation={[Math.PI / 2.2, 0, 0]}>
                {/* Main Dense Ring with Texture */}
                <mesh>
                    <ringGeometry args={[1.8, 3.8, 128]} />
                    <meshStandardMaterial
                        map={ringsTexture}
                        transparent
                        opacity={0.8}
                        side={THREE.DoubleSide}
                        alphaTest={0.05}
                    />
                </mesh>

                {/* Secondary thin orbit for extra depth */}
                <mesh rotation={[0, 0, 0]}>
                    <ringGeometry args={[3.9, 4.0, 128]} />
                    <meshStandardMaterial
                        color="#b099d1"
                        transparent
                        opacity={0.2}
                        side={THREE.DoubleSide}
                    />
                </mesh>
            </group>

            <pointLight position={[10, 10, 10]} intensity={4} color="#ffffff" />
            <spotLight position={[-10, 5, 5]} angle={0.3} penumbra={1} intensity={2} color="#8e4ec6" />
            <ambientLight intensity={0.4} />
        </group>
    );
};

export default SaturnModel;
