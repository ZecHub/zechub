<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Road_To_Quantum_Safe_ZEC.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# El camino hacia ZEC privada resistente a la computación cuántica, explicado de forma sencilla

*De nuevas cerraduras a una casa nueva*

> **Al 20 de dic.:** NU8 se activó en Mainnet el 17 de dic. de 2026 (bloque 3.685.000). Ironwood está activo desde julio de 2026. Tachyon sigue siendo una propuesta. El trabajo en la solución poscuántica continúa.

## En pocas palabras

- En el futuro, las computadoras cuánticas podrían vulnerar la criptografía que protege nuestros activos digitales. Zcash ya está trabajando en ello.
- **Hecho:** NU8 introdujo **Bonsai** (un esquema de firma resistente a la computación cuántica) para las ZEC transparentes. Sapling ahora solo permite retirar fondos. Ironwood (el nuevo pool privado) permite recuperar fondos en caso de que la criptografía cuántica se vulnere.
- **Próximos pasos:** añadir privacidad poscuántica a los pagos blindados y lanzar un nuevo pool blindado poscuántico. La hoja de ruta de ZODL abarca ambos pasos, y [ZIP 219](https://zips.z.cash/zip-0219) se refiere al nuevo pool.
- **Tachyon** busca que Zcash sea más escalable y ofrezca privacidad poscuántica completa.

---

![Infographic: the road to quantum-safe private ZEC in three steps drawn as houses. Step one, Live now: a house with a bonsai lock on the glass shopfront (NU8, transparent ZEC), an exit-only Sapling door and the Ironwood safe, whose funds can be recovered later (ZIP 2005). A note says Ironwood alone does not make Zcash quantum-safe. Step two, Migration and preparation: the same house with a shield-marked lock, and planned post-quantum encryption inside the existing shielded protocol to protect newly created shielded transactions. Step three, Ultimate goal: a castle for a new shielded pool that protects both the security and the privacy of funds against quantum-capable attackers, with designs in progress including Tachyon, not yet activated. A corner box recommends moving Sapling funds to Ironwood with your wallet, in small steps. The bottom line reads: Status as of Dec 20, 2026: plans and drafts. Sources: ZIP 2005, ZIP 219, ZIP 280, Zcash Community Forum.](/content-images/quantum-safe-roadmap.webp)

## Para quién es esta guía

Esta guía está dirigida a quienes tienen ZEC y han oído hablar de Ironwood, Tachyon, Bonsai y las actualizaciones poscuánticas, pero no tienen claro cómo se relacionan entre sí.

<br/>

## El problema en una imagen

Para ilustrarlo, imagina que tus monedas son objetos de valor guardados en una casa cerrada con llave (criptografía de curva elíptica). Una computadora cuántica lo bastante potente podría forzar esas cerraduras, así que necesitamos actualizarlas.

Los principales problemas son el robo, la falsificación y la exposición de los pagos privados. Cada uno se aborda por separado y requiere varias actualizaciones.

<br/>

## Situación actual

### ZEC transparentes: Bonsai (activo)

NU8 introdujo un nuevo tipo de dirección transparente. Las monedas enviadas a estas direcciones están protegidas por **Bonsai** ([ZIP 274](https://zips.z.cash/zip-0274)), un esquema de firma basado en hashes. Usar Bonsai es opcional. Las direcciones antiguas siguen funcionando; obtienes protección adicional si transfieres tus monedas a una dirección Bonsai y tu billetera es compatible. Para obtener más información, consulta el anuncio de [Zcash Foundation](https://forum.zcashcommunity.com/t/60258).

### Sapling: solo permite retirar fondos (activo)

Desde NU8, ya no puedes añadir monedas nuevas al pool Sapling, aunque todavía puedes gastar y retirar las monedas Sapling existentes ([ZIP 219](https://zips.z.cash/zip-0219)).

### Ironwood: el pool recuperable (activo)

Ironwood es el cuarto pool blindado de Zcash y permite recuperar fondos en caso de que la criptografía cuántica se vulnere, mediante un protocolo de recuperación ([ZIP 2005](https://zips.z.cash/zip-2005)). En esencia, es una copia de seguridad segura.

Dos observaciones sobre ZIP 2005:
- Ironwood por sí solo no hace que el protocolo sea seguro frente a la computación cuántica. Es solo un paso en esa dirección.
- Las especificaciones siguen siendo muy generales y aún faltan por definir varias decisiones de diseño.

No puedes recuperar tus fondos de Sprout, Sapling ni Orchard mediante ese método. El plan es transferirlos a Ironwood.

<br/>

## Qué viene después

### Las tres etapas

ZODL describe la transición como una serie de actualizaciones de red ([Zcash: transición hacia la seguridad poscuántica](https://forum.zcashcommunity.com/t/59915)):

1. **Refuerzo.** Añadir firmas poscuánticas a las transacciones transparentes, retirar los pools blindados antiguos y prepararse para futuras actualizaciones. NU8 forma parte de esta etapa ([ZIP 280](https://zips.z.cash/zip-0280)).
2. **Privacidad.** Cifrado poscuántico para las nuevas transacciones blindadas.
3. **Un protocolo blindado poscuántico.** Lanzar un nuevo pool blindado cuya prioridad sea la seguridad y la privacidad. [ZIP 219](https://zips.z.cash/zip-0219) menciona Ironwood y luego Tachyon como pasos en esa dirección.

Aún hay que definir los detalles y el calendario, así que por ahora no hay fechas.

### Dónde encaja Tachyon

Tachyon (el equipo de Sean Bowe) busca que Zcash sea más escalable. Para ello, reduce el tamaño de las transacciones por un factor de 100 y evita que los validadores tengan que gestionar un estado que crece sin parar. La privacidad poscuántica completa es otro beneficio ([Proyecto Tachyon](https://tachyon.z.cash/)). También introduce una nueva forma de sincronizar las billeteras con la blockchain (sincronización con privacidad; consulta la publicación de [Sean Bowe](https://seanbowe.com/blog/tachyon-scaling-zcash-oblivious-synchronization/)). Encontrarás más información sobre la escalabilidad en la página de [Proyecto Tachyon](/zcash-tech/project-tachyon).

<br/>

## Qué debes hacer

1. Si tienes monedas en el pool Sapling, transfiérelas a Ironwood con la herramienta de migración de billeteras. Es mejor hacerlo en pequeñas cantidades a lo largo del tiempo, ya que transferirlo todo de una vez podría revelar más información.
2. Espera a que tu billetera sea compatible con las funciones necesarias para las monedas transparentes. Comprueba siempre que tu billetera sea compatible antes de hacer cambios.

<br/>

## Errores comunes

- **«NU8 ha hecho que todas las ZEC privadas sean seguras frente a la computación cuántica».** NU8 solo abarca la parte transparente. La parte blindada se abordará más adelante.
- **«Ironwood y Tachyon son lo mismo».** Ironwood está activo desde julio de 2026. Tachyon es una propuesta aparte sobre escalabilidad.
- **«Recuperable significa seguro frente a la computación cuántica».** Solo significa que puedes recuperar tus fondos. ZIP 2005 deja claro que Ironwood por sí solo no basta.
- **«Tengo que transferirlo todo ahora».** No hace falta apresurarse ni transferir todos tus fondos de una vez. Puedes seguir gastando tus monedas antiguas y transferirlas cuando quieras con las herramientas de tu billetera.

<br/>

## Glosario

| Término | Significado en palabras sencillas |
|---|---|
| Post-quantum | Diseñado para seguir siendo seguro incluso frente a computadoras cuánticas |
| Bonsai | Una firma basada en hashes que protege las nuevas direcciones transparentes (ZIP 274) |
| Ironwood | El pool blindado más reciente, con notas que pueden recuperarse después de que la criptografía cuántica se vulnere (ZIP 2005) |
| Sapling | Un pool blindado antiguo que ahora solo permite retirar fondos |
| Tachyon | Un diseño de escalabilidad propuesto para Zcash que también aporta privacidad poscuántica |
| Oblivious synchronization | Una nueva forma de sincronizar las billeteras con la red, que usa Tachyon |
| Recovery protocol | Un protocolo futuro para recuperar fondos de las notas de Ironwood después de que la criptografía cuántica se vulnere |

<br/>

## Recursos

- [ZIP 2005: Ironwood Recuperabilidad cuántica](https://zips.z.cash/zip-2005)
- [ZIP 219: Deshabilitar la adición de valor nuevo al pool de valor de cadena de Sapling](https://zips.z.cash/zip-0219)
- [ZIP 280: Implementación de la actualización de red NU8](https://zips.z.cash/zip-0280)
- [ZIP 274: Bonsai, un esquema de firma transparente poscuántico](https://zips.z.cash/zip-0274)
- [Zcash Foro de la comunidad: Transición de Zcash hacia la seguridad poscuántica (ZODL, 4 de dic. de 2026)](https://forum.zcashcommunity.com/t/59915)
- [Zcash Foro de la comunidad: NU8 está activo (Zcash Foundation, 17 de dic. de 2026)](https://forum.zcashcommunity.com/t/60258)
- [Zcash Foro de la comunidad: La ingeniería detrás de Ironwood y lo que viene después (17 de dic. de 2026)](https://forum.zcashcommunity.com/t/60255)
- [Proyecto Tachyon](https://tachyon.z.cash/)
- [Sean Bowe: Tachyon: escalabilidad de Zcash mediante sincronización con privacidad (2 de abr. de 2025)](https://seanbowe.com/blog/tachyon-scaling-zcash-oblivious-synchronization/)

<br/>

## Páginas relacionadas

- [NU8, explicado de forma sencilla](/zcash-tech/nu8)
- [Bonsai, explicado de forma sencilla](/zcash-tech/bonsai)
- [Ironwood](/zcash-tech/ironwood)
- [Proyecto Tachyon](/zcash-tech/project-tachyon)
- [Sapling](/zcash-tech/sapling)
- [¿Es Zcash poscuántico?](/zcash-tech/is-zcash-post-quantum)
- [Seguridad poscuántica](/zcash-tech/post-quantum-security)

_Escrito por [Olly Okeev](https://x.com/OllyOkeev) para ZecHub._
