<a href="https://github.com/zechub/zechub/edit/main/site/Start_Here/New_User_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Guía para nuevos usuarios


¿Acabas de conocer Zcash? Esta guía te lleva desde cero hasta tu primer pago privado. Está escrita para quienes nunca han tenido ZEC, y cada paso enlaza a una página más detallada para cuando quieras saber más.

## El recorrido de un vistazo

<div className="hidden md:block">

| Step | What you do | Why it matters |
| --- | --- | --- |
| 1. Buy ZEC | Get ZEC from an exchange or swap service | You need the coin to use the network |
| 2. Set up a wallet | Install a shielded wallet and back up its seed phrase | You hold the keys, not the exchange |
| 3. Withdraw | Send your ZEC from the exchange to your wallet | Your coins are now under your control |
| 4. Send a payment | Make a small shielded transaction | You confirm that everything works |
| 5. Join the community | Ask questions on the forum or Discord | You get help from other users |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**1. Buy ZEC**

Get ZEC from an exchange or swap service

*Why it matters:* You need the coin to use the network

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**2. Set up a wallet**

Install a shielded wallet and back up its seed phrase

*Why it matters:* You hold the keys, not the exchange

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**3. Withdraw**

Send your ZEC from the exchange to your wallet

*Why it matters:* Your coins are now under your control

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**4. Send a payment**

Make a small shielded transaction

*Why it matters:* You confirm that everything works

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**5. Join the community**

Ask questions on the forum or Discord

*Why it matters:* You get help from other users

</div>

</div>

No necesitas comprar un ZEC entero. ZEC es divisible, así que puedes empezar con una fracción.

## 1. Comprar ZEC

Para usar la red Zcash necesitas su moneda, ZEC. Elige un exchange de [lista de exchanges](/using-zcash/custodial-exchanges) o consulta [Comprar ZEC](/using-zcash/buying-zec) para conocer servicios de intercambio y otras formas de conseguirla.

Los países admitidos, las comisiones y las opciones de retiro varían según el servicio y cambian con el tiempo, así que consulta el sitio del propio servicio antes de comprar. Empieza con una cantidad pequeña.

## 2. Configurar una billetera

Un exchange guarda tus monedas por ti. Una billetera que controlas las guarda tú, por eso la gente dice: «si no tienes tus claves, no son tus monedas». [artículo de Ledger](https://www.ledger.com/academy/not-your-keys-not-your-coins-why-it-matters) explica esta idea.

Elige una **billetera blindada**, porque las billeteras blindadas te dan la privacidad que hace diferente a ZEC. La página [Monederos](/using-zcash/wallets) las compara por dispositivo, funciones y estado. Estas son buenas opciones para empezar:

![móvil](/content-images/8b7618f5-dec6-4e6b-9804-db75be5c1e2f-14fa53d3bd.webp)

Este video presenta las billeteras blindadas:

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/6IIRRZ17Q74"
    title="Zcash Shielded Wallets Explained"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

### Hacer una copia de seguridad de tu frase semilla

Cuando la billetera te pida hacer una copia de seguridad de la **frase semilla**, escríbela en papel y guárdala sin conexión.

- Cualquiera que tenga la frase puede quedarse con tus fondos, y nadie puede recuperarla por ti.
- No la compartas nunca ni la guardes como captura de pantalla o en una nota en la nube.
- Comprueba que la frase que anotaste sea correcta antes de ingresar dinero en la billetera.

## 3. Retirar ZEC a tu billetera

Abre tu billetera, copia la dirección de recepción y pégala en el formulario de retiro del exchange. Comprueba los primeros y los últimos caracteres de la dirección antes de confirmar.

La dirección que uses determina la privacidad del retiro:

<div className="hidden md:block">

| Address | What it is | What to do |
| --- | --- | --- |
| Shielded or unified | Hides the receiver and the amount on-chain | Use it whenever the exchange accepts it |
| Transparent | Public, like a Bitcoin address | Use it only if the exchange requires it, then shield the funds from inside your wallet after they arrive |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Shielded or unified**

Hides the receiver and the amount on-chain

*What to do:* Use it whenever the exchange accepts it

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Transparent**

Public, like a Bitcoin address

*What to do:* Use it only if the exchange requires it, then shield the funds from inside your wallet after they arrive

</div>

</div>

Empieza con un retiro pequeño, espera a que llegue y luego envía el resto.

Este video muestra los pasos. Usa el nombre anterior de la billetera, Zashi, que ahora se llama ZODL.

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/Avweu5V9QRc"
    title="Coinbase + Zashi: Buy Zcash & Shield Instantly"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

## 4. Enviar una transacción blindada

Una vez que ZEC esté en tu billetera, puedes enviar un pago blindado. Una transacción blindada oculta quién envía, quién recibe y el monto. Empieza con una cantidad pequeña de prueba, confirma que llegó y luego envía cantidades mayores. La página [Transacciones](/using-zcash/transactions) explica cómo funcionan los envíos y las recepciones.

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/tEfQaYPV0UE"
    title="Useful Tips when using Zcash"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

## 5. Unirse a la comunidad

En [Foro de la comunidad de Zcash](https://forum.zcashcommunity.com/), la comunidad conversa sobre todo lo relacionado con Zcash, y también hay un [Servidor de Discord](https://discord.gg/zcash). Las conversaciones pueden volverse técnicas, pero las personas recién llegadas son bienvenidas y pueden hacer preguntas.

## Errores frecuentes

- **Dejar ZEC en el exchange.** El exchange tiene las claves. Retira los fondos a tu propia billetera.
- **Perder la frase semilla.** No hay forma de recuperarla sin ella. No la compartas ni la guardes como captura de pantalla.
- **Enviar un pago grande la primera vez.** Envía primero una cantidad pequeña y confirma que llegó.
- **Enviar por accidente a una dirección transparente.** Los pagos transparentes son públicos. Usa una dirección blindada o unificada cuando quieras privacidad.
- **Dejar fondos en una dirección transparente.** Protégelos en cuanto lleguen.

## Qué aprender después

- [Conceptos básicos de Zcash](/start-here/what-is-zec-and-zcash): qué son ZEC y Zcash antes de empezar
- [Pools protegidos](/using-zcash/shielded-pools): por qué importan las transacciones blindadas
- [Direcciones unificadas](/zcash-tech/unified-addresses): una dirección para varios tipos de receptores
- [Claves de visualización](/zcash-tech/viewing-keys): compartir el historial de transacciones sin renunciar al control de los fondos

## Páginas relacionadas

- [Comprar ZEC](/using-zcash/buying-zec): formas de adquirir ZEC
- [Billeteras](/using-zcash/wallets): comparar todas las billeteras Zcash según sus funciones y plataforma
- [Transacciones](/using-zcash/transactions): cómo enviar y recibir ZEC de forma privada