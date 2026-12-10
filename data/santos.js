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
    slides      lista de diapositivas (entre 5 y 9)
    fuentes     de dónde salen los datos

  Tipos de slide: "portada", "texto", "datos", "curioso", "recomendacion", "fuentes".
  "recomendacion" lleva items: [{ tipo: "Libro"|"Película"|"Documental"|"Video",
    titulo, autor, detalle, url (opcional) }]. Solo obras que existan de verdad.
  adorno (en el santo, opcional): "rosas" | "lirios" | "estrellas" | "palmas".
    Pone detalles en las esquinas de todas sus slides.
  Cada slide (menos portada y fuentes) puede llevar un dibujo propio:
    imagen: { dibujo: "ermita", pie: "texto corto debajo del dibujo" }
  Los dibujos disponibles y sus opciones están en js/vinetas.js.
  O una pintura de DOMINIO PÚBLICO guardada en img/santos/:
    imagen: { foto: "img/santos/archivo.jpg", alt: "qué se ve",
              pie: "Autor, Título (año). Museo. Dominio público, vía Wikimedia Commons.",
              url: "link a la página de la imagen en Wikimedia Commons" }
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
      patrono: "Perú, América y Filipinas",
      adorno: "rosas",
      lema: "La primera santa nacida en América",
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
          imagen: { foto: "img/santos/lima-plaza-mayor-1680.jpg", alt: "Pintura antigua de la Plaza Mayor de Lima, llena de gente, carruajes y puestos, con la catedral al fondo", pie: "La Plaza Mayor de Lima en 1680, unos años después de la vida de Rosa.", credito: "Pintura anónima, 1680. Dominio público." },
          parrafos: [
            "Nació en Lima, entonces capital del Virreinato del Perú, el 20 de abril de 1586, y la bautizaron Isabel Flores de Oliva. Su padre, Gaspar Flores, era arcabucero de la guardia del virrey; su madre, María de Oliva, era limeña.",
            "De niña, en el pueblo de Quives, recibió la confirmación de manos del arzobispo de Lima, Santo Toribio de Mogrovejo. Desde entonces se llamó Rosa.",
            "Tradición: se cuenta que el apodo venía de antes. De bebé, una criada vio su cara tan linda que la comparó con una rosa."
          ]
        },
        {
          tipo: "texto",
          titulo: "Monja sin convento",
          imagen: { foto: "img/santos/santa-rosa-ermita.jpg", alt: "Pequeña ermita de adobe protegida bajo un techo de vidrio, en el patio del santuario", pie: "La ermita que levantó en el huerto, hoy protegida en el Santuario de Santa Rosa, en Lima.", credito: "Foto propia del álbum." },
          parrafos: [
            "El 10 de agosto de 1606, con 20 años, tomó el hábito de terciaria dominica en la iglesia de Santo Domingo de Lima. Ser terciaria le permitía vestir el hábito de la orden sin dejar la casa de sus padres.",
            "Hacia 1614 o 1615, con ayuda de su hermano Hernando, levantó una pequeña ermita de adobe en el huerto de la casa, donde se retiraba a rezar."
          ]
        },
        {
          tipo: "texto",
          titulo: "¿Qué hizo?",
          imagen: { foto: "img/santos/bordado-espanol-siglo-xvii-met.jpg", alt: "Bordado antiguo de flores con hilos de oro y plata sobre seda bordó", pie: "Un bordado español del siglo XVII, de la época en que Rosa bordaba por encargo. No es obra suya.", credito: "Panel bordado, España, siglo XVII. Museo Metropolitan de Nueva York. Uso libre (CC0), vía Wikimedia Commons.", url: "https://commons.wikimedia.org/wiki/File:Panel_MET_DP2507.jpg" },
          parrafos: [
            "La familia pasaba apuros de plata, y Rosa ayudaba: trabajaba en el huerto y bordaba por encargo para otras familias de Lima.",
            "Al mismo tiempo se dedicó a cuidar a enfermos y a niños, y llevó una vida de oración y penitencia."
          ]
        },
        {
          tipo: "texto",
          titulo: "¿Por qué es santa?",
          imagen: { foto: "img/santos/lima-santo-domingo.jpg", alt: "Torre alta y decorada de la Basílica de Santo Domingo en el centro de Lima", pie: "Basílica de Santo Domingo, en Lima, donde se veneran sus restos.", credito: "Foto propia del álbum." },
          parrafos: [
            "Murió en Lima el 24 de agosto de 1617, con 31 años.",
            "El papa Clemente IX la beatificó en 1668 y Clemente X la canonizó en 1671. Fue la primera persona nacida en América en ser declarada santa.",
            "Sus restos se veneran en la Basílica de Nuestra Señora del Rosario, conocida como Santo Domingo, en el centro de Lima. Ahí se guarda su cráneo."
          ]
        },
        {
          tipo: "datos",
          titulo: "Fiesta y patronazgo",
          imagen: { foto: "img/santos/santa-rosa-de-lima-coello.jpg", pie: "Así la pintó Claudio Coello hacia 1685: hábito dominico y corona de rosas.", credito: "Claudio Coello, Santa Rosa de Lima. Museo del Prado, Madrid. Dominio público, vía Wikimedia Commons.", url: "https://commons.wikimedia.org/wiki/File:Sta_Rosa_de_Lima_por_Claudio_Coello.jpg", alt: "Pintura de Santa Rosa con hábito dominico blanco y negro; el Niño Jesús le acerca una corona de rosas" },
          datos: [
            { etiqueta: "Fiesta", valor: "23 de agosto en el calendario general de la Iglesia. En el Perú y en otros países de América se celebra el 30 de agosto; en el Perú es feriado nacional." },
            { etiqueta: "Patrona de", valor: "El Perú, América y Filipinas. Desde 1989 también es patrona de la Policía Nacional del Perú." },
            { etiqueta: "Se la reconoce por", valor: "El hábito dominico, blanco y negro, y la corona de rosas en la cabeza." }
          ]
        },
        {
          tipo: "curioso",
          titulo: "La tormenta de Santa Rosa",
          imagen: { foto: "img/santos/santa-rosa-pozo.jpg", alt: "Pozo de piedra con reja, cintas y papelitos de pedidos, y un cartel que dice Pozo de los Deseos de Santa Rosa de Lima", pie: "El pozo de los deseos, donde los fieles dejan sus pedidos.", credito: "Foto propia del álbum." },
          parrafos: [
            "En el Río de la Plata, a fines de agosto mucha gente espera “la tormenta de Santa Rosa”.",
            "Leyenda: en 1615 una flota enemiga amenazaba Lima. Se cuenta que las oraciones de Rosa trajeron un temporal que la dispersó, y desde entonces las tormentas de esos días llevan su nombre.",
            "La ciencia lo explica de otra manera: a fines de agosto, con la primavera, empieza a entrar más humedad y las tormentas se vuelven más probables. Pero no es fija: según registros que publicó el diario El Observador, entre 2001 y 2011 solo en 2010 llovió más de 50 milímetros en esos días, y en 2006 no hubo tormenta.",
            "Otra costumbre: en su santuario de Lima hay un pozo donde los fieles tiran cartas con sus pedidos. Hoy también se pueden mandar por el correo peruano."
          ]
        },
        {
          tipo: "recomendacion",
          titulo: "Para seguir conociéndola",
          items: [
            { tipo: "Libro", titulo: "Rosa limensis. Mística, política e iconografía en torno a la patrona de América",
              autor: "Ramón Mujica Pinilla (2001)",
              detalle: "Un historiador peruano estudia su vida, su devoción y cómo la pintaron. Es de nivel académico, para quien quiera profundizar. Se puede leer gratis en internet.",
              url: "https://books.openedition.org/cemca/2303" },
            { tipo: "Película", titulo: "Rosa mística",
              autor: "Augusto Tamayo (Perú, 2018), con Fiorella Peirano",
              detalle: "Película de ficción que recorre momentos de su vida y su experiencia espiritual." },
            { tipo: "Documental", titulo: "Una rosa para el mundo",
              autor: "Luis Enrique Cam",
              detalle: "Documental por los 400 años de su muerte, con historiadores y religiosas. Se presentó en la Filmoteca Vaticana.",
              url: "https://www.aciprensa.com/noticias/121257/vaticano-presentan-documental-sobre-santa-rosa-de-lima" }
          ]
        },
        {
          tipo: "fuentes",
          titulo: "Fuentes"
        }
      ],
      fuentes: [
        { texto: "Museo del Prado: Santa Rosa de Lima, de Claudio Coello", url: "https://www.museodelprado.es/en/the-collection/art-work/saint-rose-of-lima/5324cb93-cfa1-404c-a306-b4aed80a7b7f" },
        { texto: "Wikimedia Commons: imagen de la pintura de Claudio Coello (dominio público)", url: "https://commons.wikimedia.org/wiki/File:Sta_Rosa_de_Lima_por_Claudio_Coello.jpg" },
        { texto: "Biografías y Vidas: Santa Rosa de Lima", url: "https://www.biografiasyvidas.com/biografia/r/rosa_de_lima.htm" },
        { texto: "Universidad Ricardo Palma: Rosa de Lima (PDF)", url: "https://www.urp.edu.pe/pdf/id/14621/n/3-rosa-de-lima-.pdf" },
        { texto: "Encyclopedia.com: Rose of Lima (1586–1617)", url: "https://encyclopedia.com/women/encyclopedias-almanacs-transcripts-and-maps/rose-lima-1586-1617" },
        { texto: "ACI Prensa: Santa Rosa de Lima, patrona de Perú, América y Filipinas", url: "https://www.aciprensa.com/noticias/52041/santa-rosa-de-lima-patrona-de-peru-america-y-filipinas" },
        { texto: "ACI Prensa: así es la tumba de Santa Rosa de Lima en Santo Domingo", url: "https://www.aciprensa.com/noticias/116757/asi-es-la-tumba-de-santa-rosa-de-lima-en-el-convento-de-santo-domingo-en-peru" },
        { texto: "El Peruano: feriado por Santa Rosa de Lima", url: "https://elperuano.pe/noticia/251330" },
        { texto: "El Comercio: por qué es patrona de la Policía Nacional del Perú", url: "https://elcomercio.pe/respuestas/por-que-santa-rosa-de-lima-es-considerada-la-patrona-de-la-pnp-esta-es-la-razon-tdpe-noticia/" },
        { texto: "El Observador: el temporal de Santa Rosa, ¿mito o realidad?", url: "https://www.elobservador.com.uy/nota/el-temporal-de-santa-rosa-mito-o-realidad--201682610180" },
        { texto: "UBA Ciencia: la tormenta de Santa Rosa", url: "https://www.uba.ar/ubaciencia/noticias/397" },
        { texto: "RPP: la historia del pozo de los deseos", url: "https://rpp.pe/capital/mundo/santa-rosa-de-lima-cual-es-la-historia-del-pozo-de-los-deseos-ag-noticias-1427768" }
      ]
    }
  ]
};
