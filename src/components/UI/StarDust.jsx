import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const StarDust = ({ count = 5000, theme = 'dark' }) => {
    const points = useRef();

    const particles = useMemo(() => {
        const positions = new Float32Array(count * 3);
        const colors = new Float32Array(count * 3);
        const sizes = new Float32Array(count);

        for (let i = 0; i < count; i++) {
            // Random positions in a large sphere
            const r = 20 + Math.random() * 30;
            const theta = 2 * Math.PI * Math.random();
            const phi = Math.acos(2 * Math.random() - 1);

            positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
            positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
            positions[i * 3 + 2] = r * Math.cos(phi);

            // Purple/Lavender/White color mix - themed
            const color = new THREE.Color();
            const rand = Math.random();

            if (theme === 'light') {
                if (rand > 0.8) color.set('#b099d1'); // Darker lavender for light mode
                else if (rand > 0.4) color.set('#7C3AAB'); // Primary
                else color.set('#5A235D'); // Accent
            } else {
                if (rand > 0.8) color.set('#ffffff');
                else if (rand > 0.4) color.set('#b099d1');
                else color.set('#8e4ec6');
            }

            colors[i * 3] = color.r;
            colors[i * 3 + 1] = color.g;
            colors[i * 3 + 2] = color.b;

            sizes[i] = Math.random() * 0.1;
        }

        return { positions, colors, sizes };
    }, [count, theme]);

    useFrame((state) => {
        const t = state.clock.getElapsedTime();
        if (points.current) {
            points.current.rotation.y = t * 0.05;
            points.current.rotation.x = t * 0.02;
        }
    });

    return (
        <points ref={points}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    count={particles.positions.length / 3}
                    array={particles.positions}
                    itemSize={3}
                />
                <bufferAttribute
                    attach="attributes-color"
                    count={particles.colors.length / 3}
                    array={particles.colors}
                    itemSize={3}
                />
            </bufferGeometry>
            <pointsMaterial
                size={0.05}
                vertexColors
                transparent
                opacity={theme === 'light' ? 0.3 : 0.6}
                sizeAttenuation={true}
                blending={theme === 'light' ? THREE.NormalBlending : THREE.AdditiveBlending}
            />
        </points>
    );
};

export default StarDust;
