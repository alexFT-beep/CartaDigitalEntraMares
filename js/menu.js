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
 *       precio: 0.00, // Precio numérico en soles si no tiene variantes
 *       imagen: "",   // URL de la foto real (dejar vacío "" si aún no tiene foto)
 *       // variantes: [ // SOLO incluir si el plato real tiene tamaños o variantes
 *       //   { nombre: "Personal", precio: 25.00 },
 *       //   { nombre: "Fuente", precio: 45.00 }
 *       // ]
 *     }
 *   ]
 * }
 *
 * Actualmente sin platos cargados hasta recibir la carta oficial.
 */
window.ENTRE_MARES_MENU = [];
