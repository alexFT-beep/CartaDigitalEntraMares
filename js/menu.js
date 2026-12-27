/**
 * Datos de la carta digital de ENTRE MARES – Cevichería & Sushi Bar
 * 7 platos únicos (1 imagen WebP exclusiva por plato, sin duplicados),
 * organizados a partir de assets/relacion_imagenes_platos.json.
 */
window.ENTRE_MARES_MENU = [
  {
    id: "platos-especiales",
    nombre: "Platos especiales",
    platos: [
      {
        id: "sanguchito-furai",
        nombre: "Sanguchito furai",
        descripcion:
          "Elige tu variante: de pollo (salsa de ostión, palta, salsa de tomate, cebolla crispy y queso Philadelphia) o de salmón ahumado (palta, salsa casera y queso Philadelphia).",
        imagen: "assets/imagen_01_sanguchito_furai.webp",
        variantes: [
          { nombre: "De pollo", precio: 45 },
          { nombre: "De salmón", precio: 50 }
        ]
      },
      {
        id: "spaghetti-frutos-del-mar",
        nombre: "Spaghetti frutos del mar",
        descripcion: "Mariscos flameados al vino blanco en crema de ají amarillo.",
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
        id: "arroz-con-mariscos",
        nombre: "Arroz con mariscos",
        descripcion: "",
        imagen: "assets/imagen_02_arroz_con_mariscos.webp",
        variantes: [
          { nombre: "Graneado · Personal", precio: 40 },
          { nombre: "Graneado · Fuente", precio: 80 },
          { nombre: "Cremoso · Personal", precio: 45 },
          { nombre: "Cremoso · Fuente", precio: 90 }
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
          "Relleno con langostino al panko, palta y queso crema, cubierto con láminas de mango flameadas con azúcar moreno bañadas con almíbar de maracuyá.",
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
          "Relleno con sakana furai, queso crema, palta arrebozada en tempura y cubierto con salsa saiyajin y aros de cebolla crispy.",
        precio: 33,
        imagen: "assets/imagen_07_saiyajin_maki.webp"
      }
    ]
  }
];
