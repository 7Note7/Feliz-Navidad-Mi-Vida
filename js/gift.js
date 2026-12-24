
import {
    elements,
    setHint
} from './dom.js';

import {
    setEmission,
    setSnowState
} from './snow.js';

let state = 0;
let generation = 0;

const T = (callback, ms) => {

    const current = generation;

    setTimeout(() => {

        if (current === generation) {
            callback();
        }

    }, ms);
};

export function openBox() {

    if (state !== 0) return;

    state = 1;

    elements.stage.classList.add('open');

    setHint('', 0);

    elements.title.style.opacity = 0;

    setEmission(performance.now() + 3200);

    T(() => {
        elements.envelope.classList.add('up');
    }, 1600);

    T(() => {
        elements.stage.classList.add('sink');
    }, 3600);

    T(() => {

        state = 2;

        setSnowState(2);

        setHint('Toca el sobre');

    }, 4200);
}

export function getGiftState() {
    return state;
}

export function resetGift() {

    generation++;

    state = 0;

    setEmission(0);
    setSnowState(0);

    elements.stage.classList.remove('open', 'sink');

    elements.envelope.classList.remove(
        'up',
        'gone',
        'opened'
    );

    elements.final.classList.remove('show');

    elements.rose.classList.remove('show');

    elements.letter.scrollTop = 0;

    elements.title.style.opacity = 1;

    setHint('Toca tu regalo');
}
