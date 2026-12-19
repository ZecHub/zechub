<a href="https://github.com/zechub/zechub/edit/main/site/guides/Zcash_Agent_Skills.md" target="_blank">
<img src="https://img.shields.io/badge/Edit-blue" alt="Editar página"/>
</a>

# Zcash Agent Skills: Conocimientos actuales de Zcash para agentes de programación con IA

[zcash-skills](https://github.com/zcashlabs/zcash-skills) es un conjunto de habilidades de código abierto para agentes, publicado por [Zcash Labs](/zcash-organizations/zcash-labs). Una habilidad es un archivo `SKILL.md` que un agente de programación con IA lee antes de trabajar en una tarea, acompañado de notas de referencia más extensas. Este conjunto existe porque la mayoría de los modelos aprendieron una versión anterior de Zcash: en sus propias palabras, «`zcashd` está obsoleto, el pool de Orchard se cerró en NU6.3 en favor de Ironwood, y la pila de desarrollo es Zakura + lightwalletd/Zaino + las crates de `librustzcash`/`zakura-*`».

Esta página resume qué abarcan las habilidades, cómo instalarlas y hasta qué punto confiar en ellas. Se basa en el repositorio a finales de noviembre de 2026 (las habilidades se verificaron por última vez el 26 de noviembre de 2026). El [README](https://github.com/zcashlabs/zcash-skills#readme) del proyecto es la referencia.

## En resumen

- **14 habilidades en dos grupos.** Ocho de propósito general (billeteras, pagos, clientes ligeros, reglas del protocolo, el nodo Zakura, el SDK zcash.js, la migración a Sprout y un enrutador que elige la adecuada) y seis para trabajar dentro de la pila Regtest [Thus Spoke Zakura](https://github.com/zcashlabs/thus-spoke-zakura).
- **Instala la carpeta completa.** Las habilidades se enlazan entre sí, así que copiar solo algunas interrumpe el enrutamiento.
- **Los datos se controlan en una sola tabla.** Las afirmaciones que dependen de la versión y la fecha se guardan en [`docs/versioned-facts.md`](https://github.com/zcashlabs/zcash-skills/blob/add-initial-skills/docs/versioned-facts.md), y un verificador junto con una tarea nocturna señalan el texto de las habilidades que no coincide con ella.
- **Comprueba las fechas antes de confiar en los datos.** El repositorio de habilidades verificó sus datos por última vez el 26 de noviembre de 2026 y ahora registra correctamente que NU7 está activa. NU7 se activó en Mainnet en el bloque 3.543.405, el 6 de noviembre de 2026 (consulta [NU7](/zcash-tech/nu7)). Las etiquetas de imagen y las versiones de los paquetes aún pueden cambiar; vuelve a comprobar todo lo relacionado con alturas de bloque o versiones.
- **Licencia MIT.** La rama predeterminada es `add-initial-skills`, no `main`.

## Las habilidades

| Habilidad | Qué abarca |
|:--|:--|
| `zcash` | El punto de partida cuando una tarea abarca billeteras, pagos, clientes ligeros, nodos o límites del protocolo, o cuando no está claro a qué capa corresponde |
| `zcash-wallet` | Cuentas, semillas, claves, claves de visualización, direcciones unificadas, selección de receptores y solicitudes de pago ZIP 321 |
| `zcash-payments` | Crear, firmar, enviar, reintentar y seguir pagos: selección de entradas, comisiones de ZIP 317, memos, caducidad y confirmación |
| `zcash-light-client` | Sincronización de bloques compactos, fechas de inicio, descubrimiento de notas, árboles de compromisos, reorganizaciones y recuperación de billeteras con lightwalletd o Zaino |
| `zcash-protocol` | Reglas de consenso, activación de actualizaciones de red, formatos de transacción (v5/v6), verificación de pruebas y validación de nodos |
| `zcashjs` | El SDK [`@zcashlabs/zcash.js`](/guides/zcash-js) en Node.js y en navegadores: consultas a la red, billeteras locales, envío, protección de fondos y firma PCZT |
| `zakura` | Ejecutar o integrar el nodo completo [Zakura](/zcash-tech/zakura-node): modo de compatibilidad con zcashd, poda e instantáneas, Regtest y su pila experimental P2P v2 |
| `sprout-rescue` | Trasladar fondos antiguos de Sprout con la herramienta de migración de zcashd (`z_setmigration`, `z_getmigrationstatus`) y el compromiso que supone exponerlos de forma transparente (consulta [Sprout](/zcash-tech/sprout)) |
| `ths` y cinco habilidades `ths-*` | Cambios dentro del repositorio Thus Spoke Zakura: el lanzador `ths`, el servidor de billeteras, el panel, la verificación en directo de Docker y las versiones |

Las habilidades `zcash-*` están diseñadas para funcionar con cualquier nodo o biblioteca que use un proyecto. Las habilidades `ths-*` describen un repositorio concreto, y el proyecto indica a los agentes que confirmen su comportamiento consultando el `AGENTS.md` y el código fuente propios de ese repositorio.

Cada habilidad especifica reglas que los agentes suelen aplicar mal. Algunos ejemplos de las habilidades generales: mantener las cantidades en zatoshis enteros y dar formato a ZEC solo para mostrarlas; tratar un envío que agotó el tiempo de espera como un resultado desconocido que hay que conciliar, no como un fallo que se deba reintentar a ciegas; considerar inválida en su totalidad una solicitud ZIP 321 que incluya un parámetro `req-` desconocido; entender que la comisión convencional de ZIP 317 es una política de billetera, no una regla de consenso.

## Instalación

Clona el repositorio y copia la carpeta `skills/` completa en el directorio de habilidades de tu agente. El README indica dos destinos:

```bash
git clone https://github.com/zcashlabs/zcash-skills.git
cd zcash-skills
cp -r skills/* ~/.claude/skills/   # user-wide, Claude Code
cp -r skills/* .agents/skills/     # per-project, Devin-compatible agents
```

Si tu agente lee una URL, indícale que visite [`https://zcashlabs.github.io/zcash-skills/SKILL.md`](https://zcashlabs.github.io/zcash-skills/SKILL.md). Ese archivo raíz dirige a las habilidades individuales; es un punto de entrada, no una habilidad por sí mismo. También puedes consultar el mismo conjunto de habilidades en [zcashlabs.github.io/zcash-skills](https://zcashlabs.github.io/zcash-skills/).

Para probar las habilidades con una pila real, ejecuta [Thus Spoke Zakura](https://github.com/zcashlabs/thus-spoke-zakura), el entorno Regtest desechable (nodo, servidor de billetera ligera, panel, faucet y billetera de desarrollo) en torno al cual se diseñaron varias habilidades. La guía ZecHub de [Thus Spoke Zakura en Akash](/guides/thus-spoke-zakura-akash) muestra cómo alojarlo.

## Cómo se mantienen actualizados los datos

Las afirmaciones que quedan obsoletas, como las alturas de activación de actualizaciones, los identificadores de rama, las etiquetas de imagen y las versiones de paquetes, se guardan en una sola tabla, `docs/versioned-facts.md`, cada una con un valor, una fecha de «verificación» y una fuente. `python3 docs/check-facts.py` informa de cualquier texto de las habilidades que contradiga la tabla, y `--upstream` también compara la tabla con las fuentes upstream que cita. Un flujo de trabajo nocturno falla si detecta cualquiera de esos tipos de discrepancia. Desde el 5 de noviembre de 2026, el verificador solo acepta fuentes GitHub de organizaciones oficiales de Zcash.

Esto detecta el texto de las habilidades que contradice la tabla, pero no si la tabla se ha quedado desfasada respecto a la red. El repositorio de habilidades verificó sus datos por última vez el 26 de noviembre de 2026 y ahora registra que NU7 está activa en Mainnet. Las versiones anteriores de la tabla todavía describían NU7 como un borrador y fijaban la imagen del nodo Spoke Zakura Thus en `zakuracore/zakura:1.7.0` (Zakura ya ha publicado la versión 1.8.x). Antes de actuar, comprueba todo lo relacionado con alturas de bloque, versiones o actualizaciones en las páginas [NU7](/zcash-tech/nu7), [Zakura Node](/zcash-tech/zakura-node) y [Actualizaciones de red](/start-here/network-upgrades), o en los ZIP.

## Evaluaciones

El repositorio incluye [evaluaciones de agentes](https://github.com/zcashlabs/zcash-skills/blob/add-initial-skills/evals/README.md) independientes del verificador de datos. Hay tres tareas de investigación de fuentes sobre Thus Spoke Zakura, cada una con cuatro criterios de revisión, y diecisiete solicitudes de enrutamiento (diez que deberían seleccionar una habilidad determinada y siete casos parecidos que no deberían hacerlo). Cada tarea se ejecuta dos veces sobre la misma fuente fijada: una con las habilidades candidatas y otra sin ellas, en sesiones `codex exec` nuevas y de solo lectura, con la misma configuración del modelo. El README las describe como «una prueba explícita de carga de habilidades, no una prueba de invocación automática nativa»: mide si las habilidades ayudan una vez cargadas, no si un agente las encuentra por su cuenta.

## Limitaciones

- **Son orientaciones, no una especificación.** La [especificación del protocolo](https://zips.z.cash/protocol/protocol.pdf) y los [ZIP](https://zips.z.cash) siguen siendo la autoridad. El `SKILL.md` raíz advierte a los agentes que un ZIP preliminar, una convención de billetera y una regla de consenso tienen distinto peso.
- **Son una instantánea en el tiempo.** Consulta las fechas de «verificación» en la tabla de datos. Una habilidad correcta para una versión puede dejar de serlo tras la siguiente actualización de red.
- **Su alcance es intencionadamente limitado.** Seis de las catorce habilidades son específicas de Thus Spoke Zakura. Los proyectos basados en Zebra, Zallet o los SDK móviles solo pueden usar las habilidades generales.

## Historial

Las habilidades `zcash-*` y `ths-*` se basaron inicialmente en [amiabix/zcash-and-ths-skills](https://github.com/amiabix/zcash-and-ths-skills) y se actualizaron según el código fuente actual de Thus Spoke Zakura. Zcash Labs creó el repositorio el 30 de septiembre de 2026, añadió las habilidades `zcashjs` y `sprout-rescue` en octubre, y tiene una solicitud de incorporación de cambios abierta para una habilidad de explorador ShieldedScan.

## Páginas relacionadas

- [Zcash Labs](/zcash-organizations/zcash-labs): la organización detrás de las habilidades, zcash.js y Thus Spoke Zakura.
- [Zcash Guía para desarrolladores de JS](/guides/zcash-js): el SDK que cubre la habilidad `zcashjs`.
- [Thus Spoke Zakura en Akash](/guides/thus-spoke-zakura-akash): cómo alojar la pila Regtest que describen las habilidades `ths-*`.
- [Zakura Node](/zcash-tech/zakura-node): el nodo completo que cubre la habilidad `zakura`.
- [Recursos para desarrolladores](/start-here/developer-resources): el mapa general de herramientas para desarrolladores de Zcash.

## Recursos

- [zcashlabs/zcash-skills](https://github.com/zcashlabs/zcash-skills) (repositorio)
- [Índice de habilidades](https://zcashlabs.github.io/zcash-skills/)
- [Tabla de datos versionados](https://github.com/zcashlabs/zcash-skills/blob/add-initial-skills/docs/versioned-facts.md)
- [Evaluaciones de agentes](https://github.com/zcashlabs/zcash-skills/blob/add-initial-skills/evals/README.md)
- [zcashlabs/thus-spoke-zakura](https://github.com/zcashlabs/thus-spoke-zakura)

**Última actualización:** noviembre de 2026
