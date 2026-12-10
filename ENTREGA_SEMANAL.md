# Instrucciones para la entrega semanal

Este archivo es la "receta" que sigue la tarea automática de cada semana
(o cualquier persona que quiera sumar un santo a mano).

## Pasos

1. Trabajar sobre la rama `main` del repositorio `teofilo123herran-byte/SANTOS`.
   - Si `main` todavía no tiene el archivo `data/santos.js`, primero traer el
     sitio desde la rama `claude/intelligent-pascal-nwqnb7`
     (`git merge origin/claude/intelligent-pascal-nwqnb7`).
2. Abrir `data/santos.js` y mirar qué santos ya están (campo `id`) para **no repetir**.
3. Elegir un santo o santa nuevo, canonizado por la Iglesia Católica.
   - Ir rotando categorías: preferir una categoría que tenga menos figuritas.
   - Si la categoría ya llenó sus casilleros, se agregan casilleros solos; no pasa nada.
   - Elegir santos sobre los que haya información confiable.
4. **Verificar los datos en internet** antes de escribir: fechas de nacimiento y
   muerte, fiesta litúrgica, beatificación/canonización, patronazgos.
   Usar al menos dos fuentes serias (por ejemplo vatican.va, ACI Prensa,
   Enciclopedia Católica, Britannica, diócesis, órdenes religiosas).
   - **No inventar nada.** Si un dato es tradición o leyenda, el párrafo tiene que
     empezar con `Tradición:` o `Leyenda:` (el sitio lo muestra resaltado).
   - Si un dato no se pudo confirmar, no ponerlo.
5. Agregar al final de la lista `santos` un bloque nuevo copiando la forma del
   primer santo (Santa Rosa de Lima):
   - `numero`: el número más alto que haya + 1.
   - `entrega`: la fecha de hoy (AAAA-MM-DD).
   - `categoria`: uno de los `id` de `categorias`.
   - `ilustracion`: elegir colores y símbolos que representen al santo
     (opciones en `js/figurita.js`: `corona` y `atributo`). Por ejemplo:
     San Pedro → `atributo: "llaves"`, mártir → `"palma"`, doctor → `"libro"`,
     papa → `corona: "tiara"`, obispo → `corona: "mitra"` y `atributo: "baculo"`.
     Para varones con barba, usar `barba` con un color; para religiosas, `velo`.
   - `slides`: entre 5 y 9, en este orden: `portada`, "¿Quién fue?",
     "¿Qué hizo?", "¿Por qué es santo?", `datos` (fiesta, patrono, cómo se lo
     reconoce), `curioso` (dato curioso), `recomendacion` ("Para seguir
     conociéndolo/a": un libro y, si hay, una película, documental o video sobre
     el santo; solo obras verificadas que existan, con autor y año, y link si hay
     uno confiable), `fuentes`.
   - `adorno`: detalle que decora todas sus slides según su símbolo: "rosas",
     "lirios", "estrellas" o "palmas" (por ejemplo, palmas para un mártir).
   - `imagen` en cada slide (menos portada y fuentes): un dibujo propio de
     `js/vinetas.js` que acompañe lo que cuenta esa slide, con un `pie` corto y fiel
     a los hechos. Ejemplo: `imagen: { dibujo: "calendario", datos: ["23|AGO"], pie: "Su fiesta" }`.
     Si ningún dibujo encaja, mejor dejar la slide sin imagen que poner uno que confunda.
   - Opcional: en UNA slide (idealmente la de `datos`, donde dice cómo se lo reconoce)
     una pintura antigua de Wikimedia Commons, solo si su página dice dominio público
     (por ejemplo PD-Art y el pintor murió hace más de 100 años). Bajala de
     upload.wikimedia.org, achicala a unos 900 px del lado más largo y guardala en
     `img/santos/<id>-<pintor>.jpg`. Usá `imagen: { foto, alt, pie, url }` con autor,
     título, año, museo y "Dominio público, vía Wikimedia Commons" en el pie, y sumá
     el link de Commons a `fuentes`. Si hay cualquier duda sobre la licencia, no la uses.
   - `fuentes`: los links usados.
   - Todo en español rioplatense, simple y claro.
## Pasada por el taller de agentes

Si la sesión tiene disponibles los agentes del taller (skills `catequista`,
`investigador`, `escritor`, `disenador-grafico`, `desarrollador-web` y
`critico-jurado`), usarlos en este orden. Si alguno no está, hacer ese paso igual
aplicando el mismo criterio.

- **Catequista (Lucía)**: en los pasos 2 y 3: elige el santo (primero uno cuya
  fiesta caiga esta semana o la siguiente; si no, uno de la categoría con menos
  figuritas) y arma la ficha de fe: por qué es santo, fiesta, patronazgo e
  iconografía, separando doctrina, hecho, tradición y leyenda. Si la sesión tiene
  la conexión **Enciclopedia Católica Wikitólica**, la usa como primera consulta
  (`search_articles` y `get_article`), siempre confirmando cada dato en otra fuente.
- **Investigador (Álvaro)**: en el paso 4: busca y contrasta los datos del santo y
  entrega una ficha que separa lo confirmado de lo que es tradición o leyenda.
  Solo lo confirmado se escribe como hecho.
- **Escritor (Charles)**: en el paso 5: redacta los textos de las slides a partir
  de la ficha, en español uruguayo, claro y sin relleno, sin agregar datos nuevos.
- **Diseñador gráfico (Rafa)**: en el paso 5: elige colores, `corona` y `atributo`
  de la `ilustracion` según la iconografía que pasó Lucía, dentro de las
  opciones que ofrece `js/figurita.js`, y elige el dibujo de `js/vinetas.js` para cada slide.
- **Desarrollador web (Nico)**: en el paso 6: suma el santo a `data/santos.js` y
  prueba el sitio en compu y celular.
- **Crítico-jurado (Arturo)**: antes del commit: revisa la entrega completa
  (datos contra la ficha, que no haya nada inventado, ortografía, que se vea bien).
  Corregir todo lo que marque como grave antes de publicar.

En el resumen final, decir qué agentes se usaron y si Arturo marcó algo.

## Antes de publicar

6. Comprobar que el sitio sigue funcionando: abrir `index.html` y
   `santo.html?id=<id-nuevo>` en un navegador (por ejemplo con Playwright) y
   revisar que no haya errores y que la figurita se vea bien.
7. Hacer commit en `main` con el mensaje `Entrega semanal: <nombre del santo>`
   y hacer push a `origin main`.
8. Dejar un resumen corto en español con:
   - el santo elegido y su categoría,
   - 2 o 3 líneas de quién fue,
   - el link a la diapositiva:
     `https://teofilo123herran-byte.github.io/SANTOS/santo.html?id=<id>`
