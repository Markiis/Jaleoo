# Auditoría de Jaleoo · 22 de diciembre de 2026

Revisión de la lógica compartida, la interfaz y el servidor local.

## Cambios y comprobaciones

- La final podía guardar una selección incompleta de jugadores. Ahora el motor valida la selección antes de guardarla.
- El motor valida las pruebas elegidas y ajusta el máximo de puntos. test-program.js recorre las 127 combinaciones posibles y contrasta el desglose con el total.
- Se consolidaron estilos duplicados y se excluyeron los datos de las salas y el historial del control de versiones.
- El modo sin conexión conserva la copia local y los iconos. test-pwa.js comprueba que las consultas de sala no se almacenan en esa caché. Se comprobó el arranque en Edge con el servidor apagado tras una primera visita con conexión.
- Se revisaron el selector, la práctica, los ajustes y los resultados en una vista estrecha de navegador.

## Repetir las pruebas

Desde la carpeta del proyecto en PowerShell, ejecuta primero node build.js y después el siguiente comando.

    Get-ChildItem test*.js | ForEach-Object { node $_.Name; if ($LASTEXITCODE) { throw $_.Name } }

## Límites y prueba familiar

Los clientes simulados no reproducen la suspensión del navegador en un móvil real. Prueba a bloquear un teléfono durante un turno, reconectarlo y reiniciar el servidor durante otra ronda. Comprueba que se recuperan los equipos y el marcador sin duplicar la última respuesta. Revisa también la instalación manual y la pantalla completa en los dispositivos que vayas a utilizar.

La revisión no certifica el contenido de cada pregunta. El catálogo es finito. Si se borra el historial se pueden repetir preguntas.

## Segunda revisión de resultados, turnos y reconexión

- Se reinicia el desglose al repetir una partida libre. Antes podían aparecer filas antiguas y compensaciones negativas.
- Las consultas del plató también procesan los vencimientos. No avanzan una partida en pausa. Las pujas nuevas descartan el ganador de la anterior.
- El reloj expresa los 90 segundos como 1:30. Los tiempos medios de la final se muestran con milésimas. El plató indica el motivo de desempate y el resultado de El infiltrado.
- test-audit.js contrasta manualmente las reglas con el motor mediante 42 partidas con equipos de distintos tamaños. Comprueba los turnos, los puntos antes y después del redondeo, las repeticiones, las respuestas duplicadas, tres criterios de desempate y las votaciones.
- test-program.js prueba las 127 selecciones posibles del concurso. test.js contrasta servidor y plató usando jugadores simulados. test-restart.js reinicia el servidor con partidas activas en los nueve juegos y en Gran Jaleoo.
- Alcance pendiente. Probar teléfonos físicos y revisar editorialmente las preguntas. Las pruebas automáticas verifican la lógica de corrección y no garantizan la exactitud de cada dato del catálogo.

## Comprobaciones previas a publicación

- Entorno de pruebas Windows y Node.js 26.15.0. El paquete contiene 22 programas de prueba. Los procesos de ensayo no deben usar el historial del anfitrión. La prueba de recuperación escribe en una carpeta temporal.
- test-parallel.js coordina tres salas simultáneas de Mímica con seis jugadores simulados y un plató por sala. Comprueba los turnos, el marcador y que las tarjetas no lleguen a los demás jugadores. No mide la capacidad máxima del servidor.
- test-web.js verifica la demo de web/index.html en una ruta anidada, sus recursos incluidos y el acceso a todos los modos locales. test-local.js recorre los juegos usando el mismo código que la demo.
- La demo estática solo necesita web/index.html. El servidor de salas se reserva para redes privadas de confianza. No se ha publicado el proyecto.
- Pendiente antes de anunciar compatibilidad general. Probar desde el alojamiento real el diseño en móvil, el sonido tras la primera pulsación, la vuelta al menú y una partida completa. Verificar Chrome, Safari, instalación PWA y reconexión con dispositivos físicos. El catálogo no ha pasado una revisión editorial completa.

## Compatibilidad de navegadores

Se comprobaron en Windows el acceso a una sala de ensayo y 100 puntos en Mímica en Edge. En Brave se comprobó la demo local, el inicio de Gran Jaleoo y un acierto de 10 puntos. La conexión de Brave al servidor de ensayo no quedó validada. Chrome no completó el inicio automatizado. Safari y Firefox no estaban disponibles. Los ensayos simulados de temporización y almacenamiento no sustituyen pruebas en esos navegadores o en teléfonos reales.

## Dale al Play

test-music.js recorre salas con cinco clientes simulados y comprueba la privacidad, la doble validación, pulsaciones simultáneas, tiempos, cambio de DJ y rebote. test-player.js simula el reproductor y sus avisos. test-program.js recorre las 255 selecciones. La reproducción real del catálogo en YouTube y la latencia de pulsación entre móviles quedan pendientes de prueba física. Esta integración no acredita autorizaciones sobre el contenido.
