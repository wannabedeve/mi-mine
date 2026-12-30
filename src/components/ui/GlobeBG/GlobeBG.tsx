'use client';

import { useEffect, useRef } from 'react';

type Continent = [number, number, number]; // lat, lon, radius (degrees)

// Rough continent blobs — enough to read as Earth at dot-matrix resolution
const CONTINENTS: Continent[] = [
    // North America
    [50, -105, 20], [40, -100, 16], [30, -95, 12], [65, -110, 15],
    [20, -100, 8], [45, -75, 12], [35, -80, 10], [60, -75, 14],
    // Greenland
    [70, -40, 12],
    // South America
    [-5, -60, 14], [-20, -50, 12], [-35, -65, 10], [-10, -75, 8],
    [5, -70, 8], [-25, -55, 8],
    // Europe
    [50, 10, 10], [55, 25, 10], [40, 20, 8], [60, 15, 8],
    [52, -2, 6], [40, -5, 8], [45, 5, 6], [58, 30, 8],
    // Africa
    [15, 15, 15], [5, 20, 14], [-15, 25, 14], [-30, 25, 10],
    [10, 35, 10], [25, 30, 10], [0, 20, 10], [-10, 30, 10],
    // Asia
    [55, 90, 22], [65, 110, 20], [50, 130, 18], [35, 105, 18],
    [25, 80, 14], [15, 105, 12], [40, 60, 14], [35, 45, 10],
    [25, 55, 10], [35, 135, 10], [45, 100, 14], [30, 120, 12],
    [60, 150, 14], [55, 70, 12],
    // Australia
    [-25, 135, 14], [-38, 145, 8], [-15, 130, 8],
    // Islands
    [0, 110, 8], [-5, 120, 6], [-5, 145, 6], [-10, 160, 4],
    [-40, 175, 4], [10, 125, 5],
];

const isLand = (lat: number, lon: number): boolean => {
    for (let i = 0; i < CONTINENTS.length; i++) {
        const [clat, clon, r] = CONTINENTS[i];
        const dLat = lat - clat;
        let dLon = lon - clon;
        if (dLon > 180) dLon -= 360;
        if (dLon < -180) dLon += 360;
        const lonScale = Math.cos((clat * Math.PI) / 180);
        const distSq = dLat * dLat + (dLon * lonScale) * (dLon * lonScale);
        if (distSq < r * r) return true;
    }
    return false;
};

type Dot = {
    lon: number;
    cosLat: number;
    sinLat: number;
    land: boolean;
};

// Precompute a latitude-balanced dot grid (longitude step widens near the poles)
const buildDots = (): Dot[] => {
    const dots: Dot[] = [];
    for (let lat = -84; lat <= 84; lat += 4) {
        const latRad = (lat * Math.PI) / 180;
        const cosLat = Math.cos(latRad);
        const sinLat = Math.sin(latRad);
        const lonStep = 4 / Math.max(0.3, cosLat);

        for (let lon = -180; lon < 180; lon += lonStep) {
            dots.push({ lon, cosLat, sinLat, land: isLand(lat, lon) });
        }
    }
    return dots;
};

const GOLD = '212, 175, 55';
const OCEAN = '140, 148, 165';

export default function GlobeBackground() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let animationId = 0;
        let rotation = 0;
        let isVisible = true;

        const reduceMotion = window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        ).matches;

        const dots = buildDots();

        const resize = () => {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            const rect = canvas.getBoundingClientRect();
            canvas.width = Math.max(1, Math.floor(rect.width * dpr));
            canvas.height = Math.max(1, Math.floor(rect.height * dpr));
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        };

        resize();
        window.addEventListener('resize', resize);

        // Pause animation when the globe is off-screen
        const observer = new IntersectionObserver(
            (entries) => {
                isVisible = entries[0]?.isIntersecting ?? true;
            },
            { threshold: 0.01 }
        );
        observer.observe(canvas);

        const draw = () => {
            if (!isVisible) {
                animationId = requestAnimationFrame(draw);
                return;
            }

            const rect = canvas.getBoundingClientRect();
            const w = rect.width;
            const h = rect.height;
            ctx.clearRect(0, 0, w, h);

            const cx = w / 2;
            const cy = h / 2;
            const radius = Math.min(w, h) * 0.42;

            // 1. Outer glow
            const glow = ctx.createRadialGradient(
                cx, cy, radius * 0.6,
                cx, cy, radius * 1.6
            );
            glow.addColorStop(0, `rgba(${GOLD}, 0.07)`);
            glow.addColorStop(0.5, `rgba(${GOLD}, 0.02)`);
            glow.addColorStop(1, `rgba(${GOLD}, 0)`);
            ctx.fillStyle = glow;
            ctx.beginPath();
            ctx.arc(cx, cy, radius * 1.6, 0, Math.PI * 2);
            ctx.fill();

            // 2. Sphere base fill (subtle glassy depth)
            const base = ctx.createRadialGradient(
                cx - radius * 0.35, cy - radius * 0.35, radius * 0.05,
                cx, cy, radius
            );
            base.addColorStop(0, 'rgba(30, 35, 45, 0.35)');
            base.addColorStop(0.7, 'rgba(12, 14, 20, 0.5)');
            base.addColorStop(1, 'rgba(0, 0, 0, 0.7)');
            ctx.fillStyle = base;
            ctx.beginPath();
            ctx.arc(cx, cy, radius, 0, Math.PI * 2);
            ctx.fill();

            // 3. Sphere outline
            ctx.strokeStyle = `rgba(${GOLD}, 0.2)`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.arc(cx, cy, radius, 0, Math.PI * 2);
            ctx.stroke();

            // 4. Ocean dots (batched path — one fill per category)
            ctx.beginPath();
            for (let i = 0; i < dots.length; i++) {
                const dot = dots[i];
                if (dot.land) continue;

                const lonRad = ((dot.lon + rotation) * Math.PI) / 180;
                const x3d = dot.cosLat * Math.sin(lonRad);
                const z3d = dot.cosLat * Math.cos(lonRad);
                if (z3d <= 0.02) continue;

                const sx = cx + x3d * radius;
                const sy = cy - dot.sinLat * radius;
                const dotR = 0.5 + z3d * 0.5;

                ctx.moveTo(sx + dotR, sy);
                ctx.arc(sx, sy, dotR, 0, Math.PI * 2);
            }
            ctx.fillStyle = `rgba(${OCEAN}, 0.4)`;
            ctx.fill();

            // 5. Land dots
            ctx.beginPath();
            for (let i = 0; i < dots.length; i++) {
                const dot = dots[i];
                if (!dot.land) continue;

                const lonRad = ((dot.lon + rotation) * Math.PI) / 180;
                const x3d = dot.cosLat * Math.sin(lonRad);
                const z3d = dot.cosLat * Math.cos(lonRad);
                if (z3d <= 0.02) continue;

                const sx = cx + x3d * radius;
                const sy = cy - dot.sinLat * radius;
                const dotR = 0.7 + z3d * 0.8;

                ctx.moveTo(sx + dotR, sy);
                ctx.arc(sx, sy, dotR, 0, Math.PI * 2);
            }
            ctx.fillStyle = `rgba(${GOLD}, 0.9)`;
            ctx.fill();

            // 6. Rim highlight (top-left light source)
            const rim = ctx.createRadialGradient(
                cx - radius * 0.5, cy - radius * 0.5, 0,
                cx - radius * 0.5, cy - radius * 0.5, radius * 1.4
            );
            rim.addColorStop(0, 'rgba(240, 217, 141, 0.12)');
            rim.addColorStop(0.4, 'rgba(240, 217, 141, 0.03)');
            rim.addColorStop(1, 'rgba(240, 217, 141, 0)');
            ctx.fillStyle = rim;
            ctx.beginPath();
            ctx.arc(cx, cy, radius * 1.4, 0, Math.PI * 2);
            ctx.fill();

            if (!reduceMotion) {
                rotation += 0.15;
                if (rotation >= 360) rotation -= 360;
            }

            animationId = requestAnimationFrame(draw);
        };

        draw();

        return () => {
            cancelAnimationFrame(animationId);
            window.removeEventListener('resize', resize);
            observer.disconnect();
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="globe-canvas"
            aria-hidden="true"
        />
    );
}