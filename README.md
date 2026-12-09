# Álbum de Santos

Un álbum de figuritas de santos y santas de la Iglesia Católica. Cada semana se
"pega" una figurita nueva, y al tocarla se abre una diapositiva corta con su
historia, qué hizo, por qué es santo, su fiesta, de qué es patrono y un dato curioso.

Dirección del sitio (una vez activado GitHub Pages):
**https://teofilo123herran-byte.github.io/SANTOS/**

## Qué hay en el álbum

- Páginas por categoría: Apóstoles y evangelistas, Mártires, Papas, Doctores de
  la Iglesia, Fundadores de órdenes, Vírgenes y religiosas, Santos latinoamericanos.
- Casilleros vacíos con "?" para los santos que van a llegar.
- Arriba, la entrega de la semana.
- Primera figurita: **Santa Rosa de Lima** (Santos latinoamericanos).

Las ilustraciones están dibujadas por código (no usan imágenes de nadie, así
que no hay problemas de derechos de autor).

## Cómo publicarlo en internet (GitHub Pages)

Esto se hace una sola vez, desde la página de GitHub:

1. Entrá a https://github.com/teofilo123herran-byte/SANTOS
2. Tocá **Settings** (Configuración), arriba a la derecha.
3. En el menú de la izquierda, tocá **Pages**.
4. En **Source** elegí **Deploy from a branch**.
5. En **Branch** elegí **main** y la carpeta **/ (root)**. Tocá **Save**.
6. Esperá uno o dos minutos y recargá la página: arriba va a aparecer el link
   https://teofilo123herran-byte.github.io/SANTOS/

> El sitio tiene que estar en la rama `main` para que Pages lo muestre.

## Cómo verlo en la computadora sin internet

Descargá el repositorio (botón verde **Code → Download ZIP**), descomprimilo y
abrí el archivo `index.html` con doble clic. Funciona sin instalar nada.

## Cómo se suma un santo

Todo el contenido está en **un solo archivo de datos**: `data/santos.js`.
Para sumar un santo se agrega un bloque nuevo a la lista `santos` (se puede
copiar el de Santa Rosa y cambiar los valores). No hace falta tocar nada más.
El paso a paso completo está en [`ENTREGA_SEMANAL.md`](ENTREGA_SEMANAL.md).

## La entrega automática de cada semana

Hay una tarea programada en Claude (en la nube) que corre **todos los domingos
a las 17:43 (hora de Uruguay)**. Cada vez:

1. elige un santo nuevo que no esté repetido,
2. verifica los datos en internet,
3. le hace su figurita y su diapositiva,
4. la guarda en el repositorio (rama `main`), con lo que aparece sola en el sitio,
5. deja un resumen con el link a la diapositiva.

Los resultados se ven en claude.ai/code, en la lista de sesiones.

### Si hay que volver a programarla a mano

En Claude Code (claude.ai/code), con este repositorio conectado, pedile:

```
Creá una tarea programada semanal (todos los domingos a las 17:43, hora de
America/Montevideo) que en cada ejecución abra una sesión nueva con el
repositorio teofilo123herran-byte/SANTOS y haga lo siguiente:
"Leé el archivo ENTREGA_SEMANAL.md del repositorio teofilo123herran-byte/SANTOS
y seguí sus pasos al pie de la letra para sumar el santo de esta semana al
álbum: elegí un santo no repetido, verificá los datos en internet sin inventar
nada, agregalo a data/santos.js con su figurita y su diapositiva, comprobá que
el sitio funcione, hacé commit y push a la rama main, y terminá con un resumen
corto en español con el link a la diapositiva."
```

## Archivos

| Archivo | Para qué sirve |
|---|---|
| `index.html` | El álbum |
| `santo.html` | La diapositiva de cada santo (`santo.html?id=...`) |
| `data/santos.js` | **Los datos**: categorías y santos |
| `js/figurita.js` | Dibuja las figuritas |
| `js/album.js`, `js/diapositiva.js` | Arman el álbum y la diapositiva |
| `css/estilo.css` | Colores y diseño |
| `ENTREGA_SEMANAL.md` | Receta para sumar el santo de cada semana |
