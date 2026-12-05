window.DOMAINS = [
  { id: 1, name: 'Conceptos de la nube', weight: 24, color: '#00C8FF', icon: 'cloud' },
  { id: 2, name: 'Seguridad y cumplimiento', weight: 30, color: '#FF9900', icon: 'shield' },
  { id: 3, name: 'Tecnología y servicios en la nube', weight: 34, color: '#00377D', icon: 'server' },
  { id: 4, name: 'Facturación, precios y soporte', weight: 12, color: '#2BB673', icon: 'coin' }
];

window.LESSONS = [
  /* DOMINIO 1 */
  {
    id: 'l11', d: 1, minutes: 12,
    title: '¿Qué es la computación en la nube?',
    summary: 'Definición, ventajas de la nube, modelos de servicio y modelos de implementación.',
    html: `
      <p>La <strong>computación en la nube</strong> es la entrega bajo demanda de recursos de TI (cómputo, almacenamiento, bases de datos, redes, software) a través de Internet, con <strong>pago por uso</strong>. En lugar de comprar y mantener servidores físicos, accedes a ellos cuando los necesitas.</p>
      <h3>Las 6 ventajas de la nube de AWS</h3>
      <ol>
        <li><strong>Cambiar gastos fijos (CapEx) por gastos variables (OpEx):</strong> pagas solo por lo que consumes.</li>
        <li><strong>Beneficiarse de economías de escala masivas:</strong> AWS agrega el uso de cientos de miles de clientes y ofrece precios más bajos.</li>
        <li><strong>Dejar de adivinar la capacidad:</strong> escalas hacia arriba o hacia abajo según la demanda real.</li>
        <li><strong>Aumentar la velocidad y la agilidad:</strong> los recursos están disponibles en minutos, no en semanas.</li>
        <li><strong>Dejar de gastar en operar centros de datos:</strong> te enfocas en tus clientes, no en la infraestructura.</li>
        <li><strong>Hacerse global en minutos:</strong> despliegas en múltiples Regiones del mundo con pocos clics.</li>
      </ol>
      <h3>Modelos de servicio</h3>
      <table class="tbl">
        <tr><th>Modelo</th><th>Qué gestionas tú</th><th>Ejemplo AWS</th></tr>
        <tr><td><strong>IaaS</strong> (Infraestructura como servicio)</td><td>SO, aplicaciones, datos</td><td>Amazon EC2</td></tr>
        <tr><td><strong>PaaS</strong> (Plataforma como servicio)</td><td>Aplicación y datos</td><td>AWS Elastic Beanstalk</td></tr>
        <tr><td><strong>SaaS</strong> (Software como servicio)</td><td>Solo el uso del software</td><td>Amazon WorkMail, Amazon Chime</td></tr>
      </table>
      <h3>Modelos de implementación</h3>
      <ul>
        <li><strong>Nube (cloud-native):</strong> toda la aplicación se ejecuta en la nube.</li>
        <li><strong>Híbrido:</strong> conecta recursos en la nube con infraestructura local (on-premises).</li>
        <li><strong>Local (on-premises / nube privada):</strong> recursos en tu propio centro de datos, usando virtualización.</li>
      </ul>`,
    keyPoints: ['Pago por uso y bajo demanda', 'Memoriza las 6 ventajas de la nube', 'IaaS: Amazon EC2. PaaS: Elastic Beanstalk. SaaS: software listo para usar', 'Híbrido: nube conectada con infraestructura local'],
    tip: 'Si una pregunta habla de "no adivinar la capacidad" o "escalar según la demanda", la respuesta suele ser elasticidad.'
  },
  {
    id: 'l12', d: 1, minutes: 10,
    title: 'AWS Well-Architected Framework',
    summary: 'Los 6 pilares para diseñar arquitecturas seguras, eficientes y confiables.',
    html: `
      <p>El <strong>AWS Well-Architected Framework</strong> reúne buenas prácticas para diseñar y operar cargas de trabajo en la nube. La herramienta gratuita <strong>AWS Well-Architected Tool</strong> permite revisar tus cargas de trabajo frente a estos pilares.</p>
      <h3>Los 6 pilares</h3>
      <table class="tbl">
        <tr><th>Pilar</th><th>Enfoque</th></tr>
        <tr><td><strong>Excelencia operativa</strong></td><td>Ejecutar y monitorear sistemas; automatizar cambios; aprender de los fallos (infraestructura como código).</td></tr>
        <tr><td><strong>Seguridad</strong></td><td>Proteger datos, sistemas y activos; trazabilidad; mínimo privilegio; cifrado.</td></tr>
        <tr><td><strong>Fiabilidad</strong></td><td>Recuperarse de fallos, escalar horizontalmente, probar procedimientos de recuperación.</td></tr>
        <tr><td><strong>Eficiencia del rendimiento</strong></td><td>Usar los recursos informáticos de forma eficiente; experimentar con más frecuencia; usar arquitecturas serverless.</td></tr>
        <tr><td><strong>Optimización de costos</strong></td><td>Evitar gastos innecesarios; adoptar modelo de consumo; medir la eficiencia.</td></tr>
        <tr><td><strong>Sostenibilidad</strong></td><td>Minimizar el impacto ambiental; maximizar el uso de recursos.</td></tr>
      </table>
      <h3>Principios de diseño en la nube</h3>
      <ul>
        <li>Diseñar para el fallo (<em>design for failure</em>): nada falla si todo se diseña asumiendo que puede fallar.</li>
        <li>Desacoplar componentes (por ejemplo con Amazon SQS).</li>
        <li>Implementar elasticidad (Auto Scaling).</li>
        <li>Pensar en paralelo y automatizar.</li>
      </ul>`,
    keyPoints: ['6 pilares: Excelencia operativa, Seguridad, Fiabilidad, Eficiencia del rendimiento, Optimización de costos y Sostenibilidad', 'Well-Architected Tool es gratuita', 'Fiabilidad significa recuperarse de fallos', 'Desacoplar y diseñar para el fallo'],
    tip: 'Truco para memorizar los pilares: "O-S-F-E-C-S" (Operativa, Seguridad, Fiabilidad, Eficiencia, Costos, Sostenibilidad).'
  },
  {
    id: 'l13', d: 1, minutes: 12,
    title: 'Migración a la nube y AWS CAF',
    summary: 'AWS Cloud Adoption Framework, las 7 R de migración y servicios de migración.',
    html: `
      <h3>AWS Cloud Adoption Framework (AWS CAF)</h3>
      <p>Guía para que las organizaciones planifiquen su transformación a la nube. Se organiza en <strong>6 perspectivas</strong>:</p>
      <div class="grid2">
        <div class="mini-card"><strong>Capacidades de negocio</strong><ul><li><strong>Negocio:</strong> alinear inversiones de TI con resultados de negocio.</li><li><strong>Personas:</strong> cultura, capacitación y gestión del cambio.</li><li><strong>Gobernanza:</strong> riesgo, beneficios y gestión de portafolio.</li></ul></div>
        <div class="mini-card"><strong>Capacidades técnicas</strong><ul><li><strong>Plataforma:</strong> arquitectura y entrega de la plataforma cloud.</li><li><strong>Seguridad:</strong> confidencialidad, integridad y disponibilidad.</li><li><strong>Operaciones:</strong> operar y recuperar servicios según acuerdos de nivel.</li></ul></div>
      </div>
      <h3>Las 7 R de migración</h3>
      <table class="tbl">
        <tr><th>Estrategia</th><th>Descripción</th></tr>
        <tr><td><strong>Rehost</strong> ("lift and shift")</td><td>Mover la aplicación tal cual a la nube.</td></tr>
        <tr><td><strong>Replatform</strong> ("lift, tinker and shift")</td><td>Pequeñas optimizaciones sin cambiar la arquitectura (ej. pasar a Amazon RDS).</td></tr>
        <tr><td><strong>Refactor / Re-architect</strong></td><td>Rediseñar usando capacidades nativas de la nube (serverless, microservicios).</td></tr>
        <tr><td><strong>Repurchase</strong></td><td>Cambiar a un producto distinto, normalmente SaaS.</td></tr>
        <tr><td><strong>Relocate</strong></td><td>Mover infraestructura (ej. VMware) sin comprar hardware nuevo.</td></tr>
        <tr><td><strong>Retain</strong></td><td>Mantener en local por ahora.</td></tr>
        <tr><td><strong>Retire</strong></td><td>Eliminar aplicaciones que ya no se necesitan.</td></tr>
      </table>
      <h3>Servicios de migración</h3>
      <ul>
        <li><strong>AWS Migration Hub:</strong> seguimiento centralizado de migraciones.</li>
        <li><strong>AWS Application Migration Service (MGN):</strong> rehost automatizado de servidores.</li>
        <li><strong>AWS Database Migration Service (DMS):</strong> migra bases de datos con mínimo tiempo de inactividad; junto con <strong>AWS SCT</strong> convierte esquemas entre motores distintos.</li>
        <li><strong>AWS Snowball Edge:</strong> dispositivo físico para transferir terabytes/petabytes cuando la red es lenta o costosa.</li>
        <li><strong>AWS DataSync:</strong> transferencia de datos en línea entre almacenamiento local y AWS.</li>
      </ul>`,
    keyPoints: ['CAF: Negocio, Personas, Gobernanza, Plataforma, Seguridad y Operaciones', 'Rehost es "lift and shift"', 'Repurchase es pasar a un SaaS', 'Snowball Edge para grandes volúmenes sin red suficiente'],
    tip: 'Personas trata la capacitación y la cultura; Gobernanza trata el riesgo y el portafolio. Son las perspectivas que más se confunden.'
  },
  {
    id: 'l14', d: 1, minutes: 8,
    title: 'Economía de la nube',
    summary: 'CapEx vs OpEx, costo total de propiedad (TCO) y optimización.',
    html: `
      <h3>CapEx vs OpEx</h3>
      <ul>
        <li><strong>CapEx (gasto de capital):</strong> inversión inicial en activos físicos (servidores, centros de datos).</li>
        <li><strong>OpEx (gasto operativo):</strong> pago continuo por el consumo de servicios. La nube convierte CapEx en OpEx.</li>
      </ul>
      <h3>Costo total de propiedad (TCO)</h3>
      <p>Al comparar on-premises vs nube se deben considerar costos <strong>directos</strong> (hardware, licencias) e <strong>indirectos</strong>: energía, refrigeración, espacio físico, personal de operaciones, seguridad física, mantenimiento y tiempo para aprovisionar.</p>
      <h3>Conceptos clave</h3>
      <ul>
        <li><strong>Elasticidad:</strong> aumentar o disminuir recursos automáticamente según la demanda.</li>
        <li><strong>Escalabilidad:</strong> capacidad de crecer para atender más carga.</li>
        <li><strong>Alta disponibilidad:</strong> operar sin interrupciones usando múltiples zonas de disponibilidad.</li>
        <li><strong>Agilidad:</strong> experimentar rápido y a bajo costo.</li>
        <li><strong>Rightsizing:</strong> ajustar el tipo y tamaño de recursos al uso real (AWS Compute Optimizer ayuda).</li>
      </ul>
      <h3>Licenciamiento</h3>
      <p>Puedes usar <strong>licencias incluidas</strong> (el precio incluye la licencia) o <strong>BYOL</strong> (<em>Bring Your Own License</em>), reutilizando licencias existentes, por ejemplo en Amazon EC2 Dedicated Hosts.</p>`,
    keyPoints: ['La nube es gasto operativo (OpEx)', 'El TCO incluye costos indirectos: energía, personal y espacio', 'Elasticidad y escalabilidad no son lo mismo', 'BYOL con Hosts dedicados'],
    tip: 'Las preguntas de TCO suelen preguntar qué costos ELIMINA la nube: hardware, energía, refrigeración y espacio del centro de datos.'
  },

  /* DOMINIO 2 */
  {
    id: 'l21', d: 2, minutes: 10,
    title: 'Modelo de responsabilidad compartida',
    summary: 'Qué protege AWS y qué protege el cliente.',
    html: `
      <p>La seguridad en AWS es una responsabilidad compartida:</p>
      <div class="grid2">
        <div class="mini-card accent-aws"><strong>AWS: seguridad DE la nube</strong><ul><li>Seguridad física de los centros de datos</li><li>Hardware, red global y virtualización (hipervisor)</li><li>Infraestructura de Regiones, AZ y ubicaciones de borde</li><li>Software de servicios administrados (ej. motor de RDS, parches del SO de RDS)</li></ul></div>
        <div class="mini-card accent-tigo"><strong>Cliente: seguridad EN la nube</strong><ul><li>Datos del cliente y su cifrado</li><li>Gestión de identidades y accesos (IAM)</li><li>SO invitado de EC2, parches y aplicaciones</li><li>Configuración de grupos de seguridad y firewall</li><li>Configuración de red y del lado del cliente</li></ul></div>
      </div>
      <h3>Controles</h3>
      <ul>
        <li><strong>Heredados:</strong> el cliente los hereda totalmente de AWS (controles físicos y ambientales).</li>
        <li><strong>Compartidos:</strong> aplican en ambas capas: gestión de parches, gestión de configuración, conciencia y capacitación.</li>
        <li><strong>Específicos del cliente:</strong> responsabilidad solo del cliente (ej. zonificación de datos).</li>
      </ul>
      <h3>La responsabilidad cambia según el servicio</h3>
      <p>Cuanto más administrado es el servicio, menos responsabilidad tiene el cliente. En <strong>EC2</strong> el cliente parchea el sistema operativo; en <strong>Lambda</strong>, <strong>RDS</strong> o <strong>DynamoDB</strong> AWS gestiona el SO y el cliente se ocupa de sus datos, código y permisos.</p>`,
    keyPoints: ['AWS protege la seguridad DE la nube', 'El cliente protege la seguridad EN la nube', 'Los parches del SO de EC2 los aplica el cliente', 'La gestión de parches y de configuración son controles compartidos'],
    tip: 'Pregúntate: "¿Lo puede tocar el cliente desde la consola?" Si sí, probablemente es responsabilidad del cliente.'
  },
  {
    id: 'l22', d: 2, minutes: 14,
    title: 'Gestión de identidades y accesos (IAM)',
    summary: 'Usuarios, grupos, roles, políticas, MFA y buenas prácticas del usuario raíz.',
    html: `
      <h3>Componentes de AWS IAM</h3>
      <ul>
        <li><strong>Usuario raíz:</strong> se crea con la cuenta y tiene acceso total. <em>No usarlo para tareas diarias</em>, activar MFA y no crear claves de acceso para él.</li>
        <li><strong>Usuarios IAM:</strong> identidades para personas o aplicaciones con credenciales de largo plazo.</li>
        <li><strong>Grupos IAM:</strong> colección de usuarios; se asignan permisos al grupo.</li>
        <li><strong>Roles IAM:</strong> identidad con credenciales <strong>temporales</strong>; ideal para servicios (ej. EC2 accediendo a S3), acceso entre cuentas y federación.</li>
        <li><strong>Políticas:</strong> documentos JSON que permiten o deniegan acciones. Una <em>denegación explícita</em> siempre prevalece.</li>
      </ul>
      <h3>Buenas prácticas</h3>
      <ul>
        <li>Aplicar el <strong>principio de mínimo privilegio</strong>.</li>
        <li>Habilitar <strong>MFA</strong> (autenticación multifactor) especialmente en el usuario raíz.</li>
        <li>Usar roles en lugar de compartir claves de acceso.</li>
        <li>Rotar credenciales y usar una política de contraseñas robusta.</li>
        <li>Usar <strong>IAM Identity Center</strong> (antes AWS SSO) para acceso centralizado a múltiples cuentas.</li>
      </ul>
      <h3>Tareas que solo puede hacer el usuario raíz</h3>
      <ul>
        <li>Cambiar la configuración de la cuenta (correo, nombre, contraseña raíz).</li>
        <li>Cerrar la cuenta de AWS.</li>
        <li>Cambiar o cancelar el plan de AWS Support.</li>
        <li>Restaurar permisos de usuarios IAM.</li>
        <li>Registrarse como vendedor en el Marketplace de instancias reservadas.</li>
      </ul>
      <h3>Otros servicios de identidad</h3>
      <ul>
        <li><strong>Amazon Cognito:</strong> registro e inicio de sesión para usuarios de aplicaciones web y móviles.</li>
        <li><strong>AWS Directory Service:</strong> Microsoft Active Directory administrado.</li>
        <li><strong>IAM Access Analyzer:</strong> identifica recursos compartidos con entidades externas.</li>
      </ul>`,
    keyPoints: ['Proteger el usuario raíz con MFA', 'Los roles usan credenciales temporales', 'Aplicar el mínimo privilegio', 'Una denegación explícita siempre gana', 'Cognito gestiona usuarios de aplicaciones'],
    tip: 'Si una aplicación en EC2 necesita acceder a S3, la respuesta correcta casi siempre es un "rol IAM", nunca guardar claves de acceso en la instancia.'
  },
  {
    id: 'l23', d: 2, minutes: 14,
    title: 'Servicios de seguridad de AWS',
    summary: 'Protección DDoS, firewalls, detección de amenazas, cifrado y gestión de secretos.',
    html: `
      <h3>Protección de red y aplicaciones</h3>
      <ul>
        <li><strong>AWS Shield Standard:</strong> protección DDoS automática y <em>gratuita</em> para todos los clientes.</li>
        <li><strong>AWS Shield Advanced:</strong> protección DDoS avanzada de pago, equipo de respuesta (SRT) 24/7 y protección de costos.</li>
        <li><strong>AWS WAF:</strong> firewall de aplicaciones web; filtra tráfico por reglas (inyección SQL, XSS, IP, países).</li>
        <li><strong>AWS Firewall Manager:</strong> administra reglas de WAF y Shield en múltiples cuentas.</li>
        <li><strong>AWS Network Firewall:</strong> firewall administrado a nivel de VPC.</li>
      </ul>
      <h3>Detección y análisis</h3>
      <ul>
        <li><strong>Amazon GuardDuty:</strong> detección inteligente de amenazas analizando CloudTrail, registros de flujo de VPC y DNS.</li>
        <li><strong>Amazon Inspector:</strong> análisis automatizado de vulnerabilidades en EC2, imágenes de contenedores (ECR) y Lambda.</li>
        <li><strong>Amazon Macie:</strong> usa machine learning para descubrir y proteger datos sensibles (PII) en Amazon S3.</li>
        <li><strong>Amazon Detective:</strong> investiga la causa raíz de hallazgos de seguridad.</li>
        <li><strong>AWS Security Hub:</strong> vista centralizada de alertas y estado de cumplimiento.</li>
      </ul>
      <h3>Cifrado y secretos</h3>
      <ul>
        <li><strong>AWS KMS:</strong> crea y administra claves de cifrado (multiinquilino).</li>
        <li><strong>AWS CloudHSM:</strong> módulos de seguridad de hardware dedicados (un solo inquilino).</li>
        <li><strong>AWS Secrets Manager:</strong> almacena y <em>rota automáticamente</em> credenciales de bases de datos y API keys.</li>
        <li><strong>AWS Certificate Manager (ACM):</strong> aprovisiona certificados SSL/TLS gratuitos.</li>
        <li><strong>Cifrado en reposo</strong> (datos almacenados) y <strong>en tránsito</strong> (TLS/HTTPS).</li>
      </ul>`,
    keyPoints: ['Shield Standard es gratuito y automático', 'WAF protege la capa de aplicación web', 'GuardDuty detecta amenazas, Inspector busca vulnerabilidades y Macie encuentra datos personales en S3', 'KMS administra claves y Secrets Manager rota secretos'],
    tip: 'Macie solo trabaja con S3 y datos sensibles. Inspector escanea vulnerabilidades. GuardDuty detecta comportamiento malicioso.'
  },
  {
    id: 'l24', d: 2, minutes: 12,
    title: 'Gobernanza, auditoría y cumplimiento',
    summary: 'Organizations, Control Tower, CloudTrail, Config, Artifact y monitoreo.',
    html: `
      <h3>Gestión de múltiples cuentas</h3>
      <ul>
        <li><strong>AWS Organizations:</strong> administra múltiples cuentas de forma centralizada; agrupa cuentas en unidades organizativas (OU) y ofrece <strong>facturación consolidada</strong>.</li>
        <li><strong>Políticas de control de servicios (SCP):</strong> limitan los permisos máximos disponibles en las cuentas de una OU.</li>
        <li><strong>AWS Control Tower:</strong> configura y gobierna un entorno multicuenta seguro (landing zone) siguiendo buenas prácticas.</li>
      </ul>
      <h3>Auditoría y monitoreo</h3>
      <ul>
        <li><strong>AWS CloudTrail:</strong> registra las llamadas a la API (quién hizo qué, cuándo y desde dónde). Ideal para auditoría.</li>
        <li><strong>Amazon CloudWatch:</strong> métricas, registros (logs), paneles y alarmas de rendimiento.</li>
        <li><strong>AWS Config:</strong> historial de configuración de recursos y evaluación de cumplimiento con reglas.</li>
        <li><strong>AWS Audit Manager:</strong> recopila evidencias continuamente para auditorías.</li>
        <li><strong>AWS Trusted Advisor:</strong> recomendaciones de optimización de costos, rendimiento, seguridad, tolerancia a fallos, cuotas de servicio y excelencia operativa.</li>
      </ul>
      <h3>Cumplimiento</h3>
      <ul>
        <li><strong>AWS Artifact:</strong> portal de autoservicio para descargar informes de cumplimiento de AWS (SOC, PCI, ISO) y aceptar acuerdos (como BAA).</li>
        <li><strong>AWS Compliance Center / Programas de cumplimiento:</strong> información sobre regulaciones por país e industria.</li>
        <li>El cliente sigue siendo responsable de que <em>su</em> carga de trabajo cumpla con la normativa.</li>
      </ul>`,
    keyPoints: ['CloudTrail registra quién hizo qué en la API', 'CloudWatch ofrece métricas y alarmas', 'Config guarda el historial de configuración y evalúa el cumplimiento', 'Artifact entrega informes de cumplimiento', 'Las SCP limitan permisos en Organizations'],
    tip: 'Si piden auditar llamadas a la API, piensa en CloudTrail. Si piden monitorear el uso de CPU, en CloudWatch. Si preguntan cómo estaba configurado un recurso el mes pasado, en Config.'
  },

  /* DOMINIO 3 */
  {
    id: 'l31', d: 3, minutes: 10,
    title: 'Infraestructura global de AWS',
    summary: 'Regiones, zonas de disponibilidad, ubicaciones de borde e infraestructura híbrida.',
    html: `
      <ul>
        <li><strong>Región:</strong> área geográfica independiente con múltiples zonas de disponibilidad (mínimo 3). Los datos no salen de una Región salvo que tú lo configures.</li>
        <li><strong>Zona de disponibilidad (AZ):</strong> uno o más centros de datos con energía, red y refrigeración redundantes, aislados de otras AZ pero conectados con baja latencia. Usar varias AZ da <strong>alta disponibilidad</strong>.</li>
        <li><strong>Ubicaciones de borde (Edge locations):</strong> puntos de presencia para Amazon CloudFront, Route 53, AWS WAF y Shield; acercan el contenido a los usuarios.</li>
        <li><strong>AWS Local Zones:</strong> extienden una Región cerca de grandes ciudades para latencia de un solo dígito de milisegundos.</li>
        <li><strong>AWS Wavelength:</strong> infraestructura en redes 5G de operadores de telecomunicaciones.</li>
        <li><strong>AWS Outposts:</strong> lleva hardware y servicios de AWS a tu centro de datos local.</li>
      </ul>
      <h3>¿Cómo elegir una Región?</h3>
      <ol>
        <li><strong>Cumplimiento</strong> y requisitos legales de residencia de datos.</li>
        <li><strong>Proximidad</strong> a los clientes (latencia).</li>
        <li><strong>Disponibilidad de servicios</strong> en la Región.</li>
        <li><strong>Precios</strong> (varían entre Regiones).</li>
      </ol>
      <h3>Alta disponibilidad vs recuperación ante desastres</h3>
      <p>Desplegar en <strong>varias AZ</strong> protege contra la falla de un centro de datos. Desplegar en <strong>varias Regiones</strong> protege contra desastres regionales y acerca la aplicación a usuarios globales.</p>`,
    keyPoints: ['Una Región contiene varias AZ y cada AZ uno o más centros de datos', 'Varias AZ dan alta disponibilidad', 'CloudFront usa las ubicaciones de borde', 'Outposts lleva AWS a tu centro de datos', 'Elegir Región según cumplimiento, latencia, servicios y precio'],
    tip: 'Si la pregunta pide "alta disponibilidad" la respuesta es varias AZ; si pide "recuperación ante desastre regional" la respuesta es varias Regiones.'
  },
  {
    id: 'l32', d: 3, minutes: 14,
    title: 'Servicios de cómputo',
    summary: 'EC2, escalado, balanceo de carga, contenedores y serverless.',
    html: `
      <h3>Amazon EC2</h3>
      <p>Servidores virtuales (instancias) redimensionables. Tú controlas el sistema operativo. Familias de instancias:</p>
      <ul>
        <li><strong>Uso general</strong> (ej. M, T): balance de cómputo, memoria y red.</li>
        <li><strong>Optimizadas para cómputo</strong> (C): procesamiento por lotes, servidores de juegos, HPC.</li>
        <li><strong>Optimizadas para memoria</strong> (R, X): bases de datos en memoria.</li>
        <li><strong>Computación acelerada</strong> (P, G, Inf): GPU, machine learning.</li>
        <li><strong>Optimizadas para almacenamiento</strong> (I, D): alto IOPS en disco local.</li>
      </ul>
      <h3>Escalado y balanceo</h3>
      <ul>
        <li><strong>Amazon EC2 Auto Scaling:</strong> agrega o elimina instancias automáticamente según la demanda.</li>
        <li><strong>Elastic Load Balancing (ELB):</strong> distribuye el tráfico entre instancias en varias AZ (Application, Network y Gateway Load Balancer).</li>
      </ul>
      <h3>Contenedores</h3>
      <ul>
        <li><strong>Amazon ECS:</strong> orquestación de contenedores de AWS.</li>
        <li><strong>Amazon EKS:</strong> Kubernetes administrado.</li>
        <li><strong>AWS Fargate:</strong> motor serverless para contenedores (sin administrar servidores).</li>
        <li><strong>Amazon ECR:</strong> registro de imágenes de contenedores.</li>
      </ul>
      <h3>Serverless y otros</h3>
      <ul>
        <li><strong>AWS Lambda:</strong> ejecuta código en respuesta a eventos, sin servidores; pagas por solicitudes y duración (máx. 15 minutos por ejecución).</li>
        <li><strong>AWS Elastic Beanstalk:</strong> sube tu código y AWS aprovisiona la infraestructura (PaaS).</li>
        <li><strong>Amazon Lightsail:</strong> servidores privados virtuales sencillos a precio mensual fijo.</li>
        <li><strong>AWS Batch:</strong> trabajos de procesamiento por lotes a gran escala.</li>
      </ul>`,
    keyPoints: ['EC2 es IaaS: tú controlas el sistema operativo', 'Auto Scaling aporta elasticidad', 'ELB distribuye el tráfico', 'Lambda es serverless y funciona por eventos', 'Fargate ejecuta contenedores sin servidores', 'Lightsail es sencillo y de precio fijo'],
    tip: 'Si dice "sin administrar servidores", piensa en Lambda o Fargate. Si dice "solo subir el código", en Elastic Beanstalk.'
  },
  {
    id: 'l33', d: 3, minutes: 12,
    title: 'Servicios de almacenamiento',
    summary: 'Almacenamiento de objetos, bloques y archivos; clases de S3 y respaldo.',
    html: `
      <h3>Amazon S3 (almacenamiento de objetos)</h3>
      <p>Almacenamiento ilimitado de objetos en <em>buckets</em>, durabilidad de <strong>99.999999999 % (11 nueves)</strong>. Usos: sitios web estáticos, respaldos, data lakes.</p>
      <table class="tbl">
        <tr><th>Clase</th><th>Uso</th></tr>
        <tr><td>S3 Standard</td><td>Datos de acceso frecuente</td></tr>
        <tr><td>S3 Intelligent-Tiering</td><td>Patrones de acceso desconocidos o cambiantes (mueve datos automáticamente)</td></tr>
        <tr><td>S3 Standard-IA</td><td>Acceso poco frecuente, recuperación rápida</td></tr>
        <tr><td>S3 One Zone-IA</td><td>Acceso poco frecuente en una sola AZ (más barato, menos resiliente)</td></tr>
        <tr><td>S3 Glacier Instant Retrieval</td><td>Archivo con recuperación en milisegundos</td></tr>
        <tr><td>S3 Glacier Flexible Retrieval</td><td>Archivo con recuperación de minutos a horas</td></tr>
        <tr><td>S3 Glacier Deep Archive</td><td>El más barato; recuperación en hasta 12-48 horas (retención de 7-10 años)</td></tr>
      </table>
      <p>Las <strong>políticas de ciclo de vida</strong> mueven objetos entre clases automáticamente. El <strong>versionado</strong> protege contra borrados accidentales.</p>
      <h3>Bloques y archivos</h3>
      <ul>
        <li><strong>Amazon EBS:</strong> volúmenes de bloques para EC2 en una AZ; persisten al detener la instancia. Snapshots para respaldo.</li>
        <li><strong>Almacén de instancias (Instance Store):</strong> disco temporal; los datos se pierden al detener la instancia.</li>
        <li><strong>Amazon EFS:</strong> sistema de archivos compartido (NFS) para Linux, accesible por muchas instancias en varias AZ.</li>
        <li><strong>Amazon FSx:</strong> sistemas de archivos administrados (Windows File Server, Lustre, NetApp ONTAP, OpenZFS).</li>
      </ul>
      <h3>Híbrido y respaldo</h3>
      <ul>
        <li><strong>AWS Storage Gateway:</strong> conecta almacenamiento local con la nube (híbrido).</li>
        <li><strong>AWS Backup:</strong> administra respaldos de forma centralizada entre servicios.</li>
      </ul>`,
    keyPoints: ['S3 guarda objetos, EBS bloques y EFS archivos compartidos', 'S3 ofrece 11 nueves de durabilidad', 'Glacier Deep Archive es la clase más barata', 'Intelligent-Tiering sirve cuando el acceso es desconocido', 'Storage Gateway conecta lo local con la nube'],
    tip: 'Si varias instancias EC2 necesitan compartir archivos al mismo tiempo, la respuesta es EFS (no EBS).'
  },
  {
    id: 'l34', d: 3, minutes: 11,
    title: 'Bases de datos',
    summary: 'Relacionales, NoSQL, en memoria, almacenes de datos y bases especializadas.',
    html: `
      <h3>Relacionales (SQL)</h3>
      <ul>
        <li><strong>Amazon RDS:</strong> bases de datos relacionales administradas: MySQL, PostgreSQL, MariaDB, Oracle, SQL Server. AWS gestiona parches, respaldos y Multi-AZ.</li>
        <li><strong>Amazon Aurora:</strong> compatible con MySQL y PostgreSQL, hasta cinco veces más rápida que MySQL estándar; replica datos en 3 AZ.</li>
      </ul>
      <h3>NoSQL y especializadas</h3>
      <table class="tbl">
        <tr><th>Servicio</th><th>Tipo</th></tr>
        <tr><td><strong>Amazon DynamoDB</strong></td><td>Clave-valor/documentos, serverless, latencia de milisegundos de un dígito a cualquier escala</td></tr>
        <tr><td><strong>Amazon ElastiCache</strong></td><td>Caché en memoria (Redis/Valkey, Memcached)</td></tr>
        <tr><td><strong>Amazon MemoryDB</strong></td><td>Base de datos en memoria duradera compatible con Redis</td></tr>
        <tr><td><strong>Amazon Redshift</strong></td><td>Almacén de datos (data warehouse) para analítica</td></tr>
        <tr><td><strong>Amazon DocumentDB</strong></td><td>Documentos, compatible con MongoDB</td></tr>
        <tr><td><strong>Amazon Neptune</strong></td><td>Base de datos de grafos (redes sociales, recomendaciones)</td></tr>
        <tr><td><strong>Amazon Keyspaces</strong></td><td>Compatible con Apache Cassandra</td></tr>
        <tr><td><strong>Amazon Timestream</strong></td><td>Series temporales (IoT)</td></tr>
      </table>
      <h3>Autogestionada vs administrada</h3>
      <p>Puedes instalar una base de datos en EC2 (tú gestionas todo) o usar un servicio administrado como RDS (AWS gestiona infraestructura, parches y respaldos). Para migrar usa <strong>AWS DMS</strong>.</p>`,
    keyPoints: ['RDS: relacional administrada', 'Aurora: MySQL y PostgreSQL de alto rendimiento', 'DynamoDB: NoSQL serverless', 'Redshift: almacén de datos', 'Neptune: grafos'],
    tip: 'Para analítica sobre petabytes o un almacén de datos, la respuesta es Redshift. Para NoSQL sin servidores con latencia de milisegundos, DynamoDB.'
  },
  {
    id: 'l35', d: 3, minutes: 13,
    title: 'Redes y entrega de contenido',
    summary: 'VPC, seguridad de red, DNS, CDN y conectividad híbrida.',
    html: `
      <h3>Amazon VPC</h3>
      <p>Red virtual aislada lógicamente donde lanzas tus recursos.</p>
      <ul>
        <li><strong>Subred pública:</strong> tiene ruta hacia un <strong>Internet Gateway</strong>.</li>
        <li><strong>Subred privada:</strong> sin acceso directo desde Internet; puede salir mediante un <strong>NAT Gateway</strong>.</li>
        <li><strong>VPC Peering</strong> y <strong>AWS Transit Gateway:</strong> conectan múltiples VPC.</li>
      </ul>
      <h3>Seguridad de red</h3>
      <table class="tbl">
        <tr><th></th><th>Grupo de seguridad</th><th>ACL de red (NACL)</th></tr>
        <tr><td>Nivel</td><td>Instancia</td><td>Subred</td></tr>
        <tr><td>Estado</td><td><strong>Con estado</strong> (stateful)</td><td><strong>Sin estado</strong> (stateless)</td></tr>
        <tr><td>Reglas</td><td>Solo permitir</td><td>Permitir y denegar</td></tr>
      </table>
      <h3>DNS y entrega de contenido</h3>
      <ul>
        <li><strong>Amazon Route 53:</strong> servicio DNS, registro de dominios, enrutamiento (latencia, geolocalización, failover) y comprobaciones de estado.</li>
        <li><strong>Amazon CloudFront:</strong> red de entrega de contenido (CDN) que almacena en caché en ubicaciones de borde.</li>
        <li><strong>AWS Global Accelerator:</strong> mejora el rendimiento usando la red global de AWS con IP estáticas.</li>
        <li><strong>Amazon API Gateway:</strong> crea, publica y protege API a cualquier escala.</li>
      </ul>
      <h3>Conectividad híbrida</h3>
      <ul>
        <li><strong>AWS Site-to-Site VPN:</strong> conexión cifrada sobre Internet; rápida de configurar.</li>
        <li><strong>AWS Direct Connect:</strong> conexión de red <em>dedicada y privada</em> entre tu centro de datos y AWS; ancho de banda constante y menor latencia.</li>
        <li><strong>AWS Client VPN:</strong> acceso remoto para usuarios individuales.</li>
      </ul>`,
    keyPoints: ['Grupo de seguridad: con estado y a nivel de instancia', 'NACL: sin estado y a nivel de subred', 'Route 53 es el DNS', 'CloudFront es la CDN', 'Direct Connect es un enlace privado dedicado'],
    tip: 'Si piden una conexión privada que no pase por Internet, la respuesta es Direct Connect. Si piden una conexión cifrada y rápida de configurar sobre Internet, Site-to-Site VPN.'
  },
  {
    id: 'l36', d: 3, minutes: 15,
    title: 'Analítica, IA/ML, integración y herramientas',
    summary: 'Servicios de datos, inteligencia artificial, mensajería e infraestructura como código.',
    html: `
      <h3>Analítica</h3>
      <ul>
        <li><strong>Amazon Athena:</strong> consultas SQL directamente sobre datos en S3 (serverless).</li>
        <li><strong>Amazon Kinesis:</strong> captura y procesa datos en streaming en tiempo real.</li>
        <li><strong>AWS Glue:</strong> ETL serverless y catálogo de datos.</li>
        <li><strong>Amazon EMR:</strong> big data con Hadoop y Spark.</li>
        <li><strong>Amazon QuickSight:</strong> inteligencia de negocios (BI) y paneles.</li>
        <li><strong>Amazon OpenSearch Service:</strong> búsqueda y análisis de logs.</li>
      </ul>
      <h3>Inteligencia artificial y machine learning</h3>
      <div class="grid2">
        <ul>
          <li><strong>Amazon SageMaker AI:</strong> construir, entrenar e implementar modelos de ML.</li>
          <li><strong>Amazon Bedrock:</strong> IA generativa con modelos fundacionales vía API.</li>
          <li><strong>Amazon Q:</strong> asistente de IA generativa para negocios y desarrolladores.</li>
          <li><strong>Amazon Rekognition:</strong> análisis de imágenes y video.</li>
          <li><strong>Amazon Comprehend:</strong> procesamiento de lenguaje natural (sentimiento).</li>
        </ul>
        <ul>
          <li><strong>Amazon Lex:</strong> chatbots conversacionales.</li>
          <li><strong>Amazon Polly:</strong> texto a voz.</li>
          <li><strong>Amazon Transcribe:</strong> voz a texto.</li>
          <li><strong>Amazon Translate:</strong> traducción de idiomas.</li>
          <li><strong>Amazon Textract:</strong> extrae texto de documentos escaneados.</li>
        </ul>
      </div>
      <h3>Integración de aplicaciones</h3>
      <ul>
        <li><strong>Amazon SQS:</strong> colas de mensajes para desacoplar componentes.</li>
        <li><strong>Amazon SNS:</strong> notificaciones pub/sub (correo, SMS, push).</li>
        <li><strong>Amazon EventBridge:</strong> bus de eventos serverless.</li>
        <li><strong>AWS Step Functions:</strong> orquesta flujos de trabajo visuales.</li>
      </ul>
      <h3>Desarrollo, implementación y administración</h3>
      <ul>
        <li><strong>AWS CloudFormation:</strong> infraestructura como código con plantillas JSON/YAML.</li>
        <li><strong>AWS CDK:</strong> infraestructura como código con lenguajes de programación.</li>
        <li><strong>AWS Systems Manager:</strong> administración de flotas, parches y Session Manager.</li>
        <li><strong>Formas de acceso:</strong> Consola de administración, AWS CLI, SDK y AWS CloudShell.</li>
        <li><strong>CodePipeline, CodeBuild, CodeDeploy:</strong> CI/CD.</li>
        <li><strong>AWS X-Ray:</strong> rastreo de solicitudes en aplicaciones distribuidas.</li>
        <li><strong>Amazon Connect:</strong> centro de contacto en la nube. <strong>Amazon SES:</strong> envío de correos.</li>
      </ul>`,
    keyPoints: ['Athena consulta con SQL los datos de S3', 'Kinesis procesa datos en tiempo real', 'SageMaker crea modelos propios y Bedrock ofrece IA generativa', 'SQS maneja colas y SNS notificaciones', 'CloudFormation es infraestructura como código'],
    tip: 'Relaciona cada servicio de IA con su verbo: Rekognition ve, Polly habla, Transcribe escucha, Translate traduce, Comprehend entiende, Lex conversa.'
  },

  /* DOMINIO 4 */
  {
    id: 'l41', d: 4, minutes: 11,
    title: 'Modelos de precios',
    summary: 'On-Demand, Savings Plans, instancias reservadas, Spot y capa gratuita.',
    html: `
      <h3>Opciones de compra de Amazon EC2</h3>
      <table class="tbl">
        <tr><th>Modelo</th><th>Ahorro</th><th>Cuándo usarlo</th></tr>
        <tr><td><strong>Bajo demanda (On-Demand)</strong></td><td>Sin descuento</td><td>Cargas cortas, impredecibles, sin compromiso.</td></tr>
        <tr><td><strong>Savings Plans</strong></td><td>Hasta 72 %</td><td>Compromiso de gasto por hora ($/h) por 1 o 3 años; flexible entre familias, Regiones, Fargate y Lambda.</td></tr>
        <tr><td><strong>Instancias reservadas</strong></td><td>Hasta 72 %</td><td>Cargas estables con compromiso de 1 o 3 años (Standard o Convertible).</td></tr>
        <tr><td><strong>Instancias Spot</strong></td><td>Hasta 90 %</td><td>Cargas flexibles y tolerantes a interrupciones (AWS puede reclamarlas con 2 minutos de aviso).</td></tr>
        <tr><td><strong>Hosts dedicados</strong></td><td>Sin descuento</td><td>Servidor físico dedicado; cumplimiento y licencias BYOL por socket/núcleo.</td></tr>
        <tr><td><strong>Instancias dedicadas</strong></td><td>Sin descuento</td><td>Hardware de un solo inquilino sin visibilidad del host.</td></tr>
        <tr><td><strong>Reservas de capacidad</strong></td><td>Sin descuento</td><td>Garantizan capacidad en una AZ específica.</td></tr>
      </table>
      <p>Pagar por adelantado (<em>All Upfront</em>) en reservas y Savings Plans da el <strong>mayor descuento</strong>.</p>
      <h3>Principios de precios</h3>
      <ul>
        <li>Pago por uso, pagar menos al reservar, pagar menos por unidad al usar más (descuentos por volumen, ej. S3).</li>
        <li><strong>Transferencia de datos:</strong> la entrada a AWS generalmente es gratuita; la salida a Internet tiene costo.</li>
        <li>Muchos servicios no tienen costo adicional: IAM, VPC, CloudFormation, Elastic Beanstalk, Auto Scaling, Organizations (pagas los recursos que crean).</li>
      </ul>
      <h3>Capa gratuita de AWS</h3>
      <ul>
        <li><strong>Siempre gratuito</strong> (ej. 1 millón de solicitudes de Lambda al mes).</li>
        <li><strong>Pruebas gratuitas</strong> de corto plazo para servicios específicos.</li>
        <li>Las cuentas nuevas reciben <strong>créditos promocionales</strong> y un plan gratuito por tiempo limitado (modelo vigente desde julio de 2025, que reemplazó la antigua oferta de 12 meses gratis).</li>
      </ul>`,
    keyPoints: ['On-Demand no requiere compromiso', 'Spot ahorra hasta 90 % pero puede interrumpirse', 'Reservadas y Savings Plans ahorran hasta 72 % con 1 o 3 años', 'Hosts dedicados para licencias BYOL y cumplimiento', 'La salida de datos a Internet tiene costo'],
    tip: 'Para una carga estable 24/7 durante 3 años, elige Reservadas o Savings Plans. Para trabajos por lotes que toleran interrupciones, Spot.'
  },
  {
    id: 'l42', d: 4, minutes: 10,
    title: 'Herramientas de facturación y costos',
    summary: 'Estimar, visualizar, presupuestar y asignar costos.',
    html: `
      <table class="tbl">
        <tr><th>Herramienta</th><th>Para qué sirve</th></tr>
        <tr><td><strong>AWS Pricing Calculator</strong></td><td>Estimar el costo de una arquitectura <em>antes</em> de desplegarla.</td></tr>
        <tr><td><strong>AWS Cost Explorer</strong></td><td>Visualizar y analizar costos históricos; pronóstico hasta 12 meses; recomendaciones de reservas.</td></tr>
        <tr><td><strong>AWS Budgets</strong></td><td>Definir presupuestos de costo o uso y recibir <strong>alertas</strong> cuando se superan o se prevé superarlos.</td></tr>
        <tr><td><strong>AWS Cost and Usage Report (CUR)</strong></td><td>El informe más detallado de costos y uso, entregado en S3.</td></tr>
        <tr><td><strong>Etiquetas de asignación de costos</strong></td><td>Etiquetar recursos (ej. por proyecto o departamento) para agrupar costos.</td></tr>
        <tr><td><strong>AWS Cost Anomaly Detection</strong></td><td>Detecta gastos inusuales con machine learning.</td></tr>
        <tr><td><strong>AWS Billing Conductor</strong></td><td>Personalizar la facturación para revendedores o showback.</td></tr>
        <tr><td><strong>AWS Compute Optimizer</strong></td><td>Recomendaciones de tamaño adecuado (rightsizing).</td></tr>
      </table>
      <h3>Facturación consolidada (AWS Organizations)</h3>
      <ul>
        <li>Una sola factura para todas las cuentas.</li>
        <li>El uso se combina para obtener <strong>descuentos por volumen</strong>.</li>
        <li>Los descuentos de instancias reservadas y Savings Plans pueden compartirse entre cuentas.</li>
        <li>Sin costo adicional.</li>
      </ul>`,
    keyPoints: ['Pricing Calculator estima antes de desplegar', 'Cost Explorer analiza y pronostica', 'Budgets envía alertas', 'El CUR da el máximo detalle', 'La facturación consolidada suma descuentos por volumen'],
    tip: 'Si piden recibir una notificación cuando el gasto supere un monto, la respuesta es AWS Budgets, no Cost Explorer.'
  },
  {
    id: 'l43', d: 4, minutes: 11,
    title: 'Planes de soporte y recursos de ayuda',
    summary: 'Niveles de AWS Support, TAM, Marketplace, socios y comunidad.',
    html: `
      <h3>Planes de AWS Support</h3>
      <table class="tbl">
        <tr><th>Plan</th><th>Características destacadas</th></tr>
        <tr><td><strong>Basic</strong> (gratis)</td><td>Servicio al cliente 24/7, documentación, AWS re:Post, comprobaciones básicas de Trusted Advisor, AWS Health Dashboard.</td></tr>
        <tr><td><strong>Developer</strong></td><td>Soporte técnico por correo en horario laboral; respuesta menos de 12 horas para sistema dañado. Ideal para pruebas.</td></tr>
        <tr><td><strong>Business</strong></td><td>Soporte técnico 24/7 por teléfono, chat y correo; menos de 1 hora para sistema de producción caído; <strong>todas</strong> las comprobaciones de Trusted Advisor; AWS Support API.</td></tr>
        <tr><td><strong>Enterprise On-Ramp</strong></td><td>menos de 30 minutos para sistema crítico caído; grupo de TAM (Technical Account Managers); Concierge de facturación.</td></tr>
        <tr><td><strong>Enterprise</strong></td><td>menos de 15 minutos para sistema crítico caído; <strong>TAM designado</strong>; Concierge; gestión de eventos de infraestructura; revisiones Well-Architected.</td></tr>
      </table>
      <h3>Otros recursos</h3>
      <ul>
        <li><strong>AWS re:Post:</strong> comunidad de preguntas y respuestas.</li>
        <li><strong>AWS Knowledge Center</strong> y <strong>documentación</strong>: artículos y guías oficiales.</li>
        <li><strong>AWS Health Dashboard:</strong> eventos y mantenimientos que afectan a tus recursos.</li>
        <li><strong>AWS Trust &amp; Safety:</strong> reportar abuso de recursos de AWS (spam, ataques).</li>
        <li><strong>AWS Marketplace:</strong> catálogo digital de software de terceros listo para usar en AWS.</li>
        <li><strong>AWS Partner Network (APN):</strong> socios consultores y tecnológicos que ayudan a los clientes (como <strong>Tigo Business</strong>).</li>
        <li><strong>AWS Professional Services:</strong> equipo de expertos de AWS para proyectos.</li>
        <li><strong>AWS Solutions Architects, AWS IQ y AWS Training and Certification</strong> (Skill Builder).</li>
      </ul>`,
    keyPoints: ['Business: soporte 24/7 y Trusted Advisor completo', 'Enterprise: TAM designado y respuesta en menos de 15 minutos', 'Enterprise On-Ramp: grupo de TAM y respuesta en menos de 30 minutos', 'Marketplace: software de terceros', 'APN: red de socios'],
    tip: 'TAM designado solo en Enterprise. Si piden el plan más económico con acceso telefónico 24/7, la respuesta es Business.'
  }
];
