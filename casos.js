/* Casos prácticos basados en las prácticas del profesor (S05, S06, S10, S25, P31-P35).
   Tipos de paso: clas, match (opciones por elemento), multi (marcar varios), ord, matriz, perm, scene (escena de escenas.js), router, board (tablero), build (construir escenarios). */
window.CASOS = [
/* ---------- 1 ---------- */
{ id: 1, ref: 'S05', ud: 1, ic: 'caja', t: 'Auditoría inicial de TecnoServicios', sub: 'Revisa una pequeña empresa, detecta sus riesgos y propón medidas.',
  intro: { h: 'La empresa TecnoServicios SL', p: ['Tiene 20 trabajadores y usa la informática para clientes, facturación, documentos y comunicaciones. El responsable de informática te pide una revisión inicial.', 'Dispone de 15 ordenadores con Windows, un servidor de archivos, una base de datos de clientes, un router, una Wi-Fi para empleados y visitas, correo electrónico y una aplicación de gestión.'],
    lista: ['Todos usan la misma contraseña para la carpeta compartida.', 'El servidor lleva dos años sin actualizaciones.', 'No hay copias de seguridad automáticas.', 'Los trabajadores pueden instalar programas sin permiso.', 'La sala del servidor está siempre abierta.', 'El cortafuegos no tiene reglas documentadas.', 'Algunos empleados reciben correos sospechosos.', 'No se registran los accesos a la información.', 'La Wi-Fi de visitas es la misma red que la de los ordenadores internos.', 'No hay un procedimiento para comunicar incidentes.'], lh: 'Problemas detectados' },
  pasos: [
    { type: 'scene', scn: 'red' },
    { type: 'matriz', sc: [
      ['El servidor desactualizado es atacado aprovechando un fallo conocido', 4, 4, 'Los fallos antiguos son lo primero que se prueba, y el servidor tiene todos los datos.'],
      ['Se pierden los datos porque no hay copias', 3, 5, 'Un fallo de disco o un ransomware dejaría a la empresa sin información.'],
      ['Alguien entra en la carpeta compartida con la contraseña común', 4, 3, 'La contraseña la conoce todo el mundo, incluidos antiguos empleados.'],
      ['Un visitante llega a los ordenadores internos por la Wi-Fi', 3, 4, 'Cualquier persona conectada a la Wi-Fi está dentro de la red.'],
      ['Alguien entra en la sala del servidor y lo desconecta', 2, 4, 'No es lo más frecuente, pero pararía toda la empresa.']
    ], nota: 'Valoración orientativa: el profesor no fija números para este caso. Lo importante es razonar la probabilidad y el impacto.' },
    { type: 'clas', t: 'Preventiva, detectiva o correctiva', ins: 'Clasifica las medidas que vas a proponer.', cats: ['Preventiva', 'Detectiva', 'Correctiva'], items: [
      ['Cuentas individuales con contraseñas propias', 0, 'Evita accesos indebidos.'],
      ['Registrar y revisar los accesos', 1, 'Permite descubrir qué ha pasado.'],
      ['Restaurar desde la copia de seguridad', 2, 'Recupera los datos después del problema.'],
      ['Formación contra el phishing', 0, 'Evita que el engaño funcione.'],
      ['Alertas cuando alguien entra en la sala del servidor', 1, 'Avisa de un acceso.'],
      ['Seguir el procedimiento de incidentes para recuperar el servicio', 2, 'Corrige y recupera.']
    ] }
  ],
  sol: { h: 'Solución del profesor', head: ['Problema', 'Riesgo', 'Medida'], rows: [['Contraseña compartida', 'Acceso indebido', 'Cuentas individuales'], ['Servidor desactualizado', 'Explotación de vulnerabilidades', 'Actualizaciones'], ['Sin copias', 'Pérdida de información', 'Plan de backup'], ['Instalación libre', 'Malware y software no autorizado', 'Restricción de permisos'], ['Sala abierta', 'Acceso físico indebido', 'Control de acceso'], ['Firewall sin documentar', 'Tráfico no controlado', 'Política de filtrado'], ['Correos sospechosos', 'Phishing', 'Formación y filtros'], ['Sin registros', 'Falta de trazabilidad', 'Auditoría'], ['Wi-Fi compartida', 'Acceso desde red de invitados', 'Segmentación de redes'], ['Sin protocolo de incidentes', 'Respuesta tardía', 'Procedimiento de gestión']] },
  debate: ['¿Puede una empresa estar protegida solo con un antivirus?', '¿Qué es más peligroso: un ataque externo o un empleado con permisos de más?', '¿Por qué las copias de seguridad no deben estar siempre conectadas al mismo sistema?'] },

/* ---------- 2 ---------- */
{ id: 2, ref: 'S06 · S10', ud: 1, ic: 'medidor', t: 'Análisis de riesgos de OfiGestión Levante', sub: 'Un análisis completo: activos, amenazas, matriz y tratamiento.',
  intro: { h: 'La empresa OfiGestión Levante SL', p: ['Presta servicios administrativos y de asesoría a pequeñas empresas. La dirección pide una revisión porque han detectado varias debilidades.', 'Tiene un servidor con carpetas compartidas, una aplicación de facturación, una base de datos de clientes, 8 ordenadores, 2 portátiles que salen de la oficina, una Wi-Fi compartida, un router, un disco USB para copias y correo en la nube.'],
    lista: ['El servidor no se actualiza desde hace meses.', 'Algunos empleados comparten usuario y contraseña.', 'El disco USB de copias está siempre conectado al servidor.', 'Los portátiles no tienen el disco cifrado.', 'La Wi-Fi usa una contraseña que conoce toda la plantilla.', 'No hay procedimiento escrito para comunicar incidentes.', 'Todos pueden entrar en carpetas que no necesitan.', 'Nadie revisa los registros de acceso.'], lh: 'Debilidades detectadas' },
  pasos: [
    { type: 'clas', t: 'Parte A. Clasifica los activos', ins: '¿De qué tipo es cada activo?', cats: ['Información', 'Software', 'Hardware', 'Servicio', 'Personas'], items: [
      ['Base de datos de clientes', 0, 'Son datos.'], ['Aplicación de gestión y facturación', 1, 'Es un programa.'], ['Portátiles', 2, 'Equipos físicos.'], ['Correo electrónico en la nube', 3, 'Es un servicio que se usa.'], ['Disco USB de copias', 2, 'Es un soporte físico.'], ['Personal de la asesoría', 4, 'Las personas también son activos.'], ['Router', 2, 'Equipo de red.'], ['Documentos de clientes en las carpetas', 0, 'Información.']
    ] },
    { type: 'match', t: 'Parte B. Une cada debilidad con su amenaza', ins: '¿Qué amenaza podría aprovechar cada vulnerabilidad?', items: [
      ['Servidor sin actualizar', ['Ransomware que aprovecha un fallo conocido', 'Inundación', 'Robo de un portátil'], 0, 'Los fallos sin parchear son la puerta del malware.'],
      ['Usuarios y contraseñas compartidos', ['Acceso no autorizado sin saber quién fue', 'Incendio', 'Corte de luz'], 0, 'No hay forma de atribuir las acciones a una persona.'],
      ['Disco USB de copias siempre conectado', ['El ransomware cifra también las copias', 'El disco se queda sin espacio', 'Phishing'], 0, 'Lo que está conectado, el malware lo alcanza.'],
      ['Portátiles sin cifrar', ['Robo o pérdida del portátil con datos legibles', 'Ataque DDoS', 'Gusano en la Wi-Fi'], 0, 'Quien se lo lleve puede leer todo.'],
      ['Contraseña Wi-Fi que conoce todo el mundo', ['Acceso a la red de antiguos empleados o visitas', 'Fallo de disco', 'Calor en la sala'], 0, 'La contraseña sale de la empresa con quien se va.'],
      ['Sin procedimiento de incidentes', ['Respuesta tardía y desordenada', 'Robo de credenciales', 'Inundación'], 0, 'Se pierde tiempo cuando más importa.'],
      ['Acceso a carpetas que no se necesitan', ['Exposición o fuga de información', 'Corte de luz', 'Avería del router'], 0, 'Falla el mínimo privilegio.'],
      ['Nadie revisa los registros', ['Un ataque pasa desapercibido', 'Incendio', 'Fallo eléctrico'], 0, 'Sin revisar, nadie ve las señales.']
    ] },
    { type: 'build', t: 'Parte C. Construye los escenarios de riesgo', ins: 'Un riesgo aparece cuando una amenaza aprovecha una vulnerabilidad de un activo. Para cada consecuencia, elige las tres piezas.', cols: ['Activo', 'Amenaza', 'Vulnerabilidad'],
      opts: [['Servidor y sus copias', 'Portátiles', 'Carpetas compartidas', 'Router', 'Correo en la nube'], ['Ransomware', 'Robo o pérdida', 'Acceso indebido de un empleado', 'Incendio', 'Ataque a la Wi-Fi'], ['Disco de copias siempre conectado', 'Disco sin cifrar', 'Permisos excesivos en las carpetas', 'Contraseña Wi-Fi que conoce todo el mundo', 'Sin procedimiento de incidentes']],
      items: [
        { c: 'Se pierden todos los datos y también las copias', a: [0, 0, 0], x: 'El ransomware cifra el servidor y, como el disco USB está siempre conectado, también las copias.' },
        { c: 'Alguien lee los datos de clientes de un equipo robado', a: [1, 1, 1], x: 'Si el portátil no está cifrado, quien se lo lleve puede leer todo su contenido.' },
        { c: 'Un empleado ve y cambia documentos que no le corresponden', a: [2, 2, 2], x: 'Falla el mínimo privilegio: cada persona debería ver solo las carpetas de su trabajo.' }
      ] },
    { type: 'matriz', sc: [
      ['El ransomware cifra el servidor y el disco USB conectado', 4, 5, 'Es muy habitual y dejaría a la empresa sin datos ni copias: crítico.'],
      ['Exposición de documentos por permisos excesivos', 4, 4, 'Todos ven carpetas que no necesitan: es fácil que ocurra.'],
      ['Roban un portátil sin cifrar', 3, 4, 'Salen de la oficina y llevan datos de clientes.'],
      ['Un ataque pasa desapercibido porque nadie revisa los registros', 3, 4, 'No evita el ataque, pero alarga el daño.'],
      ['Un antiguo empleado entra en la Wi-Fi', 3, 3, 'Puede pasar, aunque el daño suele ser menor que los anteriores.']
    ], nota: 'Valoración orientativa basada en la solución del profesor de la S06 (ransomware y exposición de documentos son las prioridades).' },
    { type: 'clas', t: 'Parte E. ¿Cómo tratas cada riesgo?', ins: 'Elige el tipo de tratamiento de cada decisión.', cats: ['Evitar', 'Reducir', 'Transferir', 'Aceptar'], items: [
      ['Actualizar el servidor, poner antimalware y filtrar el correo', 1, 'Reduce la probabilidad del ransomware.'],
      ['Contratar un ciberseguro que cubra los costes de recuperación', 2, 'Una parte del impacto económico pasa a la aseguradora.'],
      ['Copias 3-2-1 con una copia desconectada y pruebas de restauración', 1, 'Reduce el impacto de perder datos.'],
      ['Retirar un servicio de acceso remoto antiguo que nadie usa', 0, 'Desaparece la actividad que genera el riesgo.'],
      ['Permisos por usuario según su trabajo', 1, 'Mínimo privilegio: reduce la exposición.'],
      ['Asumir que la impresora auxiliar puede fallar alguna vez', 3, 'Impacto pequeño: se acepta y se documenta.']
    ] },
    { type: 'match', t: 'Parte F. Riesgo residual', ins: 'Responde pensando en lo que queda después de las medidas.', items: [
      ['Ya has cifrado los portátiles. ¿Ha desaparecido el riesgo de robo?', ['No: queda un riesgo residual menor (el equipo se pierde, pero los datos están protegidos)', 'Sí, el riesgo es cero', 'Ahora el riesgo es mayor'], 0, 'Nunca es cero. Queda el coste del equipo y depende de que la clave esté bien protegida.'],
      ['Con un seguro contratado, ¿se evita el ataque de ransomware?', ['No: el seguro cubre parte del coste, pero el incidente ocurre igual', 'Sí, el seguro lo bloquea', 'Sí, ya no hacen falta copias'], 0, 'Lo dice la solución del profesor: el seguro no evita las consecuencias técnicas, legales u operativas.']
    ] }
  ],
  sol: { h: 'Solución del profesor (S06)', head: ['Riesgo', 'Probabilidad', 'Impacto', 'Prioridad', 'Tratamiento'], rows: [['Ransomware', 'Alta', 'Muy alto', 'Crítica', 'Reducir: actualizar, antimalware y filtrado de correo'], ['Acceso no autorizado', 'Media', 'Alto', 'Alta', 'Reducir: WPA2-AES o WPA3, contraseñas robustas y red de invitados'], ['Pérdida de información', 'Media', 'Muy alto', 'Crítica', 'Reducir con copias 3-2-1 y pruebas; parte del coste se puede asegurar'], ['Exposición de documentación', 'Alta', 'Alto', 'Crítica', 'Reducir: permisos por usuario y mínimo privilegio']] } },

/* ---------- 3 ---------- */
{ id: 3, ref: 'S25', ud: 1, ic: 'muro', t: 'Protege la red de Comercial Turia', sub: 'Servicios expuestos, plan de hardening y reglas del cortafuegos.',
  intro: { h: 'La empresa Comercial Turia SL', p: ['Tiene 15 trabajadores. Su red incluye router, cortafuegos, servidor web, servidor de aplicaciones, base de datos de clientes, 10 ordenadores, 5 portátiles, Wi-Fi de empleados, Wi-Fi de invitados y un servicio de administración remota.'],
    lista: ['El SSH del servidor se puede usar desde cualquier lugar de Internet.', 'La base de datos acepta conexiones de toda la red de usuarios.', 'Los empleados usan cuentas con permisos de administrador.', 'Los portátiles no están cifrados.', 'El servidor de aplicaciones tiene actualizaciones pendientes.', 'La Wi-Fi de invitados llega a algunos equipos internos.', 'No hay inventario de servicios.', 'Las reglas del cortafuegos no están documentadas.', 'Todos tienen los mismos permisos en la carpeta de clientes.', 'No hay procedimiento para comunicar incidentes.'], lh: 'Situaciones detectadas' },
  pasos: [
    { type: 'match', t: 'Parte B. ¿Desde dónde debe poder usarse cada servicio?', ins: 'Decide la exposición necesaria de cada servicio.', items: [
      ['Página web (HTTPS, puerto 443)', ['Pública, desde Internet', 'Solo red de administración', 'Nadie'], 0, 'Es la web de la empresa: tiene que verse desde fuera.'],
      ['SSH para administrar los servidores (puerto 22)', ['Solo desde la red de administración', 'Desde todo Internet', 'Desde la Wi-Fi de invitados'], 0, 'Abrirlo a Internet es el primer problema del escenario.'],
      ['Base de datos de clientes', ['Solo desde el servidor de aplicaciones', 'Desde toda la red de usuarios', 'Pública'], 0, 'Los usuarios entran a través de la aplicación, no directamente.'],
      ['Administración remota de equipos', ['Solo por VPN y desde administración', 'Abierta a Internet', 'Desde invitados'], 0, 'Acceso restringido y con doble factor.'],
      ['Aplicación de gestión', ['Red interna de empleados', 'Pública sin contraseña', 'Wi-Fi de invitados'], 0, 'La usan los empleados dentro de la empresa.']
    ] },
    { type: 'multi', t: 'Parte D. Elige tu plan de hardening', ins: 'Marca todas las acciones que fortalecen de verdad la red. Hay 7 buenas y 3 trampas.', opts: [
      ['Quitar los permisos de administrador a los empleados', 1, 'Cuentas y permisos: mínimo privilegio.'],
      ['Cifrar los portátiles con BitLocker', 1, 'Protección de datos si se pierden.'],
      ['Probar e instalar las actualizaciones pendientes', 1, 'Actualizaciones con plan.'],
      ['Hacer inventario de servicios y cerrar los que no se usan', 1, 'Servicios: menos superficie de ataque.'],
      ['Documentar y revisar las reglas del cortafuegos', 1, 'Red: cada regla justificada.'],
      ['Permisos de la carpeta de clientes según el puesto', 1, 'Protección de datos y mínimo privilegio.'],
      ['Centralizar y revisar los registros de acceso', 1, 'Registros y monitorización.'],
      ['Abrir el escritorio remoto (3389) para que el técnico entre desde casa', 0, 'Es una trampa: amplía la exposición. Mejor VPN con doble factor.'],
      ['Desactivar el cortafuegos para que la red vaya más rápida', 0, 'Es una trampa: elimina una capa de defensa.'],
      ['Ocultar el nombre de la Wi-Fi de invitados como única medida', 0, 'Es una trampa: ocultar el SSID no protege; hay que separar la red.']
    ] },
    { type: 'scene', scn: 'fw' }
  ],
  sol: { h: 'Solución orientativa', head: ['Origen', 'Destino', 'Servicio', 'Acción'], rows: [['Internet', 'Servidor web', 'HTTPS 443', 'Permitir'], ['Red de administración', 'Servidores', 'SSH 22', 'Permitir'], ['Servidor de aplicaciones', 'Base de datos', 'Puerto de la base de datos', 'Permitir'], ['Red de invitados', 'Internet', 'Web', 'Permitir'], ['Red de invitados', 'Red interna y servidores', 'Todo', 'Denegar'], ['Cualquiera', 'Cualquiera', 'Todo lo demás', 'Denegar']] },
  nota: 'El material no incluye solución del profesor para esta práctica. Esta tabla es una propuesta razonada a partir de la teoría del curso.' },

/* ---------- 4 ---------- */
{ id: 4, ref: 'P31', ud: 2, ic: 'llaveinglesa', t: 'Prioriza las vulnerabilidades', sub: 'Ordena avisos de seguridad y decide si parchear, mitigar o aceptar.',
  intro: { h: 'Avisos de seguridad de esta semana', p: ['Eres responsable de sistemas de una pequeña empresa ficticia. Te han llegado cinco avisos. No hay tiempo para todo a la vez: hay que priorizar.', 'Recuerda que no basta con mirar la puntuación: cuenta también si el equipo está expuesto a Internet, si el fallo ya se está aprovechando y lo importante que es el equipo.'],
    tabla: { head: ['Aviso', 'Equipo', 'Gravedad', 'Situación'], rows: [['A', 'Servidor web público', 'Crítica (9,8)', 'Ya se está aprovechando en Internet. Hay parche.'], ['B', 'Ordenador de recepción', 'Alta (7,8)', 'Fallo en el lector de PDF. Sin ataques conocidos. Hay parche.'], ['C', 'Base de datos interna', 'Media (6,5)', 'Solo accesible desde la aplicación. Hay parche.'], ['D', 'Impresora de la planta', 'Baja (3,1)', 'Solo red interna. Sin parche.'], ['E', 'Panel de administración del router', 'Alta (8,1)', 'El panel está abierto a Internet. El fabricante aún no tiene parche.']] },
    nota: 'Datos inventados para la práctica. Nunca se escanean equipos ajenos.' },
  pasos: [
    { type: 'ord', t: 'Ordena los avisos por prioridad', ins: 'Toca los avisos del más urgente al menos urgente.', items: ['A. Servidor web público: crítico y ya se está explotando', 'E. Router con el panel abierto a Internet y sin parche', 'B. Ordenador de recepción: alta, sin ataques conocidos', 'C. Base de datos interna: media y poco expuesta', 'D. Impresora: baja y solo interna'] },
    { type: 'board', t: '¿Qué haces con cada aviso?', ins: 'Toca un aviso y después la columna donde lo pondrías. Cuando estén todos, pulsa «Comprobar».', cols: ['Parchear hoy mismo', 'Proteger mientras llega el parche', 'Parchear en la próxima ventana de mantenimiento', 'Aceptar y documentar'], items: [
      ['A. Servidor web público: crítico y ya se está explotando', 0, 'Está expuesto y lo están atacando: no puede esperar. Se parchea hoy, con copia previa.'],
      ['E. Router con el panel abierto a Internet, sin parche', 1, 'Aún no hay parche: se cierra el panel a Internet y se vigila hasta que salga.'],
      ['B. Ordenador de recepción: alta, sin ataques conocidos', 2, 'Importante, pero sin urgencia extrema: en la próxima ventana.'],
      ['C. Base de datos interna: media y poco expuesta', 2, 'Se prueba antes de parchear porque es un sistema crítico, y se aplica en la ventana planificada.'],
      ['D. Impresora: baja, solo interna y sin parche', 3, 'Riesgo bajo y sin parche: se acepta por escrito y se revisa más adelante.']
    ] },
    { type: 'ord', t: 'Verificación y vuelta atrás', ins: 'Ordena los pasos para aplicar el parche del servidor web con seguridad.', items: ['Hacer una copia de seguridad del servidor', 'Probar el parche en un equipo de pruebas', 'Aplicar el parche en el servidor real', 'Comprobar la versión y que la web funciona', 'Si algo falla, volver a la versión anterior con la copia'] }
  ],
  nota: 'El material no incluye solución del profesor para esta práctica. La priorización es orientativa: gravedad, exposición, explotación conocida e importancia del equipo.' },

/* ---------- 5 ---------- */
{ id: 5, ref: 'P32', ud: 2, ic: 'wifi', t: 'Audita la Wi-Fi de la oficina', sub: 'Revisa la ficha de un router y déjalo bien configurado.',
  intro: { h: 'Ficha de configuración del router', p: ['Esta es la configuración actual del punto de acceso de una oficina de laboratorio. Tu trabajo es revisarla y proponer mejoras.'],
    tabla: { head: ['Ajuste', 'Valor actual'], rows: [['Nombre de la red (SSID)', 'Oficina-Principal (visible)'], ['Seguridad', 'WPA/WPA2 mixto con TKIP'], ['Contraseña Wi-Fi', 'oficina2020'], ['WPS', 'Activado'], ['Usuario del panel', 'admin / admin'], ['Administración desde Internet', 'Activada'], ['Firmware', 'Versión de 2019, sin actualizar'], ['Red de invitados', 'No existe: las visitas usan la misma red'], ['Canal', 'Automático']] },
    nota: 'Router y datos de laboratorio. Nunca se prueba nada en redes ajenas.' },
  pasos: [
    { type: 'multi', t: 'Marca los ajustes que son un problema', ins: 'Toca todos los ajustes que habría que cambiar. Hay 7 problemas y 2 que están bien.', opts: [
      ['Seguridad WPA/WPA2 mixto con TKIP', 1, 'TKIP y WPA están obsoletos.'],
      ['Contraseña «oficina2020»', 1, 'Corta y fácil de adivinar.'],
      ['WPS activado', 1, 'Tiene fallos conocidos.'],
      ['Panel con admin / admin', 1, 'Es lo primero que prueban.'],
      ['Administración desde Internet activada', 1, 'Expone el panel a todo el mundo.'],
      ['Firmware de 2019 sin actualizar', 1, 'Tiene fallos sin corregir.'],
      ['Visitas en la misma red', 1, 'Pueden llegar a los equipos internos.'],
      ['Nombre de la red visible', 0, 'Está bien: ocultarlo no protege.'],
      ['Canal automático', 0, 'Está bien: no es un problema de seguridad.']
    ] },
    { type: 'router' },
    { type: 'clas', t: 'Clasifica los riesgos', ins: '¿Qué control reduce cada riesgo?', cats: ['Autenticación', 'Segmentación', 'Actualización'], items: [
      ['Alguien adivina la contraseña de la Wi-Fi', 0, 'Contraseña fuerte y WPA3.'],
      ['Un visitante llega al servidor', 1, 'Red de invitados aislada.'],
      ['Un atacante aprovecha un fallo del router', 2, 'Actualizar el firmware.'],
      ['Alguien entra al panel con admin / admin', 0, 'Credenciales propias.']
    ] }
  ],
  nota: 'El material no incluye solución del profesor para esta práctica. Las respuestas siguen la teoría de la sesión S32.' },

/* ---------- 6 ---------- */
{ id: 6, ref: 'P33', ud: 2, ic: 'virus', t: 'Analiza un archivo sospechoso', sub: 'Lee un informe de laboratorio y separa hechos de suposiciones.',
  intro: { h: 'Informe del archivo recibido', p: ['Un empleado recibió un adjunto de un remitente desconocido. Informática lo analizó en un entorno aislado. Tú solo trabajas con el informe: nunca se abre un archivo sospechoso en el equipo de trabajo.'],
    tabla: { head: ['Dato', 'Resultado'], rows: [['Nombre', 'factura_marzo.pdf.exe'], ['Tipo real', 'Programa ejecutable de Windows (no es un PDF)'], ['Tamaño', '1,2 MB'], ['Huella (hash SHA-256)', '9f2c…e71a'], ['Remitente', 'facturas@proveedor-pagos.example'], ['Análisis estático', 'Contiene la dirección web update-checker.example'], ['Comportamiento en el laboratorio', 'Intenta copiarse en la carpeta de inicio y conectarse a update-checker.example']] },
    nota: 'Informe inventado para la práctica. No se descarga ni se ejecuta malware real.' },
  pasos: [
    { type: 'scene', scn: 'correo' },
    { type: 'clas', t: '¿Hecho o suposición?', ins: 'Distingue lo que el informe demuestra de lo que solo suponemos.', cats: ['Hecho comprobado', 'Suposición'], items: [
      ['El archivo es un ejecutable aunque se llama .pdf', 0, 'Lo dice el análisis del tipo de archivo.'],
      ['Su huella SHA-256 es 9f2c…e71a', 0, 'Se calculó en el laboratorio.'],
      ['En el laboratorio intentó conectarse a update-checker.example', 0, 'Se observó en el análisis de comportamiento.'],
      ['Ya ha robado datos de la empresa', 1, 'Nada en el informe lo demuestra.'],
      ['Lo envió una banda organizada', 1, 'No hay pruebas de quién lo envió.'],
      ['Probablemente quiere seguir activo después de reiniciar', 1, 'Es una suposición razonable (se copia en Inicio), pero sigue siendo una hipótesis.']
    ] },
    { type: 'multi', t: 'Elige los indicadores de compromiso', ins: 'Marca los datos que sirven para buscar este archivo en otros equipos o bloquearlo.', opts: [
      ['La huella (hash) del archivo', 1, 'Identifica el archivo exacto.'],
      ['La dirección update-checker.example', 1, 'Se puede bloquear y buscar en los registros.'],
      ['El nombre con doble extensión .pdf.exe', 1, 'Sirve para buscar copias.'],
      ['El remitente del correo', 1, 'Se puede bloquear en el filtro de correo.'],
      ['El nombre del empleado que lo recibió', 0, 'Es un dato personal, no un indicador del archivo.'],
      ['Que el correo llegó un martes', 0, 'No identifica nada.']
    ] },
    { type: 'ord', t: 'Ordena la respuesta inicial', ins: 'El empleado lo llegó a abrir. ¿Qué se hace y en qué orden?', items: ['Desconectar de la red el equipo que lo abrió', 'Avisar al responsable de seguridad', 'Bloquear la huella, la dirección web y el remitente', 'Buscar el mismo archivo en otros equipos', 'Documentar la ficha de análisis']}
  ],
  nota: 'El material no incluye solución del profesor para esta práctica. Las respuestas siguen la teoría de las sesiones S29 y S33.' },

/* ---------- 7 ---------- */
{ id: 7, ref: 'P34', ud: 2, ic: 'documento', t: 'Diseña la matriz de permisos', sub: 'Asigna permisos por roles aplicando el mínimo privilegio.',
  intro: { h: 'Una empresa con cinco roles', p: ['Ahora mismo todos los roles tienen «Ver y editar» en todo, porque «así es más cómodo». Tu trabajo es corregir la matriz para que cada rol tenga solo lo que necesita.', 'Roles: Administración (prepara las nóminas y lleva la contabilidad), Recursos humanos, Soporte técnico, Responsable de departamento y Empleado.', 'Recursos: nóminas, expedientes del personal, sistema de incidencias, inventario de equipos y documentación común.'],
    lista: ['Sin acceso: no puede entrar.', 'Ver: solo leer.', 'Ver y editar: leer, crear y modificar.', 'Aprobar: además, dar el visto bueno final.'], lh: 'Niveles de permiso' },
  pasos: [
    { type: 'perm' },
    { type: 'ord', t: 'Ordena el proceso de baja de un empleado', ins: 'Alguien deja la empresa el viernes. Toca los pasos en orden.', items: ['Recursos humanos avisa a informática con la fecha de salida', 'Desactivar la cuenta el último día de trabajo', 'Quitar el resto de accesos: VPN, correo, aplicaciones', 'Recoger el portátil, la tarjeta y las llaves', 'Revisar y dejar constancia de lo que se ha hecho'] }
  ],
  nota: 'El material no incluye solución del profesor para esta práctica. La matriz de referencia es orientativa y aplica mínimo privilegio y separación de funciones.' },

/* ---------- 8 ---------- */
{ id: 8, ref: 'P35', ud: 2, ic: 'edificio', t: 'Recorre el plano de la oficina', sub: 'Encuentra los riesgos físicos en el plano y propón mejoras.',
  intro: { h: 'Visita a una oficina', p: ['Te enseñan el plano de una pequeña oficina ficticia con su recepción, la zona de trabajo y la sala del servidor.', 'Vas a buscar los riesgos físicos: de acceso, robo, ambiente y electricidad. Después propondrás controles.'], nota: 'Plano inventado. Nunca se fotografían ni publican instalaciones reales.' },
  pasos: [
    { type: 'scene', scn: 'oficina' },
    { type: 'clas', t: 'Clasifica los controles que propones', ins: '¿Cada mejora es preventiva, detectiva o correctiva?', cats: ['Preventiva', 'Detectiva', 'Correctiva'], items: [
      ['Cerradura con tarjeta en la sala del servidor', 0, 'Impide entrar a quien no debe.'],
      ['Cámara en la entrada', 1, 'Permite ver quién entra.'],
      ['Detector de humo', 1, 'Avisa de un incendio.'],
      ['Extintor de CO2 junto al servidor', 2, 'Sirve para apagar el fuego.'],
      ['Destructora para discos y papeles', 0, 'Evita que se recuperen datos.'],
      ['Registro de visitas en recepción', 1, 'Deja constancia de quién ha entrado.'],
      ['Copia de seguridad fuera de la oficina', 2, 'Permite recuperarse después de un desastre.']
    ] },
    { type: 'matriz', sc: [
      ['Alguien se lleva el servidor porque la puerta está abierta', 3, 5, 'Puerta siempre abierta y el servidor tiene todos los datos.'],
      ['Se inunda el servidor que está en el suelo bajo la ventana', 2, 5, 'No es frecuente, pero sería crítico.'],
      ['Un corte de luz apaga de golpe el servidor sin SAI', 4, 3, 'Los cortes son habituales y pueden dañar datos.']
    ], nota: 'Valoración orientativa.' }
  ],
  nota: 'El material no incluye solución del profesor para esta práctica. Las respuestas siguen la teoría de las sesiones S15 y S35.' }
];
