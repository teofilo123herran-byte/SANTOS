/*
  ÁLBUM DE SANTOS — DATOS
  ========================
  Este archivo tiene SOLO datos. Para sumar un santo nuevo, copiá el bloque
  de un santo dentro de "santos" y cambiale los valores. No hace falta tocar
  ningún otro archivo.

  Campos de cada santo:
    id          texto corto sin espacios ni tildes (se usa en el link)
    numero      número de figurita (1, 2, 3...) en orden de entrega
    nombre      nombre como aparece en la figurita
    categoria   uno de los "id" de la lista de categorías de abajo
    entrega     fecha en que se pegó en el álbum (AAAA-MM-DD)
    vida        años de vida, como texto (ej. "1586 – 1617")
    fiesta      fecha de su fiesta, como texto
    patrono     de qué es patrono/a, como texto corto
    lema        frase corta que va debajo del nombre en la figurita
    ilustracion cómo se dibuja la figurita (ver opciones en js/figurita.js)
    slides      lista de diapositivas (entre 5 y 8)
    fuentes     de dónde salen los datos

  Tipos de slide: "portada", "texto", "datos", "curioso", "fuentes".
  Un párrafo que empieza con "Tradición:" o "Leyenda:" se muestra resaltado
  para que quede claro que no es un hecho comprobado.
*/
window.ALBUM = {
  titulo: "Álbum de Santos",
  subtitulo: "Una figurita nueva cada semana",

  categorias: [
    { id: "apostoles",       nombre: "Apóstoles y evangelistas",  color: "#8c2f39", casilleros: 8 },
    { id: "martires",        nombre: "Mártires",                  color: "#a4161a", casilleros: 8 },
    { id: "papas",           nombre: "Papas",                     color: "#b08900", casilleros: 8 },
    { id: "doctores",        nombre: "Doctores de la Iglesia",    color: "#3d5a80", casilleros: 8 },
    { id: "fundadores",      nombre: "Fundadores de órdenes",     color: "#6b4f2a", casilleros: 8 },
    { id: "virgenes",        nombre: "Vírgenes y religiosas",     color: "#7b4fa0", casilleros: 8 },
    { id: "latinoamericanos",nombre: "Santos latinoamericanos",   color: "#2a7f62", casilleros: 8 }
  ],

  santos: [
    {
      id: "santa-rosa-de-lima",
      numero: 1,
      nombre: "Santa Rosa de Lima",
      categoria: "latinoamericanos",
      entrega: "2026-12-09",
      vida: "1586 – 1617",
      fiesta: "23 de agosto (30 de agosto en Perú y otros países de América)",
      patrono: "Lima, Perú, América y Filipinas",
      lema: "La primera santa de América",
      ilustracion: {
        manto: "#1c1c1c",
        tunica: "#f4efe6",
        velo: "#1c1c1c",
        piel: "#e8c4a0",
        corona: "rosas",
        atributo: "rosa",
        fondo: "#2a7f62"
      },
      slides: [
        {
          tipo: "portada",
          titulo: "Santa Rosa de Lima",
          bajada: "La primera santa nacida en América"
        },
        {
          tipo: "texto",
          titulo: "¿Quién fue?",
          parrafos: [
            "Nació en Lima, capital del Virreinato del Perú, el 20 de abril de 1586. La bautizaron con el nombre de Isabel Flores de Oliva. Era hija de Gaspar Flores y María de Oliva, y creció en una familia numerosa.",
            "En 1597 recibió la confirmación de manos de Santo Toribio de Mogrovejo, arzobispo de Lima, y desde entonces usó el nombre de Rosa.",
            "Tradición: se cuenta que el apodo nació cuando era bebé, porque una criada vio su cara tan linda que la comparó con una rosa."
          ]
        },
        {
          tipo: "texto",
          titulo: "Una vida de oración",
          parrafos: [
            "Desde chica quiso dedicar su vida a Dios. No quiso casarse, a pesar de la insistencia de su familia.",
            "En 1606, con unos 20 años, tomó el hábito de terciaria dominica: una laica que sigue la espiritualidad de Santo Domingo sin vivir en un convento.",
            "Vivía casi retirada en una pequeña ermita que se construyó en el huerto de la casa familiar. Rezaba muchas horas, hacía ayunos y penitencias muy duras, y ayudaba a la economía de la casa cosiendo y cultivando flores."
          ]
        },
        {
          tipo: "texto",
          titulo: "¿Qué hizo?",
          parrafos: [
            "Además de rezar, se dedicó a cuidar a los más pobres. En una habitación de la casa de sus padres recibía y atendía a enfermos, ancianos y necesitados, sin importar si eran españoles, indígenas o africanos esclavizados.",
            "Por eso en el Perú se la recuerda como una pionera de la ayuda a los enfermos y de la asistencia social."
          ]
        },
        {
          tipo: "texto",
          titulo: "¿Por qué es santa?",
          parrafos: [
            "Murió en Lima el 24 de agosto de 1617, con solo 31 años. Ya en vida tenía fama de santidad, y su entierro reunió a una multitud.",
            "El papa Clemente IX la beatificó en 1668 y el papa Clemente X la canonizó en 1671. Así se convirtió en la primera persona nacida en América declarada santa por la Iglesia.",
            "Sus restos descansan en la Basílica y Convento de Santo Domingo, en Lima."
          ]
        },
        {
          tipo: "datos",
          titulo: "Fiesta y patronazgo",
          datos: [
            { etiqueta: "Fiesta", valor: "23 de agosto en el calendario general de la Iglesia. En Perú y en varios países de América se celebra el 30 de agosto (en Perú es feriado nacional)." },
            { etiqueta: "Patrona de", valor: "Lima, el Perú, toda América y Filipinas. También de la Policía Nacional del Perú." },
            { etiqueta: "Se la reconoce por", valor: "El hábito blanco y negro de las dominicas y una corona de rosas en la cabeza." }
          ]
        },
        {
          tipo: "curioso",
          titulo: "Dato curioso",
          parrafos: [
            "En el Río de la Plata, a fines de agosto se habla de “la tormenta de Santa Rosa”: la creencia popular de que cerca del 30 de agosto llega siempre una gran tormenta.",
            "Tradición: es una creencia popular, no un hecho comprobado. Los meteorólogos explican que no hay datos que muestren que en esa fecha llueva más que en otras; sí coincide con el cambio de estación, cuando las tormentas se vuelven más comunes.",
            "Tradición: en su santuario de Lima hay un pozo donde, según la costumbre, la gente tira cartas con pedidos a la santa."
          ]
        },
        {
          tipo: "fuentes",
          titulo: "Fuentes"
        }
      ],
      fuentes: [
        { texto: "ACI Prensa — Santa Rosa de Lima, patrona de Perú, América y Filipinas", url: "https://www.aciprensa.com/noticias/52041/santa-rosa-de-lima-patrona-de-peru-america-y-filipinas" },
        { texto: "El Peruano — Feriado por Santa Rosa de Lima", url: "https://elperuano.pe/noticia/251330" },
        { texto: "Primicias — ¿Por qué el 30 de agosto es el Día de Santa Rosa?", url: "https://primicias.ec/sociedad/santa-rosa-lima-celebracion-30agosto-iglesia-catolica-77627" }
      ]
    }
  ]
};
