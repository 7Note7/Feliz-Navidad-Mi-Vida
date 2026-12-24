
import { $ } from './dom.js';

export function createBow() {

    const bow = `
        <svg class="bow" viewBox="0 0 120 70">

            <path d="M60 58C30 70 2 56 6 30 10 6 42 8 60 58Z"
                fill="#c1121f" stroke="#f0d27a" stroke-width="2"/>

            <path d="M60 58C90 70 118 56 114 30 110 6 78 8 60 58Z"
                fill="#c1121f" stroke="#f0d27a" stroke-width="2"/>

            <path d="M58 52C40 56 20 48 22 32 24 20 42 22 58 52Z"
                fill="#e23a48" opacity=".6"/>

            <path d="M62 52C80 56 100 48 98 32 96 20 78 22 62 52Z"
                fill="#e23a48" opacity=".6"/>

            <circle cx="60" cy="56" r="9"
                fill="#a50f1a" stroke="#f0d27a" stroke-width="2"/>

        </svg>
    `;

    $('.lid').insertAdjacentHTML('beforeend', bow);

    $('.lid').insertAdjacentHTML(
        'beforeend',
        bow.replace(
            'class="bow"',
            'class="bow" style="transform:rotateY(90deg)"'
        )
    );
}

export function createGifts() {

    const gifts = [
        [7, 54, 46, '#ff002f', '#ecbe48'],
        [11, 38, 62, '#efe3c4', '#b3122a'],
        [14, 30, 28, '#177b0a', '#d3202f'],
        [85, 34, 30, '#efe3c4', '#7a0f23'],
        [88, 46, 40, '#1bb575', '#e3bd5a'],
        [92, 40, 58, '#aa223b', '#e3bd5a'],
        [95, 36, 34, '#d0c8b5', '#239414']
    ];

    gifts.forEach(([left, width, height, color, ribbon]) => {

        const gift = document.createElement('div');

        gift.className = 'g';

        gift.style.cssText = `
            left: ${left}vw;
            width: ${width}px;
            height: ${height}px;
            --c: ${color};
            --r: ${ribbon};
        `;

        $('#gifts').append(gift);
    });
}

export function createRose() {

    let bloom = '';
    let petalIndex = 0;

    [
        [5, 0, 38, 17, 27, '#8d0b1c'],
        [5, 36, 44, 14, 21, '#b3122a'],
        [4, 10, 50, 10, 15, '#d1233a'],
        [3, 60, 54, 7, 10, '#e5384a']
    ].forEach(([count, offset, cy, rx, ry, fill]) => {

        for (let k = 0; k < count; k++) {

            bloom += `
                <g class="pet" style="--p:${petalIndex++}">
                    <g transform="rotate(${offset + k * 360 / count} 50 60)">

                        <ellipse
                            cx="50"
                            cy="${cy}"
                            rx="${rx}"
                            ry="${ry}"
                            fill="${fill}"
                            stroke="#5e0714"
                            stroke-opacity=".4"
                            stroke-width=".8"
                        />

                        <ellipse
                            cx="46"
                            cy="${cy - ry * .3}"
                            rx="${rx * .3}"
                            ry="${ry * .35}"
                            fill="#fff"
                            opacity=".14"
                        />

                    </g>
                </g>
            `;
        }
    });

    $('#bloom').innerHTML = bloom + `
        <path
            d="M50 56q6-4 7 2q-1 7-8 5"
            fill="none"
            stroke="#6a0815"
            stroke-width="1.6"
            stroke-linecap="round"
        />
    `;
}
