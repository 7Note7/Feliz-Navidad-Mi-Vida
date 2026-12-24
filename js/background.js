
import { elements } from './dom.js';

const R = Math.random;

export function createStars() {

    for (let i = 0; i < 70; i++) {

        const star = document.createElement('i');

        star.style.cssText = `
            left: ${R() * 100}%;
            top: ${R() * 70}%;
            animation-delay: ${R() * 3}s;
            transform: scale(${.6 + R()});
        `;

        elements.sky.append(star);
    }
}

function tree(id) {

    let s = `
        <svg id="${id}" class="tree" viewBox="0 0 260 400">

        <defs>
            <linearGradient id="tg" x1="0" x2="1">
                <stop offset="0" stop-color="#1f7048"/>
                <stop offset=".5" stop-color="#0f4a2f"/>
                <stop offset="1" stop-color="#0a2f1e"/>
            </linearGradient>
        </defs>

        <rect x="118" y="340" width="24" height="52" fill="#4a2c17"/>
    `;

    [
        [150, 345, 118],
        [88, 240, 90],
        [36, 150, 62]
    ].forEach(([a, b, w]) => {

        s += `
            <polygon
                points="130,${a} ${130 + w},${b} ${130 - w},${b}"
                fill="url(#tg)"
            />

            <polygon
                points="130,${a} ${130 + w * .3},${a + (b - a) * .3} ${130 - w * .3},${a + (b - a) * .3}"
                fill="#f5fbff"
                opacity=".92"
            />
        `;
    });

    const colors = [
        '#ffd36b',
        '#ff5a5f',
        '#fff1c9',
        '#ffb347'
    ];

    for (let i = 0; i < 34; i++) {

        const y = 70 + i * 8.4;
        const hw = (y - 36) / 310 * 105;
        const x = 130 + Math.sin(i * 2.1) * hw * .8;

        s += i % 4
            ? `
                <circle
                    class="l"
                    cx="${x}"
                    cy="${y}"
                    r="3"
                    fill="${colors[i % 4]}"
                    style="color:${colors[i % 4]};animation-delay:${i * .19}s"
                />
            `
            : `
                <circle
                    cx="${x}"
                    cy="${y}"
                    r="6"
                    fill="${i % 8 ? '#b3122a' : '#e3bd5a'}"
                    stroke="#fff3"
                />
            `;
    }

    let points = '';

    for (let k = 0; k < 10; k++) {

        const r = k % 2 ? 7 : 18;
        const a = -Math.PI / 2 + k * Math.PI / 5;

        points +=
            `${130 + Math.cos(a) * r},${24 + Math.sin(a) * r} `;
    }

    return s + `
        <polygon
            points="${points}"
            fill="#ffd45a"
            style="filter:drop-shadow(0 0 8px #ffc93c)"
        />

        </svg>
    `;
}

export function createTrees() {

    elements.trees.innerHTML =
        tree('tl') + tree('tr');
}
