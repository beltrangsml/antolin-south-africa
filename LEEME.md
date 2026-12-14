# Presentación web · Grupo Antolín en Sudáfrica

## Cómo abrirla
Haz doble clic en `index.html` (mejor con Chrome o Edge). Funciona **sin internet**: todo está dentro de la carpeta
(fuentes incluidas). Pulsa **F** para pantalla completa. Se adapta sola a cualquier pantalla (diseñada en 16:9).

El fondo es una orilla de playa de arena negra con agua cristalina, dibujada en tiempo real con la tarjeta gráfica.
En cada cambio de escena entra una ola y la cámara se desliza por la playa. Si un ordenador no tiene WebGL,
el fondo se queda en negro y todo lo demás funciona igual.

## Un clic por escena
Cada escena se reproduce sola (aparecen sus elementos uno detrás de otro). Pulsa **→** para pasar a la siguiente;
si la escena aún se está reproduciendo, el primer **→** la completa al momento.

**Escenas con clics vuestros** (cada → muestra el siguiente paso, para que os dé tiempo a explicarlo):
- *Why a wholly owned subsidiary?*: el cambio de ponderación (JV empata con FDI) sale con un clic.
- *The risk that matters is Europe*: sale el gráfico y la matriz; cada clic muestra el siguiente recuadro.
- *JIS*: el fallo de la línea sale con clic.
- *We tested the case*: cada clic voltea una tarjeta.
- *One plan, three futures*: clic = siguiente escenario (base → downside → upside).

| Tecla | Qué hace |
|---|---|
| → / Espacio / AvPág | siguiente escena (o completar la actual) |
| ← / RePág | escena anterior |
| 1 – 7 | saltar al bloque (1 inicio, 2 Rodrigo, 3 Santi, 4 Sara, 5 María Victoria, 6 Lucía, 7 Beltrán) |
| P | vista del ponente (notas y siguiente escena) en otra ventana |
| N | notas en la misma pantalla |
| W | mandar una ola |
| S | sonido ambiente (olas muy bajas) on / off |
| D | (escena JIS) simula el fallo de la línea |
| V · clic en el vídeo | (vídeo) pausa / reproduce · clic o arrastrar en la barra, o en un capítulo, salta a ese momento |
| B | pantalla en negro |
| C | ocultar el marco |
| H | ayuda |

## Vídeo de Rodrigo
Va en `assets/video/context.mp4`. Al terminar pasa solo a Santi. Guion y tiempos: `GUION_VIDEO_RODRIGO.md`.

## Cambiar textos, nombres u orden
Ponentes y bloques: `js/data.js`. Textos y notas de cada escena: `js/scenes.js`. Ritmo al que se reproducen
los pasos de cada escena: `AUTO` al principio de `js/app.js`. Colores y tipografías: `css/style.css`.

## Sonido ambiente y luz
Sonido de olas muy bajo y un barrido suave en cada cambio, generado en el navegador (sin archivos). Arranca con la
primera tecla, se apaga solo durante el vídeo de Rodrigo y se quita con **S**. La luz del sol de la playa avanza
de mañana (arriba a la izquierda, dorada) a atardecer (derecha, naranja) a lo largo de la presentación.
