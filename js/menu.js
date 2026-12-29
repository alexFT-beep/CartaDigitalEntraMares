/**
 * Datos de la carta digital de ENTRE MARES – Cevichería & Sushi Bar
 * 17 platos únicos (1 imagen WebP exclusiva por plato, sin duplicados),
 * combinando Tanda 1 y Tanda 2 desde assets/relacion_imagenes_platos*.json,
 * más categorías de bebidas desde feature/bebidas.
 */
window.ENTRE_MARES_MENU = [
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
      },
      {
        id: "ceviche-endiablado",
        nombre: "Ceviche endiablado",
        descripcion: "Ceviche de pescado con crema de rocoto y ají limo.",
        imagen: "assets/imagen_08_ceviche_endiablado.webp",
        variantes: [
          { nombre: "Personal", precio: 45 },
          { nombre: "Fuente", precio: 85 }
        ]
      },
      {
        id: "leche-de-tigre",
        nombre: "Leche de tigre",
        descripcion: "",
        precio: 22,
        imagen: "assets/imagen_09_leche_de_tigre.webp"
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
      },
      {
        id: "chaufa-de-mariscos",
        nombre: "Chaufa de mariscos",
        descripcion: "",
        imagen: "assets/imagen_10_chaufa_de_mariscos.webp",
        variantes: [
          { nombre: "Personal", precio: 45 },
          { nombre: "Fuente", precio: 90 }
        ]
      }
    ]
  },
  {
    id: "chicharrones",
    nombre: "Chicharrones",
    platos: [
      {
        id: "chicharron-mixto",
        nombre: "Chicharrón mixto",
        descripcion: "Langostino, concha abanico y pota.",
        imagen: "assets/imagen_11_chicharron_mixto.webp",
        variantes: [
          { nombre: "Personal", precio: 50 },
          { nombre: "Fuente", precio: 90 }
        ]
      }
    ]
  },
  {
    id: "pescado",
    nombre: "Pescado",
    platos: [
      {
        id: "filete-de-pescado-frito",
        nombre: "Filete de pescado frito",
        descripcion: "",
        precio: 35,
        imagen: "assets/imagen_13_filete_de_pescado_frito.webp"
      }
    ]
  },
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
      },
      {
        id: "finger-fried",
        nombre: "Finger fried",
        descripcion: "8 a 10 uds. de langostinos rebozados al panko acompañados con papas fritas.",
        precio: 45,
        imagen: "assets/imagen_12_finger_fried.webp"
      }
    ]
  },
  {
    id: "aves-y-carnes",
    nombre: "Aves & carnes",
    platos: [
      {
        id: "mostrito",
        nombre: "Mostrito",
        descripcion: "Chaufa, pollo frito y papas.",
        precio: 27,
        imagen: "assets/imagen_14_mostrito.webp"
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
    id: "makis-clasico",
    nombre: "Makis clásico",
    platos: [
      {
        id: "acevichado-maki",
        nombre: "Acevichado maki",
        descripcion:
          "Relleno con palta y sakana furai cubierto con finas láminas de pescado bañada en leche de tigre y salsa acevichada.",
        precio: 29,
        imagen: "assets/imagen_15_acevichado_maki.webp"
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
      },
      {
        id: "california-maki",
        nombre: "California maki",
        descripcion:
          "Relleno con pescado empanizado, salmón, palta y queso filadelfia, bañado con furikake y un mix de ajonjolís.",
        precio: 30,
        imagen: "assets/imagen_16_california_maki.webp"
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
      },
      {
        id: "furai-maki",
        nombre: "Furai maki",
        descripcion:
          "Relleno con langostino al panko, queso crema y palta (arrebozado frito).",
        precio: 32,
        imagen: "assets/imagen_17_furai_maki.webp"
      }
    ]
  },
  {
    id: "agua-y-gaseosas",
    nombre: "Agua y Gaseosas",
    platos: [
      {
        id: "agua-mineral",
        nombre: "Agua Mineral",
        descripcion: "600 ml",
        precio: 4.00,
        imagen: "assets_bebidas/01_agua_cielo.webp",
        imagenAjuste: "contain"
      },
      {
        id: "inca-kola",
        nombre: "Inca Kola",
        imagen: "assets_bebidas/02_inca_kola.webp",
        imagenAjuste: "contain",
        variantes: [
          { nombre: "600 ml", precio: 6.00 },
          { nombre: "1 L", precio: 10.00 },
          { nombre: "1.5 L", precio: 13.00 }
        ]
      },
      {
        id: "coca-cola",
        nombre: "Coca Cola",
        imagen: "assets_bebidas/03_coca_cola.webp",
        imagenAjuste: "contain",
        variantes: [
          { nombre: "600 ml", precio: 6.00 },
          { nombre: "1 L", precio: 10.00 },
          { nombre: "1.5 L", precio: 13.00 }
        ]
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
        precio: 10.00,
        imagen: "assets_bebidas/04_cerveza_pilsen_callao.webp",
        imagenAjuste: "contain"
      },
      {
        id: "cusquena-dorada",
        nombre: "Cusqueña Dorada",
        precio: 12.00,
        imagen: "assets_bebidas/05_cerveza_cusquena_dorada.webp",
        imagenAjuste: "contain"
      },
      {
        id: "cusquena-trigo",
        nombre: "Cusqueña de Trigo",
        precio: 12.00,
        imagen: "assets_bebidas/06_cerveza_cusquena_trigo.webp",
        imagenAjuste: "contain"
      },
      {
        id: "cusquena-negra",
        nombre: "Cusqueña Negra",
        precio: 12.00,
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
            nombre: "Limón",
            precio: 18.00,
            imagen: "assets_bebidas/08_pisco_sour.webp"
          },
          {
            nombre: "Maracuyá",
            precio: 18.00,
            imagen: "assets_bebidas/09_maracuya_sour.webp"
          }
        ]
      },
      {
        id: "mojito",
        nombre: "Mojito",
        imagen: "assets_bebidas/12_mojito_de_maracuya_dos_vasos.webp",
        imagenAjuste: "contain",
        variantes: [
          {
            nombre: "Maracuyá",
            precio: 18.00,
            imagen: "assets_bebidas/12_mojito_de_maracuya_dos_vasos.webp"
          },
          {
            nombre: "Clásico (Limón)",
            precio: null, // PENDIENTE: confirmar precio en soles
            imagen: "assets_bebidas/11_mojito_clasico.webp"
          },
          {
            nombre: "Fresa",
            precio: null, // PENDIENTE: confirmar precio en soles
            imagen: "assets_bebidas/13_mojito_de_fresa_dos_vasos.webp"
          },
          {
            nombre: "Carambola",
            precio: null, // PENDIENTE: confirmar precio en soles
            imagen: "assets_bebidas/14_mojito_de_carambola.webp"
          }
        ]
      },
      {
        id: "chilcano",
        nombre: "Chilcano",
        imagen: "assets_bebidas/16_chilcano_clasico.webp",
        imagenAjuste: "contain",
        variantes: [
          {
            nombre: "Clásico (Limón)",
            precio: null, // PENDIENTE: confirmar precio en soles
            imagen: "assets_bebidas/16_chilcano_clasico.webp"
          },
          {
            nombre: "Maracuyá",
            precio: null, // PENDIENTE: confirmar precio en soles
            imagen: "assets_bebidas/17_chilcano_de_maracuya.webp"
          },
          {
            nombre: "Fresa",
            precio: null, // PENDIENTE: confirmar precio en soles
            imagen: "assets_bebidas/18_coctel_de_fresa.webp"
          },
          {
            nombre: "Carambola",
            precio: null, // PENDIENTE: confirmar precio en soles
            imagen: "assets_bebidas/19_coctel_amarillo_con_carambola.webp"
          }
        ]
      },
      {
        id: "sangria-en-jarra",
        nombre: "Sangría en jarra",
        precio: null, // PENDIENTE: confirmar precio en soles
        imagen: "assets_bebidas/20_sangria_jarra_y_copas.webp",
        imagenAjuste: "contain"
      }
    ]
  },
  {
    id: "frozen",
    nombre: "Frozen",
    platos: [
      {
        id: "frozen-frutas",
        nombre: "Frozen",
        imagen: "assets_bebidas/21_frozen_de_maracuya.webp",
        imagenAjuste: "contain",
        variantes: [
          {
            nombre: "Maracuyá",
            precio: null, // PENDIENTE: confirmar precio en soles
            imagen: "assets_bebidas/21_frozen_de_maracuya.webp"
          },
          {
            nombre: "Limón",
            precio: null, // PENDIENTE: confirmar precio en soles
            imagen: "assets_bebidas/22_frozen_de_limon_tres_copas.webp"
          },
          {
            nombre: "Fresa",
            precio: null, // PENDIENTE: confirmar precio en soles
            imagen: "assets_bebidas/24_frozen_de_fresa.webp"
          }
        ]
      },
      {
        id: "frozen-cura-todo",
        nombre: "Frozen Cura Todo",
        descripcion: "Mango, maracuyá, hierba luisa y limón.",
        precio: null, // PENDIENTE: confirmar precio en soles
        imagen: ""
      }
    ]
  },
  {
    id: "bebidas-calientes",
    nombre: "Bebidas calientes",
    platos: [
      {
        id: "cafe",
        nombre: "Café",
        precio: null, // PENDIENTE: confirmar precio en soles
        imagen: "assets_bebidas/26_cafe.webp",
        imagenAjuste: "contain"
      },
      {
        id: "infusiones",
        nombre: "Infusiones",
        precio: null, // PENDIENTE: confirmar precio en soles
        imagen: "assets_bebidas/27_infusion.webp",
        imagenAjuste: "contain"
      }
    ]
  }
];