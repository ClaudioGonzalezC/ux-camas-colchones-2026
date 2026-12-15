/* Capa "Por qué" de la v2 (opción híbrida): explica cada decisión de la página con datos del sitio actual.
   Se activa con la pestaña lateral "Por qué" o con ?notas=1 en la dirección (?notas=G3 abre esa nota).
   Las cifras salen de ratificacion-bigquery.md y variantes/datos-y-decisiones.md (verificadas el 23 y 24 de noviembre de 2026); las de la galería,
   las capas, la ficha técnica, las opiniones y "Si te gustó" (F6, F8–F11), de Clarity en BigQuery (clarity_clics y clarity_scroll, 30 de noviembre de 2026).
   Describen el sitio actual: muestran el problema de hoy, no prueban que la propuesta sea mejor. */
(() => {
    // Vista móvil: la página se muestra dentro de un marco de 390 px de ancho (la misma página, con sus notas y su visita), para ver cómo se ve en un teléfono
    const EN_MARCO = window.top !== window, CLAVE_VISTA = 'ntVista';
    const vistaMovil = () => { try { return localStorage.getItem(CLAVE_VISTA) === 'movil'; } catch (e) { return false; } };
    if (!EN_MARCO && vistaMovil()) {
        // El teléfono: la página arriba y, abajo, una barra como la de un navegador con los botones de las notas (así no tapan la página)
        const marco = document.createElement('div'); marco.className = 'nt-marco';
        const tel = document.createElement('div'); tel.className = 'nt-tel';
        const fr = document.createElement('iframe'); fr.title = 'Vista móvil'; fr.src = location.href;
        const barra = document.createElement('div'); barra.className = 'nt-marco-barra';
        const BOTONES = [['.nt-vbtn', 'nt-vbtn', true], ['.nt-ojo:not(.nt-vista)', 'nt-ojo', true], ['.nt-vista', 'nt-ojo', false]];
        const copias = BOTONES.map(([sel, cls, sigueGrupo]) => {
            const b = document.createElement('button'); b.type = 'button'; b.className = cls; b.hidden = true;
            b.addEventListener('click', () => { try { fr.contentDocument.querySelector(sel).click(); } catch (e) {} setTimeout(sync, 80); });
            barra.appendChild(b); return { sel, b, sigueGrupo };
        });
        function sync() {   // copia el aspecto y el estado de los botones de la página
            try {
                const d = fr.contentDocument, g = d.querySelector('.nt-vgrupo'); if (!g) return;
                const oculto = g.hidden || d.body.classList.contains('nt-panel-abierto');
                copias.forEach(c => { const o = d.querySelector(c.sel); if (!o) { c.b.hidden = true; return; }
                    c.b.innerHTML = o.innerHTML; c.b.title = o.title || ''; c.b.setAttribute('aria-label', o.getAttribute('aria-label') || o.textContent.trim());
                    c.b.hidden = c.sigueGrupo && oculto; });
            } catch (e) {}
        }
        setInterval(sync, 300); fr.addEventListener('load', sync);
        const ajustar = () => { fr.style.height = Math.max(320, Math.min(796, innerHeight - 32 - 60)) + 'px'; };
        ajustar(); addEventListener('resize', ajustar);
        tel.appendChild(fr); tel.appendChild(barra); marco.appendChild(tel); document.body.appendChild(marco); document.documentElement.style.overflow = 'hidden';
        return;
    }
    if (EN_MARCO) { document.body.classList.add('nt-en-marco'); try { window.parent.history.replaceState(null, '', location.href); } catch (e) {} }   // la dirección de arriba sigue a la página del marco
    const TIPOS = {
        datos: 'Con datos',
        parcial: 'Respaldo parcial',
        sinrespaldo: 'Sin respaldo',
        sindato: 'Sin dato',
        contra: 'Contra el dato'
    };
    const VENTANA = 'del 22 de marzo al 20 de junio de 2026';
    // Decisiones del usuario, de la Guía v1 (index-guia.html): D1–D4 son las de la Guía y C2–C4 las de la capa "Cognición". El texto es el del análisis v1,
    // acortado; la cifra del 68,5 % de C3 se reemplaza por la que sí se pudo verificar (ratificacion-bigquery.md, GA4 del 24 de noviembre de 2026).
    // Qué nota resuelve qué decisión es asignación del prototipo.
    const DECISIONES = {
        D1: { p: '¿Estoy en el lugar correcto para decidir?', r: 'Necesita confirmar que la página resolverá su necesidad antes de seguir explorando. Por eso la Guía es accionable, no descriptiva: invita a decidir en lugar de solo informar.' },
        D2: { p: '¿Qué tipo de producto necesito?', r: 'Antes de avanzar, identifica qué categoría busca. Por eso el filtro de tipos va en el primer viewport, sin necesidad de scroll. Camas y colchones son las categorías con más peso; el resto permite descubrir soluciones que no buscaba.' },
        D3: { p: '¿Hay una herramienta que me ayude?', r: 'Si no tiene claro qué elegir, busca una guía asistida. Por eso el recomendador se mantiene visible, aunque hoy deriva a un dominio externo y no se puede medir qué ocurre después de ese salto.' },
        D4: { p: '¿Puedo obtener ayuda humana?', r: 'En los momentos de mayor duda, busca hablar con alguien. Por eso se mantiene el acceso a contacto (venta telefónica o asesor) donde esa duda es más probable.' },
        C2: { p: '¿Cuál es mi nivel de calidad y precio?', r: 'Identificado el tipo, necesita ubicarse en el rango de precio y calidad que puede pagar. Por eso se muestran, para un mismo tamaño, las líneas con su firmeza y precio en paralelo. En la v1 esta decisión no siempre se resolvía en la Guía: la comparación seguía siendo manual.' },
        C3: { p: '¿Cuál de estos productos me sirve?', r: 'Acotado el rango, necesita comparar modelos concretos. El análisis v1 la señaló como la mayor brecha del recorrido: se resuelve saltando de ficha en ficha, sin apoyo de comparación. La cifra de 68,5 % de sesiones que lo hacían no se sostuvo; en GA4 (24 de noviembre de 2026) pasa de una ficha a otra el 10,2 % de las sesiones que ven alguna ficha (7,3 % en móvil, 19,0 % en escritorio). El "Comparar" de la tarjeta busca traer esa comparación a Modelos.' },
        C4: { p: '¿Qué variante o medida exacta compro?', r: 'Antes de comprar necesita fijar tamaño, firmeza y tipo. No ocurre en la Guía: se resuelve en la ficha, con el selector de medida. La Guía y Modelos dejan el tamaño preseleccionado como punto de partida.' }
    };
    // Referencias de mercado que cita el análisis v1 (no las volví a revisar). Son ejemplos y recomendaciones, no datos del sitio de Rosen.
    const REF = {
        saatva: ['Saatva', 'https://www.saatva.com/mattresses'], simba: ['Simba', 'https://simbasleep.com/collections/simba-hybrid-mattresses'], eve: ['Eve', 'https://www.evesleep.co.uk/collections/mattresses'],
        purple: ['Purple', 'https://purple.com/mattresses'], leesa: ['Leesa', 'https://www.leesa.com/collections/mattresses'], nolah: ['Nolah', 'https://www.nolahsleep.com/collections/nolah-mattresses'],
        apple: ['Apple', 'https://www.apple.com/cl/'],
        bTabs: ['Baymard: evitar pestañas horizontales', 'https://baymard.com/blog/avoid-horizontal-tabs'], bPuntos: ['Baymard: descripción en puntos clave', 'https://baymard.com/blog/structure-descriptions-by-highlights'],
        bFicha: ['Baymard: buenas prácticas de ficha 2026', 'https://baymard.com/blog/current-state-ecommerce-product-page-ux'], bComprar: ['Baymard: 35 buenas prácticas', 'https://baymard.com/blog/ecommerce-ux-best-practices'],
        bMedidas: ['Baymard: imagen con medidas', 'https://baymard.com/blog/dimensions-measurements-product-size-image'], bDevol: ['Baymard: devoluciones y despacho a la vista', 'https://baymard.com/blog/footer-needs-return-shipping-links'],
        nngFicha: ['NN/g: fichas de producto', 'https://www.nngroup.com/articles/ecommerce-product-pages/'],
        bSugerencias: ['Baymard: alternativas y complementos en la ficha', 'https://baymard.com/blog/product-page-suggestions'], bCarroSug: ['Baymard: sugerencias en el carro', 'https://baymard.com/research-articles/product-recommendations-cart'],
        nngSneaking: ['NN/g: no agregar sin permiso (sneaking)', 'https://www.nngroup.com/articles/sneaking/'],
        bFiltrosEsenciales: ['Baymard: 5 filtros esenciales (línea o sub-marca)', 'https://baymard.com/blog/5-essential-filters'], bSobrecat: ['Baymard: no sobre-categorizar el catálogo', 'https://baymard.com/blog/ecommerce-over-categorization'],
        nngAnclaje: ['NN/g: el principio de anclaje', 'https://www.nngroup.com/articles/anchoring-principle/'], nngTablas: ['NN/g: tablas comparativas', 'https://www.nngroup.com/articles/comparison-tables/'],
        bFiltros: ['Baymard: filtros para cada dato de la tarjeta', 'https://baymard.com/blog/have-filters-for-list-item-info'], bOrden: ['Baymard: 4 orden esenciales', 'https://baymard.com/research-articles/essential-sort-types'],
        bComparador: ['Baymard: comparadores fáciles de leer', 'https://baymard.com/blog/user-friendly-comparison-tools'],
        bEscala: ['Baymard: al menos una foto a escala', 'https://baymard.com/blog/in-scale-product-images'],
        bFichaT: ['Baymard: ficha técnica', 'https://baymard.com/blog/product-spec-sheet-ux-design'], bOpiniones: ['Baymard: resumen con reparto por estrellas', 'https://baymard.com/research-articles/user-ratings-distribution-summary'],
        bOrdenVal: ['Baymard: ordenar por promedio y cantidad de reseñas', 'https://baymard.com/blog/sort-by-customer-ratings'],
        bDespacho: ['Baymard: costo de despacho en la ficha', 'https://baymard.com/blog/show-shipping-costs-on-product-pages'], bFecha: ['Baymard: fecha de entrega, no plazo', 'https://baymard.com/blog/shipping-speed-vs-delivery-date'], koala: ['Koala', 'https://au.koala.com/collections/mattresses'], casper: ['Casper', 'https://casper.com/collections/mattresses'], nectar: ['Nectar', 'https://www.nectarsleep.com/']
    };
    const SIN_DATO = 'No hay una medición del sitio actual que respalde o descarte esto.';

    // Cada nota: id, sel (selectores en orden de preferencia; se usa el primero visible), tipo, titulo,
    // propone, datos, porque, limite (opcional), solidez, medir, fuente (opcional), pos ('izq' para la esquina izquierda)
    const NOTAS = {
        guia: [
            { id: 'G1', decision: 'D2', ejemplo: ['referencia-opciones.webp', 'Casper (casper.com)', 'Franja de iconos por tipo de colchón, con "Take the Quiz" y "Compare" al final.'], refs: { n: 'Ejemplo de carrusel de categorías a la entrada.', l: ['saatva', 'casper'] }, sel: ['#fTipos'], tipo: 'datos', titulo: '"¿Qué buscas?" es el primer paso',
              propone: 'El panel empieza preguntando qué tipo de producto se busca, con tarjetas a la vista en vez de una lista desplegable.',
              datos: 'En móvil, el elemento más clicado de la Guía actual es el carrusel de categorías: 13,49 % de los clics. Elegir el tipo es lo primero que hace la gente.',
              porque: 'Poner el tipo primero y a la vista repite lo que la gente ya hace en la Guía actual, sin esconderlo en un desplegable.',
              limite: 'El archivo de clics de Clarity podría no estar completo (los porcentajes de móvil suman 82,6 %). En escritorio el n.º 1 es el buscador (3,67 %).',
              solidez: 'Media',
              medir: 'Sin línea base. Hay que medir cuántas sesiones eligen un tipo en el panel.',
              fuente: 'Microsoft Clarity, clics de la Guía actual por dispositivo, ' + VENTANA + '.' },
            { id: 'G2', decision: 'D2', ejemplo: ['referencia-opciones.webp', 'Casper (casper.com)', 'Franja de iconos por tipo de colchón, con \'Take the Quiz\' y \'Compare\' al final.'], refs: { n: 'Ejemplo de acceso "Ver todo" a la categoría completa.', l: ['casper'] }, sel: ['#fTipos > :first-child'], tipo: 'datos', titulo: 'Abre en "Todos los tipos"',
              propone: 'La Guía abre sin un tipo elegido. Antes abría en "Colchones".',
              datos: 'En el carrusel de categorías de la Guía actual, camas suma 12.986 clics y colchones 11.107: un reparto de ≈54 % y 46 %.',
              porque: 'Ninguno de los dos domina. Abrir en uno solo dejaría fuera de entrada a casi la mitad de las personas; con "Todos los tipos" cada quien elige.',
              limite: 'Son clics, no personas: alguien puede hacer clic en las dos categorías.',
              solidez: 'Alta',
              medir: 'Qué tipo eligen primero quienes usan el panel.',
              fuente: 'GA4, clics del carrusel de categorías (exportados a BigQuery), ' + VENTANA + '.' },
            { id: 'G3', decision: 'D2', sel: ['.hyB-otros'], tipo: 'datos', titulo: 'Otros tipos de cama, a un clic',
              propone: 'Una fila con los siete tipos que el prototipo no filtra: camas con muebles, guarda objetos, nido y divanes, bases, camas eléctricas, sofás cama y camarotes. Cada uno lleva a su categoría en rosen.cl.',
              datos: 'De los 31.877 clics en el carrusel de categorías de la Guía actual, el 24 % va a esos siete tipos: camas con muebles 2.683, guarda objetos 1.815, nido y divanes 1.117, bases 1.044, eléctricas 467, sofás cama 439 y camarotes 219. En escritorio es el 31,5 %; en móvil, el 13,5 %.',
              porque: 'Uno de cada cuatro clics busca algo que la Guía propuesta no filtra. Sin esta fila, esas personas no tendrían salida desde el panel.',
              limite: 'Son clics, no personas.',
              solidez: 'Alta',
              medir: 'Clics en "Otros tipos de cama", contra el 24 % actual.',
              fuente: 'GA4, clics del carrusel de categorías (exportados a BigQuery), ' + VENTANA + '.' },
            { id: 'G4', decision: 'C4', sel: ['.hyB-campo:first-child'], tipo: 'datos', titulo: '2 Plazas por defecto',
              propone: 'El tamaño abre en 2 Plazas · 150 × 200 cm.',
              datos: '"Camas 2 Plazas" es el filtro más usado de la Guía actual: 1.558 clics (584 en móvil y 962 en escritorio). "Colchones 2 Plazas" le sigue con más de 1.200.',
              porque: 'Es el tamaño que más se busca. Abrir en él muestra resultados útiles desde el primer momento a la mayor cantidad de personas.',
              limite: 'Son clics en filtros, no compras por tamaño.',
              solidez: 'Alta',
              medir: 'Cuántas sesiones cambian el tamaño por defecto.',
              fuente: 'GA4, clics de la Guía (exportados a BigQuery), ' + VENTANA + '.' },
            { id: 'G5', decision: 'C2', sel: ['.hyB-campo:last-child'], tipo: 'parcial', titulo: 'Buscar con cuatro datos',
              propone: 'Arriba, cuatro datos que arman una frase: tipo, tamaño, firmeza y presupuesto. Los modelos se ajustan a medida que se eligen.',
              datos: 'En escritorio, el elemento más clicado de la Guía actual es el buscador del sitio: 3,67 % de los clics (581). La gente quiere buscar directamente.',
              porque: 'El panel ofrece una búsqueda guiada con los datos que definen la compra, en el lugar donde hoy está la intención de buscar.',
              limite: 'No sabemos qué se escribe en el buscador actual, así que no está probado que estos cuatro datos sean los que la gente busca. En móvil el n.º 1 es el carrusel de categorías, no el buscador.',
              solidez: 'Media',
              medir: 'Uso de cada campo del panel y paso a Modelos desde "Ver los modelos".',
              fuente: 'Microsoft Clarity, clics de la Guía actual por dispositivo, ' + VENTANA + '.' },
            { id: 'G6', decision: 'D3', ejemplo: ['referencia-recomendador.webp', 'Nectar (nectarsleep.com)', 'El cuestionario se abre en un panel lateral, sin salir de la página, y avisa que toma 2 minutos.'], refs: { n: 'Ejemplo de cuestionario que se abre en un panel, sin salir de la página.', l: ['nectar'] }, anota: 'El recomendador y el filtro por tamaño resuelven la misma necesidad, encontrar la cama o el colchón correcto, para dos perfiles distintos. El recomendador guía a quien no tiene claridad y entrega modelos como punto de partida. El tamaño y Modelos son para quien ya sabe qué busca: elige y ve de inmediato las opciones con firmeza y precio, sin ir ficha por ficha.', sel: ['#fAyuda'], tipo: 'sinrespaldo', titulo: '"Ayúdame a elegir"',
              propone: 'Un cuestionario de seis preguntas que recomienda tres modelos.',
              datos: 'El recomendador de la Guía actual lo usa el 2,5 % de las sesiones (1.539 de 62.121; 1.757 clics).',
              porque: 'Los datos no respaldan darle protagonismo: hoy lo usa muy poca gente. Queda como apoyo secundario, junto a "Ver los modelos", por decisión de diseño.',
              limite: 'No se puede medir cuántas personas lo ven: el sitio no registra cuándo se muestra.',
              solidez: 'Alta (uso)',
              medir: 'Sesiones que abren el cuestionario y cuántas lo terminan, contra el 2,5 % actual.',
              fuente: 'GA4, ' + VENTANA + '.' },
            { id: 'G7', decision: 'D4', anota: 'Decisión de diseño: mantener las ayudas pese a los pocos clics de la venta telefónica, porque responde a otro momento, el de quien ni el recomendador ni la comparación por tamaño le resolvieron la duda y necesita hablar con alguien. Se conservan la guía de compra y la venta telefónica, y se suma "Compara nuestros modelos" como tercera ayuda.', sel: ['#ayudaT'], tipo: 'parcial', pos: 'texto', titulo: 'Guía de compra antes que venta telefónica',
              propone: 'Tres ayudas en este orden: guía de compra, comparar modelos y venta telefónica.',
              datos: 'En la Guía actual, la guía de compra recibe 1.150 clics y la venta telefónica, 58.',
              porque: 'La guía de compra se usa unas 20 veces más que la venta telefónica; por eso va primero.',
              limite: 'El dato ordena esas dos. El lugar de "Compara nuestros modelos" y el orden exacto son decisión de diseño.',
              solidez: 'Alta',
              medir: 'Clics en cada ayuda.',
              fuente: 'GA4, clics de la Guía (exportados a BigQuery), ' + VENTANA + '.' },
            { id: 'G8', decision: 'D1', sel: ['.v-nav'], tipo: 'datos', titulo: 'Navegación "Guía | Modelos"',
              propone: 'Dos pestañas fijas, Guía y Modelos, en las tres páginas. Las dos llevan la búsqueda actual.',
              datos: 'Como mínimo, el 5,6 % de las sesiones de la Guía pasa a Líneas (6,8 % en móvil y 4,3 % en escritorio). Como página de entrada, la Guía convierte más que Líneas: entre 1,6 % y 2,1 %, contra entre 0,07 % y 0,94 %.',
              porque: 'La Guía es la mejor puerta de entrada, pero hoy pocas personas pasan de ella a ver los modelos. Un acceso visible y permanente a Modelos hace explícito ese paso.',
              limite: 'GA4 agrupa parte de las direcciones de origen en "(other)", así que el 5,6 % es un mínimo. Que el paso sea bajo por falta de un enlace visible es una lectura, no un dato.',
              solidez: 'Media (paso a Líneas) · Alta (la Guía convierte más)',
              medir: 'Paso de la Guía a Modelos, contra al menos el 5,6 % de las sesiones.',
              fuente: 'GA4, ' + VENTANA + '.' },
            { id: 'G9', sel: ['#hyT'], tipo: 'datos', pos: 'texto', titulo: 'Escritorio y móvil pesan distinto',
              propone: 'Las dos versiones se diseñan con el mismo cuidado: el móvil por alcance y el escritorio por compra.',
              datos: 'Visitan la Guía 27.105 usuarios en móvil y 26.068 en escritorio. De ellos compra el 3,1 % en móvil y el 9,5 % en escritorio. En todo el sitio, 10.759 compradores usan móvil y 11.341 escritorio.',
              porque: 'El tráfico se reparte casi en partes iguales, pero en escritorio se compra tres veces más. Ninguna de las dos versiones puede ser secundaria.',
              limite: 'GA4 asigna el dispositivo por usuario y no sigue a quien empieza en el móvil y termina en el computador: muestra dónde ocurre la compra, no dónde se decide. El dataset no documenta cómo se definió el embudo.',
              solidez: 'Media',
              medir: 'Compra de quienes visitan la Guía: 3,1 % en móvil y 9,5 % en escritorio.',
              fuente: 'GA4 (exportado a BigQuery), ' + VENTANA + '.' },
            { id: 'G10', sel: ['.v-migas'], tipo: 'parcial', pos: 'arriba', decision: 'D1', titulo: 'Cómo se llega a la Guía y qué se mantiene',
              propone: 'La Guía conserva lo que más se toca hoy (elegir el tipo de producto) en el primer lugar de la página, y reparte la ayuda según el momento de duda: guía de compra, comparación por tamaño y, al final, la venta telefónica.',
              datos: 'Acceso, del análisis v1 y sin ratificar: el menú "Camas y Colchones" sería el 4.º elemento más clicado del home (1.622 clics) y el home, la página que más tráfico aporta a la Guía (9.238 clics). Lo verificado en GA4: el recomendador suma 1.757 clics (1.076 en móvil, 660 en escritorio y 21 en tablet) y lo usa el 2,5 % de las sesiones; la guía de compra recibe 1.150 clics y la venta telefónica 58; "Camas 2 Plazas" es el filtro más usado, con 1.558.',
              porque: 'Quien llega por el menú trae la promesa "Camas y Colchones": la Guía le responde de inmediato con el tipo de producto a la vista. Lo que sirve a quien ya sabe qué busca va primero y la ayuda humana queda al final, donde esa duda es más probable.',
              limite: 'El dataset de GA4 no tiene clics del home, así que las cifras de acceso (1.622 y 9.238) no se pudieron ratificar y no deben citarse como medidas. El orden de las secciones es decisión de diseño.',
              solidez: 'Baja (acceso, sin ratificar) · Alta (clics de recomendador, ayudas y filtro)',
              medir: 'Sesiones que entran a la Guía desde el menú y desde la portada. Para eso hace falta incorporar los clics del home al dataset.',
              fuente: 'Análisis v1 (acceso, no ratificado) y GA4 (exportado a BigQuery), 24 de noviembre de 2026.' },
            { id: 'G11', decision: 'D4', sel: ['#servDespacho h3'], tipo: 'parcial', pos: 'texto', titulo: 'Despacho y devoluciones en la Guía',
              propone: 'Entre los servicios del final, "Despacho a domicilio" (desde $29.990, fecha a elegir al comprar, armado incluido en las camas) y "Cambios y devoluciones" (30 días corridos). Reemplazan un segundo acceso a tiendas y el "Servicio de armado" suelto. La vista rápida de la vista previa muestra lo mismo bajo sus botones.',
              datos: 'Montos y condiciones publicados en rosen.cl el 30 de noviembre de 2026: en la Región Metropolitana, despacho de colchones, box spring y muebles desde $29.990 todo el día (9 a 20 h) y $39.990 en los tramos mañana, tarde o noche; la fecha se elige al comprar; armado incluido en los productos que lo necesitan. Cambios y devoluciones: 30 días corridos desde la entrega, sin uso y con embalaje original.',
              porque: 'La Guía es la puerta de entrada: responder ahí cuánto cuesta el despacho y cómo se devuelve quita dos dudas antes de que la persona elija un modelo.',
              limite: 'No hay datos de comportamiento del sitio sobre esto: la razón es investigación externa. Los servicios están al final de la página, donde llega menos gente; la vista rápida lo acerca. Es un "desde" de la Región Metropolitana.',
              refs: { n: 'Baymard: el 64 % busca el costo de despacho antes de comprar y el 43 % de los sitios no lo muestra en la ficha; el 60 % busca la política de devolución. En muebles, la logística de entrega y devolución da confianza para comprar.', l: ['bDespacho', 'bDevol'] },
              solidez: 'Media (montos publicados, con contradicciones entre páginas)',
              medir: 'Clics en "Despacho a domicilio" y "Cambios y devoluciones" de los servicios y en "Ver condiciones" de la vista rápida.',
              fuente: 'rosen.cl: preguntas frecuentes y cambios y devoluciones (leídos el 30 de noviembre de 2026).' },
            { id: 'G12', decision: 'D3', ejemplo: ['referencia-menu.webp', 'Saatva (saatva.com)', 'En el menú de colchones, "Take our mattress quiz" y "Compare our mattresses" aparecen junto a "Shop all mattresses".'],
              refs: { n: 'La mayoría de los sitios de referencia usa accesos directos al comparador o al recomendador en el menú. Baymard recomienda repetir el contenido de recomendadores en la navegación principal, y no solo en la portada (el ejemplo que cita es Apple).', l: ['saatva', 'simba', 'eve', 'purple', 'leesa', 'nolah', 'apple'] },
              sel: ['.v-top-img'], pos: 'menu', tipo: 'sindato', titulo: 'Menú desplegable con recomendador y comparador',
              propone: 'Al pasar el cursor por "Camas y Colchones", un desplegable ofrece el recomendador, el comparador y accesos por tipo y tamaño. Hoy el menú ya despliega accesos por tipo (camas, colchones, bases) y por tamaño, y un enlace "Te ayudamos a elegir" que lleva a la Guía; no tiene recomendador ni comparador propios.',
              datos: SIN_DATO,
              porque: 'No hay una medición del menú actual: el dataset de GA4 no tiene los clics del home. La razón viene de investigación externa: la mayoría de los sitios de referencia pone accesos directos al comparador o al recomendador en el menú, y Baymard recomienda repetir el contenido de los recomendadores en la navegación principal, no solo en la portada.',
              limite: 'Son prácticas de otros sitios, no un dato de Rosen. Que quien entra por el menú prefiera el recomendador o el comparador antes que ir al listado no está medido.',
              solidez: '—',
              medir: 'Clics en "Recomendador" y "Comparador" desde el menú, y sesiones que llegan a la Guía desde el menú.' }
        ],
        lineas: [
            { id: 'M1', sel: ['#hyRes'], tipo: 'datos', pos: 'texto', titulo: 'Modelos también es página de entrada',
              propone: 'Modelos funciona sola: sin datos en la dirección abre en 2 Plazas, con todos los tipos, precio por modelo, filtros y orden.',
              datos: '937 sesiones entran al sitio por Líneas, sin pasar por la Guía (≈16 % de sus sesiones). Del total de sesiones de Líneas, ≈36 % viene de canales pagados, 35 % de búsqueda orgánica y 16 % es directo. La campaña de marca aporta 851 sesiones (≈15 %).',
              porque: 'Una parte relevante llega por anuncios o desde Google sin haber visto la Guía. Tiene que poder empezar aquí.',
              limite: 'Las sesiones de GA4 son aproximadas: la suma de filas y el total difieren 1–2 %.',
              solidez: 'Alta',
              medir: 'Sesiones que entran por Modelos y cuántas llegan a una ficha.',
              fuente: 'GA4 y BigQuery, ' + VENTANA + '.' },
            { id: 'M2', decision: 'C2', ejemplo: ['referencia-medidas.webp', 'Koala (au.koala.com)', 'Tamaños como opciones arriba, y tarjetas con el precio y la valoración de cada modelo.'], sel: ['#rail', '#abrirRail'], tipo: 'parcial', titulo: 'Precio por modelo, filtros y orden',
              refs: { n: 'Baymard: cada dato que muestra la tarjeta debería poder filtrarse (el 38 % de los sitios no lo cumple) y la valoración es uno de los 5 filtros esenciales. Los 4 orden esenciales son precio, valoración, más vendidos y más nuevos.', l: ['bFiltros', 'bOrden', 'koala'] },
              propone: 'Cada tarjeta muestra el precio del modelo en el tamaño elegido. Hay filtros de tamaño, firmeza, adaptación, presupuesto, línea y valoración (4 o 4,5 o más), y orden por valoración, precio, descuento o nombre. Sobre los resultados, el costo de despacho y el plazo de cambios y devoluciones.',
              datos: 'La página de Líneas actual no muestra el precio de cada modelo.',
              porque: 'Sin precio no se puede comparar ni filtrar por presupuesto, que es uno de los cuatro datos de la búsqueda.',
              limite: 'Es una observación del sitio, no una medición de GA4, BigQuery ni Clarity. Faltan los orden "más vendidos" y "más nuevos" que recomienda Baymard: el prototipo no tiene ventas ni fechas de lanzamiento por modelo (y no se consultan ventas por privacidad), así que no se inventan. No hay filtro "con descuento" porque 243 de los 248 productos lo tienen. Las valoraciones son reales (Verificado, feb a sep 2026, agregadas por modelo); "Más valorados" pondera el promedio con la cantidad de reseñas, y los modelos sin reseñas dicen "Sin opiniones aún".',
              solidez: '—',
              medir: 'Uso de cada filtro y orden, y paso de Modelos a una ficha.' },
            { id: 'M3', decision: 'C3', anota: 'Jerarquía de la tarjeta, según el análisis v1: la línea va como título porque es lo que realmente diferencia las opciones; el tipo y las dimensiones pasan a texto secundario porque solo confirman lo ya elegido; la firmeza responde a la comodidad, el precio al presupuesto y el botón cierra la acción. La valoración es el indicador de confianza: una recomendación cercana de quienes ya compraron. La tarjeta actual adapta este criterio.', refs: { n: 'Ejemplo de jerarquía de la tarjeta de producto.', l: ['nectar'] }, sel: ['.ux-card'], tipo: 'datos', pos: 'izq', titulo: 'Tarjetas pensadas para móvil',
              propone: 'En móvil, "Vista rápida" y "Comparar" van bajo el precio y la foto se ve entera.',
              datos: 'El 70,7 % de los usuarios que visitan Líneas usa móvil, y el 82,9 % de los que entran por ella.',
              porque: 'La mayoría ve esta página en un teléfono. Antes los controles tapaban ≈40 % de la foto en tarjetas de 163 px de ancho.',
              limite: 'No hay dato que mida cuánto afectaba la foto tapada. El respaldo es el peso del móvil.',
              solidez: 'Alta',
              medir: 'Paso de Modelos a una ficha en móvil.',
              fuente: 'GA4, ' + VENTANA + '.' },
            { id: 'M4', decision: 'C3', refs: { n: 'Ejemplo de comparación desde la tarjeta de producto.', l: ['nectar'] }, sel: ['.ux-card .hy-acc-comp', '.ux-card .hy-comp', '.ux-card .ux-comparar'], tipo: 'datos', pos: 'texto', titulo: 'Comparar sin saltar entre fichas',
              refs: { n: 'Baymard: los comparadores fallan cuando obligan a leer todo; recomienda quitar lo que es igual, agrupar los atributos y dejar fijos los nombres de columnas y filas.', l: ['bComparador'] },
              propone: 'Marcar modelos y verlos lado a lado en una tabla agrupada en precio, sensación y producto. Lo que es igual en todos se resume en una línea arriba, y los nombres de los modelos y de las filas quedan fijos al desplazarse. Se marcan el más económico y el mejor valorado.',
              datos: 'De las sesiones que ven alguna ficha, el 19,0 % en escritorio pasa de una ficha a otra, contra el 7,3 % en móvil. Entre quienes vieron la Guía: 33,9 % y 19,6 %.',
              porque: 'Hoy se compara saltando entre fichas, sobre todo en escritorio. El comparador lo permite sin ir y volver.',
              limite: 'Incluye recargas de la misma ficha, y GA4 agrupa parte de las direcciones de origen, así que puede quedarse algo corto. El dato de quienes vieron la Guía es una estimación con una muestra del 14 %.',
              solidez: 'Media',
              medir: 'Uso del comparador, y sesiones que pasan de una ficha a otra: 10,2 % (7,3 % móvil, 19,0 % escritorio).',
              fuente: 'GA4, ' + VENTANA + '.' },
            { id: 'M5', sel: ['.v-nav a[data-guia]', '.v-nav'], tipo: 'datos', pos: 'arriba', titulo: 'Volver a la Guía con lo elegido',
              propone: 'El enlace "Guía" vuelve a la Guía con el tipo, el tamaño, la firmeza y el presupuesto elegidos.',
              datos: 'El 25,7 % de los usuarios que ven Líneas ve la Guía en la misma visita (22,9 % en móvil y 32,2 % en escritorio). Solo 102 sesiones lo hacen con un enlace desde Líneas.',
              porque: 'Mucha gente vuelve, pero hoy lo hace por otras páginas o con el botón atrás. Un enlace directo que conserva la búsqueda evita empezar de nuevo.',
              limite: 'Los embudos de GA4 cuentan usuarios, no sesiones, y este usó una muestra del 14 % de los datos. No se puede distinguir el botón atrás de otras rutas.',
              solidez: 'Media',
              medir: 'Vuelta de Modelos a la Guía en la misma visita, contra el 25,7 %.',
              fuente: 'GA4, embudo por usuario, ' + VENTANA + '.' },
            { id: 'M6', decision: 'C4', sel: ['#confianza'], tipo: 'parcial', titulo: 'Despacho y devoluciones sobre los resultados',
              propone: 'Sobre la grilla de modelos, dos líneas: el costo de despacho desde el que se parte y el plazo de cambios y devoluciones, con enlace a las condiciones. Las mismas dos líneas van en la vista rápida.',
              datos: 'Montos y condiciones publicados en rosen.cl el 30 de noviembre de 2026: en la Región Metropolitana, despacho de colchones, box spring y muebles desde $29.990 todo el día (9 a 20 h) y $39.990 en los tramos mañana, tarde o noche; la fecha se elige al comprar; armado incluido en los productos que lo necesitan. Cambios y devoluciones: 30 días corridos desde la entrega, sin uso y con embalaje original.',
              porque: 'Quien compara modelos ya está pensando en el total y en si podrá devolverlo. Saberlo desde la lista evita que esa duda aparezca recién en el carro.',
              limite: 'No hay datos de comportamiento del sitio sobre esto: la razón es investigación externa. Es un "desde" de la Región Metropolitana; el costo exacto depende de la comuna, y las páginas de rosen.cl se contradicen en algunos puntos de cobertura.',
              refs: { n: 'Baymard: el 64 % busca el costo de despacho antes de comprar y el 43 % de los sitios no lo muestra en la ficha; el 60 % busca la política de devolución. En muebles, la logística de entrega y devolución da confianza para comprar.', l: ['bDespacho', 'bDevol'] },
              solidez: 'Media (montos publicados, con contradicciones entre páginas)',
              medir: 'Clics en "Ver condiciones" y abandono del carro en el paso de despacho, antes y después.',
              fuente: 'rosen.cl: preguntas frecuentes y cambios y devoluciones (leídos el 30 de noviembre de 2026).' },
            { id: 'M7', decision: 'C2', sel: ['.hy-linea-g h2', '.hy-linea-g'], tipo: 'parcial', pos: 'texto', titulo: 'Modelos agrupados por línea, con su precio desde',
              propone: 'El orden por defecto de Modelos es "Por línea": un encabezado por línea, de la más económica a la más alta, con cuántos modelos tiene, su precio desde y en qué se diferencia. Si viene un presupuesto desde la Guía, primero aparece la línea más cercana a ese tope, marcada como "La más cercana a tu presupuesto", y después las demás por cercanía. Al ordenar por precio, valoración, descuento o nombre, los grupos desaparecen. La línea sigue también como filtro.',
              datos: 'En el catálogo del prototipo, los colchones 2 Plazas van de $129.990 a $169.990 en Esencial (5 modelos), de $219.990 a $549.990 en Premium (14), de $649.990 a $1.299.990 en Advantage (7) y de $1.249.990 a $1.999.990 en Excelsior (3). La página de Líneas actual no muestra el precio de cada modelo.',
              porque: 'Las líneas son la escala de precio y de calidad de Rosen: de la línea más económica a la más alta el precio se multiplica por 15. Si la línea queda solo como filtro, para quien piensa que "son solo colchones" lo único visible es el precio. Agruparla dentro de un solo listado la mantiene a la vista sin volver a separar el catálogo: Baymard recomienda el filtro por línea o sub-marca y advierte que separar categorías por marca impide comparar productos parecidos. NN/g muestra que el precio de referencia ancla la percepción de valor: el "desde" de la línea siguiente cumple ese papel.',
              limite: 'Los precios son del catálogo del prototipo; en octubre, 51 de 153 diferían de rosen.cl. Premium es amplia (su modelo más caro cuesta 2,5 veces el más barato) y Advantage y Excelsior se cruzan en el tramo más alto. Las diferencias entre líneas se resumen de los textos de cada línea, que son de marketing y no atributos comparables, como pide NN/g para que se entienda la diferencia de precio entre niveles. No sabemos cómo se reparten hoy las ventas por línea.',
              refs: { n: 'Baymard: cuando una marca tiene líneas fuertes, conviene un filtro por línea (como "Jordan" dentro de Nike); separar el catálogo en categorías por marca o línea dificulta comparar productos con los mismos atributos, lo que respalda un solo listado. NN/g: las tablas comparativas fijas sirven para menos de 5 opciones, como niveles o planes, y para que la diferencia de precio se entienda los atributos deben ser comparables entre niveles; además, el precio de referencia ancla la percepción de valor.', l: ['bFiltrosEsenciales', 'bSobrecat', 'nngTablas', 'nngAnclaje'] },
              solidez: 'Media (rangos del catálogo del prototipo)',
              medir: 'Reparto de ventas por línea (cifra agregada de comercial) y precio promedio del colchón vendido, antes y después; uso del orden "Por línea" frente a los otros.',
              fuente: 'Catálogo del prototipo (precios de rosen.cl rastreados el 16 de octubre de 2026); textos de cada línea en rosen.cl; Baymard Institute y NN/g (artículos enlazados).' }
        ],
        pdp: [
            { id: 'F1', decision: 'C4', sel: ['#medidas'], tipo: 'datos', titulo: 'Primero la medida',
              propone: 'Justo después del precio van las medidas: tamaño, largo 190/200 cm y base, dentro de la misma ficha.',
              datos: 'En camas y colchones, el 74 % de los saltos de una ficha a otra es el mismo modelo en otra medida, incluido el largo 190 ↔ 200 cm. En la cama Autonomy Sky, 158 visitas llegan desde la versión King y 114 desde la de 1,5 plazas.',
              porque: 'Cuando la gente salta entre fichas, sobre todo busca otra medida del mismo modelo. Cambiarla dentro de la ficha ahorra ese salto.',
              limite: 'Solo el 10,2 % de las sesiones que ven una ficha pasa a otra (7,3 % en móvil, 19,0 % en escritorio): el problema es real, pero de una minoría. El 74 % sale de comparar direcciones de página.',
              solidez: 'Alta (reparto) · Media (magnitud)',
              medir: 'Sesiones con ficha que pasan a otra ficha, contra el 10,2 %. Hay que registrar los cambios de medida dentro de la ficha.',
              fuente: 'GA4, 111.402 vistas que siguen a una ficha de camas y colchones (el 79 % va a otra ficha), ' + VENTANA + '.' },
            { id: 'F2', decision: 'C4', sel: ['.hy-otros-tipos', '#fbComp'], tipo: 'datos', titulo: 'El tipo, como opción secundaria',
              propone: 'Los otros tipos del mismo modelo (colchón, cama europea, box spring) aparecen como enlace al final de la selección, no como primer paso.',
              datos: 'Solo ≈1 % de los saltos entre fichas de camas y colchones es el mismo modelo en otro tipo.',
              porque: 'Casi nadie cambia de tipo saltando entre fichas. Ponerlo primero ocuparía el lugar de lo que sí se hace: cambiar de medida.',
              limite: 'Si la gente compara tipos de otra forma (por ejemplo, desde la Guía), este dato no lo ve. Las diferencias de nombre entre direcciones pueden dejar saltos sin contar.',
              solidez: 'Alta (reparto)',
              medir: 'Clics en "También disponible como".',
              fuente: 'GA4, ' + VENTANA + '.' },
            { id: 'F3', decision: 'C4', sel: ['#comprar', '.ux-compra'], tipo: 'datos', titulo: 'Zona de compra con la medida, y barra fija de apoyo',
              refs: { n: 'Baymard recomienda que precio, disponibilidad y botón principal estén juntos y sin competencia, con un botón de estilo único; si el botón es fijo, con aire alrededor y no a todo el ancho. Recomienda además que la política de devolución esté en la ficha: el 60 % la busca ahí.', l: ['bComprar', 'bFicha', 'bDevol'] },
              propone: 'Después de elegir medida y base, una zona de compra en la página con la selección, el total, la cantidad, el botón, las opciones de entrega y una línea de cambios y devoluciones. La barra fija de abajo, que también muestra la medida, aparece solo cuando esa zona no está a la vista.',
              datos: 'Cerca del 72 % de las grabaciones de ficha son en móvil: 72,9 % en Autonomy Sky (1.131 de 1.551) y 71,7 % en otra ficha (264 de 368).',
              porque: 'La mayoría ve la ficha en un teléfono. El botón queda junto a lo que se acaba de elegir y la barra fija lo mantiene a mano al bajar, sin mostrar dos botones a la vez. Ver la medida en ambos evita agregar al carro una medida que no era.',
              limite: 'Es una muestra de grabaciones de Clarity; GA4 no trae el dispositivo por ficha.',
              solidez: 'Media',
              medir: 'Agregados al carro desde la zona de compra y desde la barra, por dispositivo.',
              fuente: 'Microsoft Clarity, grabaciones, ' + VENTANA + '.' },
            { id: 'F4', sel: ['.v-migas a'], tipo: 'datos', pos: 'arriba', titulo: 'Volver a la Guía desde la ficha',
              propone: 'La miga "Camas y Colchones" y la pestaña "Guía" vuelven a la Guía con el tamaño y el tipo de esta ficha.',
              datos: 'Al menos 5.648 vistas de la Guía vienen de al menos 1.382 fichas distintas.',
              porque: 'Desde muchas fichas la gente vuelve a la Guía. El enlace lleva la búsqueda para no empezar de nuevo.',
              limite: 'GA4 agrupó parte de las direcciones de origen, así que son mínimos.',
              solidez: 'Media',
              medir: 'Vistas de la Guía con una ficha como página anterior.',
              fuente: 'GA4, ' + VENTANA + '.' },
            { id: 'F5', sel: ['.ux-gal'], tipo: 'contra', titulo: 'Fotos y video sin sumar peso',
              propone: 'Galería con más fotos y un video del producto.',
              datos: 'La ficha actual ya es la página más lenta del recorrido: entre 14,0 y 16,4 s de carga, 7,7–8,7 MB y 550–567 solicitudes (Autonomy Sky).',
              porque: 'Va contra el dato: agrega contenido a la página más pesada. Para no empeorarla, el prototipo carga ≈250 KB y 18 solicitudes al inicio, difiere 14 de sus 16 imágenes y carga el video solo al hacer clic.',
              limite: 'Son 1 o 2 mediciones por página y dispositivo. El peso del prototipo no se puede comparar con el del sitio, que incluye la plataforma y scripts de terceros.',
              solidez: 'Baja',
              medir: 'Peso y tiempo de carga de la ficha integrada en el sitio, con la misma herramienta y dispositivo, contra 7,7–8,7 MB.',
              fuente: 'GTmetrix, mediciones del 18 de junio al 12 de julio de 2026.' },
            { id: 'F6', sel: ['[aria-label="Alternativas (desliza para ver más)"]'], tipo: 'contra', titulo: 'Alternativas al final',
              propone: 'Un solo carrusel de modelos alternativos al final de la ficha, con la diferencia de precio y de firmeza de cada uno. El "Si te gustó el producto, estos te encantarán" de la ficha original no se trae.',
              datos: 'En las fichas de Autonomy Sky, Bock y Pratta, "Si te gustó" recibe 20 de 22.975 clics y toques (0,1 %); está al 77–81 % de la página, adonde llega ≈1 de cada 10 visitas en móvil. En GA4, los módulos de recomendación ("Complementa con", "Si te gustó" y similares) no tienen ni un evento: no se miden.',
              porque: 'Va contra el dato: los carruseles al final de la ficha casi no se usan. Se deja uno solo, que compara precio y firmeza en vez de solo mostrar productos, para medirlo; si no se usa, se quita.',
              limite: 'Son camas europeas. Que casi no se use puede deberse a lo que muestra o a dónde está: con estos datos no se distingue.',
              solidez: 'Alta (poco uso del carrusel actual)',
              medir: 'Clics en las alternativas, contra el 0,1 % actual.',
              fuente: 'Microsoft Clarity, clics por elemento y profundidad de scroll, ' + VENTANA + '; GA4 (exportado a BigQuery), ' + VENTANA + '.' },
            { id: 'F7', decision: 'C3', sel: ['#puntos', '#descripcion'], tipo: 'sindato', titulo: 'Puntos clave arriba y secciones abiertas, sin pestañas',
              propone: 'Junto al título y el precio, los puntos clave: línea, alto, tecnología, firmeza y adaptación (reemplazan "Resumen" y "Firmeza", que repetían datos y quedaban bajo las medidas). Más abajo, Descripción, Ficha técnica y Preguntas van como secciones abiertas con el índice fijo (Opiniones, a todo el ancho más abajo), en vez de seis pestañas; materiales, cuidados y devoluciones quedan en plegables.',
              datos: SIN_DATO,
              porque: 'No hay datos del sitio sobre este orden. La razón viene de investigación externa: Baymard encontró que las pestañas horizontales son el peor de los cuatro diseños de ficha que evaluó (la gente no las ve y desaparecen al bajar; en Crutchfield, el 21 % no encontró lo que buscaba dentro de ellas) y que organizar la descripción en 2 a 6 puntos clave aumenta el interés.',
              limite: 'Son estudios de Baymard en otros sitios, no de Rosen. La página queda más larga; el índice fijo y los plegables compensan.',
              refs: { n: 'Investigación de usabilidad de Baymard y Nielsen Norman Group.', l: ['bTabs', 'bPuntos', 'nngFicha'] },
              solidez: '—',
              medir: 'Clics en el índice, alcance de cada sección (Clarity) y apertura de los plegables, contra el uso actual de las pestañas.' },
            { id: 'F8', sel: ['#mini'], tipo: 'parcial', titulo: 'Miniaturas al costado; medidas y video primero',
              refs: { n: 'Baymard: el 42 % intenta juzgar el tamaño por las fotos; recomienda al menos una foto a escala (con personas u objetos de tamaño conocido) y rotular las imágenes que lo necesitan.', l: ['bEscala'] },
              propone: 'En escritorio, las miniaturas van en una columna a la izquierda, como en rosen.cl; en móvil se desliza la foto. Si el modelo tiene una foto en un dormitorio (a escala, con veladores y lámparas), va segunda y rotulada "En un dormitorio". En New style 6, la foto de ambiente, la imagen con medidas y el video van bajo la galería.',
              datos: 'En las fichas de Autonomy Sky, Bock y Pratta, la galería se lleva el 12,8 % de los clics y toques (2.940 de 22.975) y está en el primer pantallazo: la ve casi todo el que entra.',
              porque: 'Es de lo más usado de la ficha. La columna lateral es la que ya conoce quien compra en rosen.cl y deja la foto más grande; medidas y video quedan a la vista en vez de al final.',
              limite: 'No está medido que la columna lateral funcione mejor que una fila abajo: es por coherencia con el sitio. Del video no hay dato, porque Clarity no registra los clics dentro de él. Tienen foto en un dormitorio 67 de los 248 productos (16 de 106 colchones, 34 de 93 camas europeas, 17 de 49 box spring): las fotos de rosen.cl clasificadas a mano más las rotuladas como ambientadas en el sitio (descargadas el 1 de diciembre de 2026). Falta en la mayoría, sobre todo en colchones; esa foto la tendría que producir Rosen.',
              solidez: 'Media (uso de la galería) · Sin dato (orden y formato)',
              medir: 'Clics en cada miniatura, en particular en "Medidas" y "Video", y reproducciones del video.',
              fuente: 'Microsoft Clarity, clics por elemento, ' + VENTANA + '.' },
            { id: 'F9', sel: ['.hy-capas-sub'], tipo: 'datos', pos: 'texto', titulo: 'La innovación del descanso, a la vista',
              propone: 'La innovación del descanso como sección propia, fuera de la columna de información y sobre las alternativas, igual que en la ficha v1: la imagen de las capas del colchón y el texto de la capa de resortes. Antes estaba en la pestaña "Por dentro".',
              datos: 'En las fichas de Autonomy Sky, Bock y Pratta, este paso a paso se lleva el 13,2 % de los clics y toques (3.026 de 22.975). Solo elegir la medida tiene más (23,9 %); la galería tiene casi lo mismo (12,8 %). En móvil está al 15 % de la página y lo alcanza ≈44 % de las visitas.',
              porque: 'Es el contenido de la ficha que más se usa. Dentro de una pestaña quedaba fuera de la vista de quien lo busca.',
              limite: 'Son interacciones, no personas: recorrer los pasos suma varios clics por visita. Son camas europeas; no hay datos de Clarity de New style 6. En el prototipo solo New style 6 tiene sus capas; en rosen.cl cada modelo tiene las suyas.',
              solidez: 'Alta (uso) · Media (alcance)',
              medir: 'Visitas que tocan al menos un paso y cuántos pasos recorren.',
              fuente: 'Microsoft Clarity, clics por elemento y profundidad de scroll, ' + VENTANA + '. Posición medida en la ficha de Pratta el 30 de noviembre de 2026.' },
            { id: 'F10', decision: 'C4', sel: ['#fichaT', '#verMedidas'], tipo: 'datos', pos: 'arriba', titulo: 'Ficha técnica y "Ver medidas"',
              refs: { n: 'Baymard: medidas escritas (49 %) e imagen con medidas (42 %) son lo que más se usa en muebles para saber si algo cabe; la imagen debe ir junto a las medidas escritas. La ficha técnica debe ser una tabla de una columna, agrupada, con unidades, y con nombres iguales entre productos del mismo tipo: el 30 % de los sitios es inconsistente.', l: ['bMedidas', 'bFichaT'] },
              propone: 'Una sección "Ficha técnica" abierta, en tabla de una columna agrupada en medidas, producto y sensación, con los mismos nombres, unidades y orden en todos los modelos del mismo tipo (lo que falta dice "Sin dato" en vez de esconderse), y la imagen con medidas al lado. Se usa la imagen con medidas de rosen.cl (descargadas el 1 de diciembre de 2026 y revisadas una a una: solo se muestran si su dibujo coincide con el tipo y el tamaño del producto; 43 de 106 colchones, 19 de 93 camas europeas, ninguna de 49 box spring); donde rosen.cl no la tiene, se dibuja un esquema visto desde arriba con el ancho y el largo de lo elegido. "Ver medidas", junto al título de la selección, lleva a esa imagen.',
              datos: 'En las mismas fichas, la pestaña "Ficha técnica" (características y dimensiones) se lleva el 9,0 % de los clics y toques (2.072 de 22.975). Además, el 74 % de los saltos entre fichas son para ver otra medida del mismo modelo.',
              porque: 'Las medidas son de lo que más se busca en la ficha, y la v2 no mostraba las alturas.',
              limite: 'En el prototipo, las alturas solo están para New style 6 (leídas en sus imágenes con medidas); en el sitio vienen de la ficha técnica de cada producto. El esquema no muestra el alto porque no está en los datos: la imagen con medidas real de cada producto sería mejor.',
              solidez: 'Alta (uso)',
              medir: 'Alcance de la sección y clics en "Ver medidas".',
              fuente: 'Microsoft Clarity, clics por elemento, ' + VENTANA + '; GA4 (saltos entre fichas), ' + VENTANA + '.' },
            { id: 'F11', sel: ['#verOpiniones'], tipo: 'parcial', pos: 'texto', titulo: 'Opiniones a un clic de las estrellas',
              propone: 'Las estrellas del encabezado llevan a la sección "Opiniones", con el resumen y los comentarios verificados.',
              datos: 'En el sitio, las opiniones están al 64 % de la página y las alcanza 1 de cada 8 visitas en móvil (11–14 %). Reciben el 2,0 % de los clics y toques (467 de 22.975), y las estrellas junto al título también reciben clics.',
              porque: 'Quien quiere leer opiniones las busca desde las estrellas: así no tiene que bajar dos tercios de la página.',
              limite: 'La ficha original del prototipo traía comentarios de otro producto (un sofá cama) y cifras inventadas: aquí no se muestran. Las estrellas son las reales de Verificado (feb a sep 2026), por modelo y no por tamaño.',
              solidez: 'Media',
              medir: 'Clics en las estrellas y alcance de la sección de opiniones.',
              fuente: 'Microsoft Clarity, clics por elemento y profundidad de scroll, ' + VENTANA + '.' },
            { id: 'F12', decision: 'C4', sel: ['.hy-ent', '.hy-devol'], tipo: 'parcial', titulo: 'Costo de despacho y devoluciones junto al botón',
              propone: 'En la zona de compra: el costo de despacho ("desde $29.990"), cómo se elige la fecha, por qué la entrega express no aplica, un detalle de horarios y costos, y dos líneas con las condiciones de cambio y la garantía. La política completa queda en un plegable más abajo y en rosen.cl.',
              datos: 'Los montos y condiciones son los publicados en rosen.cl el 30 de noviembre de 2026: en la Región Metropolitana, despacho de colchones, box spring y muebles desde $29.990 todo el día (9 a 20 h) y $39.990 en los tramos mañana, tarde o noche; la fecha se elige al comprar; express solo para ropa de cama y almohadas. Cambios: 30 días corridos desde la entrega, sin uso y con embalaje original; el retiro cuesta lo mismo que el despacho. Garantía legal de 6 meses y 6 adicionales en colchones y bases.',
              porque: 'Costo de despacho y política de devolución son de lo primero que se busca antes de comprar un producto grande. Mostrarlos junto al botón evita que la duda aparezca recién en el carro.',
              limite: 'No hay datos de comportamiento del sitio sobre esto: la razón es investigación externa. La tabla de costos publicada no llega a Ñuñoa (comuna de ejemplo), por eso dice "desde"; y el sitio no publica un plazo en días para colchones, así que no se muestra una fecha estimada: debe venir del sistema de despacho. Las páginas de rosen.cl se contradicen en algunos puntos (cobertura de la II región, monto de Antofagasta, qué productos se retiran en tienda) y la pregunta frecuente del prototipo "¿Hacen despacho a todo Chile?" dice que sí.',
              refs: { n: 'Baymard: el 64 % busca el costo de despacho en la ficha y el 43 % de los sitios no lo muestra; recomienda dar una fecha de entrega y no solo un plazo. El 60 % busca la política de devolución en la ficha.', l: ['bDespacho', 'bFecha', 'bDevol'] },
              solidez: 'Media (montos publicados, con contradicciones entre páginas)',
              medir: 'Aperturas de "Horarios y costos de despacho" y de "Ver condiciones", y abandono del carro en el paso de despacho.',
              fuente: 'rosen.cl: preguntas frecuentes, cambios y devoluciones, y términos y condiciones (leídos el 30 de noviembre de 2026).' },
            { id: 'F13', decision: 'C3', sel: ['#opiniones-t'], tipo: 'datos', pos: 'texto', titulo: 'Opiniones a todo el ancho, con cifras reales',
              propone: 'Las opiniones van a todo el ancho, bajo "La innovación del descanso", con la estructura de la ficha v1 (widget de Verificado): valoración, reparto de 5 a 1 estrellas en barras que filtran, porcentaje con 4 o 5 estrellas, comodidad, diseño y firmeza percibida. Los comentarios quedan como espacio reservado.',
              datos: 'Cifras reales de Verificado, agregadas por modelo: 739 reseñas publicables de camas y colchones entre el 1 de febrero y el 30 de septiembre de 2026, sin duplicados; 22 de los 32 modelos del prototipo tienen reseñas. New style 6: 4,9 con 54 opiniones (50 de 5 estrellas); el 100 % dice que comodidad y diseño cumplieron o superaron sus expectativas.',
              porque: 'Baymard encontró que el reparto por estrellas es lo más usado de la sección de opiniones, más que las reseñas una a una. Con cifras reales, además, la ficha deja de mostrar valores inventados.',
              limite: 'Se agrupan por modelo, no por tamaño ni tipo, porque muchas reseñas no traen el tamaño. Con 5 reseñas o menos el reparto se oculta (Baymard). "Materialidad" no se pregunta en camas y colchones, así que se reemplaza por la firmeza percibida. "Con 4 o 5 estrellas" reemplaza al "recomiendan" de la v1, que no está en los datos. Los comentarios no se publican: el repositorio es público y traen datos personales. Las reseñas son de compradores invitados por correo: hay pocas de 1 y 2 estrellas.',
              refs: { n: 'Baymard: el resumen con reparto por estrellas debe ser un gráfico de barras horizontales, a la vista y que filtre por estrella; el 43 % de los sitios no lo tiene. Ordenar por valoración debe considerar también la cantidad de reseñas.', l: ['bOpiniones', 'bOrdenVal'] },
              solidez: 'Alta (cifras agregadas) · Media (modelos con pocas reseñas)',
              medir: 'Clics en cada barra y en "Ver opiniones", y lectura de comentarios cuando se publiquen.',
              fuente: 'Verificado, planillas de reseñas de febrero a septiembre de 2026 (agregadas en data/opiniones.js, sin datos personales).' },
            { id: 'F14', decision: 'C4', sel: ['.hy-pk-fp'], tipo: 'datos', pos: 'texto', titulo: 'Firmeza percibida por quienes lo compraron',
              propone: 'Bajo la escala de firmeza de los puntos clave, cómo la sienten quienes lo compraron: "el 76 % lo siente firme (46 opiniones)", con enlace a las opiniones. Se muestra si al menos 10 personas evaluaron la firmeza.',
              datos: 'En Verificado (feb a sep 2026), quienes compraron New style 6 la sienten firme en un 76 % (35 de 46), aunque el catálogo la clasifica como intermedia. Lo mismo pasa con Indie (69 % firme, 11 de 16) y Tempo Plus (83 %, 99 de 119).',
              porque: 'La firmeza es uno de los cuatro datos de la búsqueda y la escala del catálogo no siempre coincide con lo que siente quien la usa. Mostrar las dos evita sorpresas y devoluciones.',
              limite: 'La pregunta de firmeza no siempre se responde, y "intermedio" e "intermedia" y "suave" y "blanda" se unieron. Que la clasificación del catálogo esté desalineada es una lectura que conviene revisar con Rosen: puede afectar los filtros de firmeza de la Guía y de Modelos.',
              solidez: 'Media',
              medir: 'Devoluciones por firmeza y uso del filtro de firmeza, antes y después.',
              fuente: 'Verificado, planillas de reseñas de febrero a septiembre de 2026 (agregadas en data/opiniones.js).' },
            { id: 'F15', decision: 'C3', sel: ['.hy-pk-op'], tipo: 'parcial', pos: 'texto', titulo: 'Resumen de opiniones junto a los puntos clave',
              propone: 'En los puntos clave, junto a la compra, un resumen de una línea con las cifras reales: valoración, porcentaje con 4 o 5 estrellas, comodidad y cantidad de opiniones, con enlace a la sección completa. La sección de opiniones sigue más abajo.',
              datos: 'En el sitio, las opiniones están al 64 % de la página y las alcanza 1 de cada 8 visitas en móvil (11–14 %); en la v2 quedan al 67 %. Las cifras son buenas y reales: New style 6 tiene 4,9 con 54 opiniones, el 98 % con 4 o 5 estrellas y el 100 % dice que la comodidad cumplió o superó sus expectativas.',
              porque: 'Baymard encontró que lo más usado de las opiniones es el resumen, no las reseñas una a una. Llevar ese resumen a donde se decide la compra lo pone frente a casi todas las visitas, sin mover la sección completa, que solo lee una minoría.',
              limite: 'Las cifras se agrupan por modelo, no por tamaño. Solo se muestra con más de 5 opiniones, como recomienda Baymard para el reparto. El alcance de la v2 se estima por la posición; no está medido.',
              refs: { n: 'Baymard: el resumen con reparto por estrellas es lo más usado de la sección de opiniones.', l: ['bOpiniones'] },
              solidez: 'Alta (alcance en el sitio y cifras de Verificado) · Media (alcance en la v2)',
              medir: 'Clics en "Ver opiniones" del resumen y en las estrellas del encabezado.',
              fuente: 'Microsoft Clarity, profundidad de scroll, ' + VENTANA + '; Verificado, reseñas de febrero a septiembre de 2026.' },
            { id: 'F16', decision: 'C4', sel: ['#complementos h2', '#complementos'], tipo: 'sindato', pos: 'texto', titulo: 'Complementos en la misma medida',
              propone: 'Bajo la zona de compra, "Completa tu cama" ofrece cubrecolchón, sábana y almohada en la medida del producto, cada uno con su precio y un botón "Agregar" que no marca nada por defecto. En el carro se repiten solo esos mismos complementos.',
              datos: SIN_DATO,
              porque: 'No hay una medición de Rosen: no revisamos qué se compra junto con un colchón. La razón viene de Baymard: los complementos van en la ficha, separados de las alternativas, porque en el carro pueden distraer del pago; solo el 42 % de los sitios muestra los dos grupos por separado. En el carro, el 52 % de los sitios sugiere productos poco relevantes, y Baymard recomienda mostrar solo los compatibles con lo agregado. Por eso cada complemento aparece en la medida del producto y se omite si no existe en esa medida.',
              limite: 'Son recomendaciones de investigación externa, no un dato de Rosen. Los precios por medida se leyeron en rosen.cl el 15 de diciembre de 2026 y pueden cambiar. En el prototipo la sábana se agrega sin elegir color.',
              refs: { n: 'Baymard: alternativas y complementos por separado en la ficha (42 % lo hace); en el carro, solo sugerencias compatibles (52 % falla). NN/g: no agregar productos sin que la persona lo pida.', l: ['bSugerencias', 'bCarroSug', 'nngSneaking'] },
              solidez: '—',
              medir: 'Clics en "Agregar" de cada complemento y pedidos que incluyen un colchón y un complemento, contra los de antes del cambio.',
              fuente: 'Baymard Institute y NN/g (artículos enlazados); precios de rosen.cl, 15 de diciembre de 2026.' }
        ]
    };

    const pagina = /lineas\.html/.test(location.pathname) ? 'lineas' : /pdp\.html/.test(location.pathname) ? 'pdp' : 'guia';
    const NOMBRE = { guia: 'Guía', lineas: 'Modelos', pdp: 'Ficha de producto' }[pagina];
    const notas = NOTAS[pagina];
    const CLAVE = 'rosenNotasV2';
    const leer = () => { try { return localStorage.getItem(CLAVE) === '1'; } catch (e) { return false; } };
    const guardar = v => { try { localStorage.setItem(CLAVE, v ? '1' : '0'); } catch (e) {} };
    const movil = () => matchMedia('(max-width: 640px)').matches;
    const suave = () => matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';

    let activa = false, abierta = false, actual = null, foco = null, pendiente = false;
    let cerrarDevFn = null;   // cierra el panel de Desarrollo si está abierto (se define más abajo)

    // ---- Estructura ----
    const tab = document.createElement('button');
    tab.type = 'button'; tab.className = 'nt-tab'; tab.setAttribute('aria-controls', 'ntPanel'); tab.setAttribute('aria-expanded', 'false');
    const capa = document.createElement('div');
    capa.className = 'nt-capa'; capa.hidden = true;
    const panel = document.createElement('aside');
    panel.className = 'nt-panel'; panel.id = 'ntPanel'; panel.hidden = true; panel.setAttribute('aria-labelledby', 'ntT');
    panel.innerHTML =
        '<div class="nt-cab"><div><p class="nt-pag">' + NOMBRE + ' · ' + notas.length + ' notas</p><h2 id="ntT">Por qué esta propuesta</h2></div>' +
        '<button type="button" class="nt-x" aria-label="Cerrar el panel (las marcas siguen en la página)">×</button></div>' +
        '<div class="nt-cuerpo" id="ntCuerpo"></div>' +
        '<div class="nt-pie"><button type="button" class="nt-apagar">Ocultar las notas</button></div>';
    const cuerpo = panel.querySelector('#ntCuerpo');

    const marcas = {};
    notas.forEach(n => {
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'nt-m nt-' + n.tipo; b.textContent = n.id; b.dataset.nota = n.id;
        b.setAttribute('aria-label', 'Nota ' + n.id + ': ' + n.titulo + ' (' + TIPOS[n.tipo] + ')');
        b.hidden = true;
        capa.appendChild(b); marcas[n.id] = b;
    });
    document.body.append(capa, tab, panel);

    // ---- Dónde está cada elemento ----
    function visible(el) {
        const r = el.getBoundingClientRect();
        return r.width > 0 && r.height > 0 && r.right > 0 && r.left < innerWidth && getComputedStyle(el).visibility !== 'hidden';
    }
    function destino(n) {
        for (const s of n.sel) { const el = [...document.querySelectorAll(s)].find(visible); if (el) return el; }
        return null;
    }
    function colocar() {
        pendiente = false;
        if (!activa) return;
        notas.forEach(n => {
            const m = marcas[n.id], el = destino(n);
            if (!el) { m.hidden = true; return; }
            let r = el.getBoundingClientRect(), x, y = r.top - 11;
            if (n.pos === 'texto') {
                // títulos y leyendas: la marca va justo después del texto, no en el borde de la caja
                const rg = document.createRange(); rg.selectNodeContents(el); const t = rg.getBoundingClientRect();
                if (t.width) r = t;
                x = r.right + 8; y = r.top + Math.min(r.height, 28) / 2 - 12;
            } else if (n.pos === 'menu') {
                // la cabecera es una imagen: la marca va justo encima de "Camas y Colchones" en la barra del menú (30 % del ancho, 84 % del alto)
                if (innerWidth <= 640) { x = r.left + r.width * 0.2; y = r.top + r.height * 0.55; }   // en móvil el menú es el icono de las tres rayas, a la izquierda
                else { x = r.left + r.width * 0.3; y = r.top + r.height * 0.84 - 38; }
            } else {
                x = n.pos === 'izq' ? r.left - 8 : r.right - 30;
                if (n.pos === 'arriba') y = r.top - 26;   // enlaces cortos (miga, pestaña): la marca no tapa el texto
            }
            if (y < -30 || y > innerHeight - 10) { m.hidden = true; return; }
            m.hidden = false;
            x = Math.min(Math.max(x, 4), innerWidth - m.offsetWidth - 6);
            m.style.transform = 'translate(' + Math.round(x) + 'px,' + Math.round(y) + 'px)';
        });
    }
    // requestAnimationFrame se pausa cuando la página no se está pintando; el temporizador asegura que las marcas igual se ubiquen
    const pedir = () => {
        if (pendiente || !activa) return;
        pendiente = true; requestAnimationFrame(colocar); setTimeout(() => { if (pendiente) colocar(); }, 120);
    };

    // ---- Contenido del panel ----
    const chip = n => '<span class="nt-chip nt-' + n.tipo + '">' + n.id + '</span>';
    let filtroDec = '';   // decisión elegida en el índice ('' = todas)
    function indice() {
        const decs = Object.keys(DECISIONES).filter(d => notas.some(n => n.decision === d));
        if (filtroDec && decs.indexOf(filtroDec) < 0) filtroDec = '';
        const cuenta = {}; notas.forEach(n => { cuenta[n.tipo] = (cuenta[n.tipo] || 0) + 1; });
        cuerpo.innerHTML =
            '<p class="nt-intro">Cada marca en la página explica una decisión con datos del sitio actual: GA4 y Microsoft Clarity, ' + VENTANA + ', y GTmetrix, de junio y julio de 2026. ' +
            'Los datos muestran el problema de hoy y la dirección del cambio. <strong>No prueban que esta propuesta sea mejor</strong>: eso se sabrá al medirla.</p>' +
            '<ul class="nt-leyenda">' + Object.keys(TIPOS).filter(t => cuenta[t]).map(t => '<li><span class="nt-punto nt-' + t + '" aria-hidden="true"></span>' + TIPOS[t] + ' <span class="nt-n">' + cuenta[t] + '</span></li>').join('') + '</ul>' +
            '<details class="nt-solidez"><summary>Cómo leer la solidez</summary><ul>' +
            '<li><strong>Alta:</strong> tabla completa, unidad correcta y muestra amplia.</li>' +
            '<li><strong>Media:</strong> cifra correcta con una limitación conocida, como muestreo, datos agrupados o una definición incompleta.</li>' +
            '<li><strong>Baja:</strong> mediciones sueltas. Sirve como señal, no como medida.</li></ul></details>' +
            '<p class="nt-vlink"><button type="button" data-visita>Hacer la visita guiada</button> <span>Un recorrido corto por lo más importante, con los datos en simple.</span></p>' +
            (decs.length ? '<div class="nt-decs" role="group" aria-label="Filtrar por decisión del usuario"><p class="nt-decs-t">Decisión del usuario que resuelve</p><div class="nt-decs-b">' +
                '<button type="button" data-dec="" aria-pressed="' + !filtroDec + '">Todas</button>' + decs.map(d => '<button type="button" data-dec="' + d + '" aria-pressed="' + (filtroDec === d) + '" title="' + DECISIONES[d].p + '">' + d + '</button>').join('') + '</div>' +
                (filtroDec ? '<p class="nt-decs-p"><strong>' + filtroDec + '</strong> ' + DECISIONES[filtroDec].p + '</p>' : '') + '</div>' : '') +
            '<ol class="nt-lista">' + notas.filter(n => !filtroDec || n.decision === filtroDec).map(n => '<li><button type="button" data-ir="' + n.id + '">' + chip(n) + '<span><strong>' + n.titulo + '</strong><small>' + TIPOS[n.tipo] + (n.decision ? ' · ' + n.decision : '') + '</small></span></button></li>').join('') + '</ol>';
    }
    function detalle(n) {
        const i = notas.indexOf(n), ant = notas[i - 1], sig = notas[i + 1];
        const fila = (t, v) => v ? '<dt>' + t + '</dt><dd>' + v + '</dd>' : '';
        const dec = n.decision && DECISIONES[n.decision] ? '<strong>' + n.decision + ' · ' + DECISIONES[n.decision].p + '</strong><br>' + DECISIONES[n.decision].r : '';
        const ejemplo = n.ejemplo ? '<figure class="nt-ejemplo"><a href="images/' + n.ejemplo[0] + '" target="_blank" rel="noopener"><img src="images/' + n.ejemplo[0] + '" alt="Captura de ' + n.ejemplo[1] + ': ' + n.ejemplo[2] + '" loading="lazy"></a>' +
            '<figcaption><strong>' + n.ejemplo[1] + '.</strong> ' + n.ejemplo[2] + ' Captura del análisis v1, no vuelta a revisar.</figcaption></figure>' : '';
        const refs = n.refs ? n.refs.n + '<ul class="nt-refs">' + n.refs.l.map(k => '<li><a href="' + REF[k][1] + '" target="_blank" rel="noopener">' + REF[k][0] + '<span class="sr-only"> (se abre en otra pestaña)</span></a></li>').join('') + '</ul>' + ejemplo +
            '<small class="nt-refs-n">Investigación y ejemplos externos (citados en el análisis v1 o en la revisión de buenas prácticas del 30 de noviembre de 2026). No son datos del sitio de Rosen ni prueban nada sobre esta propuesta.</small>' : '';
        cuerpo.innerHTML =
            '<button type="button" class="nt-volver" data-indice>← Todas las notas</button>' +
            '<p class="nt-tipo">' + chip(n) + TIPOS[n.tipo] + '</p>' +
            '<h3 class="nt-h">' + n.titulo + '</h3>' +
            '<dl class="nt-dl">' +
            fila('Qué propone', n.propone) + fila('Anotación del autor', n.anota) + fila('Decisión del usuario', dec) + fila('Lo que dicen los datos', n.datos) + fila('Por qué esta opción', n.porque) +
            fila('Hasta dónde llega el dato', n.limite) + fila('Solidez', n.solidez) + fila('Cómo sabremos si funciona', n.medir) + fila('Fuente', n.fuente) + fila('Referencias externas', refs) +
            '</dl>' +
            '<div class="nt-pasos">' + (ant ? '<button type="button" data-ir="' + ant.id + '">← ' + ant.id + '</button>' : '<span></span>') +
            (sig ? '<button type="button" data-ir="' + sig.id + '">' + sig.id + ' →</button>' : '') + '</div>';
    }

    // ---- Acciones ----
    function marcarFoco(el) {
        if (foco) foco.classList.remove('nt-foco');
        foco = el; if (el) el.classList.add('nt-foco');
        Object.values(marcas).forEach(m => m.classList.toggle('nt-activa', !!actual && m.dataset.nota === actual.id));
    }
    function abrirNota(id, desplazar) {
        const n = notas.find(x => x.id === id); if (!n) return;
        actual = n; detalle(n); abrirPanel();
        cuerpo.scrollTop = 0;
        const el = destino(n);
        marcarFoco(el);
        if (el && getComputedStyle(el).position !== 'fixed') {   // la barra de compra es fija: no hay a dónde desplazar
            const r = el.getBoundingClientRect();
            // desde una marca solo se desplaza si el panel tapa el elemento (en móvil el panel cubre la parte de abajo)
            const tapado = movil() ? r.top < 0 || r.bottom > panel.getBoundingClientRect().top - 8 : r.top < 0 || r.top > innerHeight - 40;
            if (!desplazar && !tapado) { pedir(); return; }
            const arriba = movil() ? 72 : Math.max(90, innerHeight / 3 - r.height / 2);
            scrollTo({ top: Math.max(0, r.top + scrollY - arriba), behavior: suave() });
        }
        pedir();
    }
    function verIndice() { actual = null; indice(); marcarFoco(null); cuerpo.scrollTop = 0; }
    function abrirPanel() {
        if (cerrarDevFn) cerrarDevFn();
        abierta = true; panel.hidden = false; tab.hidden = true; if (window.__devTab) window.__devTab.hidden = true; tab.setAttribute('aria-expanded', 'true');
        document.body.classList.add('nt-panel-abierto');
    }
    function cerrarPanel() {
        abierta = false; panel.hidden = true; tab.hidden = false; if (window.__devTab) window.__devTab.hidden = false; tab.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('nt-panel-abierto');
        actual = null; marcarFoco(null); pintarTab(); tab.focus();
    }
    function pintarTab() { tab.textContent = activa ? 'Notas · ' + notas.length : 'Por qué'; tab.setAttribute('aria-label', activa ? 'Abrir la lista de notas' : 'Ver por qué: notas con datos sobre esta propuesta'); }
    function encender(conPanel) {
        activa = true; guardar(true); capa.hidden = false; document.body.classList.add('nt-on');
        pintarTab(); if (conPanel) { verIndice(); abrirPanel(); }
        pedir();
    }
    function apagar() {
        activa = false; guardar(false); capa.hidden = true; document.body.classList.remove('nt-on');
        if (abierta) cerrarPanel(); pintarTab();
    }

    tab.addEventListener('click', () => { if (!activa) encender(true); else { verIndice(); abrirPanel(); } panel.querySelector('.nt-x').focus(); });
    panel.querySelector('.nt-x').addEventListener('click', cerrarPanel);
    panel.querySelector('.nt-apagar').addEventListener('click', apagar);
    cuerpo.addEventListener('click', ev => {
        if (ev.target.closest('[data-visita]')) { iniciarVisita(0); return; }
        const fd = ev.target.closest('[data-dec]'); if (fd) { filtroDec = fd.dataset.dec; indice(); const b = cuerpo.querySelector('[data-dec="' + filtroDec + '"]'); if (b) b.focus(); return; }
        const ir = ev.target.closest('[data-ir]'); if (ir) { abrirNota(ir.dataset.ir, true); cuerpo.querySelector('.nt-volver').focus(); return; }
        if (ev.target.closest('[data-indice]')) verIndice();
    });
    capa.addEventListener('click', ev => { const m = ev.target.closest('.nt-m'); if (m) abrirNota(m.dataset.nota, false); });
    document.addEventListener('keydown', ev => { if (ev.key === 'Escape' && abierta && !document.querySelector('dialog[open]')) cerrarPanel(); });

    addEventListener('scroll', pedir, { passive: true });
    addEventListener('resize', pedir);
    new MutationObserver(muts => { if (muts.some(m => !capa.contains(m.target) && !panel.contains(m.target))) pedir(); })
        .observe(document.body, { childList: true, subtree: true });
    setInterval(pedir, 800);   // cambios de clase o de estilo que no agregan elementos (por ejemplo, abrir los filtros)

    // ---- Visita guiada: un recorrido corto por lo más importante de la página, con el dato principal de cada nota en lenguaje simple.
    // Para saber más de un paso, "Ver el detalle en las notas" abre esa nota en el panel "Por qué". Solo con notas que tienen dato corroborado.
    const VISITA = {
        G1: ['13,5 %', 'de los clics en móvil de la Guía actual son en las categorías. Lo primero que hace la gente es elegir el tipo de producto, por eso el panel parte con "¿Qué buscas?".'],
        G2: ['54 % · 46 %', 'es el reparto entre camas y colchones en los clics de la Guía actual. Casi iguales: por eso abre en "Todos los tipos" y cada quien elige.'],
        G3: ['24 %', 'de los clics en el carrusel de categorías de la Guía actual va a otros tipos de cama (con muebles, guarda objetos, nido y divanes…). Por eso hay una fila con acceso directo a cada uno.'],
        G4: ['1.558', 'clics tiene "Camas 2 Plazas", el filtro más usado de la Guía actual. Por eso el tamaño abre en 2 Plazas.'],
        G5: ['3,67 %', 'de los clics en escritorio de la Guía actual es en el buscador: la gente quiere buscar directo. Este panel arma esa búsqueda con cuatro datos.'],
        G6: ['2,5 %', 'de las sesiones de la Guía usa hoy el recomendador. Por eso queda como ayuda secundaria, junto a "Ver los modelos".'],
        G7: ['1.150 contra 58', 'clics recibe la guía de compra frente a la venta telefónica. La guía va primero.'],
        G8: ['5,6 %', 'como mínimo, de las sesiones de la Guía pasa a Líneas. Las pestañas Guía y Modelos hacen visible ese paso.'],
        G9: ['3,1 % y 9,5 %', 'compran de quienes visitan la Guía en móvil y en escritorio. El tráfico es parecido, así que ninguna de las dos versiones puede ser secundaria.'],
        G11: ['desde $29.990', 'cuesta el despacho en la Región Metropolitana, con la fecha a elegir al comprar. Los cambios y devoluciones son hasta 30 días. Se ven antes de elegir un modelo.'],
        M1: ['16 %', 'de las sesiones de Líneas entra al sitio por esa página, sin pasar por la Guía. Por eso Modelos funciona sola, con sus filtros y precios.'],
        M2: ['Precio por modelo', 'es lo que no muestra la página de Líneas actual. Aquí cada tarjeta trae su precio, valoración real y filtros por tamaño, firmeza, adaptación, presupuesto, línea y valoración.'],
        M3: ['70,7 %', 'de quienes visitan Líneas usa el móvil. Por eso la tarjeta se arma pensando en el teléfono.'],
        M4: ['19 %', 'de las sesiones en escritorio que ven una ficha pasa a otra ficha para comparar. El comparador permite hacerlo sin ir y volver.'],
        M5: ['25,7 %', 'de quienes ven Líneas ve la Guía poco después. El enlace "Guía" vuelve con lo que ya elegiste.'],
        M6: ['desde $29.990', 'cuesta el despacho en la Región Metropolitana, y los cambios y devoluciones son hasta 30 días. Se ven sobre los resultados.'],
        M7: ['×15', 'sube el precio de la línea más económica a la más alta en colchones 2 Plazas. Por eso Modelos parte agrupado por línea, con su precio desde: la escala queda a la vista y no solo en un filtro.'],
        F1: ['74 %', 'de los saltos entre fichas es el mismo modelo en otra medida. Por eso la medida va primero, dentro de la misma ficha.'],
        F2: ['≈1 %', 'de los saltos entre fichas es el mismo modelo en otro tipo. Por eso el tipo es solo un enlace al final de la selección.'],
        F3: ['≈72 %', 'de las grabaciones de la ficha es en móvil. La compra queda junto a lo que acabas de elegir y una barra fija mantiene el botón a mano.'],
        F5: ['14 a 16 s', 'tarda en cargar la ficha actual, la página más lenta del recorrido. Por eso el video no se carga hasta que se elige.'],
        F6: ['0,1 %', 'de los clics de la ficha actual es en "Si te gustó…", y casi nadie llega hasta ahí. Por eso queda un solo carrusel de alternativas al final.'],
        F8: ['12,8 %', 'de los clics de la ficha actual es en la galería. Por eso la foto es grande, con miniaturas al costado.'],
        F9: ['13,2 %', 'de los clics de la ficha actual es en "La innovación del descanso", lo segundo más usado después de elegir la medida.'],
        F10: ['9 %', 'de los clics de la ficha actual es en la ficha técnica. Por eso es una sección abierta, con la imagen de medidas al lado.'],
        F11: ['11 a 14 %', 'de las visitas en móvil llega hasta las opiniones en el sitio actual. Por eso las estrellas del título llevan directo a ellas.'],
        F12: ['desde $29.990', 'cuesta el despacho en la Región Metropolitana. El costo y las condiciones de cambio van junto al botón de compra.'],
        F13: ['739 reseñas', 'reales de Verificado (feb a sep 2026) alimentan esta sección: reparto por estrellas, comodidad, diseño y firmeza percibida de cada modelo.'],
        F14: ['76 %', 'de quienes compraron New style 6 la sienten firme, aunque el catálogo la clasifica como intermedia. Lo mismo pasa con otros modelos.'],
        F15: ['1 de cada 8', 'visitas en móvil llega a las opiniones. Por eso un resumen con las cifras reales va junto a la compra.'],
        F16: ['42 %', 'de los sitios que revisó Baymard muestra en la ficha alternativas y complementos por separado. Aquí el cubrecolchón, la sábana y la almohada aparecen en la medida del producto, sin venir marcados.']
    };
    // Pasos de presentación: no apuntan a un elemento de la página, abren la visita con el contexto
    const PRESENTACION = [
        { t: 'La solicitud', c: 'Mejora en landing de líneas de colchonería, PDP Colchonería y PLPs',
          x: 'Esto llegó de Sofía. La visita parte de aquí.', l: ['Landing de líneas de colchonería', 'PDP Colchonería', 'PLPs'] },
        { t: 'Cómo lo revisamos', c: 'Datos del sitio actual, opiniones reales e investigación externa',
          x: 'Cada decisión de la propuesta se apoya en alguna de estas fuentes.',
          l: ['<b>Sitio actual</b>GA4 y Microsoft Clarity, ' + VENTANA + ', y GTmetrix, de junio y julio de 2026. Las cifras se recalcularon y verificaron en BigQuery en noviembre.',
              '<b>Opiniones reales</b>739 comentarios que los clientes dejaron en los productos, recopilados por Verificado (febrero a septiembre de 2026). Se usan solo en cifras agregadas, sin los textos.',
              '<b>Investigación externa</b>Buenas prácticas de Baymard Institute y Nielsen Norman Group, y ejemplos de otros sitios del rubro.',
              '<b>Sin datos personales</b>No se consultaron datos de clientes.'],
          pie: 'Los datos muestran el problema de hoy y la dirección del cambio. La propuesta nace de esos datos y plantea una hipótesis sobre cuál es la mejor opción para resolverlo. Continuar midiendo los resultados dirá si es así.' },
        { t: 'Qué pasa hoy', c: 'Seis problemas de navegación',
          x: 'El 70,7 % de quienes visitan Líneas usa el móvil: por eso cada solución se piensa primero para el teléfono.',
          problemas: [
              ['El recorrido tiene un paso de más', 'Para llegar al carrito hay que pasar por seis pasos y cargar cuatro páginas: Menú, Guía, Líneas, un listado intermedio, la ficha y el carrito. El listado sobra: aparece porque "Ver más" no lleva directo al modelo.', 'Lo comprobamos recorriendo rosen.cl el 14 de diciembre de 2026.',
                { v: 'p1-recorrido.mp4', p: 'p1-inicio.webp', c: 'Grabado en rosen.cl el 14 de diciembre de 2026, recorrido completo: menú "Camas y Colchones" (lleva a la Guía), Guía, Líneas, "Ver más" de New Style 6 (listado de 16 productos que mezcla boxets, camas europeas y colchones de todas las medidas), ficha y carrito. Seis pasos y cuatro páginas que cargar antes de llegar al carrito.' }],
              ['En Líneas no se ve el precio "desde" de cada modelo', 'Líneas muestra solo el rango de precios de la línea, no el de cada modelo. Para saber cuánto cuesta uno, hay que salir de la página.', 'Lo vimos en rosen.cl. Es buena práctica según Baymard Institute; su efecto en ventas no está medido.',
                { i: 'p2-precio.webp', c: 'Hoy: Líneas en rosen.cl, 14 de diciembre de 2026. La línea muestra un rango referencial para cama de 2 plazas y las tarjetas de modelo no tienen precio.',
                  l: [
                      '<b>Sin precio por modelo</b>Las tarjetas muestran nombre, descripción, firmeza y adaptación, pero no cuánto cuesta el modelo.',
                      '<b>Un solo rango por línea</b>"Desde $499.990 - Hasta $849.990", referencial para cama de 2 plazas, aunque se busque otro tamaño o tipo.',
                      '<b>Sin orden ni filtro por precio</b>No se pueden ordenar los modelos por precio ni dejar fuera los que se pasan del presupuesto.',
                      '<b>Hay que salir para saberlo</b>El precio aparece recién al abrir "Ver más", en el listado del modelo o en su ficha.'] }],
              ['Cambiar de medida obliga a cambiar de ficha', 'Cada medida es una página distinta: para ver otra, se vuelve a cargar la ficha completa en vez de cambiar solo la medida y el precio.', 'Cada cambio tardó unos 3,5 s (14 de diciembre de 2026). En camas y colchones, 3 de cada 4 saltos entre fichas son otra medida (74 %).',
                { v: 'p3-cambio-medida.mp4', p: 'p3-ficha-url.webp', c: 'Grabado en rosen.cl el 14 de diciembre de 2026. Arriba se ve la dirección de la página y cuánto tarda cada cambio: 2 Plazas → King, 3,7 s; King → 1 Plaza, 3,5 s. Ya con parte de los archivos guardados en el navegador: la primera carga pesó 9,5 MB y cada cambio volvió a pedir cerca de 480 archivos.' }],
              ['"Ver más" lleva a páginas distintas', 'Falta coherencia de diseño: el mismo botón lleva a listados con otra estructura. En 30 de 34 es "Camas y Colchones", con el filtro bajo un banner, y en 4 una línea o colección, con el filtro bajo el título.', 'Revisamos los 34 "Ver más" en rosen.cl el 14 de diciembre de 2026. No hay datos de uso.',
                { i: 'p4-destinos.webp', c: 'rosen.cl, 14 de diciembre de 2026. Cuatro "Ver más" de la misma página de Líneas y la página a la que llega cada uno. El primero llega a la página general; los otros tres, a un listado de línea o colección.',
                  l: [
                      '<b>Mismo resultado, otra presentación</b>Los cuatro listados están filtrados por el modelo elegido.',
                      '<b>Título distinto</b>"Camas y Colchones" en 30 de los 34 botones; el nombre de la línea o colección en los otros 4.',
                      '<b>El filtro cambia de lugar</b>En la página general queda bajo un banner y un carrusel de categorías; en las líneas, justo bajo el título.',
                      '<b>No se sabe cuál toca</b>Nada en el botón "Ver más" anticipa a qué tipo de página va a llegar.'] }],
              ['La ayuda para elegir casi no se usa', 'El recomendador está en un sitio externo que se abre en otra pestaña, así que no podemos saber qué pasa después de usarlo.', 'Solo el 2,5 % de las sesiones de la Guía lo usa.',
                { i: 'p5-recomendador.webp', c: 'rosen.cl, 14 de diciembre de 2026. La tarjeta "Recomendador" de la Guía abre, en otra pestaña, el sitio de un proveedor externo.' }],
              ['Las páginas tardan en aparecer', 'Guía, Líneas y la ficha pasan unos 3 segundos en blanco y tardan entre 9 y 13 segundos en cargar por completo.', 'Medido el 14 de diciembre de 2026; GTmetrix registró hasta 16 s en la ficha.',
                { i: 'p6-carga.webp', c: 'Carga sin caché en escritorio, dos veces por página, el 14 de diciembre de 2026. Cada cuadro muestra lo que se veía en ese segundo. En la segunda carga, la ficha estuvo 7 s en blanco.' }]
          ],
          pie: 'Fuentes: revisión de rosen.cl y medición de carga (14 de diciembre de 2026), GA4 (' + VENTANA + ') y GTmetrix (junio y julio de 2026).' },
        { t: 'El recorrido propuesto', c: 'Un paso menos hasta el carrito',
          x: 'Líneas y el listado intermedio se funden en Modelos, y lo que se elige en la Guía no se vuelve a preguntar.',
          flujo: [
              ['Hoy', ['Menú', 'Guía', 'Líneas', ['Listado', 'quita'], 'Ficha', 'Carrito']],
              ['Propuesta', [['Menú', 'nuevo'], 'Guía', ['Modelos', 'nuevo'], 'Ficha', 'Carrito']]
          ],
          etapas: [
              ['Menú', 'Un desplegable de Camas y Colchones con recomendador, comparador y accesos por tipo y tamaño.', 'Hoy el menú ya despliega accesos por tipo y tamaño, y "Te ayudamos a elegir" lleva a la Guía; no tiene recomendador ni comparador.', { i: 'referencia-menu.webp', ref: true, c: 'Saatva (saatva.com). En el menú de colchones, "Take our mattress quiz" y "Compare our mattresses" aparecen junto a "Shop all mattresses". Es un ejemplo de otro sitio, capturado para el análisis v1 y no vuelto a revisar: no es un dato de Rosen.' }],
              ['Guía', 'Se elige tipo, tamaño, firmeza y presupuesto, y debajo aparecen los modelos que calzan.', 'Hoy es una página de categorías y contenido, sin filtros para elegir. Ahora lo elegido viaja a los pasos siguientes.'],
              ['Modelos', 'Solo los modelos de esa combinación, cada uno con su precio, ordenables por precio o descuento.', 'Reemplaza a Líneas y al listado intermedio al que lleva cada "Ver más".'],
              ['Ficha', 'Una ficha por modelo. La medida y el tipo se cambian dentro de ella.', 'Hoy cada medida es una ficha distinta.'],
              ['Carrito', 'Se agrega desde la ficha o desde la barra fija de compra.', 'Sin cambios.']
          ],
          l: ['<b>Atajo desde el menú</b>Cada tipo y tamaño abre Modelos ya filtrado (por ejemplo, Colchones King): Menú → Modelos → Ficha → Carrito. "Recomendador" abre la ayuda de la Guía.',
              '<b>Atajo desde la Guía</b>Cada modelo de la vista previa abre una vista rápida con "Agregar al carro" y "Ver la ficha completa": Guía → Carrito.',
              '<b>Atajo desde la ficha</b>"Ver los modelos de este tamaño" lleva a Modelos sin perder el tamaño, para quien llega directo desde Google o una campaña.'] }
    ];
    // Cierre: lámina final de la visita, solo en la última página (la ficha), después de todas las notas
    const CIERRE = [
        { t: 'Cómo se construye', c: 'Quién hace cada parte, en 32 elementos',
          x: 'La propuesta se reparte entre cuatro equipos. Lo que más depende de otros es el backend: 13 de los 32 elementos son de Infracommerce.',
          cifras: [
              ['Infracommerce · backend', '13 de 32', 'Costo y fecha de despacho por comuna, atributos que faltan, valoración real, complementos por medida, orden por más valorados y mantener la búsqueda entre pantallas.'],
              ['Tema Rosen · frontend', '12 de 32', 'Panel de búsqueda, tarjetas con precio por tamaño, listado agrupado por línea, comparador, zona de compra con barra fija, complementos, galería e índice de secciones.'],
              ['Page Builder', '5 de 32', 'Servicios, despacho y devoluciones, ayudas, "La innovación del descanso" y garantía: bloques de contenido editables.'],
              ['Administrador', '2 de 32', 'Orden y nombre de los filtros, e imágenes con medidas y fotos de ambiente por producto.']],
          pie: 'Basado en la revisión de rosen.cl del 6 de diciembre de 2026, sin acceso al administrador. Lo que dice "por confirmar" en la pestaña Desarrollo hay que validarlo con el equipo técnico.' },
        { t: 'Cómo sabremos si funciona', c: 'Seis medidas y su punto de partida',
          x: 'No prometemos un porcentaje de mejora: comparamos el antes y el después con las mismas herramientas.',
          cifras: [
              ['Problema 1 · Menos pasos', '5,6 %', 'de las sesiones de la Guía pasa hoy a Líneas, como mínimo. Veremos si sube el paso de la Guía a Modelos.'],
              ['Problema 2 · Precio a la vista', 'Sin base', 'Hoy no se mide el uso de los precios por modelo. Mediremos el uso del orden y los filtros, y el paso de Modelos a una ficha.'],
              ['Problema 3 · Cambiar de medida', '10,2 %', 'de las sesiones con ficha pasa hoy a otra ficha. Mediremos esos cambios dentro de la ficha y cuánto tardan.'],
              ['Problema 4 · Destinos de "Ver más"', 'Sin datos', 'Hoy no se sabe cuánta gente usa esos botones. Revisaremos que todos los destinos sigan la misma estructura.'],
              ['Problema 5 · Ayuda para elegir', '2,5 %', 'de las sesiones de la Guía usa hoy el recomendador. Mediremos cuántos abren el cuestionario y cuántos lo terminan.'],
              ['Problema 6 · Velocidad de la ficha', '7,7–8,7 MB', 'pesa hoy la ficha, y tarda de 14 a 16 segundos en cargar. Mediremos peso y tiempo con la misma herramienta y dispositivo.']],
          pie: 'El resultado final es la compra de quienes visitan la Guía (hoy 3,1 % en móvil y 9,5 % en escritorio): la miraremos antes y después. Las metas numéricas están por definir.' },
        { t: 'Lo que necesitamos decidir', c: 'Siete decisiones para esta reunión',
          x: 'Sin estas definiciones no se puede pasar de la propuesta a la construcción.',
          l: ['<b>Varias medidas en una sola ficha</b>Hoy cada medida es un producto distinto. Cambiarla dentro de la ficha exige productos configurables o un desarrollo a medida: hay que decidir si se hace y cómo, con Infracommerce.',
              '<b>Quién completa los datos que faltan</b>Atributos de los modelos (adaptación, alturas, tecnología), costo y fecha de despacho por comuna, y valoración real en Magento. Hay que definir quién los carga y para cuándo.',
              '<b>Quién etiqueta los eventos</b>Hoy la propuesta no tiene etiquetado. Sin él no se pueden medir los cambios de medida dentro de la ficha ni comparar con el sitio actual.',
              '<b>Qué metas fijamos</b>Con qué cifra consideramos que funcionó, a partir de los puntos de partida de la lámina anterior.',
              '<b>Dos apuestas sin respaldo</b>Más fotos y video en la ficha más lenta, y un carrusel de alternativas al final. Hay que acordar que se prueban y qué se hace si no se usan.',
              '<b>El reparto de ventas por línea</b>Una cifra agregada de comercial: cuánto se vende hoy de cada línea y el precio promedio del colchón vendido. Es el punto de partida para saber si agrupar Modelos por línea mueve la venta hacia las líneas más altas.',
              '<b>Si se hace la tabla "Compara las líneas"</b>NN/g la recomienda para menos de cinco niveles, pero solo sirve con atributos comparables entre líneas, y hoy cada línea se describe con textos de marketing. Hay que decidir si se construye y quién define esos atributos.'] },
        { t: 'Fin', c: 'Gracias' }
    ];
    let vis = { paso: 0, pasos: [], el: null };
    const visitaBoton = document.createElement('button');
    visitaBoton.type = 'button'; visitaBoton.className = 'nt-vbtn'; visitaBoton.textContent = 'Visita guiada';
    // Ojo: muestra u oculta las pestañas "Notas" y "Desarrollo" (se recuerda entre páginas)
    const CLAVE_PEST = 'ntPestanas';
    const pestOcultas = () => { try { return localStorage.getItem(CLAVE_PEST) === '0'; } catch (e) { return false; } };
    const ojo = document.createElement('button');
    ojo.type = 'button'; ojo.className = 'nt-ojo';
    const OJO_ABIERTO = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
    const OJO_TACHADO = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.9 17.9A10.1 10.1 0 0 1 12 19C5.6 19 2 12 2 12a18.1 18.1 0 0 1 5.1-5.9M9.9 4.2A9.1 9.1 0 0 1 12 5c6.4 0 10 7 10 7a18.2 18.2 0 0 1-2.2 3.2M14.1 14.1a3 3 0 1 1-4.2-4.2"/><path d="M1 1l22 22"/></svg>';
    function pintarOjo() {
        const ocultas = pestOcultas();
        document.body.classList.toggle('nt-sin-pestanas', ocultas);
        ojo.innerHTML = ocultas ? OJO_TACHADO : OJO_ABIERTO;
        ojo.setAttribute('aria-pressed', String(!ocultas));
        ojo.setAttribute('aria-label', ocultas ? 'Mostrar las pestañas Notas y Desarrollo' : 'Ocultar las pestañas Notas y Desarrollo');
        ojo.title = ocultas ? 'Mostrar las pestañas Notas y Desarrollo' : 'Ocultar las pestañas Notas y Desarrollo';
    }
    ojo.addEventListener('click', () => { try { localStorage.setItem(CLAVE_PEST, pestOcultas() ? '1' : '0'); } catch (e) {} pintarOjo(); });
    // Vista: cambia entre escritorio y móvil (el icono muestra la vista a la que se pasa)
    const vista = document.createElement('button');
    vista.type = 'button'; vista.className = 'nt-ojo nt-vista'; vista.hidden = !EN_MARCO && innerWidth < 900;
    const ICO = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
    const ICO_MOVIL = ICO + '<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/></svg>';
    const ICO_ESCRITORIO = ICO + '<rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8M12 17v4"/></svg>';
    const etiquetaVista = vistaMovil() ? 'Ver en escritorio' : 'Ver en móvil';
    vista.innerHTML = vistaMovil() ? ICO_ESCRITORIO : ICO_MOVIL;
    vista.setAttribute('aria-label', etiquetaVista); vista.title = etiquetaVista; vista.setAttribute('aria-pressed', String(vistaMovil()));
    vista.addEventListener('click', () => {
        try { localStorage.setItem(CLAVE_VISTA, vistaMovil() ? 'escritorio' : 'movil'); } catch (e) {}
        if (EN_MARCO) window.parent.location.href = location.href; else location.reload();
    });
    const visitaGrupo = document.createElement('div');
    visitaGrupo.className = 'nt-vgrupo' + (pagina === 'pdp' ? ' nt-vgrupo-pdp' : '');
    visitaGrupo.appendChild(visitaBoton); visitaGrupo.appendChild(ojo); visitaGrupo.appendChild(vista); pintarOjo();
    if (!EN_MARCO) document.body.classList.add('nt-con-grupo');
    const visitaCard = document.createElement('div');
    visitaCard.className = 'nt-visita'; visitaCard.hidden = true; visitaCard.setAttribute('role', 'dialog'); visitaCard.setAttribute('aria-label', 'Visita guiada');
    visitaCard.innerHTML = '<div class="nt-v-cab"><span class="nt-v-n" id="ntVn"></span><button type="button" class="nt-v-x" aria-label="Salir de la visita guiada">×</button></div>' +
        '<h3 class="nt-v-t" id="ntVt"></h3><p class="nt-v-d" aria-live="polite"><strong id="ntVc"></strong> <span id="ntVx"></span></p><div class="nt-v-r" id="ntVr" hidden></div><ul class="nt-v-l" id="ntVl"></ul><div class="nt-v-f" id="ntVf" hidden></div><ol class="nt-v-p" id="ntVq" hidden></ol><p class="nt-v-pie" id="ntVp" hidden></p>' +
        '<div class="nt-v-nav"><button type="button" class="v-btn" id="ntVa">Anterior</button><button type="button" class="v-btn v-btn-primario" id="ntVs">Siguiente</button></div>' +
        '<button type="button" class="nt-v-mas" id="ntVm">Ver el detalle en las notas</button>';
    const visitaFondo = document.createElement('div'); visitaFondo.className = 'nt-v-fondo'; visitaFondo.hidden = true;
    function pasosVisita() {
        return notas.filter(n => VISITA[n.id]).map(n => ({ n, el: destino(n) })).filter(x => x.el && getComputedStyle(x.el).position !== 'fixed')
            .sort((a, b) => a.el.compareDocumentPosition(b.el) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1);
    }
    // La visita recorre las tres páginas en orden (Guía, Modelos, ficha) con una sola numeración.
    const ORDEN = ['guia', 'lineas', 'pdp'];
    const NOMBRE_PAG = { lineas: 'Modelos', pdp: 'la ficha' };
    // Pasos de cada página: el real si ya se visitó (se guarda), si no una estimación por las notas con dato
    const nEstatico = p => { try { const g = +sessionStorage.getItem('ntN_' + p); if (g) return g; } catch (e) {}
        return (p === 'guia' ? PRESENTACION.length : 0) + (p === 'pdp' ? CIERRE.length : 0) + NOTAS[p].filter(n => VISITA[n.id]).length; };   // la visita termina en la ficha de New style 6, donde todas las notas de la visita (F9 incluida) son un paso
    function conteo() {   // paso global del primero de esta página y total; esta página cuenta con sus pasos reales
        const i = ORDEN.indexOf(pagina);
        const antes = ORDEN.slice(0, i).reduce((a, p) => a + nEstatico(p), 0);
        const despues = ORDEN.slice(i + 1).reduce((a, p) => a + nEstatico(p), 0);
        return { antes, total: antes + vis.pasos.length + despues };
    }
    function urlPagina(p) {
        const tam = new URLSearchParams(location.search).get('tamano') || '2-plazas';
        const base = location.pathname.replace(/[^/]*$/, '');   // la página puede tener <base>: se usa una ruta absoluta
        return base + (p === 'guia' ? 'guia.html?tamano=' + tam : p === 'lineas' ? 'lineas.html?tamano=' + tam
            : 'pdp.html?modelo=New+style+6&tipo=colchon&tamano=2-plazas&linea=L%C3%ADnea+Premium&firmeza=intermedia&medida=150+x+200cm');
    }
    function irAPagina(p, donde) { try { sessionStorage.setItem('ntVisita', donde); } catch (e) {} location.href = urlPagina(p); }
    const sigPag = () => ORDEN[ORDEN.indexOf(pagina) + 1], antPag = () => ORDEN[ORDEN.indexOf(pagina) - 1];
    function pintarPaso() {
        const x = vis.pasos[vis.paso]; if (!x) return;
        document.querySelectorAll('.nt-visita-foco').forEach(e => e.classList.remove('nt-visita-foco'));
        const lista = visitaCard.querySelector('#ntVl');
        const cnt = conteo();
        visitaCard.querySelector('#ntVn').textContent = 'Visita guiada · ' + (cnt.antes + vis.paso + 1) + ' de ' + cnt.total;
        visitaCard.querySelector('#ntVa').disabled = vis.paso === 0 && !antPag();
        const ultimo = vis.paso === vis.pasos.length - 1;
        visitaCard.querySelector('#ntVs').textContent = !ultimo ? 'Siguiente' : sigPag() ? 'Continuar en ' + NOMBRE_PAG[sigPag()] : 'Terminar';
        visitaCard.classList.toggle('nt-v-slide', !!x.slide); visitaFondo.hidden = true;
        visitaCard.querySelector('#ntVm').hidden = !!x.slide;
        if (x.slide) {   // paso de presentación: sin elemento que resaltar
            vis.el = null; visitaCard.classList.remove('nt-v-izq', 'nt-v-der');
            visitaCard.querySelector('#ntVt').textContent = x.slide.t;
            visitaCard.querySelector('#ntVc').textContent = x.slide.c; visitaCard.querySelector('#ntVx').textContent = x.slide.x || '';
            lista.innerHTML = (x.slide.l || []).map(i => '<li>' + i + '</li>').join(''); lista.hidden = !x.slide.l;
            const cf = visitaCard.querySelector('#ntVf'); cf.hidden = !x.slide.cifras;
            cf.classList.toggle('nt-v-f3', (x.slide.cifras || []).length > 4); cf.innerHTML = (x.slide.cifras || []).map(f => '<div><span>' + f[0] + '</span><strong>' + f[1] + '</strong><p>' + f[2] + '</p></div>').join('');
            visitaCard.querySelector('#ntVx').hidden = !x.slide.x;
            const pq = visitaCard.querySelector('#ntVq'); pq.hidden = !x.slide.problemas;
            pq.innerHTML = (x.slide.problemas || []).map((p, k) => '<li><strong>' + p[0] + '</strong><p>' + p[1] + '</p><div class="nt-v-pf"><small>' + p[2] + '</small>' +
                (p[3] ? '<button type="button" class="nt-v-ej" data-ej="' + k + '">' + (p[3].v ? 'Ver grabación' : 'Ver captura') + '</button>' : '') + '</div></li>').join('');
            const fr = visitaCard.querySelector('#ntVr'); fr.hidden = !x.slide.flujo;
            fr.innerHTML = x.slide.flujo ? x.slide.flujo.map(f => '<div class="nt-v-rf"><span>' + f[0] + '</span><ol>' + f[1].map(p => Array.isArray(p)
                ? '<li class="nt-v-r-' + p[1] + '">' + p[0] + (p[1] === 'quita' ? ' <em>se elimina</em>' : ' <em>nuevo</em>') + '</li>' : '<li>' + p + '</li>').join('') + '</ol></div>').join('') +
                '<ol class="nt-v-re">' + x.slide.etapas.map(e => '<li><strong>' + e[0] + '</strong><p>' + e[1] + '</p><small>' + e[2] + '</small>' + (e[3] ? '<button type="button" class="nt-v-ej nt-v-ej-e" data-ej="0">Ver ejemplo</button>' : '') + '</li>').join('') + '</ol>' : '';
            const pie = visitaCard.querySelector('#ntVp'); pie.textContent = x.slide.pie || ''; pie.hidden = !x.slide.pie;
            scrollTo({ top: 0, behavior: suave() });
            return;
        }
        lista.hidden = true; visitaCard.querySelector('#ntVp').hidden = true; visitaCard.querySelector('#ntVf').hidden = true; visitaCard.querySelector('#ntVq').hidden = true; visitaCard.querySelector('#ntVr').hidden = true; visitaCard.querySelector('#ntVx').hidden = false;
        vis.el = destino(x.n) || x.el; vis.el.classList.add('nt-visita-foco');
        const [cifra, texto] = VISITA[x.n.id];
        visitaCard.querySelector('#ntVt').textContent = x.n.titulo;
        visitaCard.querySelector('#ntVc').textContent = cifra; visitaCard.querySelector('#ntVx').textContent = texto;
        const r = vis.el.getBoundingClientRect();
        // en escritorio la tarjeta se pone al lado contrario del elemento, para no taparlo
        visitaCard.classList.toggle('nt-v-izq', innerWidth > 900 && r.left + r.width / 2 > innerWidth / 2);
        visitaCard.classList.toggle('nt-v-der', innerWidth > 900 && r.left + r.width / 2 <= innerWidth / 2);
        scrollTo({ top: Math.max(0, r.top + scrollY - innerHeight * (movil() ? .18 : .22)), behavior: suave() });
    }
    function iniciarVisita(desde) {
        vis.pasos = (pagina === 'guia' ? PRESENTACION.map(slide => ({ slide })) : []).concat(pasosVisita(), pagina === 'pdp' ? CIERRE.map(slide => ({ slide })) : []);
        vis.paso = Math.min(Math.max(0, desde || 0), vis.pasos.length - 1);
        try { sessionStorage.setItem('ntN_' + pagina, String(vis.pasos.length)); } catch (e) {}
        if (abierta) cerrarPanel();
        visitaCard.hidden = false; visitaGrupo.hidden = true; document.body.classList.add('nt-en-visita');
        pintarPaso(); visitaCard.querySelector('#ntVs').focus();
    }
    function terminarVisita() {
        if (!ejemplo.hidden) cerrarEj();
        visitaCard.hidden = true; visitaFondo.hidden = true; visitaGrupo.hidden = false; document.body.classList.remove('nt-en-visita');
        document.querySelectorAll('.nt-visita-foco').forEach(e => e.classList.remove('nt-visita-foco')); vis.el = null; visitaBoton.focus();
    }
    visitaBoton.addEventListener('click', () => iniciarVisita(0));
    visitaCard.querySelector('.nt-v-x').addEventListener('click', terminarVisita);
    visitaCard.querySelector('#ntVa').addEventListener('click', () => { if (vis.paso > 0) { vis.paso--; pintarPaso(); } else if (antPag()) irAPagina(antPag(), 'fin'); });
    visitaCard.querySelector('#ntVs').addEventListener('click', () => { if (vis.paso < vis.pasos.length - 1) { vis.paso++; pintarPaso(); } else if (sigPag()) irAPagina(sigPag(), 'inicio'); else terminarVisita(); });
    visitaCard.querySelector('#ntVm').addEventListener('click', () => { const p = vis.pasos[vis.paso]; if (!p || !p.n) return; const id = p.n.id; terminarVisita(); encender(false); abrirNota(id, true); });
    // Ejemplos reales de cada problema (capturas y grabaciones de rosen.cl), a pantalla completa
    const EVID = 'images/evidencia/';
    const ejemplo = document.createElement('div');
    ejemplo.className = 'nt-ej'; ejemplo.hidden = true; ejemplo.setAttribute('role', 'dialog'); ejemplo.setAttribute('aria-modal', 'true'); ejemplo.setAttribute('aria-label', 'Ejemplo');
    ejemplo.innerHTML = '<div class="nt-ej-cab"><span id="ntEn"></span><button type="button" class="nt-ej-x" aria-label="Cerrar el ejemplo">×</button></div>' +
        '<div class="nt-ej-m" id="ntEm"></div><p class="nt-ej-c" id="ntEc"></p><ul class="nt-ej-l" id="ntEl" hidden></ul>' +
        '<div class="nt-ej-nav"><button type="button" class="v-btn" id="ntEa">Anterior</button><button type="button" class="v-btn v-btn-primario" id="ntEs">Siguiente</button></div>';
    let ejN = -1;
    function listaEj() { const x = vis.pasos[vis.paso]; return (x && x.slide && (x.slide.problemas || (x.slide.etapas || []).filter(e => e[3]))) || []; }
    function verEj(k) {
        const l = listaEj(); if (!l[k] || !l[k][3]) return; ejN = k; const e = l[k][3];
        const esProb = !!vis.pasos[vis.paso].slide.problemas, base = e.ref ? 'images/' : EVID;
        ejemplo.querySelector('#ntEn').textContent = esProb ? 'Problema ' + (k + 1) + ' de ' + l.length + ' · ' + l[k][0] : 'Ejemplo de otro sitio · Etapa ' + l[k][0];
        const med = e.v
            ? '<video src="' + base + e.v + '" poster="' + base + e.p + '" autoplay muted loop playsinline controls></video>'
            : '<img src="' + base + e.i + '" alt="' + l[k][0] + '">';
        ejemplo.querySelector('#ntEm').innerHTML = e.sol
            ? '<figure><figcaption>Hoy en rosen.cl</figcaption>' + med + '</figure><figure><figcaption>Propuesta: Modelos</figcaption><img src="' + EVID + e.sol.i + '" alt="Propuesta"></figure>'
            : med;
        ejemplo.classList.toggle('nt-ej-dos', !!e.sol);
        const so = ejemplo.querySelector('#ntEl'); const pts = e.sol ? e.sol.l : e.l; so.hidden = !pts; so.innerHTML = pts ? pts.map(x => '<li>' + x + '</li>').join('') : '';
        ejemplo.querySelector('#ntEc').textContent = e.c;
        ejemplo.querySelector('#ntEa').disabled = k === 0; ejemplo.querySelector('#ntEs').textContent = k === l.length - 1 ? 'Volver' : 'Siguiente';
        ejemplo.hidden = false; ejemplo.querySelector('#ntEs').focus();
    }
    function cerrarEj() {
        ejemplo.hidden = true; ejemplo.querySelector('#ntEm').innerHTML = '';
        const b = visitaCard.querySelector('.nt-v-ej[data-ej="' + ejN + '"]'); ejN = -1; if (b) b.focus();
    }
    visitaCard.querySelector('#ntVq').addEventListener('click', ev => { const b = ev.target.closest('.nt-v-ej'); if (b) verEj(+b.dataset.ej); });
    visitaCard.querySelector('#ntVr').addEventListener('click', ev => { const b = ev.target.closest('.nt-v-ej'); if (b) verEj(+b.dataset.ej); });
    ejemplo.querySelector('.nt-ej-x').addEventListener('click', cerrarEj);
    ejemplo.querySelector('#ntEa').addEventListener('click', () => verEj(ejN - 1));
    ejemplo.querySelector('#ntEs').addEventListener('click', () => { if (ejN < listaEj().length - 1) verEj(ejN + 1); else cerrarEj(); });
    ejemplo.addEventListener('click', ev => { if (ev.target === ejemplo) cerrarEj(); });
    document.body.appendChild(ejemplo);
    document.addEventListener('keydown', ev => { if (visitaCard.hidden) return;
        if (!ejemplo.hidden) { if (ev.key === 'Escape') cerrarEj(); else if (ev.key === 'ArrowRight') ejemplo.querySelector('#ntEs').click(); else if (ev.key === 'ArrowLeft' && ejN > 0) verEj(ejN - 1); return; }
        if (ev.key === 'Escape') terminarVisita(); else if (ev.key === 'ArrowRight') visitaCard.querySelector('#ntVs').click(); else if (ev.key === 'ArrowLeft') visitaCard.querySelector('#ntVa').click(); });
    document.body.appendChild(visitaFondo); document.body.appendChild(visitaGrupo); document.body.appendChild(visitaCard);
    // Si se llega desde otra página de la visita, continúa donde quedó (al principio o en el último paso)
    (function continuar() {
        let donde = null; try { donde = sessionStorage.getItem('ntVisita'); sessionStorage.removeItem('ntVisita'); } catch (e) {}
        if (donde !== 'inicio' && donde !== 'fin') return;
        let ult = -1, estable = 0, intentos = 0;   // espera a que la página termine de pintar sus notas (el número de pasos deja de cambiar)
        (function esperar() { const n = pasosVisita().length; estable = n === ult && n > 0 ? estable + 1 : 0; ult = n;
            if (estable >= 3 || ++intentos > 40) iniciarVisita(donde === 'fin' ? 9999 : 0); else setTimeout(esperar, 150); })();
    })();

    // ---- Pestaña "Desarrollo": qué parte de cada pantalla se hace en Page Builder, en el administrador, en el tema (frontend) o en backend por Infracommerce.
    // Basada en la revisión de las páginas públicas de rosen.cl (6 de diciembre de 2026), sin acceso al administrador: lo marcado "por confirmar" hay que validarlo con el equipo técnico.
    const QUIEN = {
        back: ['Infracommerce · backend', 'back'],
        front: ['Desarrollo del tema Rosen · frontend', 'front'],
        pb: ['Contenido de Rosen · Page Builder', 'pb'],
        adm: ['Contenido de Rosen · administrador', 'adm']
    };
    const CORTO = { back: 'Infracommerce (backend)', front: 'Tema (frontend)', pb: 'Page Builder', adm: 'Administrador' };
    const DESARROLLO = {
        pdp: [
            ['back', 'Costo y fecha de despacho por comuna', 'Hoy la ficha solo ofrece "Ver fechas disponibles". Hay que exponer a la ficha el costo y la fecha estimada desde el módulo de entrega (Rosen_Delivery) y los datos de los transportistas. El prototipo usa "desde $29.990" de rosen.cl.'],
            ['back', 'Atributos que faltan y su carga masiva', 'Adaptación, Alto y alturas de la cama, Tecnología; todos con unidad y nombre iguales entre modelos. En el prototipo muchos dicen "Sin dato". Alimentan los puntos clave y la ficha técnica.'],
            ['back', 'Valoración real en Magento', 'Promedio, reparto por estrellas, comodidad, diseño y firmeza percibida de Verificado, disponibles por modelo en el catálogo (hoy el widget es externo). El prototipo usa cifras agregadas de feb a sep 2026. Por confirmar: qué permite el plan de Verificado.'],
            ['back', 'Alternativas con diferencia de precio y firmeza', 'Regla de recomendación propia o configuración de Product Recommendations; hoy "Si te gustó…" recibe el 0,1 % de los clics.'],
            ['back', 'Complementos en la medida del producto', 'Regla que relaciona cada medida con su cubrecolchón, sábana y almohada, con precio y stock. Magento trae productos relacionados y de venta cruzada, pero no por medida: hay que definir si se configura por producto o con una regla (por confirmar).'],
            ['back', 'Varios tamaños en una sola ficha (por decidir)', 'Hoy cada tamaño es un producto distinto y las "otras medidas" son enlaces. Elegirlas dentro de la misma ficha exige productos configurables o un desarrollo a medida. El prototipo funciona con enlaces, sin este cambio.'],
            ['front', 'Puntos clave junto al precio', 'Bloque nuevo en la ficha, con los datos que entregue el backend.'],
            ['front', 'Zona de compra con botón en la página y barra fija de apoyo', 'Plantilla y JavaScript del tema; la barra fija se oculta cuando el botón está a la vista.'],
            ['front', 'Galería con miniaturas laterales, fotos y video bajo la galería', 'El módulo de galería es del tema Rosen.'],
            ['front', 'Secciones abiertas con índice fijo en lugar de pestañas', 'Hoy las pestañas son las nativas de Magento (Descripción y Ficha técnica).'],
            ['front', 'Sección "Completa tu cama" con botón Agregar', 'Bloque nuevo bajo la zona de compra; agrega al carro sin salir de la ficha y sin marcar nada por defecto. En el carro se sugieren los mismos complementos.'],
            ['front', 'Ficha técnica en tabla con imagen de medidas al lado', 'Presentación; los datos son del backend y del administrador.'],
            ['front', 'Opiniones a todo el ancho y resumen junto a los puntos clave', 'Posición y diseño del widget de Verificado; el contenido depende de su configuración.'],
            ['pb', 'La innovación del descanso, capas, "¿Por qué elegirlo?" y video', 'Ya se arman en Page Builder; solo cambia su orden y su texto. Moverlos fuera de la columna lateral es trabajo del tema.'],
            ['pb', 'Cambios, devoluciones y garantía', 'Texto en un bloque CMS con las condiciones de rosen.cl. Insertarlo junto al botón de compra, en la ficha, es del tema (o un widget con actualización de diseño).'],
            ['adm', 'Imágenes con medidas y fotos de ambiente', 'Se cargan por producto en "Imágenes y video". Rosen ya tiene cotas para unos 65 códigos; faltan para la mayoría de las camas y todos los box spring.']
        ],
        lineas: [
            ['back', 'Filtro por adaptación y por valoración', 'Atributo de adaptación y valoración indexada en Elasticsuite, como filtros del listado.'],
            ['back', 'Orden "Más valorados" ponderado por cantidad de reseñas', 'Regla de orden en Elasticsuite; "Más vendidos" ya existe en el sitio.'],
            ['back', 'Valoración real en las tarjetas y en el comparador', 'Mismo dato de Verificado en el catálogo; los modelos sin reseñas muestran "Sin opiniones aún".'],
            ['back', 'Persistir la búsqueda entre Guía, Modelos y ficha', 'Tipo, tamaño, firmeza y presupuesto viajan en la URL o la sesión; hoy no están todos como filtros equivalentes.'],
            ['front', 'Tarjeta con precio por tamaño, vista rápida y selector de medida', 'Plantilla del listado del tema.'],
            ['front', 'Listado agrupado por línea, con su precio desde', 'Plantilla del listado del tema: un encabezado por línea con cantidad de modelos, precio desde y en qué se diferencia; con presupuesto, primero la línea más cercana. Los textos salen de los que rosen.cl ya publica para cada línea.'],
            ['front', 'Comparador agrupado, con lo igual resumido y encabezados fijos', 'Magento ya trae comparación de productos; el cambio es de presentación.'],
            ['pb', 'Franja de despacho y devoluciones sobre los resultados', 'Texto editable en un bloque CMS; su posición sobre la grilla es del tema.'],
            ['adm', 'Orden y nombre de los filtros', 'Atributos del catálogo y su configuración en Elasticsuite.']
        ],
        guia: [
            ['back', 'Consulta de modelos para la vista previa y las líneas', 'Resultados filtrados por tipo, tamaño, firmeza y presupuesto, con cantidad de modelos y precio "desde" por línea, sin recargar la página.'],
            ['back', 'Recomendador "Ayúdame a elegir"', 'Hoy deriva a un dominio externo y no se puede medir qué ocurre después. Las reglas del prototipo (seis preguntas, tres modelos) habría que construirlas dentro del sitio.'],
            ['back', 'Valoración y atributos de las tarjetas', 'Los mismos datos de Verificado y de catálogo que usan Modelos y la ficha.'],
            ['front', 'Panel de búsqueda de cuatro datos', 'Componente nuevo que arma la búsqueda y lleva a Modelos.'],
            ['front', 'Fila de otros tipos de cama y accesos a categorías', 'Enlaces a las categorías existentes.'],
            ['pb', 'Servicios, despacho y cambios y devoluciones', 'Bloques de contenido editables.'],
            ['pb', 'Ayudas (guía de compra, comparar, venta telefónica) y textos de apoyo', 'Contenido editable; su orden en la página es del tema.']
        ]
    };
    // Dónde está en la página cada elemento de DESARROLLO (mismo orden que las listas de arriba)
    const DEV_SEL = {
        pdp: [['.hy-ent'], ['.hy-pk-fp'], ['#verOpiniones'], ['[aria-label="Alternativas (desliza para ver más)"]', '#altT'], ['#complementos h2', '#complementos'], ['#medidas'],
              ['#puntos'], ['#comprar', '.ux-compra'], ['.ux-gal'], ['#secNav'], ['#complementos .hy-compl-add', '#complementos'], ['#fichaT'], ['#opiniones-t'], ['.hy-capas-sub', '#capasT'], ['.hy-devol', '#devoluciones'], ['#mini', '#galBajo']],
        lineas: [['#gAdapt', '#gVal'], ['#orden'], ['.ux-card .ux-est', '.ux-card'], ['.v-nav'], ['.ux-card .ux-precio', '.ux-card'], ['.hy-linea-g h2', '.hy-linea-g'], ['.ux-card .hy-acc-comp', '.ux-card .hy-comp', '.ux-card .ux-comparar'], ['#confianza'], ['#gLinea', '#rail']],
        guia: [['#fResumen'], ['#fAyuda'], ['#prevRoot'], ['#fBusqueda'], ['#fOtros'], ['#servT', '#servDespacho'], ['#ayudaT']]
    };
    const devTab = document.createElement('button');
    devTab.type = 'button'; devTab.className = 'nt-tab nt-tab-dev'; devTab.textContent = 'Desarrollo · ' + DESARROLLO[pagina].length; devTab.setAttribute('aria-controls', 'ntDev'); devTab.setAttribute('aria-expanded', 'false');
    const devPanel = document.createElement('aside');
    devPanel.className = 'nt-panel nt-dev'; devPanel.id = 'ntDev'; devPanel.hidden = true; devPanel.setAttribute('aria-labelledby', 'ntDevT');
    let devFiltro = '';
    function pintarDev() {
        const l = DESARROLLO[pagina], cuenta = k => l.filter(x => x[0] === k).length;
        devPanel.innerHTML = '<div class="nt-cab"><div><p class="nt-pag">' + NOMBRE + ' · ' + l.length + ' elementos</p><h2 id="ntDevT">Qué hay que desarrollar</h2></div><button type="button" class="nt-x" aria-label="Cerrar el panel de desarrollo">×</button></div>' +
            '<div class="nt-cuerpo">' +
            '<p class="nt-intro">Cada elemento de esta pantalla se hace en un lugar distinto. Basado en la revisión de rosen.cl del 6 de diciembre de 2026, sin acceso al administrador: lo que dice "por confirmar" hay que validarlo con el equipo técnico.</p>' +
            '<div class="nt-decs-b nt-dev-f" role="group" aria-label="Filtrar por quién lo construye"><button type="button" data-dev="" aria-pressed="' + !devFiltro + '">Todos ' + l.length + '</button>' +
                Object.keys(QUIEN).filter(cuenta).map(k => '<button type="button" data-dev="' + k + '" aria-pressed="' + (devFiltro === k) + '">' + CORTO[k] + ' ' + cuenta(k) + '</button>').join('') + '</div>' +
            (cuenta('back') ? '<p class="nt-dev-resumen"><strong>' + cuenta('back') + ' elementos son backend de Infracommerce.</strong> El resto lo resuelve el tema, el contenido o el administrador.</p>' : '') +
            '<ul class="nt-dev-lista">' + l.filter(x => !devFiltro || x[0] === devFiltro).map(x => '<li class="nt-dev-' + QUIEN[x[0]][1] + '" data-dv="DV' + (l.indexOf(x) + 1) + '"><span class="nt-dev-q"><span class="nt-chip nt-d nt-d-' + x[0] + '">DV' + (l.indexOf(x) + 1) + '</span>' + QUIEN[x[0]][0] + '</span><strong>' + x[1] + '</strong><p>' + x[2] + '</p></li>').join('') + '</ul></div>' +
            '<div class="nt-pie"><span class="nt-dev-pie">Visita guiada y capa de notas son solo del prototipo: no se desarrollan.</span></div>';
    }
    // Marcas DV1, DV2…: solo se ven mientras el panel de Desarrollo está abierto
    const capaDev = document.createElement('div'); capaDev.className = 'nt-capa'; capaDev.hidden = true; document.body.appendChild(capaDev);
    const marcasDev = DESARROLLO[pagina].map((x, i) => {
        const b = document.createElement('button'); b.type = 'button'; b.className = 'nt-m nt-d nt-d-' + x[0]; b.textContent = 'DV' + (i + 1); b.dataset.dv = 'DV' + (i + 1); b.hidden = true;
        b.setAttribute('aria-label', 'Desarrollo DV' + (i + 1) + ': ' + x[1] + ' (' + QUIEN[x[0]][0] + ')');
        capaDev.appendChild(b); return b;
    });
    const destinoDev = i => { for (const q of DEV_SEL[pagina][i] || []) { const el = [...document.querySelectorAll(q)].find(visible); if (el) return el; } return null; };
    let devPend = false;
    function colocarDev() {
        devPend = false;
        if (devPanel.hidden) return;
        const movil = innerWidth <= 640, libre = movil ? innerWidth : innerWidth - Math.min(400, innerWidth) - 8;   // el panel tapa la derecha (escritorio) o la parte baja (móvil)
        const usadas = [];
        // se calcula para todas, vean o no, para que el escalonado no cambie al desplazarse
        const pos = marcasDev.map((m, i) => {
            const el = destinoDev(i); if (!el) return null;
            const r = el.getBoundingClientRect(), w = m.offsetWidth || 40;
            let x = Math.min(Math.max(r.right - 30, 4), libre - w - 6); const y = r.top - 11;
            while (usadas.some(u => Math.abs(u[0] - x) < w + 4 && Math.abs(u[1] - y) < 28) && x > 4) x -= w + 6;
            x = Math.max(x, 4); usadas.push([x, y]); return [x, y];
        });
        marcasDev.forEach((m, i) => {
            const p = pos[i];
            if (!p || p[1] < -30 || p[1] > (movil ? innerHeight * 0.24 - 30 : innerHeight - 10)) { m.hidden = true; return; }
            m.hidden = false; m.style.transform = 'translate(' + Math.round(p[0]) + 'px,' + Math.round(p[1]) + 'px)';
        });
    }
    const pedirDev = () => { if (devPend || devPanel.hidden) return; devPend = true; requestAnimationFrame(colocarDev); setTimeout(() => { if (devPend) colocarDev(); }, 120); };
    addEventListener('scroll', pedirDev, { passive: true }); addEventListener('resize', pedirDev);
    new MutationObserver(muts => { if (muts.some(m => !capaDev.contains(m.target) && !devPanel.contains(m.target))) pedirDev(); }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'hidden', 'style'] });
    function resaltarDev(id) {
        marcasDev.forEach(m => m.classList.toggle('nt-activa', m.dataset.dv === id));
        devPanel.querySelectorAll('[data-dv]').forEach(li => li.classList.toggle('nt-dev-sel', li.dataset.dv === id));
    }
    function irADev(id, desdeMarca) {
        const i = +id.slice(2) - 1, el = destinoDev(i); resaltarDev(id);
        if (desdeMarca) { devFiltro = ''; pintarDev(); resaltarDev(id); const li = devPanel.querySelector('[data-dv="' + id + '"]'); if (li) li.scrollIntoView({ block: 'center', behavior: suave() }); }
        else if (el && getComputedStyle(el).position !== 'fixed') {
            const r = el.getBoundingClientRect(), tope = innerWidth <= 640 ? 70 : 110;
            if (r.top < tope - 20 || r.top > innerHeight * (innerWidth <= 640 ? 0.2 : 0.6)) scrollBy({ top: r.top - tope, behavior: suave() });
        }
        pedirDev();
    }
    capaDev.addEventListener('click', ev => { const m = ev.target.closest('.nt-m'); if (m) irADev(m.dataset.dv, true); });
    function abrirDev() { if (abierta) cerrarPanel(); pintarDev(); devPanel.hidden = false; capa.hidden = true; capaDev.hidden = false; devTab.hidden = true; tab.hidden = true; pedirDev(); devTab.setAttribute('aria-expanded', 'true'); document.body.classList.add('nt-panel-abierto'); devPanel.querySelector('.nt-x').focus(); }
    cerrarDevFn = () => { if (!devPanel.hidden) { devPanel.hidden = true; capaDev.hidden = true; capa.hidden = !activa; if (activa) pedir(); devTab.hidden = false; tab.hidden = false; devTab.setAttribute('aria-expanded', 'false'); } };
    function cerrarDev() { devPanel.hidden = true; capaDev.hidden = true; capa.hidden = !activa; if (activa) pedir(); devTab.hidden = false; tab.hidden = false; devTab.setAttribute('aria-expanded', 'false'); document.body.classList.remove('nt-panel-abierto'); devTab.focus(); }
    window.__devTab = devTab;
    devTab.addEventListener('click', abrirDev);
    devPanel.addEventListener('click', ev => {
        if (ev.target.closest('.nt-x')) { cerrarDev(); return; }
        const li = ev.target.closest('[data-dv]'); if (li && !ev.target.closest('button')) { irADev(li.dataset.dv, false); return; }
        const f = ev.target.closest('[data-dev]'); if (f) { devFiltro = f.dataset.dev; pintarDev(); const b = devPanel.querySelector('[data-dev="' + devFiltro + '"]'); if (b) b.focus(); }
    });
    document.addEventListener('keydown', ev => { if (ev.key === 'Escape' && !devPanel.hidden) cerrarDev(); });
    tab.addEventListener('click', () => { if (!devPanel.hidden) cerrarDev(); });
    document.body.appendChild(devTab); document.body.appendChild(devPanel);
    if (new URLSearchParams(location.search).get('desarrollo') === '1') setTimeout(abrirDev, 400);

    // ---- Inicio: ?notas=1 abre la lista, ?notas=G3 abre esa nota; si no, se recuerda si estaban activas ----
    const p = new URLSearchParams(location.search).get('notas');
    const pedida = p && notas.find(n => n.id.toLowerCase() === p.toLowerCase());
    if (pedida) { encender(false); setTimeout(() => abrirNota(pedida.id, true), 300); }
    else if (p === '1') encender(true);
    else if (p === '0') apagar();
    else if (leer()) encender(false);
    else pintarTab();
})();
