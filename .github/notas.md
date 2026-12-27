Jaleoo es un concurso de la tele para jugar en casa. La pantalla grande hace de plató y cada persona juega con su móvil. Sin registro y sin coste.

- Diez pruebas: mímica, paneles de letras, pujas, pesos, acertijos, memoria, jeroglíficos, música, un infiltrado y una final de diez niveles.
- **Gran Jaleoo**, el concurso completo por equipos, con marcador, final y premios para compartir como imagen.
- Salas en la red de casa con código QR, un móvil por persona y una vista de plató para la tele.
- Modo de un solo dispositivo que funciona sin conexión.

## Cambios en la 1.1.0

- Los móviles y el portátil entran por `http://jaleoo.local` en lugar de una dirección con números. Si un móvil no la abre, en la sala se puede elegir la dirección numérica.
- El servidor es más estricto: solo atiende a equipos de tu red y por sus propias direcciones, bloquea durante un minuto a quien pruebe 20 códigos equivocados y limita las salas y los jugadores.
- Las luces de la rueda del inicio se mueven aunque el sistema tenga las animaciones desactivadas. Se paran en Ajustes.

## Jugar sin descargar nada

- [Jugar en el navegador](https://markiis.github.io/Jaleoo/), pasando un solo dispositivo
- [Ver una partida en un minuto](https://markiis.github.io/Jaleoo/demo.html)

## Usar la descarga

Descarga el archivo **Jaleoo-v1.1.0.zip** y descomprímelo entero.

- **Con un móvil por persona:** instala [Node.js](https://nodejs.org) 20 o posterior y haz doble clic en `Iniciar Jaleoo.bat`. En Mac o Linux, ejecuta `node server.js` y abre la dirección que aparece. Crea una sala y escanea el código con los móviles, conectados a la misma wifi.
- **Con un solo dispositivo:** abre `local.html`. No necesita Node.js ni conexión.

La guía completa está en `LEEME.md`, dentro del ZIP. El servidor es para una red de confianza, no para exponerlo a Internet.

Los archivos *Source code* incluyen además las pruebas y la documentación del proyecto.
