/**
 * Carta digital completa de ENTRE MARES – Cevichería & Sushi Bar
 * 50 ítems únicos (41 platos + 9 bebidas) con 1 imagen exclusiva por tarjeta,
 * organizados sin duplicados a partir de los índices JSON de la carta.
 */
window.ENTRE_MARES_MENU = [
  {
    id: "ceviches",
    nombre: "Ceviches",
    platos: [
      {
        id: "ceviche-de-pescado",
        nombre: "Ceviche de pescado",
        descripcion:
          "Clásico ceviche peruano de pescado fresco en cubos marinado al momento con limón, cebolla roja y culantro.",
        imagen: "assets/imagen_03_ceviche_de_pescado.webp",
        variantes: [
          { nombre: "Personal", precio: 40 },
          { nombre: "Fuente", precio: 75 }
        ]
      },
      {
        id: "ceviche-mixto",
        nombre: "Ceviche mixto",
        descripcion:
          "Combinación fresca de pescado, langostinos, pulpo y calamar con camote, choclo y cancha crocante.",
        imagen: "assets/ceviche_mixto.webp",
        imagenAjuste: "cover",
        variantes: [
          { nombre: "Personal", precio: 50 },
          { nombre: "Fuente", precio: 90 }
        ]
      },
      {
        id: "ceviche-costa-verde",
        nombre: "Ceviche costa verde",
        descripcion: "Ceviche de pescado con crema de palta y culantro.",
        imagen: "assets/ceviche_costa_verde.webp",
        imagenAjuste: "cover",
        variantes: [
          { nombre: "Personal", precio: 45 },
          { nombre: "Fuente", precio: 85 }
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
        id: "ceviche-de-pulpo",
        nombre: "Ceviche de pulpo",
        descripcion:
          "Tiernas láminas de pulpo preparadas al estilo de tu elección: crema de rocoto, leche de tigre o al limón.",
        imagen: "assets/ceviche_de_pulpo.webp",
        imagenAjuste: "cover",
        variantes: [
          { nombre: "Crema de rocoto", precio: 50 },
          { nombre: "Leche de tigre", precio: 50 },
          { nombre: "Al limón", precio: 50 }
        ]
      },
      {
        id: "leche-de-tigre",
        nombre: "Leche de tigre",
        descripcion:
          "Concentrado marino clásico de nuestra casa servido en copa con chicharrón crocante, cancha y chifles.",
        precio: 22,
        imagen: "assets/imagen_09_leche_de_tigre.webp"
      }
    ]
  },
  {
    id: "arroces-y-chaufas",
    nombre: "Arroces y Chaufas",
    platos: [
      {
        id: "arroz-con-mariscos",
        nombre: "Arroz con mariscos",
        descripcion:
          "Arroz marino sazonado con mariscos selectos. Elige textura graneada o cremosa en porción personal o fuente.",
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
        descripcion:
          "Arroz chaufa salteado al wok con mixtura de mariscos frescos y aroma oriental ahumado.",
        imagen: "assets/imagen_10_chaufa_de_mariscos.webp",
        variantes: [
          { nombre: "Personal", precio: 45 },
          { nombre: "Fuente", precio: 90 }
        ]
      },
      {
        id: "chaufa-de-pescado",
        nombre: "Chaufa de pescado",
        descripcion:
          "Arroz chaufa salteado al wok con trozos dorados de pescado frito, huevo y cebolla china.",
        imagen: "assets/chaufa_de_pescado.webp",
        imagenAjuste: "cover",
        variantes: [
          { nombre: "Personal", precio: 40 },
          { nombre: "Fuente", precio: 85 }
        ]
      },
      {
        id: "chaufa-crujiente",
        nombre: "Chaufa crujiente",
        descripcion:
          "Nuestro arroz chaufa especial coronado con mariscos crocantes al panko y toques orientales.",
        imagen: "assets/chaufa_crujiente.webp",
        imagenAjuste: "cover",
        variantes: [
          { nombre: "Personal", precio: 45 },
          { nombre: "Fuente", precio: 90 }
        ]
      }
    ]
  },
  {
    id: "chicharrones-y-pescado",
    nombre: "Chicharrones y Pescado",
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
      },
      {
        id: "chicharron-de-pescado",
        nombre: "Chicharrón de pescado",
        descripcion:
          "Trozos dorados y crocantes de pescado acompañados de yuca frita, salsa criolla, limón y tártara.",
        imagen: "assets/chicharron_de_pescado.webp",
        imagenAjuste: "cover",
        variantes: [
          { nombre: "Personal", precio: 45 },
          { nombre: "Fuente", precio: 80 }
        ]
      },
      {
        id: "chicharron-de-calamar",
        nombre: "Chicharrón de calamar",
        descripcion:
          "Crujientes aros y tentáculos de calamar servidos con yuca frita, salsa criolla y tártara casera.",
        precio: 55,
        imagen: "assets/chicharron_de_calamar.webp",
        imagenAjuste: "cover"
      },
      {
        id: "filete-de-pescado-frito",
        nombre: "Filete de pescado frito",
        descripcion: "Filete de pescado fresco frito al punto exacto de crocante y suavidad.",
        precio: 35,
        imagen: "assets/imagen_13_filete_de_pescado_frito.webp"
      }
    ]
  },
  {
    id: "duos-trios-y-combinado",
    nombre: "Dúos, Tríos y Combinado",
    platos: [
      {
        id: "duo-marino",
        nombre: "Dúo marino",
        descripcion:
          "Elige 2 opciones: Ceviche, Arroz con Marisco, Chicharrón o Chaufa de Marisco. (Adicional un cangrejo S/ 7.00; arroz con chicharrón a S/ 45.00).",
        imagen: "assets/duo_marino.webp",
        imagenAjuste: "cover",
        variantes: [
          { nombre: "Dúo marino", precio: 45 },
          { nombre: "Con cangrejo (+S/7)", precio: 52 }
        ]
      },
      {
        id: "duo-carretillero",
        nombre: "Dúo carretillero",
        descripcion: "Incluye: Ceviche de pescado fresco y Chicharrón de pota crocante.",
        precio: 40,
        imagen: "assets/duo_carretillero.webp"
      },
      {
        id: "trio-marino",
        nombre: "Trío marino",
        descripcion:
          "Elige 3 opciones: Ceviche, Arroz con Marisco (cremoso +S/ 3.00), Chicharrón o Chaufa de Marisco. (Adicional un cangrejo S/ 7.00).",
        imagen: "assets/trio_marino.webp",
        variantes: [
          { nombre: "Trío marino", precio: 60 },
          { nombre: "Con arroz cremoso", precio: 63 },
          { nombre: "Con cangrejo (+S/7)", precio: 67 }
        ]
      },
      {
        id: "trio-carretillero",
        nombre: "Trío carretillero",
        descripcion:
          "Incluye: Ceviche, Chicharrón de pota y Chaufa de pescado. (Adicional un cangrejo S/ 7.00).",
        imagen: "assets/trio_carretillero.webp",
        variantes: [
          { nombre: "Trío carretillero", precio: 50 },
          { nombre: "Con cangrejo (+S/7)", precio: 57 }
        ]
      },
      {
        id: "combinado",
        nombre: "Combinado",
        descripcion:
          "Clásico plato peruano que reúne tallarines rojos, guiso criollo y ceviche fresco en un solo plato.",
        imagen: "assets/combinado.webp",
        imagenAjuste: "cover",
        variantes: [
          { nombre: "Clásico", precio: 12 },
          { nombre: "Personal", precio: 15 }
        ]
      }
    ]
  },
  {
    id: "platos-especiales-y-saltados",
    nombre: "Platos especiales y Saltados",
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
      },
      {
        id: "tallarin-saltado-de-pescado",
        nombre: "Tallarín saltado de pescado",
        descripcion:
          "Tallarines salteados al wok con trozos de pescado, cebolla roja, tomate, ají amarillo y sillao.",
        imagen: "assets/tallarin_saltado_de_pescado.webp",
        variantes: [
          { nombre: "Presentación S/ 35", precio: 35 },
          { nombre: "Presentación S/ 40", precio: 40 }
        ]
      },
      {
        id: "saltado-de-carne-lomo-fino",
        nombre: "Saltado de carne (Lomo fino)",
        descripcion:
          "Trozos jugosos de lomo fino flameados al wok con cebolla, tomate, ají amarillo, papas fritas y arroz blanco.",
        precio: 45,
        imagen: "assets/saltado_de_carne_lomo_fino.webp"
      },
      {
        id: "tallarin-saltado-de-carne-lomo-fino",
        nombre: "Tallarín saltado de carne (Lomo fino)",
        descripcion:
          "Tallarines al wok con lomo fino flameado, cebolla roja, tomate, ají amarillo y salsa oriental.",
        precio: 45,
        imagen: "assets/tallarin_saltado_de_carne_lomo_fino.webp"
      }
    ]
  },
  {
    id: "aves-y-pollo",
    nombre: "Aves y Pollo",
    platos: [
      {
        id: "mostrito",
        nombre: "Mostrito",
        descripcion: "Chaufa, pollo frito y papas.",
        precio: 27,
        imagen: "assets/imagen_14_mostrito.webp"
      },
      {
        id: "chicharron-de-pollo",
        nombre: "Chicharrón de pollo",
        descripcion:
          "Crujientes trozos de pollo frito acompañados de yuca dorada, salsa criolla, limón y tártara.",
        imagen: "assets/chicharron_de_pollo.webp",
        variantes: [
          { nombre: "1/2 Porción", precio: 23 },
          { nombre: "1 Porción", precio: 38 }
        ]
      },
      {
        id: "trozos-de-pollo-frito",
        nombre: "Trozos de pollo frito",
        descripcion:
          "Crocantes trozos de pollo frito con papas fritas en tu salsa favorita: BBQ, acevichado o maracuyá.",
        imagen: "assets/trozos_de_pollo_frito.webp",
        variantes: [
          { nombre: "1/2 Porción · BBQ", precio: 23 },
          { nombre: "1/2 Porción · Acevichado", precio: 23 },
          { nombre: "1/2 Porción · Maracuyá", precio: 23 },
          { nombre: "1 Porción · BBQ", precio: 38 },
          { nombre: "1 Porción · Acevichado", precio: 38 },
          { nombre: "1 Porción · Maracuyá", precio: 38 }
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
        descripcion:
          "Concentrado caliente de pescado fresco ideal para abrir el apetito o acompañar tu ceviche.",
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
      },
      {
        id: "edo-acevichado",
        nombre: "Edo acevichado",
        descripcion:
          "Relleno de sakana furai y palta, cubierto con láminas de pescado y bañado en salsa edo y toques acevichados al estilo nikkei, cubierto con sarsa chalaca criolla.",
        precio: 30,
        imagen: "assets/edo_acevichado.webp"
      },
      {
        id: "olivo-maki",
        nombre: "Olivo maki",
        descripcion:
          "Relleno de langostino y palta, bañado con salsa de olivo y coronado con pulpo en leche de tigre.",
        precio: 29,
        imagen: "assets/olivo_maki.webp"
      },
      {
        id: "dragon-maki",
        nombre: "Dragon maki",
        descripcion:
          "Relleno de palta y chicharrón, cubierto con lámina de pescado, bañado en leche de tigre y crema de rocoto, montado con karaage de pescado, chalaca, togarashi, cebollín y ajonjolí negro.",
        precio: 29,
        imagen: "assets/dragon_maki.webp"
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
      },
      {
        id: "volcan-maki",
        nombre: "Volcán maki",
        descripcion:
          "Relleno con sakana furai, palta y queso crema, y flameado con salsa de volcán (spicy).",
        precio: 30,
        imagen: "assets/volcan_maki.webp"
      },
      {
        id: "parrillero-maki",
        nombre: "Parrillero maki",
        descripcion:
          "Relleno de pollo, palta y queso, envuelto con láminas de lomo fino flameados en salsa chimichurri estilo parrillero.",
        precio: 30,
        imagen: "assets/parrillero_maki.webp"
      }
    ]
  },
  {
    id: "makis-fritos-y-fusion",
    nombre: "Makis fritos y Fusión",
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
        descripcion: "Relleno con langostino al panko, queso crema y palta (arrebozado frito).",
        precio: 32,
        imagen: "assets/imagen_17_furai_maki.webp"
      },
      {
        id: "charapita-maki",
        nombre: "Charapita maki",
        descripcion:
          "Relleno de pollo al panko y queso crema, bañada en salsa green coronada con trozos de carne grillada, chalaca y sakana crispy.",
        precio: 31,
        imagen: "assets/charapita_maki.webp"
      },
      {
        id: "mexicano-maki",
        nombre: "Mexicano maki",
        descripcion:
          "Relleno de pollo fried, queso crema y palta, cubierto con salsa guacamole, crispy de arroz y toques de chili.",
        precio: 31,
        imagen: "assets/mexicano_maki.webp"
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
        descripcion: "Agua mineral sin gas bien helada (600 ml).",
        precio: 4.0,
        imagen: "assets_bebidas/01_agua_cielo.webp",
        imagenAjuste: "contain"
      },
      {
        id: "inca-kola",
        nombre: "Inca Kola",
        descripcion: "La gaseosa dorada del Perú, servida bien fría.",
        imagen: "assets_bebidas/02_inca_kola.webp",
        imagenAjuste: "contain",
        variantes: [
          { nombre: "600 ml", precio: 6.0 },
          { nombre: "1 L", precio: 10.0 },
          { nombre: "1.5 L", precio: 13.0 }
        ]
      },
      {
        id: "coca-cola",
        nombre: "Coca Cola",
        descripcion: "Refrescante gaseosa clásica servida bien helada.",
        imagen: "assets_bebidas/03_coca_cola.webp",
        imagenAjuste: "contain",
        variantes: [
          { nombre: "600 ml", precio: 6.0 },
          { nombre: "1 L", precio: 10.0 },
          { nombre: "1.5 L", precio: 13.0 }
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
        descripcion: "Cerveza rubia clásica peruana servida bien helada.",
        precio: 10.0,
        imagen: "assets_bebidas/04_cerveza_pilsen_callao.webp",
        imagenAjuste: "contain"
      },
      {
        id: "cusquena-dorada",
        nombre: "Cusqueña Dorada",
        descripcion: "Lager premium de sabor suave y equilibrado.",
        precio: 12.0,
        imagen: "assets_bebidas/05_cerveza_cusquena_dorada.webp",
        imagenAjuste: "contain"
      },
      {
        id: "cusquena-trigo",
        nombre: "Cusqueña de Trigo",
        descripcion: "Refrescante cerveza de trigo con cuerpo sedoso y notas afrutadas.",
        precio: 12.0,
        imagen: "assets_bebidas/06_cerveza_cusquena_trigo.webp",
        imagenAjuste: "contain"
      },
      {
        id: "cusquena-negra",
        nombre: "Cusqueña Negra",
        descripcion: "Cerveza oscura con notas tostadas y toque acaramelado.",
        precio: 12.0,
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
        descripcion: "Clásico cóctel peruano preparado al momento en versión limón o maracuyá.",
        imagen: "assets_bebidas/08_pisco_sour.webp",
        imagenAjuste: "contain",
        variantes: [
          {
            nombre: "Limón",
            precio: 18.0,
            imagen: "assets_bebidas/08_pisco_sour.webp"
          },
          {
            nombre: "Maracuyá",
            precio: 18.0,
            imagen: "assets_bebidas/09_maracuya_sour.webp"
          }
        ]
      },
      {
        id: "mojito-de-maracuya",
        nombre: "Mojito de Maracuyá",
        descripcion: "Refrescante fusión tropical de maracuyá, hierbabuena y toque cítrico.",
        precio: 18.0,
        imagen: "assets_bebidas/10_mojito_de_maracuya.webp",
        imagenAjuste: "contain"
      }
    ]
  }
];
