---
{"dg-publish":true,"dg-path":"Articulos/2026-12-30-monitor-de-agentes/Un monitor para mis agentes de IA.md","dg-permalink":"articulos/monitor-agentes-ia","permalink":"/articulos/monitor-agentes-ia/","title":"Un monitor para mis agentes de IA","tags":["agentes","claude-code","openclaw","ia"],"dg-note-properties":{"title":"Un monitor para mis agentes de IA","date":"2026-12-30","coverImage":"Blog/Articulos/2026-12-30-monitor-de-agentes/media/portada.jpg","description":"Trabajo con varias sesiones de Claude Code y OpenClaw a la vez, así que me construí un panel para saber cuándo mis agentes IA me necesitan, sin ir de pestaña en pestaña.","translation":"/articles/ai-agents-monitor/","categories":["ia"],"tags":["agentes","claude-code","openclaw","ia"],"review":false,"categoria":"blog-post","estado":"borrador","starred":true}}
---


Como muchos hoy en día, trabajo todo el tiempo con varias sesiones de [Claude Code](https://claude.com/product/claude-code), principalmente con la aplicación de escritorio. Y para temas personales, con [OpenClaw](https://openclaw.ai).

En ambos casos estoy contento con tener varias sesiones y avanzar en paralelo, pero en ocasiones no es evidente cuándo necesitan de mi atención.

Así que me he construido un panel para tenerlos mejor controlados. Esta es la versión actual, la de Claude:

![portada.jpg\|Mi panel de agentes IA, debajo de mi pantalla principal](/img/user/Blog/Articulos/2026-12-30-monitor-de-agentes/media/portada.jpg)

## Optimiza tu atención

Vamos a asumir que ya tienes lo más importante para tu proyecto: un criterio claro de lo que quieres construir y cómo validarlo. Bueno, y un hardware mínimamente capaz para trabajar con IA en varias tareas a la vez, claro. Si no tienes esto, no te esfuerces en otras cosas aún.

Vale, ¿ya lo tienes? Entonces creo que lo siguiente más importante es optimizar tu **atención**. ¿A qué debes prestar tu (esperemos que valiosa) atención?

Con varios agentes en paralelo, producir código ya no es lo difícil, pero coordinar bien cada proceso y validar los resultados sí. Ir saltando de pestaña en pestaña, en un infinito «polling humano», no es probablemente el mejor uso de tu tiempo.

Lo que sí me parece más útil es tener un **panel** que te notifique automáticamente sobre tus agentes, sus avances y si te necesitan. Al fin y al cabo, si vamos hacia «factorías de software», aprovechemos para dotarnos de mecanismos similares a los que ya funcionan para el control industrial hace décadas: paneles, alertas visuales / sonoras... Que el sistema te diga dónde mirar, y que no tengas que ir siempre tú a buscar, ¿no te parece?

## La pantalla

Primero lo intenté con un *reTerminal Sticky*, una pantalla de tinta electrónica de 3,97" y el firmware [Agent Jam](https://github.com/alxv2016/agent-jam-sticky). Es fácil conectarlo con las sesiones de Claude Code y tener una cierta interacción básica, para aceptar permisos. Aparece la mascota que teclea, salta... Está curioso, no lo voy a negar, pero no era suficiente para mí: la animación es lenta (la tinta electrónica refresca despacio), se echa de menos el color y sobre todo la pantalla es muy pequeña.

![agent-jam.jpg\|Agent Jam en el reTerminal Sticky\|360](/img/user/Blog/Articulos/2026-12-30-monitor-de-agentes/media/agent-jam.jpg)

Cuando Papá Noel me trajo el monitor Wisecoco Mini IPS HD de 11,3", ahí sí lo vi más claro: color, mayor tamaño y un factor de forma ideal, así que me puse en marcha con Claude para construirlo.

![panel-openclaw.jpg\|Mi monitor para OpenClaw\|960](/img/user/Blog/Articulos/2026-12-30-monitor-de-agentes/media/panel-openclaw.jpg)

Dándole caña en una tarde construí un panel de agentes muy útil basado en [Übersicht](https://tracesof.net/uebersicht/). Sin servidor ni base de datos: solo lee lo que los propios agentes ya generan, en disco o por SSH.

A continuación te cuento algunos detalles más de este panel, por si te es útil para montarte algo parecido o inspirarte.

## El sistema

Técnicamente, Claude (el que lo construyó) ha seguido la recomendación de Übersicht, una app de macOS que pinta widgets web sobre el escritorio: un widget es un módulo JS con un *command* (un comando de shell) + un *render* con React, que se refresca a intervalo regular (en mi caso, cada 3 segundos).

En el caso de Claude Code, el script lee las transcripciones locales (`~/.claude/projects/*/*.jsonl`) y mira el último mensaje de cada sesión: si hay una herramienta esperando permiso o el mensaje acaba en pregunta, me necesita. Es una heurística, pero me sirve. En el caso de OpenClaw, el script pregunta por SSH a mi gateway (en otro equipo) y funciona igual de bien.

¿Se podría hacer un panel más sofisticado con una UI nativa con Swift, o ser más fiable usando hooks? Seguro, pero la versión más básica ya cubre lo que necesito perfectamente, así que no le he querido invertir más tiempo.

> [!abstract] Wisecoco vs Mac
> Este monitor, que diría que parece más orientado a perfil gamer / Windows, ofrece 1920×440 nativos. Pero ni corrigiendo el EDID (la ficha con la que el monitor le dice al Mac qué resoluciones admite), he sido capaz de obtener esa resolución en macOS (los marca «Unsafe» tanto por HDMI, como por USB-C), dejándolo con una resolución estirada no muy práctica.
>
> Bueno, pues la solución a esto me la sugirió el propio Claude: compensar con una distorsión inversa vía CSS, mediante un escalado, para que el panel se vea con la proporción correcta. Y funcionó perfecto, a la primera.

La clave, por si tienes una pantalla parecida: dibujo en un lienzo de 1920×440, lo encojo a la mitad en horizontal y luego lo estiro ≈1,23 en vertical, el estiramiento inverso al que hace el monitor:

```jsx
const S = 1080 / 440
<div style={{ width: 1920, height: 440, transform: `scale(0.5, ${S / 2})`, transformOrigin: 'top left' }}>…</div>
```

A lo que sí le dediqué algo más de rato fue a pulir algunos detalles para mejorar la experiencia de uso:

- **Color y movimiento:** el panel usa el color naranja cuando requiere mi atención, verde para elementos en progreso y gris para sesiones terminadas. Y la mascota se mueve para captar mi visión periférica cuando me necesita. Si no hay acción necesaria, la pantalla no me reclama y pasa desapercibida.

![te-necesita-es.png](/img/user/Blog/Articulos/2026-12-30-monitor-de-agentes/media/te-necesita-es.png)

![pets.gif\|350](/img/user/Blog/Articulos/2026-12-30-monitor-de-agentes/media/pets.gif)

- **No saturación de alertas:** tener algo al lado del monitor principal siempre parpadeando no tiene sentido, produce fatiga de alarmas. Cuando se produce la petición de atención existe una breve ráfaga visual + un sonido de notificación suave. Después, la UI pasa a un «latido tranquilo» y un recordatorio más breve cada 3 minutos, para que no se me pase.

- **Tamaño de tarjetas y paralelismo:** el tamaño para las tarjetas se ajusta automáticamente en función del número de sesiones que tengo activas: con 1 o 2 sesiones lo veo con texto grande y va sobrado. A partir de 3 se va reduciendo, con 5 pasa a dos filas y con 7 o más desaparece la línea de detalle (salvo en las que me necesitan), así que requiere más pausa y atención.

![terminado-es.png\|Con 2 sesiones, tarjetas grandes: Clawd (la mascota de Claude Code) feliz de haber terminado ambas](/img/user/Blog/Articulos/2026-12-30-monitor-de-agentes/media/terminado-es.png)

- **Atajo a la acción:** mi pantalla no es táctil, pero he implementado un atajo para poder abrir con un solo clic la sesión específica que requiere de mi atención. Claude ya tiene deep link; en OpenClaw es una feature WIP (lo suplo con la vista en navegador).

- **Hilos hijos:** anidar subagentes me es muy útil para desarrollar ciertas tareas complejas. Con el fin de ganar espacio, en mi panel se pliegan en la tarjeta del padre y solo el que me necesita se promociona a tarjeta propia, con referencia al padre.

Llevo unos días usándolo y la verdad es que lo encuentro muy útil. Lo que más valoro es que la pantalla me proporciona control e impone a la vez un límite físico natural al trabajo en paralelo: si las tarjetas se hacen demasiado pequeñas, es que probablemente llevo demasiadas cosas abiertas a la vez.

Y aunque no tengas un monitor como este, creo que algunas de las ideas aplicadas valen para otros sistemas de avisos o widgets sobre IA.

¿Y tú, lector, qué opinas? ¿Cómo gestionas tu atención con varios agentes?

