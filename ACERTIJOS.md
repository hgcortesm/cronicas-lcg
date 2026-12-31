# Acertijos en las tinieblas (beta)

Minijuego de preguntas de El Libro Rojo, en `acertijos.html`. Empezado el 30 de diciembre de 2026.

> Para seguir en un chat nuevo: «Lee ACERTIJOS.md del repositorio hgcortesm/cronicas-lcg y sigamos».

## Estado

- **Beta sin enlazar.** Está en librorojo.quest/acertijos.html con `noindex`. No se ha tocado `index.html`.
- **Nombre provisional:** «Acertijos en las tinieblas», como el capítulo 5 de *El Hobbit*. Pendiente de confirmar.
- Dos temas que se activan por separado o juntos (si están los dos, la ronda se reparte a medias):
  - **Juego de cartas:** reglas, héroes, cartas y reconocer ilustraciones.
  - **Obra de Tolkien:** solo los libros. Las ilustraciones acompañan, pero nunca se pregunta por ellas: son del juego, no canónicas (decisión 30/12/2026).

## De dónde salen las preguntas

- **Reglas** (`REGLAS`): escritas a mano a partir de `GLOSS`, de `index.html`. Si cambia el glosario, revisar.
- **Héroes** (`heroQ`): se generan con la base de RingsDB: ilustración, esfera y capacidad, con el texto de `cartas-es.json` y el nombre tapado. Sin MotK ni ALeP.
- **Cartas** (`cardQ`): las 160 más jugadas según `estadisticas.json`, por su texto en español.
- **Libros** (`BANK`) y **personajes y objetos** (`LIB`): escritos a mano. En `LIB` solo entra lo que aparece en los libros, no lo inventado para el juego.
  - *El Señor de los Anillos* y sus Apéndices: cotejados con la traducción de Minotauro (30/12/2026). En nombres propios se usan las tildes habituales (Éowyn, Gríma, Sombragrís), que esa edición pone a medias.
  - *El Hobbit*, *El Silmarillion* y *Cuentos inconclusos*: cotejados el 30/12/2026. Al ejemplar de *El Hobbit* le falta el capítulo 14 («Fuego y agua»): la muerte de Smaug solo se comprobó por lo que cuentan los capítulos 15 y 17. Pendiente: la flecha negra (`h9`, `Black Arrow`) y el zorzal que avisa a Bardo (`h10`).
  - Ojo: la espada de Bilbo es **Aguijón** en *El Hobbit* y **Dardo** en *El Señor de los Anillos*.

## Cómo funciona

- Imágenes: `ringsdb.com` + `imagesrc`, recortadas con CSS para que solo se vea la ilustración (`WIN`: ventana de cada tipo de carta). Los Eventos no llevan imagen.
- Progreso en `localStorage['lcg-acertijos-v1']`: `{p: {id: {b, r, w, d}}, o: opciones}`. `b` es el nivel de repaso (0 a 4), `r` y `w` los aciertos y fallos, `d` el día en que vuelve a tocar. **No cambiar los ids de las preguntas:** se perdería su progreso.
- La ilustración sale antes de responder si solo acompaña, y después si delata la respuesta.

## Pendiente

- Probar en el teléfono con RingsDB de verdad.
- Al integrarlo: enlace en `index.html`, progreso en la copia de seguridad y en Dropbox, ayuda, historial y número de versión.
- En iPhone, la app instalada y Safari no comparten datos: lo jugado en la beta desde Safari no pasará a la app.

## Espacio y borrado (para cuando se enlace: no olvidar)

- El minijuego pesa muy poco: `acertijos.html` son unos 75 KB. Reutiliza `cartas-es.json`, `estadisticas.json` y la base de cartas, que la app ya guarda.
- Lo que ocupa son las **ilustraciones**: se guardan según se ven, en la misma caché que las cartas de los mazos (`lcg-img`). La pestaña Personajes es la que más carga: casi cien al recorrerla entera.
- «Ajustes → Cuánto ocupa → Borrar imágenes de cartas guardadas» **ya las borra**, porque es la misma caché.
- Pendiente en el juego: descarga opcional de las ilustraciones para jugar sin conexión (nunca automática) y «Borrar progreso», con confirmación.
- Pendiente en `index.html` al enlazar: nombrar el minijuego en «Cuánto ocupa» y añadir allí «Borrar datos de Acertijos» (`lcg-acertijos-v1`), sin tocar partidas ni mazos.
