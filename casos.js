/* Casos prácticos basados en las prácticas del profesor (S05, S06, S10, S25, P31-P35 y las 7 prácticas de la UD3).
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
  nota: 'El material no incluye solución del profesor para esta práctica. Las respuestas siguen la teoría de las sesiones S15 y S35.' },

/* ================= UNIDAD 3 · MINIPROYECTOS (Parte B de cada práctica) ================= */
/* ---------- 9 ---------- */
{ id: 9, ref: 'UD3 · 01', ud: 5, ic: 'medidor', t: 'Riesgos de una empresa de distribución', sub: 'Valora los riesgos, ordénalos y decide cómo tratarlos.',
  intro: { h: 'Una distribuidora con 20 trabajadores', p: ['Tiene un servidor con el programa de pedidos, una base de datos de clientes y proveedores, 20 ordenadores, 4 portátiles que salen de la oficina, Wi-Fi corporativa y de visitantes, un NAS para documentos y copias, una web pública y correo electrónico.', 'En una revisión se han detectado varias situaciones. Vas a convertirlas en riesgos, valorarlos y proponer qué hacer con cada uno.'],
    lista: ['Tres trabajadores comparten una cuenta.', 'Los portátiles no tienen el disco cifrado.', 'La red de invitados llega a algunos equipos internos.', 'Hace más de un año que no se prueba a restaurar las copias.', 'Hay equipos con actualizaciones pendientes.', 'No hay un inventario actualizado.'], lh: 'Lo que se ha detectado' },
  pasos: [
    { type: 'clas', t: '¿Amenaza o vulnerabilidad?', ins: 'Separa lo que puede causar daño de la debilidad que lo permite.', cats: ['Amenaza', 'Vulnerabilidad'], items: [
      ['Robo de un portátil durante una visita a un cliente', 0, 'Es el hecho que causa el daño.'],
      ['Disco del portátil sin cifrar', 1, 'Es la debilidad que hace que el robo exponga los datos.'],
      ['Ransomware que cifra el NAS', 0, 'Es el ataque.'],
      ['Copias que nadie ha probado a restaurar', 1, 'Puede que no sirvan cuando hagan falta.'],
      ['Un visitante conectado a la Wi-Fi intenta entrar en un equipo interno', 0, 'Es el intento de acceso.'],
      ['Red de invitados que llega a equipos internos', 1, 'Es la falta de separación que lo permite.'],
      ['Cuenta compartida por tres personas', 1, 'Impide saber quién hizo cada cosa.']
    ] },
    { type: 'matriz', sc: [
      ['Roban un portátil con datos de clientes y el disco no está cifrado', 3, 4, 'Salen a menudo de la oficina y llevan datos de clientes.'],
      ['Un ransomware cifra el NAS y las copias no se pueden restaurar', 3, 5, 'Sin copias probadas, la empresa podría perder sus documentos.'],
      ['Alguien desde la Wi-Fi de invitados entra en un equipo interno', 3, 4, 'La red de invitados no debería llegar a nada interno.'],
      ['Se aprovecha un fallo conocido en un equipo sin actualizar', 4, 3, 'Los fallos sin parchear se buscan de forma automática.'],
      ['Un error en un pedido no se puede atribuir a nadie por la cuenta compartida', 4, 2, 'Pasa con facilidad, aunque el daño suele ser limitado.']
    ], nota: 'Valoración orientativa: en tu entrega debes justificar cada número.' },
    { type: 'match', t: 'Elige el tratamiento', ins: 'Para cada riesgo, elige la medida más concreta.', items: [
      ['Portátiles con el disco sin cifrar', ['Cifrar el disco y activar el bloqueo automático', 'Prohibir los viajes', 'Comprar portátiles más caros'], 0, 'Reduce el impacto si se pierden o los roban.'],
      ['Copias sin probar', ['Programar una prueba de restauración y apuntar el resultado', 'Hacer más copias sin probarlas', 'Borrar las copias antiguas'], 0, 'Solo una restauración demuestra que la copia sirve.'],
      ['Invitados que llegan a equipos internos', ['Separar la red de invitados y bloquear su acceso a lo interno', 'Cambiar el nombre de la Wi-Fi', 'Apagar la Wi-Fi de invitados los lunes'], 0, 'La red de invitados solo debe dar salida a Internet.'],
      ['Cuenta compartida por tres personas', ['Crear una cuenta individual para cada una', 'Cambiar la contraseña cada semana', 'Apuntar quién la usa en un papel'], 0, 'Recupera la trazabilidad.'],
      ['No hay inventario', ['Hacer el inventario con responsable y criticidad de cada activo', 'Esperar a que algo falle', 'Contar solo los ordenadores'], 0, 'No se protege lo que no se sabe que existe.']
    ] }
  ],
  nota: 'El material no incluye solución del profesor para esta práctica. Las respuestas son orientativas y siguen la teoría de la UD3, sesión 1.' },

/* ---------- 10 ---------- */
{ id: 10, ref: 'UD3 · 02', ud: 5, ic: 'edificio', t: 'Revisión de una clínica de fisioterapia', sub: 'Protege los datos de salud de los pacientes y la clínica.',
  intro: { h: 'Una clínica pequeña', p: ['Tiene recepción, cuatro consultas, una sala de administración y una pequeña sala técnica. Trata datos de identificación, contacto, facturación y salud de sus pacientes.', 'Los datos de salud son una categoría especial: necesitan protección reforzada. Vas a revisar lo que se ha observado y proponer medidas.'],
    lista: ['La pantalla de recepción muestra datos de pacientes a quienes esperan.', 'Los expedientes impresos están en una estantería abierta.', 'El personal comparte una cuenta para consultar documentación.', 'Los portátiles se guardan en un armario sin control de acceso.', 'La sala técnica se usa también como almacén.', 'No hay procedimiento para destruir discos antiguos.', 'Las visitas pueden moverse sin acompañamiento.'], lh: 'Lo que se observa' },
  pasos: [
    { type: 'clas', t: 'Clasifica la información de la clínica', ins: 'Elige el nivel adecuado.', cats: ['Pública', 'Interna', 'Confidencial', 'Restringida'], items: [
      ['Horario y teléfono de la clínica', 0, 'Se publica para los pacientes.'],
      ['Turnos del personal', 1, 'Uso diario dentro de la clínica.'],
      ['Facturas de los pacientes', 2, 'Datos personales y económicos.'],
      ['Historial de lesiones y tratamientos', 3, 'Datos de salud: categoría especial.'],
      ['Contraseña del equipo de administración', 3, 'Daría acceso a todo.'],
      ['Teléfono y correo de cada paciente', 2, 'Datos personales de contacto.']
    ] },
    { type: 'match', t: 'Una medida para cada problema', ins: 'Elige el control que reduce cada riesgo.', items: [
      ['La pantalla de recepción muestra datos a quienes esperan', ['Girar la pantalla o ponerle un filtro de privacidad', 'Subir el brillo', 'Poner música en la sala de espera'], 0, 'Lo que se consulta no debe quedar a la vista.'],
      ['Expedientes en una estantería abierta', ['Armario con llave y acceso solo del personal autorizado', 'Ordenarlos por colores', 'Taparlos con una tela'], 0, 'Son datos de salud.'],
      ['Cuenta compartida para la documentación', ['Una cuenta por persona', 'Una contraseña más larga para todos', 'Cambiar la cuenta de nombre'], 0, 'Así se sabe quién consulta cada expediente.'],
      ['Sala técnica usada como almacén', ['Sacar lo que no es técnico y cerrarla con llave', 'Ordenar las cajas', 'Dejar la puerta abierta para ventilar'], 0, 'Las cajas estorban, pueden arder y facilitan que entre cualquiera.'],
      ['Discos antiguos sin procedimiento de destrucción', ['Borrado seguro o destrucción, con registro', 'Tirarlos al contenedor', 'Formatearlos rápido'], 0, 'Un formateo rápido no basta.'],
      ['Visitas que se mueven solas', ['Registrar y acompañar a las visitas', 'Pedirles que no toquen nada', 'Quitar las sillas de la entrada'], 0, 'Limita lo que pueden ver o coger.']
    ] },
    { type: 'clas', t: '¿Qué tipo de control es?', ins: 'Separa los controles físicos, técnicos y organizativos.', cats: ['Físico', 'Técnico', 'Organizativo'], items: [
      ['Cerradura en el armario de los portátiles', 0, 'Protege el espacio.'],
      ['Cifrado del disco de los portátiles', 1, 'Lo aplica el sistema.'],
      ['Procedimiento escrito para destruir soportes', 2, 'Es una norma de trabajo.'],
      ['Bloqueo automático de la sesión', 1, 'Lo aplica el sistema.'],
      ['Formación al personal sobre datos de salud', 2, 'Cambia cómo trabajan las personas.'],
      ['Puerta con llave en la sala técnica', 0, 'Protege el espacio.']
    ] }
  ],
  nota: 'El material no incluye solución del profesor para esta práctica. No es asesoramiento jurídico: las respuestas siguen la teoría de la UD3, sesión 2.' },

/* ---------- 11 ---------- */
{ id: 11, ref: 'UD3 · 03', ud: 5, ic: 'llave', t: 'Permisos de un centro de formación', sub: 'Diseña los accesos de cada grupo con mínimo privilegio.',
  intro: { h: 'Un centro de formación', p: ['Tiene Dirección, Secretaría, Docentes, Soporte y Alumnado. Gestiona datos académicos, matrículas y facturación, recursos docentes, expedientes del personal, incidencias técnicas y copias de seguridad.', 'Ahora todos los trabajadores usan una cuenta común para algunos recursos, dos docentes son administradores en todos los equipos y las cuentas de antiguos trabajadores siguen activas.'],
    lista: ['Sin acceso.', 'Lectura.', 'Modificación.', 'Control administrativo.'], lh: 'Niveles de permiso' },
  pasos: [
    { type: 'match', t: 'La matriz de permisos', ins: 'Elige el permiso justo para cada grupo.', items: [
      ['Secretaría en Matrículas y facturación', ['Modificación', 'Lectura', 'Sin acceso'], 0, 'Es su trabajo diario.'],
      ['Docentes en Datos académicos', ['Modificación de lo de sus grupos', 'Control administrativo', 'Sin acceso'], 0, 'Ponen notas, pero no administran el sistema.'],
      ['Alumnado en Recursos docentes', ['Lectura', 'Modificación', 'Control administrativo'], 0, 'Consultan el material, no lo cambian.'],
      ['Alumnado en Expedientes del personal', ['Sin acceso', 'Lectura', 'Modificación'], 0, 'No tiene nada que ver con su actividad.'],
      ['Soporte en Expedientes del personal', ['Sin acceso', 'Control administrativo', 'Modificación'], 0, 'Administrar los equipos no da derecho a leer la información.'],
      ['Docentes en Copias de seguridad', ['Sin acceso', 'Lectura', 'Control administrativo'], 0, 'Las copias las gestiona Soporte.']
    ] },
    { type: 'multi', t: 'Riesgos del sistema actual', ins: 'Marca los que son riesgos reales del centro.', opts: [
      ['La cuenta común impide saber quién hizo cada cambio', true, 'Se pierde la trazabilidad.'],
      ['Dos docentes administradores en todos los equipos', true, 'Un error o un virus en su cuenta afectaría a todos los equipos.'],
      ['Cuentas de antiguos trabajadores activas', true, 'Alguien que ya no está podría seguir entrando.'],
      ['Cada alumno tiene su propia cuenta', false, 'Es lo correcto.'],
      ['Los accesos críticos no piden doble factor', true, 'Una contraseña robada bastaría para entrar.'],
      ['Secretaría puede modificar las matrículas', false, 'Es su función.']
    ] },
    { type: 'clas', t: '¿Hay que registrarlo?', ins: 'Decide qué eventos debería guardar el registro de auditoría.', cats: ['Registrar', 'No hace falta'], items: [
      ['Inicio de sesión fallido', 0, 'Puede indicar que alguien prueba contraseñas.'],
      ['Cambio de permisos de un usuario', 0, 'Es una acción sensible.'],
      ['Alta o baja de una cuenta', 0, 'Forma parte del ciclo de vida de las cuentas.'],
      ['Acceso a un expediente del personal', 0, 'Es información sensible.'],
      ['El color de fondo que elige cada usuario', 1, 'No aporta nada a la seguridad.'],
      ['Borrado de una copia de seguridad', 0, 'Podría ser un sabotaje.'],
      ['Uso de una cuenta de administración', 0, 'Da mucho poder.']
    ] }
  ],
  nota: 'El material no incluye solución del profesor para esta práctica. Las respuestas aplican mínimo privilegio y siguen la teoría de la UD3, sesión 3.' },

/* ---------- 12 ---------- */
{ id: 12, ref: 'UD3 · 04', ud: 5, ic: 'llaveinglesa', t: 'Bastiona el servidor de una empresa', sub: 'Revisa los servicios, ordena el plan y comprueba cada cambio.',
  intro: { h: 'Un servidor Linux con muchas tareas', p: ['Ofrece la web corporativa, la base de datos de la aplicación, acceso SSH para mantenimiento, archivos compartidos y tareas programadas de copia.', 'No se sabe quién instaló algunos servicios. La base de datos escucha en todas las interfaces, SSH acepta contraseña desde cualquier dirección, no hay documento de configuración y nadie revisa las actualizaciones.', 'Regla de la práctica: «cerrar todos los puertos» no es una solución. Cada cambio necesita una prueba.'] },
  pasos: [
    { type: 'match', t: 'Puerto de cada servicio', ins: 'Elige el puerto habitual.', items: [
      ['Web corporativa cifrada', ['443', '23', '445'], 0, 'HTTPS.'],
      ['Acceso remoto de mantenimiento', ['22', '3389', '80'], 0, 'SSH.'],
      ['Archivos compartidos con equipos Windows', ['445', '53', '110'], 0, 'SMB.'],
      ['Resolución de nombres', ['53', '22', '143'], 0, 'DNS.']
    ] },
    { type: 'multi', t: 'Debilidades que revisar', ins: 'Marca las que hay que corregir o comprobar.', opts: [
      ['La base de datos escucha en todas las interfaces', true, 'Basta con que la alcance la aplicación.'],
      ['SSH acepta contraseña desde cualquier dirección', true, 'Limitar el origen y usar claves.'],
      ['Hay servicios que nadie sabe quién instaló', true, 'Hay que identificarlos antes de decidir.'],
      ['No hay documento de configuración', true, 'Sin línea base no se detectan cambios.'],
      ['La web usa HTTPS', false, 'Es correcto.'],
      ['Nadie revisa las actualizaciones', true, 'Los fallos conocidos quedan abiertos.']
    ] },
    { type: 'ord', t: 'Plan de bastionado por fases', ins: 'Ordena las fases.', items: ['Inventariar servicios, puertos y procesos', 'Averiguar de qué depende cada servicio y quién lo usa', 'Hacer copia de la configuración y del sistema', 'Aplicar los cambios de uno en uno', 'Probar que la web, la aplicación y las copias siguen funcionando', 'Documentar la nueva línea base'] },
    { type: 'match', t: 'Cada cambio con su prueba', ins: 'Elige cómo comprobarías que el cambio funciona.', items: [
      ['La base de datos escucha solo en el propio equipo', ['La aplicación sigue funcionando y desde otro equipo no se llega al puerto', 'Reiniciar el servidor', 'Mirar si el ventilador hace ruido'], 0, 'Comprueba las dos cosas: sigue sirviendo y ya no está expuesta.'],
      ['SSH solo desde la red de administración', ['Entrar desde un equipo de administración y fallar desde otro', 'Cerrar todas las sesiones', 'Cambiar el puerto'], 0, 'Se prueba el permiso y el bloqueo.'],
      ['Se desactiva un servicio que no se usa', ['La web, las copias y los archivos compartidos siguen funcionando', 'Ver que el servidor arranca', 'No hace falta probar'], 0, 'Así se confirma que nada dependía de él.']
    ] }
  ],
  nota: 'El material no incluye solución del profesor para esta práctica. No se hacen cambios en servidores reales. Las respuestas siguen la teoría de la UD3, sesión 4.' },

/* ---------- 13 ---------- */
{ id: 13, ref: 'UD3 · 05', ud: 5, ic: 'muro', t: 'Reglas del cortafuegos de una academia', sub: 'Decide qué tráfico pasa entre cuatro redes.',
  intro: { h: 'Una academia con cuatro redes', p: ['Administración 10.10.10.0/24, Docentes 10.10.20.0/24, Alumnado 10.10.30.0/24 y Servidores 10.10.40.0/24.', 'Todos usan el DNS interno y necesitan Internet. Alumnado y docentes usan la web. Docentes y administración usan la aplicación de gestión. Solo la aplicación llega a la base de datos. Administración gestiona los servidores desde un equipo concreto. El alumnado no inicia conexiones hacia administración ni hacia servidores, salvo lo autorizado.'],
    tabla: { head: ['Servidor', 'Dirección', 'Puerto'], rows: [['Web', '10.10.40.10', 'TCP 443'], ['Aplicación de gestión', '10.10.40.20', 'TCP 8443'], ['Base de datos', '10.10.40.30', 'TCP 5432'], ['DNS interno', '10.10.40.53', 'TCP/UDP 53']] } },
  pasos: [
    { type: 'clas', t: '¿Permitir o denegar?', ins: 'Aplica las necesidades de la academia.', cats: ['Permitir', 'Denegar'], items: [
      ['Alumnado hacia el DNS 10.10.40.53 por el puerto 53', 0, 'Todos necesitan resolver nombres.'],
      ['Alumnado hacia la web 10.10.40.10 por TCP 443', 0, 'Necesita la web.'],
      ['Alumnado hacia la aplicación de gestión por TCP 8443', 1, 'Solo la usan docentes y administración.'],
      ['Docentes hacia la aplicación de gestión por TCP 8443', 0, 'La necesitan.'],
      ['Docentes hacia la base de datos por TCP 5432', 1, 'Solo la aplicación de gestión llega a la base de datos.'],
      ['Aplicación 10.10.40.20 hacia la base de datos 10.10.40.30 por TCP 5432', 0, 'Es la única comunicación permitida con la base de datos.'],
      ['Alumnado hacia la red de Administración', 1, 'No debe iniciar conexiones hacia administración.'],
      ['Toda la red de Administración hacia los servidores por SSH', 1, 'Solo desde el equipo de administración autorizado.'],
      ['Cualquier tráfico entre redes no previsto', 1, 'Denegación por defecto.']
    ] },
    { type: 'multi', t: 'Revisa estas reglas', ins: 'Marca las que son demasiado amplias o están mal.', opts: [
      ['Permitir todo de Docentes a Servidores', true, 'Daría acceso también a la base de datos.'],
      ['Permitir de cualquier red al DNS 10.10.40.53 por el puerto 53', false, 'Es justo lo que se necesita.'],
      ['Permitir todo entre todos los segmentos', true, 'La práctica lo prohíbe expresamente.'],
      ['Permitir del alumnado a la web 10.10.40.10 por TCP 443', false, 'Es una regla concreta y necesaria.'],
      ['Permitir del alumnado a toda la red de servidores por cualquier puerto', true, 'Solo deben llegar a la web y al DNS.']
    ] },
    { type: 'ord', t: 'Cambiar una regla sin sustos', ins: 'Ordena el procedimiento de cambio y reversión.', items: ['Solicitar el cambio y explicar por qué', 'Revisar a quién afecta', 'Obtener la aprobación', 'Guardar copia de la configuración actual', 'Aplicar la regla', 'Probar lo que debe pasar y lo que debe bloquearse', 'Si falla, volver a la copia', 'Documentar el cambio'] }
  ],
  nota: 'El material no incluye solución del profesor para esta práctica. No se aplican reglas en equipos reales sin autorización. Las respuestas siguen la teoría de la UD3, sesión 5.' },

/* ---------- 14 ---------- */
{ id: 14, ref: 'UD3 · 06', ud: 5, ic: 'zonas', t: 'Segmenta una empresa multiservicio', sub: 'Separa seis redes y audita la configuración actual.',
  intro: { h: 'Una empresa de 35 trabajadores', p: ['Tiene red de administración, de usuarios, de servidores, Wi-Fi de invitados, red de cámaras y sensores (IoT) y red de gestión de la infraestructura. Publica una web y da acceso remoto a personal autorizado.', 'La dirección pide una propuesta de segmentación y una auditoría.'],
    lista: ['La Wi-Fi de invitados llega a las impresoras internas.', 'Las cámaras pueden comunicarse con los equipos de usuarios.', 'Los switches se administran desde cualquier ordenador.', 'Hay reglas del cortafuegos sin descripción.', 'No hay copia reciente de la configuración.', 'La zona de la web pública (DMZ) no está documentada.'], lh: 'Problemas conocidos' },
  pasos: [
    { type: 'clas', t: '¿Se permite esta comunicación?', ins: 'Decide con la matriz de comunicaciones entre zonas.', cats: ['Permitir', 'Denegar'], items: [
      ['Invitados hacia Internet', 0, 'Es para lo que existe esa red.'],
      ['Invitados hacia las impresoras internas', 1, 'No deben tener acceso a la red corporativa.'],
      ['Cámaras hacia los equipos de usuarios', 1, 'El IoT no necesita hablar con los usuarios.'],
      ['Usuarios hacia los servidores, solo a las aplicaciones que usan', 0, 'Con reglas concretas.'],
      ['Cualquier ordenador hacia la administración de los switches', 1, 'Solo desde la red de gestión.'],
      ['Internet hacia la web publicada en la DMZ', 0, 'Es un servicio público.'],
      ['La DMZ hacia la red de usuarios', 1, 'Si la web cae, no debe arrastrar al resto.']
    ] },
    { type: 'match', t: 'Hallazgo y corrección', ins: 'Elige la corrección para cada hallazgo de la auditoría.', items: [
      ['Los switches se administran desde cualquier ordenador', ['Limitar la administración a la red de gestión', 'Cambiar el nombre de los switches', 'Apagarlos de noche'], 0, 'La red de gestión debe estar restringida.'],
      ['Reglas sin descripción', ['Añadir motivo y responsable o quitarlas', 'Dejarlas como están', 'Ordenarlas por fecha'], 0, 'Una regla sin dueño no se puede revisar.'],
      ['No hay copia reciente de la configuración', ['Hacer y guardar copias periódicas de la configuración', 'Esperar a que falle algo', 'Apuntarla a mano una vez'], 0, 'Sin copia, un fallo obliga a empezar de cero.'],
      ['La DMZ no está documentada', ['Documentar qué hay, qué entra y qué sale', 'Mover la web a la red de usuarios', 'Quitar la DMZ'], 0, 'La documentación permite auditarla.']
    ] },
    { type: 'multi', t: 'Evidencias que pediría el auditor', ins: 'Marca las que sirven como evidencia.', opts: [
      ['Copia exportada de la tabla de reglas del cortafuegos', true, 'Muestra la configuración real.'],
      ['Esquema de VLAN y subredes', true, 'Permite comparar lo diseñado con lo que hay.'],
      ['Registros de acceso a la administración de los switches', true, 'Muestran desde dónde se administra.'],
      ['La opinión del técnico de que «todo va bien»', false, 'No es una prueba.'],
      ['Registro de cambios con fecha y responsable', true, 'Demuestra la gestión de cambios.']
    ] }
  ],
  nota: 'El material no incluye solución del profesor para esta práctica. Las respuestas siguen la teoría de la UD3, sesión 6.' },

/* ---------- 15 ---------- */
{ id: 15, ref: 'UD3 · 07', ud: 5, ic: 'lupa', t: 'Auditoría integral de una pyme', sub: 'Convierte diez datos en hallazgos con prioridad y plan.',
  intro: { h: 'Una pyme de 25 trabajadores', p: ['Usa un servidor de archivos, uno de aplicaciones, una base de datos, 25 ordenadores, 5 portátiles, Wi-Fi corporativa y de invitados, un cortafuegos perimetral, un NAS para copias y acceso remoto para dos técnicos.', 'Recuerda la regla de la práctica: no se afirma que se ha comprobado algo que solo aparece en el enunciado, y cada hallazgo se apoya en un dato.'],
    lista: ['No hay inventario actualizado.', 'Tres cuentas de antiguos trabajadores siguen activas.', 'Dos usuarios son administradores sin justificación.', 'La red de invitados llega a una impresora interna y a un servidor.', 'El acceso remoto no pide doble factor.', 'El NAS está siempre conectado y usa una cuenta compartida.', 'No está documentada la última restauración de copias.', 'Hay reglas del cortafuegos sin descripción.', 'Los registros se generan, pero nadie los revisa.', 'No hay procedimiento escrito de gestión de incidentes.'], lh: 'Datos de la revisión inicial' },
  pasos: [
    { type: 'clas', t: 'Prioriza los hallazgos', ins: 'Elige la prioridad que darías a cada uno.', cats: ['Crítica', 'Alta', 'Media'], items: [
      ['Acceso remoto sin doble factor', 0, 'Una contraseña robada abriría la puerta desde Internet.'],
      ['NAS de copias siempre conectado y con cuenta compartida', 0, 'Un ransomware podría cifrar también las copias.'],
      ['Cuentas de antiguos trabajadores activas', 1, 'Accesos que nadie controla.'],
      ['Administradores sin justificación', 1, 'Más poder del necesario.'],
      ['Invitados que llegan a un servidor', 1, 'Rompe la separación de redes.'],
      ['Reglas del cortafuegos sin descripción', 2, 'Dificulta la revisión, aunque no expone nada por sí solo.'],
      ['Sin procedimiento escrito de incidentes', 2, 'Hay que hacerlo, pero no es un agujero inmediato.']
    ] },
    { type: 'match', t: '¿Cómo se cierra cada hallazgo?', ins: 'Elige la evidencia que demuestra que está corregido.', items: [
      ['Cuentas de antiguos trabajadores activas', ['Listado de cuentas donde ya aparecen desactivadas', 'Que el técnico diga que ya está', 'Un correo de buenos deseos'], 0, 'Sin evidencia no se cierra.'],
      ['Acceso remoto sin doble factor', ['Captura de la configuración con el doble factor obligatorio', 'Una contraseña más larga', 'Un aviso en la intranet'], 0, 'Demuestra que el cambio está aplicado.'],
      ['Última restauración no documentada', ['Acta de una prueba de restauración con fecha y resultado', 'Ver que el NAS tiene espacio libre', 'Hacer otra copia'], 0, 'Solo una restauración demuestra que las copias sirven.'],
      ['Los registros no se revisan', ['Registro de revisiones periódicas con responsable', 'Borrar los registros antiguos', 'Activar más registros'], 0, 'Lo que falta es la revisión, no los registros.']
    ] },
    { type: 'ord', t: 'Monta el informe', ins: 'Ordena las partes del informe técnico.', items: ['Portada, fecha, autor y versión', 'Resumen ejecutivo', 'Objetivo, alcance y limitaciones', 'Metodología de revisión', 'Inventario de activos afectados', 'Hallazgos con riesgo y recomendación', 'Plan de acción con responsable y fecha', 'Evidencias para cerrar cada hallazgo', 'Conclusión y seguimiento'] }
  ],
  nota: 'El material no incluye solución del profesor para esta práctica. Las prioridades son orientativas y siguen la teoría de la UD3, sesión 7.' }
];
