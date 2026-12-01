/* Piezas que comparten las tres páginas de la opción 3 (híbrida): tarjeta, escalas y estrellas. */
const HY = (() => {
    const RUTA = 'variantes/hibrida/';
    // Diseño de tarjeta: ?card=limpia (por defecto) o ?card=completa; se recuerda mientras dure la sesión
    const CARD = (() => {
        const p = new URLSearchParams(location.search).get('card');
        try { if (p === 'limpia' || p === 'completa') sessionStorage.setItem('hyCard', p); return sessionStorage.getItem('hyCard') || 'limpia'; } catch (e) { return p === 'completa' ? 'completa' : 'limpia'; }
    })();
    const dim = x => x.replace(' x ', ' × ').replace('cm', ' cm');
    const escala = (txt, n) => '<div class="ux-escala"><span>' + txt + '</span><i>' + [1, 2, 3, 4, 5].map(k => '<b' + (k <= n ? ' class="on"' : '') + '></b>').join('') + '</i></div>';
    // Valoración en tarjetas y encabezados: estrellas y reseñas reales; si el modelo no tiene reseñas, lo dice en vez de mostrar estrellas vacías
    const valCard = i => '<div class="hy-val">' + (i.resenas ? estrellas(i.calificacion) + '<span>' + i.resenas.toLocaleString('es-CL') + (i.resenas === 1 ? ' reseña' : ' reseñas') + '</span>' : '<span class="hy-sin-op">Sin opiniones aún</span>') + '</div>';
    const valTexto = i => i.resenas ? estrellas(i.calificacion) + '<span>' + i.calificacion.toFixed(1).replace('.', ',') + ' · ' + i.resenas.toLocaleString('es-CL') + (i.resenas === 1 ? ' reseña' : ' reseñas') + '</span>' : '<span class="hy-sin-op">Sin opiniones aún</span>';
    const estrellas = n => '<span class="ux-est" role="img" aria-label="Valoración ' + n.toString().replace('.', ',') + ' de 5"><i style="width:' + (n / 5 * 100) + '%"></i></span>';
    // "También como": el mismo modelo, en este mismo tamaño, en otros tipos (colchón / cama europea / box spring), con su precio.
    function tambien(i) {
        const otros = Cat.otrosTipos(i).filter(x => x.tipoKey !== i.tipoKey);
        return otros.length ? '<p class="hy-tambien">También como: ' + otros.map(o => '<a href="' + Cat.hrefPdp(RUTA, o) + '">' + o.tipo.nombre + ' ' + Cat.fmt(o.precio) + '</a>').join(' · ') + '</p>' : '';
    }
    const barra = (txt, n) => '<div class="hy-barra"><span>' + txt + '</span><i>' + [1, 2, 3, 4, 5].map(k => '<b' + (k <= n ? ' class="on"' : '') + '></b>').join('') + '</i></div>';
    const palabraBase = k => k.charAt(0).toUpperCase() + k.slice(1);

    // Tarjeta completa, a la manera de la del prototipo original: valoración, línea y modelo, tipo, base, tamaño, firmeza, barras,
    // precio, diferencia con el más económico y botón "Ver producto".
    // opciones: { comparar, vista, tambien, minPrecio (el precio más bajo de la lista, para mostrar la diferencia), extra }
    // En móvil (hasta 640 px) "Comparar" y "Vista rápida" van bajo el precio, para no tapar la foto (tapaban ≈40 % en una tarjeta de 163 px);
    // en pantallas más grandes siguen sobre la foto. El CSS muestra una u otra copia.
    const accionesAbajo = (i, o, on) => (o.comparar || o.vista) ? '<div class="hy-acc-m">' +
        (o.vista ? '<button type="button" class="hy-acc-vista" data-vista="' + i.id + '">Vista rápida</button>' : '') +
        (o.comparar ? '<label class="hy-acc-comp"><input type="checkbox" data-comparar="' + i.id + '"' + (on ? ' checked' : '') + '> Comparar</label>' : '') + '</div>' : '';
    function tarjetaCompleta(i, o) {
        o = o || {};
        const on = Cat.comparador.tiene(i.id);
        const bases = i.base ? Object.keys(i.base) : [];
        const baseDef = bases.includes('completa') ? 'completa' : bases[0];
        const href = Cat.hrefPdp(RUTA, i, baseDef ? { base: baseDef } : null);
        const p = baseDef && i.base[baseDef].precio ? { precio: i.base[baseDef].precio, normal: i.base[baseDef].precioNormal || i.base[baseDef].precio } : { precio: i.precio, normal: i.precioNormal };
        const dto = p.normal > p.precio ? Math.round((1 - p.precio / p.normal) * 100) : 0;
        const delta = o.minPrecio ? (p.precio === o.minPrecio ? '<span class="hy-delta hy-delta-min">El más económico</span>' : '<span class="hy-delta">+' + Cat.fmt(p.precio - o.minPrecio) + ' vs. el más económico</span>') : '';
        return '<article class="ux-card hy-rica' + (on ? ' en-comparador' : '') + '" data-id="' + i.id + '" data-href="' + Cat.esc(href) + '">' +
            '<div class="ux-card-img"><img src="' + i.imagen + '" alt="" loading="lazy" decoding="async">' +
            '<span class="ux-dto"' + (dto ? '' : ' hidden') + '>' + dto + '%</span>' +
            (o.comparar ? '<label class="ux-comparar"><input type="checkbox" data-comparar="' + i.id + '"' + (on ? ' checked' : '') + '> Comparar</label>' : '') +
            (o.vista ? '<button type="button" class="ux-vista" data-vista="' + i.id + '">Vista rápida</button>' : '') + '</div>' +
            '<div class="ux-card-c">' +
            valCard(i) +
            '<span class="ux-linea">' + i.linea + '</span>' +
            '<h3><a href="' + Cat.esc(href) + '">' + Cat.esc(i.nombreCompleto) + '</a></h3>' +
            (bases.length ? '<div class="hy-fila"><span class="hy-fila-t">Base</span><div class="hy-chips" role="group" aria-label="Base">' + bases.map(k => '<button type="button" class="hy-chip hy-chip-op' + (k === baseDef ? ' sel' : '') + '" data-base="' + k + '" data-precio="' + (i.base[k].precio || i.precio) + '" data-normal="' + (i.base[k].precioNormal || i.base[k].precio || i.precioNormal) + '"' + (i.base[k].imagen ? ' data-img="' + Cat.esc(i.base[k].imagen) + '"' : '') + ' aria-pressed="' + (k === baseDef) + '">' + palabraBase(k) + '</button>').join('') + '</div></div>' : '') +
            '<div class="hy-fila"><span class="hy-fila-t">Tamaño</span><span class="hy-chip">' + Cat.esc(i.dimensiones) + '</span></div>' +
            '<div class="hy-fila"><span class="hy-fila-t">Firmeza</span><span class="hy-chip">' + i.firmeza + '</span></div>' +
            '<div class="hy-barras">' + barra('Firmeza', i.firmezaN) + barra('Adaptación', i.adaptacion) + '</div>' +
            '<p class="ux-precio" data-precio="' + p.precio + '">' + Cat.fmt(p.precio) + (dto ? '<s>' + Cat.fmt(p.normal) + '</s>' : '') + '</p>' + delta +
            '<a class="v-btn v-btn-primario hy-cta" href="' + Cat.esc(href) + '">Ver producto</a>' + accionesAbajo(i, o, on) +
            (o.tambien ? tambien(i) : '') + (o.extra || '') + '</div></article>';
    }

    // Tarjeta limpia: foto, línea y valoración, nombre, una sola línea de datos y precio. Todo lo demás (barras, base, "también como",
    // diferencia de precio) vive en la vista rápida y en la ficha. La tarjeta entera es el enlace a la ficha.
    function tarjetaLimpia(i, o) {
        o = o || {};
        const on = Cat.comparador.tiene(i.id);
        const bases = i.base ? Object.keys(i.base) : [];
        const baseDef = bases.includes('completa') ? 'completa' : bases[0];
        const precios = bases.map(k => i.base[k].precio).filter(Boolean);
        const variable = precios.length > 1 && Math.min(...precios) !== Math.max(...precios);
        const precio = precios.length ? Math.min(...precios) : i.precio;
        const normal = precios.length ? (i.base[baseDef].precioNormal || i.base[baseDef].precio) : i.precioNormal;
        const dto = normal > precio ? Math.round((1 - precio / normal) * 100) : 0;
        const href = Cat.hrefPdp(RUTA, i, baseDef ? { base: baseDef } : null);
        const barato = o.minPrecio && precio === o.minPrecio;
        return '<article class="ux-card hy-limpia' + (on ? ' en-comparador' : '') + '" data-id="' + i.id + '">' +
            '<div class="ux-card-img"><img src="' + i.imagen + '" alt="" loading="lazy" decoding="async">' +
            (dto ? '<span class="ux-dto">' + dto + '%</span>' : '') + (barato ? '<span class="hy-barato">El más económico</span>' : '') +
            (o.comparar ? '<label class="ux-comparar hy-comp"><input type="checkbox" data-comparar="' + i.id + '"' + (on ? ' checked' : '') + '> <span>Comparar</span></label>' : '') +
            (o.vista ? '<button type="button" class="ux-vista" data-vista="' + i.id + '">Vista rápida</button>' : '') + '</div>' +
            '<div class="ux-card-c">' +
            valCard(i) +
            '<span class="ux-linea">' + i.linea + '</span>' +
            '<h3><a href="' + Cat.esc(href) + '">' + Cat.esc(i.nombreCompleto) + '</a></h3>' +
            '<p class="ux-precio">' + (variable ? '<small>Desde</small> ' : '') + Cat.fmt(precio) + (dto ? '<s>' + Cat.fmt(normal) + '</s>' : '') + '</p>' + accionesAbajo(i, o, on) +
            (o.tambien && tambien(i) ? tambien(i) : '') + (o.extra || '') + '</div></article>';
    }
    const tarjeta = (i, o) => (CARD === 'completa' ? tarjetaCompleta : tarjetaLimpia)(i, o);
    // Elegir otra base (completa / dividida): cambia el precio, el descuento, la foto y el enlace de esa tarjeta
    document.addEventListener('click', ev => {
        const b = ev.target.closest('.hy-chip-op'); if (!b) return;
        const card = b.closest('.ux-card'); const precio = parseInt(b.dataset.precio, 10), normal = parseInt(b.dataset.normal, 10) || precio;
        card.querySelectorAll('.hy-chip-op').forEach(x => { x.classList.toggle('sel', x === b); x.setAttribute('aria-pressed', x === b); });
        const pEl = card.querySelector('.ux-precio'); pEl.dataset.precio = precio; pEl.innerHTML = Cat.fmt(precio) + (normal > precio ? '<s>' + Cat.fmt(normal) + '</s>' : '');
        const d = card.querySelector('.ux-dto'); d.hidden = !(normal > precio); d.textContent = '' + Math.round((1 - precio / normal) * 100) + '%';
        if (b.dataset.img) card.querySelector('.ux-card-img img').src = b.dataset.img;
        const q = new URL(card.dataset.href, document.baseURI); q.searchParams.set('base', b.dataset.base);
        const nuevo = Cat.relativa(q.href); card.dataset.href = nuevo; card.querySelectorAll('h3 a, .hy-cta').forEach(a => a.setAttribute('href', nuevo));
    });
    // Fotos de ambiente: el producto en un dormitorio, junto a muebles y objetos de tamaño conocido, para juzgar su tamaño real
    // (Baymard: el 42 % intenta juzgar el tamaño por las fotos). Clasificadas a mano el 30-11-2026 entre las fotos de rosen.cl de data/galerias.js;
    // se excluyen las piezas publicitarias con texto.
    const AMBIENTE = new Set(["14016616-g2", "14016617-g2", "14017390-g1", "14017391-g1", "14017392-g1", "14017394-g1", "14017396-g1", "14017517-g1", "14017519-g1", "14017520-g1", "14017522-g1", "16013759-g1", "16014282-g1", "16014285-g1", "16015887-g2", "16015894-g2", "16020720-g2", "16020722-g2", "16020723-g2", "16020804-g2", "16020806-g2", "16020807-g2", "16020808-g1", "16020809-g2", "16020810-g2", "16020811-g2", "16020812-g1", "16023144-g1", "16023146-g1", "16023147-g1", "16023151-g2", "16023849-g1", "16023870-g1", "16023871-g1", "16023872-g1", "16024095-g1", "16024150-g1", "16024151-g1", "16024153-g1", "16024154-g1", "16024402-g2", "16024403-g2", "16024404-g2", "16024406-g2", "14017393-2"]);
    const esAmbiente = s => /\/ambiente\//.test(String(s || '')) || AMBIENTE.has(String(s || '').split('/').pop().replace(/\.\w+$/, ''));
    const skuDe = i => { const m = /(\d{8})-/.exec((i && i.imagen) || ''); return m ? m[1] : null; };
    const extraDe = (i, k) => (typeof IMAGENES_EXTRA !== 'undefined' && IMAGENES_EXTRA[k] && IMAGENES_EXTRA[k][skuDe(i)]) || null;
    // Fotos de un producto: la principal del catálogo y las 2 adicionales de data/galerias.js (si existen); la de ambiente, si hay, va segunda
    function fotos(i) {
        // clave: código de 8 dígitos de la foto o, si no lo tiene, el nombre del archivo sin extensión
        const m = /images\/productos\/(\d{8})-/.exec(i.imagen || '') || /images\/productos\/([^/]+)\.webp$/.exec(i.imagen || '');
        const extra = ((typeof GALERIAS !== 'undefined' && m && GALERIAS[m[1]]) || []).filter(x => x !== i.imagen);
        // la foto de ambiente de data/imagenes_extra.js (de rosen.cl), si el producto la tiene y no hay ya una entre las adicionales
        const amb = (extraDe(i, 'ambiente') || []).map(x => './' + x);
        const hay = extra.some(esAmbiente);
        return [i.imagen].concat(hay ? [] : amb, extra.filter(esAmbiente), extra.filter(x => !esAmbiente(x)));
    }
    // Ícono de tarjeta de crédito (decorativo) para el texto de las cuotas
    const iconoTarjeta = '<svg class="hy-ico-cuotas" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/><path d="M6 15h4"/></svg>';
    // Despacho y devoluciones antes del carro (Baymard: el 64 % busca el costo de despacho en la ficha; el 60 %, la política de devolución).
    // Montos y condiciones publicados en rosen.cl (preguntas frecuentes y cambios y devoluciones, leídos el 30-11-2026).
    const ICO_CAMION = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18h-5"/><path d="M14 9h4l4 4v4a1 1 0 0 1-1 1h-2"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/></svg>';
    const ICO_VUELTA = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7"/><polyline points="3 4 3 9 8 9"/></svg>';
    const DESPACHO = 'Despacho desde $29.990 en la Región Metropolitana; eliges la fecha al comprar';
    const DEVOLUCION = 'Cambios y devoluciones: 30 días corridos desde la entrega';
    const confianza = () => '<p class="hy-devol">' + ICO_CAMION + '<span>' + DESPACHO + '.</span></p><p class="hy-devol">' + ICO_VUELTA + '<span>' + DEVOLUCION + '. <a href="https://www.rosen.cl/cambios-y-devoluciones" target="_blank" rel="noopener">Ver condiciones<span class="sr-only"> (se abre en rosen.cl)</span></a></span></p>';
    return { RUTA, dim, escala, estrellas, valTexto, tarjeta, fotos, esAmbiente, // La imagen con medidas solo si es del mismo tipo y tamaño (ancho y largo) que el producto: un código de foto se repite entre tamaños
        cotaDe: i => { const x = extraDe(i, 'cotas'); if (!x) return null; const m = /(\d+)\s*x\s*(\d+)/.exec(i.dimensiones || ''); return x.t === i.tipoKey && m && +m[1] === x.w && +m[2] === x.l ? './' + x.f : null; }, iconoTarjeta, confianza, DESPACHO, DEVOLUCION };
})();

// Los enlaces internos (#seccion) se resuelven aquí: las páginas usan <base href="../../"> y, sin esto,
// un "#resumen" llevaría a la portada del sitio en vez de a la sección de la misma página.
document.addEventListener('click', ev => {
    if (ev.defaultPrevented || ev.button || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
    const a = ev.target.closest && ev.target.closest('a[href^="#"]');
    const id = a && a.getAttribute('href').slice(1);
    const t = id && document.getElementById(decodeURIComponent(id));
    if (!t) return;
    ev.preventDefault();
    t.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
    try { history.replaceState(null, '', location.pathname + location.search + '#' + id); } catch (e) {}
    if (!t.hasAttribute('tabindex')) t.setAttribute('tabindex', '-1');
    t.focus({ preventScroll: true });
});
