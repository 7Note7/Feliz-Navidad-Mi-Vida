
import { elements } from './dom.js';

const R = Math.random;

let W, H, K = 1;

let particles = [];
let emit = 0;
let state = 0;
let time = 0;

const canvas = elements.canvas;
const ctx = canvas.getContext('2d');

const flakes = Array.from({ length: 90 }, () => ({
    x: R(),
    y: R(),
    r: 1 + R() * 2.6,
    v: .3 + R() * .8,
    p: R() * 6
}));

export function resizeCanvas() {

    W = canvas.width = innerWidth;
    H = canvas.height = innerHeight;

    K = Math.min(1, H / 660, W / 380);

    document.documentElement.style.setProperty('--k', K);
}

export function setSnowState(value) {
    state = value;
}

export function setEmission(value) {
    emit = value;
}

export function clearParticles() {
    particles = [];
}

export function burst(count, x, y, speed) {

    for (let i = 0; i < count; i++) {

        particles.push({
            x: x + (R() - .5) * 60 * K,
            y,

            vx: (R() - .42) * speed,
            vy: -(1 + R() * 45) * speed / 2.4,

            l: 1,
            d: .006 + R() * .012,

            s: 1 + R() * 2.6,
            c: `255,${190 + (R() * 60 | 0)},110`
        });
    }
}

function animate() {

    time += .02;

    ctx.clearRect(0, 0, W, H);

    ctx.fillStyle = 'rgba(255,255,255,.85)';

    flakes.forEach(flake => {

        flake.y += flake.v / H * 1.4;
        flake.x += Math.sin(time + flake.p) * .0004;

        if (flake.y > 1) {
            flake.y = -.02;
        }

        ctx.beginPath();
        ctx.arc(flake.x * W, flake.y * H, flake.r, 0, 7);
        ctx.fill();
    });

    if (performance.now() < emit) {
        burst(3, W / 2, H * .56 - 72 * K, 2.6);
    }

    if (state === 2 && R() < .3) {
        burst(1, W / 2, H * .56 - 215 * K, 1.4);
    }

    ctx.globalCompositeOperation = 'lighter';

    particles = particles.filter(particle => {

        particle.x += particle.vx;
        particle.y += particle.vy;

        particle.vy += .02;
        particle.l -= particle.d;

        return particle.l > 0;
    });

    particles.forEach(particle => {

        ctx.fillStyle = `rgba(${particle.c},${particle.l})`;

        ctx.beginPath();
        ctx.arc(
            particle.x,
            particle.y,
            particle.s,
            0,
            7
        );

        ctx.fill();
    });

    ctx.globalCompositeOperation = 'source-over';

    requestAnimationFrame(animate);
}

export function startSnow() {
    resizeCanvas();

    addEventListener('resize', resizeCanvas);

    animate();
}
