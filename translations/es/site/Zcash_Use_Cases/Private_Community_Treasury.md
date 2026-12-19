# Gestiona una tesorería comunitaria privada con Zcash

<span>Intermedio - 7 min</span>

Mantén y gasta fondos compartidos sin publicar tu saldo, tu historial de gastos ni quiénes forman parte del equipo. Esta guía está dirigida a DAO, programas de subvenciones, equipos de código abierto y otros grupos que gestionan dinero en conjunto.

## Por qué una tesorería pública es un riesgo

En una cadena de bloques transparente, cualquiera puede consultar el saldo de una tesorería, cada pago que realiza y, a menudo, quiénes están detrás. Esto expone los fondos a posibles ataques, presiona decisiones que deberían tomarse internamente y revela tu estrategia a cualquiera que esté observando.

Una tesorería blindada mantiene privados el saldo, los pagos y las contrapartes, mientras que los miembros pueden exigir responsabilidades al grupo mediante registros que ustedes decidan compartir.

## Lo que necesitas

- Una billetera compatible con Zcash blindado, idealmente una con firma de umbral o multifirma para que ninguna persona controle los fondos por sí sola. Consulta [directorio de carteras](/wallets).
- Reglas internas claras sobre quién puede solicitar, aprobar y enviar pagos.
- Un lugar compartido para los registros de la tesorería, como una hoja de cálculo que mantenga el grupo.

## Cómo configurarla

### Paso 1: Decide quién controla los fondos

Que una sola persona tenga la única clave constituye un punto único de fallo, tanto por pérdida como por presiones. Para fondos compartidos, es preferible una billetera que permita que varias personas aprueben un pago, como las billeteras con FROST soporte multifirma. Si empiezan con una sola persona a cargo de la tesorería, déjenlo por escrito y planifiquen pasar a un control compartido.

### Paso 2: Crea la dirección de la tesorería

Crea una billetera dedicada y genera una dirección unificada con un receptor blindado. Guarda la frase de recuperación fuera de línea y asegúrate de que al menos dos miembros de confianza sepan dónde está.

### Paso 3: Define los roles

Separa las responsabilidades:

- **Tesorero:** controla los fondos y envía los pagos aprobados
- **Colaboradores:** solicitan gastos
- **Revisores:** aprueban las solicitudes dentro del grupo

Asocia estos roles con seudónimos o nombres internos, no con identidades públicas.

### Paso 4: Recibe fondos de forma privada

Publica la dirección blindada y pide a los colaboradores que envíen fondos desde billeteras blindadas. Si un colaborador envía fondos desde una dirección transparente, expone su parte del pago.

### Paso 5: Registra internamente cada movimiento

Usa memos junto con un registro fuera de la cadena. Un memo como «Subvención #12 - Pago al desarrollador» vincula cada pago con una decisión. Cada mes, concilia la billetera con tu registro.

### Paso 6: Paga de forma privada

Una vez aprobado el pago, envíalo desde el saldo blindado a la dirección blindada del destinatario. No anuncies los montos ni los destinatarios en canales públicos.

### Paso 7: Informa a los miembros sin revelar la tesorería

Comparte resúmenes periódicos de ingresos y gastos. Si los miembros o auditores necesitan verificar las cifras, dales una [clave de visualización](/zcash-tech/viewing-keys), que muestra la actividad, pero no permite gastar los fondos.

## Errores comunes que debes evitar

- **Usar una dirección transparente para la tesorería.** El saldo y el historial se hacen públicos.
- **Publicar el saldo o la dirección junto al nombre de un miembro del equipo.** Vincula la tesorería con personas concretas.
- **Dar la única clave a una persona.** Una pérdida, una presión o una disputa pueden congelar los fondos.
- **Omitir el registro interno.** Privado no significa que no se lleve un seguimiento.

## Relacionado

- [Quién puede ver tu pago de Zcash](/start-here/who-can-see-your-zcash-payment)
- [Enviar dinero sin vincular la identidad](/zcash-use-cases/send-money-without-linking-identity)
- [Llevar registros con ZEC protegido](/zcash-use-cases/keeping-records-with-shielded-zec)

## Progreso

**Paso 5 de 8**

Entiendes cómo gestionar fondos compartidos de forma privada.

## Siguiente paso

- [Aceptar donaciones privadas como organización sin fines de lucro de EE. UU.](/zcash-use-cases/accept-private-donations-as-a-us-nonprofit)