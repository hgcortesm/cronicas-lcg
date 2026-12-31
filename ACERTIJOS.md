# Acertijos en las tinieblas (beta)

Minijuego de preguntas de El Libro Rojo, en `acertijos.html`. Empezado el 30 de diciembre de 2026.

> Para seguir en un chat nuevo: «Lee ACERTIJOS.md del repositorio hgcortesm/cronicas-lcg y sigamos».

## Estado

- **Beta sin enlazar.** Está en librorojo.quest/acertijos.html con `noindex`. No se ha tocado `index.html`.
- **Nombre provisional:** «Acertijos en las tinieblas», como el capítulo 5 de *El Hobbit*. Pendiente de confirmar.
- Dos temas que se activan por separado o juntos (si están los dos, la ronda se reparte a medias):
  - **Juego de cartas:** cinco apartados: Reglas (136, del Glosario y de las aclaraciones de `faq-es.json`), Héroes (esfera, capacidad, coste de Amenaza, valores y rasgos), Cartas de jugador (texto, qué hace, esfera y coste), Escenarios (por su resumen y su ciclo; `ESCS`, generado desde `SCN` y `ESD` de `index.html`) y Adivina la ilustración. Salvo Reglas, se generan solas a partir de los datos: una carta nueva en RingsDB trae sus preguntas.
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

- Probar en el teléfono con RingsDB de verdad.
- Al integrarlo: enlace en `index.html`, progreso en la copia de seguridad y en Dropbox, ayuda, historial y número de versión.
- En iPhone, la app instalada y Safari no comparten datos: lo jugado en la beta desde Safari no pasará a la app.

## Espacio y borrado

Hecho en el juego, pestaña Progreso: «Descargar ilustraciones» (opcional, solo las de la selección de cartas), «Borrar ilustraciones» y «Borrar progreso», las dos últimas con un segundo toque para confirmar.

**Al enlazarlo en `index.html`, no olvidar:**

- En «Ajustes → Cuánto ocupa», nombrar el minijuego y añadir «Borrar datos de Acertijos»: la caché `lcg-acertijos` y `localStorage['lcg-acertijos-v1']`. El botón actual de imágenes solo borra `lcg-img` y no toca las del minijuego.
- Las notas de privacidad ya mencionan wsrv.nl, pero solo para tarjetas: ampliarlo.

## Tercera tanda de preguntas de libros (30/12/2026)

Tras esta tanda había 639 preguntas de libros. Las nuevas se cotejaron buscando su pasaje. Quedan sin pasaje en las ediciones consultadas, y se apoyan en conocimiento general: la muerte de Fëanor a manos de Gothmog y su cuerpo hecho ceniza, la forma de estrella de Númenor y la piedra que mató a Anárion.

## Cuarta tanda (31/12/2026)

322 preguntas más, sobre todo de *El Señor de los Anillos*, que ahora se elige por volúmenes (`r1`, `r2`, `r3`, sacados de la referencia; los ids siguen siendo `r…`). Total de libros: 961.

## Quinta tanda: difícil (31/12/2026)

271 preguntas de nivel 3 sobre linajes, fechas, lugares y nombres antiguos. Total de libros: 1232. Los nombres siguen la traducción de las ediciones consultadas (Pico Afilado, Dwimor, Multicolor).

Los Apéndices (`ap`) y *Cuentos inconclusos* (`cu`) son apartados distintos, sacados de la referencia; los ids siguen siendo `a…`.

## Imagen que acompaña a las preguntas de libros

Se busca por nombre en `LIB`. Antes de añadir una pregunta, cuidado con los tocayos (Denethor de los Nandor, Mablung de Doriath, Boromir hijo de Denethor I, Thorin III…): se excluyen en la expresión de cada ficha o en `TOCAYOS`, que vale para *El Silmarillion*. Tras responder solo cambia la imagen si la respuesta es ese personaje (`isIt`), no si lo menciona. Lleva un pie con el nombre de lo que se ve, y se prefieren cartas oficiales a las de ALeP.
