function findBtnNo() {
    return document.querySelector('.btn-no') || document.getElementById('btn-random') || document.querySelector('a[href*="no"]');
}

function moverAleatoriamente(btn) {
    if (!btn) return;

    // Copiar estilos computados importantes a inline para que no se pierdan
    try {
        const cs = window.getComputedStyle(btn);
        const props = ['background', 'background-image', 'padding', 'padding-left', 'padding-right', 'padding-top', 'padding-bottom', 'border-radius', 'color', 'font-size', 'box-shadow', 'border', 'border-width', 'border-style', 'border-color', 'font-weight'];
        props.forEach(p => {
            const v = cs.getPropertyValue(p);
            if (v) btn.style.setProperty(p, v);
        });
    } catch (err) {
        console.debug('No se pudieron copiar estilos:', err);
    }

    // Mantener el botón en el viewport usando position: fixed (no cambiar de contenedor)
    btn.style.position = 'fixed';
    btn.style.zIndex = '9999';

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const rect = btn.getBoundingClientRect();
    const btnW = rect.width;
    const btnH = rect.height;
    const minMargin = 12;
    const maxLeft = Math.max(minMargin, vw - btnW - minMargin);
    const maxTop = Math.max(minMargin, vh - btnH - minMargin);
    const left = Math.floor(Math.random() * (maxLeft - minMargin + 1)) + minMargin;
    const top = Math.floor(Math.random() * (maxTop - minMargin + 1)) + minMargin;

    btn.style.left = left + 'px';
    btn.style.top = top + 'px';
}

document.addEventListener('DOMContentLoaded', () => {
    const botonNo = document.getElementById('btn-random');
    if (botonNo) {
        // Al pasar el mouse, MUEVE el botón y LUEGO inicia el movimiento.
        botonNo.addEventListener('mouseover', function() {
            moverAleatoriamente(botonNo);
        });
    }
});

function attachBehavior(btn) {
    if (!btn) return;
    // Evitar múltiples listeners
    btn.removeEventListener('mouseenter', onEnter);
    btn.addEventListener('mouseenter', onEnter);
}

function onEnter(e) {
    moverAleatoriamente(e.target);
}

function ensureBtnBehavior() {
    let btn = findBtnNo();
    if (!btn) return;
    attachBehavior(btn);
}

const observer = new MutationObserver((mutations) => {
    for (const m of mutations) {
        if (m.type === 'childList' || m.type === 'attributes') {
            ensureBtnBehavior();
        }
    }
});

observer.observe(document.documentElement, { childList: true, subtree: true, attributes: true });

const recoveryInterval = setInterval(() => {
    ensureBtnBehavior();
}, 1000);

let devtoolsOpen = false;
const detectDevTools = () => {
    const threshold = 160;
    const widthDiff = Math.abs(window.outerWidth - window.innerWidth);
    const heightDiff = Math.abs(window.outerHeight - window.innerHeight);
    const opened = widthDiff > threshold || heightDiff > threshold;
    if (opened && !devtoolsOpen) {
        devtoolsOpen = true;
        console.warn('Advertencia: DevTools detectado — algunas protecciones pueden ser evitadas por el usuario.');
    } else if (!opened && devtoolsOpen) {
        devtoolsOpen = false;
        console.info('DevTools cerrado.');
    }
};
setInterval(detectDevTools, 1000);

// Inicializar
document.addEventListener('DOMContentLoaded', () => {
    ensureBtnBehavior();
});

window.addEventListener('unload', () => {
    observer.disconnect();
    clearInterval(recoveryInterval);
});
