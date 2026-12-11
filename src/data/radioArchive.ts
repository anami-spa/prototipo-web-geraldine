// Generado por scripts/importar-linktree.py desde linktr.ee/aprendeaemprender.radio (importación única, 11-dic-2026).
// Títulos y enlaces son los que puso Geraldine; las categorías salen de scripts/categorias-radio.csv.
import type { RadioCategoryId } from './radioCategories';

export interface RadioArchiveItem {
  /** ID de YouTube; ausente si el capítulo está en otra plataforma. */
  id?: string;
  /** Enlace externo cuando no es YouTube. */
  url?: string;
  /** Carpeta del Linktree, con la etiqueta de Geraldine. */
  mes: string;
  /** Fecha de publicación en YouTube (AAAA-MM-DD). */
  fecha?: string;
  /** Duración en segundos. */
  duracion?: number;
  /** Solo si la descripción del video aporta algo más que el nombre del programa. */
  descripcion?: string;
  segmentos: { titulo: string; categoria: RadioCategoryId }[];
}

export const RADIO_ARCHIVE: RadioArchiveItem[] = [
  {
    "id": "1RHmFYrxBlU",
    "mes": "Diciembre 2026",
    "fecha": "2026-12-10",
    "duracion": 3765,
    "segmentos": [
      {
        "titulo": "Bloque 2: Sabina Bustos, reconimiento UST",
        "categoria": "educacion"
      },
      {
        "titulo": "Bloque 1: Alejandro San Martín, estudiante UST",
        "categoria": "educacion"
      }
    ]
  },
  {
    "id": "ev3HPir7RtM",
    "mes": "Diciembre 2026",
    "fecha": "2026-12-08",
    "duracion": 3731,
    "segmentos": [
      {
        "titulo": "Felipe Rosales y Katherine Bravo",
        "categoria": "educacion"
      }
    ]
  },
  {
    "id": "G8_E4Qieb_U",
    "mes": "Diciembre 2026",
    "fecha": "2026-12-05",
    "duracion": 3491,
    "segmentos": [
      {
        "titulo": "Facultad de Ingeniería y Negocios de la UST",
        "categoria": "educacion"
      }
    ]
  },
  {
    "id": "PSwcbF_L5ks",
    "mes": "Diciembre 2026",
    "fecha": "2026-12-03",
    "duracion": 4091,
    "segmentos": [
      {
        "titulo": "Vosko Diseño Modular",
        "categoria": "comercio"
      },
      {
        "titulo": "Kevin Gayoso / Corparauco",
        "categoria": "ecosistema"
      }
    ]
  },
  {
    "id": "8F-6rfz3yI8",
    "mes": "Noviembre 2026",
    "fecha": "2026-12-01",
    "duracion": 3567,
    "segmentos": [
      {
        "titulo": "Ignacio & Pablo www.agenciativa.cl",
        "categoria": "marketing"
      }
    ]
  },
  {
    "id": "PTHoHRqcEWw",
    "mes": "Noviembre 2026",
    "fecha": "2026-11-28",
    "duracion": 3859,
    "segmentos": [
      {
        "titulo": "Ignacio Sepúlveda / www.somosveci.cl",
        "categoria": "tecnologia"
      },
      {
        "titulo": "Elizabeth Abarzúa",
        "categoria": "por-confirmar"
      }
    ]
  },
  {
    "id": "aWHMIKRTfok",
    "mes": "Noviembre 2026",
    "fecha": "2026-11-26",
    "duracion": 3746,
    "segmentos": [
      {
        "titulo": "Ana Jara / Agua purificada Hidratación Celestial",
        "categoria": "comercio"
      },
      {
        "titulo": "Pamela Martínez Fredes / Grido helados de Villa San Pedro",
        "categoria": "gastronomia"
      }
    ]
  },
  {
    "id": "H3JFGpDrDJw",
    "mes": "Noviembre 2026",
    "fecha": "2026-11-17",
    "duracion": 3363,
    "segmentos": [
      {
        "titulo": "Cristian Sánchez Salas / www.kontactacloud.cl",
        "categoria": "tecnologia"
      }
    ]
  },
  {
    "id": "gbI15cxOpqc",
    "mes": "Noviembre 2026",
    "fecha": "2026-11-14",
    "duracion": 3820,
    "segmentos": [
      {
        "titulo": "Constanza Schuler y Jenipher Riquelme / @rediversas",
        "categoria": "ecosistema"
      }
    ]
  },
  {
    "id": "bb9FlcuQADw",
    "mes": "Noviembre 2026",
    "fecha": "2026-11-12",
    "duracion": 3779,
    "segmentos": [
      {
        "titulo": "Anita Bareyns y Romanette Aguilera",
        "categoria": "por-confirmar"
      }
    ]
  },
  {
    "id": "ejHezdeNXzU",
    "mes": "Noviembre 2026",
    "fecha": "2026-11-10",
    "duracion": 3779,
    "segmentos": [
      {
        "titulo": "Carla Parra Loyola www.pyacontable.cl",
        "categoria": "finanzas"
      }
    ]
  },
  {
    "id": "u1pTJaQhrvg",
    "mes": "Noviembre 2026",
    "fecha": "2026-11-07",
    "duracion": 3823,
    "segmentos": [
      {
        "titulo": "Rediversas: Nadia Salazar / Verónica Merino",
        "categoria": "ecosistema"
      }
    ]
  },
  {
    "id": "UpC-Okljw-0",
    "mes": "Noviembre 2026",
    "fecha": "2026-11-05",
    "duracion": 3819,
    "segmentos": [
      {
        "titulo": "Felipe Inzunza (bloque 2)",
        "categoria": "por-confirmar"
      },
      {
        "titulo": "Camila Bastidas (Bloque 1 )",
        "categoria": "por-confirmar"
      }
    ]
  },
  {
    "id": "g2ybYnYk4fQ",
    "mes": "Noviembre 2026",
    "fecha": "2026-11-03",
    "duracion": 3709,
    "segmentos": [
      {
        "titulo": "Felipe Rosales",
        "categoria": "educacion"
      }
    ]
  },
  {
    "id": "fWIa6uKZbs8",
    "mes": "Octubre 2026",
    "fecha": "2026-10-31",
    "duracion": 3631,
    "segmentos": [
      {
        "titulo": "Carolina Garcia y Paulina Pedreros / Rediversas",
        "categoria": "ecosistema"
      }
    ]
  },
  {
    "id": "eRyexugXTqs",
    "mes": "Octubre 2026",
    "fecha": "2026-10-29",
    "duracion": 3614,
    "segmentos": [
      {
        "titulo": "Cristian Sánchez Salas / www.kontactacloud.cl",
        "categoria": "tecnologia"
      }
    ]
  },
  {
    "id": "-sn_baXbO5Q",
    "mes": "Octubre 2026",
    "fecha": "2026-10-27",
    "duracion": 3776,
    "segmentos": [
      {
        "titulo": "Ignacio y Pablo / @tiva.digital",
        "categoria": "marketing"
      }
    ]
  },
  {
    "id": "FeMMk_HYQ9M",
    "mes": "Octubre 2026",
    "fecha": "2026-10-24",
    "duracion": 3931,
    "segmentos": [
      {
        "titulo": "Carolina Roco / Kelly Ayala",
        "categoria": "por-confirmar"
      }
    ]
  },
  {
    "id": "dYMUis4xFBc",
    "mes": "Octubre 2026",
    "fecha": "2026-10-22",
    "duracion": 3661,
    "segmentos": [
      {
        "titulo": "Ecosistema LA / Andrea Chivatá",
        "categoria": "ecosistema"
      }
    ]
  },
  {
    "id": "CpwOqv3_Ufs",
    "mes": "Octubre 2026",
    "fecha": "2026-10-20",
    "duracion": 3649,
    "segmentos": [
      {
        "titulo": "Cristian Sánchez / KontactaCloud",
        "categoria": "tecnologia"
      }
    ]
  },
  {
    "id": "ueeQlpKKT7U",
    "mes": "Mayo 2026",
    "fecha": "2026-05-30",
    "duracion": 3703,
    "segmentos": [
      {
        "titulo": "Carlos Zoñez @lamarka33",
        "categoria": "marketing"
      }
    ]
  },
  {
    "id": "qFWIlk3xkjE",
    "mes": "Mayo 2026",
    "fecha": "2026-05-28",
    "duracion": 3780,
    "segmentos": [
      {
        "titulo": "TIVA agencia de marketing digital",
        "categoria": "marketing"
      }
    ]
  },
  {
    "id": "Mtux7Ixtm0g",
    "mes": "Mayo 2026",
    "fecha": "2026-05-26",
    "duracion": 3752,
    "segmentos": [
      {
        "titulo": "Felipe Rosales @proferosales",
        "categoria": "educacion"
      }
    ]
  },
  {
    "id": "FxXCF9T1img",
    "mes": "Mayo 2026",
    "fecha": "2026-05-23",
    "duracion": 3745,
    "segmentos": [
      {
        "titulo": "Cristian Sanchez",
        "categoria": "tecnologia"
      }
    ]
  },
  {
    "id": "uBIh8KcScV0",
    "mes": "Mayo 2026",
    "fecha": "2026-05-21",
    "duracion": 3882,
    "segmentos": [
      {
        "titulo": "Gabriel Bello y Gonzalo del Rio / Ecosistema Biobío",
        "categoria": "ecosistema"
      }
    ]
  },
  {
    "id": "oAmdoQiOkxw",
    "mes": "Mayo 2026",
    "fecha": "2026-05-19",
    "duracion": 3722,
    "segmentos": [
      {
        "titulo": "Hector Puentes / Funeraria Concepto",
        "categoria": "comercio"
      }
    ]
  },
  {
    "id": "jiFU0pL3FEc",
    "mes": "Mayo 2026",
    "fecha": "2026-05-16",
    "duracion": 3779,
    "segmentos": [
      {
        "titulo": "Cristina Suarez y Fernanda Cuello / rediversas",
        "categoria": "ecosistema"
      }
    ]
  },
  {
    "id": "SiMh9-FgbZU",
    "mes": "Mayo 2026",
    "fecha": "2026-05-14",
    "duracion": 3946,
    "segmentos": [
      {
        "titulo": "Abigail Orellana / Jeannette Indira",
        "categoria": "por-confirmar"
      }
    ]
  },
  {
    "id": "ydS1k4B2Ixo",
    "mes": "Mayo 2026",
    "fecha": "2026-05-12",
    "duracion": 3999,
    "segmentos": [
      {
        "titulo": "Oscar Gutierrez / experto en IA",
        "categoria": "tecnologia"
      }
    ]
  },
  {
    "id": "yyrFfKJ2Lcg",
    "mes": "Mayo 2026",
    "fecha": "2026-05-09",
    "duracion": 3822,
    "segmentos": [
      {
        "titulo": "Mónica Pastén / Rimval",
        "categoria": "por-confirmar"
      }
    ]
  },
  {
    "id": "udV77XJlOFA",
    "mes": "Mayo 2026",
    "fecha": "2026-05-07",
    "duracion": 3851,
    "segmentos": [
      {
        "titulo": "José Miguel Erices y Débora Vejar",
        "categoria": "salud"
      }
    ]
  },
  {
    "id": "1XmoUNxKFdc",
    "mes": "Mayo 2026",
    "fecha": "2026-05-05",
    "duracion": 3756,
    "segmentos": [
      {
        "titulo": "Carla Parra Loyola",
        "categoria": "finanzas"
      }
    ]
  },
  {
    "id": "UqDo7HLzkU0",
    "mes": "Abril, 2026",
    "fecha": "2026-04-30",
    "duracion": 3633,
    "segmentos": [
      {
        "titulo": "Kote Andrewartha",
        "categoria": "por-confirmar"
      }
    ]
  },
  {
    "id": "4XTQaS2Idg0",
    "mes": "Abril, 2026",
    "fecha": "2026-04-28",
    "duracion": 3821,
    "segmentos": [
      {
        "titulo": "Tiva Agencia de Marketing digital",
        "categoria": "marketing"
      }
    ]
  },
  {
    "id": "4ws07zeOrIE",
    "mes": "Abril, 2026",
    "fecha": "2026-04-23",
    "duracion": 3823,
    "segmentos": [
      {
        "titulo": "Kevin Morales y Oscar Gutierrez",
        "categoria": "por-confirmar"
      },
      {
        "titulo": "Tomás Poch",
        "categoria": "por-confirmar"
      }
    ]
  },
  {
    "id": "haMll1PnpJQ",
    "mes": "Abril, 2026",
    "fecha": "2026-04-21",
    "duracion": 3915,
    "segmentos": [
      {
        "titulo": "Noelia Carrasco @cartasdenoe",
        "categoria": "por-confirmar"
      }
    ]
  },
  {
    "id": "135ogWvlS5w",
    "mes": "Abril, 2026",
    "fecha": "2026-04-18",
    "duracion": 3801,
    "segmentos": [
      {
        "titulo": "Gonzalo del Río y Patricia Cruz",
        "categoria": "por-confirmar"
      }
    ]
  },
  {
    "id": "d1c9R87XovY",
    "mes": "Abril, 2026",
    "fecha": "2026-04-16",
    "duracion": 3837,
    "descripcion": "APRENDE  A EMPRENDER EN RADIO FEMENINA FM.",
    "segmentos": [
      {
        "titulo": "Bloque 2: Vanessa Rojas Roa",
        "categoria": "por-confirmar"
      },
      {
        "titulo": "Bloque 1: Camila Beltrán",
        "categoria": "tecnologia"
      }
    ]
  },
  {
    "id": "0_2VBrxnN5U",
    "mes": "Abril, 2026",
    "fecha": "2026-04-14",
    "duracion": 3791,
    "descripcion": "APRENDE A APRENDER EN RADIO FEMENINA FM.",
    "segmentos": [
      {
        "titulo": "Daniela Sandoval y Ulises Sepulveda",
        "categoria": "por-confirmar"
      }
    ]
  },
  {
    "id": "NJlvxqng2mQ",
    "mes": "Abril, 2026",
    "fecha": "2026-04-11",
    "duracion": 3825,
    "segmentos": [
      {
        "titulo": "Bloque 2: Marjorie Zapata de Bienestar corporativo Chile",
        "categoria": "salud"
      },
      {
        "titulo": "Bloque 1: Mabel Salazar de Tazón de aromas",
        "categoria": "por-confirmar"
      }
    ]
  },
  {
    "id": "9vWIzUMH7eQ",
    "mes": "Abril, 2026",
    "fecha": "2026-04-09",
    "duracion": 3779,
    "segmentos": [
      {
        "titulo": "Bloque 2: Ecosistema Coquimbo",
        "categoria": "ecosistema"
      },
      {
        "titulo": "Bloque 1: Carolina Catalán",
        "categoria": "por-confirmar"
      }
    ]
  },
  {
    "id": "viaB48SyOtM",
    "mes": "Abril, 2026",
    "fecha": "2026-04-07",
    "duracion": 3764,
    "segmentos": [
      {
        "titulo": "Evelyn Venegas",
        "categoria": "por-confirmar"
      }
    ]
  },
  {
    "id": "HWRF8IAquFk",
    "mes": "Abril, 2026",
    "fecha": "2026-03-31",
    "duracion": 3715,
    "segmentos": [
      {
        "titulo": "Romanette y Anita",
        "categoria": "por-confirmar"
      }
    ]
  },
  {
    "id": "aVd69sdHBpU",
    "mes": "Marzo, 2026",
    "fecha": "2026-03-28",
    "duracion": 3932,
    "segmentos": [
      {
        "titulo": "Martín Ortega y Matias Troncoso",
        "categoria": "por-confirmar"
      }
    ]
  },
  {
    "id": "sKdFHdSIcIk",
    "mes": "Marzo, 2026",
    "fecha": "2026-03-26",
    "duracion": 3742,
    "segmentos": [
      {
        "titulo": "Helga Roggendorf y Guillermina Figueroa",
        "categoria": "por-confirmar"
      }
    ]
  },
  {
    "id": "jJEkw6p8fP8",
    "mes": "Marzo, 2026",
    "fecha": "2026-03-24",
    "duracion": 3925,
    "segmentos": [
      {
        "titulo": "Martín Segner y Gonzalo del Río,  Made inn Conce",
        "categoria": "ecosistema"
      }
    ]
  },
  {
    "id": "IgKYKwv8Ud8",
    "mes": "Marzo, 2026",
    "fecha": "2026-03-21",
    "duracion": 3731,
    "segmentos": [
      {
        "titulo": "Bloque 2: Vicente Reyes / speaker Made inn Conce",
        "categoria": "ecosistema"
      },
      {
        "titulo": "Bloque 1: José Miguel Flores /spekaer made inn Conce",
        "categoria": "ecosistema"
      }
    ]
  },
  {
    "id": "OcRQ2AdynZ0",
    "mes": "Marzo, 2026",
    "fecha": "2026-03-19",
    "duracion": 3963,
    "segmentos": [
      {
        "titulo": "Bloque 2: Angela Castro / Tessere Tejidos",
        "categoria": "comercio"
      },
      {
        "titulo": "Bloque 1: Erika la Profe de Mate",
        "categoria": "educacion"
      }
    ]
  },
  {
    "id": "4kixHiInofg",
    "mes": "Marzo, 2026",
    "fecha": "2026-03-17",
    "duracion": 3806,
    "segmentos": [
      {
        "titulo": "John Oviedo y José Barrientos/ Ecosistema LA",
        "categoria": "ecosistema"
      }
    ]
  },
  {
    "id": "OYFJrID1_aM",
    "mes": "Marzo, 2026",
    "fecha": "2026-03-14",
    "duracion": 3117,
    "segmentos": [
      {
        "titulo": "Emprendedoras de REDIVERSAS",
        "categoria": "ecosistema"
      }
    ]
  },
  {
    "id": "9klI4_Dw-CM",
    "mes": "Marzo, 2026",
    "fecha": "2026-03-12",
    "duracion": 3781,
    "segmentos": [
      {
        "titulo": "2º Bloque: Sergio Cárdenas",
        "categoria": "por-confirmar"
      },
      {
        "titulo": "1º Bloque: Iván Fierro / Startupbiobio",
        "categoria": "ecosistema"
      }
    ]
  },
  {
    "id": "4Vdpbvc8xkk",
    "mes": "Marzo, 2026",
    "fecha": "2026-03-10",
    "duracion": 3645,
    "segmentos": [
      {
        "titulo": "Felipe Rosales @proferosales",
        "categoria": "educacion"
      }
    ]
  },
  {
    "id": "7atUVT3CgvY",
    "mes": "Marzo, 2026",
    "fecha": "2026-03-07",
    "duracion": 3814,
    "segmentos": [
      {
        "titulo": "Tiva Agencia de Marketing Digital",
        "categoria": "marketing"
      }
    ]
  },
  {
    "id": "g44LU6efj6o",
    "mes": "Marzo, 2026",
    "fecha": "2026-03-05",
    "duracion": 3762,
    "segmentos": [
      {
        "titulo": "Geraldine Hyde Toro",
        "categoria": "por-confirmar"
      }
    ]
  },
  {
    "id": "I0iCc0xYXfQ",
    "mes": "Marzo, 2026",
    "fecha": "2026-03-03",
    "duracion": 3984,
    "segmentos": [
      {
        "titulo": "Carla Parra Loyola / P&A Contable",
        "categoria": "finanzas"
      }
    ]
  },
  {
    "id": "7rCbFKxApts",
    "mes": "Febrero, 2026",
    "fecha": "2026-02-28",
    "duracion": 3827,
    "segmentos": [
      {
        "titulo": "Natalia Velasco y Matias Gonzalez",
        "categoria": "por-confirmar"
      },
      {
        "titulo": "Marcela Donetch",
        "categoria": "por-confirmar"
      }
    ]
  },
  {
    "id": "jmihpzPA3xw",
    "mes": "Febrero, 2026",
    "fecha": "2026-02-26",
    "duracion": 3712,
    "segmentos": [
      {
        "titulo": "Javier Fariña Roggendorf / Pasteleria Roggendorf",
        "categoria": "gastronomia"
      }
    ]
  },
  {
    "id": "kHUXnBShplM",
    "mes": "Febrero, 2026",
    "fecha": "2026-02-24",
    "duracion": 3854,
    "segmentos": [
      {
        "titulo": "Elizabeth Melio / home school Concepción",
        "categoria": "educacion"
      }
    ]
  },
  {
    "id": "mctNq0a8v7g",
    "mes": "Febrero, 2026",
    "fecha": "2026-02-21",
    "duracion": 3883,
    "segmentos": [
      {
        "titulo": "Enzo Pandolfi Price / Vinos Pandolfi Price",
        "categoria": "gastronomia"
      }
    ]
  },
  {
    "id": "oXcnDEcVpgc",
    "mes": "Febrero, 2026",
    "fecha": "2026-02-19",
    "duracion": 3781,
    "segmentos": [
      {
        "titulo": "Corparauco y Martin Plaza de El mundo en Madera",
        "categoria": "ecosistema"
      }
    ]
  },
  {
    "id": "U8Mg5SQ2kPk",
    "mes": "Febrero, 2026",
    "fecha": "2026-02-17",
    "duracion": 3711,
    "segmentos": [
      {
        "titulo": "Fracisco y Matías/ Ecosistema LA",
        "categoria": "ecosistema"
      }
    ]
  },
  {
    "id": "UM01WJBY1cA",
    "mes": "Febrero, 2026",
    "fecha": "2026-02-14",
    "duracion": 3650,
    "segmentos": [
      {
        "titulo": "Gabriel Bello / Capital digital h Southerncom",
        "categoria": "marketing"
      }
    ]
  },
  {
    "id": "mE_DUmXd2to",
    "mes": "Febrero, 2026",
    "fecha": "2026-02-12",
    "duracion": 4008,
    "segmentos": [
      {
        "titulo": "Carolina y Soraya / Ecosistema Biobío",
        "categoria": "ecosistema"
      }
    ]
  },
  {
    "id": "JZzhnksB7j0",
    "mes": "Febrero, 2026",
    "fecha": "2026-02-10",
    "duracion": 3785,
    "segmentos": [
      {
        "titulo": "Bloque 2: Nicoletta Pranzini Canessa",
        "categoria": "por-confirmar"
      },
      {
        "titulo": "Bloque 1: Terraza Puya",
        "categoria": "gastronomia"
      }
    ]
  },
  {
    "id": "1mXm7HTJ7xU",
    "mes": "Febrero, 2026",
    "fecha": "2026-02-07",
    "duracion": 3735,
    "descripcion": "VIERNES 06 DE  FEBRERO 2026",
    "segmentos": [
      {
        "titulo": "Ignacio Díaz y Pablo Avendaño / Tiva  Agencia de marketing",
        "categoria": "marketing"
      }
    ]
  },
  {
    "id": "RUkrEW75o1k",
    "mes": "Febrero, 2026",
    "fecha": "2026-02-05",
    "duracion": 3832,
    "descripcion": "MIERCOLES 04 FEBRERO 2026",
    "segmentos": [
      {
        "titulo": "Facultad de Ingeniería UST",
        "categoria": "educacion"
      }
    ]
  },
  {
    "id": "HD0s8IBSlLY",
    "mes": "Febrero, 2026",
    "fecha": "2026-02-03",
    "duracion": 3722,
    "segmentos": [
      {
        "titulo": "Carla Parra Loyola, CEO de PYAContable y Cloudconta",
        "categoria": "finanzas"
      }
    ]
  },
  {
    "id": "3hT_aEA1RGY",
    "mes": "Enero, 2026",
    "fecha": "2026-01-29",
    "duracion": 3875,
    "segmentos": [
      {
        "titulo": "Nicoll Castillo y Jéssica Jara / London Bridge",
        "categoria": "por-confirmar"
      }
    ]
  },
  {
    "id": "POGQhnLcBVY",
    "mes": "Enero, 2026",
    "fecha": "2026-01-27",
    "duracion": 3837,
    "segmentos": [
      {
        "titulo": "Susana Pavez, restaurant en  Colcura y Ruby Henriquez, Cabañas Rukamallin de Arauco",
        "categoria": "turismo"
      }
    ]
  },
  {
    "id": "8CmWuTX0kSw",
    "mes": "Enero, 2026",
    "fecha": "2026-01-24",
    "duracion": 3703,
    "descripcion": "APRENDE  A EMPRENDER EN RADIO FEMENINA FM.",
    "segmentos": [
      {
        "titulo": "Marisol Rosell, diseño de interiores y Romy Garcés, conecta Chile con Egipto",
        "categoria": "comercio"
      }
    ]
  },
  {
    "id": "mlcH9-Pf5bE",
    "mes": "Enero, 2026",
    "fecha": "2026-01-22",
    "duracion": 3993,
    "segmentos": [
      {
        "titulo": "Carreras de Ingeniería y Emprendimiento en UST",
        "categoria": "educacion"
      }
    ]
  },
  {
    "id": "SUUelw0UFkg",
    "mes": "Enero, 2026",
    "fecha": "2026-01-20",
    "duracion": 3792,
    "segmentos": [
      {
        "titulo": "Enrique Sandoval y Diego Gallardo, Ecosistema LA",
        "categoria": "ecosistema"
      }
    ]
  },
  {
    "id": "n5VQmfWcwhA",
    "mes": "Enero, 2026",
    "fecha": "2026-01-17",
    "duracion": 4046,
    "segmentos": [
      {
        "titulo": "Yubiza Zizak de Cyma Salud",
        "categoria": "salud"
      }
    ]
  },
  {
    "id": "kFXh2o7Fm4A",
    "mes": "Enero, 2026",
    "fecha": "2026-01-15",
    "duracion": 3858,
    "segmentos": [
      {
        "titulo": "Ingeniería UST más Emprendimiento e Innovación",
        "categoria": "educacion"
      }
    ]
  },
  {
    "id": "fVO75AHyJ5Y",
    "mes": "Enero, 2026",
    "fecha": "2026-01-13",
    "duracion": 3761,
    "segmentos": [
      {
        "titulo": "Camila Arredondo y Macarena Sánchez",
        "categoria": "por-confirmar"
      }
    ]
  },
  {
    "id": "LaN7kuo73kc",
    "mes": "Enero, 2026",
    "fecha": "2026-01-10",
    "duracion": 3732,
    "segmentos": [
      {
        "titulo": "Ignacio y Pablo, Tiva Agencia de MArketing Digital",
        "categoria": "marketing"
      }
    ]
  },
  {
    "id": "yCElx1-OmVM",
    "mes": "Enero, 2026",
    "fecha": "2026-01-09",
    "duracion": 3564,
    "segmentos": [
      {
        "titulo": "Carola Lemusse y Gonzalo del Río, Ecosistema Biobío",
        "categoria": "ecosistema"
      }
    ]
  },
  {
    "id": "59PGPUR2fLU",
    "mes": "Enero, 2026",
    "fecha": "2026-01-06",
    "duracion": 3465,
    "segmentos": [
      {
        "titulo": "Carla Parra, CEO de PYAContable",
        "categoria": "finanzas"
      }
    ]
  },
  {
    "id": "1Al7640Syj8",
    "mes": "Enero, 2026",
    "fecha": "2026-01-03",
    "duracion": 3542,
    "descripcion": "VIERNES 02 ENERO 2026",
    "segmentos": [
      {
        "titulo": "Claudia Rivas, Dueña de la Cabaña Restobar de Playa blanca",
        "categoria": "turismo"
      }
    ]
  },
  {
    "id": "iMwompkPeIk",
    "mes": "Diciembre, 2025",
    "fecha": "2025-12-30",
    "duracion": 3810,
    "segmentos": [
      {
        "titulo": "Francisco Sánchez y Lorena Silva / Corparauco",
        "categoria": "ecosistema"
      }
    ]
  },
  {
    "id": "BDk0sr4H3EU",
    "mes": "Diciembre, 2025",
    "fecha": "2025-12-27",
    "duracion": 3860,
    "descripcion": "VIERNES 6 DE DICIEMBRE 2025",
    "segmentos": [
      {
        "titulo": "Ignacio y Pablo / Agencia Tiva Marketing Digital",
        "categoria": "marketing"
      }
    ]
  },
  {
    "id": "wECnmeqBUAE",
    "mes": "Diciembre, 2025",
    "fecha": "2025-12-23",
    "duracion": 3945,
    "segmentos": [
      {
        "titulo": "Camila Jure y Tomás González / Ecosistema LA",
        "categoria": "ecosistema"
      }
    ]
  },
  {
    "id": "td4To8y8PHg",
    "mes": "Diciembre, 2025",
    "fecha": "2025-12-20",
    "duracion": 3529,
    "segmentos": [
      {
        "titulo": "Valeria Arancibia y Carolina Catalán",
        "categoria": "por-confirmar"
      }
    ]
  },
  {
    "id": "VSSL0kjt0iA",
    "mes": "Diciembre, 2025",
    "fecha": "2025-12-18",
    "duracion": 3633,
    "segmentos": [
      {
        "titulo": "Ingenieria UST/ Aprender e Innovar",
        "categoria": "educacion"
      }
    ]
  },
  {
    "id": "61OgfCGEF4A",
    "mes": "Diciembre, 2025",
    "fecha": "2025-12-16",
    "duracion": 3859,
    "segmentos": [
      {
        "titulo": "Cristian Sánchez y Álvaro Illanes",
        "categoria": "tecnologia"
      }
    ]
  },
  {
    "id": "jlthoDLnOeA",
    "mes": "Diciembre, 2025",
    "fecha": "2025-12-13",
    "duracion": 3758,
    "segmentos": [
      {
        "titulo": "Maxing / Programa de Integridad para licitar",
        "categoria": "finanzas"
      }
    ]
  },
  {
    "id": "ltXD6q8r2SA",
    "mes": "Diciembre, 2025",
    "fecha": "2025-12-11",
    "duracion": 4004,
    "segmentos": [
      {
        "titulo": "Paula Valencia Y Geraldine Manríquez",
        "categoria": "por-confirmar"
      }
    ]
  },
  {
    "id": "3i-zlGGJGJA",
    "mes": "Diciembre, 2025",
    "fecha": "2025-12-06",
    "duracion": 3827,
    "segmentos": [
      {
        "titulo": "MAxing / Certificado de Integridad",
        "categoria": "finanzas"
      }
    ]
  },
  {
    "id": "6qxgQtlz9HU",
    "mes": "Diciembre, 2025",
    "fecha": "2025-12-04",
    "duracion": 3750,
    "segmentos": [
      {
        "titulo": "Camila Beltrán \"Permacultura Tech\" y Carlos Lagos \"Rebot\"",
        "categoria": "tecnologia"
      }
    ]
  },
  {
    "id": "RUWl0cUgyjs",
    "mes": "Diciembre, 2025",
    "fecha": "2025-12-02",
    "duracion": 3908,
    "descripcion": "APRENDE A EMPRENDER EN RADIO FEMNINA FM.",
    "segmentos": [
      {
        "titulo": "Carla Parra Loyola / Cloudconta",
        "categoria": "finanzas"
      }
    ]
  },
  {
    "id": "TWTOltYA_pA",
    "mes": "Noviembre, 2025",
    "fecha": "2025-11-29",
    "duracion": 3777,
    "segmentos": [
      {
        "titulo": "Tiva / Agencia de MArketing Digital",
        "categoria": "marketing"
      }
    ]
  },
  {
    "id": "GC_bcIWfLCc",
    "mes": "Noviembre, 2025",
    "fecha": "2025-11-27",
    "duracion": 3679,
    "segmentos": [
      {
        "titulo": "Ingenieria Civil Industrial / UST",
        "categoria": "educacion"
      }
    ]
  },
  {
    "id": "kGBACz_mZrE",
    "mes": "Noviembre, 2025",
    "fecha": "2025-11-25",
    "duracion": 3796,
    "descripcion": "LUNES 24 NOVIEMBRE 2025",
    "segmentos": [
      {
        "titulo": "Alejandro Parada / Arauco",
        "categoria": "por-confirmar"
      },
      {
        "titulo": "Victor Rosales / Ditnova",
        "categoria": "tecnologia"
      }
    ]
  },
  {
    "id": "1i6HDYvpNio",
    "mes": "Noviembre, 2025",
    "fecha": "2025-11-20",
    "duracion": 3772,
    "descripcion": "MERCOLES 19 NOVIEMBRE 2025",
    "segmentos": [
      {
        "titulo": "Cristhian Beltrán / Desafío Futuro Inclusivo",
        "categoria": "ecosistema"
      }
    ]
  },
  {
    "id": "g71zJmC248k",
    "mes": "Noviembre, 2025",
    "fecha": "2025-11-19",
    "duracion": 3805,
    "segmentos": [
      {
        "titulo": "MAxing / Programa de Integridad",
        "categoria": "finanzas"
      }
    ]
  },
  {
    "id": "lhPeoJRWqjU",
    "mes": "Noviembre, 2025",
    "fecha": "2025-11-18",
    "duracion": 3811,
    "segmentos": [
      {
        "titulo": "Facultad de Ingeniería Universidad Santo Tomás",
        "categoria": "educacion"
      }
    ]
  },
  {
    "id": "EORoO-5jph8",
    "mes": "Noviembre, 2025",
    "fecha": "2025-11-15",
    "duracion": 3853,
    "segmentos": [
      {
        "titulo": "Paula Valencia & MAchuca",
        "categoria": "por-confirmar"
      }
    ]
  },
  {
    "id": "OHhTfNbqK68",
    "mes": "Noviembre, 2025",
    "fecha": "2025-11-13",
    "duracion": 3658,
    "segmentos": [
      {
        "titulo": "Estefanía Durán / Ferreteria El Galpón de Saltos del Laja",
        "categoria": "comercio"
      },
      {
        "titulo": "Carolina San MArtin / El rincón de Phiba",
        "categoria": "por-confirmar"
      }
    ]
  },
  {
    "id": "bt_U-t0QFSI",
    "mes": "Noviembre, 2025",
    "fecha": "2025-11-08",
    "duracion": 3737,
    "descripcion": "APRENDE A EMPRENDER EN RADIO FEMNINA FM.",
    "segmentos": [
      {
        "titulo": "Ecosistema Emprendimiento de Los Angeles",
        "categoria": "ecosistema"
      },
      {
        "titulo": "Maxing / Programa de Integridad",
        "categoria": "finanzas"
      }
    ]
  },
  {
    "id": "lKwQSXDQOw0",
    "mes": "Noviembre, 2025",
    "fecha": "2025-11-06",
    "duracion": 3608,
    "segmentos": [
      {
        "titulo": "Eduardo Pooley - Cofundador EtMday",
        "categoria": "por-confirmar"
      }
    ]
  },
  {
    "id": "f6zu_vaGDeY",
    "mes": "Noviembre, 2025",
    "fecha": "2025-11-04",
    "duracion": 3901,
    "segmentos": [
      {
        "titulo": "Carla Parra - CEO de PYA Contable",
        "categoria": "finanzas"
      }
    ]
  },
  {
    "id": "EmyPiobmRCc",
    "mes": "Octubre, 2025",
    "fecha": "2025-10-29",
    "duracion": 3798,
    "segmentos": [
      {
        "titulo": "TIVA Agencia de Marketing Digital",
        "categoria": "marketing"
      }
    ]
  },
  {
    "id": "eZC9bZhziV0",
    "mes": "Octubre, 2025",
    "fecha": "2025-10-22",
    "duracion": 3772,
    "descripcion": "MARTES 21 DE OCTUBRE 2025",
    "segmentos": [
      {
        "titulo": "Paula Valencia y Maritza Valdebenito",
        "categoria": "por-confirmar"
      }
    ]
  },
  {
    "id": "_LabqIKiOME",
    "mes": "Octubre, 2025",
    "fecha": "2025-10-21",
    "duracion": 3808,
    "descripcion": "LUNES 20 DE OCTUBRE 2025",
    "segmentos": [
      {
        "titulo": "Terraza Puya",
        "categoria": "gastronomia"
      }
    ]
  },
  {
    "id": "6_rX6P2R6iQ",
    "mes": "Octubre, 2025",
    "fecha": "2025-10-17",
    "duracion": 3707,
    "segmentos": [
      {
        "titulo": "Luz Cabrera y Massiel Concha",
        "categoria": "por-confirmar"
      }
    ]
  },
  {
    "id": "H3Z9slq4jiU",
    "mes": "Octubre, 2025",
    "fecha": "2025-10-15",
    "duracion": 3763,
    "descripcion": "MARTES 14 DE OCTUBRE 2025",
    "segmentos": [
      {
        "titulo": "Paola Pezo y Soraya Montecinos",
        "categoria": "por-confirmar"
      }
    ]
  },
  {
    "id": "y9tiQokyo0I",
    "mes": "Octubre, 2025",
    "fecha": "2025-10-10",
    "duracion": 3709,
    "descripcion": "JUEVES 09 OCTUBRE 25",
    "segmentos": [
      {
        "titulo": "Fortia Autos",
        "categoria": "comercio"
      }
    ]
  },
  {
    "id": "PMpvJKWUN-M",
    "mes": "Octubre, 2025",
    "fecha": "2025-10-08",
    "duracion": 3818,
    "segmentos": [
      {
        "titulo": "Ecosistema Biobio y Ecosistema LA",
        "categoria": "ecosistema"
      }
    ]
  },
  {
    "id": "4pmJHtqZe8Y",
    "mes": "Octubre, 2025",
    "fecha": "2025-10-03",
    "duracion": 3643,
    "segmentos": [
      {
        "titulo": "Carla Parra Loyola / P&A Contable",
        "categoria": "finanzas"
      }
    ]
  },
  {
    "id": "dAahfH_xYWo",
    "mes": "Septiembre, 2025",
    "fecha": "2025-10-01",
    "duracion": 3942,
    "descripcion": "MARTES 30 SEPTIEMBRE 2025",
    "segmentos": [
      {
        "titulo": "Ignacio Díaz y Pablo Avendaño / Agencia de Marketing TIVA",
        "categoria": "marketing"
      }
    ]
  },
  {
    "id": "qggCYsuFPSg",
    "mes": "Septiembre, 2025",
    "fecha": "2025-09-26",
    "duracion": 3868,
    "segmentos": [
      {
        "titulo": "Josefa Riquelme / Bom joss",
        "categoria": "comercio"
      },
      {
        "titulo": "Catalina Jara / Terapeuta Ocupacional",
        "categoria": "salud"
      }
    ]
  },
  {
    "id": "xvfIhGRgr04",
    "mes": "Septiembre, 2025",
    "fecha": "2025-09-24",
    "duracion": 3809,
    "segmentos": [
      {
        "titulo": "Paula Valencia / Consultora Valsan",
        "categoria": "por-confirmar"
      },
      {
        "titulo": "Maritza Valdebenito / Modutex",
        "categoria": "comercio"
      }
    ]
  },
  {
    "id": "jGkGhwmcWrw",
    "mes": "Septiembre, 2025",
    "fecha": "2025-09-17",
    "duracion": 3894,
    "segmentos": [
      {
        "titulo": "David Guerra / Cambia Studio",
        "categoria": "marketing"
      },
      {
        "titulo": "Vannia Bascuñan / Autismo conecta",
        "categoria": "salud"
      }
    ]
  },
  {
    "id": "A2PWi9y9U1E",
    "mes": "Septiembre, 2025",
    "fecha": "2025-09-12",
    "duracion": 3941,
    "segmentos": [
      {
        "titulo": "Débora Vejar / Coach de líderes de alto Rendimiento",
        "categoria": "salud"
      },
      {
        "titulo": "Mauricio Espina / Inner-Works",
        "categoria": "salud"
      }
    ]
  },
  {
    "id": "Dw26O2pSCnQ",
    "mes": "Septiembre, 2025",
    "fecha": "2025-09-05",
    "duracion": 3575,
    "segmentos": [
      {
        "titulo": "Carla Parra Loyola / P&A Contable",
        "categoria": "finanzas"
      },
      {
        "titulo": "Nelson Arriagada / Eleuterio Cone Café",
        "categoria": "gastronomia"
      },
      {
        "titulo": "Juan Pablo Parra / Café Urbex",
        "categoria": "gastronomia"
      }
    ]
  },
  {
    "id": "U9z7wHCXZuo",
    "mes": "Septiembre, 2025",
    "fecha": "2025-09-03",
    "duracion": 3610,
    "segmentos": [
      {
        "titulo": "Vanessa Moraga / Tablas &",
        "categoria": "por-confirmar"
      },
      {
        "titulo": "Carlos Parra / Viña Parra",
        "categoria": "gastronomia"
      }
    ]
  },
  {
    "id": "Qpz8DsJQCAg",
    "mes": "Agosto, 2025",
    "fecha": "2025-08-29",
    "duracion": 3777,
    "segmentos": [
      {
        "titulo": "Farid Herrera / Emprendimiento UDD",
        "categoria": "ecosistema"
      },
      {
        "titulo": "Fabiola Méndez / Lets`Meet",
        "categoria": "por-confirmar"
      }
    ]
  },
  {
    "id": "68ORorzfjEs",
    "mes": "Agosto, 2025",
    "fecha": "2025-08-27",
    "duracion": 3817,
    "segmentos": [
      {
        "titulo": "Romanette Aguilera & Anita Vareyns / Podcast Amiga yo te lo cuento",
        "categoria": "marketing"
      },
      {
        "titulo": "Guillermina Figueroa / Grafitto",
        "categoria": "por-confirmar"
      }
    ]
  },
  {
    "id": "hgBFCZ-6wA8",
    "mes": "Agosto, 2025",
    "fecha": "2025-08-20",
    "duracion": 3842,
    "segmentos": [
      {
        "titulo": "Paula Valencia Sánchez / Rediversas",
        "categoria": "ecosistema"
      },
      {
        "titulo": "Karla Ferreira / Mercado Pago",
        "categoria": "finanzas"
      }
    ]
  },
  {
    "id": "GqUI_mRkU_U",
    "mes": "Agosto, 2025",
    "fecha": "2025-08-15",
    "duracion": 3768,
    "segmentos": [
      {
        "titulo": "María Jesús González / Head Coach",
        "categoria": "salud"
      },
      {
        "titulo": "Vannessa Moraga / Tablas & Copas",
        "categoria": "por-confirmar"
      }
    ]
  },
  {
    "id": "hvi4hImpv3s",
    "mes": "Agosto, 2025",
    "fecha": "2025-08-13",
    "duracion": 3812,
    "segmentos": [
      {
        "titulo": "Krashna Raiman y Karen Palma",
        "categoria": "por-confirmar"
      }
    ]
  },
  {
    "id": "bEZ61Distwk",
    "mes": "Agosto, 2025",
    "fecha": "2025-08-08",
    "duracion": 3681,
    "segmentos": [
      {
        "titulo": "Carla Parra Loyola / P&A Contable",
        "categoria": "finanzas"
      }
    ]
  },
  {
    "id": "0a1XZARjMl8",
    "mes": "Agosto, 2025",
    "fecha": "2025-08-06",
    "duracion": 3937,
    "segmentos": [
      {
        "titulo": "Felipe Díaz Seguel / Fondos Concursables",
        "categoria": "finanzas"
      }
    ]
  },
  {
    "id": "uBqAqoYsxqE",
    "mes": "Julio, 2025",
    "fecha": "2025-08-01",
    "duracion": 3752,
    "segmentos": [
      {
        "titulo": "Camila Vera / Go nat!",
        "categoria": "por-confirmar"
      }
    ]
  },
  {
    "id": "EI8iSUzGeL8",
    "mes": "Julio, 2025",
    "fecha": "2025-07-30",
    "duracion": 3848,
    "segmentos": [
      {
        "titulo": "Leslie Gallardo / Centro Veterinario y Petshop Entre Salchis",
        "categoria": "salud"
      }
    ]
  },
  {
    "id": "x9M7cbH-gJE",
    "mes": "Julio, 2025",
    "fecha": "2025-07-25",
    "duracion": 3511,
    "segmentos": [
      {
        "titulo": "Yorna Jara / Boutique Flores Florencia",
        "categoria": "comercio"
      }
    ]
  },
  {
    "id": "lGPqUMXsE5U",
    "mes": "Julio, 2025",
    "fecha": "2025-07-23",
    "duracion": 3791,
    "descripcion": "🎙️ ¿Nuevo en la transmisión o buscando mejorar? ¡Consulta StreamYard y obtén un descuento de $10! 😍 https://streamyard.com/pal/d/6530650908131328",
    "segmentos": [
      {
        "titulo": "Paula Valencia Sánchez / Rediversas",
        "categoria": "ecosistema"
      }
    ]
  },
  {
    "id": "JPBw5I1UL0w",
    "mes": "Julio, 2025",
    "fecha": "2025-07-18",
    "duracion": 3642,
    "segmentos": [
      {
        "titulo": "Patricia de Bernardi / Closet de Julieta",
        "categoria": "comercio"
      }
    ]
  },
  {
    "id": "6eS4lkBPd9Y",
    "mes": "Julio, 2025",
    "fecha": "2025-07-16",
    "duracion": 3842,
    "segmentos": [
      {
        "titulo": "Nicole Ulloa / Abogada",
        "categoria": "finanzas"
      }
    ]
  },
  {
    "id": "OUE1Mi-Wd_E",
    "mes": "Julio, 2025",
    "fecha": "2025-07-11",
    "duracion": 3552,
    "segmentos": [
      {
        "titulo": "José Pepo Estrada / La Fuente Penquista",
        "categoria": "por-confirmar"
      }
    ]
  },
  {
    "id": "Qq-vOF_4blI",
    "mes": "Julio, 2025",
    "fecha": "2025-07-09",
    "duracion": 3952,
    "segmentos": [
      {
        "titulo": "Carola Lemusse / Empresas Lemusse",
        "categoria": "por-confirmar"
      }
    ]
  },
  {
    "id": "ft-OOLp26Rc",
    "mes": "Julio, 2025",
    "fecha": "2025-07-04",
    "duracion": 3890,
    "segmentos": [
      {
        "titulo": "Carla Parra Loyola / P&A Contable",
        "categoria": "finanzas"
      }
    ]
  },
  {
    "id": "-vqnkgdrZpE",
    "mes": "Julio, 2025",
    "fecha": "2025-07-02",
    "duracion": 3884,
    "descripcion": "1 DE JULIO 2025\n\n🎙️ ¿Nuevo en la transmisión o buscando mejorar? ¡Consulta StreamYard y obtén un descuento de $10! 😍 https://streamyard.com/pal/d/6530650908131328",
    "segmentos": [
      {
        "titulo": "Romanette Aguilera / Viculatte",
        "categoria": "por-confirmar"
      }
    ]
  },
  {
    "id": "0KQ2ycCd5_c",
    "mes": "Junio, 2025",
    "fecha": "2025-06-27",
    "duracion": 3844,
    "descripcion": "APRENDE A EMPRENDER EN RADIO FEMENINA FM.\n\n🎙️ ¿Nuevo en la transmisión o buscando mejorar? ¡Consulta StreamYard y obtén un descuento de $10! 😍 https://streamyard.com/pal/d/6530650908131328",
    "segmentos": [
      {
        "titulo": "Kevin Morales / Empresa Pulired Ltda.",
        "categoria": "comercio"
      }
    ]
  },
  {
    "id": "XE0cq_kAtT0",
    "mes": "Junio, 2025",
    "fecha": "2025-06-25",
    "duracion": 3722,
    "segmentos": [
      {
        "titulo": "Felipe Díaz Seguel / Fondos Concursables",
        "categoria": "finanzas"
      }
    ]
  },
  {
    "id": "eArdtISMDWE",
    "mes": "Junio, 2025",
    "fecha": "2025-06-20",
    "duracion": 3761,
    "segmentos": [
      {
        "titulo": "Emilio Hernández / MadeinnConce",
        "categoria": "ecosistema"
      }
    ]
  },
  {
    "id": "s-yzGMg32Yc",
    "mes": "Junio, 2025",
    "fecha": "2025-06-13",
    "duracion": 3690,
    "segmentos": [
      {
        "titulo": "Patricia de Bernardi / El Closet de Julieta",
        "categoria": "comercio"
      }
    ]
  },
  {
    "id": "yGfz1P_iB6U",
    "mes": "Junio, 2025",
    "fecha": "2025-06-11",
    "duracion": 3596,
    "segmentos": [
      {
        "titulo": "Carla Parra / P&AContable Auspiciador Oficial",
        "categoria": "finanzas"
      }
    ]
  },
  {
    "id": "kDNAUvb76DE",
    "mes": "Junio, 2025",
    "fecha": "2025-06-06",
    "duracion": 3579,
    "descripcion": "APRENDE A EMPRENDER EN RADIO FEMENIA FM",
    "segmentos": [
      {
        "titulo": "Claudia del Despósito / La Coffetteria",
        "categoria": "gastronomia"
      }
    ]
  },
  {
    "id": "DR9bPIIjroU",
    "mes": "Junio, 2025",
    "fecha": "2025-06-04",
    "duracion": 3770,
    "segmentos": [
      {
        "titulo": "Paula Valencia Sánchez  / Rediversas",
        "categoria": "ecosistema"
      }
    ]
  },
  {
    "id": "4VLNMsPAHYU",
    "mes": "Temporada 1°,  Radio Oceanía Thno",
    "fecha": "2023-11-08",
    "duracion": 3271,
    "descripcion": "Hoy Nos acompaña Alejandro Valenzuela de \r\nAlesan Importadora. \r\nConducen: Geraldine y Lester",
    "segmentos": [
      {
        "titulo": "Alejandro Valenzuela de Importadora Alesan",
        "categoria": "comercio"
      }
    ]
  },
  {
    "id": "hTzGo4SJpWk",
    "mes": "Temporada 1°,  Radio Oceanía Thno",
    "fecha": "2023-11-03",
    "duracion": 3525,
    "descripcion": "HOY NOS ACOMPAÑA NATALIE BERNARDI, QUIÉN NOS\r\nINVITA A DESCUBRIR LA DIOSA QUE LLEVAS DENTRO\r\n\r\nCONDUCEN : GERALDINE Y LESTER\r\nAPRENDE A EMPRENDER \r\nMARTES JUEVES Y SÁBADO DE 18 A 19 HORAS",
    "segmentos": [
      {
        "titulo": "Natalie de Bernardi, EL blog de mi alma",
        "categoria": "por-confirmar"
      }
    ]
  },
  {
    "id": "rg9cNDRDZhU",
    "mes": "Temporada 1°,  Radio Oceanía Thno",
    "fecha": "2023-11-01",
    "duracion": 3375,
    "descripcion": "HOY NOS MOTIVAMOS CON VIVENCIAS Y MÁS EN\r\nAPRENDE A EMPRENDER, POR RADIO OCEANÍA93.7FM\r\nCONNDUCEN: GERALDINE Y LESTER",
    "segmentos": [
      {
        "titulo": "APRENDE A EMPRENDER 311023 - YouTube",
        "categoria": "por-confirmar"
      }
    ]
  },
  {
    "id": "A5D9oOxqkjE",
    "mes": "Temporada 1°,  Radio Oceanía Thno",
    "fecha": "2023-10-27",
    "duracion": 3575,
    "descripcion": "HOY, JUNTO A GERALDINE Y LESTER, NUESTRO INVITADO: FELIPE LEIVA DE TENTACCIÓN VEGANA CCP.",
    "segmentos": [
      {
        "titulo": "Felipe Leiva, Tentación Vegana",
        "categoria": "gastronomia"
      }
    ]
  },
  {
    "id": "xMftlcXDwKk",
    "mes": "Temporada 1°,  Radio Oceanía Thno",
    "fecha": "2023-10-25",
    "duracion": 3619,
    "descripcion": "NO TE PIERDAS EL PROGRAMA DE HOY JUNTO A \r\nNUESTRA INVITADA PAOLA OSSIO DE @BEOZAPATOS \r\nAPRENDE A EMPRENER, PROGRAMA DIRIGIDO A EMPRENDEDORES\r\nINICIALES, MEDIOS Y AVANZADOS.\r\nCONDUCEN: GERALDINE Y LESTER",
    "segmentos": [
      {
        "titulo": "Paola Ossio de Beo zapatos",
        "categoria": "comercio"
      }
    ]
  },
  {
    "id": "hLl3N9PU-mk",
    "mes": "Temporada 1°,  Radio Oceanía Thno",
    "fecha": "2023-10-20",
    "duracion": 3652,
    "descripcion": "PROGRAMA DIRIGIDO A EMPRENDEDORES INICIALES,\r\nMEDIOS Y AVANZADOS.\r\nCONDUCEN: GERALDINE Y LESTER",
    "segmentos": [
      {
        "titulo": "Cabañas El Ensueño del Edén",
        "categoria": "turismo"
      }
    ]
  },
  {
    "id": "V4WGsiHDbXk",
    "mes": "Temporada 1°,  Radio Oceanía Thno",
    "fecha": "2023-10-18",
    "duracion": 3449,
    "descripcion": "PROGRAMA PARA EMPRENDEDORES INICIALES,\r\nMEDIOS Y AVANZADOS.\r\nHOY NOS ACOMPAÑA BRIS-TELAS CAMPOS - EMPRENDEDORA\r\nCONDUCE GERALDINE Y LESTER",
    "segmentos": [
      {
        "titulo": "Bristela, Fundadora de Bris-Telas",
        "categoria": "comercio"
      }
    ]
  },
  {
    "id": "j_uoddMMZBo",
    "mes": "Temporada 1°,  Radio Oceanía Thno",
    "fecha": "2023-10-13",
    "duracion": 3433,
    "descripcion": "PROGRAMA DIRIGIDO A EMPRENDEDORES INICIALES\r\nMEDIOS Y AVANZADOS.\r\nCONDUCEN GERALDINE Y LESTER\r\nINVITADO: JUAN CARLOS CÁCERES",
    "segmentos": [
      {
        "titulo": "Juan Carlos Cáceres, Instituto UCSC",
        "categoria": "educacion"
      }
    ]
  },
  {
    "id": "Mifs2GuXsLw",
    "mes": "Temporada 1°,  Radio Oceanía Thno",
    "fecha": "2023-10-11",
    "duracion": 3314,
    "descripcion": "PROGRAMA PARA EMPRENDEDORES INICIALES, MEDIOS\r\nY AVANZADOS\r\nAPRENDE A EMPRENDER\r\nCONDUCEN GERALDINE Y LESTER",
    "segmentos": [
      {
        "titulo": "Inugami",
        "categoria": "por-confirmar"
      }
    ]
  },
  {
    "id": "VInP2ejzx2Q",
    "mes": "Temporada 1°,  Radio Oceanía Thno",
    "fecha": "2023-10-06",
    "duracion": 3750,
    "descripcion": "APRENDE A EMPRENDER\r\nHOY NOS ACOMPAÑA LUIS TORO DE NUTRINERGIA.\r\nCADA MARTES, JUEVES Y SÁBADO 18HRS",
    "segmentos": [
      {
        "titulo": "Luís Toro, Gonutrienergia",
        "categoria": "salud"
      }
    ]
  },
  {
    "id": "sPOgPyn9XlA",
    "mes": "Temporada 1°,  Radio Oceanía Thno",
    "fecha": "2023-10-04",
    "duracion": 3588,
    "descripcion": "APRENDE A EMPRENDER \r\nUN PROGRAMA PARA EMPRENDEDORES INICIALES,INTERMEDIOS Y AVANZADOS.\r\nCONDUCEN GERALDINE Y LESTER",
    "segmentos": [
      {
        "titulo": "Yorna Jara, Boutique Floral Flores Florencia",
        "categoria": "comercio"
      }
    ]
  },
  {
    "url": "https://web.facebook.com/share/v/1NKCXUyrFm",
    "mes": "Enero, 2026",
    "segmentos": [
      {
        "titulo": "Sebastian Quezada Romero, Dueño Bar Concepción",
        "categoria": "gastronomia"
      }
    ]
  }
];
