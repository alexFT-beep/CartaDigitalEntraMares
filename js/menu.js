/**
 * Carta digital completa de ENTRE MARES – Cevichería & Sushi Bar
 * Arquitectura simplificada en 4 secciones principales con subfiltros contextuales.
 */
window.ENTRE_MARES_MENU = [
  {
    "id": "ceviches-y-marinos",
    "nombre": "Ceviches y Marinos",
    "filtros": [
      {
        "id": "all",
        "nombre": "Todos"
      },
      {
        "id": "ceviches",
        "nombre": "Ceviches"
      },
      {
        "id": "arroces-mariscos",
        "nombre": "Arroces y Mariscos"
      },
      {
        "id": "chicharrones-pescado",
        "nombre": "Chicharrones y Pescado"
      }
    ],
    "platos": [
      {
        "subcategoria": "ceviches",
        "id": "ceviche-de-pescado",
        "nombre": "Ceviche de pescado",
        "descripcion": "Clásico ceviche peruano de pescado fresco en cubos marinado al momento con limón, cebolla roja y culantro.",
        "imagen": "assets/imagen_03_ceviche_de_pescado.webp",
        "variantes": [
          {
            "nombre": "Personal",
            "precio": 40,
            "imagen": "assets/imagen_03_ceviche_de_pescado.webp"
          },
          {
            "nombre": "Fuente",
            "precio": 75,
            "imagen": "assets/ceviche_de_pescado_fuente.webp"
          }
        ]
      },
      {
        "subcategoria": "ceviches",
        "id": "ceviche-mixto",
        "nombre": "Ceviche mixto",
        "descripcion": "Combinación fresca de pescado, langostinos, pulpo y calamar con camote, choclo y cancha crocante.",
        "imagen": "assets/ceviche_mixto_personal.webp",
        "variantes": [
          {
            "nombre": "Personal",
            "precio": 50,
            "imagen": "assets/ceviche_mixto_personal.webp"
          },
          {
            "nombre": "Fuente",
            "precio": 90,
            "imagen": "assets/ceviche_mixto_fuente.webp"
          }
        ]
      },
      {
        "subcategoria": "ceviches",
        "id": "ceviche-costa-verde",
        "nombre": "Ceviche costa verde",
        "descripcion": "Ceviche de pescado con crema de palta y culantro.",
        "imagen": "assets/ceviche_costa_verde.webp",
        "variantes": [
          {
            "nombre": "Personal",
            "precio": 45,
            "imagen": "assets/ceviche_costa_verde.webp"
          },
          {
            "nombre": "Fuente",
            "precio": 85,
            "imagen": "assets/ceviche_costa_verde_fuente.webp"
          }
        ]
      },
      {
        "subcategoria": "ceviches",
        "id": "ceviche-endiablado",
        "nombre": "Ceviche endiablado",
        "descripcion": "Ceviche de pescado con crema de rocoto y ají limo.",
        "imagen": "assets/ceviche_endiablado_personal.webp",
        "variantes": [
          {
            "nombre": "Personal",
            "precio": 45,
            "imagen": "assets/ceviche_endiablado_personal.webp"
          },
          {
            "nombre": "Fuente",
            "precio": 85,
            "imagen": "assets/ceviche_endiablado_fuente.webp"
          }
        ]
      },
      {
        "subcategoria": "ceviches",
        "id": "ceviche-de-pulpo",
        "nombre": "Ceviche de pulpo",
        "descripcion": "Tiernas láminas de pulpo preparadas al estilo de tu elección: crema de rocoto, leche de tigre o al limón.",
        "imagen": "assets/ceviche_de_pulpo_personal.webp",
        "variantes": [
          {
            "nombre": "Crema de rocoto",
            "precio": 50,
            "imagen": "assets/ceviche_de_pulpo_personal.webp"
          },
          {
            "nombre": "Leche de tigre",
            "precio": 50,
            "imagen": "assets/ceviche_de_pulpo_leche_de_tigre.webp"
          },
          {
            "nombre": "Al limón",
            "precio": 50,
            "imagen": "assets/ceviche_de_pulpo_al_limon.webp"
          }
        ]
      },
      {
        "subcategoria": "ceviches",
        "id": "ceviche-de-cangrejo",
        "nombre": "Ceviche de cangrejo",
        "descripcion": "Cangrejo fresco marinado al momento en limón con cebolla roja, culantro, camote, choclo y cancha.",
        "precio": 55,
        "imagen": "assets/ceviche_de_cangrejo.webp"
      },
      {
        "subcategoria": "ceviches",
        "id": "ceviche-de-cangrejo-y-pescado",
        "nombre": "Ceviche de cangrejo y pescado",
        "descripcion": "Combinación fresca de cangrejo y cubos de pescado del día marinados al limón con camote, choclo y cancha.",
        "precio": 55,
        "imagen": "assets/ceviche_de_cangrejo_y_pescado.webp"
      },
      {
        "subcategoria": "ceviches",
        "id": "leche-de-tigre",
        "nombre": "Leche de tigre",
        "descripcion": "Concentrado marino clásico de nuestra casa servido en copa con chicharrón crocante, cancha y chifles.",
        "precio": 22,
        "imagen": "assets/imagen_09_leche_de_tigre.webp"
      },
      {
        "subcategoria": "arroces-mariscos",
        "id": "arroz-con-mariscos",
        "nombre": "Arroz con mariscos",
        "descripcion": "Arroz marino sazonado con mariscos selectos. Elige textura graneada o cremosa en porción personal o fuente.",
        "imagen": "assets/imagen_02_arroz_con_mariscos.webp",
        "variantes": [
          {
            "nombre": "Graneado · Personal",
            "precio": 40,
            "imagen": "assets/imagen_02_arroz_con_mariscos.webp"
          },
          {
            "nombre": "Graneado · Fuente",
            "precio": 80,
            "imagen": "assets/arroz_con_mariscos_fuente.webp"
          },
          {
            "nombre": "Cremoso · Personal",
            "precio": 45,
            "imagen": "assets/arroz_con_mariscos_cremoso.webp"
          },
          {
            "nombre": "Cremoso · Fuente",
            "precio": 90,
            "imagen": "assets/arroz_con_mariscos_cremoso_fuente.webp"
          }
        ]
      },
      {
        "subcategoria": "arroces-mariscos",
        "id": "chaufa-de-mariscos",
        "nombre": "Chaufa de mariscos",
        "descripcion": "Arroz chaufa salteado al wok con mixtura de mariscos frescos y aroma oriental ahumado.",
        "imagen": "assets/chaufa_de_mariscos_personal.webp",
        "variantes": [
          {
            "nombre": "Personal",
            "precio": 45,
            "imagen": "assets/chaufa_de_mariscos_personal.webp"
          },
          {
            "nombre": "Fuente",
            "precio": 90,
            "imagen": "assets/chaufa_de_mariscos_fuente.webp"
          }
        ]
      },
      {
        "subcategoria": "arroces-mariscos",
        "id": "chaufa-de-calamar",
        "nombre": "Chaufa de calamar",
        "descripcion": "Arroz chaufa salteado al wok coronado con aros y tentáculos dorados de calamar crocante, huevo y cebolla china.",
        "precio": 55,
        "imagen": "assets/chaufa_de_calamar.webp"
      },
      {
        "subcategoria": "arroces-mariscos",
        "id": "chaufa-de-pescado",
        "nombre": "Chaufa de pescado",
        "descripcion": "Arroz chaufa salteado al wok con trozos dorados de pescado frito, huevo y cebolla china.",
        "imagen": "assets/chaufa_de_pescado_personal.webp",
        "variantes": [
          {
            "nombre": "Personal",
            "precio": 40,
            "imagen": "assets/chaufa_de_pescado_personal.webp"
          },
          {
            "nombre": "Fuente",
            "precio": 85,
            "imagen": "assets/chaufa_de_pescado_fuente.webp"
          }
        ]
      },
      {
        "subcategoria": "arroces-mariscos",
        "id": "chaufa-crujiente",
        "nombre": "Chaufa crujiente",
        "descripcion": "Nuestro arroz chaufa especial coronado con mariscos crocantes al panko y toques orientales.",
        "imagen": "assets/chaufa_crujiente_personal.webp",
        "variantes": [
          {
            "nombre": "Personal",
            "precio": 45,
            "imagen": "assets/chaufa_crujiente_personal.webp"
          },
          {
            "nombre": "Fuente",
            "precio": 90,
            "imagen": "assets/chaufa_crujiente_fuente.webp"
          }
        ]
      },
      {
        "subcategoria": "chicharrones-pescado",
        "id": "chicharron-mixto",
        "nombre": "Chicharrón mixto",
        "descripcion": "Langostino, concha abanico y pota.",
        "imagen": "assets/chicharron_mixto_personal.webp",
        "variantes": [
          {
            "nombre": "Personal",
            "precio": 50,
            "imagen": "assets/chicharron_mixto_personal.webp"
          },
          {
            "nombre": "Fuente",
            "precio": 90,
            "imagen": "assets/chicharron_mixto_fuente.webp"
          }
        ]
      },
      {
        "subcategoria": "chicharrones-pescado",
        "id": "chicharron-de-pescado",
        "nombre": "Chicharrón de pescado",
        "descripcion": "Trozos dorados y crocantes de pescado acompañados de yuca frita, salsa criolla, limón y tártara.",
        "imagen": "assets/chicharron_de_pescado_personal.webp",
        "variantes": [
          {
            "nombre": "Personal",
            "precio": 45,
            "imagen": "assets/chicharron_de_pescado_personal.webp"
          },
          {
            "nombre": "Fuente",
            "precio": 80,
            "imagen": "assets/chicharron_de_pescado_fuente.webp"
          }
        ]
      },
      {
        "subcategoria": "chicharrones-pescado",
        "id": "chicharron-de-pescado-y-calamar",
        "nombre": "Chicharrón de pescado y calamar",
        "descripcion": "Trozos crocantes de pescado fresco y aros de calamar acompañados de yuca frita, salsa criolla, limón y tártara.",
        "precio": 55,
        "imagen": "assets/chicharron_de_pescado_y_calamar.webp"
      },
      {
        "subcategoria": "chicharrones-pescado",
        "id": "chicharron-de-calamar",
        "nombre": "Chicharrón de calamar",
        "descripcion": "Crujientes aros y tentáculos de calamar servidos con yuca frita, salsa criolla y tártara casera.",
        "precio": 55,
        "imagen": "assets/chicharron_de_calamar.webp"
      },
      {
        "subcategoria": "chicharrones-pescado",
        "id": "filete-de-pescado-frito",
        "nombre": "Filete de pescado frito",
        "descripcion": "Filete de pescado fresco frito al punto exacto de crocante y suavidad.",
        "precio": 35,
        "imagen": "assets/imagen_13_filete_de_pescado_frito.webp"
      },
      {
        "subcategoria": "chicharrones-pescado",
        "id": "chilcano-sopa",
        "nombre": "Chilcano",
        "descripcion": "Concentrado caliente de pescado fresco ideal para abrir el apetito o acompañar tu ceviche.",
        "precio": 13,
        "imagen": "assets/imagen_04_chilcano.webp"
      }
    ]
  },
  {
    "id": "combos-y-especiales",
    "nombre": "Combos y Especiales",
    "filtros": [
      {
        "id": "all",
        "nombre": "Todos"
      },
      {
        "id": "duos-trios",
        "nombre": "Dúos y Tríos"
      },
      {
        "id": "mariscos-pastas",
        "nombre": "Mariscos y Pastas"
      },
      {
        "id": "carnes-pollo",
        "nombre": "Pollo y Carnes"
      },
      {
        "id": "porciones",
        "nombre": "Guarniciones"
      }
    ],
    "platos": [
      {
        "subcategoria": "duos-trios",
        "id": "duo-marino",
        "nombre": "Dúo marino",
        "descripcion": "Elige 2 opciones: Ceviche, Arroz con Marisco, Chicharrón o Chaufa de Marisco. (Adicional un cangrejo S/ 7.00; arroz con chicharrón a S/ 45.00).",
        "imagen": "assets/duo_marino.webp",
        "variantes": [
          {
            "nombre": "Dúo marino",
            "precio": 45,
            "imagen": "assets/duo_marino.webp"
          },
          {
            "nombre": "Con cangrejo (+S/7)",
            "precio": 52,
            "imagen": "assets/duo_marino_cangrejo.webp"
          }
        ]
      },
      {
        "subcategoria": "duos-trios",
        "id": "duo-carretillero",
        "nombre": "Dúo carretillero",
        "descripcion": "Incluye: Ceviche de pescado fresco y Chicharrón de pota crocante.",
        "precio": 40,
        "imagen": "assets/duo_carretillero.webp"
      },
      {
        "subcategoria": "duos-trios",
        "id": "trio-marino",
        "nombre": "Trío marino",
        "descripcion": "Elige 3 opciones: Ceviche, Arroz con Marisco (cremoso +S/ 3.00), Chicharrón o Chaufa de Marisco. (Adicional un cangrejo S/ 7.00).",
        "imagen": "assets/trio_marino.webp",
        "variantes": [
          {
            "nombre": "Trío marino",
            "precio": 60,
            "imagen": "assets/trio_marino.webp"
          },
          {
            "nombre": "Con arroz cremoso",
            "precio": 63,
            "imagen": "assets/trio_marino_cremoso.webp"
          },
          {
            "nombre": "Con cangrejo (+S/7)",
            "precio": 67,
            "imagen": "assets/trio_marino_cangrejo.webp"
          },
          {
            "nombre": "Cremoso + cangrejo",
            "precio": 70,
            "imagen": "assets/trio_marino_cremoso_cangrejo.webp"
          }
        ]
      },
      {
        "subcategoria": "duos-trios",
        "id": "trio-carretillero",
        "nombre": "Trío carretillero",
        "descripcion": "Incluye: Ceviche, Chicharrón de pota y Chaufa de pescado. (Adicional un cangrejo S/ 7.00).",
        "imagen": "assets/trio_carretillero.webp",
        "variantes": [
          {
            "nombre": "Trío carretillero",
            "precio": 50,
            "imagen": "assets/trio_carretillero.webp"
          },
          {
            "nombre": "Con cangrejo (+S/7)",
            "precio": 57,
            "imagen": "assets/trio_carretillero_cangrejo.webp"
          }
        ]
      },
      {
        "subcategoria": "duos-trios",
        "id": "combinado",
        "nombre": "Combinado",
        "descripcion": "Clásico plato peruano que reúne tallarines rojos, guiso criollo y ceviche fresco en un solo plato.",
        "imagen": "assets/combinado.webp",
        "variantes": [
          {
            "nombre": "Clásico",
            "precio": 12,
            "imagen": "assets/combinado.webp"
          },
          {
            "nombre": "Personal",
            "precio": 15,
            "imagen": "assets/combinado_personal.webp"
          }
        ]
      },
      {
        "subcategoria": "mariscos-pastas",
        "id": "sanguchito-furai",
        "nombre": "Sanguchito furai",
        "descripcion": "Elige tu variante: de pollo (salsa de ostión, palta, salsa de tomate, cebolla crispy y queso Philadelphia) o de salmón ahumado (palta, salsa casera y queso Philadelphia).",
        "imagen": "assets/imagen_01_sanguchito_furai.webp",
        "variantes": [
          {
            "nombre": "De pollo",
            "precio": 45,
            "imagen": "assets/imagen_01_sanguchito_furai.webp"
          },
          {
            "nombre": "De salmón",
            "precio": 50,
            "imagen": "assets/sanguchito_furai_salmon.webp"
          }
        ]
      },
      {
        "subcategoria": "mariscos-pastas",
        "id": "spaghetti-frutos-del-mar",
        "nombre": "Spaghetti frutos del mar",
        "descripcion": "Mariscos flameados al vino blanco en crema de ají amarillo.",
        "precio": 45,
        "imagen": "assets/imagen_05_spaghetti_frutos_del_mar.webp"
      },
      {
        "subcategoria": "mariscos-pastas",
        "id": "finger-fried",
        "nombre": "Finger fried",
        "descripcion": "8 a 10 uds. de langostinos rebozados al panko acompañados con papas fritas.",
        "precio": 45,
        "imagen": "assets/imagen_12_finger_fried.webp"
      },
      {
        "subcategoria": "mariscos-pastas",
        "id": "tallarin-saltado-de-pescado",
        "nombre": "Tallarín saltado de pescado",
        "descripcion": "Tallarines salteados al wok con trozos de pescado, cebolla roja, tomate, ají amarillo y sillao.",
        "imagen": "assets/tallarin_saltado_de_pescado.webp",
        "variantes": [
          {
            "nombre": "Presentación S/ 35",
            "precio": 35,
            "imagen": "assets/tallarin_saltado_de_pescado.webp"
          },
          {
            "nombre": "Presentación S/ 40",
            "precio": 40,
            "imagen": "assets/tallarin_saltado_de_pescado_40.webp"
          }
        ]
      },
      {
        "subcategoria": "carnes-pollo",
        "id": "saltado-de-carne-lomo-fino",
        "nombre": "Saltado de carne (Lomo fino)",
        "descripcion": "Trozos jugosos de lomo fino flameados al wok con cebolla, tomate, ají amarillo, papas fritas y arroz blanco.",
        "precio": 45,
        "imagen": "assets/saltado_de_carne_lomo_fino.webp"
      },
      {
        "subcategoria": "carnes-pollo",
        "id": "tallarin-saltado-de-carne-lomo-fino",
        "nombre": "Tallarín saltado de carne (Lomo fino)",
        "descripcion": "Tallarines al wok con lomo fino flameado, cebolla roja, tomate, ají amarillo y salsa oriental.",
        "precio": 45,
        "imagen": "assets/tallarin_saltado_de_carne_lomo_fino.webp"
      },
      {
        "subcategoria": "carnes-pollo",
        "id": "chaufa-de-carne-lomo-fino",
        "nombre": "Chaufa de carne (Lomo fino)",
        "descripcion": "Arroz chaufa salteado al wok con jugosos trozos de lomo fino flameado, huevo y cebolla china.",
        "precio": 45,
        "imagen": "assets/chaufa_de_carne_lomo_fino.webp"
      },
      {
        "subcategoria": "carnes-pollo",
        "id": "saltado-de-pollo",
        "nombre": "Saltado de pollo",
        "descripcion": "Trozos jugosos de pollo salteados al wok con cebolla roja, tomate, ají amarillo, papas fritas y arroz blanco.",
        "precio": 27,
        "imagen": "assets/saltado_de_pollo.webp"
      },
      {
        "subcategoria": "carnes-pollo",
        "id": "tallarin-saltado-de-pollo",
        "nombre": "Tallarín saltado de pollo",
        "descripcion": "Tallarines salteados al wok con trozos de pollo, cebolla roja, tomate, ají amarillo y salsa oriental.",
        "precio": 27,
        "imagen": "assets/tallarin_saltado_de_pollo.webp"
      },
      {
        "subcategoria": "carnes-pollo",
        "id": "chaufa-de-pollo",
        "nombre": "Chaufa de pollo",
        "descripcion": "Arroz chaufa salteado al wok con trozos dorados de pollo, huevo y cebolla china.",
        "precio": 27,
        "imagen": "assets/chaufa_de_pollo.webp"
      },
      {
        "subcategoria": "carnes-pollo",
        "id": "milanesa-de-pollo",
        "nombre": "Milanesa de pollo",
        "descripcion": "Filete de pollo empanizado crocante acompañado de papas fritas y arroz blanco.",
        "precio": 30,
        "imagen": "assets/milanesa_de_pollo.webp"
      },
      {
        "subcategoria": "carnes-pollo",
        "id": "pollo-frito",
        "nombre": "Pollo frito",
        "descripcion": "Acompañado de papas y arroz.",
        "precio": 27,
        "imagen": "assets/pollo_frito.webp"
      },
      {
        "subcategoria": "carnes-pollo",
        "id": "pollo-a-la-plancha",
        "nombre": "Pollo a la plancha",
        "descripcion": "Acompañado de papas y/o arroz.",
        "precio": 26,
        "imagen": "assets/pollo_a_la_plancha.webp"
      },
      {
        "subcategoria": "carnes-pollo",
        "id": "mostrito",
        "nombre": "Mostrito",
        "descripcion": "Chaufa, pollo frito y papas.",
        "precio": 27,
        "imagen": "assets/imagen_14_mostrito.webp"
      },
      {
        "subcategoria": "carnes-pollo",
        "id": "chicharron-de-pollo",
        "nombre": "Chicharrón de pollo",
        "descripcion": "Crujientes trozos de pollo frito acompañados de yuca dorada, salsa criolla, limón y tártara.",
        "imagen": "assets/chicharron_de_pollo.webp",
        "variantes": [
          {
            "nombre": "1/2 Porción",
            "precio": 23,
            "imagen": "assets/chicharron_de_pollo.webp"
          },
          {
            "nombre": "1 Porción",
            "precio": 38,
            "imagen": "assets/chicharron_de_pollo_entera.webp"
          }
        ]
      },
      {
        "subcategoria": "carnes-pollo",
        "id": "trozos-de-pollo-frito",
        "nombre": "Trozos de pollo frito",
        "descripcion": "Crocantes trozos de pollo frito con papas fritas en tu salsa favorita: BBQ, acevichado o maracuyá.",
        "imagen": "assets/trozos_de_pollo_frito.webp",
        "variantes": [
          {
            "nombre": "½ · BBQ",
            "precio": 23,
            "imagen": "assets/trozos_de_pollo_frito.webp"
          },
          {
            "nombre": "½ · Acevichado",
            "precio": 23,
            "imagen": "assets/trozos_de_pollo_frito_acevichado.webp"
          },
          {
            "nombre": "½ · Maracuyá",
            "precio": 23,
            "imagen": "assets/trozos_de_pollo_frito_maracuya.webp"
          },
          {
            "nombre": "1 · BBQ",
            "precio": 38,
            "imagen": "assets/trozos_de_pollo_frito_1_bbq.webp"
          },
          {
            "nombre": "1 · Acevichado",
            "precio": 38,
            "imagen": "assets/trozos_de_pollo_frito_1_acevichado.webp"
          },
          {
            "nombre": "1 · Maracuyá",
            "precio": 38,
            "imagen": "assets/trozos_de_pollo_frito_1_maracuya.webp"
          }
        ]
      },
      {
        "subcategoria": "porciones",
        "id": "porcion-de-papa-frita",
        "nombre": "Porción de papa frita",
        "descripcion": "Papas fritas doradas y crocantes al momento.",
        "precio": 9,
        "imagen": "assets/porcion_de_papa_frita.webp"
      },
      {
        "subcategoria": "porciones",
        "id": "porcion-de-yuca",
        "nombre": "Porción de yuca",
        "descripcion": "Bastones de yuca frita dorados y suaves por dentro.",
        "precio": 9,
        "imagen": "assets/porcion_de_yuca.webp"
      },
      {
        "subcategoria": "porciones",
        "id": "porcion-de-arroz-blanco",
        "nombre": "Porción de arroz blanco",
        "descripcion": "Porción de arroz blanco graneado recién hecho.",
        "precio": 8,
        "imagen": "assets/porcion_de_arroz_blanco.webp"
      },
      {
        "subcategoria": "porciones",
        "id": "porcion-de-choclo",
        "nombre": "Porción de choclo",
        "descripcion": "Granos tiernos de choclo peruano cocido.",
        "precio": 8,
        "imagen": "assets/porcion_de_choclo.webp"
      },
      {
        "subcategoria": "porciones",
        "id": "porcion-de-camote",
        "nombre": "Porción de camote",
        "descripcion": "Medallones de camote glaseado suave y dulce.",
        "precio": 8,
        "imagen": "assets/porcion_de_camote.webp"
      },
      {
        "subcategoria": "porciones",
        "id": "porcion-de-chifle",
        "nombre": "Porción de chifle",
        "descripcion": "Hojuelas crocantes de plátano verde recién fritas.",
        "precio": 8,
        "imagen": "assets/porcion_de_chifle.webp"
      },
      {
        "subcategoria": "porciones",
        "id": "cangrejo-agregado",
        "nombre": "Cangrejo agregado",
        "descripcion": "Adicional de un cangrejo entero cocido al momento.",
        "precio": 7,
        "imagen": "assets/cangrejo_agregado.webp"
      }
    ]
  },
  {
    "id": "makis",
    "nombre": "Makis",
    "filtros": [
      {
        "id": "all",
        "nombre": "Todos"
      },
      {
        "id": "clasicos",
        "nombre": "Clásicos"
      },
      {
        "id": "flameados",
        "nombre": "Flameados"
      },
      {
        "id": "fritos",
        "nombre": "Fritos"
      }
    ],
    "platos": [
      {
        "subcategoria": "clasicos",
        "id": "acevichado-maki",
        "nombre": "Acevichado maki",
        "descripcion": "Relleno con palta y sakana furai cubierto con finas láminas de pescado bañada en leche de tigre y salsa acevichada.",
        "precio": 29,
        "imagen": "assets/imagen_15_acevichado_maki.webp"
      },
      {
        "subcategoria": "clasicos",
        "id": "green-maki",
        "nombre": "Green maki",
        "descripcion": "Relleno con sakana al panko y palta cubierto en láminas de pescado en leche de tigre con salsa green, chalaca y calamar crispy.",
        "precio": 29,
        "imagen": "assets/green_maki.webp"
      },
      {
        "subcategoria": "clasicos",
        "id": "kaioken-maki",
        "nombre": "Kaioken maki",
        "descripcion": "Relleno con sakana furai, palta y lechuga escarola, cubierto con láminas de pescado, bañado en salsa kaioken y pescado crispy.",
        "precio": 29,
        "imagen": "assets/kaioken_maki.webp"
      },
      {
        "subcategoria": "clasicos",
        "id": "niko-maki",
        "nombre": "Niko maki",
        "descripcion": "Relleno con sakana furai, palta, montado con chips de camote y pescado karaage en salsa niko.",
        "precio": 29,
        "imagen": "assets/niko_maki.webp"
      },
      {
        "subcategoria": "clasicos",
        "id": "tartare-maki",
        "nombre": "Tartare maki",
        "descripcion": "Relleno de sakana furai y palta, montado con finos cortes de láminas de pescado, bañado en salsa tartare al estilo nikkei y montado en karaage de pescado.",
        "precio": 29,
        "imagen": "assets/tartare_maki.webp"
      },
      {
        "subcategoria": "clasicos",
        "id": "edo-acevichado",
        "nombre": "Edo acevichado",
        "descripcion": "Relleno de sakana furai y palta, cubierto con láminas de pescado y bañado en salsa edo y toques acevichados al estilo nikkei, cubierto con sarsa chalaca criolla.",
        "precio": 30,
        "imagen": "assets/edo_acevichado.webp"
      },
      {
        "subcategoria": "clasicos",
        "id": "kioto-maki",
        "nombre": "Kioto maki",
        "descripcion": "Relleno de sakana furai, queso crema y tenkatsu, cubierto de láminas de palta, bañada en salsa tare (anguila).",
        "precio": 29,
        "imagen": "assets/kioto_maki.webp"
      },
      {
        "subcategoria": "clasicos",
        "id": "chicken-maki",
        "nombre": "Chicken maki",
        "descripcion": "Relleno de pollo furai, queso crema y palta, cubierto de láminas de pollo a la brasa, salsa anticuchera y papas chips.",
        "precio": 29,
        "imagen": "assets/chicken_maki.webp"
      },
      {
        "subcategoria": "clasicos",
        "id": "olivo-maki",
        "nombre": "Olivo maki",
        "descripcion": "Relleno de langostino y palta, bañado con salsa de olivo y coronado con pulpo en leche de tigre.",
        "precio": 29,
        "imagen": "assets/olivo_maki.webp"
      },
      {
        "subcategoria": "clasicos",
        "id": "golf-maki",
        "nombre": "Golf maki",
        "descripcion": "Relleno de pollo al panko o sakana, queso crema, palta, bañado con salsa golf y montado con pollo salteado al chimichurri y soja, y papas chips.",
        "precio": 29,
        "imagen": "assets/golf_maki.webp"
      },
      {
        "subcategoria": "clasicos",
        "id": "dragon-maki",
        "nombre": "Dragon maki",
        "descripcion": "Relleno de palta y chicharrón, cubierto con lámina de pescado, bañado en leche de tigre y crema de rocoto, montado con karaage de pescado, chalaca, togarashi, cebollín y ajonjolí negro.",
        "precio": 29,
        "imagen": "assets/dragon_maki.webp"
      },
      {
        "subcategoria": "flameados",
        "id": "kaiosama-maki",
        "nombre": "Kaiosama maki",
        "descripcion": "Relleno con sakana furai, palta y cubierto con láminas de pescado, bañado y flameado en salsa oriental.",
        "precio": 30,
        "imagen": "assets/kaiosama_maki.webp"
      },
      {
        "subcategoria": "flameados",
        "id": "pizza-maki",
        "nombre": "Pizza maki",
        "descripcion": "Relleno con sakana furai y palta, cubierto con queso crema, salsa de orégano y tomate flameado y chips de arroz.",
        "precio": 30,
        "imagen": "assets/pizza_maki.webp"
      },
      {
        "subcategoria": "flameados",
        "id": "volcan-maki",
        "nombre": "Volcán maki",
        "descripcion": "Relleno con sakana furai, palta y queso crema, y flameado con salsa de volcán (spicy).",
        "precio": 30,
        "imagen": "assets/volcan_maki.webp"
      },
      {
        "subcategoria": "flameados",
        "id": "sakura-maki",
        "nombre": "Sakura maki",
        "descripcion": "Relleno con langostino al panko, palta y queso crema, cubierto con láminas de mango flameadas con azúcar moreno bañadas con almíbar de maracuyá.",
        "precio": 30,
        "imagen": "assets/imagen_06_sakura_maki.webp"
      },
      {
        "subcategoria": "flameados",
        "id": "yuno-maki",
        "nombre": "Yuno maki",
        "descripcion": "Relleno con sakana furai, palta y queso crema, espolvoreado con togarashi, flameado con salsa yuno y orégano.",
        "precio": 30,
        "imagen": "assets/yuno_maki.webp"
      },
      {
        "subcategoria": "flameados",
        "id": "california-maki",
        "nombre": "California maki",
        "descripcion": "Relleno con pescado empanizado, salmón, palta y queso filadelfia, bañado con furikake y un mix de ajonjolís.",
        "precio": 30,
        "imagen": "assets/imagen_16_california_maki.webp"
      },
      {
        "subcategoria": "flameados",
        "id": "parrillero-maki",
        "nombre": "Parrillero maki",
        "descripcion": "Relleno de pollo, palta y queso, envuelto con láminas de lomo fino flameados en salsa chimichurri estilo parrillero.",
        "precio": 30,
        "imagen": "assets/parrillero_maki.webp"
      },
      {
        "subcategoria": "flameados",
        "id": "griller-maki",
        "nombre": "Griller maki",
        "descripcion": "Relleno de pollo al panko, palta y queso crema, con salsa al ají amarillo, lomito de carne salteada al chimichurri, soja y papas chips.",
        "precio": 30,
        "imagen": "assets/griller_maki.webp"
      },
      {
        "subcategoria": "flameados",
        "id": "pesto-maki",
        "nombre": "Pesto maki",
        "descripcion": "Relleno de pollo al panko y queso crema, flameado con salsa pesto y queso mozzarella, y coronado con lomito de carne grillada.",
        "precio": 30,
        "imagen": "assets/pesto_maki.webp"
      },
      {
        "subcategoria": "flameados",
        "id": "charapita-maki",
        "nombre": "Charapita maki",
        "descripcion": "Relleno de pollo al panko y queso crema, bañada en salsa green coronada con trozos de carne grillada, chalaca y sakana crispy.",
        "precio": 31,
        "imagen": "assets/charapita_maki.webp"
      },
      {
        "subcategoria": "flameados",
        "id": "chimbotero-maki",
        "nombre": "Chimbotero maki",
        "descripcion": "Langostino empanizado, palta, recubierto en salsa de mariscos flameados con vino blanco.",
        "precio": 30,
        "imagen": "assets/chimbotero_maki.webp"
      },
      {
        "subcategoria": "flameados",
        "id": "lomo-maki",
        "nombre": "Lomo maki",
        "descripcion": "Pollo empanizado, queso filadelfia, recubierto con solomillo de cerdo saltado.",
        "precio": 30,
        "imagen": "assets/lomo_maki.webp"
      },
      {
        "subcategoria": "fritos",
        "id": "saiyajin-maki",
        "nombre": "Saiyajin maki",
        "descripcion": "Relleno con sakana furai, queso crema, palta arrebozada en tempura y cubierto con salsa saiyajin y aros de cebolla crispy.",
        "precio": 33,
        "imagen": "assets/imagen_07_saiyajin_maki.webp"
      },
      {
        "subcategoria": "fritos",
        "id": "furai-maki",
        "nombre": "Furai maki",
        "descripcion": "Relleno con langostino al panko, queso crema y palta (arrebozado frito).",
        "precio": 32,
        "imagen": "assets/imagen_17_furai_maki.webp"
      },
      {
        "subcategoria": "fritos",
        "id": "mexicano-maki",
        "nombre": "Mexicano maki",
        "descripcion": "Relleno de pollo fried, queso crema y palta, cubierto con salsa guacamole, crispy de arroz y toques de chili.",
        "precio": 31,
        "imagen": "assets/mexicano_maki.webp"
      }
    ]
  },
  {
    "id": "bebidas",
    "nombre": "Bebidas",
    "filtros": [
      {
        "id": "all",
        "nombre": "Todas"
      },
      {
        "id": "cocteles",
        "nombre": "Cócteles"
      },
      {
        "id": "frozen",
        "nombre": "Frozen y Cremoladas"
      },
      {
        "id": "gaseosas-agua",
        "nombre": "Gaseosas y Agua"
      },
      {
        "id": "cervezas",
        "nombre": "Cervezas"
      },
      {
        "id": "calientes",
        "nombre": "Calientes"
      }
    ],
    "platos": [
      {
        "subcategoria": "cocteles",
        "id": "pisco-sour",
        "nombre": "Pisco Sour",
        "descripcion": "Clásico cóctel peruano preparado al momento en versión limón o maracuyá.",
        "imagen": "assets/08_pisco_sour.webp",
        "imagenAjuste": "contain",
        "variantes": [
          {
            "nombre": "Limón",
            "precio": 18,
            "imagen": "assets/08_pisco_sour.webp"
          },
          {
            "nombre": "Maracuyá",
            "precio": 18,
            "imagen": "assets/09_maracuya_sour.webp"
          }
        ]
      },
      {
        "subcategoria": "cocteles",
        "id": "mojito",
        "nombre": "Mojito",
        "descripcion": "Refrescante cóctel preparado con hierbabuena y un toque cítrico.",
        "imagen": "assets/11_mojito_clasico.webp",
        "imagenAjuste": "contain",
        "variantes": [
          {
            "nombre": "Clásico / Limón",
            "precio": 18,
            "imagen": "assets/11_mojito_clasico.webp"
          },
          {
            "nombre": "Maracuyá",
            "precio": 18,
            "imagen": "assets/mojito_maracuya.webp"
          },
          {
            "nombre": "Fresa",
            "precio": 18,
            "imagen": "assets/mojito_fresa.webp"
          },
          {
            "nombre": "Carambola",
            "precio": 18,
            "imagen": "assets/mojito_carambola.webp"
          },
          {
            "nombre": "Mango",
            "precio": 18,
            "imagen": "assets/mojito_mango.webp"
          }
        ]
      },
      {
        "subcategoria": "cocteles",
        "id": "chilcano",
        "nombre": "Chilcano",
        "descripcion": "Clásico cóctel peruano fresco y burbujeante, servido bien helado en tu sabor favorito.",
        "imagen": "assets/16_chilcano_clasico.webp",
        "imagenAjuste": "contain",
        "variantes": [
          {
            "nombre": "Clásico / Limón",
            "precio": 18,
            "imagen": "assets/16_chilcano_clasico.webp"
          },
          {
            "nombre": "Maracuyá",
            "precio": 18,
            "imagen": "assets/chilcano_maracuya.webp"
          },
          {
            "nombre": "Fresa",
            "precio": 18,
            "imagen": "assets/chilcano_fresa.webp"
          },
          {
            "nombre": "Carambola",
            "precio": 18,
            "imagen": "assets/chilcano_carambola.webp"
          },
          {
            "nombre": "Mango",
            "precio": 18,
            "imagen": "assets/chilcano_mango.webp"
          }
        ]
      },
      {
        "subcategoria": "cocteles",
        "id": "jarra-de-sangria",
        "nombre": "Jarra de Sangría",
        "descripcion": "Refrescante sangría en jarra bien fría, ideal para compartir en la mesa.",
        "precio": 30,
        "imagen": "assets/20_sangria_jarra_y_copas.webp",
        "imagenAjuste": "contain"
      },
      {
        "subcategoria": "frozen",
        "id": "frozen",
        "nombre": "Frozen",
        "descripcion": "Refrescante bebida frutal servida bien helada en tu sabor favorito, líquida o tipo cremolada.",
        "imagen": "assets/frozen_maracuya_liquido.webp",
        "imagenAjuste": "contain",
        "variantes": [
          {
            "nombre": "Maracuyá",
            "precio": 20,
            "imagen": "assets/frozen_maracuya_liquido.webp",
            "imagenCremolada": "assets/21_frozen_de_maracuya.webp"
          },
          {
            "nombre": "Limón",
            "precio": 20,
            "imagen": "assets/frozen_limon_liquido.webp",
            "imagenCremolada": "assets/frozen_limon_cremolada.webp"
          },
          {
            "nombre": "Mango",
            "precio": 20,
            "imagen": "assets/23_jugo_de_mango.webp",
            "imagenCremolada": "assets/frozen_mango_cremolada.webp"
          },
          {
            "nombre": "Fresa",
            "precio": 20,
            "imagen": "assets/frozen_fresa_liquido.webp",
            "imagenCremolada": "assets/24_frozen_de_fresa.webp"
          },
          {
            "nombre": "Carambola",
            "precio": 20,
            "imagen": "assets/frozen_carambola_liquido.webp",
            "imagenCremolada": "assets/25_frozen_amarillo.webp"
          },
          {
            "nombre": "Cura Todo",
            "precio": 20,
            "imagen": "assets/28_frozen_Cura_Todo.webp",
            "imagenCremolada": "assets/frozen_cura_todo_cremolada.webp"
          }
        ],
        "presentaciones": [
          {
            "nombre": "Líquido",
            "adicional": 0
          },
          {
            "nombre": "Cremolada",
            "adicional": 4
          }
        ]
      },
      {
        "subcategoria": "gaseosas-agua",
        "id": "agua-mineral",
        "nombre": "Agua Mineral",
        "descripcion": "Agua mineral sin gas bien helada (600 ml).",
        "precio": 4,
        "imagen": "assets/01_agua_san_mateo.webp",
        "imagenAjuste": "contain"
      },
      {
        "subcategoria": "gaseosas-agua",
        "id": "inca-kola",
        "nombre": "Inca Kola",
        "descripcion": "La gaseosa dorada del Perú, servida bien fría.",
        "imagen": "assets/02_inca_kola.webp",
        "imagenAjuste": "contain",
        "variantes": [
          {
            "nombre": "600 ml",
            "precio": 6,
            "imagen": "assets/02_inca_kola.webp"
          },
          {
            "nombre": "1 L",
            "precio": 10,
            "imagen": "assets/inca_kola_1l.webp"
          },
          {
            "nombre": "1.5 L",
            "precio": 13,
            "imagen": "assets/inca_kola_15l.webp"
          }
        ]
      },
      {
        "subcategoria": "gaseosas-agua",
        "id": "coca-cola",
        "nombre": "Coca Cola",
        "descripcion": "Refrescante gaseosa clásica servida bien helada.",
        "imagen": "assets/coca_cola_600ml.webp",
        "imagenAjuste": "contain",
        "variantes": [
          {
            "nombre": "600 ml",
            "precio": 6,
            "imagen": "assets/coca_cola_600ml.webp"
          },
          {
            "nombre": "1 L",
            "precio": 10,
            "imagen": "assets/coca_cola_1l.webp"
          },
          {
            "nombre": "1.5 L",
            "precio": 13,
            "imagen": "assets/03_coca_cola.webp"
          }
        ]
      },
      {
        "subcategoria": "cervezas",
        "id": "pilsen-callao",
        "nombre": "Pilsen Callao",
        "descripcion": "Cerveza rubia clásica peruana servida bien helada.",
        "precio": 10,
        "imagen": "assets/04_cerveza_pilsen_callao.webp",
        "imagenAjuste": "contain"
      },
      {
        "subcategoria": "cervezas",
        "id": "cusquena-dorada",
        "nombre": "Cusqueña Dorada",
        "descripcion": "Lager premium de sabor suave y equilibrado.",
        "precio": 12,
        "imagen": "assets/05_cerveza_cusquena_dorada.webp",
        "imagenAjuste": "contain"
      },
      {
        "subcategoria": "cervezas",
        "id": "cusquena-trigo",
        "nombre": "Cusqueña de Trigo",
        "descripcion": "Refrescante cerveza de trigo con cuerpo sedoso y notas afrutadas.",
        "precio": 12,
        "imagen": "assets/06_cerveza_cusquena_trigo.webp",
        "imagenAjuste": "contain"
      },
      {
        "subcategoria": "cervezas",
        "id": "cusquena-negra",
        "nombre": "Cusqueña Negra",
        "descripcion": "Cerveza oscura con notas tostadas y toque acaramelado.",
        "precio": 12,
        "imagen": "assets/07_cerveza_cusquena_negra.webp",
        "imagenAjuste": "contain"
      },
      {
        "subcategoria": "calientes",
        "id": "cafe",
        "nombre": "Café",
        "descripcion": "Café recién pasado, aromático y caliente para acompañar tu visita.",
        "precio": 5,
        "imagen": "assets/26_cafe.webp",
        "imagenAjuste": "contain"
      },
      {
        "subcategoria": "calientes",
        "id": "infusiones",
        "nombre": "Infusiones",
        "descripcion": "Infusión caliente, ligera y aromática, ideal para disfrutar después de comer.",
        "precio": 5,
        "imagen": "assets/27_infusion.webp",
        "imagenAjuste": "contain"
      }
    ]
  }
];
