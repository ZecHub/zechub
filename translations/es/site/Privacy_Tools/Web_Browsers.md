<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/Web_Browsers.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Editar página"/>
</a>


# Navegadores web

## En resumen

* Brave, Mullvad Browser y Tor Browser son los navegadores centrados en la privacidad que se presentan en esta página.
* Al elegir un navegador, comprueba su resistencia a la huella digital, HTTPS, la protección contra cookies de seguimiento y el seguimiento mediante enlaces.
* Chrome, Firefox, Edge y Brave protegen las conexiones HTTPS con intercambio híbrido de claves poscuántico (ML-KEM) de forma predeterminada.
* Brave Wallet admite transacciones blindadas de ZEC en escritorio desde la versión 1.77 (abril de 2025).

## Explicación principal

### Navegadores centrados en la privacidad

1. **Brave:** Uno de los navegadores más conocidos y seguros del mercado actual. Bloquea anuncios y rastreadores que invaden la privacidad. También bloquea el almacenamiento de datos de terceros.

2. **Mullvad:** Un navegador web centrado en la privacidad, desarrollado en colaboración entre Mullvad VPN y el proyecto Tor. Está diseñado para minimizar el seguimiento y la creación de huellas digitales.

3. **Tor:** Este navegador bloquea complementos como Flash, RealPlayer, QuickTime y otros, que pueden manipularse para revelar tu dirección IP. No recomendamos instalar complementos ni plugins adicionales en Tor Browser.


### ¿Qué aspectos de seguridad debes tener en cuenta al elegir un navegador web?

Al elegir un navegador web, conviene tener presentes algunos aspectos: las vulnerabilidades y los exploits de seguridad suelen descubrirse con regularidad. Algunos navegadores permiten rastrearte de alguna manera, pero hay navegadores que te permiten navegar de forma anónima, como el navegador [Tor](https://download.torproject.org/).

**Huella digital:** Si quieres mantener en privado aspectos como el software instalado en tu equipo, la configuración del hardware y otros datos, busca un navegador web que incluya una función de resistencia a la creación de huellas digitales.

**Prueba de HTTPS:** Otro aspecto de seguridad que debes considerar al elegir un navegador web es el protocolo de prueba de HTTPS, que ayuda a cifrar las conexiones con los sitios web y oculta cookies, URL y otros tipos de metadatos sensibles. Con HTTPS, la conexión está cifrada y ningún tercero en la red puede leer el contenido que se transfiere entre el servidor y tu navegador.

**Protección contra cookies de seguimiento:** Además, una gran parte de las páginas web de la World Wide Web incluye rastreadores de terceros ocultos; estos rastreadores leen y escriben cookies en tu navegador. Estas cookies pueden suponer una amenaza, ya que pueden usarse para rastrear tu actividad de navegación en distintos sitios web. Para evitar ese seguimiento, elige un navegador web que bloquee las cookies de navegación desconocidas.

**Prueba de navegación:** Al pasar de una página web a otra, encontrarás muchos enlaces; algunos son internos y otros llevan a otro sitio web. Al hacer clic en ellos, ciertas API del navegador permiten que el primer sitio se comunique con el segundo. Para evitarlo, elige un navegador web que impida que los sitios compartan datos de seguimiento cuando haces clic en un enlace. Al elegir el navegador que mejor se adapte a tus necesidades, asegúrate de que ofrezca funciones de privacidad sólidas y funciones esenciales como bloqueadores de anuncios integrados. Además, muchos de estos navegadores web admiten extensiones y complementos, que a veces pueden suponer riesgos de seguridad. Asegúrate de instalarlos siempre desde un ecosistema seguro o fuentes de confianza.

### Cifrado poscuántico en navegadores

Cada conexión HTTPS empieza con un intercambio de claves. Un ordenador cuántico suficientemente potente podría romper el intercambio de claves clásico y descifrar más adelante el tráfico grabado hoy.

Los principales navegadores ya incorporan en este paso un algoritmo poscuántico llamado ML-KEM. Lo combinan con el intercambio clásico X25519, de modo que un atacante tendría que romper ambos. Chrome activó ML-KEM híbrido de forma predeterminada en la versión 131, en 2024. Firefox, Edge y Brave también lo usan de forma predeterminada en sus versiones actuales.

Puedes comprobar tu navegador en [Cloudflare Radar](https://radar.cloudflare.com/post-quantum). La página muestra qué intercambio de claves usó tu conexión.

Esta protección cubre la conexión entre tu navegador y el sitio web. Actualmente, los certificados de los sitios web usan firmas clásicas. Los certificados poscuánticos están en fase de prueba, y Chrome y Cloudflare están trabajando en los certificados de árbol Merkle.
 
### Integración de billetera en Brave Browser Zcash

> **Actualización:** Brave Wallet añadió transacciones blindadas de ZEC en escritorio en la versión 1.77, publicada el 2 de abril de 2025 (anuncio de [Brave](https://brave.com/blog/shielded-zcash/)). Consulta [Wallets](/using-zcash/wallets) para ver la lista actual de funciones.

El navegador Brave está abriendo camino al ecosistema web3. ¿Cómo? Ya se pueden usar más de 2 millones de dominios imparables para mostrar sitios web descentralizados. Gracias a las sólidas funciones de seguridad de Brave Browser, las personas pueden explorar internet sin que las rastreen. Brave y Zcash unen fuerzas para llevar nuevas herramientas de privacidad al ecosistema Web3. Para obtener mayores beneficios, Brave se integraría rápidamente con el protocolo Zcash mediante la billetera de criptomonedas integrada de Brave, lo que revolucionaría las transacciones de criptomonedas. Esta integración permitiría a los usuarios almacenar, enviar y recibir ZEC de forma segura y sencilla, además de otras criptomonedas. La colaboración entre el navegador web Brave y Zcash cambiaría las reglas del juego, ya que los usuarios tendrían mayor control sobre su actividad en Web3.

Otro dato interesante sobre la integración del navegador Brave con Zcash es la función de mensajería privada y descentralizada: Brave, ECC y el equipo de la Fundación Filecoin están abriendo camino a una función centrada en la privacidad en el navegador Brave. Esta colaboración busca ofrecer mensajes privados y transmisión de archivos multimedia mediante el protocolo Zcash. En este caso, el sistema de archivos InterPlanetary (IPFS) desempeñará un papel esencial al ofrecer almacenamiento seguro para el contenido cifrado.

## Analogía / Cómo se ve

Navegar por la web es como pasear por un centro comercial. Los rastreadores son empleados de las tiendas que te siguen de una tienda a otra y anotan todo lo que miras. Un navegador privado te pone una capucha en medio de una multitud. El personal ve que alguien entró, pero no puede saber que fuiste tú.

HTTPS es como un tubo sellado entre tú y cada tienda. El HTTPS poscuántico añade un segundo sello de un tipo nuevo, así que un ordenador cuántico del futuro tendría que romper ambos.

## Errores comunes

- **Confundir el modo privado o incógnito con el anonimato.** El modo privado borra el historial local. Tu dirección IP sigue siendo visible para los sitios web y tu red. El navegador Tor la oculta.
- **Añadir extensiones a Tor Browser.** Los complementos y plugins adicionales pueden revelar tu dirección IP y hacer que sea más fácil crear una huella digital de tu navegador.
- **Instalar extensiones de fuentes desconocidas.** Usa tiendas oficiales y desarrolladores de confianza.
- **Creer que HTTPS lo oculta todo.** HTTPS cifra el contenido de una página. Las cookies y la creación de huellas digitales también funcionan a través de HTTPS.
- **Esperar que el HTTPS poscuántico proteja tus ZEC.** Protege la conexión del navegador. Las transacciones de Zcash se basan en la criptografía propia de Zcash. Consulta [¿Es Zcash poscuántico?](/zcash-tech/is-zcash-post-quantum).
- **Leer la sección Brave y Zcash como un plan futuro.** Las transacciones blindadas de ZEC en Brave Wallet están disponibles desde 2025. Consulta [Wallets](/using-zcash/wallets) para ver las funciones actuales.

## Páginas relacionadas

- [Tor e I2P](/privacy-tools/tor-and-i2p): ocultan tu dirección IP y los metadatos de red.
- [VPN y dVPN](/privacy-tools/vpn-and-dvpn): cifran el tráfico entre tu dispositivo y la red.
- [Mensajería segura](/privacy-tools/secure-messengers): chat cifrado de extremo a extremo y memos de Zcash.
- [Wallets](/using-zcash/wallets): Brave Wallet y otras billeteras compatibles con ZEC.
- [¿Es Zcash poscuántico?](/zcash-tech/is-zcash-post-quantum): qué protege hoy a Zcash contra los ataques cuánticos.
