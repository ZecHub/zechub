# Zcash Testnet

## En resumen

- **Testnet** es una blockchain Zcash independiente que sigue las mismas reglas que Mainnet y se usa para probar software y actualizaciones de red sin arriesgar dinero.
- Sus monedas son **TAZ**. No tienen valor y no se pueden cambiar por ZEC.
- Las actualizaciones se prueban en Testnet antes de activarse en Mainnet.
- Necesitas una billetera o un nodo de Testnet y un faucet para obtener TAZ. [Zkool](/using-zcash/wallets) y Zingo! indican en la página de Wallets qué opciones son compatibles con Testnet.
- No envíes ZEC reales a una dirección de Testnet. Las dos redes son independientes.

## ¿Qué es Testnet de Zcash?

**Testnet de Zcash** es una blockchain paralela a la red principal real de Zcash (Mainnet), que replica exactamente el protocolo, las reglas y la lógica de las transacciones, pero tiene dos diferencias clave:

1. **Las monedas no tienen valor monetario real**: se llaman **TAZ**, no ZEC, y se usan solamente para hacer pruebas.  
2. **Las actualizaciones de red, las herramientas y el software se prueban aquí primero** antes de implementarse en la blockchain real de Zcash.  

En otras palabras, Testnet es como un **entorno de pruebas o experimental** donde desarrolladores, auditores y constructores pueden probar ideas sin arriesgar dinero real.


## ¿Por qué existe Testnet?

Testnet es fundamental para el desarrollo de blockchain porque las **blockchains reales como Zcash son inmutables**: una vez que las transacciones se confirman en la red principal, no se pueden deshacer. Testnet ofrece una **réplica segura** para experimentar, probar y depurar funcionalidades antes de implementarlas en Mainnet.

### Usos de Testnet

#### 1. Desarrollo e integración de software

Los desarrolladores que crean billeteras, exchanges, software de minado o herramientas de privacidad pueden probarlos de forma segura en Testnet. Entre sus posibilidades están:

- Enviar y recibir transacciones  
- Minar nuevos bloques con monedas TAZ sin valor  
- Crear interfaces de usuario y API  
- Probar las funciones de privacidad de las transacciones (transparentes y blindadas)  

**Ejemplo:**  
Herramientas como [`zcash_tx_tool`](https://github.com/QED-it/zcash_tx_tool) usan Testnet para generar transacciones y probar las funcionalidades de activos blindados de Zcash.  

**Ejemplo práctico:**  
Un desarrollador de billeteras puede conectar el software a un endpoint RPC de Testnet y simular todo el ciclo: crear direcciones, enviar transacciones blindadas y validar saldos, antes de ponerlo en marcha en Mainnet.

#### 2. Pruebas de actualizaciones de red

Zcash actualiza periódicamente su protocolo principal (por ejemplo, NU6.3, Ironwood y NU7). Las nuevas actualizaciones se activan en Testnet **antes que en Mainnet**, lo que permite a los desarrolladores y a la comunidad detectar y corregir errores.

**Ejemplo:**  
Una nueva regla de consenso o un tipo de transacción se implementa primero en Testnet. Tras probarse con éxito, se activa en Mainnet al alcanzarse una altura de bloque predeterminada.

#### 3. Pruebas de implementaciones de nodos

El nodo de Zcash que recibe mantenimiento es **Zebra** (el nodo basado en Rust que mantiene Zcash Foundation), y la billetera que recibe mantenimiento es [Zallet](https://github.com/zcash/zallet). `zcashd`, la implementación original del nodo, llegó al fin de su soporte automático y se detuvo el 18 de julio de 2026. Ya no recibe mantenimiento; consulta la guía de migración de [zcashd a Zebra y Zallet](https://zechub.wiki/guides/migration-guide-zcashd-to-zebrad-zallet). Testnet permite probar nodos en condiciones reales sin riesgo financiero.

Los desarrolladores de nodos pueden:

- Validar la propagación de bloques  
- Probar interfaces RPC  
- Observar el comportamiento del nodo bajo carga  
- Probar las interacciones con el software de minado  

#### 4. Aprendizaje y educación

Los principiantes pueden aprender funcionalidades de Zcash, como el minado, la creación de transacciones blindadas y el uso de direcciones unificadas.  
Los tutoriales y la documentación de la comunidad ofrecen acceso a **faucets de Testnet, exploradores y guías**.


## Casos de uso reales de Testnet

### 1. Pruebas para desarrolladores (billetera o aplicación)

- Conectarse a Testnet de Zcash  
- Solicitar TAZ en un faucet  
- Enviar transacciones blindadas  
- Verificar la privacidad y la estabilidad de la interfaz de usuario  

No se pierde ningún ZEC real, aunque se cometan errores.

### 2. Pruebas de integración con exchanges

- Ejecutar un nodo de Testnet  
- Usar endpoints JSON-RPC de Zebrad para procesar transacciones  
- Probar la lógica automatizada de depósitos y retiros  

Esto garantiza código seguro para producción y evita pérdidas financieras.

### 3. Pruebas de configuración de minado

- Usar plantillas de minado  
- Probar la validación de bloques  
- Observar las recompensas de minado (solo TAZ)  
- Ajustar el rendimiento del minado  

Así se evitan interrupciones o pérdidas de ganancias al pasar a Mainnet.

### 4. Investigación académica y de protocolos

Los investigadores pueden probar innovaciones como la **verificación sin estado**, la **optimización de pruebas zero-knowledge** y otros experimentos de protocolo en Testnet.  
Los usuarios avanzados también pueden ejecutar **Testnets personalizadas o entornos regtest** para experimentos especializados.


## Diferencias clave entre Mainnet y Testnet

| Característica        | Mainnet           | Testnet                    |
|-----------------------|-------------------|----------------------------|
| Valor de las monedas  | ZEC real        | TAZ (sin valor monetario) |
| Riesgo                | Riesgo financiero | Segura para hacer pruebas  |
| Actualizaciones de protocolo | Producción   | Activación anticipada      |
| Recompensas de minado | Emisión real      | Solo recompensas de prueba |
| Utilidad de la red    | Transacciones activas | Pruebas y desarrollo    |

## Ideas erróneas frecuentes

- **Las monedas de Testnet valen algo** -> Falso: TAZ no tienen ningún valor.  
- **Perder monedas de Testnet tiene consecuencias** -> Falso: no se pierde ningún valor real.  
- **Testnet y Mainnet son idénticas** -> Falso. Testnet se puede reiniciar y no cuenta con la misma seguridad económica que Mainnet.

---

## ¿Qué es TAZ?

**TAZ** es la versión de Testnet de las monedas Zcash:  

- No es dinero real y no se puede cambiar por ZEC ni por moneda fiat  
- Se usa para hacer pruebas, desarrollar y aprender  
- Sigue todas las reglas de Zcash: se puede enviar, minar y usar en direcciones blindadas  

**Ejemplo:**  
Un desarrollador puede enviar 100 TAZ de una dirección de Testnet a otra para probar una función de una billetera sin arriesgar ZEC real.  

Piensa en TAZ como **«dinero de juguete» para Testnet de Zcash**.


## ¿Qué son los faucets?

Un **faucet** es un servicio que entrega monedas TAZ gratuitas para hacer pruebas:

- Por lo general, son sitios web o API  
- Los usuarios proporcionan una dirección de Testnet y el faucet envía una pequeña cantidad de TAZ  
- Evita tener que minar TAZ manualmente  

**Ejemplo:**  
1. Visita un faucet de Testnet (por ejemplo, [fauzec.com](https://fauzec.com/) | [zcashfaucet.jinolabs.xyz](https://zcashfaucet.jinolabs.xyz/))  
2. Introduce tu dirección de Testnet  
3. Solicita TAZ  
4. Recibe TAZ cuando se confirme la transacción y empieza a hacer pruebas  

Los faucets aparecen y desaparecen. La página de [Faucets](/using-zcash/faucets) enumera los que conoce la wiki.

**Por qué es importante:**  
- Permite hacer pruebas seguras sin arriesgar ZEC  
- Facilita el acceso a principiantes y desarrolladores  
- Permite crear prototipos rápidamente para billeteras, exchanges y aplicaciones



## Billeteras de Zkool y Zingo!

### Zkool

- Billetera con múltiples cuentas para usuarios avanzados de Zcash  
- Admite frases semilla, claves de visualización y direcciones transparentes y blindadas  
- Puede conectarse a Mainnet, Testnet o Regtest mediante nodos completos o servidores lightwallet

### Zingo!

- Billetera móvil centrada en la privacidad y la sencillez  
- Admite direcciones blindadas y unificadas  
- Indica en la página de [Wallets](/using-zcash/wallets) que es compatible con Testnet

## Cómo habilitar Testnet en billeteras

### Billetera Zkool

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/XCGwwqLZILg"
    title="Testnet de Zkool"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

**Consejos:**  
- La billetera puede reiniciarse al cambiar de red  
- Las cuentas de Mainnet ZEC no se ven afectadas  
- Si se te solicita, usa un servidor lightwallet de Testnet

### Billetera Zingo!

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/To7WAkiBldA"
    title="Testnet de Zingo"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>


Una vez habilitada, la billetera puede enviar y recibir TAZ, probar transacciones blindadas y experimentar de forma segura.


## Después de habilitar Testnet

- Las transacciones funcionan como en Mainnet, pero con **TAZ sin valor**  
- Se pueden probar las transacciones blindadas, las direcciones múltiples y las funciones de privacidad  
- Los desarrolladores pueden depurar y probar funcionalidades sin arriesgar ZEC real


## Resumen rápido

- **Testnet de Zcash** es un entorno de pruebas seguro para crear, probar y experimentar  
- Casos de uso: pruebas para desarrolladores, pruebas de nodos, integración con exchanges, investigación y educación  
- Se usan **monedas TAZ** en lugar de ZEC y no tienen valor real  
- Testnet es fundamental antes de implementar funcionalidades en Mainnet

## Páginas relacionadas

- [Faucets](/using-zcash/faucets): dónde obtener TAZ
- [Wallets](/using-zcash/wallets): billeteras compatibles con Testnet
- [Zebra Full Node](/zcash-tech/zebra-full-node): el nodo que debes ejecutar para Testnet
- [Zcash Network Upgrades](/start-here/network-upgrades): qué se prueba antes de Mainnet
