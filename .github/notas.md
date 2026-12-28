Jaleoo es un concurso de la tele para jugar en casa. La pantalla grande hace de plató y cada persona juega con su móvil. Sin registro y sin coste.

- Diez pruebas: mímica, paneles de letras, pujas, pesos, acertijos, memoria, jeroglíficos, música, un infiltrado y una final de diez niveles.
- **Gran Jaleoo**, el concurso completo por equipos, con marcador, final y premios para compartir como imagen.
- Salas en la red de casa con código QR, un móvil por persona y una vista de plató para la tele.
- Modo de un solo dispositivo que funciona sin conexión.

## Cambios en la 1.3.0

- Mientras esperas, el móvil dice cuándo te toca y cómo va tu equipo.
- Se puede entrar en una partida ya empezada.
- El anfitrión puede quitar a quien se haya ido sin reiniciar la partida.
- Botón de pausa: se detienen los relojes de todas las pantallas.
- Se puede deshacer un «Acierto» o «Pasar» pulsado sin querer en Mímica y La Puja.
- Corregido: «Jugar en un dispositivo» no cargaba al usar el servidor (desde la 1.1.0).

## Jugar sin descargar nada

- [Jugar en el navegador](https://markiis.github.io/Jaleoo/), pasando un solo dispositivo
- [Ver una partida en un minuto](https://markiis.github.io/Jaleoo/demo.html)

## Usar la descarga

Descarga el archivo **Jaleoo-v1.3.0.zip** y descomprímelo entero.

- **Con un móvil por persona:** instala [Node.js](https://nodejs.org) 24 o posterior y haz doble clic en `Iniciar Jaleoo.bat`. En Mac o Linux, ejecuta `node server.js` y abre la dirección que aparece. Crea una sala y escanea el código con los móviles, conectados a la misma wifi.
- **Con un solo dispositivo:** abre `local.html`. No necesita Node.js ni conexión.

La guía completa está en `LEEME.md`, dentro del ZIP. El servidor es para una red de confianza, no para exponerlo a Internet.

Los archivos *Source code* incluyen además las pruebas y la documentación del proyecto.
