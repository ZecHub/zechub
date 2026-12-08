# ZAP1 Atestación Protocolo

ZAP1 permite que una aplicación demuestre que algo ocurrió, como una implementación, un pago o una transferencia, sin publicar los detalles. Los eventos se convierten en hashes en un árbol Merkle, y solo se escribe la raíz del árbol en Zcash, dentro de una nota protegida. Cualquiera que tenga una prueba puede verificarla en la cadena. Los datos del evento permanecen privados.

> **Estado:** ZAP1 es un proyecto de código abierto de terceros, no un estándar Zcash aceptado. Su borrador ZIP, [PR #1243](https://github.com/zcash/zips/pull/1243), seguía abierto a revisión en noviembre de 2026.

## Cómo funciona

1. **Registrar tipos de eventos.** Un operador define los eventos que le interesan (implementaciones, pagos, transferencias) y los envía a su propia instancia de ZAP1.
2. **Aplicar un hash a cada evento.** Cada evento se convierte en una hoja, a la que se aplica un hash con BLAKE2b-256 separado por dominio, y las hojas se añaden a un árbol Merkle.
3. **Anclar la raíz.** Cuando se alcanza un umbral, la raíz se codifica como una nota `ZAP1:09` y se envía en una transacción Orchard protegida.
4. **Verificar.** Cualquiera que tenga el hash de una hoja puede seguir la ruta desde la hoja hasta la raíz y luego hasta el anclaje en la cadena, sin confiar en el operador.

```
Your app  -->  ZAP1 API  -->  Merkle tree  -->  Zcash anchor
                  |                                    |
             event types                         shielded memo
          (DEPLOYMENT, etc)                    (ZAP1:09:{root})
```

Cada operador ejecuta su propia instancia, con sus propias claves, árbol y anclajes. No se comparte nada entre operadores.

## Propiedades clave

- **Independiente de la aplicación:** cualquier operador Zcash puede definir sus propios tipos de eventos y cadenas de personalización.
- **Preserva la privacidad:** primero se aplican hashes a los datos de los eventos, de modo que solo los hashes llegan a la cadena.
- **Verificable de forma independiente:** para verificar una prueba se necesitan el paquete de pruebas y acceso a la cadena, nada del operador.
- **En camino hacia ZIP 302:** la nota `ZAP1:09` actual es un formato transitorio. El objetivo declarado es registrar la atestación como un tipo de carga útil [ZIP 302](https://zips.z.cash/zip-0302) una vez que ese ZIP sea definitivo.

## Qué existe

| Componente | Detalles |
|---|---|
| Implementación de referencia | Rust, con licencia MIT |
| SDK de verificación | Crate Rust en crates.io, con una compilación WASM |
| SDK JavaScript | Publicado en npm |
| Decodificador de notas | Identifica ZAP1, ZIP 302 TVLV, notas de texto, binarias y vacías |
| Kit de conformidad | 29 comprobaciones de API y 14 comprobaciones del protocolo |
| Anclaje multipartito | Diseño de firma de umbral FROST 2-de-3 para difundir anclajes |

En marzo de 2026, el proyecto registraba 4 anclajes de la red principal que abarcaban 14 hojas. Estas cifras corresponden a esa fecha. Consulta el repositorio del proyecto para ver las cifras actuales.

## Recursos

- [Código fuente](https://github.com/Frontier-Compute/zap1)
- [Especificación del protocolo](https://github.com/Frontier-Compute/zap1/blob/main/ONCHAIN_PROTOCOL.md)
- [Guía del operador](https://github.com/Frontier-Compute/zap1/blob/main/OPERATOR_GUIDE.md)
- [Verification SDK (3)](https://crates.io/crates/zap1-verify)
- [Memo decoder (4)](https://crates.io/crates/zcash-memo-decode)
- [Borrador de ZIP, PR n.º 1243](https://github.com/zcash/zips/pull/1243)