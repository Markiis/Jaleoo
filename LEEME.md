# Jaleoo · Guía rápida

## Empezar en Windows

Extrae el ZIP completo. Con Node.js 24 o posterior instalado, haz doble clic en «Iniciar Jaleoo.bat». También puedes ejecutar node server.js y abrir en el portátil la dirección indicada en la consola. No hay que instalar paquetes ni contratar alojamiento. Si el puerto 3210 está ocupado, el servidor utiliza otro libre.

## Jugar con el portátil y dos móviles

1. Conecta todos los dispositivos a la misma wifi o zona de acceso móvil. Mantén el portátil encendido y la consola abierta.
2. En la pantalla inicial del portátil elige Gran Jaleoo o Juego libre. En Juego libre selecciona un minijuego.
3. Pulsa Crear sala. El dispositivo que crea la sala dirige la partida y puede jugar con «Participar también».
4. Escanea el QR con cada móvil. También puedes abrir en cada uno la dirección de la red local que aparece en Conexión manual, sin la parte ?sala=..., pulsar Unirme a una sala e introducir los seis dígitos. El código solo funciona dentro del mismo servidor.
5. Introduce dos nombres distintos. Coloca uno en cada equipo y pulsa Ensayar con 2 móviles. Para competir normalmente se necesitan dos personas por equipo. El infiltrado se juega con tres o más participantes, sin equipos.
6. Los jugadores utilizan sus pantallas; en Android el móvil vibra cuando llega tu turno. Cualquiera que juegue puede empezar la partida, pasar de turno, confirmar los finalistas y saltar el turno de quien falte antes de que empiece. No hace falta que nadie dirija. Puedes simular aciertos en Mímica y La Puja cuando no tengas compañeros. No enseñes las respuestas a quien debe adivinar.
7. Si la página se desconecta, vuelve a la misma pestaña. El reloj sigue en marcha. Volver a la sala reinicia la partida. Ctrl+C detiene el servidor. Al reiniciarlo en la misma carpeta, cualquier jugador puede reanudar las partidas guardadas.

### Dirección jaleoo.local

Con el servidor encendido, el QR lleva a `http://jaleoo.local` en lugar de a una dirección con números. Si un móvil no la abre (por ejemplo, Android anterior a la versión 12), elige la dirección con números en «Dirección del QR», en la sala de espera del portátil. Al arrancar con «Iniciar Jaleoo.bat», el portátil también abre `http://jaleoo.local`. Para instalar Jaleoo o jugar en el portátil con el servidor apagado, abre en su lugar `http://127.0.0.1:3210`: el navegador solo lo permite ahí. Las estadísticas y ajustes guardados en una dirección no aparecen en la otra. Hace falta que el puerto 80 esté libre y que Windows deje a Node.js usar la red privada; si no, todo funciona como antes, con la dirección numérica.

## Jugar con datos móviles

Por defecto solo entran móviles de la misma wifi. Para quien use datos o esté en otra casa:

1. Crea la sala en el portátil y pulsa «Permitir datos móviles», debajo del QR.
2. La primera vez, pulsa «Descargar y permitir». Jaleoo baja cloudflared, el programa gratuito de Cloudflare (56 MB, sin cuenta), comprueba que sea el original y lo guarda en la carpeta .jaleoo-tunel. La descarga automática es para Windows de 64 bits. En otros sistemas, instala cloudflared y vuelve a intentarlo.
3. En unos diez o veinte segundos el QR cambia. El nuevo sirve con wifi y con datos. Actívalo antes de que entren los jugadores: quien ya estaba dentro puede seguir con la dirección de la wifi.

- Mientras está encendido, cualquiera con el enlace puede llegar a esa sala desde Internet. Desde fuera solo se entra y se juega: no se pueden crear salas, quitar jugadores ni ver otras salas.
- Se apaga con «Cerrar entrada desde Internet», al borrar la sala, tras media hora sin actividad o al cerrar Jaleoo. Cloudflare limita las aperturas seguidas y puede bloquear más de media hora, así que es mejor encenderlo una vez por noche. Cada vez la dirección es distinta: si se cierra a mitad, los de fuera tienen que volver a entrar con un código de «Recuperar jugador».
- La conexión va cifrada y pasa por Cloudflare. Es un servicio gratuito pensado para pruebas, sin garantía de disponibilidad.
- Cada móvil gasta unos 15 MB por hora. El vídeo de Dale al Play se suma a eso, solo en el móvil que pincha.

## Imprevistos a mitad de partida

- **Pausa:** el anfitrión pulsa «Pausar partida» y el reloj se detiene en todas las pantallas. «Reanudar partida» sigue donde estaba.
- **Deshacer:** en Mímica y La Puja, «Deshacer» anula la última pulsación, también si cerró el turno. No sirve si el turno acabó por tiempo.
- **Entrar tarde:** quien llegue escanea el mismo QR y juega desde el turno siguiente. Si su equipo pasa a ser el mayor, las rondas aumentan desde la prueba siguiente.
- **Quitar jugador:** si alguien se va, el anfitrión lo quita al momento (antes de empezar su turno) o al terminar el turno en curso. Cada equipo conserva al menos una persona, dos si se juega a Dale al Play.
- En El infiltrado no se puede entrar ni quitar a nadie a mitad: vuelve a la sala y empieza otra ronda.
- Mientras esperas, el móvil indica cuándo te toca y cómo va tu equipo.

## En un único dispositivo

Elige Jugar en un dispositivo o abre local.html directamente. Introduce nombres separados por comas. Pasa el dispositivo en cada turno. En La Puja miran los portavoces juntos. En El infiltrado cada persona ve su papel y vota en privado. La aplicación local no necesita servidor y no muestra opciones de red.

## Reglas y puntos

En el concurso, salvo la final, el tamaño del equipo más numeroso determina las rondas. Si el equipo es menor, sus jugadores rotan de nuevo. Solo se permite ayuda en Mímica y La Puja. Las infracciones verbales requieren arbitraje humano. Quien creó la sala puede anular un turno en marcha.

- Mímica. Diez tarjetas en 90 segundos por turno. Todos pasan por el papel de mimo. Se promedian los puntos de los turnos, con 10 por acierto.
- Giro clave. Dos rivales comparten un panel. El equipo que empieza alterna entre rondas. Cada turno dura 30 segundos. Puedes resolver en cualquier momento, aunque no se haya descubierto ninguna letra. Al pulsar Resolver tienes 40 segundos propios y ya no se vuelve a las letras. No importan tildes, mayúsculas ni signos, y se perdona una errata a partir de diez letras y dos a partir de veinte, salvo que lo escrito se parezca igual o más a otro panel (gato no vale por pato). Tras elegir una letra, decides si resolver o pasar el turno. Las letras suman hasta 70 puntos por jugador. Resolver o completar el panel da 100 en total. Fallar o agotar el tiempo pasa el turno. Dos turnos seguidos sin letra ni acierto cierran el panel. Ambos conservan sus puntos. El marcador suma la parte proporcional de cada ronda.
- La Puja. Dos portavoces ven 12 palabras y pujan. Dos palabras de pista por respuesta. El ganador dispone de 90 segundos si la apuesta es de 1 a 6 palabras y de 120 si es de 7 a 12. Pasar guarda la palabra para después sin contar un fallo. Al acabar la primera vuelta, se repasan las pendientes en orden y se pueden volver a pasar mientras haya más de una. Fallo descarta definitivamente la palabra. El reloj sigue corriendo. Si falla gana el rival. Puntuación proporcional a las rondas ganadas.
- A ojo. 45 segundos para estimar en gramos el peso orientativo de un objeto. Los 1.600 modelos son estimaciones, no mediciones reales. Exacto 100, más cerca 70, empate 50, sin respuesta 0.
- Desbloquea. Una respuesta en 60 segundos. Las pistas reducen el premio de 100 a 60 y después a 30.
- Testigo. Hay 36 modalidades con variantes de contenido, ubicación, vecinos, simetría y cálculo. Memoriza el tablero de doce objetos durante 20 segundos. Después responde cinco preguntas en 90 segundos. Cada acierto vale 20. En sala, el tablero sale solo en el plató y el turno no empieza si no hay ninguno abierto. Así nadie puede capturarlo desde el móvil de juego: una web no puede impedir las capturas de pantalla.
- Jeroglíficos. Cinco pistas de emojis de cinco temas diferentes por turno, 75 segundos, 20 por acierto.
- La Escalera. Un finalista por equipo, 120 segundos, diez niveles, seguros en 3 y 6. Fallar resta ocho segundos y pasar, cinco. No tiene las preguntas más fáciles ni de cálculo, y la dificultad sube con el nivel. Si algún día se agotan, vuelven a salir antes que cortar la final. Se suma el valor del escalón final, hasta 300. Si el total empata, se compara, por orden, el mayor nivel final, el menor número de fallos, el menor número de pases y el menor tiempo medio por acierto. Si persiste el empate hay preguntas de muerte súbita.
- El infiltrado. Solo Juego libre. Cada persona da una pista. El infiltrado gana si nadie lo identifica por mayoría relativa única, incluido el empate en la votación.

Las pruebas individuales se promedian al final de cada bloque. Gran Jaleoo suma hasta 1.000 puntos. En Juego libre puedes repetir la prueba con los mismos participantes o volver al menú.

## Red y almacenamiento

Solo para una red de confianza. El servidor rechaza equipos de fuera de tu red y direcciones que no sean las suyas (la única excepción es «Permitir datos móviles», apagada por defecto), bloquea durante un minuto a quien pruebe 20 códigos equivocados distintos y admite 60 jugadores por sala y 30 salas nuevas cada diez minutos. El servidor escucha por HTTP sin cifrado en las interfaces del portátil. No abras puertos al exterior. Si Windows pide permiso, utiliza una red privada de confianza. Si la zona wifi aísla los móviles, prueba la wifi doméstica. Si hay varias direcciones, selecciona la que corresponda a la wifi en el desplegable del portátil. Los archivos de .jaleoo-rooms contienen los nombres, datos de acceso y el estado de las partidas. Las salas caducan tras seis horas de inactividad y se eliminan al arrancar o durante la limpieza periódica. Los resultados no se sincronizan en la nube.

## Desarrollo

El motor compartido está en engine.js y la interfaz en app.js. Tras modificarlos, ejecuta node build.js para regenerar local.html, single.js, la carpeta web y la revisión de la caché. Pruebas desde esta carpeta con node test.js, node test-local.js, node test-lobby.js, node test-timing.js y node test-ports.js. Las pruebas usan clientes simulados y un reloj controlado. La prueba de puertos inicia y cierra dos servidores temporales.
Los archivos de QRCode de Kazuhiko Arase se distribuyen con sus avisos en qr.

## Sonido y movimiento

El botón de altavoz de la cabecera silencia o reactiva los efectos. La preferencia se guarda por navegador cuando el almacenamiento está disponible. Los sonidos se sintetizan sin conexión y pueden requerir una primera pulsación. El aviso de cuenta atrás se reproduce en el dispositivo del jugador activo. Si tienes activada la reducción de movimiento en el sistema, se omiten las transiciones. Puedes comprobar los accesos y la lógica de los efectos con node test-interface.js.

## Variedad y memoria de las pruebas

Las salas de un mismo servidor comparten el historial. Antes de actualizar, cierra el servidor y conserva .jaleoo-history.json en la carpeta de server.js. Ejecuta una sola instancia por carpeta. La versión anterior conservaba índices parciales. Se importan los que se pueden identificar, pero algunos retos anteriores podrían reaparecer.

El modo local tiene un historial independiente por navegador y origen. Usa una sola pestaña y la misma dirección, puerto o ruta del archivo local.html. Al cambiar de dispositivo, borrar datos o cerrar una sesión privada puedes perderlo. Si el almacenamiento falla o cambia en otra pestaña, comprueba los permisos, cierra otras pestañas y vuelve a abrir el juego.

Cada reto queda reservado al repartirlo, incluso si abandonas o termina el tiempo. Cuando no quedan retos suficientes para continuar, la partida se detiene sin declarar un ganador. El historial se conserva para futuras ampliaciones. Los nombres de los jugadores no se guardan en él.

Se controla el enunciado, la palabra, el panel, la secuencia de emojis o el tablero completo según la prueba. Se pueden repetir conceptos, temas, respuestas, instrucciones, plantillas y elementos de memoria. Desbloquea y El Infiltrado comparten 1.646 palabras. En A ojo ambos rivales comparan el mismo reto. La Puja permite volver a las palabras pendientes de la ronda.

Mímica incluye 1.120 retos y Giro clave, 1.247 paneles. Mímica utiliza una lista fija de gestos, acciones y conceptos. Cada equipo recibe una tarjeta de cada uno de los diez temas mientras haya existencias. Valen sinónimos y equivalencias que el grupo acepte. Giro clave combina refranes, frases hechas, títulos, lugares y personajes con variaciones de situaciones. La Puja dispone de 1.868 palabras. Desbloquea combina acertijos con pistas de categoría, longitud y letras. Jeroglíficos incluye 1.140 retos en 35 categorías, con 674 códigos visuales y juegos de letras. La Escalera combina 1.240 enunciados de cultura general, adivinanzas y lógica y 2.000 cálculos. Cada tramo puede agotar sus preguntas antes que los demás. Cuando se acaban las de cultura general de ese tramo y el fondo compartido quedan operaciones.

Ejecuta node test-unique.js para comprobar el agotamiento de las barajas y la recuperación del historial.

## Comprobación de respuestas

Testigo y Jeroglíficos suman 20 puntos por acierto. Los fallos y los pases no restan. El resumen muestra la respuesta elegida, la solución y los puntos de cada pregunta. Anular el turno invalida su puntuación. En La Escalera se conserva la regla de retroceso con escalones seguros. Ejecuta node test-scoring.js para comprobar las combinaciones de respuestas y el marcador.

## Conexión y partida local

El menú consulta al servidor cada 3,5 segundos mientras está visible. El aviso se oculta al recuperar la conexión. La partida en un dispositivo carga single.js al elegirla y puede continuar sin red. Para abrir el juego sin servidor desde el principio usa local.html. Al editar el motor ejecuta node build.js para regenerar ambos archivos. Ejecuta node test-connection.js para comprobar la navegación y la reconexión.

## Recuperar una sala tras reiniciar el servidor

El servidor guarda las salas en .jaleoo-rooms dentro de la carpeta de Jaleoo. Guarda cada cambio confirmado y toma una referencia del reloj aproximadamente cada segundo mientras recibe consultas durante un turno. El reloj puede variar alrededor de un segundo. Se descartan las salas tras seis horas de inactividad. Para no esperar, el anfitrión puede pulsar «Borrar sala y fotos» en la sala de espera o en los resultados finales: se eliminan en el momento la partida, las fotos y su archivo, y los móviles salen de la sala.

1. Deja abiertas las pestañas de los jugadores y reinicia el servidor en el mismo portátil, desde la misma carpeta y con la misma dirección y puerto.
2. Si se abre otra pestaña, pulsa «Volver a la sala» en el mismo navegador y perfil. También puedes volver a entrar con el código desde ese navegador. No borres sus datos.
3. El anfitrión o cualquier jugador debe pulsar «Reanudar partida» cuando los participantes estén conectados. Si solo se corta el wifi de un participante y el servidor sigue en marcha, la partida continúa.

Al actualizar guarda tanto .jaleoo-history.json como .jaleoo-rooms. La carpeta de salas incluye nombres, respuestas y credenciales de las sesiones. No la publiques ni la compartas. El acceso desde otro navegador no recupera la identidad del jugador. La partida de un dispositivo funciona de forma independiente y no se recupera al cerrar su pestaña.
## Opciones de partida e instalación

En Gran Jaleoo puedes elegir entre una y siete pruebas antes de La Escalera. La final siempre se juega. Los 1.000 puntos corresponden al recorrido completo. El Infiltrado solo está en Juego libre. Al terminar puedes comparar los puntos por prueba.

En Cómo jugar puedes practicar sin gastar preguntas. En Ajustes puedes activar la pantalla completa e instalar Jaleoo si el navegador lo permite. En el portátil abre la dirección local con localhost o 127.0.0.1. Tras la primera carga completa puedes volver a abrir la misma dirección sin servidor para jugar en un dispositivo. Las salas necesitan el servidor encendido. Los móviles que entran por una IP de red con HTTP pueden jugar desde el navegador. Para instalar la aplicación web en esos móviles hace falta HTTPS.

Al actualizar conserva .jaleoo-rooms y .jaleoo-history.json de tu instalación anterior con el servidor apagado.

## Premios y avisos de error

Al terminar, cada prueba tiene un premio para quien más puntos ha sumado en ella y hay una estrella de la noche. En La Puja, los 100 puntos cuentan para el portavoz que cumple su apuesta. Compartir resultado crea una imagen en el propio dispositivo. Lleva los nombres de quienes jugaron: solo sale de ahí si la compartes. En una sala el navegador no permite compartir directamente y la imagen se descarga.

Si una pregunta tiene un fallo, abre Soluciones de la ronda y pulsa ¿Un error?. Los avisos se guardan en ese navegador y se copian desde Estadísticas.

## Pantalla de plató

Inicia el servidor en el portátil. Desde el móvil, abre la dirección de red del portátil y crea una sala. Pulsa «Participar también» para dirigir y jugar desde ese móvil. En el portátil elige «Unirme a una sala», escribe el código y pulsa «Ver en pantalla de plató». También hay un enlace desde la sala de espera. Proyecta únicamente la pestaña del plató y activa «Pantalla completa».

El plató no ocupa plaza ni dirige la partida. En la sala muestra un QR de la primera interfaz de red disponible. Si no corresponde a la red del grupo, usa la dirección correcta y el código. Durante la partida muestra solo datos públicos. Testigo oculta el tablero y Giro clave indica cuántas letras se han descubierto. El infiltrado nunca revela identidades ni palabras en esta vista. Si se corta la conexión, el plató reintenta automáticamente. Si cambia el puerto, vuelve a abrirlo en la nueva dirección.

### Emisión y soluciones

Durante el juego se ven las pistas, preguntas y el panel parcial. En Testigo el tablero desaparece al acabar la memorización. La persona que responde dispone de las opciones en su móvil. El mimo, los portavoces y los jugadores del Infiltrado conservan la información privada que necesitan para jugar.

El resumen de soluciones espera al cierre de la ronda completa. En La Puja se muestra al resolverse la apuesta y en El infiltrado al cerrar la votación. Deja el resumen abierto antes de pulsar Continuar. Cada página permanece seis segundos y las flechas permiten pasar a revisión manual. En el móvil abre Soluciones de la ronda.

## Demo para el portfolio

Publica todo el contenido de la carpeta web (páginas, estilos, código, letra, imagen, tres músicas y el vídeo guía) en una carpeta propia, por ejemplo /jaleoo/. La primera visita descarga unos 260 KB. La música y el vídeo solo se descargan al usarlos. node build.js borra y vuelve a crear la carpeta web, así que no guardes nada tuyo dentro. Para jugar sin servidor con doble clic usa local.html, que lo lleva todo dentro. Enlaza esa carpeta desde tu portfolio. En la portada, Ver una partida abre demo.html: una partida de un minuto con cuatro jugadores simulados, la tele y un móvil a la vez. Usa el motor y las pantallas de verdad, va en silencio, se puede pausar y no gasta preguntas. Necesita estar publicada: con doble clic el navegador no deja que las pantallas se comuniquen. La dirección de la vista previa de WhatsApp y LinkedIn está en la línea const site de build.js. Si publicas en otro sitio, cámbiala y ejecuta node build.js. La demo incluye los nueve juegos y Gran Jaleoo en un dispositivo. No necesita Node ni conexión a un servidor de salas. Evita pegar el código en el editor de WordPress. El alojamiento debe permitir ejecutar JavaScript y usar almacenamiento local.

El ZIP completo es para ejecutar en el portátil. No subas el directorio de trabajo ni las partidas guardadas al servidor público. La instalación PWA y las salas se conservan en la versión con servidor.

## Jugar desde navegadores diferentes

En una sala cada persona abre la misma dirección de red del portátil desde su navegador actualizado. Escanea el QR o escribe la URL completa, incluido http y el puerto. Para unir un móvil usa la dirección de la wifi del ordenador. La dirección 127.0.0.1 solo sirve en el portátil. La demo pública web/index.html es independiente de las salas.

No hace falta instalar la aplicación ni activar pantalla completa. Con almacenamiento bloqueado conserva abierta la pestaña. Al cerrarla podrías perder el acceso a la sesión o el historial local. Si el móvil suspende la pestaña, al volver se consulta el estado de la sala. El tiempo de juego continúa mientras el servidor siga activo.

Comprobación de aceptación por dispositivo. Abrir la sala, unirse con un nombre, comprobar el equipo en el plató, empezar turno, registrar un acierto, cambiar de pestaña y regresar. Verificar que se conserva el nombre y que el marcador coincide con el del portátil.

## Dale al Play · prueba musical opcional en sala

En Juego libre elige Dale al Play y crea la sala. Para incluirlo en Gran Jaleoo abre Elegir pruebas y activa Dale al Play. Se juega antes de La Escalera y añade hasta 100 puntos. Sin música se conserva el recorrido habitual. La demo para la web y el modo en un solo dispositivo mantienen nueve juegos.

1. Reúne al menos dos personas por equipo con sus propios dispositivos. Se sortean los turnos para que todos pasen por DJ y representante. Hay dos rondas por cada persona del equipo más numeroso, así que todos representan a su equipo al menos dos veces. En la segunda vuelta cambian los rivales cuando los equipos lo permiten.
2. Durante cinco segundos los DJ ven la ruleta. Solo ellos reciben el título y el artista. El vídeo se carga solo en la pantalla del DJ que reproduce, que pulsa ▶. Mantén el vídeo visible y orientado hacia ti. Requiere internet. Si no funciona, pasa el reproductor al otro DJ o cambia la canción. Se pueden mostrar anuncios.
3. El primer pulsador reserva el turno. La música sigue hasta completar 10 segundos. Si nadie pulsa, se anuncia la siguiente pista. Si se oye una escena sin música, el DJ puede pulsar Adelantar 15 s antes de que alguien pulse. No gasta el turno. Se puede usar dos veces en la estrofa y una en el estribillo.
4. El representante canta durante un máximo de 40 segundos. El DJ que reproduce marca acierto o fallo. Un fallo o el fin del tiempo da al rival 40 segundos de rebote. Se ganan 100 puntos o 50 al rebote. Al acertar, el vídeo continúa hasta 30 segundos. El DJ o el anfitrión pueden pulsar Pasar canción.
5. El plató revela la solución al terminar la ronda. Los puntos se promedian entre las rondas. Si el servidor se reinicia durante la escucha, se vuelve a preparar el mismo vídeo.

El archivo canciones.json contiene referencias de vídeo, títulos y artistas. No incluye grabaciones. Para ampliar el catálogo añade registros con el mismo formato (vídeo, título, artistas, segundo en que empieza la estrofa y segundo en que empieza el estribillo), incluye sus descripciones en pistas-musica.json y actualiza el total de test-hints.js y reinicia el servidor. Usa vídeos aptos para el grupo y cuyo uso esté permitido. Los vídeos descartados también se consumen. Cuando se agota el catálogo se detiene la partida como en las demás pruebas. La disponibilidad de cada vídeo depende de YouTube y del dispositivo.

## Sintonía y reloj

Pulsa Ajustes para regular la música y activar o desactivar el tictac. En el plató pulsa Sonido o Pantalla completa para iniciar el audio. El navegador necesita una interacción. Se recuerdan los ajustes del dispositivo, con un perfil independiente para el plató. El botón de altavoz controla los efectos.

Las tres músicas (Trivia Groove, Countdown Thrill y High Stakes) son propias, creadas con IA en Google Flow Music. Trivia Groove suena en el menú y baja durante los turnos. Countdown Thrill entra en los últimos 15 segundos de respuesta en los demás minijuegos. High Stakes suena en bucle durante los turnos y desempates de La Escalera. Los tres MP3 están incluidos en la versión local. En sala se desactiva por defecto en los móviles para evitar ecos. Puedes activarla en Ajustes. La pestaña oculta y Dale al Play silencian la música. El reloj marca los últimos cinco segundos en el plató y para quien tiene el turno, incluidos la memorización y el rebote. Durante la escucha de canciones no hay tictac.

## Sala de espera

Al abrir la sala, el anfitrión y el plató disponen de una segunda sintonía. Los demás móviles permanecen en silencio salvo que activen su música. Si se oyen ambas pantallas, silencia la música en una de ellas. Al empezar se recupera la música habitual según los ajustes del dispositivo. Solo se ofrece volver a partidas que ya hayan empezado, incluidas las pausadas. Los preparativos en la sala de espera no generan este acceso.

## Ensayo de Dale al Play

En una sala con Dale al Play, pulsa «Probar sonido y pulsador». Cada dispositivo ensaya por separado. El vídeo de ejemplo es de una discográfica, así que si suena, sonarán las canciones de la partida. Requiere Internet y solo se carga si lo pides. El pulsador mide el tiempo de ida y vuelta al servidor local sin registrar respuestas ni puntos. El ensayo termina al volver a la sala o al empezar la partida.

## Pistas de Dale al Play
Si fallan ambos turnos o nadie pulsa, se abre otra carrera con los mismos representantes. Antes de cada pista hay cinco segundos de aviso en todas las pantallas. La primera pista es el estribillo. Después aparecen una descripción del título y las iniciales de los artistas. También se canta con pistas. Las pistas de texto permiten 30 segundos para pulsar. Cada pista vale 40, 25 o 15 puntos respectivamente, con 30, 20 o 10 al rebote. Tras agotar las tres, la ronda termina sin puntos.

### Catálogo de Dale al Play

1.022 canciones. Selección basada en las listas de visualizaciones y fichas de artistas de Kworb (https://kworb.net/youtube/stats.html) y en los vídeos de YouTube enlazados por su identificador. Algunas versiones son en directo y algunas letras contienen lenguaje explícito. La disponibilidad depende del vídeo, del país y de los permisos de reproducción. Si falla el vídeo, usa Cambiar canción.

Los segundos de inicio saltan las escenas sin música de los videoclips. Se calcularon con los tiempos de letras de LRCLIB (https://lrclib.net) y con los segmentos de SponsorBlock (https://sponsor.ajay.app), cuya licencia CC BY-NC-SA 4.0 no permite el uso comercial. El catálogo guarda solo los segundos, nunca las letras.

### Foto de jugador
Al unirte a la sala o pulsar Participar también, puedes elegir una foto. Jaleoo usa un recorte cuadrado central de 128 × 128 y envía solo los píxeles de la miniatura al servidor. Puedes cambiarla o quitarla antes de entrar. La miniatura se guarda en la partida recuperable y es visible para quienes accedan a la sala o al plató, hasta que la sala caduque o el anfitrión la borre. Utiliza una red de confianza y comparte el código únicamente con tu grupo.

### Qué ve el público
El plató consulta la sala aproximadamente cada 450 ms. Muestra la última acción registrada, nunca borradores. En Jeroglíficos y Escalera puede mostrar la opción elegida en la pregunta anterior, sin calificarla, si no coincide con la nueva pregunta ni con sus opciones. En Testigo solo se indica el avance y el tablero desaparece al terminar la memorización. Las estimaciones de peso y los textos libres se reservan para el cierre de la ronda. En las pruebas de voz se muestran las acciones registradas, sin transcribir el audio. Las pistas oficiales de cada prueba siguen siendo públicas.
En el resumen se pueden recorrer las soluciones con las flechas. Espera a que los espectadores las vean antes de pasar a la siguiente ronda.

### Volver a jugar después de una desconexión
Entra desde el mismo navegador y la misma dirección del servidor. Si ya no conservas tu sesión, pide al anfitrión que pulse Recuperar jugador y elija tu nombre. Entra en la sala y escribe el código privado de ocho caracteres. Caduca en cinco minutos y sustituye el acceso anterior. No lo compartas con el grupo. El reloj sigue contando mientras la pantalla está apagada.

### Reproducción en Dale al Play
YouTube bloquea la música de las discográficas (error 150) en páginas abiertas con una dirección numérica, como 192.168.1.33. Por eso el reproductor, y solo él, se carga con un nombre equivalente, por ejemplo 192-168-1-33.sslip.io, que apunta al mismo portátil. sslip.io es un servicio público de nombres. Recibe la consulta de esa dirección local, nunca los datos de la partida. Algunos routers no permiten estos nombres. En ese caso, a los seis segundos se usa la dirección normal y el ensayo avisa. Solución: que hagan de DJ desde el navegador del propio portátil en localhost, usar Abrir en YouTube con Activar pulsadores o elegir un archivo de audio.
El reproductor se carga dentro de la pantalla del DJ asignado. Los representantes verán el pulsador desactivado hasta que empiece el sonido. Si YouTube no funciona, el DJ puede elegir un archivo propio de audio en su dispositivo y pulsar reproducir. El archivo permanece en ese dispositivo. En el segundo fragmento puede ser necesario volver a elegirlo. Si se usa otra fuente externa, pulsa Activar pulsadores y pausa manualmente esa fuente a los diez segundos.

## Guía en vídeo
En Cómo jugar pulsa Ver vídeo. Usa Capítulo para saltar a una prueba y Velocidad para disponer de más tiempo de lectura. La guía lleva música instrumental sin voz. Ajusta el volumen en el reproductor. La música del menú se pausa durante el vídeo. El MP4 está integrado en las versiones sin conexión.

## Aspecto visual
Todo el diseño está en studio.css, compartido por la aplicación y el plató. Cada prueba tiene su decorado en una línea [data-set="…"] con dos colores. Si los cambias, ejecuta node test-visual.js para comprobar que el texto se lee bien y después node build.js. La letra es Archivo (archivo.woff2, licencia en letra/LICENSE) y funciona sin conexión.
El marcador azul y coral de la cabecera señala con una flecha a quién le toca. En La Escalera el rombo coral marca los niveles seguros. En Ajustes, Animaciones vienen activadas; ahí se puede quitar el movimiento o seguir lo que pida el dispositivo.
La guía en vídeo se grabó con el diseño anterior. Las reglas que explica no han cambiado.
