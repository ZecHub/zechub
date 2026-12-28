<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Metamask_Snap.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Editar página"/>
</a>

# Guía de integración de MetaMask Zcash Snap

> Guarda y envía ZEC blindado desde la extensión de navegador MetaMask, usando las Zcash Snap de ChainSafe y la billetera web WebZjs.

## En resumen

* ChainSafe Zcash Snap añade ZEC blindado a MetaMask en computadoras de escritorio (Chrome, Edge, Firefox). No se necesita software Zcash aparte.
* Tus claves de Zcash se derivan de tu frase de recuperación MetaMask. Esa misma frase protege ahora tanto tus ETH como tu ZEC.
* Gestionas ZEC mediante la billetera WebZjs en webzjs.red.dev, no desde la lista de activos de MetaMask.
* Tu cuenta obtiene una dirección unificada, así que quienes te envíen fondos usarán el pool más privado que admitan.
* Puedes cargar fondos mediante un swap (por ejemplo, de ETH a ZEC) o retirar ZEC de un exchange a tu dirección blindada.
* Recuperación: reinstala MetaMask y el Snap, e importa tu frase de recuperación existente.

## Explicación principal

Un MetaMask Snap es un complemento pequeño y aislado que enseña a MetaMask a usar una nueva blockchain. El Zcash Snap, desarrollado por ChainSafe y auditado por Hacken, permite que MetaMask derive claves Zcash a partir de tu frase de recuperación existente y firme transacciones Zcash.

MetaMask no muestra el saldo de ZEC. En su lugar, la billetera web WebZjs se conecta a Snap, se sincroniza con la red Zcash mediante un servidor lightwalletd y muestra tus direcciones y saldo. Las pruebas blindadas se calculan en tu navegador con WebAssembly, por lo que los envíos pueden tardar un momento.

Los pasos siguientes explican cómo instalar Snap, conectar WebZjs, cargar fondos en la billetera, enviar y recibir, y revisar los componentes de tu dirección unificada.

## Guía completa

Para ver una explicación visual y el recorrido completo, mira esta [**guía de YouTube**](https://www.youtube.com/watch?v=UJh9Ilkohdw): 

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/UJh9Ilkohdw"
    title="Cómo usar ZEC en MetaMask"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>
     

MetaMask ahora admite **Zcash blindado (ZEC)** mediante el **ChainSafe Zcash Snap**, que permite enviar, recibir y gestionar ZEC privados directamente desde la billetera de tu navegador. Auditado por **Hacken** e incluido en el **Directorio oficial de Snaps de MetaMask**, no requiere **software Zcash aparte**: solo MetaMask y el Snap.

---

## **Requisitos previos**


> [**Extensión MetaMask**](https://snaps.metamask.io/snap/npm/zcashcommunitygrants/webzjs-zcash-snap/) (solo para computadoras de escritorio): Chrome, Edge o Firefox.
> Cuenta de MetaMask: frase semilla protegida; Snap deriva de ella las claves Zcash.  
> Conexión estable a Internet: para sincronizar con la red Zcash.  
> Fondos: ETH para cambiar por ZEC o ZEC desde un exchange.

> **Consejo:** Protege tu frase de recuperación de MetaMask: controla tanto tus ETH como tu ZEC.

---

## **1. Instalar Zcash Snap**

1. Ve al [**Directorio de Snaps de MetaMask**](https://snaps.metamask.io/snap/npm/zcashcommunitygrants/webzjs-zcash-snap/).  
2. Busca [**«Zcash WebZjs Wallet»**](https://snaps.metamask.io/snap/npm/zcashcommunitygrants/webzjs-zcash-snap/) o [**«WebZjs Zcash Snap»**](https://snaps.metamask.io/snap/npm/zcashcommunitygrants/webzjs-zcash-snap/).  
3. Haz clic en **Instalar/Añadir a MetaMask**.
4. Aprueba permisos como:
   ```
      Manage Zcash accounts 
      Store data on your device
   ```

![Zcash-snap-install](/content-images/Hy5MSG2Oex-42d0c5b346.webp)


---

## **2. No es necesario añadir una red**

No necesitas añadir una red Zcash en MetaMask. El formulario **Añadir red** de MetaMask solo acepta endpoints RPC de tipo Ethereum (EVM) y comprueba el ID de red de cada uno. Zcash no tiene ninguno de los dos, así que rechaza los servidores Zcash con el mensaje «No se pudo obtener el ID de red. ¿La URL de RPC es correcta?». Snap y la billetera WebZjs se conectan a Zcash por su cuenta.

La billetera WebZjs accede a Zcash mediante `https://zjs.zec.rocks/mainnet`, un servidor lightwalletd compatible con WebZjs (gRPC-web), operado por [zec.rocks](https://zec.rocks) (@emersonian). Para la testnet, usa `https://zjs.zec.rocks/testnet`. Si ejecutas la billetera web WebZjs por tu cuenta, este es el valor que debes configurar como `LIGHTWALLETD_PROXY`.

---

## **3. Conectarse a la billetera WebZjs**

1. Visita [webzjs.red.dev](https://webzjs.red.dev), el sitio de la billetera indicado para este Snap en el Directorio de Snaps de MetaMask. El sitio anterior webzjs.chainsafe.dev solicita otro Snap que MetaMask se niega a instalar («El snap no está en la lista de permitidos»).  
2. Haz clic en **Conectar MetaMask Snap**.  

![Zcash-web-wallet](/content-images/Sk8nSz3dgl-98ce36cc67.webp)

3. Aprueba la conexión.  
4. Consulta el resumen de tu cuenta Zcash, que incluye:
   - Direcciones unificadas y dirección transparente

![Account-summary-unif....](/content-images/r17c_Mhdel-f4963826d5.webp)


5. Espera a que termine la sincronización.




---

## **4. Cargar fondos en la billetera**

> **Swap de ETH a ZEC**: usa servicios como **LeoDex** y envía los fondos a tu dirección blindada.  
> **Retiro de un exchange**: retira ZEC comprados a tu dirección blindada de WebZjs.  

![LeoDex-SWAP](/content-images/HyLQ0G2ugg-8d82ef24f6.webp)


> => Usa direcciones blindadas (z) para obtener **privacidad total**.

---

## **5. Enviar y recibir ZEC**

1. En **WebZjs**, ve a **Transferir saldo**.  
2. Introduce:
```
   - Shielded recipient address  
   - Amount
```
   ![Transfer-Balance](/content-images/rkvcFfhdex-bd55d079eb.webp)

4. Confirma la transacción en MetaMask (firma la transacción).  
5. Los fondos recibidos aparecerán en WebZjs después de la confirmación.

---

## **6. Verificación y solución de problemas**

> Comprueba **WebZjs** para ver los saldos actualizados (**MetaMask no incluye ZEC directamente**).  
> Si surgen problemas:
  ```
  - Confirm you have the official Snap (Zcash WebZjs Wallet, from the MetaMask Snaps Directory).  
  - Check correct network settings.  
  - Ensure correct address format.  
  - Reconnect via **Connect Snap** if needed.
  ``` 

> **Consejo de seguridad:** Instala únicamente la **billetera Zcash WebZjs Snap auditada** desde el Directorio de Snaps de MetaMask; revisa los permisos antes de aprobarlos.

---

## **7. Revisar los componentes de la dirección**

1. Ve a la sección **Recibir**: tu dirección unificada aparecerá de forma predeterminada.  
2. Copia la dirección unificada y visita el [Zcash explorador de bloques](https://mainnet.zcashexplorer.app/).  
3. Pega la dirección unificada en la barra de búsqueda.  
4. Ahora verás todos los componentes de la dirección unificada, entre ellos:
``` 
   Orchard Address  
   Sapling Address  
   Transparent Address
``` 

![Address-components](/content-images/SyPR2f2_gg-3907c5bf58.webp)



---

## **Notas adicionales**

> Usa la [**versión más reciente de MetaMask**](https://chromewebstore.google.com/detail/metamask/nkbihfbeogaeaoehlefnkodbefgpgknn?hl=en): la versión pública admite Snaps.  
> Las pruebas blindadas pueden tardar; WebAssembly realiza los cálculos en el navegador.  
> La recuperación es sencilla: instala MetaMask y el Snap, e importa tu frase semilla existente.  
> La billetera Snap usa de forma predeterminada **ZEC blindado**; las direcciones transparentes **no son el objetivo principal**.  
> Usa [mainnet.zcashexplorer.app](https://mainnet.zcashexplorer.app) para confirmar transacciones.
