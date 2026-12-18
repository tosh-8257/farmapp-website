import { useEffect, useRef } from "react";

interface Node3D {
  x: number;
  y: number;
  z: number;
  gold: boolean;
  size: number;
  phase: number;
}

interface Packet {
  from: number;
  to: number;
  progress: number;
  speed: number;
  gold: boolean;
}

export function QuantumMeshCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let animationFrameId = 0;
    let width = 0;
    let height = 0;
    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;

    // Build a structured Fibonacci-lattice 3D shell + inner post-quantum core
    const nodes: Node3D[] = [];
    const outerCount = 68;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < outerCount; i++) {
      const y = 1 - (i / (outerCount - 1)) * 2;
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      const x = Math.cos(theta) * radiusAtY;
      const z = Math.sin(theta) * radiusAtY;
      nodes.push({
        x,
        y,
        z,
        gold: i % 5 === 0,
        size: i % 7 === 0 ? 2.8 : 1.8,
        phase: i * 0.35,
      });
    }

    // Add inner lattice ring
    const innerCount = 18;
    for (let i = 0; i < innerCount; i++) {
      const theta = (i / innerCount) * Math.PI * 2;
      const tilt = Math.sin(theta * 2) * 0.25;
      nodes.push({
        x: Math.cos(theta) * 0.56,
        y: tilt,
        z: Math.sin(theta) * 0.56,
        gold: i % 3 === 0,
        size: 2.2,
        phase: i * 0.6,
      });
    }

    // Precompute nearby edges for clean lattice geometry
    const edges: Array<[number, number]> = [];
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[i].x - nodes[j].x;
        const dy = nodes[i].y - nodes[j].y;
        const dz = nodes[i].z - nodes[j].z;
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (dist < 0.54) {
          edges.push([i, j]);
        }
      }
    }

    // Traveling settlement/verification packets along lattice edges
    const packets: Packet[] = [];
    for (let i = 0; i < 16; i++) {
      const edge = edges[(i * 11) % edges.length];
      packets.push({
        from: edge[0],
        to: edge[1],
        progress: (i * 0.13) % 1,
        speed: 0.004 + (i % 4) * 0.0018,
        gold: i % 3 === 0,
      });
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onMouseMove = (e: MouseEvent) => {
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 0.45;
      targetMouseY = (e.clientY / window.innerHeight - 0.5) * 0.35;
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouseMove, { passive: true });

    let time = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      mouseX += (targetMouseX - mouseX) * 0.04;
      mouseY += (targetMouseY - mouseY) * 0.04;

      const isDesktop = width >= 1024;
      const centerX = isDesktop ? width * 0.68 : width * 0.5;
      const centerY = isDesktop ? height * 0.48 : height * 0.38;
      const scale = Math.min(width, height) * (isDesktop ? 0.42 : 0.46);

      // Ambient aurora backdrop glow
      const radial1 = ctx.createRadialGradient(
        centerX,
        centerY,
        scale * 0.05,
        centerX,
        centerY,
        scale * 1.45
      );
      radial1.addColorStop(0, "rgba(16, 185, 129, 0.16)");
      radial1.addColorStop(0.45, "rgba(6, 78, 59, 0.08)");
      radial1.addColorStop(1, "rgba(4, 8, 7, 0)");
      ctx.fillStyle = radial1;
      ctx.fillRect(0, 0, width, height);

      const radial2 = ctx.createRadialGradient(
        centerX - scale * 0.65,
        centerY - scale * 0.45,
        10,
        centerX - scale * 0.65,
        centerY - scale * 0.45,
        scale * 0.9
      );
      radial2.addColorStop(0, "rgba(245, 158, 11, 0.09)");
      radial2.addColorStop(1, "rgba(4, 8, 7, 0)");
      ctx.fillStyle = radial2;
      ctx.fillRect(0, 0, width, height);

      const rotY = time * 0.18 + mouseX;
      const rotX = 0.28 + Math.sin(time * 0.14) * 0.08 + mouseY;
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      // Project all 3D nodes
      const projected = nodes.map((n) => {
        const breath = 1 + Math.sin(time * 0.9 + n.phase) * 0.025;
        const nx = n.x * breath;
        const ny = n.y * breath;
        const nz = n.z * breath;

        const x1 = nx * cosY - nz * sinY;
        const z1 = nx * sinY + nz * cosY;
        const y2 = ny * cosX - z1 * sinX;
        const z2 = ny * sinX + z1 * cosX;

        const perspective = 2.6 / (2.6 - z2);
        return {
          sx: centerX + x1 * scale * perspective,
          sy: centerY + y2 * scale * perspective,
          z: z2,
          perspective,
          gold: n.gold,
          size: n.size,
        };
      });

      // Draw subtle orbital payment rings
      ctx.save();
      ctx.strokeStyle = "rgba(52, 211, 153, 0.08)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(centerX, centerY, scale * 1.18, scale * 0.36, -0.22 + mouseX * 0.15, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = "rgba(245, 158, 11, 0.07)";
      ctx.beginPath();
      ctx.ellipse(centerX, centerY, scale * 1.04, scale * 0.28, 0.42 - mouseY * 0.15, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Draw lattice edges
      for (let i = 0; i < edges.length; i++) {
        const [aIdx, bIdx] = edges[i];
        const a = projected[aIdx];
        const b = projected[bIdx];
        const avgZ = (a.z + b.z) * 0.5;
        const alpha = Math.max(0.03, Math.min(0.28, (avgZ + 1.15) * 0.14));
        const isGoldEdge = a.gold && b.gold;

        ctx.strokeStyle = isGoldEdge
          ? `rgba(245, 158, 11, ${(alpha * 1.15).toFixed(3)})`
          : `rgba(52, 211, 153, ${alpha.toFixed(3)})`;
        ctx.lineWidth = avgZ > 0.2 ? 1.05 : 0.65;
        ctx.beginPath();
        ctx.moveTo(a.sx, a.sy);
        ctx.lineTo(b.sx, b.sy);
        ctx.stroke();
      }

      // Draw traveling packets
      for (let i = 0; i < packets.length; i++) {
        const p = packets[i];
        if (!prefersReducedMotion) {
          p.progress += p.speed;
          if (p.progress >= 1) {
            p.progress = 0;
            const nextEdge = edges[Math.floor(Math.random() * edges.length)];
            p.from = nextEdge[0];
            p.to = nextEdge[1];
          }
        }
        const a = projected[p.from];
        const b = projected[p.to];
        const px = a.sx + (b.sx - a.sx) * p.progress;
        const py = a.sy + (b.sy - a.sy) * p.progress;
        const pz = a.z + (b.z - a.z) * p.progress;
        const alpha = Math.max(0.2, Math.min(0.95, (pz + 1.1) * 0.55));

        const glow = ctx.createRadialGradient(px, py, 0.5, px, py, 9);
        if (p.gold) {
          glow.addColorStop(0, `rgba(251, 191, 36, ${alpha.toFixed(3)})`);
          glow.addColorStop(1, "rgba(251, 191, 36, 0)");
        } else {
          glow.addColorStop(0, `rgba(52, 211, 153, ${alpha.toFixed(3)})`);
          glow.addColorStop(1, "rgba(52, 211, 153, 0)");
        }
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(px, py, 9, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw nodes
      for (let i = 0; i < projected.length; i++) {
        const n = projected[i];
        const depthAlpha = Math.max(0.18, Math.min(0.95, (n.z + 1.2) * 0.48));
        const r = n.size * n.perspective * 0.72;

        ctx.fillStyle = n.gold
          ? `rgba(251, 191, 36, ${depthAlpha.toFixed(3)})`
          : `rgba(52, 211, 153, ${depthAlpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(n.sx, n.sy, r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        time += 0.012;
        animationFrameId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-95 [mask-image:linear-gradient(to_bottom,black_72%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,black_72%,transparent_100%)]"
    />
  );
}
