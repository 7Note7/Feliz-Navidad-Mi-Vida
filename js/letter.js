
import { PARA, DE, MSG } from './config.js';

import {
    elements
} from './dom.js';

export function createLetter() {

    document.querySelectorAll('.nm').forEach(element => {
        element.textContent = PARA;
    });

    elements.letter.innerHTML = `
        <h2>Querida ${PARA},</h2>

        ${MSG.map(message => `<p>${message}</p>`).join('')}

        <p class="sig">
            Con todo cariño, tu enamorado ${DE}<br>
    
        </p>
    `;

    [...elements.letter.children].forEach((element, index) => {
        element.style.setProperty('--i', index);
    });
}
