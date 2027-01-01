# Jaleoo

Un concurso de la tele para jugar en casa. La pantalla grande hace de plató y cada persona juega con su móvil. Sin instalar nada, sin registro y sin coste.

![Jaleoo en la tele y en un móvil a la vez](compartir.jpg)

- **[Ver una partida en un minuto](https://markiis.github.io/Jaleoo/demo.html)**, con jugadores simulados
- **[Jugar en el navegador](https://markiis.github.io/Jaleoo/)**, pasando un solo dispositivo
- **[Descargar](https://github.com/Markiis/Jaleoo/releases/latest)** para jugar en casa con un móvil por persona
- [Vídeo de la partida de muestra (46 s)](docs/jaleoo-demo.mp4)

## El problema

Los juegos de grupo suelen pedir una aplicación en cada móvil, una cuenta o un pago. Jaleoo busca lo contrario: escanear un código y empezar a jugar, con el ritmo y el aspecto de un concurso de televisión.

## Qué tiene

- Diez pruebas: mímica, paneles de letras, pujas, pesos, acertijos, memoria, jeroglíficos, música, un infiltrado y una final de diez niveles.
- **Gran Jaleoo**, el concurso completo por equipos, con marcador, final y premios para compartir como imagen.
- Salas en la red de casa con código QR, un móvil por persona y una vista de plató para la tele.
- Modo de un solo dispositivo que funciona sin conexión.
- Miles de retos con memoria, para que no se repitan entre partidas.

| Testigo: la escena solo sale en la tele | Jeroglíficos |
| --- | --- |
| ![Doce casillas para memorizar en la tele mientras el móvil pide mirar al plató](docs/capturas/testigo.jpg) | ![Tres emojis en la tele y cuatro respuestas en el móvil](docs/capturas/jeroglificos.jpg) |

## Cómo está hecho

JavaScript, HTML y CSS, con Node.js para las salas. **No tiene ninguna dependencia que instalar.**

| Archivo | Qué hace |
| --- | --- |
| `engine.js` | Reglas, turnos, puntos y relojes. El mismo código corre en el servidor y en el navegador. |
| `server.js`, `rooms.js` | Salas, sesiones y recuperación tras un reinicio. |
| `app.js` | La pantalla del móvil y el modo de un dispositivo. |
| `plato.html`, `tele.js` | La tele. `tele.js` decide qué datos puede ver el público. |
| `demo.html`, `demo.js` | La partida de muestra: bots que juegan con el motor y las pantallas de verdad. |
| `build.js` | Genera la versión sin conexión y la carpeta `web`. |

### Decisiones

- **Consultas cortas en lugar de WebSocket.** Con un grupo en la misma wifi, preguntar varias veces por segundo basta, no pide librerías y se recupera solo cuando un móvil se bloquea.
- **Datos móviles sin abrir el router.** Un túnel gratuito de Cloudflare, apagado por defecto, llega por un puerto aparte: lo que entra por ahí juega, pero no dirige.
- **El servidor es quien manda.** Cada pantalla recibe solo lo que le toca ver. La palabra del mimo no viaja nunca a los demás móviles.
- **El tablero de memoria solo sale en la tele.** Una web no puede impedir una captura de pantalla, así que el móvil no llega a recibirlo.
- **Un motor para todo.** Salas, modo sin conexión y muestra comparten reglas, así que un arreglo vale para los tres.

### Accesibilidad

El contraste de cada decorado se comprueba con una prueba automática. Se respeta la preferencia de movimiento reducido (solo siguen moviéndose las luces de la rueda del inicio, que se paran en Ajustes), el foco del teclado se conserva al cambiar de pantalla, cada turno tiene un título para los lectores de pantalla, el panel se distingue en el modo de alto contraste de Windows y la muestra se puede pausar.

### Lo que aprendí

- La versión web pesaba 29 MB porque llevaba dentro la música y el vídeo. Sacarlos a archivos aparte, y compartir estilos, letra y código entre las tres páginas, dejó la primera visita en unos 260 KB.
- Crear una partida tardaba 105 ms porque comparaba cada palabra con todas las demás. Con un índice tarda 5 ms, con las mismas preguntas.
- YouTube bloquea la música de discográficas en direcciones numéricas como 192.168.1.33. Darle un nombre a esa misma dirección lo resuelve.
- Montar la partida de muestra sacó a la luz un fallo que las pruebas no veían: cuando ganaba el equipo azul, su nombre salía en blanco sobre blanco en la tele.

## Probarlo en casa

Con Node.js 24 o posterior:

```
node build.js
node server.js
```

El primer comando solo hace falta la primera vez: crea la versión sin conexión y la carpeta `web`.

Abre la dirección que aparece en la consola, crea una sala y escanea el código con los móviles. En Windows también vale hacer doble clic en `Iniciar Jaleoo.bat`. La guía completa está en [LEEME.md](LEEME.md).

El servidor es para una red de confianza, no para exponerlo a Internet. Por eso la versión pública no tiene salas.

## Pruebas

37 archivos de prueba, sin librerías. Necesitan `node build.js` antes. Cubren reglas, puntuación, relojes, reconexión, contraste y partidas completas. En Git Bash:

```
for t in test*.js; do node "$t" || break; done
```

## Créditos

- Música propia, creada con IA en Google Flow Music.
- Letra [Archivo](letra/LICENSE) y generador de códigos QR de [Kazuhiko Arase](qr/LICENSE).
- Los segundos de inicio de las canciones salen de [LRCLIB](https://lrclib.net) y [SponsorBlock](https://sponsor.ajay.app) (CC BY-NC-SA 4.0, sin uso comercial). El proyecto no incluye canciones ni letras.
