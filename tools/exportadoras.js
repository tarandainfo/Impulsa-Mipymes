// ==========================================
// EXPORTADORAS.JS
// ==========================================
// Arma exportadoras-2026.html a partir de js/exportadoras-data.js.
// Lo llama tools/generar-seo.js (no hace falta correrlo solo, pero se puede:
//   node tools/exportadoras.js ).
// La cabecera y el pie se copian de index.html, así que siempre quedan iguales.
// ==========================================
const fs = require("fs");
const path = require("path");

const RAIZ = path.resolve(__dirname, "..");
const SITIO = "https://www.impulsamipymes.com.py";
const SALIDA = "exportadoras-2026.html";

function esc(t) { return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }

function entre(html, ini, fin) {
    const a = html.indexOf(ini);
    const b = html.indexOf(fin, a);
    if (a < 0 || b < 0) throw new Error("No encontré " + ini + " en index.html");
    return html.slice(a, b + fin.length);
}

function generar() {
    delete require.cache[require.resolve("../js/exportadoras-data.js")];
    const D = require("../js/exportadoras-data.js");
    const index = fs.readFileSync(path.join(RAIZ, "index.html"), "utf8");

    // Cabecera y pie de index.html, con los enlaces internos apuntando a la portada
    let header = entre(index, '<header class="header">', "</header>");
    let footer = entre(index, '<footer class="footer">', "</footer>");
    const arreglar = function (h) {
        return h
            .replace(/<a href="#directorio"[^>]*>[^<]*<\/a>\s*/g, "")
            .replace(/href="#([a-z]+)"/g, 'href="./#$1"')
            .replace('<a href="./exportadoras-2026.html">', '<a href="./exportadoras-2026.html" aria-current="page">');
    };
    header = arreglar(header);
    footer = arreglar(footer);

    const url = SITIO + "/" + SALIDA;
    const titulo = D.nombre + ": premiación y ganadores | Impulsa Mipymes";
    const desc = "Resumen de la premiación " + D.nombre + " (" + D.fechaTexto.toLowerCase() + ", " + D.lugar + ") y la lista de ganadores por categoría.";
    const og = SITIO + "/assets/exportadoras/og-exportadoras.jpg";

    const pm = D.premioMayor;
    const ESTRELLA = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.8l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 16.8l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 2.8z"/></svg>';

    const cats = D.categorias.map(function (c) {
        const colDato = c.id === "volumen" ? "Monto exportado" : (c.id === "diversificacion" ? "Destinos" : "Detalle");
        const filas = c.ganadores.map(function (g, i) {
            return '<tr' + (c.ranking && i === 0 ? ' class="p1"' : "") + '><td>' + (c.ranking ? (i + 1) + '.º' : "Ganador") + '</td><td>' + esc(g.nombre) + '</td><td class="d">' + esc(g.dato || "") + '</td></tr>';
        }).join("");
        return '<div class="exp-cat" id="' + esc(c.id) + '"><h3>' + esc(c.titulo) + '<small>' + esc(c.criterio) + '</small></h3><div class="exp-tabla"><table><thead><tr><th>' + (c.ranking ? "Puesto" : "Premio") + '</th><th>Empresa</th><th>' + colDato + '</th></tr></thead><tbody>' + filas + '</tbody></table></div></div>';
    }).join("\n");

    const fotos = D.fotos.map(function (f, i) {
        return '<figure class="exp-foto"><button type="button" class="exp-foto-b" aria-label="Ampliar foto: ' + esc(f.pie) + '"><img src="./assets/exportadoras/' + esc(f.archivo) + '" alt="' + esc(f.alt) + '" loading="lazy" decoding="async" width="900" height="1350"></button><figcaption>Fig. ' + (i + 1) + ' · ' + esc(f.pie) + '</figcaption></figure>';
    }).join("\n");

    const jsonld = {
        "@context": "https://schema.org",
        "@type": "Event",
        name: D.nombre,
        startDate: D.fechaISO,
        eventStatus: "https://schema.org/EventScheduled",
        eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
        location: { "@type": "Place", name: D.lugar, address: { "@type": "PostalAddress", addressCountry: "PY" } },
        organizer: [{ "@type": "Organization", name: "Infonegocios", url: "https://infonegocios.com.py/" }, { "@type": "GovernmentOrganization", name: "Ministerio de Industria y Comercio (MIC)" }],
        image: og,
        description: desc,
        url: url
    };

    return `<!DOCTYPE html>
<!-- GENERADO por tools/exportadoras.js a partir de js/exportadoras-data.js. No editar a mano: se pisa en la próxima corrida. -->
<html lang="es-PY" data-tema="dk">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <script src="./js/theme-init.js?v=20261008-claro-oscuro"></script>

    <title>${esc(titulo)}</title>
    <meta name="description" content="${esc(desc)}">
    <meta name="robots" content="index, follow, max-image-preview:large">
    <link rel="canonical" href="${url}">
    <meta name="author" content="Infonegocios">

    <link rel="icon" href="./favicon.ico" sizes="any">
    <link rel="icon" type="image/png" sizes="32x32" href="./assets/favicon/favicon-32x32.png">
    <link rel="apple-touch-icon" sizes="180x180" href="./assets/favicon/apple-touch-icon.png">
    <link rel="manifest" href="./site.webmanifest">
    <meta name="theme-color" content="#F5F6F8" media="(prefers-color-scheme: light)">
    <meta name="theme-color" content="#060A1C" media="(prefers-color-scheme: dark)">

    <meta property="og:type" content="article">
    <meta property="og:site_name" content="Impulsa Mipymes">
    <meta property="og:locale" content="es_PY">
    <meta property="og:url" content="${url}">
    <meta property="og:title" content="${esc(titulo)}">
    <meta property="og:description" content="${esc(desc)}">
    <meta property="og:image" content="${og}">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${esc(titulo)}">
    <meta name="twitter:description" content="${esc(desc)}">
    <meta name="twitter:image" content="${og}">

    <script type="application/ld+json">${JSON.stringify(jsonld)}</script>

    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&display=swap">
    <link rel="stylesheet" href="./css/styles.css?v=20261124-tope">
    <link rel="stylesheet" href="./css/exportadoras.css?v=20261212-exp4">
</head>

<body class="exp-pagina">

    ${header}

    <main>

        <div class="exp-banda"><div class="exp-w exp-banda-in"><img src="./assets/exportadoras/logo-exportadoras-blanco.png" alt="${esc(D.nombre)}" width="1590" height="387"><span>Informe de premiación · 4 dic. 2026</span></div></div>

        <div class="exp-w exp-cab">
            <p class="exp-k">Evento realizado</p>
            <h1>${esc(D.nombre)}: reconocimiento a las empresas que hicieron del mundo su mercado</h1>
            <p class="exp-sub">${esc(D.organizan)} distinguieron a las mipymes paraguayas con mejor desempeño exportador de 2026.</p>
            <div class="exp-ficha">
                <div><b>Fecha</b><span><time datetime="${D.fechaISO}">${esc(D.fechaTexto)}</time></span></div>
                <div><b>Lugar</b><span>${esc(D.lugar)}</span></div>
                <div><b>Organizan</b><span>Infonegocios · MIC</span></div>
                <div><b>Fuentes de datos</b><span>VUE · Rediex · Viceministerio de Mipymes</span></div>
            </div>
        </div>

        <div class="exp-w">
            <aside class="exp-mayor" aria-labelledby="exp-mayor-t">
                <div class="exp-mayor-a">
                    <span class="exp-estrella" aria-hidden="true">${ESTRELLA}</span>
                    <em>Premio mayor</em>
                    <h2 id="exp-mayor-t">${esc(pm.titulo)}</h2>
                    <div class="exp-mayor-nom">${esc(pm.ganador)}</div>
                </div>
                <div class="exp-mayor-b">
                    <div><b>USD 1.523.439</b><span>exportados entre enero y octubre de 2026</span></div>
                    <div><b>+112 %</b><span>frente a 2025</span></div>
                </div>
            </aside>
        </div>

        <section id="resumen" class="exp-seccion">
            <div class="exp-w">
                <h2 class="exp-sec">Resumen del evento</h2>
                <div class="exp-res">
                    <div class="exp-cuerpo">
                        <p>Con el objetivo de reconocer a las empresas que lograron abrirse camino en el comercio exterior, Infonegocios, en conjunto con el Ministerio de Industria y Comercio (MIC), realizó la premiación Mipymes Exportadoras 2026. La ceremonia tuvo lugar el ${esc(D.fechaTexto.toLowerCase())} en el ${esc(D.lugar)}.</p>
                        <p>La jornada reunió a empresarios, autoridades y referentes del sector exportador, y puso en valor la capacidad de las empresas nacionales para generar negocios más allá de las fronteras, diversificar sus mercados y posicionar la producción paraguaya en el exterior. Se entregaron siete reconocimientos, definidos a partir de registros de la Ventanilla Única de Exportación (VUE), de Rediex y de relevamientos del Viceministerio de Mipymes, considerando el desempeño exportador entre enero y octubre de 2026.</p>
                        <p>Para el viceministro, las empresas que exportan registran un crecimiento superior al de las que concentran sus operaciones en el mercado interno, porque acceden a mercados más amplios y concretan operaciones de mayor valor. De cara a 2027, el MIC busca ampliar estas oportunidades con el comercio electrónico transfronterizo, avanzando primero con Argentina y luego con Brasil, para que las mipymes vendan desde sus propios sitios web a consumidores de los países vecinos.</p>
                    </div>
                    <blockquote>
                        Vimos casos premiados en donde microempresas están inclusive vendiendo en más de cuatro, cinco, seis mercados internacionales. Entonces, esto indica que no es imposible.
                        <cite>Gustavo Giménez, viceministro de Mipymes</cite>
                    </blockquote>
                </div>
                <div class="exp-kpis">
                    <div><b>98 %</b><span>del tejido empresarial paraguayo son mipymes, pero pocas exportan</span></div>
                    <div><b>14</b><span>mercados alcanzó la empresa más diversificada</span></div>
                    <div><b>USD 4,4 M</b><span>exportaron en conjunto las tres primeras en volumen</span></div>
                </div>
            </div>
        </section>

        <section id="ganadores" class="exp-seccion exp-sin-tope">
            <div class="exp-w">
                <h2 class="exp-sec">Categorías y ganadores</h2>
${cats}
            </div>
        </section>

        <section id="imagenes" class="exp-seccion exp-sin-tope">
            <div class="exp-w">
                <h2 class="exp-sec">Registro fotográfico</h2>
                <div class="exp-figs">
${fotos}
                </div>
            </div>
        </section>

        <div class="exp-pie"><div class="exp-w exp-pie-in">
            <span>Fuente: nota de Infonegocios sobre la premiación.</span>
            <span class="exp-pie-bt"><a class="exp-btn exp-btn-sec" href="./#participar">Sumate a Impulsa Mipymes</a><a class="exp-btn" href="${esc(D.notaUrl)}" target="_blank" rel="noopener">Leer la nota completa</a></span>
        </div></div>

    </main>

    <dialog class="exp-visor" id="exp-visor" aria-label="Foto ampliada"><button type="button" class="exp-visor-x" aria-label="Cerrar">×</button><img alt=""><p></p></dialog>

    ${footer}

    <script>(function(){
var b=document.getElementById("footer-subir");if(b)b.addEventListener("click",function(){window.scrollTo({top:0,behavior:"smooth"});});
var v=document.getElementById("exp-visor");if(!v||!v.showModal)return;
var im=v.querySelector("img"),pie=v.querySelector("p");
document.querySelectorAll(".exp-foto-b").forEach(function(x){x.addEventListener("click",function(){var f=x.closest("figure");im.src=x.querySelector("img").src;im.alt=x.querySelector("img").alt;pie.textContent=f.querySelector("figcaption").textContent;v.showModal();});});
v.addEventListener("click",function(e){if(e.target===v||e.target.classList.contains("exp-visor-x"))v.close();});
})();</script>
    <script src="./js/config.js?v=20260811-15" defer></script>
    <script src="./js/theme.js?v=20260828-17" defer></script>
</body>

</html>
`;
}

function escribir() {
    fs.writeFileSync(path.join(RAIZ, SALIDA), generar(), "utf8");
    console.log("exportadoras-2026.html actualizada.");
}

module.exports = { escribir, SALIDA, SITIO };
if (require.main === module) escribir();
