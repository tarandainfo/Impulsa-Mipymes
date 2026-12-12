// ==========================================
// EXPORTADORAS-DATA.JS
// ==========================================
//
// Datos de la página "Mipymes Exportadoras 2026" (exportadoras-2026.html).
// Es lo ÚNICO que hay que tocar para corregir un nombre, sumar una foto o
// agregar un ganador. Después corré:
//
//     node tools/generar-seo.js
//
// (regenera exportadoras-2026.html y el sitemap) y subí los cambios.
//
// Las fotos van en assets/exportadoras/. "foto" es opcional.
// "ganadores" va en orden: el primero es el 1.º puesto (si "ranking" es true).
// ==========================================

const EXPORTADORAS = {

    nombre: "Mipymes Exportadoras 2026",
    fechaTexto: "Viernes 4 de diciembre de 2026",
    fechaISO: "2026-12-04",
    lugar: "Club Internacional de Tenis (CIT)",
    organizan: "Infonegocios y el Ministerio de Industria y Comercio (MIC)",
    notaUrl: "https://infonegocios.com.py/nota-principal/mipymes-exportadoras-2026-un-reconocimiento-a-las-empresas-que-hicieron-del-mundo-su-mercado",

    // Premio mayor
    premioMayor: {
        titulo: "Liderazgo Exportación Mipyme 2026",
        ganador: "Hybel S.A.",
        detalle: "Exportó USD 1.523.439 entre enero y octubre de 2026, un 112 % más que en 2025."
    },

    categorias: [
        {
            id: "volumen",
            titulo: "Volumen de exportación",
            criterio: "Monto exportado entre enero y octubre de 2026.",
            ranking: true,
            ganadores: [
                { nombre: "Hybel S.A.", dato: "USD 1.523.439", valor: 1523439 },
                { nombre: "Silo Meyer S.R.L.", dato: "USD 1.521.825", valor: 1521825 },
                { nombre: "Overland S.A.", dato: "USD 1.433.750", valor: 1433750 }
            ]
        },
        {
            id: "diversificacion",
            titulo: "Diversificación de mercados",
            criterio: "Cantidad de países de destino durante 2026.",
            ranking: true,
            ganadores: [
                { nombre: "Tomahawk Trading S.A.", dato: "14 destinos", valor: 14 },
                { nombre: "Enagic PY E.A.S.", dato: "8 destinos", valor: 8 },
                { nombre: "Chacoexport S.A.", dato: "7 destinos", valor: 7 }
            ]
        },
        {
            id: "nuevos-productos",
            titulo: "Nuevos productos",
            criterio: "Empresas que llevaron un producto a nuevos destinos en 2026.",
            ranking: false,
            ganadores: [
                { nombre: "Aceros del Oriente S.A.", dato: "Palanquillas de hierro a Bolivia" },
                { nombre: "Ennar S.A.", dato: "Conductores de aluminio a Guyana" },
                { nombre: "Oils Trader Paraguay S.A.", dato: "Aceite y lecitina de soja a Jordania, Libia y Ecuador" }
            ]
        },
        {
            id: "simplificada",
            titulo: "Exportación Simplificada",
            criterio: "Usuaria más activa del programa Exporta Fácil.",
            ranking: false,
            ganadores: [
                { nombre: "María Sonia Gauto Báez", dato: "Independiente · 38 despachos entre 2023 y 2026" }
            ]
        },
        {
            id: "autoctonos",
            titulo: "Productos Autóctonos",
            criterio: "Exportadora de productos ligados a la identidad paraguaya.",
            ranking: false,
            ganadores: [
                { nombre: "Jennifer Snider", dato: "Emperatriz · yerba mate" }
            ]
        }
    ],

    fotos: [
        { archivo: "simplificada.jpg", alt: "Entrega del Premio a la Exportación Simplificada", pie: "Premio a la Exportación Simplificada" },
        { archivo: "autoctonos.jpg", alt: "Entrega del Premio Productos Autóctonos", pie: "Premio Productos Autóctonos" },
        { archivo: "liderazgo.jpg", alt: "Entrega del trofeo Liderazgo Exportación Mipyme 2026", pie: "Trofeo Liderazgo Exportación Mipyme 2026" }
    ]
};

if (typeof module !== "undefined" && module.exports) module.exports = EXPORTADORAS;
