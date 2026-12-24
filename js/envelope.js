
import {
    elements,
    setHint
} from './dom.js';

import {
    getGiftState
} from './gift.js';

let generation = 0;

export function openEnvelope() {

    if (getGiftState() !== 2) return;

    const current = ++generation;

    setHint('', 0);

    elements.envelope.classList.add('opened');

    const H = innerHeight;

    const K = parseFloat(
        getComputedStyle(document.documentElement)
            .getPropertyValue('--k')
    ) || 1;

    elements.final.style.setProperty(
        '--dy',
        (H * .56 - 215 * K - H / 2) + 'px'
    );

    setTimeout(() => {

        if (current !== generation) return;

        elements.envelope.classList.add('gone');

        elements.final.classList.add('show');

    }, 2300);

    setTimeout(() => {

        if (current !== generation) return;

        elements.rose.classList.add('show');

    }, 5100);
}

export function resetEnvelope() {
    generation++;
}
