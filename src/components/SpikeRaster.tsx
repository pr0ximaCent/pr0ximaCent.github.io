"use client";

import { useEffect, useRef } from "react";

const ROWS = 24;
const WINDOW_S = 6;
const BACKGROUND_HZ = 1.3;
/** The neurons whose ordered firing pattern "earns" the delayed reward. */
const ASSEMBLY = [2, 6, 10, 13, 17, 21];
const ASSEMBLY_SET = new Set(ASSEMBLY);
const CUE_EVERY_S = 3.1;
const REWARD_DELAY_S = 1.5;
const TRACE_S = 0.4;

type Spike = { row: number; t: number; credited: boolean };
type Reward = { t: number; cueT: number; fired: boolean };
type Sim = { t: number; nextCue: number; spikes: Spike[]; pending: Spike[]; rewards: Reward[] };

function newSim(): Sim {
    return { t: 0, nextCue: 0.6, spikes: [], pending: [], rewards: [] };
}

function advance(sim: Sim, dt: number) {
    sim.t += dt;
    for (let row = 0; row < ROWS; row++) {
        if (Math.random() < BACKGROUND_HZ * dt) sim.spikes.push({ row, t: sim.t, credited: false });
    }
    if (sim.t >= sim.nextCue) {
        const cueT = sim.t;
        ASSEMBLY.forEach((row, i) => sim.pending.push({ row, t: cueT + i * 0.05, credited: false }));
        sim.rewards.push({ t: cueT + REWARD_DELAY_S, cueT, fired: false });
        sim.nextCue = cueT + CUE_EVERY_S * (0.85 + Math.random() * 0.3);
    }
    sim.pending = sim.pending.filter((s) => {
        if (s.t > sim.t) return true;
        sim.spikes.push(s);
        return false;
    });
    for (const reward of sim.rewards) {
        if (reward.fired || reward.t > sim.t) continue;
        reward.fired = true;
        for (const s of sim.spikes) {
            if (ASSEMBLY_SET.has(s.row) && s.t >= reward.cueT - 0.01 && s.t <= reward.cueT + TRACE_S) s.credited = true;
        }
    }
    const cutoff = sim.t - WINDOW_S - 1;
    sim.spikes = sim.spikes.filter((s) => s.t >= cutoff);
    sim.rewards = sim.rewards.filter((r) => !r.fired || r.t >= cutoff);
}

type Colors = { ink: string; ink3: string; accent: string; font: string };

function readColors(canvas: HTMLCanvasElement): Colors {
    const root = getComputedStyle(document.documentElement);
    return {
        ink: root.getPropertyValue("--ink").trim(),
        ink3: root.getPropertyValue("--ink-3").trim(),
        accent: root.getPropertyValue("--accent").trim(),
        font: getComputedStyle(canvas).fontFamily,
    };
}

function draw(ctx: CanvasRenderingContext2D, w: number, h: number, sim: Sim, c: Colors) {
    const pad = { l: 2, r: 34, t: 18, b: 26 };
    const nowX = w - pad.r;
    const pxPerS = (nowX - pad.l) / WINDOW_S;
    const rowH = (h - pad.t - pad.b) / ROWS;
    const xOf = (t: number) => nowX - (sim.t - t) * pxPerS;

    ctx.clearRect(0, 0, w, h);
    ctx.font = `10px ${c.font}`;
    ctx.textBaseline = "alphabetic";

    // Credit arcs: from each reward back to the spikes it credits.
    for (const reward of sim.rewards) {
        if (!reward.fired) continue;
        const rx = xOf(reward.t);
        const age = sim.t - reward.t;
        const alpha = Math.max(0, 0.55 - age * 0.12);
        if (alpha <= 0) continue;
        ctx.strokeStyle = c.accent;
        ctx.globalAlpha = alpha;
        ctx.lineWidth = 1;
        for (const s of sim.spikes) {
            if (!s.credited || s.t < reward.cueT - 0.01 || s.t > reward.cueT + TRACE_S) continue;
            const sx = xOf(s.t);
            const sy = pad.t + (s.row + 0.5) * rowH;
            ctx.beginPath();
            ctx.moveTo(rx, pad.t);
            ctx.quadraticCurveTo((rx + sx) / 2, pad.t + (sy - pad.t) * 0.15 - 6, sx, sy);
            ctx.stroke();
        }
    }

    // Spikes.
    for (const s of sim.spikes) {
        const x = xOf(s.t);
        if (x < pad.l) continue;
        const y = pad.t + s.row * rowH + rowH * 0.18;
        if (s.credited) {
            ctx.globalAlpha = 1;
            ctx.fillStyle = c.accent;
            ctx.fillRect(x - 0.5, y, 2.5, rowH * 0.64);
        } else {
            ctx.globalAlpha = 0.55;
            ctx.fillStyle = c.ink;
            ctx.fillRect(x, y, 1.4, rowH * 0.64);
        }
    }

    // Reward markers.
    for (const reward of sim.rewards) {
        if (!reward.fired) continue;
        const x = xOf(reward.t);
        if (x < pad.l) continue;
        ctx.globalAlpha = 0.9;
        ctx.fillStyle = c.accent;
        ctx.fillRect(x - 0.75, pad.t, 1.5, h - pad.t - pad.b);
        ctx.beginPath();
        ctx.arc(x, pad.t, 3.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillText("reward", x + 6, pad.t - 6);
    }

    // "Now" line and a 1-second scale bar.
    ctx.globalAlpha = 1;
    ctx.strokeStyle = c.ink3;
    ctx.fillStyle = c.ink3;
    ctx.lineWidth = 1;
    ctx.setLineDash([2, 3]);
    ctx.beginPath();
    ctx.moveTo(nowX + 4, pad.t);
    ctx.lineTo(nowX + 4, h - pad.b);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillText("now", nowX + 8, h - pad.b + 14);
    ctx.beginPath();
    ctx.moveTo(pad.l, h - pad.b + 10);
    ctx.lineTo(pad.l + pxPerS, h - pad.b + 10);
    ctx.stroke();
    ctx.fillText("1 s", pad.l + pxPerS + 6, h - pad.b + 14);
}

/** Simulated spike raster where a reward arrives well after the firing pattern that earned it. */
export function SpikeRaster() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    // Drives the canvas animation, which lives outside React; also pauses off-screen and follows theme and motion settings.
    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext("2d");
        if (!canvas || !ctx) return;

        const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
        const dark = window.matchMedia("(prefers-color-scheme: dark)");
        const sim = newSim();
        let colors = readColors(canvas);
        let size = { w: 0, h: 0 };
        let visible = true;
        let frame = 0;
        let last = 0;

        // Pre-roll so the first frame is already full of activity.
        for (let i = 0; i < 60 * (WINDOW_S + 1); i++) advance(sim, 1 / 60);

        const render = () => draw(ctx, size.w, size.h, sim, colors);

        const resize = () => {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            size = { w: canvas.clientWidth, h: canvas.clientHeight };
            canvas.width = Math.round(size.w * dpr);
            canvas.height = Math.round(size.h * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            render();
        };

        const tick = (now: number) => {
            frame = requestAnimationFrame(tick);
            const dt = last ? Math.min((now - last) / 1000, 0.1) : 0;
            last = now;
            if (!visible) return;
            advance(sim, dt);
            render();
        };

        const start = () => {
            cancelAnimationFrame(frame);
            last = 0;
            if (!motion.matches) frame = requestAnimationFrame(tick);
            else render();
        };

        const refreshColors = () => {
            colors = readColors(canvas);
            render();
        };

        const resizeObserver = new ResizeObserver(resize);
        resizeObserver.observe(canvas);
        const intersection = new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
        });
        intersection.observe(canvas);
        const themeObserver = new MutationObserver(refreshColors);
        themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
        dark.addEventListener("change", refreshColors);
        motion.addEventListener("change", start);

        resize();
        start();

        return () => {
            cancelAnimationFrame(frame);
            resizeObserver.disconnect();
            intersection.disconnect();
            themeObserver.disconnect();
            dark.removeEventListener("change", refreshColors);
            motion.removeEventListener("change", start);
        };
    }, []);

    return (
        <figure className="m-0">
            <canvas
                ref={canvasRef}
                role="img"
                aria-label="Animated raster of 24 simulated neurons. A reward signal arrives 1.5 seconds after a firing pattern, and the spikes in that pattern are highlighted as the ones that earn credit."
                className="block h-[220px] w-full font-sans sm:h-[280px]"
            />
            <figcaption className="mt-3 max-w-[60ch] text-sm leading-relaxed text-ink-2">
                <span className="font-medium text-ink">Figure 1.</span> 24 simulated neurons. A reward arrives 1.5 s
                after the pattern that earned it, and the highlighted spikes get the credit. How brains bridge that gap
                is what I want to study.
            </figcaption>
        </figure>
    );
}
