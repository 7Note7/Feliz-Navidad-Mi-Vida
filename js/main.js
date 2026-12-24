
import { elements } from './dom.js';

import { createStars, createTrees } from './background.js';

import {
    createBow,
    createGifts,
    createRose
} from './decorations.js';

import { createLetter } from './letter.js';

import {
    startSnow
} from './snow.js';

import {
    openBox,
    resetGift
} from './gift.js';

import {
    openEnvelope,
    resetEnvelope
} from './envelope.js';

import { toggleMusic } from './music.js';

// Eventos de teclado y clic
function activate(element, callback) {

    element.addEventListener('click', callback);

    element.addEventListener('keydown', event => {

        if (
            event.key === 'Enter' ||
            event.key === ' '
        ) {

            event.preventDefault();

            callback();
        }
    });
}

// Volver al inicio
function home() {

    resetGift();
    resetEnvelope();
}

// Inicialización
function init() {

    createStars();

    createTrees();

    createGifts();

    createBow();

    createRose();

    createLetter();

    startSnow();

    activate(elements.box, openBox);

    activate(elements.envelope, openEnvelope);

    elements.home.addEventListener('click', home);

    elements.music.addEventListener('click', toggleMusic);
}

// Ejecutar
init();
