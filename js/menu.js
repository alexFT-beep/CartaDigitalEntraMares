/**
 * Datos de la carta digital de ENTRE MARES – Cevichería & Sushi Bar
 * Cargados a partir de assets/relacion_imagenes_platos.json sin inventar
 * descripciones ni ingredientes que no figuran en la carta oficial.
 *
 * Nota sobre imágenes compartidas (ambigüedad indicada en el JSON):
 * - imagen_01_sanguchito_furai.webp se comparte entre Sanguchito furai de pollo
 *   y Sanguchito furai de salmón hasta confirmación visual.
 * - imagen_02_arroz_con_mariscos.webp se comparte entre Arroz con mariscos graneado
 *   y Arroz con mariscos cremoso hasta confirmación visual.
 */
window.ENTRE_MARES_MENU = [
  {
    id: "platos-especiales",
    nombre: "Platos especiales",
    platos: [
      {
        id: "sanguchito-furai-de-pollo",
        nombre: "Sanguchito furai de pollo",
        descripcion:
          "Relleno de pollo salteado en salsa de ostión, láminas de palta, salsa de tomate, aros de cebolla crispy y queso Philadelphia",
        precio: 45,
        imagen: "assets/imagen_01_sanguchito_furai.webp"
      },
      {
        id: "sanguchito-furai-de-salmon",
        nombre: "Sanguchito furai de salmón",
        descripcion:
          "Relleno de salmón ahumado, láminas de palta, salsa casera y queso Philadelphia",
        precio: 50,
        imagen: "assets/imagen_01_sanguchito_furai.webp"
      },
      {
        id: "spaghetti-frutos-del-mar",
        nombre: "Spaghetti frutos del mar",
        descripcion: "Mariscos flameados al vino blanco en crema de ají amarillo",
        precio: 45,
        imagen: "assets/imagen_05_spaghetti_frutos_del_mar.webp"
      }
    ]
  },
  {
    id: "ceviches",
    nombre: "Ceviches",
    platos: [
      {
        id: "ceviche-de-pescado",
        nombre: "Ceviche de pescado",
        descripcion: "",
        imagen: "assets/imagen_03_ceviche_de_pescado.webp",
        variantes: [
          { nombre: "Personal", precio: 40 },
          { nombre: "Fuente", precio: 75 }
        ]
      }
    ]
  },
  {
    id: "arroces",
    nombre: "Arroces",
    platos: [
      {
        id: "arroz-con-mariscos-graneado",
        nombre: "Arroz con mariscos graneado",
        descripcion: "",
        imagen: "assets/imagen_02_arroz_con_mariscos.webp",
        variantes: [
          { nombre: "Personal", precio: 40 },
          { nombre: "Fuente", precio: 80 }
        ]
      },
      {
        id: "arroz-con-mariscos-cremoso",
        nombre: "Arroz con mariscos cremoso",
        descripcion: "",
        imagen: "assets/imagen_02_arroz_con_mariscos.webp",
        variantes: [
          { nombre: "Personal", precio: 45 },
          { nombre: "Fuente", precio: 90 }
        ]
      }
    ]
  },
  {
    id: "sopas",
    nombre: "Sopas",
    platos: [
      {
        id: "chilcano-sopa",
        nombre: "Chilcano",
        descripcion: "",
        precio: 13,
        imagen: "assets/imagen_04_chilcano.webp"
      }
    ]
  },
  {
    id: "makis-flameados",
    nombre: "Makis flameados",
    platos: [
      {
        id: "sakura-maki",
        nombre: "Sakura maki",
        descripcion:
          "Relleno con langostino al panko, palta y queso crema, cubierto con láminas de mango flameadas con azúcar moreno bañadas con almíbar de maracuyá",
        precio: 30,
        imagen: "assets/imagen_06_sakura_maki.webp"
      }
    ]
  },
  {
    id: "makis-fritos",
    nombre: "Makis fritos",
    platos: [
      {
        id: "saiyajin-maki",
        nombre: "Saiyajin maki",
        descripcion:
          "Relleno con sakana furai, queso crema, palta arrebozada en tempura y cubierto con salsa saiyajin y aros de cebolla crispy",
        precio: 33,
        imagen: "assets/imagen_07_saiyajin_maki.webp"
      }
    ]
  }
];
