# <img src="/content-images/icons8-lock-2f8e221321.svg" width="24" height="24" alt="icono de candado"/> Iniciar sesión con Zcash

<span className="inline-flex items-center gap-[6px]"><span className="inline-block w-[12px] h-[12px] bg-green-500 rounded-full"></span>Intermedio - 7 min</span>

Inicia sesión demostrando que controlas una dirección de Zcash, en lugar de usar una contraseña. Como las direcciones protegidas ocultan los saldos y el historial, demostrar que tienes el control no expone tus finanzas. Actualmente se usan dos diseños: firmar un desafío o enviar un pago protegido con un código en el memo. Este enfoque aún está en una etapa temprana, no existe un estándar ratificado y las implementaciones no son interoperables.

Esta guía está dirigida a desarrolladores que quieren ofrecer un inicio de sesión sin contraseña y sin recopilar datos personales, y a usuarios que preferirían no compartir su dirección de correo electrónico con cada sitio.

## <img src="/content-images/warning-error-svgrepo-com-b7ea8a50da.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="icono de advertencia"/> El Problema

La mayoría de las opciones de inicio de sesión filtran algo:

- **Las contraseñas y el correo electrónico** crean una cuenta vinculada a tu identidad, y ambos terminan en recopilaciones de datos filtrados
- **El inicio de sesión con redes sociales** informa al proveedor de identidad de todos los sitios en los que inicias sesión y cuándo lo haces
- **El inicio de sesión con una billetera en cadenas transparentes** es peor de lo que parece. Conectar una billetera puede revelar al sitio todo tu saldo y tu historial de transacciones, de forma permanente

Por lo general, tienes que elegir entre comodidad y divulgación.

<br/>

## <img src="/content-images/celebration-spark-svgrepo-com-bc98dec7c1.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="icono de destello"/> ¿Por qué Zcash?

Zcash separa *demostrar el control* de *revelar las finanzas*:

- **Las direcciones protegidas** mantienen privados los saldos y el historial de transacciones, así que demostrar que tienes una no revela nada sobre lo que tienes
- **Los memos cifrados** pueden llevar de forma privada un código de inicio de sesión de un solo uso dentro de una transacción
- **Las claves de visualización** permiten la divulgación selectiva, de modo que se puede dar a una aplicación acceso de solo lectura exactamente a lo que necesita y nada más

<br/>
## <img src="/content-images/ladder-svgrepo-com-7232bf46ed.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="icono de paso"/> Cómo funciona

Han surgido dos enfoques. Ambos terminan con la aplicación guardando un identificador estable para ti y sin necesidad de contraseña.

### Enfoque 1: Firmar un desafío

1. La aplicación genera un desafío aleatorio de un solo uso
2. Tu monedero firma ese desafío con la clave asociada a tu dirección
3. La aplicación verifica la firma y te permite iniciar sesión

No se transmite nada, así que no hay comisión ni tienes que esperar a que se mine un bloque. La especificación pertinente es [ZIP 304, firmas de direcciones de Sapling](https://zips.z.cash/zip-0304), que aún es un borrador, por lo que la compatibilidad de los monederos con la firma de mensajes varía.

### Enfoque 2: ProDemuéstralo con un pago blindado

1. La aplicación genera un código de un solo uso y muestra una solicitud de pago
2. Envías una pequeña transacción blindada con ese código en el memo
3. La aplicación busca el memo, encuentra el código y te permite iniciar sesión

Esto funciona con los monederos que ya admiten memos, es decir, la mayoría. La contrapartida es que cuesta una comisión de red y tienes que esperar la confirmación.

### Mantener la dirección privada

Una aplicación no tiene que guardar tu dirección para reconocerte. Algunas implementaciones la convierten en un hash junto con un valor específico de la aplicación, de modo que cada sitio ve un identificador estable distinto para el mismo usuario. Así se evita que los sitios comparen información para vincular tus cuentas.

<br/>

## <img src="/content-images/icons8-toolbox-9bebbb1619.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="icono de caja de herramientas"/> Contrapartidas

Conviene entenderlas antes de implementarlo o depender de ello.

| | Desafío firmado | Pago blindado |
|---|---|---|
| Coste | Gratis | Comisión de red por inicio de sesión |
| Velocidad | Instantáneo | Hay que esperar la confirmación |
| Compatibilidad con monederos | Limitada, ZIP 304 es un borrador | Amplia, solo requiere compatibilidad con memos |
| Deja un registro en la cadena | No | Sí, existe una transacción |

Limitaciones compartidas:

- **La recuperación de la cuenta no está habilitada de forma predeterminada.** Perder la clave significa perder la cuenta, a menos que la aplicación diseñe un método de recuperación
- **Reutilizar la dirección puede vincularte.** Usar la misma dirección en muchos sitios recrea el problema de seguimiento; por eso son importantes los identificadores específicos de cada aplicación
- **No existe un estándar ratificado.** Cada proyecto tiene su propio esquema, así que un inicio de sesión creado para uno no funciona con otro
- **Por sí solo, no ofrece anonimato.** Oculta tus finanzas a la aplicación, pero esta aún puede crear un perfil de tu actividad una vez que hayas iniciado sesión

<br/>
## <img src="/content-images/icons8-cancel-7f786be3c1.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="icono de cancelar"/> Errores comunes que se deben evitar

- Reutilizar un código de desafío. Cada código debe usarse una sola vez y caducar rápidamente; de lo contrario, se podría volver a usar un código interceptado
- Pedir a los usuarios que envíen una cantidad significativa para iniciar sesión. El pago es una prueba, así que el importe debe ser insignificante
- Almacenar la dirección sin procesar cuando un identificador específico de la aplicación cumpliría la misma función
- Suponer que la firma de mensajes funciona en todas partes. Comprueba qué billeteras tienen realmente tus usuarios
- Tratar un memo como secreto después de los hechos. Demuestra que el remitente actuó; no es una contraseña

<br/>

## <img src="/content-images/checked-checkbox-svgrepo-com-7ea19022da.svg" width="28" height="28" className="inline-block align-middle mr-1 p-[2px]" alt="icono de completado"/> Proyectos que exploran esto

Estos se crearon para la categoría de Zcash inicio de sesión de [Hackatón de ZecHub 3.0](https://zechub.wiki/hackathon). Son experimentos, no productos terminados, y muestran las distintas maneras en que se puede desarrollar una misma idea.

- **ZecAuth** - un protocolo de conexión de billeteras para Zcash, en la línea de lo que hace WalletConnect en otros ámbitos. La aplicación muestra un código QR o un enlace `zecauth://` que incluye un desafío y las capacidades que solicita, como iniciar sesión, solicitar pagos o acceder a la visualización. Sin transacción, sin comisión ni interacción con la cadena. Incluye una especificación escrita del protocolo junto con el código
- **ZShield** - convierte una dirección protegida en un DID de W3C y una identidad de OpenID Connect. El navegador genera un par de claves, el servidor emite un nonce mediante una interfaz de estilo ZIP 304, la billetera lo firma y el servidor devuelve un JWT. Como el resultado es OIDC compatible, las aplicaciones existentes pueden usarlo sin una integración a medida
- **ZecPass** - demuestra la propiedad mediante un memo firmado y está diseñado para que la aplicación nunca llegue a conocer la dirección del usuario. Deriva un hash con ámbito de aplicación para usarlo como identificador estable, mantiene los desafíos como de un solo uso y sujetos a un límite de tiempo, e incluye un botón de React listo para integrar y una biblioteca de verificación para Node
- **Portal** - inicio de sesión mediante el envío de una transacción protegida con un código de un solo uso en el memo, ejecutada en la red principal. El mismo flujo se reutiliza para desbloquear contenido de pago y para enviar o recibir dinero desde un enlace
- **ZcashMe** - utiliza un pago protegido como prueba de identidad y se centra en la brecha entre escritorio y móvil, de modo que iniciar sesión en una computadora portátil no requiera una extensión del navegador
- **ZBooks** - una herramienta de contabilidad y pagos que trata el inicio de sesión con Zcash como una primitiva de autenticación reutilizable, en lugar de como el producto en sí, y consulta los datos de tesorería mediante un Full Viewing Key unificado

<br/>
## <img src="/content-images/chain-for-links-svgrepo-com-117ee0dec1.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="icono de eslabones de cadena"/> Páginas relacionadas

- [Notas](/using-zcash/memos) - cómo funcionan las notas cifradas y cómo viaja un código de inicio de sesión dentro de una
- [Claves de visualización](/zcash-tech/viewing-keys) - conceder acceso de solo lectura sin ceder el poder de gastar
- [Mantener registros con ZEC protegido](/zcash-use-cases/keeping-records-with-shielded-zec) - la misma idea de divulgación selectiva, aplicada a la contabilidad
- [Enviar dinero sin vincular la identidad](/zcash-use-cases/send-money-without-linking-identity) - por qué la reutilización de direcciones socava la privacidad

<br/>