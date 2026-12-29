# Ideas para El Libro Rojo

Ideas que han salido mientras se desarrollaba la app y que quedan en remojo para el futuro. Están ordenadas por prioridad, aunque el orden puede cambiar según lo que pidan los usuarios.

Última revisión: 28 de diciembre de 2026 (versión 3.1).

---

## En marcha

### FAQ y erratas en español
- **Hecho (2.00):** aclaraciones de reglas (59) y preguntas y respuestas (97) en la app, con buscador, traducidas con permiso de ALeP (Oleksandr y Dieter van Hertz, traductor principal al español).
- **Pendiente:** que el equipo de traducción de ALeP revise la traducción (el archivo es `faq-es.json`).
- **Más adelante:** erratas (unas 6.100 palabras; en el PDF el texto tachado y el nuevo van por colores) y dictámenes de los desarrolladores (unas 57.000 palabras, conviene repartirlos en el equipo).
- **Criterio:** términos de la Guía de referencia en español; nombres de cartas en inglés con su código [producto número].

---

## Pendientes pequeños

### Iconos de escenario en mejor calidad
Estos iconos de la lista de Escenarios vienen de imágenes muy pequeñas (40–50 píxeles) y se ven borrosos. Cambiarlos cuando aparezca una versión más grande (de una carta de encuentro, DragnCards, Hall of Beorn o las reglas):
- The First Age: Trial Upon the Marches, Among the Outlaws.
- Gen Con y kits: The Woodland Realm, The Mines of Moria, Escape from Khazad-dûm, The Hunt for the Dreadnaught.
- The Brandywine Pursuit (ALeP): se ve aceptable, pero la captura de origen era algo borrosa.

Los iconos van en `esets/` (96 × 96, círculo con aro) y se asignan en `SICON` dentro de `index.html`; hay que añadirlos también a la lista `ASSETS` de `sw.js`.

### Por confirmar
- **The Mirror of Galadriel (Set 2):** usa el mismo icono que el set 1. Cambiarlo si tiene uno propio.
- **The Shire's Reckoning:** en la colección usa el símbolo de Pies for the Party. Cambiarlo si la caja tiene uno propio.

### ALeP: próximas aventuras
- **Flight to Michel Delving** (aventura 4 de Fell Summer) y las aventuras 5 y 6: añadirlas cuando ALeP las publique (grupo Fell Summer, nombre en español, punto en el mapa, producto en la colección e icono). Revisar https://alongextendedparty.com/available-content/

---

## Antes de añadir más funciones

1. **Escuchar a los usuarios reales.** Recoger fallos y sugerencias del grupo de Facebook, el grupo de Telegram y quienes la usan (como Jesús Mora). Dar prioridad a lo que pidan varias personas.
2. **Probarla en un Android real.** Es lo único que no se ha podido verificar: instalación con Chrome, música, fotos, copias de seguridad, pantalla encendida y galería.
3. **Historial de cambios más corto y versión 2.0.** Mostrar en Ajustes solo las últimas 10 versiones, con «Ver todo el historial» debajo. Marcar una versión como **2.0** con un resumen de todo lo que incluye, como hito para anunciarla.
4. **Revisar la primera impresión.** Abrir la app como usuario nuevo y comprobar que se entiende sin la guía. Ajustes ha crecido mucho: quizá conviene agruparlo en bloques (Tus datos, Partida y juego, Comunidad, Acerca de).

---

## Funciones nuevas

### Constructor de mazos deslizando (experimento)
Construir mazos pasando las cartas una a una con su imagen y marcándolas, con filtros por héroes, rasgos y colección, sinergias calculadas por la app y fichas de héroe y arquetipo escritas por nosotros a partir de varias fuentes. Se desarrolla aparte, en `constructor.html` y en un chat nuevo, sin tocar la app mientras se prueba. Todo el plan, las fuentes, el criterio de derechos y los formatos de datos están en **[CONSTRUCTOR.md](CONSTRUCTOR.md)**.

### Logros
Medallas que se calculan solas a partir de lo que ya se registra.
- **Dónde:** apartado «Logros» en Resumen, con las desbloqueadas en dorado y las bloqueadas en gris, cada una con su progreso (por ejemplo «Veterano: 37/50 partidas»).
- **Aviso:** al guardar una partida, «🏅 ¡Logro desbloqueado!», con la opción de compartirlo como tarjeta.
- **Retroactivos:** al estrenarlo se desbloquean los ya conseguidos con las partidas anteriores.
- **Ejemplos (unos 25):**
  - Constancia: primera partida; 10, 50 y 100 partidas; 4 semanas seguidas jugando.
  - Victorias: primera victoria; 25 victorias; ganar en Pesadilla; ganar sin que muera ningún héroe.
  - Campañas: terminar una; terminarla sin caídos; terminar 3.
  - Exploración: escenarios de 3 ciclos distintos; un ciclo completo ganado.
  - Desafíos: ganar en solitario; ganar a cuatro jugadores; ganar con 45 o más de amenaza; vencer un escenario tras perderlo 3 veces.
  - Ocultos: unos pocos que no se revelan hasta conseguirlos.
- **Pega:** algunos dependen de registrar bien los héroes muertos y la amenaza final.

### «¿Qué jugamos hoy?»
Un botón que propone un escenario al azar entre tus favoritos, los que no has ganado o los que no has jugado, con su dificultad. Encajaría en Resumen → Escenarios.

### Recursos y daño de cada héroe en Jugar
Contadores de recursos por héroe (+1 automático en la fase de Recursos, como ya hace la amenaza en Recuperación) y de daño, con aviso al llegar a sus puntos de vida. Es útil, pero mucha gente usa fichas físicas.

### Compartir una campaña con el grupo
Exportar una sola campaña a un archivo para que los demás jugadores la carguen y toda la mesa tenga el mismo registro.

### Versión en inglés
Llevaría la app a la comunidad internacional (BoardGameGeek, Discord, Reddit). Es el trabajo más grande y el que más mantenimiento pide: textos de la app, guía, consejos, glosario y fichas.

---

## Ajustes pequeños

- **Aviso de copia de seguridad menos insistente:** que salga a partir de 10 cambios en vez de 3, o que el umbral se pueda elegir.
- **Campañas sin empezar al final** al ordenar por «Última partida jugada» (ahora cuentan su fecha de creación y salen arriba).
- **Nota de cortesía** a *El libro rojo de Bolsón Cerrado*, por la coincidencia de nombre.

---

## Aparcadas o descartadas

- **Galería pública** de partidas o tarjetas compartidas entre usuarios: aparcada. Necesitaría servidor, cuentas y moderación.
- **Registro de la colección de cartas:** descartado. No hace falta para jugar (se juega en casa de amigos o en DragnCards) y RingsDB y Ringsguide ya lo hacen.
- **Escenarios «Pendientes»:** descartado en favor de los favoritos. La app no sabe qué cajas tiene cada jugador.
- **Interruptor «Solo favoritos» al elegir escenario:** descartado. Los favoritos van en su propio grupo arriba, sin ocultar el resto.
- **Copiar en la app documentos de terceros sin permiso** (FAQ de FFG, recopilaciones de BGG): solo con permiso del autor, como la Guía de referencia de José Manuel Sanz o los consejos de Vision of the Palantír.

---

## Ya hechas (de esta lista de ideas)

- Notas durante la partida y por escenario, duración y rondas por escenario, ayudas de reglas en Jugar, símbolos de producto en la colección (2.18–2.25).
- Cartas de campaña en español, resolución con ayudas y cargas sugeridas, carta durante la partida (2.14–2.16).
- Jugadores eliminados, límite Dire, muerte de héroes en Jugar, estadísticas de héroes caídos (2.12–2.13).
- Colección de productos, enviar comentario, página en itch.io (2.11).
- Mapa de la Tierra Media (2.10).
- Resumen → Escenarios: catálogo con buscador, filtros, fichas y favoritos (1.99).
- Escenarios favoritos y dificultad personal (1.98).
- Mazos favoritos y orden (1.97).
- Galería de cartas del mazo (1.95–1.96).
- Botón FAQ y erratas (1.93).
- Salto rápido ±3 en la amenaza y en el recuento de la misión (1.87–1.92).
- Recuento de la misión, idea de Jesús Mora (1.83).
- Orden de campañas y filtros de partidas (1.81–1.82).
- Recursos de la comunidad (1.78–1.94).

---

## Repaso del 23/12/2026

### Pendientes rápidos
- Hechos en 2.17: ciclo en «Progreso por ciclo» abre sus escenarios; campañas sin empezar al final; aviso de copia a los 10 cambios.

### Pendientes externos
- Revisión de la traducción del FAQ por ALeP (Dieter).
- Aviso de cortesía a DragnCards por usar sus imágenes.
- Prueba en un Android real.
- Nombres en español de las ayudas y cargas de la saga: hecho en 2.19. «Desolación de Arnor» también. Cartas de campaña de El Bosque Viejo y Niebla en las Quebradas: hechas.

### Ideas valoradas y aparcadas (23/12/2026)
- «¿Qué jugamos hoy?»: descartada. Quien abre la app ya sabe qué va a jugar.
- Compartir una campaña: esperar a que la app tenga más usuarios.
- Recursos y daño por héroe en Jugar: descartada. Duplica los tokens físicos.
- Logros: descartada. No aporta al registro ni a la partida.
- Versión en inglés: más adelante.

- **Importar varios mazos a la vez (fellowships de RingsDB)** — aparcada (27/12/2026). RingsDB no expone las fellowships en su API (sin CORS), así que solo se podría pegar a la vez los 2–4 enlaces de sus mazos y asignarlos a los jugadores en Jugar. Poco valor frente a importarlos uno a uno; retomar si se pide.
