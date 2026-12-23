# Zcash Testnet

## En resumen

- **Testnet** es una blockchain Zcash independiente que sigue las mismas reglas que Mainnet y se usa para probar software y actualizaciones de red sin arriesgar dinero.
- Sus monedas son **TAZ**. No tienen valor y no se pueden cambiar por ZEC.
- Las actualizaciones se prueban en Testnet antes de activarse en Mainnet.
- Necesitas una billetera o un nodo de Testnet y un faucet para obtener TAZ. [Zkool](/using-zcash/wallets) y Zingo! indican en la página Wallets que ofrecen compatibilidad con Testnet.
- No envíes ZEC reales a una dirección de Testnet. Las dos redes son independientes.

## ¿Qué es Testnet de Zcash?

**Testnet de Zcash** es una blockchain paralela a la red principal real de Zcash (Mainnet), que reproduce exactamente el protocolo, las reglas y la lógica de las transacciones, pero con dos diferencias clave:

1. **Las monedas no tienen valor monetario real**: se llaman **TAZ**, no ZEC, y se usan únicamente para hacer pruebas.  
2. **Las actualizaciones de red, las herramientas y el software se prueban aquí primero** antes de implementarse en la blockchain real de Zcash.  

En otras palabras, Testnet es como un **entorno de pruebas o experimental** donde desarrolladores, auditores y creadores pueden probar ideas sin arriesgar dinero real.


## ¿Por qué existe Testnet?

Testnet es esencial para el desarrollo de blockchain porque **las blockchains reales, como Zcash, son inmutables**: una vez confirmadas las transacciones en la red principal, no se pueden deshacer. Testnet ofrece una **réplica segura** para experimentar, probar y depurar funciones antes de implementarlas en Mainnet.

### Usos de Testnet

#### 1. Desarrollo e integración de software

Los desarrolladores que crean billeteras, exchanges, software de minado o herramientas de privacidad pueden probarlos de forma segura en Testnet. Entre sus posibilidades se incluyen:

- Enviar y recibir transacciones  
- Minar nuevos bloques con monedas TAZ sin valor  
- Crear interfaces de usuario y API  
- Probar funciones de privacidad de las transacciones (transparentes y blindadas)  

**Ejemplo:**  
Herramientas como [`zcash_tx_tool`](https://github.com/QED-it/zcash_tx_tool) usan Testnet para generar transacciones y probar las funciones de activos blindados de Zcash.  

**Un caso real:**  
Un desarrollador de billeteras puede conectar el software a un endpoint RPC de Testnet y simular el ciclo completo: crear direcciones, enviar transacciones blindadas y validar saldos antes de ponerlo en funcionamiento en Mainnet.

#### 2. Pruebas de actualizaciones de red

Zcash actualiza periódicamente su protocolo central (por ejemplo, NU6.3, Ironwood y NU7). Testnet activa las nuevas actualizaciones **antes que Mainnet**, lo que permite a los desarrolladores y a la comunidad detectar y corregir errores.

**Ejemplo:**  
Una nueva regla de consenso o un tipo de transacción se implementa primero en Testnet. Tras probarse con éxito, se activa en Mainnet al alcanzarse una altura de bloque predeterminada.

#### 3. Pruebas de implementaciones de nodos

El nodo mantenido de Zcash es **Zebra** (el nodo basado en Rust, mantenido por Zcash Foundation), y la billetera mantenida es [Zallet](https://github.com/zcash/zallet). `zcashd`, la implementación original del nodo, llegó al fin de soporte automático el 18 de julio de 2026 y ya no recibe mantenimiento. Consulta la guía de migración de [zcashd a Zebra y Zallet](https://zechub.wiki/guides/migration-guide-zcashd-to-zebrad-zallet). Testnet permite probar nodos en condiciones reales sin riesgo financiero.

Los desarrolladores de nodos pueden:

- Validar la propagación de bloques  
- Probar interfaces RPC  
- Observar el comportamiento del nodo bajo carga  
- Probar la interacción con el software de minado  

#### 4. Aprendizaje y educación

Los principiantes pueden aprender funciones de Zcash, como minar, crear transacciones blindadas y usar direcciones unificadas.  
Los tutoriales y la documentación de la comunidad ofrecen acceso a **faucets, exploradores y guías de Testnet**.


## Casos de uso reales de Testnet

### 1. Pruebas para desarrolladores (billetera o aplicación)

- Conectarse a Testnet de Zcash  
- Solicitar TAZ a un faucet  
- Enviar transacciones blindadas  
- Verificar la privacidad y la estabilidad de la interfaz  

No se pierde ZEC real aunque se cometan errores.

### 2. Pruebas de integración con exchanges

- Ejecutar un nodo de Testnet  
- Usar los endpoints JSON-RPC de Zebrad para procesar transacciones  
- Probar la lógica automatizada de depósitos y retiros  

Esto garantiza que el código de producción sea seguro y evita pérdidas financieras.

### 3. Pruebas de configuración de minado

- Usar plantillas de minado  
- Probar la validación de bloques  
- Observar las recompensas de minado (solo TAZ)  
- Ajustar el rendimiento del minado  

Así se evitan interrupciones o pérdidas de ingresos al pasar a Mainnet.

### 4. Investigación académica y de protocolos

Los investigadores pueden probar innovaciones como la **verificación sin estado**, la **optimización de pruebas zero-knowledge** u otros experimentos con protocolos usando Testnet.  
Los usuarios avanzados también pueden ejecutar **Testnets personalizadas o entornos regtest** para experimentos especializados.


## Diferencias clave entre Mainnet y Testnet

| Característica          | Mainnet           | Testnet                    |
|-------------------------|-------------------|----------------------------|
| Valor de las monedas   | ZEC real        | TAZ (sin valor monetario) |
| Riesgo                  | Riesgo financiero | Segura para hacer pruebas  |
| Actualizaciones del protocolo | En producción | Activación anticipada      |
| Recompensas de minado  | Emisión real      | Solo recompensas de prueba |
| Utilidad de la red      | Transacciones en vivo | Pruebas y desarrollo    |

## Ideas equivocadas frecuentes

- **Las monedas de Testnet valen algo** -> Falso: TAZ no tienen ningún valor.  
- **Perder monedas de Testnet tiene consecuencias** -> Falso: no se pierde ningún valor real.  
- **Testnet y Mainnet son idénticas** -> Falso. Testnet se puede restablecer y no cuenta con la seguridad económica de Mainnet.

---

## ¿Qué es TAZ?

**TAZ** es la versión de Testnet de las monedas Zcash:  

- No son dinero real y no se pueden cambiar por ZEC ni por moneda fiduciaria  
- Se usan para hacer pruebas, desarrollar y aprender  
- Siguen todas las reglas de Zcash: se pueden enviar, minar y usar en direcciones blindadas  

**Ejemplo:**  
Un desarrollador puede enviar 100 TAZ de una dirección de Testnet a otra para probar una función de una billetera sin arriesgar ZEC real.  

Piensa en TAZ como **«dinero de juguete» para Testnet de Zcash**.


## ¿Qué son los faucets?

Un **faucet** es un servicio que entrega monedas TAZ gratis para hacer pruebas:

- Suelen ser sitios web o API  
- Los usuarios proporcionan una dirección de Testnet y el faucet envía una pequeña cantidad de TAZ  
- Evita tener que minar TAZ manualmente  

**Ejemplo:**  
1. Visita un faucet de Testnet (por ejemplo, [fauzec.com](https://fauzec.com/))  
2. Introduce tu dirección de Testnet  
3. Solicita TAZ  
4. Recibe TAZ cuando se confirme la transacción y empieza a hacer pruebas  

Los faucets aparecen y desaparecen. La página [Faucets](/using-zcash/faucets) enumera los que conoce la wiki.

**Por qué es importante:**  
- Permite hacer pruebas de forma segura, sin arriesgar ZEC  
- Facilita el acceso a principiantes y desarrolladores  
- Permite crear prototipos rápidamente para billeteras, exchanges y aplicaciones



## Billeteras Zkool y Zingo!

### Zkool

- Billetera con varias cuentas para usuarios avanzados de Zcash  
- Admite frases semilla, claves de visualización y direcciones transparentes y blindadas  
- Se puede conectar a Mainnet, Testnet o Regtest mediante nodos completos o servidores lightwallet

### Zingo!

- Billetera móvil centrada en la privacidad y la sencillez  
- Admite direcciones blindadas y unificadas  
- Indica la compatibilidad con Testnet en la página [Wallets](/using-zcash/wallets)

## Cómo habilitar Testnet en las billeteras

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
- Si se solicita, usa un servidor lightwallet de Testnet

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


Una vez habilitadas, las billeteras pueden enviar y recibir TAZ, probar transacciones blindadas y experimentar de forma segura.


## Después de habilitar Testnet

- Las transacciones funcionan como en Mainnet, pero con **TAZ sin valor**  
- Se pueden probar transacciones blindadas, varias direcciones y funciones de privacidad  
- Los desarrolladores pueden depurar y probar funciones sin arriesgar ZEC real


## Resumen rápido

- **Testnet de Zcash** es un entorno seguro para desarrollar, probar y experimentar  
- Casos de uso: pruebas de desarrollo y de nodos, integración con exchanges, investigación y educación  
- Se usan **monedas TAZ** en lugar de ZEC y no tienen valor real  
- Testnet es esencial antes de implementar funciones en Mainnet

## Páginas relacionadas

- [Faucets](/using-zcash/faucets): dónde obtener TAZ
- [Wallets](/using-zcash/wallets): billeteras compatibles con Testnet
- [Zebra Nodo completo](/zcash-tech/zebra-full-node): el nodo que se ejecuta para Testnet
- [Zcash Actualizaciones de red](/start-here/network-upgrades): qué se prueba antes de Mainnet
