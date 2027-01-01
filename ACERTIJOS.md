# Acertijos en las tinieblas

Minijuego de preguntas de El Libro Rojo, en `acertijos.html`. Empezado el 30 de diciembre de 2026.

> Para seguir en un chat nuevo: «Lee ACERTIJOS.md del repositorio hgcortesm/cronicas-lcg y sigamos».

## Estado

- **Enlazado desde la 4.2** (31/12/2026) en la cabecera de `index.html` (`#acer`), aparte de las pestañas porque no es parte del compañero de juego. `render()` lo esconde solo en Jugar con una partida en curso (`T.started`).
- **Nombre confirmado:** «Acertijos en las tinieblas», como el capítulo 5 de *El Hobbit*.
- Dos temas que se activan por separado o juntos (si están los dos, la ronda se reparte a medias):
  - **Juego de cartas:** cinco apartados: Reglas (254, del Glosario y del FAQ oficial, `faq-es.json`), Héroes (esfera, capacidad, coste de Amenaza, valores y rasgos), Cartas de jugador (texto, qué hace, esfera y coste), Escenarios (por su resumen y su ciclo; `ESCS`, generado desde `SCN` y `ESD` de `index.html`) y Adivina la ilustración. Salvo Reglas, se generan solas a partir de los datos: una carta nueva en RingsDB trae sus preguntas.
  - **Obra de Tolkien:** solo los libros. Las ilustraciones acompañan, pero nunca se pregunta por ellas: son del juego, no canónicas (decisión 30/12/2026).

## De dónde salen las preguntas

- **Reglas** (`REGLAS`): escritas a mano a partir de `GLOSS`, de `index.html`. Si cambia el glosario, revisar.
- **Héroes** (`heroQ`): se generan con la base de RingsDB: ilustración, esfera y capacidad, con el texto de `cartas-es.json` y el nombre tapado. Sin MotK ni ALeP.
- **Cartas** (`cardQ`, `libArt`): por su texto en español y por su ilustración.
- **Cartas que entran** (`inPacks`, `scope`): todo el juego, la colección de El Libro Rojo (`lcg-col`) o ciclos sueltos. Los productos están copiados de `constructor.html`.
- **Libros** (`BANK`) y **personajes y objetos** (`LIB`): escritos a mano. En `LIB` solo entra lo que aparece en los libros, no lo inventado para el juego.
  - Fueron 314 preguntas en las dos primeras tandas. Las de la segunda tanda se escribieron buscando antes la prueba de cada una en su capítulo.
  - *El Señor de los Anillos* y sus Apéndices: cotejados con la traducción de Minotauro (30/12/2026). En nombres propios se usan las tildes habituales (Éowyn, Gríma, Sombragrís), que esa edición pone a medias.
  - *El Hobbit*, *El Silmarillion* y *Cuentos inconclusos*: cotejados el 30/12/2026. Al ejemplar de *El Hobbit* le falta el capítulo 14 («Fuego y agua»): la muerte de Smaug solo se comprobó por lo que cuentan los capítulos 15 y 17. Pendiente: la flecha negra (`h9`, `Black Arrow`) y el zorzal que avisa a Bardo (`h10`).
  - Ojo: la espada de Bilbo es **Aguijón** en *El Hobbit* y **Dardo** en *El Señor de los Anillos*.

## Cómo funciona

- Imágenes: wsrv.nl entrega solo la ventana de la ilustración (`WIN`, `mini()`), unos 25 KB en vez de medio MB. Si falla, se usa la carta entera de RingsDB recortada con CSS. Los Eventos no llevan imagen.
- `sw.js` las guarda en su propia caché, `lcg-acertijos`, separada de las cartas de los mazos.
- Progreso en `localStorage['lcg-acertijos-v1']`: `{p: {id: {b, r, w, d}}, o: opciones}`. `b` es el nivel de repaso (0 a 4), `r` y `w` los aciertos y fallos, `d` el día en que vuelve a tocar. En Progreso cuenta como acertada desde el primer acierto (`b` mayor que 0); si se falla, vuelve a 0. **No cambiar los ids de las preguntas:** se perdería su progreso.
- La ilustración sale antes de responder si solo acompaña, y después si delata la respuesta.

## Pendiente

- En iPhone, la app instalada y Safari no comparten datos: lo jugado en la beta desde Safari no pasará a la app.

## Espacio y borrado

Hecho en el juego, pestaña Progreso: «Descargar ilustraciones» (opcional, solo las de la selección de cartas), «Borrar ilustraciones» y «Borrar progreso», las dos últimas con un segundo toque para confirmar.

También en la app: Ajustes → Cuánto ocupa (`aceClear` en `index.html`).

## Revisión de las ilustraciones

`herramientas/ilustraciones.html` (sin enlazar): sin parámetros mide todas las imágenes de RingsDB y lista las que no tienen proporción de carta; `?p=0&n=105` enseña los recortes por hojas; `?c=21072` la imagen entera. Sméagol (21072) y Osbera (305145) traen las dos caras en una imagen: están en `DOS`. En los aliados asoma el símbolo de la esfera, por eso «¿De qué esfera es…?» enseña su ilustración al contestar.

## Copia de seguridad y Dropbox

- `localStorage['lcg-acertijos-v1']` = `{p,o,z}`. `p[id]={b,r,w,d,t}`, con `t` = hora de la última respuesta (los registros anteriores a la 4.2 no la tienen); `z` = hora del último borrado; `o` = opciones, que son de cada dispositivo y no se copian.
- La copia y Dropbox llevan el campo `ace:{p,z}`. `aceMerge` se queda, pregunta a pregunta, con la respuesta más reciente y descarta lo anterior a `z`. Las copias sin `ace` no tocan el progreso.
- `acertijos.html` no sincroniza: lo hace la app al volver a ella.

## Tercera tanda de preguntas de libros (30/12/2026)

Tras esta tanda había 639 preguntas de libros. Las nuevas se cotejaron buscando su pasaje. Quedan sin pasaje en las ediciones consultadas, y se apoyan en conocimiento general: la muerte de Fëanor a manos de Gothmog y su cuerpo hecho ceniza, la forma de estrella de Númenor y la piedra que mató a Anárion.

## Cuarta tanda (31/12/2026)

322 preguntas más, sobre todo de *El Señor de los Anillos*, que ahora se elige por volúmenes (`r1`, `r2`, `r3`, sacados de la referencia; los ids siguen siendo `r…`). Total de libros: 961.

## Quinta tanda: difícil (31/12/2026)

271 preguntas de nivel 3 sobre linajes, fechas, lugares y nombres antiguos. Total de libros: 1232. Los nombres siguen la traducción de las ediciones consultadas (Pico Afilado, Dwimor, Multicolor).

Los Apéndices (`ap`) y *Cuentos inconclusos* (`cu`) son apartados distintos, sacados de la referencia; los ids siguen siendo `a…`.

## Imagen que acompaña a las preguntas de libros

Se busca por nombre en `LIB`. Antes de añadir una pregunta, cuidado con los tocayos (Denethor de los Nandor, Mablung de Doriath, Boromir hijo de Denethor I, Thorin III…): se excluyen en la expresión de cada ficha o en `TOCAYOS`, que vale para *El Silmarillion*. Tras responder solo cambia la imagen si la respuesta es ese personaje (`isIt`), no si lo menciona. Lleva un pie con el nombre de lo que se ve, y se prefieren cartas oficiales a las de ALeP.

## FAQ oficial (1/1/2027)

118 preguntas de reglas más (`g137` a `g254`), cada una con su número del FAQ. Quedan fuera el 2.55 y el 2.79, que ALeP da por invalidados, y los que solo sirven para un escenario o una carta muy concreta (2.18, 2.22, 2.25, 2.31, 2.56, 2.57, 2.62, 2.64, 2.68, 2.69, 2.74, 2.76, 2.88, 2.89). Faltan los dictámenes 3.xxx, que aún no están traducidos.

## Idioma de los nombres

- Sigue el ajuste de la app (`lcg-nom`). Los ids, `LIB`, `FAM` y `TOCAYOS` usan siempre el nombre en inglés; `N()` da el que se ve y `k` (nombre en inglés de la carta) hace que la explicación añada el otro.
- `nTx()` traduce los nombres de carta que quedan en inglés dentro de los textos y de las preguntas de reglas. En `REGLAS`, escribirlos en inglés tal como en RingsDB.
