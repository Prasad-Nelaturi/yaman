// src/components/gravity/Scene.jsx
import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const PALETTES = {
    roseGold: { color: '#2F69FF', bg: 'radial-gradient(circle at center,#ffffff 0%,#ecefff 35%,#c2d1ff 100%)' },
    pinkBlush: { color: '#FFC5C2', bg: 'radial-gradient(circle at center,#ffffff 0%,#fff0f1 38%,#ffd1d5 100%)' },
    voltLime: { color: '#E1FC03', bg: 'radial-gradient(circle at center,#ffffff 0%,#fbffe5 38%,#e8ff9c 100%)' },
    arcticBlue: { color: '#96E5FF', bg: 'radial-gradient(circle at center,#ffffff 0%,#effaff 38%,#c9f1ff 100%)' },
};

const ROLES = ['pastel', 'light', 'medium', 'deep', 'glass'];

const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
const smoothstep = (a, b, x) => {
    const t = clamp01((x - a) / (b - a));
    return t * t * (3 - 2 * t);
};
const lerp = (a, b, t) => a + (b - a) * t;
const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

// ⭐ CONSULTANCY ICONS — SVG paths (24x24 viewBox, lucide-style)
const ICONS = {
    briefcase: 'M20 7h-4V6a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v1H4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2zm-6-1v1h-4V6h4z',
    handshake: 'M11 17l-5-5 3-3 3 3 4-4 4 4-5 5-2-2-2 2z M3 12l4 4 M21 12l-4 4',
    user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm0 2c-4 0-8 2-8 5v1h16v-1c0-3-4-5-8-5z',
    resume: 'M6 2h9l3 3v17H6V2z M14 3v4h4 M9 11h6 M9 15h6 M9 19h4',
    chart: 'M4 20h16 M7 16v-4 M12 16V8 M17 16v-7',
    globe: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z M2 12h20 M12 2c2.5 3 4 6.5 4 10s-1.5 7-4 10 M12 2c-2.5 3-4 6.5-4 10s1.5 7 4 10',
    bulb: 'M9 18h6 M10 22h4 M12 2a7 7 0 0 0-4 12c1 1 1 2 1 3h6c0-1 0-2 1-3a7 7 0 0 0-4-12z',
    target: 'M12 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0-6 0 M12 12m-8 0a8 8 0 1 0 16 0a8 8 0 1 0-16 0 M12 12m-10 0a10 10 0 1 0 20 0a10 10 0 1 0-20 0',
    people: 'M16 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M8 13c-3 0-5 1.5-5 4v2h10v-2c0-2.5-2-4-5-4z M16 13c-3 0-5 1.5-5 4v2h10v-2c0-2.5-2-4-5-4z',
    check: 'M4 12l6 6L20 6',
};

const ICON_KEYS = Object.keys(ICONS);

// ⭐ Draws a consultancy icon onto a canvas → returns CanvasTexture
function makeIconTexture(iconKey, bgColor, iconColor, size = 512) {
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');

    // Background — soft gradient (sphere will still show through via transmission)
    const grad = ctx.createRadialGradient(
        size * 0.42, size * 0.38, size * 0.05,
        size * 0.5, size * 0.5, size * 0.75
    );
    grad.addColorStop(0, lighten(bgColor, 30));
    grad.addColorStop(0.6, bgColor);
    grad.addColorStop(1, darken(bgColor, 20));
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    // Subtle inner glow highlight (top-left)
    const shine = ctx.createRadialGradient(
        size * 0.35, size * 0.3, 0,
        size * 0.35, size * 0.3, size * 0.5
    );
    shine.addColorStop(0, 'rgba(255,255,255,0.45)');
    shine.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = shine;
    ctx.fillRect(0, 0, size, size);

    // Draw icon centered
    const path = ICONS[iconKey];
    if (path) {
        const p = new Path2D(path);
        const iconSize = size * 0.5;
        const scale = iconSize / 24;
        const offset = (size - iconSize) / 2;

        ctx.save();
        ctx.translate(offset, offset);
        ctx.scale(scale, scale);
        ctx.lineWidth = 1.7;
        ctx.strokeStyle = iconColor;
        ctx.fillStyle = iconColor;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.stroke(p);
        ctx.restore();
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
}

// ⭐ Color helpers
// ⭐ Safe color helpers — clamp RGB to 0-255
function lighten(hex, percent) {
    const clean = hex.replace('#', '');
    const num = parseInt(clean.length === 3
        ? clean.split('').map(c => c + c).join('')
        : clean, 16);
    const amt = Math.round(2.55 * percent);
    const R = Math.max(0, Math.min(255, (num >> 16) + amt));
    const G = Math.max(0, Math.min(255, ((num >> 8) & 0xff) + amt));
    const B = Math.max(0, Math.min(255, (num & 0xff) + amt));
    return `#${((R << 16) | (G << 8) | B).toString(16).padStart(6, '0')}`;
}

function darken(hex, percent) {
    return lighten(hex, -percent);
}

function getDynamicColors(baseColor) {
    const hex = baseColor.toLowerCase();
    if (hex === '#e1fc03') return { pastel: new THREE.Color('#FBFFE2'), light: new THREE.Color('#EFFE69'), medium: new THREE.Color('#E1FC03'), deep: new THREE.Color('#B1E200'), glass: new THREE.Color('#DCFF32') };
    if (hex === '#ffc5c2' || hex === '#ffa19e') return { pastel: new THREE.Color('#FFF5F4'), light: new THREE.Color('#FFECEB'), medium: new THREE.Color('#FFA6B3'), deep: new THREE.Color('#FF4D6D'), glass: new THREE.Color('#FFA6B3') };
    if (hex === '#96e5ff') return { pastel: new THREE.Color('#F0F9FF'), light: new THREE.Color('#C9F1FF'), medium: new THREE.Color('#96E5FF'), deep: new THREE.Color('#2BA5FF'), glass: new THREE.Color('#98E4FF') };
    if (hex === '#2f69ff') return { pastel: new THREE.Color('#ECEFFF'), light: new THREE.Color('#A8C1FF'), medium: new THREE.Color('#2F69FF'), deep: new THREE.Color('#0A33BF'), glass: new THREE.Color('#4D80FF') };
    const c = new THREE.Color(baseColor);
    return {
        pastel: c.clone().offsetHSL(0, -0.15, 0.25),
        light: c.clone().offsetHSL(0, -0.05, 0.12),
        medium: c.clone(),
        deep: c.clone().offsetHSL(0.01, 0.1, -0.12),
        glass: c.clone(),
    };
}

export default function Scene({ paletteId, started, progress, containerRef }) {
    const canvasRef = useRef(null);
    const controlRef = useRef({ started: false, progress: 0 });

    useEffect(() => {
        controlRef.current.started = started;
        controlRef.current.progress = progress;
    }, [started, progress]);

    useEffect(() => {
        const canvas = canvasRef.current;
        const container = containerRef?.current;
        if (!canvas || !container) return;

        let raf;
        let balls = [];
        let scene, camera, renderer, clock;
        let palette, palHero, palLime, palPink, curPal = {};
        let hemiLight;
        let viewportWidth = 10, viewportHeight = 6, shapeScale = 1, meanRadius = 0;
        let localStarted = false, entranceStart = 0, disposed = false;

        const mousePos = { x: 99, y: 99, isDown: false };
        const prevMouseWorld = new THREE.Vector3();
        const params = { mouseRepelForce: 0.05, mouseRepelRadius: 4.4, bounciness: 0.02 };
        const mouseProjVec = new THREE.Vector3();
        const mouseWorld3D = new THREE.Vector3();
        const diffVec = new THREE.Vector3();
        const collideDiff = new THREE.Vector3();
        const relVel = new THREE.Vector3();
        const deltaPos = new THREE.Vector3();
        const rotAxis = new THREE.Vector3();

        function getSize() {
            const w = container.clientWidth || window.innerWidth || 1;
            const h = container.clientHeight || window.innerHeight || 1;
            return { w: Math.max(w, 1), h: Math.max(h, 1) };
        }

        function updateFrustum() {
            const { w, h } = getSize();
            camera.aspect = w / h;
            camera.updateProjectionMatrix();
            const fov = (camera.fov * Math.PI) / 180;
            viewportHeight = 2 * Math.tan(fov / 2) * camera.position.z;
            viewportWidth = viewportHeight * (w / h);
        }

        const inHeart = (x, y) => {
            const a = x * x + y * y - 1;
            return a * a * a - x * x * y * y * y <= 0;
        };

        function assignHeartTargets() {
            if (!balls.length) return;
            const S = Math.min(viewportWidth * 0.3, viewportHeight * 0.27);
            const baseCY = -viewportHeight * 0.03;
            shapeScale = Math.max(0.3, Math.min(1, (S * 0.45) / 2.3 / meanRadius));
            for (const b of balls) {
                let x = 0, y = 0, tries = 0;
                do {
                    x = (Math.random() * 2 - 1) * 1.25;
                    y = Math.random() * 2.55 - 1.4;
                    tries++;
                } while (!inHeart(x, y) && tries < 60);
                b.shapeTarget.set(x * S, (y + 0.12) * S + baseCY, (Math.random() - 0.5) * 0.35);
            }
        }

        function scatterFar(inward) {
            const R = Math.max(viewportWidth, viewportHeight) * 1.5;
            for (const b of balls) {
                const a = Math.random() * Math.PI * 2;
                const px = Math.cos(a) * R * 1.25;
                const py = Math.sin(a) * R * 0.85;
                const pz = (Math.random() - 0.5) * 4;
                b.position.set(px, py, pz);
                b.meshGroup.position.copy(b.position);
                if (inward) b.velocity.set(-px, -py, -pz).normalize().multiplyScalar(0.08 + Math.random() * 0.05);
                else b.velocity.set(0, 0, 0);
            }
        }

        function updateMouse3D() {
            mouseProjVec.set(mousePos.x, mousePos.y, 0.5);
            mouseProjVec.unproject(camera);
            const dir = mouseProjVec.sub(camera.position).normalize();
            const distance = -camera.position.z / dir.z;
            mouseWorld3D.copy(camera.position).add(dir.multiplyScalar(distance));
        }

        function buildScene() {
            if (renderer) renderer.dispose();
            balls.forEach((b) => {
                b.material.dispose();
                b.texture?.dispose();
                b.sphere.geometry.dispose();
            });
            balls = [];

            const { w, h } = getSize();

            scene = new THREE.Scene();
            camera = new THREE.PerspectiveCamera(38, w / h, 0.1, 100);
            camera.position.set(0, 0, 11);

            renderer = new THREE.WebGLRenderer({
                canvas, antialias: true, alpha: true, powerPreference: 'high-performance',
            });
            renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
            renderer.setSize(w, h, false);
            renderer.toneMapping = THREE.ACESFilmicToneMapping;
            renderer.toneMappingExposure = 1.15;
            renderer.shadowMap.enabled = true;
            renderer.shadowMap.type = THREE.PCFSoftShadowMap;

            palette = getDynamicColors(PALETTES[paletteId].color);
            palHero = palette;
            palLime = getDynamicColors('#E1FC03');
            palPink = getDynamicColors('#FFC5C2');
            curPal = {};
            ROLES.forEach((r) => (curPal[r] = new THREE.Color()));

            hemiLight = new THREE.HemisphereLight(0xffffff, new THREE.Color(PALETTES[paletteId].color), 1.6);
            scene.add(hemiLight);

            const key = new THREE.DirectionalLight(0xffffff, 1.4);
            key.position.set(-6, 10, 8);
            key.castShadow = true;
            key.shadow.mapSize.set(2048, 2048);
            Object.assign(key.shadow.camera, { near: 0.5, far: 30, left: -8, right: 8, top: 8, bottom: -8 });
            key.shadow.bias = -0.0003;
            key.shadow.radius = 12;
            scene.add(key);

            const rim = new THREE.DirectionalLight(0xffffff, 1.25);
            rim.position.set(8, 7, -8);
            scene.add(rim);

            const front = new THREE.DirectionalLight(0xffffff, 0.4);
            front.position.set(0, 0, 11);
            scene.add(front);

            const side = new THREE.DirectionalLight(0xffffff, 0.3);
            side.position.set(-9, -2, 4);
            scene.add(side);

            updateFrustum();

            const mobile = window.innerWidth < 768;
            const n = mobile ? 54 : 96;
            const geometry = new THREE.SphereGeometry(1, 48, 48);

            for (let i = 0; i < n; i++) {
                let radius = 0.33;
                const r = Math.random();
                if (r < 0.3) radius = 0.27 + Math.random() * 0.12;
                else if (r < 0.8) radius = 0.42 + Math.random() * 0.18;
                else radius = 0.66 + Math.random() * 0.21;

                const mass = Math.pow(radius, 3);

                // ⭐ ~30% of balloons get an icon baked in
                const hasIcon = Math.random() < 0.3;
                let iconTexture = null;
                let isGlass = false;
                let role = 'medium';
                let chosen = palette.medium;
                let mat;
                let color;

                if (hasIcon) {
                    // Icon balloon — glass sphere with icon texture
                    const iconKey = ICON_KEYS[i % ICON_KEYS.length];
                    const iconBg = PALETTES[paletteId].color;
                    const iconFg = '#ffffff';

                    iconTexture = makeIconTexture(iconKey, iconBg, iconFg, 512);

                    mat = new THREE.MeshPhysicalMaterial({
                        map: iconTexture,
                        color: 0xffffff,
                        roughness: 0.15,
                        metalness: 0,
                        clearcoat: 1,
                        clearcoatRoughness: 0.05,
                        transmission: 0.35, // keep some glass transparency
                        ior: 1.485,
                        thickness: 2.0,
                        specularColor: new THREE.Color('#fff'),
                        specularIntensity: 1,
                        attenuationColor: palette.pastel,
                        attenuationDistance: 1,
                        emissive: new THREE.Color(iconBg),
                        emissiveIntensity: 0.08,
                        transparent: true,
                    });

                    color = palette.glass;
                    role = 'glass';
                    isGlass = true;
                } else if (Math.random() < 0.22) {
                    // Regular glass balloon (unchanged from original)
                    isGlass = true;
                    mat = new THREE.MeshPhysicalMaterial({
                        color: palette.glass,
                        roughness: 0.08,
                        metalness: 0,
                        clearcoat: 1,
                        clearcoatRoughness: 0.03,
                        transmission: 0.95,
                        ior: 1.485,
                        thickness: 2.2,
                        specularColor: new THREE.Color('#fff'),
                        specularIntensity: 1,
                        attenuationColor: palette.pastel,
                        attenuationDistance: 1,
                        emissive: palette.glass,
                        emissiveIntensity: 0.12,
                        transparent: true,
                    });
                    color = palette.glass;
                    role = 'glass';
                } else {
                    // Solid balloon (unchanged)
                    const cr = Math.random();
                    if (cr < 0.25) { chosen = palette.pastel; role = 'pastel'; }
                    else if (cr < 0.55) { chosen = palette.light; role = 'light'; }
                    else if (cr < 0.85) { chosen = palette.medium; role = 'medium'; }
                    else { chosen = palette.deep; role = 'deep'; }

                    mat = new THREE.MeshPhysicalMaterial({
                        color: chosen,
                        roughness: 0.44,
                        metalness: 0,
                        clearcoat: 0.24,
                        clearcoatRoughness: 0.35,
                        emissive: chosen,
                        emissiveIntensity: 0.08,
                        transparent: true,
                    });
                    color = chosen;
                }

                const group = new THREE.Group();
                const mesh = new THREE.Mesh(geometry, mat);
                mesh.scale.setScalar(radius);
                mesh.castShadow = true;
                mesh.receiveShadow = true;
                group.add(mesh);
                scene.add(group);

                balls.push({
                    id: i,
                    radius,
                    mass,
                    position: new THREE.Vector3(),
                    velocity: new THREE.Vector3(),
                    meshGroup: group,
                    sphere: mesh,
                    material: mat,
                    role,
                    isGlass,
                    visualScale: radius,
                    color,
                    shapeTarget: new THREE.Vector3(),
                    texture: iconTexture, // ⭐ NEW: dispose on cleanup
                });
            }

            meanRadius = balls.reduce((s, b) => s + b.radius, 0) / balls.length;
            assignHeartTargets();

            // Start balloons in visible cluster near center
            for (const b of balls) {
                b.position.set(
                    (Math.random() - 0.5) * viewportWidth * 0.7,
                    (Math.random() - 0.5) * viewportHeight * 0.7,
                    (Math.random() - 0.5) * 2
                );
                b.meshGroup.position.copy(b.position);
                b.velocity.set(
                    (Math.random() - 0.5) * 0.02,
                    (Math.random() - 0.5) * 0.02,
                    (Math.random() - 0.5) * 0.02
                );
            }

            clock = new THREE.Clock();
            localStarted = false;
            entranceStart = 0;
        }

        function simulate() {
            if (disposed) return;
            raf = requestAnimationFrame(simulate);

            const time = clock.getElapsedTime();
            clock.getDelta();
            updateMouse3D();

            const control = controlRef.current;

            if (control.started && !localStarted) {
                localStarted = true;
                entranceStart = time;
                scatterFar(true);
            }

            if (!localStarted) {
                for (const b of balls) {
                    b.velocity.multiplyScalar(0.98);
                    b.position.addScaledVector(b.velocity, 1);
                    b.meshGroup.position.copy(b.position);
                    b.sphere.scale.setScalar(b.radius);
                }
                renderer.render(scene, camera);
                return;
            }

            const progress = control.progress;
            const heroF = 1 - smoothstep(0.3, 0.8, progress);
            const dropRaw = smoothstep(0.4, 0.95, progress);
            const flyF = smoothstep(2.7, 3.45, progress);
            const shapeF = smoothstep(1.4, 2.05, progress) * (1 - smoothstep(2.55, 3, progress));
            const dropF = dropRaw * (1 - smoothstep(1.25, 1.75, progress));

            const bLime = smoothstep(0.55, 1.05, progress);
            const bPink = smoothstep(1.4, 1.95, progress);

            for (const role of ROLES) {
                curPal[role].copy(palHero[role]).lerp(palLime[role], bLime).lerp(palPink[role], bPink);
            }
            hemiLight.groundColor.copy(curPal.medium);

            const entranceT = easeOutCubic(clamp01((time - entranceStart) / 2.2));
            const attractionBoost = lerp(7.5, 1, entranceT);
            const interacting = Math.abs(mousePos.x) < 0.99 || Math.abs(mousePos.y) < 0.99;
            let mouseSpeed = interacting ? mouseWorld3D.distanceTo(prevMouseWorld) : 0;
            if (mouseSpeed > 3) mouseSpeed = 3;
            prevMouseWorld.copy(mouseWorld3D);

            let damping = 0.91;
            damping = lerp(damping, 0.992, dropF);
            damping = lerp(damping, 0.9, shapeF);
            damping = lerp(damping, 0.985, flyF);

            const clusterActive = Math.max(heroF, entranceT < 1 ? 1 : 0);

            for (const b of balls) {
                if (heroF > 0.01) {
                    b.velocity.x += Math.sin(time * 0.4 + b.id * 1.5) * 0.0004 * b.radius * heroF;
                    b.velocity.y += Math.cos(time * 0.5 + b.id * 1.2) * 0.0004 * b.radius * heroF;
                    b.velocity.z += Math.sin(time * 0.35 + b.id) * 0.0001 * heroF;
                }

                const cluster = 0.0035 * attractionBoost * clusterActive;
                if (cluster > 0.00001) {
                    b.velocity.x += (0 - b.position.x) * cluster * 0.38;
                    b.velocity.y += (0 - b.position.y) * cluster * 1.85;
                    b.velocity.z += (0 - b.position.z) * cluster * 1.8;
                }

                if (dropF > 0.001) b.velocity.y -= 0.011 * dropF;

                if (shapeF > 0.001) {
                    const k = 0.06 * shapeF;
                    b.velocity.x += (b.shapeTarget.x - b.position.x) * k;
                    b.velocity.y += (b.shapeTarget.y - b.position.y) * k;
                    b.velocity.z += (b.shapeTarget.z - b.position.z) * k;
                }

                if (flyF > 0.001) {
                    const stagger = (b.id * 0.6180339887) % 1;
                    const local = smoothstep(stagger * 0.55, stagger * 0.55 + 0.45, flyF);
                    b.velocity.z += 0.05 * local;
                    b.velocity.x += b.position.x * 0.006 * local;
                    b.velocity.y += b.position.y * 0.006 * local;
                }

                if (interacting) {
                    diffVec.subVectors(b.position, mouseWorld3D);
                    const dist = diffVec.length();
                    const down = mousePos.isDown;
                    const rad = down ? params.mouseRepelRadius * 1.4 : params.mouseRepelRadius;
                    const force = down ? params.mouseRepelForce * 1.7 : params.mouseRepelForce;
                    if (dist < rad && dist > 0.0001) {
                        const ratio = dist / rad;
                        const sf = 1 - ratio * ratio * (3 - 2 * ratio);
                        const push = sf * force * (1 + mouseSpeed * 3.2);
                        diffVec.normalize();
                        diffVec.z *= 0.12;
                        diffVec.normalize();
                        b.velocity.addScaledVector(diffVec, push);
                    }
                }

                b.velocity.multiplyScalar(damping);
                b.position.addScaledVector(b.velocity, 1);

                // Update color ONLY for non-icon balloons (icon balloons keep their texture)
                if (!b.texture) {
                    const c = b.isGlass ? curPal.glass : curPal[b.role];
                    b.material.color.copy(c);
                    b.material.emissive.copy(c);
                }

                b.material.opacity = flyF > 0.001
                    ? 1 - smoothstep(camera.position.z - 2.6, camera.position.z - 0.3, b.position.z)
                    : 1;

                const target = b.radius * (1 - (1 - shapeScale) * shapeF);
                b.visualScale += (target - b.visualScale) * 0.12;
                b.sphere.scale.setScalar(b.visualScale);
            }

            const collideScale = 0.28 * (1 - 0.93 * shapeF) * (1 - flyF);
            for (let step = 0; step < 4; step++) {
                for (let i = 0; i < balls.length; i++) {
                    for (let j = i + 1; j < balls.length; j++) {
                        const a = balls[i], b = balls[j];
                        collideDiff.subVectors(b.position, a.position);
                        const dist = collideDiff.length();
                        const min = a.visualScale + b.visualScale;
                        if (dist < min && dist > 0.001) {
                            const overlap = min - dist;
                            collideDiff.multiplyScalar(1 / dist);
                            const total = a.mass + b.mass;
                            const r1 = b.mass / total, r2 = a.mass / total;
                            a.position.addScaledVector(collideDiff, -overlap * r1 * collideScale);
                            b.position.addScaledVector(collideDiff, overlap * r2 * collideScale);
                            relVel.subVectors(b.velocity, a.velocity);
                            const along = relVel.dot(collideDiff);
                            if (along < -0.0001) {
                                const impulse = (-(1 + params.bounciness) * along) / (1 / a.mass + 1 / b.mass);
                                a.velocity.addScaledVector(collideDiff, -impulse / a.mass);
                                b.velocity.addScaledVector(collideDiff, impulse / b.mass);
                            }
                        }
                    }
                }
            }

            const xBound = viewportWidth / 2 - 0.2;
            const topY = viewportHeight / 2 - 0.05;
            const floorY = -viewportHeight / 2 + 0.05;
            const zBound = 2;
            const restitution = 0.3 + 0.35 * dropF;
            const contain = flyF < 0.5;
            const zContain = flyF < 0.02;

            for (const b of balls) {
                const r = b.visualScale;
                if (contain) {
                    if (b.position.x < -xBound - r) { b.position.x = -xBound - r; b.velocity.x *= -0.3; }
                    else if (b.position.x > xBound + r) { b.position.x = xBound + r; b.velocity.x *= -0.3; }
                    if (b.position.y - r < floorY) {
                        b.position.y = floorY + r;
                        if (b.velocity.y < 0) b.velocity.y = -b.velocity.y * restitution;
                        if (dropF > 0.3) { b.velocity.x *= 0.86; b.velocity.z *= 0.86; }
                    }
                    if (b.position.y + r > topY) {
                        b.position.y = topY - r;
                        if (b.velocity.y > 0) b.velocity.y *= -0.3;
                    }
                }
                if (zContain) {
                    if (b.position.z < -zBound) { b.position.z = -zBound; b.velocity.z *= -0.3; }
                    else if (b.position.z > zBound) { b.position.z = zBound; b.velocity.z *= -0.3; }
                }

                deltaPos.copy(b.position).sub(b.meshGroup.position);
                if (deltaPos.lengthSq() > 0.000001) {
                    rotAxis.set(deltaPos.y, -deltaPos.x, 0).normalize();
                    b.meshGroup.rotateOnWorldAxis(rotAxis, (deltaPos.length() / b.radius) * 0.95);
                }
                b.meshGroup.position.copy(b.position);
            }

            renderer.render(scene, camera);
        }

        const onPointerMove = (e) => {
            mousePos.x = (e.clientX / window.innerWidth) * 2 - 1;
            mousePos.y = -(e.clientY / window.innerHeight) * 2 + 1;
        };
        const onTouchMove = (e) => {
            if (e.touches[0]) {
                mousePos.x = (e.touches[0].clientX / window.innerWidth) * 2 - 1;
                mousePos.y = -(e.touches[0].clientY / window.innerHeight) * 2 + 1;
            }
        };
        const onMouseDown = () => { mousePos.isDown = true; };
        const onMouseUp = () => { mousePos.isDown = false; };

        window.addEventListener('pointermove', onPointerMove);
        window.addEventListener('touchmove', onTouchMove, { passive: true });
        window.addEventListener('mousedown', onMouseDown);
        window.addEventListener('mouseup', onMouseUp);
        window.addEventListener('touchstart', onMouseDown, { passive: true });
        window.addEventListener('touchend', onMouseUp, { passive: true });

        const ro = new ResizeObserver(() => {
            if (!camera || !renderer || disposed) return;
            const { w, h } = getSize();
            camera.aspect = w / h;
            camera.updateProjectionMatrix();
            renderer.setSize(w, h, false);
            updateFrustum();
            assignHeartTargets();
        });
        ro.observe(container);

        buildScene();
        simulate();

        return () => {
            disposed = true;
            cancelAnimationFrame(raf);
            ro.disconnect();
            window.removeEventListener('pointermove', onPointerMove);
            window.removeEventListener('touchmove', onTouchMove);
            window.removeEventListener('mousedown', onMouseDown);
            window.removeEventListener('mouseup', onMouseUp);
            window.removeEventListener('touchstart', onMouseDown);
            window.removeEventListener('touchend', onMouseUp);
            if (renderer) renderer.dispose();
            balls.forEach((b) => {
                b.material.dispose();
                b.texture?.dispose();
                b.sphere.geometry.dispose();
            });
        };
    }, [paletteId, containerRef]);

    return (
        <canvas
            ref={canvasRef}
            id="scene"
            style={{
                width: '100%',
                height: '100%',
                display: 'block',
                transform: 'translateZ(0)',
                pointerEvents: 'none',
            }}
        />
    );
}