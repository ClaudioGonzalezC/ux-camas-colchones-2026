/* Estructura común de las variantes: encabezado de Rosen (la misma imagen del prototipo), barra de navegación con el carro,
   cajón del carro y aviso breve. El aspecto lo define el CSS de cada variante (clases con prefijo v-). */
const Shell = (() => {
    function montar(cfg) {
        // cfg: { ruta, actual: 'guia'|'lineas'|'pdp', migas?: [[texto, href?]] }
        const ruta = cfg.ruta;
        const top = document.createElement('div');
        top.className = 'v-top';
        top.innerHTML =
            '<div class="v-top-wrap"><a class="v-top-img" href="' + ruta + 'guia.html" aria-label="Rosen, ir a la guía"><picture><source media="(max-width: 640px)" srcset="images/header-movil.webp" width="850" height="392"><img src="images/header.webp" alt="Rosen — Camas y colchones" width="1600" height="152"></picture></a>' +
            '<button type="button" class="v-carro-btn" id="vCarroBtn" aria-label="Abrir el carro"><span class="v-carro-n" id="vCarroN" hidden>0</span></button></div>' +
            '<div class="v-bar"><nav class="v-bar-in" aria-label="Navegación">' +
            '<ol class="v-migas">' + (cfg.migas || []).map(m => '<li>' + (m[1] ? '<a href="' + m[1] + '">' + Cat.esc(m[0]) + '</a>' : '<span aria-current="page">' + Cat.esc(m[0]) + '</span>') + '</li>').join('') + '</ol>' +
            '<ul class="v-nav" aria-label="Secciones">' +
            '<li><a href="' + ruta + 'guia.html"' + (cfg.actual === 'guia' ? ' aria-current="page"' : '') + '>Guía</a></li>' +
            '<li><a href="' + Cat.listaGuardada(ruta) + '"' + (cfg.actual === 'lineas' ? ' aria-current="page"' : '') + '>Modelos</a></li></ul>' +
            ''+
            '</div></nav></div>';
        document.body.insertBefore(top, document.body.firstChild);
        // Menú desplegable de "Camas y Colchones" (diseño de la v1, ahora con enlaces): los tipos y tamaños del catálogo abren Modelos ya filtrado;
        // lo que el prototipo no tiene (camas con muebles, nido, camarotes…) lleva a su categoría en rosen.cl
        if (cfg.menu) {
            const wrap = top.querySelector('.v-top-wrap'), img = top.querySelector('.v-top-img');
            const RC = 'https://www.rosen.cl/camas-y-colchones/';
            const hay = {}; Cat.items().forEach(i => { hay[i.tipoKey + '|' + i.tamano] = 1; });
            const tam = k => Cat.TAMANOS.filter(t => hay[k + '|' + t.id]).map(t => [t.label, t.id]);   // solo tamaños con modelos
            const mod = (tipo, tamano) => Cat.hrefLineas(ruta, { tamano: tamano || '2-plazas', tipo });
            const col = (titulo, items, todo) => '<div class="v-md-col"><p class="v-md-t">' + titulo + '</p><ul>' +
                items.map(i => '<li><a href="' + i[1] + '"' + (i[2] ? ' class="v-md-ext" aria-label="' + i[0] + ', en rosen.cl"' : '') + '>' + i[0] + '</a></li>').join('') +
                '</ul><a class="v-md-todo" href="' + todo + '">Ver todo</a></div>';
            const m = document.createElement('div'); m.className = 'v-menu-desp'; m.id = 'vMenuDesp';
            m.setAttribute('role', 'region'); m.setAttribute('aria-label', 'Camas y Colchones');
            m.innerHTML = '<div class="v-md-in"><div class="v-md-ayuda"><p>Encuentra el descanso perfecto según tus gustos</p>' +
                '<a class="v-md-b v-md-b1" href="' + ruta + 'guia.html?ayuda=1">Recomendador</a>' +
                '<a class="v-md-b v-md-b2" href="' + (u => u + (u.indexOf('?') < 0 ? '?' : '&') + 'comparar=1')(Cat.hrefModelos(ruta)) + '">Comparador</a>' +
                '<a class="v-md-b v-md-b3" href="' + mod('') + '">Ver todo camas y colchones</a></div>' +
                col('Camas', tam('camaEuropea').map(t => [t[0], mod('cama-europea', t[1])]), mod('cama-europea')) +
                col('Colchones', tam('colchon').map(t => [t[0], mod('colchon', t[1])]), mod('colchon')) +
                col('Tipos de cama', [['Camas Europeas', mod('cama-europea')], ['Box Spring', mod('box-spring')],
                    ['Camas Nido o Divanes', RC + 'tipos-de-cama/camas-nido-y-divanes.html', 1], ['Camas Guarda Objetos', RC + 'tipos-de-cama/camas-guarda-objetos.html', 1],
                    ['Sofás Cama y Futones', RC + 'tipos-de-cama/sofas-cama-y-futones.html', 1], ['Camas Ajustables Eléctricas', RC + 'tipos-de-cama/camas-adaptables-electricas.html', 1],
                    ['Camarotes', RC + 'tipos-de-cama/camarotes.html', 1], ['Bases', RC + 'tipos-de-cama/bases.html', 1], ['Mascotas', RC + 'tipos-de-cama/mascotas.html', 1]], RC + 'tipos-de-cama.html') +
                col('Camas con Muebles', [['1 Plaza', '1-plaza'], ['1,5 Plazas', '1-5-plazas'], ['Full', 'full'], ['2 Plazas', '2-plazas'], ['King', 'king'], ['Super King', 'super-king']]
                    .map(t => [t[0], RC + 'camas-con-muebles/' + t[1] + '.html', 1]), RC + 'camas-con-muebles.html') + '</div>';
            m.querySelectorAll('.v-md-col:nth-of-type(n+4) .v-md-todo, .v-md-col:last-child .v-md-todo').forEach(x => x.classList.add('v-md-ext'));
            wrap.appendChild(m);
            img.setAttribute('aria-controls', 'vMenuDesp'); img.setAttribute('aria-expanded', 'false');
            let t;
            const abrirM = () => { clearTimeout(t); m.classList.add('show'); img.setAttribute('aria-expanded', 'true'); };
            const cerrarM = (ya) => { clearTimeout(t); const f = () => { m.classList.remove('show'); img.setAttribute('aria-expanded', 'false'); }; if (ya === true) f(); else t = setTimeout(f, 150); };
            [img, m].forEach(el => { el.addEventListener('mouseenter', abrirM); el.addEventListener('mouseleave', cerrarM); });
            wrap.addEventListener('focusin', e => { if (e.target === img || m.contains(e.target)) abrirM(); });
            wrap.addEventListener('focusout', e => { if (!wrap.contains(e.relatedTarget)) cerrarM(true); });
            document.addEventListener('keydown', e => { if (e.key === 'Escape' && m.classList.contains('show')) { const dentro = m.contains(document.activeElement); cerrarM(true); if (dentro) img.focus(); } });
            m.addEventListener('click', e => { if (e.target.closest('a')) cerrarM(true); });
        }
        // Los enlaces a la Guía y a Modelos llevan la búsqueda actual (se actualizan con Cat.guardarBusqueda)
        if (cfg.guiaConBusqueda) top.querySelectorAll('a:not(.v-menu-desp a)').forEach(a => {
            const h = a.getAttribute('href') || '';
            if (/guia\.html(\?|$)/.test(h)) { a.dataset.guia = ruta; a.setAttribute('href', Cat.hrefGuia(ruta)); }
            else if (/lineas\.html(\?|$)/.test(h)) { a.dataset.modelos = ruta; a.setAttribute('href', Cat.hrefModelos(ruta)); }
        });

        const foot = document.createElement('footer');
        foot.className = 'v-footer';
        foot.innerHTML = '<picture><source media="(max-width: 640px)" srcset="images/footer-movil.webp" width="846" height="1596"><img src="images/footer.webp" alt="Rosen — pie de página" width="1600" height="548" loading="lazy" decoding="async"></picture>';
        document.body.appendChild(foot);

        const cajon = document.createElement('div');
        cajon.innerHTML =
            '<div class="v-overlay" id="vCarroOverlay" hidden></div>' +
            '<aside class="v-cajon" id="vCajon" role="dialog" aria-modal="true" aria-label="Carro de compras" hidden>' +
            '<div class="v-cajon-h"><h2>Tu carro <span id="vCajonN"></span></h2><button type="button" class="v-cajon-x" id="vCajonX" aria-label="Cerrar el carro">×</button></div>' +
            '<div class="v-cajon-items" id="vCajonItems"></div><div class="v-cajon-sug" id="vCajonSug" hidden></div>' +
            '<div class="v-cajon-f"><div class="v-cajon-total"><span>Total</span><strong id="vCajonTotal"></strong></div><button type="button" class="v-btn v-btn-primario v-btn-full" id="vCajonPagar">Finalizar compra</button></div>' +
            '</aside><div class="v-aviso" id="vAviso" role="status" aria-live="polite" hidden></div>';
        document.body.appendChild(cajon);

        const abrir = () => { dibujarCarro(); document.getElementById('vCajon').hidden = false; document.getElementById('vCarroOverlay').hidden = false; document.getElementById('vCajonX').focus(); document.documentElement.classList.add('v-sin-scroll'); };
        const cerrar = () => { document.getElementById('vCajon').hidden = true; document.getElementById('vCarroOverlay').hidden = true; document.documentElement.classList.remove('v-sin-scroll'); document.getElementById('vCarroBtn').focus(); };
        document.getElementById('vCarroBtn').addEventListener('click', abrir);
        document.getElementById('vCajonX').addEventListener('click', cerrar);
        document.getElementById('vCarroOverlay').addEventListener('click', cerrar);
        document.addEventListener('keydown', e => { if (e.key === 'Escape' && !document.getElementById('vCajon').hidden) cerrar(); });
        document.getElementById('vCajonItems').addEventListener('click', e => {
            const b = e.target.closest('[data-delta]');
            if (b) Cat.carro.cambiar(b.dataset.key, parseInt(b.dataset.delta, 10));
        });
        document.getElementById('vCajonPagar').addEventListener('click', () => aviso('Esto es un prototipo: aquí continuaría el pago.'));
        document.addEventListener('carro:cambio', () => { contador(); if (!document.getElementById('vCajon').hidden) dibujarCarro(); });
        contador();
        return { abrirCarro: abrir };
    }

    function contador() {
        const n = Cat.carro.cantidad(); const el = document.getElementById('vCarroN');
        if (!el) return; el.textContent = n; el.hidden = n === 0;
        document.getElementById('vCarroBtn').setAttribute('aria-label', 'Abrir el carro, ' + n + (n === 1 ? ' producto' : ' productos'));
    }
    function dibujarCarro() {
        const l = Cat.carro.lista();
        document.getElementById('vCajonN').textContent = l.length ? '(' + Cat.carro.cantidad() + ')' : '';
        document.getElementById('vCajonItems').innerHTML = l.length ? l.map(x =>
            '<div class="v-item"><img src="' + x.imagen + '" alt="" width="72" height="72"><div class="v-item-i"><p class="v-item-n">' + Cat.esc(x.nombre) + '</p><p class="v-item-m">' + Cat.esc(x.medida) + (x.base ? ' · base ' + Cat.esc(x.base) : '') + '</p>' +
            '<p class="v-item-p">' + Cat.fmt(x.precio) + (x.precioNormal && x.precioNormal > x.precio ? ' <s>' + Cat.fmt(x.precioNormal) + '</s>' : '') + '</p></div>' +
            '<div class="v-qty"><button type="button" data-key="' + Cat.esc(x.key) + '" data-delta="-1" aria-label="Quitar uno">−</button><span>' + x.qty + '</span><button type="button" data-key="' + Cat.esc(x.key) + '" data-delta="1" aria-label="Agregar uno">+</button></div></div>').join('')
            : '<p class="v-vacio">Tu carro está vacío. Elige un producto y agrégalo desde su ficha.</p>';
        const sug = document.getElementById('vCajonSug');
        if (sug) { sug.innerHTML = sugerencias; sug.hidden = !l.length || !sugerencias; }
        document.getElementById('vCajonTotal').textContent = Cat.fmt(Cat.carro.total());
        document.getElementById('vCajonPagar').disabled = !l.length;
    }
    // Texto (HTML) opcional que se muestra bajo los productos del carro, por ejemplo accesorios para completar la compra
    let sugerencias = '';
    function sugerir(html) { sugerencias = html || ''; }
    let _t;
    function aviso(texto) {
        const el = document.getElementById('vAviso'); if (!el) return;
        el.textContent = texto; el.hidden = false; clearTimeout(_t); _t = setTimeout(() => { el.hidden = true; }, 3200);
    }
    return { montar, aviso, sugerir };
})();
