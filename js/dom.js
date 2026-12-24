
export const $ = selector => document.querySelector(selector);

export const elements = {
    sky: $('#sky'),
    trees: $('#trees'),
    gifts: $('#gifts'),
    stage: $('#stage'),

    title: $('#title'),
    hint: $('#hint'),

    box: $('#boxw'),
    envelope: $('#env'),

    final: $('#final'),
    letter: $('#letter'),
    rose: $('.rose'),

    music: $('#mus'),
    home: $('#home'),

    canvas: $('#fx')
};

export function setHint(message, opacity = 1) {

    if (message) {
        elements.hint.textContent = message;
    }

    elements.hint.style.opacity = opacity;
}
