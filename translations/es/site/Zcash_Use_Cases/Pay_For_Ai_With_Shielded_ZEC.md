# <img src="/content-images/programmer-software-engineer-coder-softw-bce5a0cb5b.svg" width="24" height="24" alt="developer icon"/> Paga servicios de IA de forma privada con ZEC blindado

<span className="inline-flex items-center gap-[6px]">
  <span className="inline-block w-[12px] h-[12px] bg-green-500 rounded-full"></span>
  Principiante - 10 min
</span>


NanoGPT acepta ZEC blindado directamente, sin cuenta ni correo electrónico, y CrossPay te permite pagar servicios que no aceptan ZEC. Esta guía explica ambas opciones y qué información revela cada una on-chain.

Pagar la IA con tarjeta vincula cada prompt que escribes con tu identidad legal, y el procesador del pago también lo ve. Pagar desde una ZEC blindada evita eso. Es para quienes no quieren vincular una suscripción de IA a su nombre, para desarrolladores que pagan por inferencia sin una tarjeta corporativa y para personas en países donde no se aceptan pagos con tarjeta en servicios de IA.

## <img src="/content-images/icons8-lock-2f8e221321.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="lock icon"/> ¿Por qué Zcash?

Un pago blindado oculta al remitente, al destinatario y el monto. El servicio recibe el pago, y nadie que vigile la red puede saber quién pagó ni cuánto.

Esto solo se cumple si pagas **desde** fondos blindados. Esta página explica con precisión cuándo se cumple y cuándo no.

<br/>

## <img src="/content-images/icons8-toolbox-9bebbb1619.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="toolbox icon"/> Qué necesitas

- ZEC en un saldo **blindado**
- Una billetera que pueda enviar a una dirección unificada. En este recorrido se usa **Noir Wallet**, una extensión del navegador, para hacer todo en una sola ventana. Zkool y Zodl funcionan igual
- Alrededor de $1 para seguir los pasos

> **¿Vienes de un exchange?** La mayoría de los exchanges, incluido Binance, solo permiten retirar ZEC a direcciones **transparentes**, y no aceptan una dirección `u1...` como destino. Retira primero a tu propia dirección transparente, blinda los fondos en tu billetera y luego paga desde el saldo blindado.

<br/>

## <img src="/content-images/ladder-svgrepo-com-7232bf46ed.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="step icon"/> Opción 1: Paga NanoGPT directamente

[NanoGPT](https://nano-gpt.com/) ofrece más de 200 modelos, incluidos GPT, Claude, Gemini y modelos de imagen, y acepta ZEC de forma nativa.

### Paso 1: Ábrelo. No hace falta registrarse

Ve a nano-gpt.com y empieza a usarlo. Todas las sesiones son anónimas por defecto, y la propia aplicación lo indica: *«Ya estás usando NanoGPT de forma privada»*. No tienes que crear una cuenta ni proporcionar un correo electrónico.

### Paso 2: Guarda primero un token de inicio de sesión

Antes de añadir fondos, abre **Settings** y crea un token de inicio de sesión. Luego guárdalo en un lugar seguro.

> **Este paso protege tu dinero.** El saldo anónimo se guarda en los datos locales del navegador. Si borras las cookies sin haber guardado un token, perderás el saldo y no habrá ninguna cuenta para recuperarlo. Hazlo antes de depositar, no después.

### Paso 3: Añade saldo

Abre **Balance**, elige **Custom** e introduce un monto. El mínimo es **$0.10** y el máximo, $5,000. NanoGPT te indica lo que puedes obtener: alrededor de 12 prompts de GPT 5.5 o 18 imágenes por $1.

![NanoGPT add balance screen showing the custom amount and the ten cent minimum](/content-images/nanogpt-add-balance-acc74a4e6d.webp)

### Paso 4: Elige Zcash

Selecciona **Digital currencies** y luego **Zcash** en la cuadrícula.

Verás un código QR, una dirección de pago y un **mínimo de transferencia** en ZEC para el monto que elegiste. El precio de esa cifra corresponde al momento en que se carga la página.

![NanoGPT Zcash deposit screen with the QR code, unified address and transfer minimum](/content-images/nanogpt-zec-deposit-bd1980d2f7.webp)

### Paso 5: Envía desde tu billetera

Copia la dirección en tu billetera, introduce el monto y envía el pago. Durante las pruebas, la tarifa de red fue de **0.00015 ZEC** (3 acciones lógicas, a 5,000 zatoshis cada una según la tarifa anterior). Una billetera que sigue [ZIP 2009](https://zips.z.cash/zip-2009), vigente desde el bloque 3,590,000, cobra 0.00003 ZEC por el mismo pago.

> **Envía un poco más del mínimo.** El precio indicado corresponde al momento en que se carga la página, y ZEC puede cambiar antes de que se confirme tu transacción. En las pruebas, enviar exactamente el mínimo acreditó **$0.99** en vez de $1.00. Enviar un poco más acreditó $1.17 para el mismo monto nominal de $1, porque NanoGPT acredita lo que envías realmente.

![Noir Wallet send screen with the NanoGPT address pasted in and the network fee shown](/content-images/noir-send-6380a5f4ef.webp)

### Paso 6: Espera unos 30 segundos

Tu billetera mostrará la transacción pendiente y luego en proceso de confirmación. NanoGPT acredita el saldo con la **primera confirmación**, así que no hace falta esperar a que se completen las tres.

![Wallet confirmation showing the amount sent and the transaction hash](/content-images/noir-sent-2d476e94b9.webp)

El saldo aparecerá y podrás usarlo de inmediato.

![NanoGPT balance page showing the credited amount and deposit history](/content-images/nanogpt-balance-0b0c0c86ba.webp)

<br/>

## <img src="/content-images/send-svgrepo-com-b62f643de0.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="send icon"/> Opción 2: Servicios que no aceptan ZEC

La mayoría de los servicios de IA no aceptan ZEC. **Venice.ai** y **OpenRouter** aceptan USDC, y OpenRouter te permite elegir en qué red se liquida el pago.

Para esos casos, usa **CrossPay** en [Zodl](/zcash-organizations/zodl). Gastas ZEC blindado y el destinatario recibe el pago en el activo que solicitó, mediante NEAR Intents, sin pasar por un exchange centralizado ni por KYC.

1. Obtén la dirección de pago del servicio y averigua qué activo y red espera, por ejemplo, USDC en Base
2. Abre Zodl y elige **CrossPay**
3. Introduce esa dirección, selecciona el activo que solicita el servicio e introduce el monto
4. Envía desde tu saldo blindado

Tu ZEC sale del pool blindado. El servicio ve llegar un pago normal en USDC y nunca sabe que se originó en ZEC.

> El tramo del swap es visible en la red de destino, así que el pago en USDC es tan público como cualquier otro pago en USDC. Lo que permanece privado es el lado de Zcash y el vínculo entre ambos.

<br/>

## <img src="/content-images/triangle-exclamation-7a4c4150be.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="warning icon"/> Qué se revela en cada paso

Esta es la parte que la mayoría de las guías omite.

| Qué ocurre | Qué averigua el servicio | Qué se registra en la red |
|---|---|---|
| Navegar y escribir prompts | Nada. Sin cuenta ni correo electrónico | Nada |
| Se emite una dirección de depósito | Nada | Nada |
| Pagas **desde Sapling** | La dirección de depósito que usaste | Nada. De pool blindado a pool blindado |
| Pagas **desde Ironwood** | Lo mismo | **El monto y la altura del bloque** |
| Pagas **desde una dirección transparente** | Lo mismo | El monto y tu dirección transparente |
| Cualquiera de las opciones anteriores | Tu IP, a menos que uses Tor o una VPN | No corresponde |

### Por qué importa el pool

La dirección de depósito de NanoGPT es una dirección unificada. Al decodificar una emitida en agosto de 2026, se ven exactamente dos receptores: **Sapling** y **Orchard**.

Desde que se activó la actualización [Ironwood](/zcash-tech/ironwood) el 28 de julio de 2026, Orchard solo permite gastar fondos y ya no puede recibir valor nuevo. Por tanto, **Sapling es el único receptor al que realmente puede llegar un pago**.

Así que, si tus ZEC ya están en Sapling, el pago se hace Sapling a Sapling y no se hace pública ninguna información. Pero si ya migraste a Ironwood, al pagar el valor cruza el límite entre pools y [el turnstile](/zcash-tech/the-turnstile) publica el monto y la altura del bloque, aunque el remitente y el destinatario sigan ocultos.

Las pantallas son idénticas en ambos casos. Lo más sencillo es mantener un pequeño saldo de Sapling para los pagos.

<br/>

## <img src="/content-images/icons8-cancel-7f786be3c1.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="cancel icon"/> Errores frecuentes que debes evitar

- Depositar antes de guardar un token de inicio de sesión y luego borrar las cookies
- Enviar exactamente el mínimo de transferencia y recibir un centavo menos
- Intentar retirar directamente de un exchange a una dirección `u1...`
- Dar por hecho que el pago es privado sin comprobar desde qué pool enviaste los fondos
- Pagar mediante una conexión normal cuando el objetivo era evitar que te identificaran

<br/>

## <img src="/content-images/chain-for-links-svgrepo-com-117ee0dec1.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="chain-links icon"/> Artículos relacionados

- [Ironwood](/zcash-tech/ironwood) - por qué cambió el pool donde se encuentran tus fondos
- [The Turnstile](/zcash-tech/the-turnstile) - qué se hace público cuando el valor cruza entre pools
- [Wallets](/using-zcash/wallets) - qué billeteras reciben mantenimiento
- [ZODL](/zcash-organizations/zodl) - la billetera que respalda a CrossPay

<br/>

## Siguiente paso

- [Send Money Without Linking Identity](/zcash-use-cases/send-money-without-linking-identity)

<br/>
