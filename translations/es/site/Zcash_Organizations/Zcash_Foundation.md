# Zcash Foundation

La **Zcash Foundation (ZF)** es una organización estadounidense sin fines de lucro 501(c)(3) que desarrolla y respalda software de código abierto que preserva la privacidad e infraestructura comunitaria. Mantiene **Zebra**, un nodo de consenso independiente de Zcash, y **FROST**, una biblioteca de firmas de umbral, y organiza el Panel Asesor Comunitario de Zcash (ZCAP) y eventos comunitarios como Zcon. También trabaja más allá de Zcash, por ejemplo, en herramientas de privacidad para la ayuda humanitaria.

<OrgLinks items='[{"label": "Website", "href": "https://zfnd.org/"}, {"label": "Zebra", "href": "https://zebra.zfnd.org/"}, {"label": "FROST", "href": "https://frost.zfnd.org/"}, {"label": "Transparency reports", "href": "https://zfnd.org/category/transparency-reports/"}, {"label": "Donate", "href": "https://zfnd.org/#donate"}]' />

## De un vistazo

| | |
|---|---|
| **Tipo** | Organización estadounidense sin fines de lucro 501(c)(3) con una Junta Directiva |
| **Liderazgo** | David Campbell, director ejecutivo, nombrado el 20 de octubre de 2026. Alex Bornstein, quien dirigió la Fundación desde marzo de 2025, permanecerá en un puesto de transición hasta finales de enero de 2027 |
| **Software** | Zebra (nodo), FROST (firmas de umbral), Zaino y Zallet en la pila Z3 |
| **Comunidad** | Encuestas de ZCAP, Zcon, Zcomm, Zcash Dev Summit, llamadas comunitarias |
| **Otros trabajos** | Shielded Aid Initiative, que lleva herramientas de privacidad a la ayuda humanitaria |
| **Financiación** | Donaciones. No recibe fondos del Fondo de Desarrollo desde noviembre de 2024 |

## Liderazgo

El 20 de octubre de 2026, la Junta Directiva nombró a **David Campbell** director ejecutivo. Tiene cerca de tres décadas de experiencia en el desarrollo y la protección de sistemas: fundó la empresa de seguridad Electric Alchemy, fue director ejecutivo fundador de JumpCloud y director de seguridad en SendGrid hasta su salida a bolsa. Forma parte del ecosistema de Zcash desde 2018, primero como asesor de la empresa que se convirtió en ECC, luego como su director de operaciones durante cuatro años y, en los últimos dos años, como consultor técnico de la Fundación. Sus prioridades iniciales declaradas son mantener Zebra y la infraestructura de la Fundación rápidas, seguras y fiables a medida que más equipos comparten la responsabilidad de Zcash, y hacer que la privacidad sea práctica para la gente común.

Sucede a **Alex Bornstein**, quien se incorporó en 2021 como director de operaciones y pasó a ser director ejecutivo en marzo de 2025. Bornstein anunció que dejaría el cargo y permanecerá hasta finales de enero de 2027 para ayudar con el traspaso.

La Junta Directiva está presidida por Andrew Miller, y sus miembros son voluntarios sin remuneración. Consulta [página del equipo](https://zfnd.org/#our-team) de la Fundación para ver la lista de personal.
## Qué hace

- **Zebra.** La Fundación mantiene Zebra, escrito en Rust. zcashd llegó al final de su vida útil en julio de 2026, y Zebra es el nodo de la Fundación. Zakura, un nodo basado en Zebra liderado por otros equipos, se describe en su propia página. Cuando en junio de 2026 se encontró un error en la solidez del circuito de pruebas de Orchard, la Fundación publicó versiones de emergencia de Zebra que pausaron las acciones de Orchard y luego activaron NU6.2, e implementó [Ironwood](/zcash-tech/ironwood), la actualización que siguió, en Zebra. Consulta [Nodo Zakura](/zcash-tech/zakura-node). Consulta [Zebra](/zcash-tech/zebra-full-node) y [Nodos completos](/zcash-tech/full-nodes).
- **La pila Z3.** Zebra, Zaino (un indexador y servidor de cliente ligero) y Zallet (una billetera de línea de comandos) están pensados para reemplazar el legado zcashd. Consulta [Zaino](/zcash-tech/zaino) para el indexador.
- **FROST.** Un esquema de firma umbral que permite a un grupo firmar sin que ninguna persona tenga la clave completa. FROST v3 se publicó en 2026. Entre los objetivos están finalizar [ZIP 312](https://zips.z.cash/zip-0312), integrar FROST en zcash-devtool y un protocolo de generación distribuida de claves. Consulta [FROST](/zcash-tech/frost).
- **Iniciativa de ayuda protegida.** Programas piloto probados en terreno y asistencia técnica para ayudar a las organizaciones de ayuda a usar herramientas con privacidad desde el diseño, y trabajo en una solución de identidad de conocimiento cero.
- **ZCAP.** El Panel Asesor Comunitario de Zcash es el mecanismo de votación de la Fundación. Se usa para elegir al comité de [Subvenciones comunitarias de Zcash](/zcash-organizations/zcash-community-grants). En 2025, la votación de ZCAP pasó de Helios a Secure Internet Voting, y la primera elección con este sistema tuvo una participación récord. La elección de junio de 2026 para el comité tuvo 14 candidatos, y quienes resultaron elegidos asumieron sus cargos el 1 de julio.
- **Activos de la comunidad.** En 2026, la Fundación asumió la custodia de la organización GitHub Zcash, el dominio z.cash y la cuenta de X @Zcash. ZecHub gestiona la cuenta día a día en virtud de una subvención plurianual.
- **Marca registrada.** La Fundación hace cumplir [Política de marcas registradas de Zcash](https://zfnd.org/new-zcash-trademark-policy/), que recibió junto con la donación de la marca registrada de ECC, para ayudar a las personas a distinguir las fuentes, aplicaciones y servicios oficiales de los fraudulentos.

## Eventos

La Fundación organiza Zcon y apoya eventos comunitarios. Para 2026 anunció:

| Evento | Cuándo y dónde |
|---|---|
| Zcomm | 24 de marzo de 2026, virtual, para quienes construyen la comunidad |
| Cumbre de desarrolladores de Zcash | 8 de mayo de 2026, Roma |
| Zcon7 | 27-29 de octubre de 2026, Cancún, México, durante la semana del décimo aniversario de Zcash. Las entradas fueron gratuitas |

La Cumbre de desarrolladores de Zcash comenzó en Sofía en 2025 y su segunda edición se celebró en Roma en mayo de 2026. Zcon VI en 2025 fue en línea.
## Arborist Calls

La Fundación organiza las Zcash **Arborist Calls**, reuniones recurrentes de desarrollo del protocolo sobre la planificación de actualizaciones de la red, el trabajo de implementación de nodos, las dependencias de las billeteras y la infraestructura, y la investigación del protocolo. Cualquiera puede asistir. Las llamadas alternan entre distintos horarios para que puedan participar colaboradores de diferentes regiones.

- El [Página de las llamadas de Arborist](https://zfnd.org/arborist-calls/) de la Fundación contiene el calendario y los enlaces a las reuniones, que pueden cambiar.
- Las agendas y las actas están en el repositorio [notas-del-arboreto](https://github.com/ZcashCommunityGrants/arboretum-notes), y las grabaciones están en [Lista de reproducción de las llamadas de Arborist de Zcash](https://www.youtube.com/playlist?list=PL40dyJ0UYTLJqD_3PE9qiJTxse-iHnn1G).
- Esta wiki mantiene un [Archivo de llamadas de Arborist](/arborist-calls) con función de búsqueda y una explicación de [Página de Arborist Calls](/zcash-community/arborist-calls).

## Financiamiento y transparencia

Hasta noviembre de 2024, la Fundación recibía una parte del Fondo de Desarrollo en virtud de [ZIP 1014](https://zips.z.cash/zip-1014). Ahora depende de las donaciones, y el uso de sus fondos se detalla en el [Informes de transparencia](https://zfnd.org/category/transparency-reports/) trimestral. La revisión de 2025 señala que publicó informes de todos los trimestres, desde Q4 2024 hasta Q3 2025, y que tiene una calificación de 4 estrellas de Charity Navigator. Consulta los informes para ver los saldos y los gastos, ya que cambian cada trimestre.

## Trabajo de seguridad

En 2025, la Fundación encargó una auditoría Least Authority de los cambios NU6.1 de Zebra y una auditoría externa de las herramientas de cliente y servidor de FROST. En su informe de Q1 2026 indicó que Zebra 4.3.0 corrigió dos fallas críticas: un error de denegación de servicio remoto y un error de consenso que podía provocar una división de la cadena. Su informe de Q2 señala que se publicaron siete versiones de Zebra, incluidas correcciones de seguridad para 13 problemas reportados mediante divulgación responsable, y que los binarios de las versiones son reproducibles y están firmados. Si usas Zebra, lee siempre el [notas de la versión](https://github.com/ZcashFoundation/zebra/releases).

## Páginas relacionadas

- [Subvenciones de la comunidad de Zcash](/zcash-organizations/zcash-community-grants): el comité que el ZCAP de la Fundación elige
- [ZODL](/zcash-organizations/zodl) y [Shielded Labs](/zcash-organizations/shielded-labs): organizaciones con las que trabaja la Fundación
- [Llamadas de Arborist](/zcash-community/arborist-calls): las llamadas recurrentes sobre el protocolo de la Fundación
- [Club AV de ZK](/zcash-organizations/zkav): el grupo de medios comunitarios que comenzó como el A/V Club de la Fundación
- [Ironwood](/zcash-tech/ironwood): la actualización que la Fundación implementó en Zebra

## Fuentes

- [Fundación Zcash: resumen del año 2025](https://forum.zcashcommunity.com/t/zcash-foundation-2025-year-in-review/54401), Zcash, foro comunitario, enero de 2026
- [Zcash Foundation 2026: Gestión responsable e innovación](https://forum.zcashcommunity.com/t/zcash-foundation-2026-stewardship-and-innovation/54477), Zcash, foro comunitario, enero de 2026
- [La Fundación Zcash nombra a David Campbell director ejecutivo](https://zfnd.org/zcash-foundation-names-david-campbell-executive-director/), Zcash Foundation, 20 de octubre de 2026
- [Dejando la Fundación Zcash](https://forum.zcashcommunity.com/t/stepping-down-from-the-zcash-foundation/58381), Alex Bornstein, Zcash, foro comunitario
- [Informe del segundo trimestre de 2026 de la Fundación Zcash](https://zfnd.org/wp-content/uploads/2026/08/Zcash-Foundation-Q2-2026-Report.pdf)
- [La Fundación Zcash anuncia nuevos nombramientos en puestos directivos](https://zfnd.org/zcash-foundation-announces-new-leadership-appointments/), noviembre de 2025
- [La Fundación Zcash corrige 2 vulnerabilidades críticas de Zebra e informa de gastos de 817.000 dólares en el primer trimestre](https://news.bitcoin.com/zcash-foundation-patches-2-critical-zebra-flaws-reports-817k-in-q1-spending/), Bitcoin.com
- [Fundación Zcash](https://zfnd.org/)