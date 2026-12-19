# MetaMask Zcash Snap Guía de integración

Usa ZEC privadas y protegidas desde MetaMask. Zcash Snap, desarrollado por ChainSafe, auditado por Hacken e incluido en el directorio oficial de MetaMask Snaps, añade cuentas Zcash a tu cartera actual. No necesitas ningún software Zcash independiente.

<div>
<iframe src="https://www.youtube.com/embed/UJh9Ilkohdw" title="How to use ZEC on Metamask"></iframe>
</div>

## Antes de empezar

- **MetaMask en el escritorio.** La extensión para Chrome, Edge o Firefox, con [última versión](https://chromewebstore.google.com/detail/metamask/nkbihfbeogaeaoehlefnkodbefgpgknn?hl=en) para admitir Snaps.
- **Una frase de recuperación respaldada.** Snap deriva tus claves Zcash de tu cuenta MetaMask.
- **Una conexión estable.** La cartera necesita sincronizarse con la red Zcash.
- **Fondos.** ETH para intercambiar por ZEC, o ZEC retirados de un exchange.

> **Protege tu frase de recuperación.** Controla tanto tus ETH como tus ZEC.

## 1. Instala Zcash Snap

1. Abre [Directorio de Snaps de MetaMask](https://snaps.metamask.io/snap/npm/chainsafe/webzjs-zcash-snap/).
2. Busca **Cartera protegida de Zcash** (también incluida como **WebZjs Zcash Snap**), publicada por ChainSafe.
3. Haz clic en **Añadir a MetaMask**.
4. Revisa y aprueba los permisos: **Gestionar cuentas Zcash** y **Almacenar datos en tu dispositivo**.

![Instalación del Snap de Zcash desde el directorio de Snaps de MetaMask](/content-images/Hy5MSG2Oex-42d0c5b346.webp)

## 2. Añade la red (opcional)

Añadir una red es opcional. Proporciona a MetaMask los detalles de la red y enlaces a exploradores. En MetaMask, elige **Añadir red** e introduce los valores siguientes.

**BNB Smart Chain**

| Campo | Valor |
| --- | --- |
| Nombre | BNB Smart Chain |
| URL de RPC | `https://bsc-dataseed.binance.org` |
| ID de cadena | 56 |
| Símbolo | BNB |
| Explorador de bloques | `https://bscscan.com` |

![Añadir una red personalizada en MetaMask](/content-images/S1hq7f2Oel-e1ca8b9044.webp)

**Red principal de Zcash**

| Campo | Valor |
| --- | --- |
| Nombre | Red principal de Zcash |
| URL de RPC | `https://zjs.zec.rocks` |
| Símbolo | ZEC |

`https://zjs.zec.rocks` es un servidor lightwalletd compatible con WebZjs (gRPC-web), operado por zec.rocks (@emersonian). Para la red de pruebas, usa `https://zjs.zec.rocks/testnet`. Si alojas tú mismo la cartera web WebZjs, establece este valor como `LIGHTWALLETD_PROXY`.

## 3. Conéctate a la cartera WebZjs

1. Ve a [webzjs.chainsafe.dev](https://webzjs.chainsafe.dev).
2. Haz clic en **Conectar MetaMask Snap**.

![Pantalla de conexión de la billetera WebZjs](/content-images/Sk8nSz3dgl-98ce36cc67.webp)

3. Aprueba la conexión en MetaMask.
4. Revisa el resumen de tu cuenta, que muestra tu dirección unificada y tu dirección transparente.
5. Espera a que termine la sincronización antes de usar la cartera.

![Resumen de la cuenta con direcciones unificadas y transparentes](/content-images/r17c_Mhdel-f4963826d5.webp)

## 4. Añade fondos a tu cartera

- **Intercambia ETH por ZEC.** Usa un servicio como LeoDex y envía los ZEC a tu dirección protegida.
- **Retira fondos de un exchange.** Envía los ZEC que compraste a tu dirección protegida de WebZjs.

![Intercambiar ETH por ZEC con LeoDex](/content-images/HyLQ0G2ugg-8d82ef24f6.webp)

> **Mantén la protección.** Usa tu dirección protegida para disfrutar de plena privacidad.

## 5. Envía y recibe ZEC

1. En WebZjs, abre **Transferir saldo**.
2. Introduce la **dirección protegida del destinatario** y el **importe**.

![Pantalla de transferencia de saldo en WebZjs](/content-images/rkvcFfhdex-bd55d079eb.webp)

3. Confirma la transacción firmándola en MetaMask.

Los fondos recibidos aparecerán en WebZjs una vez confirmada la transacción.

## 6. Verifica y soluciona problemas

MetaMask no incluye ZEC directamente, así que consulta **WebZjs** para ver tu saldo actualizado. Si algo sale mal:

- Confirma que instalaste la extensión oficial de ChainSafe Snap.
- Comprueba que la configuración de red sea correcta.
- Comprueba que el formato de la dirección sea correcto.
- Vuelve a conectarte con **Conectar Snap** si es necesario.

> **Consejo de seguridad.** Instala únicamente la extensión auditada de ChainSafe Snap y revisa sus permisos antes de aprobarlos.

## 7. Comprueba los componentes de tu dirección

1. Abre la sección **Recibir**. De forma predeterminada, se muestra tu dirección unificada.
2. Cópiala y pégala en la barra de búsqueda de [ZecBlock](https://zecblock.com).
3. El explorador muestra todos los componentes de la dirección unificada: las direcciones **Orchard**, **Sapling** y **transparentes**.

![Componentes de una dirección unificada en el explorador de bloques](/content-images/SyPR2f2_gg-3907c5bf58.webp)

## Información útil

- Las pruebas protegidas pueden tardar un poco. WebAssembly realiza los cálculos en tu navegador.
- La recuperación es sencilla: instala MetaMask y Snap, e importa tu frase semilla actual.
- De forma predeterminada, Snap usa ZEC protegidas. Las direcciones transparentes no son su prioridad.
- Usa [zecblock.com](https://zecblock.com) para confirmar las transacciones.