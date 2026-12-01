# Preguntas del tutor: presupuesto, legalidad, contrato, seguridad, soporte y venta

**Fecha**: 2026-12-01. **Origen**: el tutor le pidió a la autora tener en cuenta estos temas para la defensa de febrero.

**Alcance de este documento**:
- **Qué tiene hoy la plataforma**: con evidencia en el repositorio.
- **Qué exige la normativa**: con la fuente oficial consultada.
- **Qué falta**.
- **Qué se propone**.

Las decisiones de negocio y las legales son de la autora: quedan como cuestiones abiertas (CP-45 a CP-50). Los textos legales finales tienen que revisarlos un abogado o los tutores.

**Fuentes legales** consultadas en [argentina.gob.ar/normativa](https://www.argentina.gob.ar/normativa) el 2026-12-01:
- Ley 25.326 de Protección de los Datos Personales (arts. 9, 10, 21 y 25);
- Resolución AAIP 47/2018 (medidas de seguridad recomendadas);
- Ley 24.240 de Defensa del Consumidor (art. 34).

Lo que se cita de memoria se marca **«a verificar»**.

---

## 1. ¿Cuál es el presupuesto del servicio?

Hay dos números distintos: **cuánto cuesta mantenerlo** y **cuánto se le cobra al cliente**.

### 1.1 Costo de operación (lo que paga evidentIA)

**Costos fijos por mes**:

| Concepto | Hoy (MVP) | Fuente |
|---|---|---|
| Servidor EC2 `t3.small` con disco de 30 GB | USD 18 | `docs/guias/despliegue-aws.md` |
| IP fija | USD 3,60 | ídem |
| DNS (Route 53) | USD 0,50 | Terraform `dns.tf` |
| Monitoreo (5 métricas en CloudWatch) | USD 1,50 | funcionalidad 053 |
| S3, correo (SES), Parameter Store, Systems Manager | menos de USD 1 con este volumen | ídem |
| reCAPTCHA | USD 0 hasta 10.000 verificaciones por mes | funcionalidad 051 |
| Dominio `evidentiaa.com.ar` | pago anual en DonWeb, en pesos | **a completar por la autora** |
| **Total** | **≈ USD 25 por mes** | |

**Costos variables, por uso**:

| Concepto | Costo | Cuándo |
|---|---|---|
| Sello en Hedera *mainnet* | USD 0,0008 por mensaje (una imagen o un informe) | Hoy es *testnet*, gratis (CP-26) |
| Verificación de identidad del Referente (Identik) | según cotización | Una vez por aseguradora (CP-41) |
| Firma del PDF (Identik, opcional) | USD 0,27 a 0,42 por informe | Solo si se decide (CP-42) |
| Comisión de Mercado Pago | porcentaje del cobro, según el plazo de acreditación | **a verificar** en la tabla de Mercado Pago al fijar precios |

**Ejemplo**: una aseguradora que analiza 500 fotos por mes en *mainnet* suma unos USD 0,80 de sellos. **El costo variable es despreciable frente al fijo.**

**Créditos de AWS**: hoy se pagan con créditos gratuitos (saldo de USD 76 que vencen el 25/12/2026, captura de la autora del 2026-12-01). Desde esa fecha y hasta la defensa de febrero hay que contar **≈ USD 25 por mes de dinero real**, unos USD 50 a 75 en total (CP-45).

**Escala comercial**: si pasa a producción comercial, conviene llevar la base de datos a un servicio administrado con copias automáticas (RDS) y el servidor a uno de 4 GB. Eso lleva el costo a **≈ USD 70 a 90 por mes** (**a verificar** con la calculadora de AWS) y mejora la disponibilidad y la recuperación.

### 1.2 Precio al cliente (lo que paga el abogado o la aseguradora)

Está abierto desde noviembre (CP-38): hoy la plataforma muestra «A confirmar». Se propone **fijar el precio por valor, con un piso por costo**:

- **Piso**: el precio de todos los planes tiene que cubrir el costo fijo, el soporte (horas de una persona) y la comisión de cobro, con margen.
- **Techo de referencia**: lo que cuesta la alternativa del cliente.
  - Para el abogado: una pericia informática de parte.
  - Para la aseguradora: el costo de un siniestro fraudulento pagado y el de mandar un caso a verificación.

  La autora tiene que relevar esos dos valores (entrevistas del relevamiento o consulta a peritos).
- **Forma de los planes**:
  - la cuenta personal del abogado sigue **gratuita**, como puerta de entrada (decisión vigente);
  - los planes Básico y Profesional son **mensuales**, con límites de miembros, análisis e imágenes (ya implementados).
- **Plan para aseguradoras grandes**: precio por volumen y contrato aparte (ver §3).

---

## 2. ¿Cumple con la normativa legal para vender software?

| Tema | Qué exige | Estado en evidentIA | Qué falta |
|---|---|---|---|
| **Seguridad de los datos** | Ley 25.326, art. 9: el responsable debe adoptar «las medidas técnicas y organizativas que resulten necesarias para garantizar la seguridad y confidencialidad de los datos personales». La AAIP publica medidas recomendadas (Res. 47/2018): control de acceso, respaldo y recuperación, gestión de vulnerabilidades, destrucción de la información, incidentes de seguridad y entornos de desarrollo | **Cubierto en lo técnico**: revisión OWASP Top 10 (`docs/arquitectura/seguridad.md`), cifrado en tránsito y en reposo, respaldos diarios, auditoría, retención y borrado, dependencias revisadas en cada cambio, monitoreo | Un **plan de respuesta a incidentes escrito** (punto G de la Res. 47/2018). Se agrega en este cambio: [plan de respuesta a incidentes](../guias/plan-de-respuesta-a-incidentes.md) |
| **Confidencialidad** | Art. 10: secreto profesional de quien interviene en el tratamiento | La plataforma no cede datos; los Términos dicen que las imágenes se usan solo para prestar el servicio | Cláusula de confidencialidad explícita en el contrato (§3) |
| **Inscripción de la base** | Art. 21: inscripción en el registro de la AAIP | **No inscripta** | Trámite ante la AAIP (Registro Nacional de Bases de Datos). Que corresponda y cómo se hace lo decide la autora con un abogado (**CP-46**) |
| **Datos que carga el cliente** | Art. 25: quien trata datos «por cuenta de terceros» no puede usarlos para otro fin ni cederlos, y al terminar el contrato debe destruirlos | Las fotos de las personas afectadas las cargan el abogado o la aseguradora: evidentIA es **encargada del tratamiento**. La retención (funcionalidad 015) ya destruye los casos vencidos | Escribirlo en el contrato con las organizaciones: un acuerdo de tratamiento de datos (§3) |
| **Datos en el exterior** | Transferencia internacional (Ley 25.326, art. 12) | Los servidores están en AWS **Irlanda (Unión Europea)**. Argentina reconoce a los países de la UE con protección adecuada (Disposición DNPDP 60/2016, **a verificar**) | Mencionarlo en la Política de Privacidad, que hoy nombra a AWS pero no la región |
| **Defensa del consumidor** | Si el cliente es consumidor (Ley 24.240 y Código Civil y Comercial): información clara, revocación de la aceptación (art. 34; plazo de 10 días para contratos a distancia según el Código Civil y Comercial, **a verificar**) y, en ventas por internet, «botón de arrepentimiento» y «botón de baja» (Res. SCI 424/2020 y 316/2018, **a verificar**) | Los clientes son estudios jurídicos y aseguradoras, que usan el servicio para su actividad: en general **no son consumidores**. Un abogado que paga a título personal podría serlo | Decidir con un abogado si se aplica. Si se aplica, sumar la baja en un clic y la revocación en el pago (**CP-47**) |
| **Contrato por internet** | Contratos por adhesión y a distancia (Código Civil y Comercial): cláusulas claras y no abusivas, aceptación expresa | La aceptación expresa con casilla ya existe y queda registrada con la versión de los Términos (RF01) | Completar los Términos (§3) |
| **Facturación** | Inscripción en ARCA (monotributo o responsable inscripto), factura electrónica por cada cobro | No hay facturación: el cobro es simulado | Alta fiscal de la autora o de una sociedad, y factura por cada pago de Mercado Pago (**CP-48**) |
| **Propiedad intelectual** | El software está protegido por la Ley 11.723 (incluye los programas desde la Ley 25.036, **a verificar**) | Código propio en el repositorio | **Licencias de los datos**: la red neuronal se entrena con conjuntos **no comerciales** (`docs/informe-final/insumos.md`). **Una versión comercial tiene que reentrenarse con datos de licencia compatible**: es el riesgo legal más concreto para vender |
| **Que no sea una pericia** | Evitar el ejercicio de una profesión que no corresponde | Los resultados son **indicios, no veredictos**, con la recomendación de consultar a un perito (RN27, ADR-0017) en la pantalla, en el PDF y en los Términos | — |

**Respuesta corta para la defensa**: en lo técnico, la plataforma cumple las medidas de seguridad que pide la ley y recomienda la AAIP, y lo documenta. Para venderla falta el trabajo legal y comercial:
- inscribir la base de datos;
- completar el contrato;
- el alta fiscal;
- reentrenar la red neuronal con datos de uso comercial.

---

## 3. ¿Qué contrato acepta el cliente al pagar?

**Hoy** acepta dos documentos, con una casilla al registrarse; la versión queda registrada.
- **Términos de Uso**, versión 1.0 provisoria. Dicen qué ofrece, que los resultados son indicios, la responsabilidad por la cuenta, el uso de las imágenes, las organizaciones y los planes, y los cambios de términos.
- **Política de Privacidad**: qué datos se tratan y para qué, cuánto se conservan, la seguridad, las cookies, quién los trata y los derechos.

**Lo que le falta para ser un contrato comercial**: se propone un esquema de **Términos del Servicio** para que lo revise un abogado (**CP-49**):

1. **Partes y objeto**: quién presta el servicio (persona o sociedad, con CUIT) y qué incluye cada plan.
2. **Precio, renovación y baja**:
   - cobro mensual por adelantado;
   - renovación;
   - cómo se da de baja;
   - qué pasa con lo pagado;
   - aviso previo de cambios de precio.
3. **Nivel de servicio** (§5): disponibilidad objetivo, tiempos de respuesta y qué pasa si no se cumplen (por ejemplo, días de servicio sin cargo).
4. **Naturaleza del resultado**: indicios técnicos, no pericia ni veredicto. Es la cláusula más importante para limitar la responsabilidad.
5. **Responsabilidad**: límite de la responsabilidad de evidentIA (por ejemplo, hasta lo pagado en los últimos 12 meses), salvo dolo o culpa grave.
6. **Datos personales y confidencialidad**:
   - evidentIA trata las fotos **por cuenta del cliente** (art. 25), solo para prestar el servicio;
   - las destruye al vencer el plazo de retención o al terminar el contrato;
   - lista de quienes la ayudan a prestarlo: AWS, Google, Mercado Pago, Identik y Hedera, que recibe solo huellas;
   - aviso de incidentes (§4).
7. **Uso permitido**: solo imágenes que el cliente tenga derecho a usar, sin intentos de vulnerar la plataforma.
8. **Propiedad intelectual**: el software es de evidentIA; las imágenes y los casos, del cliente; el cliente puede exportar sus datos (ya implementado, funcionalidad 014).
9. **Suspensión** por falta de pago o por mal uso.
10. **Ley aplicable y jurisdicción**: ley argentina y tribunales a definir.
11. **Cambios del contrato**: aviso y nueva aceptación (ya implementado).

Las aseguradoras grandes suelen pedir su propio contrato: alcanza con que el estándar sea claro y se pueda adaptar.

---

## 4. ¿Qué pasa si te hackean y te roban mis datos?

### 4.1 Qué hace hoy la plataforma para que no pase, y para que duela menos

- **Prevención** (revisión OWASP de la funcionalidad 030):
  - contraseñas con bcrypt;
  - bloqueo por intentos y reCAPTCHA en los formularios públicos;
  - límites de pedidos en Nginx;
  - permisos por caso y por rol;
  - enlaces a los archivos que vencen en 5 minutos;
  - sin acceso SSH: solo Systems Manager;
  - secretos fuera del código;
  - dependencias revisadas en cada cambio (el 2026-12-01 el control frenó una vulnerabilidad de React Router antes de llegar a producción).
- **Menos daño si pasa**:
  - todo está cifrado en reposo (S3, disco y parámetros) y en tránsito;
  - la plataforma guarda lo mínimo: no guarda tarjetas, porque las cobra Mercado Pago;
  - los casos se destruyen al vencer su plazo de retención.
- **Integridad comprobable**: la huella de cada imagen y de cada informe está sellada en Hedera. Si alguien alterara un informe, se nota al verificarlo, incluso sin evidentIA (funcionalidad 048).
- **Detección**: la auditoría registra cada acción con su IP y el monitoreo avisa por correo ante caídas o fallas (funcionalidad 053).

### 4.2 Qué se hace si pasa

En Argentina la Ley 25.326 **no obliga hoy a notificar** una filtración en un plazo fijo, a diferencia del reglamento europeo, que exige 72 horas. La Res. AAIP 47/2018 recomienda tener un procedimiento de **detección, evaluación, contención y respuesta** ante incidentes.

Se propone comprometerse por contrato a un estándar más exigente que el mínimo legal: **avisar a los clientes afectados y a la AAIP dentro de las 72 horas** de confirmado un incidente con datos personales.

El paso a paso está en el [plan de respuesta a incidentes](../guias/plan-de-respuesta-a-incidentes.md): contener, evaluar el alcance, avisar, corregir y aprender.

**Responsabilidad**:
- La responsable del tratamiento frente a sus usuarios es evidentIA, y frente a las fotos de terceros es el cliente (§2).
- Si hubo culpa por falta de medidas, puede haber responsabilidad civil y sanciones de la AAIP.
- Para una versión comercial conviene un **seguro de ciberriesgo** (**CP-50**).

---

## 5. ¿Cuál es el tiempo de respuesta ante un fallo?

**Hoy** el compromiso está en el requisito RNF15:
- **disponibilidad objetivo**: 99 % mensual, sin contar el mantenimiento anunciado;
- **RPO de 24 horas**: como mucho se pierde un día de datos, porque el respaldo es diario a las 06:30;
- **RTO de 8 horas**: en ese tiempo se vuelve a funcionar desde un respaldo.

**Detección**: el monitoreo mide cada 15 minutos y avisa por correo **en 30 minutos como mucho** si la plataforma no responde (053).

**Propuesta de tiempos de respuesta para el contrato** (MVP con una sola persona de soporte; a validar con la autora):

| Severidad | Ejemplo | Primera respuesta | Solución o alternativa |
|---|---|---|---|
| Crítica | La plataforma no responde o hay un incidente de seguridad | 2 horas (todos los días, de 8 a 22) | 8 horas (RTO) |
| Alta | No se pueden analizar fotos o generar informes | 4 horas hábiles | 1 día hábil |
| Media | Una función secundaria falla | 1 día hábil | 5 días hábiles |
| Consulta | Dudas de uso | 2 días hábiles | — |

**Para producción comercial**:
- la base en un servicio administrado con copias continuas (RPO de minutos);
- un segundo servidor en otra zona;
- monitoreo cada 5 minutos;
- con eso la disponibilidad puede subir a 99,5 %.

Hay que probar la restauración de un respaldo antes de la defensa: RNF15 CA3 lo exige y todavía no se hizo en producción.

---

## 6. ¿Por dónde vender la plataforma?

Los clientes son **profesionales y empresas** (B2B), no público general. Los canales se eligen por dónde están ellos.

| Canal | Para quién | Rol | Prioridad |
|---|---|---|---|
| **LinkedIn** | Abogados, estudios, gerentes de siniestros de aseguradoras | Principal: perfil de la empresa, publicaciones con casos y el video promocional ([guion](../marca/guion-video-promocional.md)), mensajes directos a responsables de siniestros | Alta |
| **Colegios de abogados** (CPACF, colegios provinciales) | Abogados | Charlas o capacitaciones, convenios con descuento para matriculados | Alta |
| **Venta directa a aseguradoras** | Responsables de siniestros y de prevención del fraude | Demo con casos reales, prueba gratuita de un mes y contrato por volumen. Son pocas (192 en el catálogo de la SSN) y cada una vale mucho | Alta |
| **Cámaras y eventos del sector** (asociaciones de aseguradoras, jornadas de fraude en seguros, congresos de derecho) | Aseguradoras y abogados | Presencia y contactos | Media |
| **Instagram** | Abogados jóvenes y estudiantes | Secundario: alcance y marca, con videos cortos | Baja-media |
| **Facebook** | — | No es donde están los clientes objetivo | Baja |
| **Sitio web y buscadores** | Quien busca «verificar foto siniestro» o «foto editada prueba» | La portada ya existe; sumar contenidos que respondan esas búsquedas | Media |

**Embudo propuesto**:
1. Ver un contenido en LinkedIn, en un colegio o en un evento.
2. Crear la cuenta personal gratuita.
3. Analizar los primeros casos.
4. Pasar al plan del estudio.

Para aseguradoras: demo, prueba y contrato. **Indicadores**:
- cuentas creadas por mes;
- porcentaje que pasa a un plan pago;
- aseguradoras en prueba y aseguradoras que contratan.

---

## Cuestiones abiertas que genera

| Código | Pregunta | Propuesta provisoria |
|---|---|---|
| CP-45 | ¿Cómo se paga la infraestructura entre el fin de los créditos de AWS (25/12/2026) y la defensa? | Pagar ≈ USD 25 por mes con una tarjeta y mantener la alerta de presupuesto en USD 30 |
| CP-46 | ¿Se inscribe la base de datos en el registro de la AAIP? | Consultarlo con un abogado o con los tutores; si corresponde, inscribirla antes de vender |
| CP-47 | ¿Se aplica la Ley de Defensa del Consumidor a los abogados que pagan a título personal? | Considerar que sí por prudencia: baja simple y revocación en el pago |
| CP-48 | ¿Quién factura: la autora como monotributista o una sociedad? | Monotributo para empezar; sociedad (SAS) si crece |
| CP-49 | Texto definitivo de los Términos del Servicio con las cláusulas del §3 | El agente redacta un borrador; lo revisa un abogado |
| CP-50 | ¿Se contrata un seguro de ciberriesgo para la versión comercial? | Sí, al empezar a cobrar |
