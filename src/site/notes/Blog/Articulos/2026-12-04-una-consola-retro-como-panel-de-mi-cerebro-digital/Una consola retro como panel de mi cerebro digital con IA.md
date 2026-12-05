---
{"dg-publish":true,"dg-path":"Articulos/2026-12-04-una-consola-retro-como-panel-de-mi-cerebro-digital/Una consola retro como panel de mi cerebro digital con IA.md","dg-permalink":"articulos/r36s-panel-cerebro-digital-ia","permalink":"/articulos/r36s-panel-cerebro-digital-ia/","title":"Una consola retro como panel de mi cerebro digital con IA","tags":["ia","agentes","ingenieria","cerebro-digital","obsidian","openclaw"],"dg-note-properties":{"categoria":"blog-post","tags":["ia","agentes","ingenieria","cerebro-digital","obsidian","openclaw"],"title":"Una consola retro como panel de mi cerebro digital con IA","categories":["ia"],"coverImage":"Blog/Articulos/2026-12-04-una-consola-retro-como-panel-de-mi-cerebro-digital/media/portada-r36s-cerebro-digital.jpg","description":"Le pedí por audio, desde Telegram, una app para mi consola retro R36S y mi agente de IA la construyó. Ahora es el panel de mi cerebro digital.","starred":true,"date":"2026-12-04"}}
---


![portada-r36s-cerebro-digital.jpg\|Foto de portada: una consola R36S mostrando una aplicación personalizada para manejar mi cerebro digital con IA](/img/user/Blog/Articulos/2026-12-04-una-consola-retro-como-panel-de-mi-cerebro-digital/media/portada-r36s-cerebro-digital.jpg)

Tengo una consola retro R36S, que compré para jugar a ratos muertos y recordar los clásicos. La tenía un poco olvidada, así que hace poco le puse un adaptador wifi y me pregunté qué más podía hacer con ella, dentro del sistema de agentes con IA y cerebro digital que tengo montado.

Bueno, pues hoy le he creado una aplicación que me sirve para ver (sin las distracciones del móvil y con el gustazo de sus botones) mis tareas, mis proyectos, mi cuota de Claude, y hasta la previsión del tiempo, con solo tocar un botón.

![r36s-panel-inicio.png\|La pantalla principal\|480](/img/user/Blog/Articulos/2026-12-04-una-consola-retro-como-panel-de-mi-cerebro-digital/media/r36s-panel-inicio.png)

Y no la he programado a lo clásico: es una app que **le pedí por audio desde Telegram** a mi agente de IA, y la construí con él, sin tocar el teclado ni una sola vez. De una v1.0 básica a una v5.0 muy resultona en dos días, solo hablándole y probándola a ratos: con un ciclo de entre 2 y 5 minutos entre tener la idea de cada feature y verla plasmada en vivo en la consola.

## El sistema base

- Mi **cerebro digital** es una bóveda de Obsidian, que mantengo y exploto con IA. Mis proyectos y tareas son simples notas en markdown, con unos pocos campos clave en la cabecera, y las *Bases* nativas de Obsidian me sirven para organizarlos en un *Kanban*. Ese kanban lo uso yo pero también mis agentes, y cada actualización nuestra se registra (por ejemplo un cambio de estado), con una simple edición del fichero. Todo se sincroniza por iCloud en mis dispositivos.
- Un *Mac mini* en casa hace de servidor. Y ahí viven la copia principal de la bóveda y *Neo*, mi agente personal montado sobre **OpenClaw**. Con él interactúo siempre por *Telegram* desde mi móvil, la mayoría de las veces con notas de voz. Es lo más cómodo que hay (y la verdad me da más tranquilidad tener mi sistema que usar un agente personal de una compañía).  
- La consola, por la red de casa y con SSH, le pide los datos al Mac y los pinta en la aplicación.  

![r36s-panel-nota-hoy.png\|Ejemplo de contenido de una nota\|480](/img/user/Blog/Articulos/2026-12-04-una-consola-retro-como-panel-de-mi-cerebro-digital/media/r36s-panel-nota-hoy.png)

Ficheros de texto plano, red, SSH e IA... Que mi sistema sea sencillo, unido a que la consola tiene un derivado de Linux + Python, permite que una pantalla de 640×480 se convierta de repente en un dispositivo muy útil para mí. Me encanta poder darle este uso, con una aplicación tan a medida y sin esfuerzo.


## Cero hacking

Una consola de juegos no está pensada para esto, claro. De hecho, mi R36S es un clon con una imagen de *ArkOS* hecha para otra consola. Trae Python 3.7 sin `pip`, y la librería gráfica hubo que rescatarla del archivo de un Ubuntu antiguo (sí, arqueología pura 😅). 

Pero lo mejor de esto es que NO IMPORTA: todas estas cosas, que me hubieran llevado varias horas de investigación en modo "clásico", me las resolvió Claude sin despeinarse, en unos pocos minutos. 

![r36s-panel-tareas-en-curso.png\|Lista de tareas en curso\|480](/img/user/Blog/Articulos/2026-12-04-una-consola-retro-como-panel-de-mi-cerebro-digital/media/r36s-panel-tareas-en-curso.png)

Mi tiempo principal fue definir lo que quería y probarlo: 
- Una pantalla de inicio con lo principal de un vistazo
- Una exploración de proyectos y tareas, por estado, con acceso al detalle de las notas
- Una sección con la previsión actualizada del tiempo
- Un chequeo rápido del estado de mi sistema de cerebro digital / OpenClaw
- Un apartado para vigilar mi cuota actual en Claude

![r36s-panel-tiempo.png\|La previsión del tiempo hoy y mañana\|480](/img/user/Blog/Articulos/2026-12-04-una-consola-retro-como-panel-de-mi-cerebro-digital/media/r36s-panel-tiempo.png)

## ¿Cómo hago cada versión?

Para cosas pequeñas no hace falta ceremonia: se lo digo (casi siempre por audio) y lo hace en el momento. Para cosas un poco más grandes, o si no tengo la consola a mano para probarlas y me vienen ideas, funciona mejor crear una **tarjeta en mi Kanban** (el mismo que uso para todas mis tareas) y que la coja un agente IA cuando pueda. Cuando yo estoy listo para verlo, simplemente pruebo y valido el trabajo.

La IA escribe código rápido, es cierto, pero para trabajar "mejor" hay varios principios clásicos que ayudan:

- **Primero la especificación**, con requisitos claros en una nota. Es lo que me permite pedirle cosas al agente sin que se desvíe.
- **Git y versiones.** Cada versión queda etiquetada y cerrada; y esto me permite seguir un ritmo claro de idea - construcción - prueba...
- **Logs.** Si la cosa se atasca, la observabilidad permite avanzar. Por ejemplo, pulsaba A y se me cerraba la aplicación todo el rato... hasta que añadir un log me ayudó a arreglar el problema: los botones A y B llegaban intercambiados.
- **Mínimo privilegio.** Es una aplicación en un dispositivo local, dentro de mi red, e inicialmente era solo lectura. Pero ahora la uso también para editar el estado de mis tareas: así que siempre está bien una revisión de seguridad del código final y una clave SSH de la consola limitada que solo puede lanzar un comando.

![r36s-panel-sistema-detalle-disco.png\|Estado de mi sistema de cerebro digital\|480](/img/user/Blog/Articulos/2026-12-04-una-consola-retro-como-panel-de-mi-cerebro-digital/media/r36s-panel-sistema-detalle-disco.png)

## Dale uso a tu IA (y a tus cacharros)

Un agente con IA permite hacer cosas que antes simplemente no compensaban el tiempo invertido. Y aprovechar cualquier dispositivo de hardware a nuestra disposición es ahora mucho más fácil: móviles y tablets viejos, smart TV, dispositivos eInk... y por qué no consolas.

Creo que las **apps pequeñas e hiperespecializadas**, en dispositivos con pantalla pequeña o dedicados, pueden ser muy útiles. Y hay muchas opciones, tanto en el ámbito personal como en el profesional, que me gustaría explorar (por ejemplo, una aplicación de _control de agentes en factorías de software_).

Ahora que construirlo solo cuesta unos ratos sueltos (y la suscripción de IA que ya pagas), merece la pena probarlo.

Si te animas con algo parecido, cuéntamelo. Saludos.