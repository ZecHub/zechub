# Zcash Testnet

## En resumen

- La **Testnet** es una cadena de bloques Zcash independiente que sigue las mismas reglas que Mainnet y se utiliza para probar software y actualizaciones de la red sin arriesgar dinero.
- Sus monedas son **TAZ**. No tienen valor y no se pueden cambiar por ZEC.
- Las actualizaciones se prueban en Testnet antes de activarse en Mainnet.
- Necesitas una cartera o un nodo de Testnet y un grifo para obtener TAZ. [Zkool](/using-zcash/wallets) y Zingo! indican la compatibilidad con Testnet en la página de Carteras.
- No envíes ZEC reales a una dirección de Testnet. Las dos redes son independientes.

## ¿Qué es la Testnet de Zcash?

La **Testnet de Zcash** es una cadena de bloques paralela a la red principal real de Zcash (Mainnet), que replica exactamente el protocolo, las reglas y la lógica de las transacciones, pero con dos diferencias clave:

1. **Las monedas no tienen valor monetario real**: se llaman **TAZ**, no ZEC, y se utilizan únicamente para pruebas.  
2. **Las actualizaciones de la red, las herramientas y el software se prueban primero aquí** antes de implementarse en la cadena de bloques real de Zcash.  

En otras palabras, la Testnet es como un **entorno aislado o experimental** donde desarrolladores, auditores y creadores pueden probar ideas sin arriesgar dinero real.


## ¿Por qué existe Testnet?

Testnet es crucial para el desarrollo de cadenas de bloques porque **las cadenas de bloques reales, como Zcash, son inmutables**: una vez que las transacciones se confirman en la red principal, no se pueden deshacer. Testnet proporciona una **réplica segura** para experimentar, probar y depurar funciones antes de implementarlas en Mainnet.

### Usos de Testnet

#### 1. Desarrollo e integración de software

Los desarrolladores que crean carteras, plataformas de intercambio, software de minería o herramientas de privacidad pueden probarlos de forma segura en Testnet. Entre las capacidades se incluyen:

- Enviar y recibir transacciones  
- Minar nuevos bloques con monedas TAZ sin valor  
- Crear interfaces de usuario y API  
- Probar funciones de privacidad de las transacciones (transparentes frente a protegidas)  

**Ejemplo:**  
Herramientas como [0](https://github.com/QED-it/zcash_tx_tool) usan Testnet para generar transacciones y probar las funcionalidades de activos protegidos de Zcash.  

**Situación real:**  
Un desarrollador de carteras puede conectar el software a un punto de conexión RPC de Testnet y simular todo el ciclo de vida: crear direcciones, enviar transacciones protegidas y validar saldos, antes de lanzarlo en Mainnet.

#### 2. Pruebas de actualizaciones de la red

Zcash actualiza periódicamente su protocolo central (por ejemplo, NU6.3, Ironwood y NU7). Testnet activa las nuevas actualizaciones **antes que Mainnet**, lo que permite a los desarrolladores y a la comunidad detectar y corregir errores.

**Ejemplo:**  
Una nueva regla de consenso o un tipo de transacción se implementa primero en Testnet. Tras probarse con éxito, se activa en Mainnet a una altura de bloque predeterminada.

#### 3. Pruebas de implementaciones de nodos

El nodo mantenido de Zcash es **Zebra** (el nodo basado en Rust, mantenido por Zcash Foundation), y la cartera mantenida es [Zallet](https://github.com/zcash/zallet). `zcashd`, la implementación original del nodo, alcanzó la detención automática al final del soporte el 18 July 2026 y ya no recibe mantenimiento: consulta [Guía de migración de zcashd a Zebra y Zallet](https://zechub.wiki/guides/migration-guide-zcashd-to-zebrad-zallet). Testnet permite probar nodos en condiciones reales sin riesgo financiero.

Los desarrolladores de nodos pueden:

- Validar la propagación de bloques  
- Probar interfaces RPC  
- Observar el comportamiento de los nodos bajo carga  
- Probar las interacciones con el software de minería  

#### 4. Aprendizaje y educación

Los principiantes pueden aprender funciones de Zcash, como minar, crear transacciones protegidas y usar Direcciones unificadas.  
Los tutoriales y la documentación de la comunidad ofrecen acceso a **grifos, exploradores y guías de Testnet**.
## Casos de uso reales de Testnet

### 1. Pruebas para desarrolladores (billetera / aplicación)

- Conectarse a Zcash Testnet  
- Solicitar TAZ de un grifo  
- Enviar transacciones protegidas  
- Verificar la privacidad y la estabilidad de la interfaz de usuario  

No se pierde ningún ZEC real, aunque se cometan errores.

### 2. Pruebas de integración con exchanges

- Ejecutar un nodo de Testnet  
- Usar los endpoints JSON-RPC de Zebrad para procesar transacciones  
- Probar la lógica automatizada de depósitos y retiros  

Garantiza un código de producción seguro y evita pérdidas financieras.

### 3. Pruebas de configuración de minería

- Usar plantillas de minería  
- Probar la validación de bloques  
- Observar las recompensas de minería (solo TAZ)  
- Ajustar el rendimiento de la minería  

Evita el tiempo de inactividad o la pérdida de ganancias al pasar a Mainnet.

### 4. Investigación académica / de Protocolo

Los investigadores pueden probar innovaciones como la **verificación sin estado**, la **optimización de pruebas de conocimiento cero** u otros experimentos de protocolo mediante Testnet.  
Los usuarios avanzados también pueden ejecutar **Testnets personalizadas o entornos regtest** para experimentos especializados.


## Diferencias clave entre Mainnet y Testnet

| Característica          | Mainnet           | Testnet                    |
|-------------------------|-------------------|----------------------------|
| Valor de las monedas   | ZEC real         | TAZ (sin valor monetario) |
| Riesgo                  | Riesgo financiero | Segura para pruebas        |
| Actualizaciones de Protocolo | Producción       | Activación temprana        |
| Recompensas de minería | Emisión real      | Solo recompensas de prueba |
| Utilidad de la red     | Transacciones en vivo | Pruebas y desarrollo   |

## Conceptos erróneos comunes

- **Las monedas de Testnet valen algo** -> Falso, TAZ no tienen ningún valor.  
- **Perder monedas de Testnet importa** -> Falso, no se pierde ningún valor real.  
- **Testnet y Mainnet son idénticas** -> Falso. Testnet puede restablecerse y no está protegida económicamente como Mainnet.

---

## ¿Qué es TAZ?

**TAZ** es la versión de Testnet de las monedas Zcash:  

- No es dinero real; no se puede intercambiar por ZEC ni por moneda fiduciaria  
- Se usa para pruebas, desarrollo y aprendizaje  
- Sigue todas las reglas de Zcash: se puede enviar, minar y usar en direcciones protegidas  

**Ejemplo:**  
Un desarrollador puede enviar 100 TAZ de una dirección de Testnet a otra para probar una función de una billetera sin arriesgar ZEC reales.  

Piensa en TAZ como **«dinero de juguete» para Testnet de Zcash**.
## ¿Qué son los grifos?

Un **grifo** es un servicio que entrega monedas TAZ gratis para hacer pruebas:

- Por lo general, sitios web o API  
- Los usuarios proporcionan una dirección de Testnet; el grifo envía una pequeña cantidad de TAZ  
- Evita tener que minar TAZ manualmente  

**Ejemplo:**  
1. Visita un grifo de Testnet (p. ej., [fauzec.com](https://fauzec.com/) | [zcashfaucet.jinolabs.xyz](https://zcashfaucet.jinolabs.xyz/))  
2. Introduce tu dirección de Testnet  
3. Solicita TAZ  
4. Recibe TAZ una vez que se confirme la transacción y empieza a hacer pruebas  

Los grifos aparecen y desaparecen. La página [Grifos](/using-zcash/faucets) enumera los que conoce la wiki.

**Por qué es importante:**  
- Hacer pruebas de forma segura sin arriesgar ZEC  
- Accesibilidad para principiantes y desarrolladores  
- Creación rápida de prototipos para wallets, exchanges y aplicaciones



## Wallets de Zkool y Zingo!

### Zkool

- Wallet con varias cuentas para usuarios avanzados de Zcash  
- Admite frases semilla, claves de visualización y direcciones transparentes y protegidas  
- Puede conectarse a Mainnet, Testnet o Regtest mediante nodos completos o servidores lightwallet

### Zingo!

- Wallet móvil centrada en la privacidad y la simplicidad  
- Admite direcciones protegidas y unificadas  
- Indica compatibilidad con Testnet en la página [Monederos](/using-zcash/wallets)

## Habilitar Testnet en wallets

### Wallet Zkool

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/XCGwwqLZILg"
    title="Zkool Testnet"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

**Consejos:**  
- Es posible que la wallet se reinicie al cambiar de red  
- Las cuentas de ZEC de Mainnet no se ven afectadas  
- Usa un servidor lightwallet de Testnet si se te solicita

### Wallet Zingo!

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/To7WAkiBldA"
    title="Zingo Testnet"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>


Una vez habilitado, las wallets pueden enviar y recibir TAZ, probar transacciones protegidas y experimentar de forma segura.


## Después de habilitar Testnet

- Las transacciones funcionan como en Mainnet, pero con TAZ de **valor cero**  
- Se pueden probar las transacciones protegidas, las direcciones múltiples y las funciones de privacidad  
- Los desarrolladores pueden depurar y probar funciones sin arriesgar ZEC real


## Resumen rápido

- **Zcash Testnet** es un entorno aislado y seguro para crear, probar y experimentar  
- Casos de uso: pruebas de desarrollo, pruebas de nodos, integración con exchanges, investigación y educación  
- Se usan **monedas de TAZ** en lugar de ZEC y no tienen valor real  
- Testnet es esencial antes de implementar funciones en Mainnet

## Páginas relacionadas

- [Grifos](/using-zcash/faucets): dónde obtener TAZ
- [Monederos](/using-zcash/wallets): wallets con compatibilidad con Testnet
- [Nodo completo de Zebra](/zcash-tech/zebra-full-node): el nodo que se debe ejecutar para Testnet
- [Actualizaciones de la red Zcash](/start-here/network-upgrades): qué se prueba antes de Mainnet