<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Organizations/ZODL.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# <img src="/content-images/198608b2-9059-4cb7-aeb8-9354971376fd-d67c2d46f5.webp" alt="ZODL Logo" width="50"/> ZODL (Zcash Laboratorio de desarrollo abierto)

[Sitio web](https://zodl.com/) - [GitHub](https://github.com/zodl-inc) - [X/Twitter](https://x.com/zodl_app) - [Discord](https://discord.gg/zodl)

## Declaración de misión

ZODL imagina un mundo sin vigilancia financiera masiva, donde las personas respetuosas de la ley puedan realizar transacciones [transactions] libremente y con privacidad [privacy]. La organización cree que no hay soberanía sin privacidad y que la privacidad financiera debe ser la norma y el acceso al mercado un derecho humano.

## Antecedentes e historia

ZODL (Zcash Laboratorio de desarrollo abierto) fue fundada a principios de 2026 por Josh Swihart, el antiguo CEO de la Electric Coin Company (ECC). En enero de 2026, todo el equipo de ingeniería y producto de ECC renunció tras una disputa de gobernanza [governance] con Bootstrap, la junta sin ánimo de lucro 501(c)(3) que supervisa ECC. El equipo central que originalmente diseñó, implementó y mantuvo los sistemas más críticos de Zcash pasó a ZODL para continuar su trabajo de manera independiente.

La billetera [wallet] Zashi, desarrollada y mantenida previamente bajo ECC, cambió su marca a ZODL bajo la nueva organización. Los usuarios no tuvieron que realizar ninguna acción, ya que la aplicación cambió de marca automáticamente con la siguiente actualización.

## Financiación

En marzo de 2026, ZODL recaudó más de 25 millones de dólares en financiación inicial de un grupo de inversores destacados, entre ellos:

- **Paradigm**
- **a16z crypto**
- **Winklevoss Capital**
- **Coinbase Ventures**
- **Cypherpunk Technologies** (inversión de 5 millones de dólares)
- **Chapter One**
- **David Friedberg**
- **Balaji Srinivasan**
- Inversores ángeles adicionales de los sectores de las criptomonedas y la tecnología

El capital se utiliza para ampliar el desarrollo tanto del protocolo Zcash como de la billetera ZODL.

## Liderazgo

- **Josh Swihart** - CEO y fundador (antiguo CEO de la Electric Coin Company)

El equipo más amplio está compuesto por los creadores y desarrolladores [developers] originales del protocolo Zcash que anteriormente crearon y mantuvieron Zcash en ECC. Esto incluye una profunda experiencia en criptografía, pruebas [proofs] zero-knowledge y desarrollo de protocolos.

## Productos

### Billetera ZODL (anteriormente Zashi)

ZODL es una billetera móvil de autocustodia diseñada para transacciones privadas de Zcash. Combina un profundo conocimiento a nivel de protocolo con un diseño fácil de usar, ocultando la complejidad mientras mantiene la seguridad.

**Plataformas:**
- [iOS (App Store)](https://apps.apple.com/us/app/zodl-zcash-wallet/id1672392439)
- [Android (Play Store)](https://play.google.com/store/apps/details?id=co.electriccoin.zcash)
- [F-Droid](https://f-droid.org/en/packages/co.electriccoin.zcash.foss/)
- [GitHub](https://github.com/zodl-inc)

**Características principales:**

- **Blindado de forma predeterminada:** Todas las transacciones utilizan los pools blindados de Zcash, ocultando al remitente, al destinatario y los importes de las transacciones mediante criptografía zero-knowledge
- **Blindaje con un toque:** Convierte ZEC transparente en fondos privados con un solo toque
- **CrossPay:** Envía ZEC blindado mientras los destinatarios reciben sus activos preferidos (BTC, stablecoins, etc.)
- **Swaps privados:** Swaps integrados impulsados por NEAR Intents, que evitan los exchanges centralizados
- **Integración de Keystone:** Compatibilidad con hardware wallet para el almacenamiento en frío de ZEC blindado mediante la firma de transacciones aislada de la red
- **Pagos de Flexa:** Gasta ZEC en grandes comercios, incluidos GameStop, Chipotle, Sheetz y Barnes & Noble
- **Integración de Coinbase:** Compra ZEC directamente dentro de la billetera sin registrarte por separado en un exchange
- **Mensajería cifrada:** Privacidad a nivel de Zcash para memos blindados junto con las transacciones o de forma independiente
- **Direcciones unificadas:** Gestión simplificada de direcciones entre los pools Transparente, Sapling y Orchard
- **Compatibilidad con Tor:** Privacidad mejorada a nivel de red para la difusión de transacciones
- **Conexión privada (OHTTP):** Desde Android 3.20.0, las solicitudes del servidor de la billetera pasan por un relay [Oblivious HTTP](/zcash-tech/oblivious-http) de forma predeterminada, por lo que los servidores de ZODL no ven tu dirección IP

**Compromisos de privacidad:**
- No se realiza seguimiento de la actividad de la billetera, el historial de transacciones ni el comportamiento de los usuarios
- Solo se recopilan informes de fallos anonimizados, sin posibilidad de vincular los datos con usuarios específicos

### Rendimiento e impacto

Desde su lanzamiento original como Zashi en 2024, la billetera ha impulsado un crecimiento significativo en el ecosistema Zcash:

- Aumentó el pool blindado de Orchard de aproximadamente 1 M de ZEC a 4 M de ZEC durante 2025 (más del 400 % de incremento)
- Procesó más de 600 millones de dólares en swaps de ZEC desde octubre de 2025

## Papel en el ecosistema Zcash

ZODL desempeña un doble papel en el ecosistema Zcash:

1. **Desarrollo de protocolos:** El equipo continúa avanzando el software y las herramientas [tools] del protocolo central Zcash, trabajando junto a otros equipos del ecosistema como Zcash Foundation y Zingo Labs
2. **Productos orientados al usuario:** Construye y mantiene la principal billetera para consumidores de Zcash, centrada en hacer que los pagos digitales privados sean accesibles para los usuarios convencionales
3. **Crecimiento del pool blindado:** Las innovaciones de la billetera de ZODL han sido descritas como «el principal factor responsable de volver a poner a Zcash en el mapa»
4. **Código abierto:** Todo el trabajo es de código abierto, lo que permite a cualquiera inspeccionar el código del protocolo, auditar la billetera y verificar las implementaciones

## Filosofía: Guardián del soberano

La filosofía rectora de ZODL se centra en el concepto de «Guardián del soberano» -- la creencia de que las personas deben mantener el control total sobre su privacidad y soberanía financieras. La organización prioriza deliberadamente la soberanía del usuario por encima del control de la plataforma, creando herramientas que empoderan a las personas en lugar de a los intermediarios.

## Recursos

- [ZODL Sitio web](https://zodl.com/)
- [ZODL Página acerca de nosotros](https://zodl.com/about/)
- [X/Twitter](https://x.com/zodl_app)
- [Josh Swihart en X](https://x.com/jswihart)

## Véase también

- [Electric Coin Company](Electric_Coin_Company.md)
- [Zcash Foundation](Zcash_Foundation.md)
- [Zingo Labs](Zingo_Labs.md)
- [Shielded Labs](Shielded_Labs.md)
