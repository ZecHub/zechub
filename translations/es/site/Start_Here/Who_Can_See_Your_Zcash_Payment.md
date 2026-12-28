<a href="https://github.com/zechub/zechub/edit/main/site/Start_Here/Who_Can_See_Your_Zcash_Payment.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# ¿Quién puede ver tu Zcash Payment?

## Lo primero que debes entender

En la mayoría de las cadenas de bloques no hay ninguna elección que hacer. Todo lo que envías es público para siempre, para cualquiera que lo mire.

Zcash te ofrece una opción. Esa elección se toma dos veces: **una cuando eliges a qué dirección enviar los fondos y otra cuando decides quién recibe una clave para leer tu historial.**

La imagen de abajo muestra ambas.

![Tipos de claves de Zcash y qué puede ver un explorador de bloques en cada una de las cuatro rutas de transacción](/content-images/who-can-see-your-zcash-payment-04d41ac960.webp)

---

## Primera elección: qué dirección

Cada Zcash payment se mueve entre dos direcciones, y cada una puede ser transparente o protegida. Eso da lugar a cuatro rutas, y cada una revela una cantidad distinta de información.

<div className="hidden md:block">

| From | To | Sender | Receiver | Amount |
| --- | --- | --- | --- | --- |
| Transparent | Transparent | Public | Public | Public |
| Transparent | Shielded | Public | Hidden | Public |
| Shielded | Transparent | Hidden | Public | Public |
| Shielded | Shielded | Hidden | Hidden | Hidden |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Transparent to Transparent**

Sender: Public

Receiver: Public

Amount: Public

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Transparent to Shielded**

Sender: Public

Receiver: Hidden

Amount: Public

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Shielded to Transparent**

Sender: Hidden

Receiver: Public

Amount: Public

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Shielded to Shielded**

Sender: Hidden

Receiver: Hidden

Amount: Hidden

</div>

</div>

La comisión es pública en todos los casos.

El patrón es más sencillo de lo que parece: **todo lo que toca una dirección transparente se vuelve público.** Un pago que permanece dentro del pool protegido durante todo el recorrido no revela nada, salvo la comisión.

Esto es especialmente importante cuando retiras fondos de una plataforma de intercambio. Muchas plataformas solo envían fondos a direcciones transparentes, por lo que el retiro es público. Protege los fondos tú mismo en cuanto lleguen, antes de gastarlos.

Para ver en más detalle qué lee exactamente un explorador, consulta [Qué puede ver un explorador de bloques](/zcash-tech/what-a-block-explorer-can-see).

---

## Segunda elección: quién recibe una clave

Una privacidad que nunca puedes revelar no sirve. A veces necesitas demostrar algo a un contable, un auditor o una oficina tributaria. Zcash se encarga de esto sin pedirte que renuncies al control.

<div className="hidden md:block">

| Key | What it can do | Who gets it |
| --- | --- | --- |
| **Spending key** | Sees everything and moves funds. This is the money. | Nobody. It stays with you and is never shared, for any reason. |
| **Full Viewing Key** | Read-only. Shows incoming and outgoing activity and balances, but cannot spend a single zatoshi. | An auditor or accountant. |
| **Incoming Viewing Key** | Narrower still: shows only payments arriving. | An exchange or a merchant that needs to confirm a deposit landed, while the spending key stays on hardware that never touches the internet. |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Spending key**

Sees everything and moves funds. This is the money.

*Who gets it:* Nobody. It stays with you and is never shared, for any reason.

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Full Viewing Key**

Read-only. Shows incoming and outgoing activity and balances, but cannot spend a single zatoshi.

*Who gets it:* An auditor or accountant.

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Incoming Viewing Key**

Narrower still: shows only payments arriving.

*Who gets it:* An exchange or a merchant that needs to confirm a deposit landed, while the spending key stays on hardware that never touches the internet.

</div>

</div>

El orden importa. Comparte la clave más limitada que cumpla la función, no la más amplia que tengas.

---

## Lo que suelen pasar por alto los principiantes

**Una clave de visualización no se puede revocar.** No hay ningún botón para «deshacer la compartición». Una vez que alguien la tiene, puede leer esa dirección mientras exista. Si necesitas retirar el acceso, mueve tus fondos a una dirección nueva.

**Las comisiones son públicas incluso en un pago completamente protegido.** El importe está oculto; la comisión, no.

**Lo público es permanente.** Todo lo que la cadena muestra hoy, lo seguirá mostrando dentro de veinte años. No puedes decidir proteger un pago *después* de haberlo enviado.

---

## Ponlo en práctica

- Usa una cartera que proteja los fondos de forma predeterminada, como [ZODL](https://zodl.com) o [Zingo!](https://www.zingolabs.org/).
- Protege los fondos en cuanto lleguen de una plataforma de intercambio, antes de gastarlos.
- Envía fondos a direcciones protegidas siempre que el destinatario admita una.
- Antes de compartir una clave de visualización, pregúntate cuál es la clave más limitada que responde a la pregunta que te están haciendo.

---

## Recursos

- [Explicación de las claves de visualización (Electric Coin Company)](https://electriccoin.co/blog/explaining-viewing-keys/)
- [Divulgación selectiva y claves de visualización (Electric Coin Company)](https://electriccoin.co/blog/viewing-keys-selective-disclosure/)
- [ZIP 310: Claves de visualización](https://zips.z.cash/zip-0310)
- [Cómo funciona la tecnología de Zcash](https://z.cash/technology/)

## Páginas relacionadas

- [Conceptos básicos de Zcash](/start-here/what-is-zec-and-zcash)
- [Guía para nuevos usuarios de Zcash](/start-here/new-user-guide)
- [Lo que puede ver un explorador de bloques](/zcash-tech/what-a-block-explorer-can-see)
- [Claves de visualización](/zcash-tech/viewing-keys)
- [Transacciones](/using-zcash/transactions)

---

*Si quieres añadir sugerencias o proponer cambios a esta página wiki, visita [Repositorio de ZecHub en GitHub](https://github.com/ZecHub/zechub) y envía una solicitud de incorporación de cambios.*