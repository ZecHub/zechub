# <img src="/content-images/programmer-software-engineer-coder-softw-bce5a0cb5b.svg" width="24" height="24" alt="icono de desarrollador"/> Paga servicios de IA de forma privada con ZEC protegido

<span className="inline-flex items-center gap-[6px]">
  <span className="inline-block w-[12px] h-[12px] bg-green-500 rounded-full"></span>
  Principiante - 10 min
</span>


NanoGPT acepta ZEC protegido directamente, sin cuenta ni correo electrónico, y CrossPay te permite pagar servicios que no aceptan ZEC en absoluto. Esta guía cubre ambas opciones y lo que revela cada una en la cadena.

Pagar la IA con tarjeta vincula cada mensaje que escribes con tu identidad legal, y el procesador de pagos también lo ve. Pagar desde ZEC protegido evita eso. Es para cualquiera que no quiera que una suscripción de IA esté vinculada a su nombre, para desarrolladores que pagan por inferencia sin una tarjeta corporativa y para personas en países donde fallan los pagos con tarjeta a servicios de IA.

## <img src="/content-images/icons8-lock-2f8e221321.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="icono de candado"/> ¿Por qué Zcash?

Un pago protegido oculta al remitente, al destinatario y el importe. El servicio recibe el pago, y nadie que observe la cadena puede saber quién pagó ni cuánto.

Eso solo se cumple si pagas **con** fondos protegidos. Esta página especifica cuándo se cumple y cuándo no.

<br/>

## <img src="/content-images/icons8-toolbox-9bebbb1619.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="icono de caja de herramientas"/> Qué necesitas

- ZEC en un saldo **protegido**
- Una billetera que pueda enviar a una dirección unificada. Este recorrido utiliza **la billetera Noir**, una extensión del navegador, para que todo el proceso se realice en una sola ventana. Zkool y Zodl funcionan igual
- Aproximadamente $1 para seguir los pasos

> **¿Vienes de un exchange?** La mayoría de los exchanges, incluido Binance, solo permiten retirar ZEC a direcciones **transparentes**, y no aceptan una dirección `u1...` como destino. Retira primero a tu propia dirección transparente, protege los fondos en tu billetera y luego paga desde el saldo protegido.

<br/>
## <img src="/content-images/ladder-svgrepo-com-7232bf46ed.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="icono de paso"/> Ruta 1: Paga NanoGPT directamente

[NanoGPT](https://nano-gpt.com/) te ofrece más de 200 modelos, incluidos GPT, Claude, Gemini y modelos de imágenes, y acepta ZEC de forma nativa.

### Paso 1: Ábrelo. No hace falta registrarse

Ve a nano-gpt.com y empieza a usarlo. Todas las sesiones son anónimas de forma predeterminada, y la propia aplicación lo dice: *"Ya estás usando NanoGPT de forma privada."* No tienes que crear una cuenta ni proporcionar un correo electrónico.

### Paso 2: Guarda primero un token de inicio de sesión

Antes de ingresar dinero, abre **Configuración** y crea un token de inicio de sesión; luego guárdalo en un lugar seguro.

> **Este paso protege tu dinero.** Un saldo anónimo se guarda en los datos locales de tu navegador. Si borras las cookies sin haber guardado un token, perderás el saldo y no habrá ninguna cuenta desde la que recuperarlo. Hazlo antes de depositar, no después.

### Paso 3: Añade saldo

Abre **Saldo**, elige **Personalizado** e introduce una cantidad. El mínimo es **$0.10** y el máximo es $5,000. NanoGPT te indica lo que puedes comprar: alrededor de 12 prompts de GPT 5.5 o 18 imágenes por $1.

![Pantalla de añadir saldo de NanoGPT que muestra el importe personalizado y el mínimo de diez centavos](/content-images/nanogpt-add-balance-acc74a4e6d.webp)

### Paso 4: Elige Zcash

Elige **Monedas digitales** y, luego, **Zcash** en la cuadrícula.

Recibirás un código QR, una dirección de pago y un **mínimo de transferencia** en ZEC para la cantidad que elegiste. Esa cifra se calcula en el momento en que se carga la página.

![Pantalla de depósito de Zcash de NanoGPT con el código QR, la dirección unificada y el mínimo de transferencia](/content-images/nanogpt-zec-deposit-bd1980d2f7.webp)

### Paso 5: Envía desde tu monedero

Copia la dirección en tu monedero, introduce la cantidad y envía. La comisión de red es de aproximadamente **0.00015 ZEC**.

> **Envía un poco más del mínimo.** El importe cotizado se calcula cuando se carga la página y ZEC puede cambiar antes de que se confirme tu transacción. En las pruebas, enviar exactamente el mínimo acreditó **$0.99** en lugar de $1.00. Enviar un poco más acreditó $1.17 por los mismos $1 nominales, porque NanoGPT acredita lo que realmente envías.

![Pantalla de envío de Noir Wallet con la dirección de NanoGPT pegada y la comisión de red mostrada](/content-images/noir-send-6380a5f4ef.webp)

### Paso 6: Espera unos 30 segundos

Tu monedero mostrará la transacción como pendiente y, luego, como confirmada. NanoGPT acredita el saldo con la **primera confirmación**, así que no tienes que esperar a que se completen las tres.

![Confirmación de la billetera que muestra el importe enviado y el hash de la transacción](/content-images/noir-sent-2d476e94b9.webp)

El saldo aparecerá y podrás gastarlo de inmediato.

![Página de saldo de NanoGPT que muestra el importe acreditado y el historial de depósitos](/content-images/nanogpt-balance-0b0c0c86ba.webp)

<br/>
## <img src="/content-images/send-svgrepo-com-b62f643de0.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="icono de envío"/> Ruta 2: Servicios que no aceptan ZEC

La mayoría de los servicios de IA no aceptan ZEC. **Venice.ai** y **OpenRouter** aceptan USDC en su lugar, y OpenRouter te permite elegir en qué cadena se liquida el pago.

Para esos servicios, usa **CrossPay** en [Zodl](/zcash-organizations/zodl). Gastas ZEC de forma protegida y se paga al destinatario en el activo que solicitó, mediante NEAR Intents, sin un exchange centralizado y sin KYC.

1. Obtén la dirección de pago del servicio, así como el activo y la cadena que espera, por ejemplo USDC en Base
2. Abre Zodl y elige **CrossPay**
3. Introduce esa dirección, selecciona el activo que quiere el servicio e introduce el importe
4. Envía desde tu saldo protegido

Tu ZEC sale del pool protegido. El servicio recibe un pago normal en USDC y nunca se entera de que se originó como ZEC.

> El tramo del intercambio es visible en la cadena de destino, así que el pago en USDC en sí es tan público como cualquier otro pago en USDC. Lo que se mantiene privado es el lado de Zcash y el vínculo entre ambos.

<br/>

## <img src="/content-images/triangle-exclamation-7a4c4150be.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="icono de advertencia"/> Qué se revela en cada paso

Esta es la parte que la mayoría de las guías omiten.

| Qué sucede | Qué aprende el servicio | Qué se registra en la cadena |
|---|---|---|
| Navegar y enviar consultas | Nada. Sin cuenta ni correo electrónico | Nada |
| Se emite una dirección de depósito | Nada | Nada |
| Pagas **desde Sapling** | La dirección de depósito que usaste | Nada. De protegido a protegido |
| Pagas **desde Ironwood** | Lo mismo | **El importe y la altura del bloque** |
| Pagas **desde una dirección transparente** | Lo mismo | El importe y tu dirección t |
| Cualquiera de los casos anteriores | Tu IP, a menos que uses Tor o una VPN | No aplicable |

### Por qué importa el pool

La dirección de depósito de NanoGPT es una dirección unificada. Al decodificar una emitida en agosto de 2026 se muestran exactamente dos receptores: **Sapling** y **Orchard**.

Desde que la actualización [Ironwood](/zcash-tech/ironwood) se activó el 28 de julio de 2026, Orchard solo permite gastar y no puede entrar nuevo valor en él. Por lo tanto, **Sapling es el único receptor en el que realmente puede recibirse un pago**.

Así que, si tu ZEC ya está en Sapling, el pago es Sapling a Sapling y nada de lo relacionado con él es público. Pero si migraste a Ironwood, al pagar se transfiere valor entre pools, y [el torniquete](/zcash-tech/the-turnstile) publica el importe y la altura, aunque el remitente y el destinatario sigan ocultos.

Las pantallas se ven idénticas en ambos casos. Mantener un pequeño saldo de Sapling para los pagos es la solución más sencilla.

<br/>
## <img src="/content-images/icons8-cancel-7f786be3c1.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="icono de cancelar"/> Errores comunes que se deben evitar

- Depositar antes de guardar un token de inicio de sesión y luego borrar las cookies
- Enviar exactamente el mínimo de transferencia y quedarse corto por un centavo
- Intentar retirar directamente de un exchange a una dirección `u1...`
- Suponer que el pago es privado sin comprobar desde qué pool gastaste
- Pagar mediante una conexión normal cuando el objetivo era no ser identificado

<br/>

## <img src="/content-images/chain-for-links-svgrepo-com-117ee0dec1.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="icono de enlaces de cadena"/> Relacionado

- [Ironwood](/zcash-tech/ironwood) - por qué cambió el pool donde están tus fondos
- [El torniquete](/zcash-tech/the-turnstile) - qué se hace público cuando el valor pasa de un pool a otro
- [Billeteras](/using-zcash/wallets) - qué wallets se mantienen
- [ZODL](/zcash-organizations/zodl) - la wallet detrás de CrossPay

<br/>

## Siguiente paso

- [Enviar dinero sin vincular tu identidad](/zcash-use-cases/send-money-without-linking-identity)

<br/>