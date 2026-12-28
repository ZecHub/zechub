<a href="https://github.com/zechub/zechub/edit/main/site/Start_Here/Self_Custody_Explained_Simply.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Editar página"/>
</a>

# Autocustodia, explicada de forma sencilla

## En resumen

- **Autocustodia** significa que tienes las claves de tu ZEC, sin que haya un exchange ni una empresa de por medio.
- Tu **frase semilla**, que suele tener 24 palabras, *es* tu billetera. Tu teléfono es solo una ventana para acceder a ella.
- Anota dos cosas: la **frase semilla** y la **altura del bloque de cumpleaños** de la billetera. Guarda ambas sin conexión.
- Nadie puede restablecer tu frase semilla. Si la pierdes y también pierdes el dispositivo, los fondos desaparecen. Si otra persona la consigue, los fondos pasan a ser suyos.
- La autocustodia por sí sola no hace que ZEC sea privada. Elige una billetera que **admita ZEC blindados**.

---

## Para quién es esta guía

- Cualquier persona que vaya a sacar ZEC de un exchange por primera vez
- Quienes acaban de empezar a usar una billetera, han visto 24 palabras y les han dicho que hagan una copia de seguridad
- Quienes estén eligiendo entre una billetera para el teléfono, una hardware wallet o dejar los fondos en un exchange

<br/>

## ¿Quién tiene las claves?

A principios de 2019, 115.000 personas descubrieron que sus criptomonedas no eran realmente suyas.

Gerald Cotten, fundador de QuadrigaCX, había muerto en India. Según se informó, era la única persona que podía acceder a las billeteras frías del exchange. Cuando los clientes intentaron retirar su dinero, surgió un problema: nadie más podía acceder a ellas.

Se adeudaban aproximadamente 250 millones de dólares canadienses. Finalmente, se descubrió que las billeteras estaban vacías y que los fondos se habían retirado meses antes de su muerte.

Lo más inquietante no fue solo que un exchange hubiera quebrado, sino que miles de personas habían confiado en otra persona para que guardara las claves de su dinero.

Zcash pasó diez años asegurándose de que nadie pudiera ver tu dinero. Nada de eso importa si otra persona lo controla.

<br/>

## Qué significa la autocustodia

Cuando tus ZEC están en un exchange, el exchange tiene las claves. Tú tienes un saldo en una cuenta y una promesa. Si el exchange bloquea los retiros, sufre un hackeo o cierra, tu acceso depende de ellos.

Con la autocustodia, las claves están en una billetera que controlas. Nadie puede congelar tus fondos ni bloquear un pago.

También importa para la privacidad. Los saldos de los exchanges suelen ser transparentes y estar vinculados a tu identidad, así que la privacidad blindada solo empieza cuando tus ZEC están en una billetera blindada que controlas. Consulta [Zcash blindado, explicado de forma sencilla](/start-here/shielded-zcash-explained-simply).

La contrapartida es la responsabilidad. Si no hay una empresa de por medio, no existe un botón para «olvidé mi contraseña».

<br/>

## Elige tu contrapartida

Cualquier forma de guardar ZEC puede fallar. Antes de elegir, infórmate sobre cómo puede fallar cada una.

| Opción | Ventajas | Desventajas |
|---|---|---|
| **Exchange** (custodial) | Fácil de comprar y vender. Permite restablecer contraseñas y ofrece asistencia | No es autocustodia. El exchange puede congelar, perder o usar indebidamente los fondos. Suelen ser transparentes y estar vinculados a tu identidad |
| **Hot wallet** (phone or computer app) | Gratis y rápida de configurar. Adecuada para pagos blindados cotidianos | Su seguridad depende de la del dispositivo. El malware, un robo o perder el teléfono sin tener una copia de seguridad pueden hacerte perderlo todo |
| **Hardware wallet** (cold) | Las claves nunca pasan por un dispositivo conectado a internet. Adecuada para ahorros mayores | Cuesta dinero. Requiere pasos de configuración adicionales. Muchos modelos solo admiten ZEC transparentes |

Con la autocustodia, los problemas más comunes son perder la frase semilla, que alguien la robe y caer en un sitio de phishing que te pide «verificar» tus palabras. Todo lo que sigue trata de evitar esos tres problemas.

<br/>

## Tu frase semilla es tu billetera

Al crear una billetera, verás una **frase semilla**, también llamada frase de recuperación. En la mayoría de las billeteras Zcash, tiene 24 palabras, aunque algunas usan 12. Todas las claves y direcciones de tu billetera se derivan de esas palabras.

Por eso, tu teléfono no es realmente la billetera. Si se rompe, instalas una billetera en un dispositivo nuevo, introduces las mismas palabras y recuperas tus fondos. Si otra persona introduce tus palabras, se queda con tus fondos.

Para saber cómo se convierten las palabras en claves, lee [Frases semilla mnemotécnicas](/zero-to-zero-knowledge/mnemonic-seed-phrases).

<br/>

## Qué debes anotar

| Anota | Por qué |
|---|---|
| **La frase semilla**, en orden y escrita exactamente | Restaura tus fondos en cualquier billetera compatible |
| **La altura del bloque de cumpleaños**, es decir, la altura del bloque en el que se creó la billetera | Indica a la billetera restaurada desde dónde empezar a escanear. Sin ella, la restauración puede tardar mucho más |
| **Qué aplicación de billetera usaste** | Es útil si necesitas restaurarla con la misma aplicación o si la billetera requiere un procedimiento especial de recuperación |

Las billeteras Zcash tienen que escanear la blockchain para encontrar tus pagos blindados; por eso importa la altura del bloque de cumpleaños. Muchas billeteras la muestran junto a la frase semilla. Si no la tienes, usar una estimación anterior es más lento, pero más seguro que calcular una altura demasiado reciente.

<br/>

## Cómo hacer una copia de seguridad

**Haz lo siguiente:**

- Escríbela a mano en papel o grábala en metal.
- Guarda copias en **dos lugares seguros separados**, para que un incendio, una inundación o una mudanza no las afecten a ambas.
- Comprueba cada palabra cuando la billetera te pida confirmarlas.
- Si quieres probar la copia de seguridad, restáurala en un dispositivo en el que ya confíes y hazlo solo mientras la billetera tenga una cantidad pequeña.

**No hagas lo siguiente:**

- No le saques fotos ni capturas de pantalla.
- No la guardes en notas en la nube, correo electrónico, aplicaciones de chat ni documentos en tu computadora.
- No la introduzcas en ningún sitio web, formulario o «validador de billeteras».
- No la compartas con nadie. El personal de asistencia, los moderadores y los desarrolladores legítimos **nunca** te la pedirán. Cualquier solicitud de tu frase semilla es una estafa.
- No omitas la altura del bloque de cumpleaños. La restauración seguirá funcionando, pero puede tardar mucho más.

<br/>

## Qué billeteras blindadas son compatibles con hardware

No todas las billeteras pueden guardar ZEC blindados, y esto es especialmente importante con las hardware wallets. A diciembre de 2026, la lista de billeteras de ZecHub [](/using-zcash/wallets) muestra que Trezor y SafePal, así como aplicaciones multicriptomoneda como Trust Wallet, Exodus y Coinomi, solo admiten ZEC transparentes. Keystone admite ZEC blindados cuando se vincula con una billetera blindada como Zodl, y Ledger los admite mediante Ledger Wallet Desktop. La compatibilidad cambia, así que revisa la línea **Pools** de la lista de billeteras antes de elegir y busca **Ironwood**.

Para configurar una hardware wallet, consulta [Keystone con Zodl](/guides/keystone-zashi), [Ledger ZEC blindados](/guides/ledger-shielded-zec) y [Firma fría blindada](/zcash-tech/shielded-cold-signing).

<br/>

## Qué no cubre una copia de seguridad

- **Una clave de visualización no es una copia de seguridad.** Permite ver tu saldo y tu historial, pero no gastar fondos. Consulta [Claves de visualización](/zcash-tech/viewing-keys).
- **Las billeteras antiguas pueden requerir un procedimiento especial de recuperación.** Esto incluye archivos `wallet.dat` y configuraciones antiguas de Sprout o Sapling. Consulta [Recuperar fondos](/using-zcash/recovering-funds).

<br/>

## Si algo sale mal

- **Perdiste el teléfono o se rompió:** instala una billetera en un dispositivo nuevo, restáurala con tu frase semilla e introduce la altura del bloque de cumpleaños. Si alguien pudo acceder al teléfono antiguo, mueve tus fondos a una billetera completamente nueva con una frase semilla nueva.
- **Es posible que alguien haya visto o copiado tu frase semilla:** considérala robada. Crea de inmediato una billetera nueva con una frase semilla nueva y mueve todos tus fondos a ella.
- **Perdiste la frase semilla, pero aún tienes el teléfono:** abre la billetera y vuelve a anotar la frase semilla ahora, mientras todavía puedes hacerlo. Si la aplicación no te la muestra, crea una billetera nueva, haz una copia de seguridad como corresponde y mueve tus fondos allí.
- **Perdiste ambas cosas:** nadie puede recuperar los fondos.

<br/>

## Ponlo en práctica

1. Elige una billetera autocustodiada de la [](/using-zcash/wallets) que admita Ironwood.
2. Anota a mano la frase semilla y la altura del bloque de cumpleaños, y guarda dos copias en lugares separados.
3. Envía primero una cantidad pequeña y luego saca el resto de tus ZEC del exchange y envíalo a tu dirección blindada.

<br/>

## Recursos

- [NPR: Misterio cripto: las billeteras de Quadriga están vacías y se duda del destino de 137 millones de dólares (marzo de 2019)](https://www.npr.org/2019/03/06/700651500/crypto-mystery-quadrigas-wallets-are-empty-putting-fate-of-137-million-in-doubt)
- [CBC News: la muerte del fundador de QuadrigaCX y los fondos desaparecidos (febrero de 2019)](https://www.cbc.ca/1.5002955)
- [Wikipedia: QuadrigaCX](https://en.wikipedia.org/wiki/QuadrigaCX)

<br/>

## Páginas relacionadas

- [Zcash blindado, explicado de forma sencilla](/start-here/shielded-zcash-explained-simply)
- [Billeteras](/using-zcash/wallets)
- [Frases semilla mnemotécnicas](/zero-to-zero-knowledge/mnemonic-seed-phrases)
- [Recuperar fondos](/using-zcash/recovering-funds)
- [Claves de visualización](/zcash-tech/viewing-keys)
- [Firma fría blindada](/zcash-tech/shielded-cold-signing)
