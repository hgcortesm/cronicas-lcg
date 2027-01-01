# Constructor de mazos (beta)

Documento de arranque para desarrollar el constructor de mazos **en un chat aparte**, sin tocar la app principal mientras se prueba. Escrito el 28 de diciembre de 2026, con la app en la versión 3.1.

> Para empezar en un chat nuevo: «Lee CONSTRUCTOR.md del repositorio hgcortesm/cronicas-lcg y empecemos».

---

## 0. Estado (28 de diciembre de 2026)

**Hecha la primera versión mínima** en `constructor.html`: héroes, arquetipo, montón para deslizar, lista y guardar en Mazos. Publicada en librorojo.quest/constructor.html.

**Desde el 29/12/2026 (app 4.0) forma parte de la app**, en la pestaña Mazos de `index.html`. Lo que cambió allí:

- «Crear mazo» (`cb-new` → `constructor.html#nuevo`) e «Importar mazo» (el antiguo «Añadir mazo»), en una fila bajo el título.
- En cada mazo, «Editar mazo» (`cb-edit` → `constructor.html#mazo=ID`) y «Nombre y datos» (el antiguo «Editar»).
- `cbDraft()`: aviso «Borrador sin guardar · Continuar», que lee `r` (resumen) de `localStorage['lcg-constructor-v1']`.
- `index.html#mazos` abre la app en Mazos; lo usa el constructor al volver.
- En el constructor: `pedido()` atiende la dirección, `abrir()`/`carga()` cargan el mazo, `cambiar()` pregunta si hay cambios sin guardar. **Los mazos con `src:'constructor'` y sin `url` se actualizan; los importados o pegados se guardan como copia** «(editado)» y el original no se toca (las campañas siguen usando el original). Las cartas sin código se buscan por nombre y se avisa de las no reconocidas o con varias versiones.
- Pruebas que conviene repetir al tocar esto: importado → copia, propio → actualizar, borrador pendiente → preguntar, y que el borrador siga ahí al salir y volver.

- **Deslizar solo navega** entre cartas (cambio pedido por Hernán tras la primera prueba). Se decide con botones: 1, 2 o 3 al mazo o al banquillo, «Quizás» y «Descartar». Al decidir pasa a la siguiente; al volver atrás se ve lo decidido, y pulsar otra vez lo marcado lo quita.
- Los «Quizás» tienen su filtro en Cartas y su apartado en Lista; no se guardan en el mazo. El banquillo se guarda con `type: 'side'`.
- **La vista grande es la principal**, en Cartas y en Héroes: imagen a todo el ancho y texto debajo (tocar la carta baja al texto). En Héroes se eligen con «Elegir»; la cuadrícula con buscador queda en «Buscar». El visor aparte solo se usa desde Lista.
- **Lista:** «Guardar en El Libro Rojo», «Texto para RingsDB», «Copiar listado» (en español, para compartir) y «Mazo nuevo» (de cero; pregunta si hay cambios sin guardar) y «Vaciar cartas» (conserva los héroes). Ninguno toca el mazo ya guardado.
- **«Ver galería»** (`galeria`, en `#big`): mosaico o una por una con el icono de Héroes; `O.gal` recuerda la vista elegida con el icono. Si se entra tocando una miniatura, ✕ vuelve al mosaico. Sin «Quizás» ni cambios de cantidad.
- **`deslizar.js`:** gesto, flechas y tope de todos los visores (Héroes, Cartas, carta desde Lista, galería del mazo y álbum). Un cambio ahí afecta a todos; no volver a hacer uno aparte. Las flechas no reciben el dedo: el toque se reconoce por posición, para poder deslizar empezando sobre ellas.
- **Notas** (`D.notes`, `deck.notes`): texto libre en Lista; también se editan en «Nombre y datos» y en Jugar. `D.nd` marca si se tocaron en el constructor: si no, al guardar mandan las de la app. No van a RingsDB ni a la imagen; en «Copiar listado», con casilla, tras una línea «Notas» que `parseList` no lee como cartas.
- **«Copiar y abrir RingsDB»:** copia en el mismo toque y abre `deck/import`. No se puede dejar pegado: la página no lee parámetros y la sesión es `SameSite=Lax` (código de `seastan/ringsdb`, 29/12/2026).
- **Formato de RingsDB** (comprobado en `ui.deckimport.js` de ringsdb.com, 28/12/2026): se pega en `ringsdb.com/deck/import`, una carta por línea, `3x Nombre (Producto)`, con el nombre en inglés y el producto original (`pack_name`). Tras una línea `Sideboard`, todo va al banquillo. No se pone el nombre del mazo en el texto: si coincide con una carta, la añadiría. `rdbBad()` simula esa búsqueda y avisa de las cartas que RingsDB confundiría.
- **Combos entre cartas** (`rel1`, `rel`): reglas propias sobre el texto. Poner aliados en juego sin jugarlos (Sneak Attack y similares) con efectos «entra/abandona el juego» o con aliados caros; efectos al abandonar el juego; traer un enemigo y vincularle una carta; cartas que buscan o aprovechan un tipo (Canción, Trampa, Arma…); cartas que nombran a otra. Al añadir una carta, lo que falta por ver se reordena; en Lista hay un apartado «Combos de tu mazo».
- **Parejas de héroes** (`relH`, `PAR`): por texto y por rasgo, más unas pocas de la caja básica anotadas a mano. Al elegir un héroe, sus parejas salen a continuación.
- **Fuentes consultadas para combos:** Card Talk (Core Set Combos), Cardboard Clash (héroes de la caja básica) y ESDLA LCG (Mortal Combos). Se tomó la idea de juego y se contrastó con el texto de cada carta. Ojo: Rivendell Minstrel aparece en Mortal Combos con Sneak Attack, pero su texto pide jugarlo desde la mano, así que no se incluye. **Sin leer:** el hilo de BGG 1082361 (verificación de seguridad), el de Reddit 1b9ffo7 (no accesible) y los vídeos de la lista «Core Combos» de Card Talk.
- **Empezar por el arquetipo:** sin héroes, la pestaña Arquetipo enseña todos; al elegir uno, en Héroes salen primero los que encajan (`heroFit`, `D.guia`), empezando por los que lo potencian.
- **Arquetipos de estrategia** (`STR`), además de los de rasgo: En secreto, Valor, Maldito, Pila de descartes, Daño directo, Trampas, Ataque al área de preparación, Misiones secundarias, Zona de victoria, Aguantar y curar, Entrar y salir del juego, Un héroe bien equipado, Control de Encuentros, Exploración de lugares, Apoyo a distancia y Una sola esfera. Cada uno tiene una regla para héroes y otra para cartas. Puntos de partida: la categoría Mechanics de Vision of the Palantir y el texto de las cartas. **Por revisar (Hernán):** los resúmenes.
- **Contratos** (decisión de Hernán, 29/12/2026): se pueden añadir, pero la app no valida sus reglas; lo dice en la ficha y en Lista, y los avisos siguen siendo los de un mazo normal.
- **Buscador** (`qDlg`, lupa en Cartas y botón en Lista): nombre en español o en inglés, rasgo, texto en español, tipo y coste; añade copias sin salir.
- **Equilibrio** (`equilibrio`, `habitual`, `EJES`): gráfica radial de cartas por función (`fns`). Cada eje se mide contra lo habitual en mazos con esos héroes, estimado con `estadisticas.json`; lo habitual cae a media distancia.
- **Compartir como imagen:** guarda y abre `index.html#carta=ID`, que muestra la «Carta del mazo».
- **Descartado:** «qué te falta comprar» (el juego está descontinuado).
- **Copias que no tienes** (`faltan`): aviso en Lista si hay colección marcada; informa, no limita.
- **Mano de prueba** (`manoNueva`, `MP`): 6 cartas, un cambio de mano y 1 carta por ronda.
- **Términos oficiales** (contrastados con las cartas impresas en español, 29/12/2026): Doomed = Maldito · Secrecy = En secreto · Valour = Valor · victory display = zona de victoria · commit = asignar a la misión · hit points = puntos de impacto · Outlands = Tierras Lejanas · Woodman = Leñador · Healer = Curandero · Minstrel = Trovador · Condition = Estado · Master = Dueño · Shirriff = Oficial de la Comarca. Se corrigieron en `cartas-es.json`, que era una traducción no oficial. Ante la duda, mandan la carta impresa y el glosario de la app.
- **Ayuda** (29/12/2026), en tres piezas: `TIPS` (una franja por pantalla que desaparece con «Entendido», guardado en `O.tips`), `HELP` (botón «?» con 4-6 puntos de la pantalla actual) y `vVacio()` (Cartas y Lista sin héroes). Sin recorrido guiado. Si cambia un botón o una regla, revisar estos textos.
- **Hueco abajo en iPhone instalado** (29/12/2026): iOS da un alto al que le falta la barra de estado. `alto()` lo detecta (diferencia exacta) y pone `--alto`; en cualquier otro caso se usa `100dvh`.
- **Difuminado de iOS 26** en la app instalada: tapa unos 30 px bajo la barra de estado. En ese caso `alto()` pone `--baja:16px` y la clase `dif`, que pasa la marca de la pestaña activa abajo.
- **ALeP** (`isAlep`, `alepOn`, `O.alep`): casilla «Incluir cartas de ALeP» en los filtros. De inicio se ven solo si hay algún producto de ALeP en la colección; la ficha avisa de que no son oficiales y el buscador ofrece las ocultas.
- **Modo progresivo** (4.1; nombre elegido por Hernán): `SALIDA` tiene las fechas de cada producto según RingsDB (`/api/public/packs/`); `D.prog={h,s,n}` (límite, con sagas, nombre) va en el borrador y en el mazo guardado (`deck.prog`). Una carta cuenta desde su primera salida (`fecha`), el producto límite se incluye y se avanza producto a producto. En este modo no se usan las estadísticas de RingsDB. **Si RingsDB añade un producto, hay que añadirlo a `SALIDA`**: sin fecha, sus cartas no salen en este modo. Idea pendiente: «Crear mazo para este escenario» desde una campaña.
- **Cuando se acaban las cartas** (4.1.1): `fin()` explica por dónde seguir y `tipQ()` avisa cuando quedan 3 o menos por ver y hay «Quizás». Lo descartado sigue fuera al cambiar de arquetipo; se recupera desde Arquetipo (`renoq`).
- El borrador se guarda en `localStorage['lcg-constructor-v1']`.
- Los contratos no cuentan para las 50 cartas y la app no valida las reglas que cambian.
- **Héroes de saga** (Bolsón y Comunidad): salen con los demás. No cuentan para el límite de 3 (cuarto héroe), solo uno por mazo, y la ficha avisa de que son para los escenarios de su saga. Sus cartas de esfera salen en Cartas al elegirlos. Los de Messenger of the King salen con su filtro.
- **Héroes: orden y filtros.** Orden por nombre o por atributo; filtros por texto, una o varias esferas y rango (desde/hasta) de amenaza, voluntad, ataque, defensa y vida. En Cartas también se filtra por una o varias esferas.
- **Por revisar (Hernán):** los resúmenes de arquetipo (`ARQ` en `constructor.html`), escritos como borrador sin consultar aún las guías.
- **Estadísticas de mazos públicos** (29/12/2026): `estadisticas.json` (12.609 mazos de RingsDB, del 29/12/2024 al 28/12/2026, sin borradores ni copias idénticas; 162 héroes con 8 mazos o más). `h: {héroe: [mazos, {carta: mazos}, {héroe: mazos juntos}]}`, máximo 90 cartas por héroe. Se usa en el orden de Cartas (`pop`), en «Más jugados» de Héroes y en las parejas (`popP`). Los datos de partida están en la rama `datos-ringsdb`; se generan con `herramientas/estadisticas.py` (10 s entre consultas, unas 2 h). Para actualizar basta con los días nuevos: el script salta los ya guardados. No hay tarea periódica.

---

## 1. La idea

Una forma de construir mazos pensada para el teléfono, distinta de RingsDB: **pasar las cartas una a una con su imagen e ir marcándolas**, con filtros y sinergias que ayudan a elegir.

Flujo:

1. **Héroes.** Eliges de 1 a 3.
2. **Arquetipo.** La app detecta los rasgos de los héroes (Enano, Rohan, Silvano…) y propone el arquetipo, con un resumen corto en español.
3. **Montón para deslizar.** Cartas filtradas (esferas de los héroes y neutrales, rasgos, «solo las que tengo») y agrupadas por función (defensa, robo, recursos, armas…).
   - Deslizar pasa a la carta siguiente o anterior.
   - Botones: 1, 2 o 3 copias al mazo o al banquillo, «Quizás» (para decidir al final) y «Descartar».
   - Las cartas con sinergia salen primero, con una etiqueta tipo «Combo con Gimli»; al tocarla se resalta la frase del texto que hace la conexión.
4. **Lista.** Agrupada por tipo, con curva de coste, reparto de esferas, contador hacia 50 cartas y repaso de los «quizás».
5. **Guardar.** Queda como un mazo más en Mazos (con galería y carta del mazo). Opcional: exportar como texto para importarlo en RingsDB.
6. **Lo que te falta.** Cruzado con la colección: «para este arquetipo te faltan estas cartas, que están en tal producto».

**Primera versión mínima:** pasos 1 a 4 y guardar. Sin «quizás», sin exportar y sin «lo que te falta». Probarla unos días en partidas reales y decidir si sigue.

---

## 2. Fuentes y criterio de derechos

**No se copia ni se traduce el texto de nadie.** Las ideas y los datos de juego son de todos; la redacción y las selecciones concretas son de sus autores.

- **Sinergias calculadas por la app** (nuestras): cartas cuyo texto menciona los rasgos, el nombre o las esferas de los héroes. Se sacan de la base de cartas de RingsDB y de `cartas-es.json`.
- **Estadísticas de mazos públicos de RingsDB** (nuestras, de datos públicos): «cartas que más aparecen con Dáin», «héroes que más le acompañan». Comprobado (28/12/2026): `/api/public/decklists/by_date/AAAA-MM-DD` devuelve todos los mazos publicados ese día, con `heroes` y `slots`.
- **Fichas de héroe y de arquetipo escritas por nosotros**, después de leer varias fuentes y cruzarlas. Nunca calcar una sola fuente, ni copiar sus clasificaciones (por ejemplo los rangos S–D de RingsGuide), ni seguir su estructura. Al pie, «Fuentes consultadas» con enlaces.
  - Vision of the Palantír (visionofthepalantir.com): reseñas de expansiones y el libro *Tools of the Trait* (2026, de Durin's Father y equipo), organizado por rasgos y arquetipos, incluidos los de ALeP. Es la fuente más actual. Sus listas de cartas imprescindibles y sus mazos de ejemplo son selección suya: para usarlos tal cual, pedir permiso a Durin's Father.
  - RingsGuide (ringsguide.co.uk): héroes con papel, cartas clave y parejas. Sin condiciones de reutilización publicadas.
  - Tales from the Cards y Beorn's Path: reseñas y estrategia, anteriores a la caja revisada y a ALeP. Útiles para el criterio de fondo, no para lo actual.
  - Hall of Beorn: base de datos (rasgos, textos, productos).
- **Ficha de héroe:** papel (misión, ataque, defensa, apoyo), cómo se juega en 2–3 frases, cartas clave y parejas (de las estadísticas, contrastadas con las guías), arquetipo, lo que te falta de tu colección y fuentes. Empezar por unos 40 héroes (caja básica revisada, mazos de inicio y los más jugados); el resto, con sinergias y estadísticas.
- **Reparto de trabajo:** Claude lee las fuentes, saca las estadísticas y redacta; Hernán revisa con su experiencia de juego.

---

## 3. Dónde vive

Una página aparte en el mismo repositorio, **`constructor.html`**, sin tocar `index.html`.

- (Decisión inicial; el enlace ya existe, ver el apartado 0.) Al estar en el mismo sitio (librorojo.quest) comparte `localStorage`, las cachés del service worker (imágenes, base de cartas) y los archivos propios (esferas, iconos, temas).
- **Ojo en iPhone/iPad:** la app instalada en la pantalla de inicio tiene un almacenamiento **separado** del de Safari. Si se abre `constructor.html` en Safari, no verá la colección ni los mazos de la app. Hay que abrirla **desde dentro de la app**: hará falta un enlace discreto, por ejemplo en Ajustes → «Laboratorio: constructor de mazos (beta)». Ese enlace sí cambia `index.html` (mínimo) y se puede quitar.
- Si el experimento no convence, se borra el archivo y el enlace.
- Si convence: primero botón en Mazos; más adelante, integrarlo en `index.html`.
- Añadir `constructor.html` a la lista que cachea `sw.js` para que funcione sin conexión, y subir la versión de caché.

---

## 4. Datos de la app que debe usar

### Mazos (`localStorage['lcg-cronicas-v1']`)
JSON `{camps, games, decks}`. `decks` es un objeto por id. Un mazo importado de RingsDB tiene esta forma:

```js
{
  id: 'rdb708391' /* o un uid propio, p. ej. 'cb' + Date.now().toString(36) */,
  name: 'Nombre del mazo',
  heroes: [{name:'Dáin Ironfoot', sphere:'leadership', threat:11, code:'02116'}],
  heroesText: 'Dáin Ironfoot, Bifur, Óin',
  list: [
    {n:1, name:'Dáin Ironfoot', type:'hero', code:'02116'},
    {n:3, name:'Erebor Guard', type:'ally', code:'...'},
    {n:2, name:'...', type:'side', code:'...'}   // banquillo
  ],
  threat: 29, cards: 50, pending: false,
  created: 1735400000000, updated: 1735400000000,
  listText: ''
}
```

- `type` de la lista: `hero`, `ally`, `attachment`, `event`, `quest` (misión secundaria), `contract`, `treasure`, `other`, `side`. Conversión desde RingsDB: `{hero:'hero', ally:'ally', attachment:'attachment', event:'event', 'player-side-quest':'quest', contract:'contract', treasure:'treasure'}`.
- Para guardar: leer el JSON, añadir el mazo con `updated: Date.now()` y escribirlo. La sincronización con Dropbox lo recoge al abrir la app (fusiona por `updated`). No escribir con la app abierta en otra pestaña, o la app lo pisará con lo que tiene en memoria.
- Un mazo creado por el constructor puede llevar un campo extra, por ejemplo `src: 'constructor'`.

### Colección (`localStorage['lcg-col']`)
Array de ids de producto (por ejemplo `core`, ids de ciclos y expansiones, `alep-reckoning`). Los ids se definen en `index.html` (lista de la colección, función `pid`). La correspondencia con RingsDB está en `constructor.html` (`PROD` y `prodPacks`): va por nombre de producto y usa el campo `packs` de cada carta, que recoge también las reimpresiones.

### Cartas
- Base de cartas: `https://ringsdb.com/api/public/cards/` (CORS abierto). El service worker la guarda en la caché `lcg-data`; la app la refresca cada semana. Campos útiles: `code`, `name`, `type_code`, `sphere_code`, `traits`, `text`, `cost`, `threat`, `willpower`, `attack`, `defense`, `health`, `pack_code`, `pack_name`, `is_unique`, `deck_limit`, `imagesrc`.
- Imagen: `https://ringsdb.com` + `imagesrc`, o `https://ringsdb.com/bundles/cards/{code}.png`. El service worker las guarda en la caché `lcg-img`.
- Textos en español: `cartas-es.json`, `{code: [rasgos, texto]}` (1315 cartas). Nombres de carta en español en `nombres-es.json`, `{nombre en inglés: nombre impreso}` (781; solo los que cambian), leídos uno a uno de las cartas impresas con `herramientas/nombres.html`; las 9 que no tienen imagen en español (The Brandywine Pursuit, Thorin Stonehelm y A Perilous Voyage) llevan una traducción nuestra con `~` delante, que se muestra como «nombre no oficial»: cambiarlas si ALeP publica las suyas. Los 781 están leídos dos veces; «Tomo de Atanatar» corrige una errata de la carta. Ajuste `lcg-nom` (es por defecto, o en) en Ajustes → Apariencia: `nT`/`nP` dan el nombre que se ve y `nS` el otro. Los datos guardados, las comparaciones y el texto para RingsDB usan siempre el nombre en inglés. La traducción de los textos es no oficial, hecha por The HAVEN, con enlace para reportar errores.
- Esferas: colores `{leadership:'#8a4fb0', tactics:'#c0392b', spirit:'#2a83c9', lore:'#3a9a46', neutral:'#8a8a8a', baggins:'#d4a82a', fellowship:'#e08a2e'}`; iconos con textura en `esferas/{liderazgo|tactica|espiritu|saber|neutral|bolson|comunidad}.png` (usarlos sin teñir).
- Icono de amenaza: el de la app (`iconos/`), o el personalizado del usuario.

### Aspecto
- Mismos temas y modo claro/oscuro que la app: tema en `localStorage['lcg-th']`, modo en `localStorage['lcg-mode']`. Reutilizar las variables CSS de `index.html` (`--gold`, `--goldL`, `--card`, `--ink`, `--mut`, `--line`, `--red`…) copiando el bloque de temas.
- Tipografías: Cinzel (títulos) y Alegreya Sans (texto).

---

## 5. Reglas del proyecto

- Responder siempre en español.
- Créditos: solo «The HAVEN» (haven.of.outcast@gmail.com), nunca el nombre del desarrollador.
- Sin servidores de terceros para los datos del usuario (nada de Firebase). La sincronización es solo con el Dropbox del usuario.
- Versiones: el primero sube con cambios muy grandes (4.0: el constructor); el segundo, solo con funciones nuevas reales (4.1…); los arreglos pequeños usan el tercero (4.0.1…), y todos los del mismo día van en una sola versión y una sola entrada del historial. El constructor ya es parte de la app: sus funciones nuevas suben la versión.
- Publicar: subir la versión de caché en `sw.js` (`cronicas-vN`) en cada cambio publicado. Commit con `git -c user.name="hgcortesm" -c user.email="hgcortesm@users.noreply.github.com"`.
- Probar con Playwright contra `python3 -m http.server`, con `service_workers='block'` y bloqueando las peticiones externas (servir la base de cartas desde una copia local).
