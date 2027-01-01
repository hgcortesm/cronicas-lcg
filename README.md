# El Libro Rojo · Crónicas del LCG

Diario de campañas y partidas de *El Señor de los Anillos: El Juego de Cartas*. App web instalable que funciona sin conexión: en iPhone, Safari → Compartir → Añadir a pantalla de inicio; en Android, Chrome → menú ⋮ → Instalar app.

## Qué hace

- **Campañas:** ciclo, dificultad, jugadores y mazos, ruta de escenarios con «Jugar el siguiente», reserva de campaña (ayudas y cargas), héroes caídos (se marcan tocando su retrato al guardar la partida), sustitución de héroes con penalización de amenaza automática y puntuación acumulada.
- **Partidas:** historial con resultado, héroes usados en cada partida, rondas, duración, puntos de victoria, notas y foto opcional; puntuación oficial calculada automáticamente.
- **Mazos:** importación desde RingsDB, retratos de héroes, iconos de esferas, galería de cartas a pantalla completa, favoritos y orden, y buscador de héroes tolerante a errores para sustituirlos.
- **Acertijos en las tinieblas (`acertijos.html`):** minijuego de preguntas sobre el juego de cartas y la obra de Tolkien, enlazado desde la cabecera. Notas en `ACERTIJOS.md`.
- **Constructor de mazos (beta, `constructor.html`):** héroes, arquetipos, cartas de una en una con sinergias y combos, lo más jugado según los mazos públicos de RingsDB, equilibrio del mazo, mano de prueba y edición de mazos guardados. Notas técnicas en `CONSTRUCTOR.md`.
- **Jugar:** preparación del escenario, fases con los pasos y ventanas de acción de la Guía de referencia oficial, amenaza por jugador con salto rápido, recuento de la misión (Voluntad frente a Amenaza), cronómetro, música por fase, glosario, FAQ en español y pantalla siempre encendida.
- **Escenarios:** catálogo completo (Resumen → Escenarios) con buscador, filtros, favoritos y tu dificultad personal; fichas con nombre en español, resumen, dificultad, conjuntos de encuentro y consejos.
- **Resumen:** victorias, derrotas y abandonos, rachas, mejores puntuaciones, progreso por ciclo, escenarios más duros y pendientes, victorias por esfera, mazos y héroes más usados y actividad.
- **Compartir:** tarjeta de cada partida y diario de cada campaña (jugadores, héroes, escenarios, puntuación, caídos, reserva y notas) en imagen, listos para enviar.
- **Glosario y FAQ:** términos y palabras clave oficiales en español, y las aclaraciones de reglas y preguntas frecuentes de la Errata y FAQ semioficial de A Long-extended Party traducidas con su permiso, con buscador.

## Datos y créditos

- Los datos se guardan solo en el navegador del teléfono: **se pierden si se borra la app de la pantalla de inicio o los datos del navegador (Safari o Chrome)**. Haz copias de seguridad desde la pestaña **Ajustes**.
- Datos y consejos de escenarios: *A Field Guide to LOTR LCG* (Vision of the Palantír, con permiso del autor) y LOTR LCG Quest Companion.
- Nombres de escenarios y terminología en español: Guía de referencia oficial de la caja básica revisada, *Tomo de Atanatar* y FAQ oficial traducido.
- Mazos, base de cartas e imágenes: RingsDB; imágenes en español: DragnCards. Estadísticas del constructor: calculadas a partir de 12.609 mazos publicados en RingsDB, sin autores ni descripciones.
- FAQ: traducción de la *Errata y FAQ semioficial 1.10* de [A Long-extended Party](https://alongextendedparty.com), con su permiso.
- Ilustraciones, icono de la app e iconos de esferas: Hernán (The HAVEN).

La app registra partidas y campañas y guía los pasos del turno, pero **no valida** la correcta aplicación de las reglas ni la secuencia de juego: la referencia es siempre la Guía de referencia oficial.

Proyecto personal sin ánimo de lucro, no afiliado a Fantasy Flight Games ni a Middle-earth Enterprises.

## Iconos de conjuntos de encuentro

Los iconos vienen incluidos en la app (carpeta `esets/`). Proceden del PDF «Fajas para los conjuntos de encuentro» de José Manuel Sanz, en [El refugio del dúnadan](https://geografiaesdlalcg.wordpress.com/descargas/), con su visto bueno.

## Privacidad y responsabilidad

- La app no tiene cuentas, publicidad ni seguimiento, y no envía tus datos de juego a ningún servidor: todo se guarda solo en el teléfono.
- Cuenta las visitas de forma anónima con [GoatCounter](https://www.goatcounter.com) (sin cookies ni datos personales).
- Usa servicios externos para tipografías (Google Fonts), mazos e imágenes de cartas (RingsDB) e imágenes de héroes en las tarjetas (RingsDB o wsrv.nl), que reciben solo la petición técnica.
- Los datos se pierden si se borra la app o los datos del navegador: la protección es la copia de seguridad.
- Es un proyecto gratuito de aficionados: puede tener algún fallo, y como los datos solo existen en el teléfono, no se pueden recuperar si se pierden. Por eso conviene guardar copias de seguridad.

## Contacto

Desarrollado por **The HAVEN** · [haven.of.outcast@gmail.com](mailto:haven.of.outcast@gmail.com)

## Novedades 2.10

- **Mapa de la Tierra Media**: cada escenario tiene su lugar en el mapa (ficha del escenario, Jugar, ruta de campaña y «Mapa de tus aventuras» en Resumen → Escenarios), con zoom y acceso directo a la ficha.

## Novedades 2.11

- **Colección** (Resumen): marca los productos que tienes; filtra escenarios por tu colección, atenúa en lista y mapa lo que no tienes y prioriza tus ciclos al elegir escenario. Se incluye en la copia de seguridad.

Página en itch.io: https://the-haven-rpg.itch.io/el-libro-rojo

## Novedades 2.12 – 2.16

- **Jugadores eliminados**: aviso al llegar al límite de amenaza (50, o 99 en escenarios Dire, ajustable) o si caen todos sus héroes; la ficha de jugador inicial salta a los eliminados. Se guarda en la partida, se ve en tarjetas, diario y estadísticas.
- **Muerte de héroes en Jugar** tocando su retrato, que pasa al registro de la partida.
- **Ficha ilustrada de jugador inicial**, que aparece en grande al empezar cada ronda.
- **Estadísticas de héroes caídos** y escenarios más letales.
- **Cartas de campaña** de cada escenario (preparación y resolución), en español: las de las reediciones a partir de los archivos liberados por FFG (vía Susurros del Bosque Viejo) y las de la saga desde DragnCards. Al registrar una victoria se sugieren las ayudas y cargas de la resolución, con su nombre en español.
- **Imágenes de cartas en español** (DragnCards) cuando existen.
- **Enviar comentario** desde Ajustes (Mail, Gmail, Outlook o copiar) y página en [itch.io](https://the-haven-rpg.itch.io/el-libro-rojo).

## Novedades 2.17 – 2.25

- **Resumen:** tocar un ciclo en «Progreso por ciclo» abre sus escenarios; nueva tabla «Duración y rondas por escenario».
- **Campañas:** las que no tienen partidas van al final; notas por escenario dentro de cada campaña.
- **Jugar:** botón «Notas» durante la partida (se copian al registro); ayudas de reglas desplegables para cada fase, paso y ventana de acción.
- **Cartas de campaña en español** de toda la saga, El Bosque Viejo y Niebla en las Quebradas de los Túmulos, con sus ayudas y cargas.
- **Colección:** cada producto lleva su símbolo (115 de 115), en dorado si lo tienes. The First Age y The Legacy of Fëanor, en su propio grupo de proyectos de aficionados.
- **Aspecto:** iconos propios en lugar de emojis y sin símbolos decorativos en títulos.
- **Ajustes:** apartado «Cuánto ocupa».

### Imágenes sin conexión
`sw.js` lleva la lista `ASSETS` con todas las imágenes propias (mapa, temas, ciclos, iconos, cartas de campaña…). Se descargan una vez en la caché `lcg-assets`, que se conserva entre versiones. Al añadir o quitar imágenes, regenera esa lista.

### Números de versión
Desde la 3.0: el primer número sube con cambios muy grandes (4.0: el constructor de mazos), el segundo con cada novedad (3.1, 4.1…) y el tercero con los arreglos pequeños (3.0.1, 3.0.2…). **Un solo número por día:** lo que se publique el mismo día, novedades o arreglos, va en la misma entrada de `CHANGELOG`; si ese día entra una novedad, el número pasa al que le toque y absorbe los anteriores del día. Todos los arreglos pequeños de un mismo día van en una sola versión y una sola entrada del historial: no se sube el número por cada retoque. El historial anterior (141 versiones del 13 al 26 de diciembre de 2026) se agrupó en 13 versiones, una por día o tema.
