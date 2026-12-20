# MetaMask Zcash Snap Guía de integración

Usa ZEC privados y blindados desde MetaMask. Zcash Snap, desarrollado por ChainSafe, auditado por Hacken e incluido en el directorio oficial de Snaps de MetaMask, añade cuentas Zcash a tu billetera actual. No necesitas ningún software Zcash aparte.

<div>
<iframe src="https://www.youtube.com/embed/UJh9Ilkohdw" title="Cómo usar ZEC en Metamask"></iframe>
</div>

## Antes de empezar

- **MetaMask en un ordenador.** La extensión para Chrome, Edge o Firefox, con la [última versión](https://chromewebstore.google.com/detail/metamask/nkbihfbeogaeaoehlefnkodbefgpgknn?hl=en), para que sea compatible con Snaps.
- **Una frase de recuperación de la que tengas una copia de seguridad.** Snap deriva tus claves Zcash de tu cuenta MetaMask.
- **Una conexión estable.** La billetera necesita sincronizarse con la red Zcash.
- **Fondos.** ETH para intercambiar por ZEC, o ZEC retirados de un exchange.

> **Protege tu frase de recuperación.** Esta controla tanto tus ETH como tus ZEC.

## 1. Instala Zcash Snap

1. Abre el directorio de Snaps de [MetaMask](https://snaps.metamask.io/snap/npm/chainsafe/webzjs-zcash-snap/).
2. Busca **Zcash Shielded Wallet** (también aparece como **WebZjs Zcash Snap**), publicado por ChainSafe.
3. Haz clic en **Añadir a MetaMask**.
4. Revisa y aprueba los permisos: **Gestionar cuentas Zcash** y **Almacenar datos en tu dispositivo**.

![Installing the Zcash Snap from the MetaMask Snaps Directory](/content-images/Hy5MSG2Oex-42d0c5b346.webp)

## 2. Añade la red (opcional)

Añadir una red es opcional. Proporciona a MetaMask los detalles de la red y enlaces a exploradores. En MetaMask, selecciona **Añadir red** e introduce los valores siguientes.

**BNB Smart Chain**

| Campo | Valor |
| --- | --- |
| Nombre | BNB Smart Chain |
| URL de RPC | `https://bsc-dataseed.binance.org` |
| ID de la red | 56 |
| Símbolo | BNB |
| Explorador de bloques | `https://bscscan.com` |

![Adding a custom network in MetaMask](/content-images/S1hq7f2Oel-e1ca8b9044.webp)

**Zcash Mainnet**

| Campo | Valor |
| --- | --- |
| Nombre | Zcash Mainnet |
| URL de RPC | `https://zjs.zec.rocks` |
| Símbolo | ZEC |

`https://zjs.zec.rocks` es un servidor lightwalletd compatible con WebZjs (gRPC-web), gestionado por zec.rocks (@emersonian). Para testnet, usa `https://zjs.zec.rocks/testnet`. Si alojas tú mismo la billetera web WebZjs, establece este valor como `LIGHTWALLETD_PROXY`.

## 3. Conéctate a la billetera WebZjs

1. Ve a [webzjs.chainsafe.dev](https://webzjs.chainsafe.dev).
2. Haz clic en **Conectar MetaMask Snap**.

![WebZjs wallet connection screen](/content-images/Sk8nSz3dgl-98ce36cc67.webp)

3. Aprueba la conexión en MetaMask.
4. Revisa el resumen de tu cuenta, donde aparecen tu dirección unificada y tu dirección transparente.
5. Espera a que termine la sincronización antes de usar la billetera.

![Account summary with Unified and Transparent addresses](/content-images/r17c_Mhdel-f4963826d5.webp)

## 4. Añade fondos a tu billetera

- **Intercambia ETH por ZEC.** Usa un servicio como LeoDex y envía los ZEC a tu dirección blindada.
- **Retira fondos de un exchange.** Envía los ZEC que compraste a tu dirección blindada de WebZjs.

![Swapping ETH for ZEC with LeoDex](/content-images/HyLQ0G2ugg-8d82ef24f6.webp)

> **Mantén la privacidad.** Usa tu dirección blindada para disfrutar de privacidad total.

## 5. Envía y recibe ZEC

1. En WebZjs, abre **Transferir saldo**.
2. Introduce la **dirección blindada del destinatario** y el **importe**.

![Transfer Balance screen in WebZjs](/content-images/rkvcFfhdex-bd55d079eb.webp)

3. Confirma la transacción firmándola en MetaMask.

Los fondos recibidos aparecerán en WebZjs una vez confirmada la transacción.

## 6. Verifica y soluciona problemas

MetaMask no muestra ZEC directamente, así que consulta **WebZjs** para ver tu saldo actualizado. Si algo sale mal:

- Confirma que instalaste el ChainSafe Snap oficial.
- Comprueba que la configuración de red sea correcta.
- Comprueba que el formato de la dirección sea correcto.
- Si es necesario, vuelve a conectarte con **Conectar Snap**.

> **Consejo de seguridad.** Instala únicamente el ChainSafe Snap auditado y revisa sus permisos antes de aprobarlos.

## 7. Comprueba los componentes de tu dirección

1. Abre la sección **Recibir**. Tu dirección unificada aparece de forma predeterminada.
2. Cópiala y pégala en la barra de búsqueda de [ZecBlock](https://zecblock.com).
3. El explorador muestra todos los componentes de la dirección unificada: las direcciones **Orchard**, **Sapling** y **transparentes**.

![Unified Address components in the block explorer](/content-images/SyPR2f2_gg-3907c5bf58.webp)

## Información útil

- Las pruebas blindadas pueden tardar un poco. WebAssembly realiza el cálculo en tu navegador.
- Recuperar la billetera es sencillo: instala MetaMask y Snap, e importa tu frase semilla actual.
- Snap usa direcciones ZEC blindadas de forma predeterminada. Las direcciones transparentes no son su prioridad.
- Usa [zecblock.com](https://zecblock.com) para confirmar transacciones.
