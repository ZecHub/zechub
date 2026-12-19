<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Pepper_Sync.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zingo 2.0 - Pepper Sync

Pepper Sync es el motor de sincronización de la billetera Zingo, desarrollado por Zingo Labs y publicado como el crate pepper-sync Rust. Encuentra tus fondos protegidos y transacciones escaneando bloques, pero no lee la cadena de principio a fin. Escanea por orden de prioridad, así que primero se procesan los elementos importantes para gastar.

<FaqGlance items='[{"label":"Scanning","text":"Non-linear: block ranges carry a priority, highest first"},{"label":"Spend before sync","text":"Yes, for notes that have already been scanned"},{"label":"Pause and resume","text":"Yes. Sync can be paused, resumed or stopped"},{"label":"Crate","text":"pepper-sync on docs.rs, MIT license","href":"https://docs.rs/pepper-sync"}]' />

> **En resumen:** Pepper Sync escanea primero los bloques importantes, te permite gastar las notas que ya encontró y se puede pausar y reanudar. La documentación del crate no ofrece cifras de velocidad, y esta página tampoco. Última verificación: noviembre de 2026.

## Cómo funciona

Una billetera tiene que comprobar todos los bloques para encontrar pagos a sus direcciones. Pepper Sync lo hace en seis pasos, tal como los describe la documentación del crate:

1. **Establecer los rangos.** La billetera realiza un seguimiento de rangos de bloques. Comienza con un rango desde su última altura más uno hasta la altura de la cadena, y divide y combina rangos a medida que avanza.
2. **Comprobar si hay reorganizaciones.** El motor vuelve a verificar los primeros 10 bloques después de la última altura escaneada. Si falla la continuidad, comprueba bloques anteriores y elimina los datos de la billetera que ya no están en la cadena.
3. **Elegir por prioridad.** Los rangos se clasifican en punta de la cadena, verificación, nota encontrada, histórico y escaneado. Siempre se escanea primero el rango de mayor prioridad.
4. **Obtener y descifrar.** Un cargador transmite bloques compactos en lotes limitados por un presupuesto de salida, lo que mantiene estable el uso de memoria. Los hilos de trabajo prueban el descifrado de notas y construyen transacciones en paralelo.
5. **Escanear por fragmento.** Los datos de subárboles del servidor inicializan los árboles de notas de la billetera. El escaneo se organiza por fragmento, por lo que las salidas descifradas pueden estar disponibles para gastar antes.
6. **Detectar gastos.** Los mapas de nullifiers y outpoints revelan cuándo se gastan tus notas. Cuando se encuentra uno, los bloques a su alrededor pasan a tener prioridad de nota encontrada.

<div className="my-5 mx-auto max-w-[420px]"><img src="/content-images/9b612cbd-f24d-4472-9b87-0f2c908bb368-eb34a722a2.webp" alt="Simplified flow of Pepper Sync" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

<details>
<summary>Mostrar el flujo detallado</summary>

<div className="my-5 mx-auto max-w-[420px]"><img src="/content-images/119c13ec-76be-42bd-b558-762d09275a1b-8ba7a18302.webp" alt="Detailed flow of Pepper Sync" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

</details>

Una sincronización lineal antigua es como leer un libro largo desde la primera página antes de poder decir nada sobre él. Pepper Sync lleva la cuenta de las páginas leídas, lee primero los capítulos que determinan qué puedes gastar y te permite actuar antes de llegar a la última página.

## Configuración

- **Nivel de rendimiento.** Bajo, Medium, Alto o Máximo. Determina cuántas salidas se cargan a la vez y hasta qué tamaño puede crecer el mapa de nullifiers. En los niveles Bajo y Medium, el mapa solo contiene la punta de la cadena.
- **Descubrimiento de direcciones transparentes.** Un límite de salto y los ámbitos de direcciones (externas, internas y de reembolso o efímeras) controlan hasta dónde busca el motor direcciones transparentes.

## Privacidad

El descifrado de prueba se realiza en tu dispositivo, así que tus claves permanecen contigo. La sincronización sigue comunicándose con un servidor de billetera ligera, que puede ver tu dirección IP y el momento de tu actividad, aunque no puede leer las cantidades protegidas ni los memos. [Nodos de billetera ligera](/zcash-tech/lightwallet-nodes) lo explica y describe cómo reducir este riesgo.

## Preguntas frecuentes

<FaqItem q="Can I spend before the sync finishes?">

Sí, para las notas que ya se han escaneado. Los fondos en rangos que aún esperan ser escaneados todavía no están disponibles.

</FaqItem>

<FaqItem q="What happens if I close the app or lose my connection?">

Sync no empieza de nuevo. El motor se puede pausar y reanudar, y la billetera lleva la cuenta de los rangos de bloques que ha escaneado.

</FaqItem>

<FaqItem q="How long does the first sync take?">

Depende de tu dispositivo, tu conexión, el servidor y la antigüedad de la billetera. La documentación del crate no ofrece cifras de rendimiento y esta página no incluye pruebas comparativas, así que no hay ninguna cifra que citar.

</FaqItem>

<FaqItem q="Is Pepper Sync a wallet?">

No. Es el motor que hay dentro de Zingo. Instalas Zingo y Pepper Sync se ejecuta en segundo plano.

</FaqItem>

<FaqItem q="Does faster scanning change what the server can see?">

No. Pepper Sync cambia el orden en que se escanean los bloques, no lo que el servidor averigua sobre tu conexión.

</FaqItem>

## Primeros pasos

1. Obtén Zingo desde los canales oficiales de [Zingo Labs](https://github.com/zingolabs).
2. Crea una billetera o restaura una con tu frase semilla. Zingo Labs tiene una [Video de Zingo 2.0](https://www.youtube.com/watch?v=FREwMzf_LlM).
3. Deja que se complete la primera sincronización. Puedes seguir el progreso en la aplicación, como en este [Publicación de Zingo Labs](https://x.com/ZingoLabs/status/1961871338441724191).
4. Envía y recibe ZEC protegidos una vez que se hayan escaneado tus notas.

## Páginas relacionadas

- [Sincronización de la billetera de Zcash](/zcash-tech/zcash-wallet-syncing): cómo funciona la sincronización de billeteras en todo el ecosistema de Zcash
- [Nodos de billetera ligera](/zcash-tech/lightwallet-nodes): los servidores con los que se sincroniza una billetera ligera como Zingo
- [Zaino](/zcash-tech/zaino): el indexador desarrollado por el equipo de Zingo
- [Carteras](/using-zcash/wallets): el directorio de billeteras de Zcash

## Para aprender más

- [documentación del crate pepper-sync](https://docs.rs/pepper-sync)
- [Repositorios de código de Zingo Labs](https://github.com/zingolabs)
- [Zingo Labs en X](https://twitter.com/ZingoLabs)
- [Foro de la comunidad de Zcash](https://forum.zcashcommunity.com/)