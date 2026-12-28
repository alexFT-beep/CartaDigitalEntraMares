/**
 * Datos de la carta digital de ENTRE MARES – Cevichería & Sushi Bar
 *
 * Estructura esperada por categoría:
 * {
 *   id: "identificador-unico",
 *   nombre: "NOMBRE DE LA CATEGORÍA",
 *   platos: [
 *     {
 *       id: "id-del-plato",
 *       nombre: "Nombre exacto del plato",
 *       descripcion: "Descripción opcional (omitir o dejar vacío si no existe)",
 *       precio: 0.00, // Precio numérico en soles si no tiene variantes (null = pendiente por configurar)
 *       imagen: "",   // URL o ruta relativa de la foto real (dejar vacío "" si aún no tiene foto)
 *       imagenAjuste: "cover", // Opcional: "contain" para imágenes con fondo transparente
 *       // variantes: [ // SOLO incluir si el plato real tiene tamaños o variantes
 *       //   { nombre: "Personal", precio: 25.00, imagen: "" },
 *       //   { nombre: "Fuente", precio: 45.00, imagen: "" }
 *       // ]
 *     }
 *   ]
 * }
 *
 * NOTA: Los precios de las bebidas están en `null` (pendientes de configuración).
 * Reemplaza `null` por el precio numérico en soles (ej. 8.00) cuando lo definas.
 */
window.ENTRE_MARES_MENU = [
  {
    id: "agua-y-gaseosas",
    nombre: "Agua y Gaseosas",
    platos: [
      {
        id: "agua-mineral",
        nombre: "Agua Mineral",
        precio: null, // PENDIENTE: asignar precio real en soles
        imagen: "assets_bebidas/01_agua_cielo.webp",
        imagenAjuste: "contain"
      },
      {
        id: "inca-kola",
        nombre: "Inca Kola",
        precio: null, // PENDIENTE: asignar precio real en soles
        imagen: "assets_bebidas/02_inca_kola.webp",
        imagenAjuste: "contain"
      },
      {
        id: "coca-cola",
        nombre: "Coca Cola",
        precio: null, // PENDIENTE: asignar precio real en soles
        imagen: "assets_bebidas/03_coca_cola.webp",
        imagenAjuste: "contain"
      }
    ]
  },
  {
    id: "cervezas",
    nombre: "Cervezas",
    platos: [
      {
        id: "pilsen-callao",
        nombre: "Pilsen Callao",
        precio: null, // PENDIENTE: asignar precio real en soles
        imagen: "assets_bebidas/04_cerveza_pilsen_callao.webp",
        imagenAjuste: "contain"
      },
      {
        id: "cusquena-dorada",
        nombre: "Cusqueña Dorada",
        precio: null, // PENDIENTE: asignar precio real en soles
        imagen: "assets_bebidas/05_cerveza_cusquena_dorada.webp",
        imagenAjuste: "contain"
      },
      {
        id: "cusquena-trigo",
        nombre: "Cusqueña de Trigo",
        precio: null, // PENDIENTE: asignar precio real en soles
        imagen: "assets_bebidas/06_cerveza_cusquena_trigo.webp",
        imagenAjuste: "contain"
      },
      {
        id: "cusquena-negra",
        nombre: "Cusqueña Negra",
        precio: null, // PENDIENTE: asignar precio real en soles
        imagen: "assets_bebidas/07_cerveza_cusquena_negra.webp",
        imagenAjuste: "contain"
      }
    ]
  },
  {
    id: "cocteles",
    nombre: "Cócteles",
    platos: [
      {
        id: "pisco-sour",
        nombre: "Pisco Sour",
        imagen: "assets_bebidas/08_pisco_sour.webp",
        imagenAjuste: "contain",
        variantes: [
          {
            nombre: "Clásico",
            precio: null, // PENDIENTE: asignar precio real en soles
            imagen: "assets_bebidas/08_pisco_sour.webp"
          },
          {
            nombre: "De Maracuyá",
            precio: null, // PENDIENTE: asignar precio real en soles
            imagen: "assets_bebidas/09_maracuya_sour.webp"
          }
        ]
      },
      {
        id: "mojito-de-maracuya",
        nombre: "Mojito de Maracuyá",
        precio: null, // PENDIENTE: asignar precio real en soles
        imagen: "assets_bebidas/10_mojito_de_maracuya.webp",
        imagenAjuste: "contain"
      }
    ]
  }
];
