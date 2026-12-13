<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/GrapheneOS.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>


# GrapheneOS

GrapheneOS es un sistema operativo móvil de código abierto y sin fines de lucro, centrado en la privacidad y la seguridad. Ejecuta las aplicaciones habituales de Android, pero refuerza las partes que suelen atacar los intrusos: el sandbox de las aplicaciones, las mitigaciones contra exploits y el modelo de permisos, sin hacer que el teléfono sea más difícil de usar. Para un usuario de Zcash, es una base sólida para la autocustodia móvil: combínalo con una billetera protegida que se mantenga actualizada y con buenos hábitos operativos.

> **Dispositivos compatibles.** GrapheneOS solo se instala en teléfonos Pixel Google compatibles. Motorola anunció una asociación con la Fundación GrapheneOS en MWC 2026 ([Autoridad de Android](https://www.androidauthority.com/grapheneos-motorola-partnership-announced-3645710)), pero todavía no se ha anunciado ningún teléfono. Consulta [página oficial de instalación](https://grapheneos.org/install/web) para ver la lista actual antes de comprar un dispositivo.

## Qué obtienes

- **Sandbox de aplicaciones reforzado.** Las aplicaciones están más aisladas entre sí que en Android de fábrica, lo que limita a qué puede acceder una aplicación comprometida.
- **Mitigaciones contra exploits.** El refuerzo de la seguridad de la memoria y las protecciones basadas en compiladores reducen las clases habituales de vulnerabilidades.
- **Arranque verificado.** Las claves respaldadas por hardware permiten que el teléfono compruebe que el sistema operativo no ha sido manipulado.
- **Permisos detallados.** Tú controlas a qué puede acceder cada aplicación, incluidos los permisos de Red y Sensores para cada aplicación, y un panel de privacidad muestra qué han usado las aplicaciones.
- **Protección del puerto USB.** El puerto USB se restringe cuando el teléfono está bloqueado, lo que bloquea una vía habitual para ataques forenses y mediante cables.
- **Cifrado de forma predeterminada.** El almacenamiento del dispositivo está cifrado desde el primer momento.
- **Actualizaciones de seguridad rápidas.** Los parches se publican con regularidad, para que tengas las protecciones más recientes.
- **Navegador reforzado y pocas aplicaciones preinstaladas.** El navegador predeterminado, Vanadium, está diseñado para ofrecer seguridad y protección contra el rastreo, y el sistema incluye un mínimo de software para reducir la superficie de ataque.

## Instalar GrapheneOS

Usa únicamente las guías de instalación oficiales. Hay dos métodos compatibles:

| Método | Ideal para | Guía |
| --- | --- | --- |
| Instalador WebUSB | La mayoría de las personas; funciona en un navegador compatible | [Guía de instalación web](https://grapheneos.org/install/web) |
| Línea de comandos | Usuarios técnicos que quieren tener el control total | [Guía de instalación de CLI](https://grapheneos.org/install/cli) |

Ambos métodos requieren un Pixel compatible, un cable USB (A o C) y suficiente espacio de almacenamiento libre en la computadora. La lista de sistemas operativos y navegadores compatibles cambia con cada versión, así que lee los requisitos previos en la página oficial ([web](https://grapheneos.org/install/web#prerequisites), [Interfaz de línea de comandos](https://grapheneos.org/install/cli#prerequisites)) en lugar de confiar en una copia de esta página. No se recomienda el método de línea de comandos, a menos que te sientas cómodo usándolo.

## Buenos hábitos

**El dispositivo**

- Mantén el sistema operativo actualizado y establece un PIN o una contraseña robustos y únicos.
- Usa una pantalla de bloqueo segura en lugar de dejar el teléfono desbloqueado.
- Haz copias de seguridad con regularidad por si pierdes el teléfono o se daña.
- No rootees el teléfono ni desbloquees el bootloader más allá de lo que requiera el instalador; eso debilita las protecciones mencionadas.

**Aplicaciones y cuentas**

- Concede a cada aplicación solo los permisos que necesita y revísalos de vez en cuando.
- Instala aplicaciones de fuentes que puedas verificar y desinstala las que ya no uses o en las que ya no confíes.
- Activa la autenticación de dos factores en tus cuentas en línea; una [llave de seguridad física](/privacy-tools/2fa-hardware-devices) es la opción más segura.
- Revisa la configuración predeterminada y ajústala a tus preferencias de privacidad.

**Red y ubicación**

- Ten cuidado al usar redes wifi públicas y utiliza una VPN cuando la necesites.
- Limita el acceso a la ubicación para cada aplicación.
- Trata los enlaces y archivos adjuntos no solicitados como posibles intentos de phishing.

**Comunidad**

- El equipo y el foro de GrapheneOS son el mejor lugar para obtener novedades y consejos de seguridad: [contactar al equipo](https://grapheneos.org/contact).

## Páginas relacionadas

- [Mensajeros seguros](/privacy-tools/secure-messengers): comunicación privada en un dispositivo reforzado
- [Cifrado PGP](/privacy-tools/pgp-encryption): correo cifrado e intercambio de archivos
- [VPN y DVPN](/privacy-tools/vpn-and-dvpn): privacidad de red en dispositivos móviles
- [Navegadores web](/privacy-tools/web-browsers): elegir y reforzar un navegador móvil