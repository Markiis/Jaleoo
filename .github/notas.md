Jaleoo es un concurso de la tele para jugar en casa. La pantalla grande hace de plató y cada persona juega con su móvil. Sin registro y sin coste.

- Diez pruebas: mímica, paneles de letras, pujas, pesos, acertijos, memoria, jeroglíficos, música, un infiltrado y una final de diez niveles.
- **Gran Jaleoo**, el concurso completo por equipos, con marcador, final y premios para compartir como imagen.
- Salas en la red de casa con código QR, un móvil por persona y una vista de plató para la tele. Con datos móviles, si se permite.
- Modo de un solo dispositivo que funciona sin conexión.

## Cambios en la 1.5.0

- **Datos móviles:** «Permitir datos móviles», debajo del QR, deja entrar a quien no está en la wifi. Apagado por defecto. Usa el túnel gratuito de Cloudflare, sin cuenta; la primera vez descarga su programa (56 MB, solo en Windows de 64 bits; en otros sistemas hay que instalarlo).
- **Partidas sin anfitrión:** cualquier jugador empieza la partida, da paso al siguiente turno, elige finalistas, reanuda y salta el turno de quien falta.
- **Plató:** botones «Continuar» y «Volver a la partida» cuando se abre en el equipo de quien dirige o juega. Antes, en Testigo, había que cerrar esa ventana para seguir.
- Testigo ya no empieza si el plató está tapado por otra pestaña, y abrir el plató varias veces reutiliza la misma.
- En portátiles pequeños el pie del plató queda siempre a la vista.

## Cambios en la 1.4.2

- Las animaciones vienen activadas, aunque el equipo pida reducir el movimiento. En Opciones se pueden apagar.
- Cortinilla al arrancar y telón al entrar en «Unirme a una sala».

## Cambios en la 1.4.1

- Revisadas las preguntas nuevas de La Escalera: retiradas cuatro ambiguas y precisadas dos respuestas.

## Cambios en la 1.4.0

- La Escalera es más difícil: fallar resta ocho segundos y solo son seguros los niveles 3 y 6.
- La final ya no usa las preguntas más fáciles ni las de cálculo, y la dificultad sube con cada peldaño.
- Más de 2.000 preguntas nuevas de cultura general, todas con cuatro respuestas.

## Jugar sin descargar nada

- [Jugar en el navegador](https://markiis.github.io/Jaleoo/), pasando un solo dispositivo
- [Ver una partida en un minuto](https://markiis.github.io/Jaleoo/demo.html)

## Usar la descarga

Descarga el archivo **Jaleoo-v1.5.0.zip** y descomprímelo entero.

- **Con un móvil por persona:** instala [Node.js](https://nodejs.org) 24 o posterior y haz doble clic en `Iniciar Jaleoo.bat`. En Mac o Linux, ejecuta `node server.js` y abre la dirección que aparece. Crea una sala y escanea el código con los móviles, conectados a la misma wifi.
- **Con un solo dispositivo:** abre `local.html`. No necesita Node.js ni conexión.

La guía completa está en `LEEME.md`, dentro del ZIP. El servidor es para una red de confianza: no abras puertos del router. Para jugar desde fuera, usa «Permitir datos móviles».

Los archivos *Source code* incluyen además las pruebas y la documentación del proyecto.
