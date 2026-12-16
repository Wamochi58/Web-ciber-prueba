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


/* ================= UD3 · Taller de entrega: el documento que pide cada práctica (Parte B) =================
   Paso de tipo 'entrega' (motor PR.entrega en index.html). Cada apartado sale de «Trabajo que debe entregarse»
   y la lista de la derecha es la «Lista de comprobación» del enunciado. */
(function () {
  const T = (k, h, o) => Object.assign({ k, h, t: 'txt' }, o || {}), A = (k, h, o) => Object.assign({ k, h, t: 'area' }, o || {});
  const S = (k, h, op, o) => Object.assign({ k, h, t: 'sel', o: op }, o || {}), R = (k, h, ref, o) => Object.assign({ k, h, t: 'sel', ref }, o || {});
  const N5 = (k, h) => ({ k, h, t: 'n15' }), FE = (k, h) => ({ k, h, t: 'fecha' }), FX = (k, h) => ({ k, h, t: 'fix' });
  const lv = r => r <= 4 ? 'Bajo' : r <= 9 ? 'Moderado' : r <= 16 ? 'Alto' : 'Muy alto';
  const RISK = { k: 'res', h: 'Riesgo (P × I)', t: 'calc', f: r => r.p && r.i ? `${r.p * r.i} · ${lv(r.p * r.i)}` : '—' };
  const byRisk = rows => rows.sort((a, b) => (b.p * b.i || 0) - (a.p * a.i || 0));
  const PRIO = ['Alta', 'Media', 'Baja'], PRIO4 = ['Crítica', 'Alta', 'Media', 'Baja'];
  const byPrio = (k, L) => rows => rows.sort((a, b) => { const x = L.indexOf(a[k]), y = L.indexOf(b[k]); return (x < 0 ? 9 : x) - (y < 0 ? 9 : y); });
  const generic = (rows, k, name) => rows.map((r, i) => /^(poner|instalar|usar|tener|comprar)\s+(un\s+)?(antivirus|firewall|cortafuegos)\.?$|^(formacion|formar|mejorar la seguridad|mas seguridad|revisar|actualizar)\.?$/i.test(String(r[k] || '').normalize('NFD').replace(/[̀-ͯ]/g, '').trim()) ? `${name} ${i + 1}: «${r[k]}» es una medida genérica. Explica qué harás exactamente y qué riesgo reduce.` : '').filter(Boolean);
  const mapRisk = rows => { const ok = rows.filter(r => r.p && r.i); return ok.length ? `<p class="kick" style="margin-top:1rem">Tus riesgos ordenados por prioridad</p><ol class="eprio">${byRisk(ok.slice()).map(r => `<li><b>${r.p * r.i} · ${lv(r.p * r.i)}</b> · ${esc(r.riesgo || '(sin nombre)')}</li>`).join('')}</ol>${miniMx(rows.map((r, i) => r.p && r.i ? ['R' + (i + 1), +r.p, +r.i] : null).filter(Boolean))}<p><small>En la matriz, R1 es la fila 1, R2 la fila 2…</small></p>` : ''; };
  const RESP1 = ['Gerencia', 'Responsable de informática', 'Administración', 'Responsable comercial', 'Responsable de almacén', 'Cada usuario', 'Proveedor externo de informática'];
  const COND_GEN = ['Usa solo datos inventados.'];
  const esc = s => window.EH.esc(s), miniMx = (a, b) => window.EH.miniMx(a, b);
  const E = {};

  /* ---------- 9 · Práctica 1: análisis de riesgos (distribuidora) ---------- */
  E[9] = { type: 'entrega', key: 'ud3-01', t: 'Tu entrega: análisis de riesgos de la distribuidora', doc: 'Análisis de riesgos', empresa: 'Empresa de distribución (20 trabajadores)', archivo: 'Practica01_Analisis_Riesgos_Apellidos.pdf',
    ins: 'Vas a preparar, apartado por apartado, el documento que pide el profe en la Parte B. La web te ayuda con ideas, calcula los riesgos y comprueba que cumples los mínimos. Al final lo guardas en PDF.',
    cond: ['No se aceptan medidas genéricas sin explicación.', 'Cada medida debe relacionarse con un riesgo identificado.', 'Las puntuaciones deben estar justificadas.', 'El documento debe tener título, fecha, autor y tablas legibles.'],
    chk: [['Título, fecha y autor', ['meta']], ['Inventario con al menos 10 activos', ['inv']], ['Amenazas y vulnerabilidades diferenciadas', ['amen']], ['Ocho riesgos valorados', ['ries']], ['Riesgos ordenados por prioridad', ['ries']], ['Cinco tratamientos concretos', ['trat']], ['Responsables y fechas', ['fechas']], ['Conclusión técnica', ['concl']]],
    sec: [
      { id: 'inv', tipo: 'tabla', h: 'Inventario de activos', req: 'Inventario de al menos 10 activos, con responsable y criticidad.', min: 10, rowName: 'Activo', unidad: 'activos completos',
        ayuda: 'Un activo es todo lo que la empresa necesita para trabajar: equipos, datos, servicios y cuentas. La criticidad va de 1 (poco importante) a 5 (sin él, la empresa se para).',
        cols: [T('activo', 'Activo'), S('resp', 'Responsable', RESP1), T('info', 'Información o función', { ph: '¿Qué guarda o para qué sirve?' }), N5('crit', 'Criticidad (1-5)'), T('porq', 'Por qué esa criticidad', { w: 3, wide: true, ph: 'Por ejemplo: sin él no se pueden servir pedidos' })],
        sug: [{ activo: 'Servidor del programa de pedidos', info: 'Gestiona todos los pedidos' }, { activo: 'Base de datos de clientes y proveedores', info: 'Datos de contacto y facturación' }, { activo: '20 equipos de sobremesa', info: 'Trabajo diario del personal' }, { activo: '4 portátiles', info: 'Trabajo fuera de la oficina' }, { activo: 'Wi-Fi corporativa', info: 'Conexión de los equipos de la empresa' }, { activo: 'Wi-Fi de visitantes', info: 'Internet para las visitas' }, { activo: 'NAS', info: 'Documentos y copias de seguridad' }, { activo: 'Página web pública', info: 'Imagen y contacto con clientes' }, { activo: 'Correo electrónico', info: 'Comunicación con clientes y proveedores' }, { activo: 'Copias de seguridad', info: 'Recuperar los datos tras un incidente' }, { activo: 'Router y cortafuegos', info: 'Conexión a Internet y filtrado' }, { activo: 'Cuentas de usuario', info: 'Acceso de cada trabajador' }] },
      { id: 'amen', tipo: 'tabla', h: 'Amenazas y vulnerabilidades', req: 'Identificación de al menos 8 amenazas y vulnerabilidades relacionadas.', min: 8, rowName: 'Combinación', unidad: 'combinaciones completas',
        ayuda: 'Amenaza: lo que puede causar daño (un robo, un virus, un error). Vulnerabilidad: la debilidad que lo permite (no cifrar, no actualizar…). Consecuencia: lo que pasaría.',
        ej: 'Ejemplo del profe: el servidor puede sufrir ransomware (amenaza) porque todos pueden modificar todos los archivos (vulnerabilidad), y se cifraría la documentación de toda la empresa (consecuencia).',
        cols: [R('activo', 'Activo', 'inv:activo'), T('amenaza', 'Amenaza', { ph: 'Lo que puede pasar' }), T('vuln', 'Vulnerabilidad', { ph: 'La debilidad que lo permite' }), T('cons', 'Consecuencia', { wide: true })],
        sugNota: 'cada idea trae la vulnerabilidad detectada: tú añades el activo, la amenaza y la consecuencia',
        sug: [{ vuln: 'Tres trabajadores comparten una cuenta' }, { vuln: 'Los portátiles no tienen el disco cifrado' }, { vuln: 'La red de invitados llega a equipos internos' }, { vuln: 'No se ha probado a restaurar las copias en un año' }, { vuln: 'Equipos con actualizaciones pendientes' }, { vuln: 'No hay inventario actualizado' }, { vuln: 'El NAS guarda documentos y copias en el mismo sitio' }, { vuln: 'La web pública sin revisar' }],
        check: rows => rows.map((r, i) => r.amenaza && r.vuln && r.amenaza.trim().toLowerCase() === r.vuln.trim().toLowerCase() ? `Combinación ${i + 1}: la amenaza y la vulnerabilidad no pueden ser lo mismo.` : '').filter(Boolean) },
      { id: 'ries', tipo: 'tabla', h: 'Matriz de riesgos', req: 'Matriz de al menos 8 riesgos con probabilidad, impacto y puntuación, y su clasificación por prioridad.', min: 8, rowName: 'Riesgo', unidad: 'riesgos valorados',
        ayuda: 'Riesgo = Probabilidad × Impacto, cada uno de 1 a 5. La web calcula el resultado y lo ordena. Escala: 1-4 bajo, 5-9 moderado, 10-16 alto y 17-25 muy alto.',
        cols: [T('riesgo', 'Riesgo', { w: 4, wide: true, ph: 'Qué puede pasar, a qué activo y por qué' }), N5('p', 'Probabilidad'), N5('i', 'Impacto'), RISK, T('just', 'Por qué esos números', { w: 4, wide: true })],
        sort: byRisk, extra: mapRisk },
      { id: 'trat', tipo: 'tabla', h: 'Plan de tratamiento', req: 'Plan de tratamiento para los 5 riesgos más importantes.', min: 5, rowName: 'Tratamiento', unidad: 'tratamientos completos',
        ayuda: 'Para cada uno de tus 5 riesgos más altos: una medida concreta, de qué tipo es y cómo comprobarás que funciona. Nada de «poner un antivirus» sin más.',
        cols: [R('riesgo', 'Riesgo que trata', 'ries:riesgo', { wide: true }), A('medida', 'Medida concreta', { w: 5, ph: 'Qué se hará exactamente' }), S('tipo', 'Tipo', ['Preventiva', 'Detectiva', 'Correctiva']), S('resp', 'Responsable', RESP1), S('prio', 'Prioridad', PRIO), T('verif', 'Cómo comprobarás que funciona', { w: 3, wide: true })],
        check: (rows, X) => { const top = byRisk(X.rows('ries').filter(r => r.p && r.i).slice()).slice(0, 5).map(r => r.riesgo); return [...generic(rows, 'medida', 'Tratamiento'), ...rows.map((r, i) => r.riesgo && !top.includes(r.riesgo) ? `Tratamiento ${i + 1}: ese riesgo no está entre tus 5 más altos.` : '').filter(Boolean), ...top.filter(t => !rows.some(r => r.riesgo === t)).map(t => `Falta tratar uno de tus 5 riesgos más altos: «${t}».`)]; } },
      { id: 'fechas', tipo: 'tabla', h: 'Responsables y fechas objetivo', req: 'Tabla de responsables y fechas objetivo.', min: 5, rowName: 'Medida', unidad: 'medidas con fecha',
        cols: [R('medida', 'Medida', 'trat:medida', { wide: true }), S('resp', 'Responsable', RESP1), FE('fecha', 'Fecha objetivo'), S('estado', 'Estado', ['Pendiente', 'En marcha', 'Hecha'])],
        sort: rows => rows.sort((a, b) => String(a.fecha).localeCompare(String(b.fecha))) },
      { id: 'concl', tipo: 'texto', h: 'Conclusión técnica', req: 'Conclusión técnica de entre 200 y 300 palabras.', min: 200, max: 300,
        guia: ['Cuáles son los tres riesgos principales.', 'Qué medidas implantarías primero y por qué.', 'Qué riesgo residual seguiría existiendo después.'],
        ideas: [['Los riesgos principales', 'riesgo'], ['Qué harías primero', 'prim|priorid|urgent|inmediat|antes'], ['El riesgo residual', 'residual']],
        ejemplo: 'Ejemplo de comienzo: «Tras analizar la empresa, los tres riesgos principales son… Por eso, lo primero que implantaría es… Aun aplicando estas medidas, seguiría existiendo un riesgo residual, porque…»' }
    ] };

  /* ---------- 10 · Práctica 2: protección de datos y seguridad física (clínica) ---------- */
  const OBS2 = ['La pantalla de recepción muestra datos de pacientes', 'Expedientes impresos en una estantería abierta', 'El personal comparte una cuenta', 'Portátiles en un armario sin control de acceso', 'La sala técnica se usa también como almacén', 'No hay procedimiento para destruir discos antiguos', 'Las visitas circulan sin acompañamiento', 'Otro'];
  E[10] = { type: 'entrega', key: 'ud3-02', t: 'Tu entrega: protección de datos y seguridad física de la clínica', doc: 'Protección de datos y seguridad física', empresa: 'Clínica de fisioterapia', archivo: 'Practica02_Proteccion_Datos_Apellidos.pdf',
    ins: 'Prepara el documento que pide la Parte B: qué información trata la clínica, sus riesgos, una lista de inspección, los controles, dos procedimientos y el plan de mejoras.',
    cond: ['No se utilizarán datos personales reales.', 'No hagas afirmaciones jurídicas absolutas sin justificar.', 'Las medidas deben ser aplicables a una clínica pequeña.', 'Explica qué riesgo reduce cada control.'],
    chk: [['Clasificación de información', ['clasif']], ['Análisis del ciclo de vida', ['clasif']], ['Diez riesgos identificados', ['ries']], ['Lista de inspección de doce puntos', ['insp']], ['Medidas físicas, técnicas y organizativas', ['ctrl']], ['Procedimientos para documentos y soportes', ['docs', 'sop']], ['Priorización justificada', ['plan']]],
    sec: [
      { id: 'clasif', tipo: 'tabla', h: 'Clasificación de la información', req: 'Clasificación de al menos 8 tipos de información (con su ciclo de vida).', min: 8, rowName: 'Tipo de información', unidad: 'tipos completos',
        ayuda: 'Los datos de salud son una categoría especial: necesitan la protección más alta. El ciclo de vida es el camino de la información: dónde se crea, dónde se guarda, quién la usa y cómo se destruye.',
        cols: [T('info', 'Información'), S('nivel', 'Clasificación', ['Pública', 'Uso interno', 'Confidencial', 'Especialmente protegida (salud)']), S('soporte', 'Soporte', ['Papel', 'Digital', 'Papel y digital']), A('ciclo', 'Ciclo de vida', { w: 6, ph: 'Dónde se crea, dónde se guarda, quién la usa y cómo se destruye' })],
        sug: [{ info: 'Datos identificativos del paciente' }, { info: 'Datos de contacto' }, { info: 'Facturación y datos bancarios' }, { info: 'Historial clínico y tratamientos' }, { info: 'Agenda de citas' }, { info: 'Consentimientos firmados' }, { info: 'Expedientes impresos' }, { info: 'Datos del personal y nóminas' }, { info: 'Copias de seguridad' }, { info: 'Tarifas y horarios publicados' }],
        check: rows => rows.some(r => /salud|clinic|historial|tratamiento/i.test(r.info || '') && r.nivel && r.nivel !== 'Especialmente protegida (salud)') ? ['La información de salud debe clasificarse como especialmente protegida.'] : [] },
      { id: 'ries', tipo: 'tabla', h: 'Riesgos de protección de datos y seguridad física', req: 'Identificación de 10 riesgos de protección de datos o seguridad física.', min: 10, rowName: 'Riesgo', unidad: 'riesgos completos',
        cols: [T('riesgo', 'Riesgo', { w: 4, wide: true, ph: 'Qué puede pasar y a qué información' }), S('tipo', 'Tipo', ['Protección de datos', 'Seguridad física', 'Los dos']), S('origen', 'Situación observada', OBS2, { wide: true }), T('cons', 'Consecuencia', { wide: true })],
        sug: OBS2.slice(0, 7).map(o => ({ origen: o, riesgo: '' })).map((x, i) => Object.assign(x, { riesgo: ['Una persona que espera ve datos de otros pacientes', 'Alguien se lleva o fotografía un expediente', 'No se puede saber quién consultó cada documento', 'Roban un portátil con datos de pacientes', 'Un golpe o un incendio en el almacén daña los equipos', 'Un disco tirado a la basura conserva datos de pacientes', 'Una visita entra en una consulta o en administración'][i] })) },
      { id: 'insp', tipo: 'lista', h: 'Lista de comprobación de inspección', req: 'Lista de comprobación de inspección con al menos 12 puntos.', min: 12, unidad: 'puntos de inspección', ph: '¿…? (una pregunta que se pueda contestar con sí o no)',
        ayuda: 'Escribe cada punto como una pregunta de sí o no, para que cualquiera pueda usar la lista al revisar la clínica.',
        sug: ['¿La pantalla de recepción queda fuera de la vista de quien espera?', '¿Los expedientes en papel están en un armario cerrado con llave?', '¿Cada persona entra con su propia cuenta?', '¿El armario de los portátiles tiene cerradura y control de llaves?', '¿La sala técnica está cerrada y solo tiene equipos?', '¿Hay un procedimiento escrito para destruir discos?', '¿Las visitas van siempre acompañadas?', '¿Los ordenadores se bloquean solos al dejarlos?', '¿Las mesas quedan sin papeles al final del día?', '¿Hay trituradora o contenedor de papel confidencial?', '¿Las copias de seguridad están cifradas y fuera de la sala?', '¿El SAI y el extintor de la sala técnica funcionan?', '¿Se registra quién entra en la sala técnica?', '¿Los portátiles tienen el disco cifrado?'] },
      { id: 'ctrl', tipo: 'tabla', h: 'Controles físicos, técnicos y organizativos', req: 'Propuesta de controles físicos, técnicos y organizativos, explicando qué riesgo reduce cada uno.', min: 6, rowName: 'Control', unidad: 'controles completos',
        ayuda: 'Físico: puertas, cerraduras, ubicación. Técnico: configuración de equipos y programas. Organizativo: normas, procedimientos y formación. Necesitas al menos uno de cada tipo.',
        cols: [A('control', 'Control', { w: 4 }), S('tipo', 'Tipo', ['Físico', 'Técnico', 'Organizativo']), R('riesgo', 'Riesgo que reduce', 'ries:riesgo', { wide: true })],
        check: rows => { const t = new Set(rows.map(r => r.tipo)); return [...['Físico', 'Técnico', 'Organizativo'].filter(x => !t.has(x)).map(x => `Falta al menos un control de tipo ${x.toLowerCase()}.`), ...generic(rows, 'control', 'Control')]; } },
      { id: 'docs', tipo: 'texto', h: 'Procedimiento de gestión de documentos impresos', req: 'Procedimiento de gestión de documentos impresos.', min: 80, max: 350,
        guia: ['Dónde se guardan y con qué cierre.', 'Quién puede consultarlos.', 'Qué se hace al imprimir y al terminar la jornada.', 'Cómo se destruyen.'],
        ideas: [['Guardar bajo llave', 'llave|cerrad|armario|cajon'], ['Quién puede acceder', 'acces|autoriz|solo (el|la|los|las)|personal'], ['Mesa limpia o recoger al imprimir', 'mesa|recoger|impresora|al terminar|final del dia'], ['Destrucción segura', 'destru|tritur|contenedor']],
        ejemplo: '1. Los expedientes se guardan en un armario con llave en administración. 2. Solo el personal sanitario y administración pueden consultarlos. 3. Lo que se imprime se recoge al momento y nada se queda en las mesas al final del día. 4. Lo que ya no se necesita va a la trituradora o a un contenedor de papel confidencial.' },
      { id: 'sop', tipo: 'texto', h: 'Procedimiento de retirada y destrucción de soportes', req: 'Procedimiento de retirada y destrucción de soportes.', min: 80, max: 350,
        guia: ['Cómo se registra el soporte que se retira.', 'Cómo se borran los datos o se destruye.', 'Quién lo hace y qué prueba queda.'],
        ideas: [['Registro o inventario del soporte', 'registr|inventari|anotar|apunt'], ['Borrado seguro o destrucción física', 'borrado seguro|sobrescrib|destru|tritur|perfor|desmagnet'], ['Empresa autorizada o certificado', 'certific|empresa|proveedor|gestor autorizado'], ['Responsable', 'responsable|encargad']] },
      { id: 'plan', tipo: 'tabla', h: 'Plan de mejoras por prioridad', req: 'Plan de mejoras ordenado por prioridad, con la priorización justificada.', min: 5, rowName: 'Mejora', unidad: 'mejoras completas',
        cols: [R('mejora', 'Mejora', 'ctrl:control', { wide: true }), S('prio', 'Prioridad', PRIO), S('plazo', 'Plazo', ['Inmediato', '1 mes', '3 meses', '6 meses']), T('porq', 'Por qué esa prioridad', { w: 4, wide: true })],
        sort: byPrio('prio', PRIO) }
    ] };

  /* ---------- 11 · Práctica 3: identidad y permisos (centro de formación) ---------- */
  const AREAS = ['Datos académicos', 'Matrículas y facturación', 'Recursos docentes', 'Expedientes de personal', 'Incidencias técnicas', 'Copias de seguridad'];
  const NIV = ['Sin acceso', 'Lectura', 'Lectura y escritura', 'Control total'];
  const GK = g => { const t = String(g || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); return /direcc|gerenc/.test(t) ? 'dir' : /secretar|administrac/.test(t) ? 'sec' : /docen|profes/.test(t) ? 'doc' : /soporte|informat|tecnic|sistemas/.test(t) ? 'sop' : /alumn|estudiant/.test(t) ? 'alu' : ''; };
  /* [mínimo, máximo recomendado, tope tolerable, por qué] por grupo y área (mismo orden que AREAS) */
  const REF11 = {
    dir: [[1, 1, 3, 'Dirección supervisa los resultados, pero las notas las ponen los docentes: con Lectura le basta.'], [1, 1, 3, 'Necesita ver matrículas e ingresos para decidir; quien las tramita es Secretaría.'], [0, 1, 2, 'Puede consultar los materiales, pero no los prepara.'], [1, 2, 3, 'Dirección gestiona al personal: Lectura, o Lectura y escritura si lleva contratos y bajas.'], [1, 2, 3, 'Como cualquier trabajador, abre incidencias y ve cómo van.'], [0, 0, 1, 'Las copias las gestiona Soporte. Dirección no necesita entrar; si quiere comprobarlas, pide el informe.']],
    sec: [[1, 2, 3, 'Emite certificados y actualiza datos de los alumnos: Lectura, o Lectura y escritura.'], [2, 2, 3, 'Es su trabajo diario: tramita matrículas y facturas, así que necesita Lectura y escritura.'], [0, 1, 2, 'No prepara materiales; como mucho los consulta.'], [0, 1, 2, 'Son datos muy sensibles de los trabajadores. Secretaría como mucho consulta lo imprescindible (por ejemplo, para nóminas).'], [1, 2, 3, 'Abre incidencias y ve cómo van.'], [0, 0, 0, 'Una copia de seguridad contiene todos los datos del centro: quien la abre lo ve todo. Secretaría no tiene ninguna tarea con las copias.']],
    doc: [[2, 2, 3, 'Ponen y corrigen las notas de sus alumnos: necesitan Lectura y escritura (solo de sus grupos).'], [0, 0, 0, 'Los pagos y facturas no tienen nada que ver con dar clase.'], [2, 2, 3, 'Crean y actualizan los materiales de sus cursos: Lectura y escritura.'], [0, 0, 0, 'Son los datos de sus compañeros: no deben verlos.'], [1, 2, 3, 'Abren incidencias y ven cómo van.'], [0, 0, 0, 'Una copia contiene todos los datos del centro. Ojo con el problema del enunciado: dos docentes eran administradores, y eso es lo que hay que corregir.']],
    sop: [[0, 0, 1, 'Soporte administra los equipos, no la información: administrar equipos no es acceder a los datos.'], [0, 0, 1, 'Soporte mantiene el programa, pero no necesita leer pagos ni facturas.'], [0, 0, 1, 'Mantiene la plataforma, pero el contenido es de los docentes.'], [0, 0, 0, 'Administrar los equipos no da derecho a leer los expedientes del personal.'], [2, 3, 3, 'Es su trabajo: recibe, resuelve y cierra incidencias. Lectura y escritura, o Control total si además gestiona la herramienta.'], [2, 3, 3, 'Hace y restaura las copias: Lectura y escritura, o Control total si administra el sistema de copias.']],
    alu: [[0, 1, 1, 'Solo debería ver sus propias notas: Lectura, y solo de lo suyo. Nunca cambiarlas.'], [0, 0, 0, 'Son los datos de pago de todo el alumnado. Si necesita su recibo, se lo da Secretaría.'], [1, 1, 1, 'Necesita leer los materiales del curso, pero no cambiarlos.'], [0, 0, 0, 'Son datos de los trabajadores: ningún acceso.'], [0, 2, 2, 'Puede avisar de un problema (abrir una incidencia), pero nunca gestionar las de otros.'], [0, 0, 0, 'Una copia contiene todos los datos del centro: ningún acceso.']]
  };
  const cell11 = (g, a, x) => { const R = REF11[GK(g)], j = AREAS.indexOf(a), v = NIV.indexOf(x); if (!R || j < 0 || v < 0) return null; const [mn, mx, tp, why] = R[j];
    if (v < mn) return { k: 'poco', t: `Se queda corto: así no podrá hacer su trabajo. ${why}` };
    if (v <= mx) return { k: 'ok', t: why };
    if (v <= tp) return { k: 'mucho', t: `Da más de lo necesario (mínimo privilegio). Si lo mantienes, es una excepción y hay que justificarla en el apartado siguiente. ${why}` };
    return { k: 'mal', t: `${x === 'Control total' ? 'Control total permite además cambiar permisos y borrar. ' : ''}${why}` }; };
  E[11] = { type: 'entrega', key: 'ud3-03', t: 'Tu entrega: usuarios y permisos del centro de formación', doc: 'Gestión de usuarios y permisos', empresa: 'Centro de formación', archivo: 'Practica03_Usuarios_Permisos_Apellidos.pdf',
    ins: 'Prepara el documento de la Parte B: grupos, usuarios individuales, la matriz de permisos y su justificación, los riesgos actuales, la política de MFA, el ciclo de vida de las cuentas, los eventos que registrar y la revisión trimestral.',
    cond: ['No se permite dar control total a todos los grupos.', 'Toda excepción debe justificarse.', 'Los usuarios deben ser individuales.', 'Distingue entre administrar equipos y acceder a la información.'],
    chk: [['Ocho usuarios ficticios', ['users']], ['Cinco grupos', ['grupos']], ['Matriz completa', ['matriz']], ['Mínimo privilegio justificado', ['just']], ['Política MFA', ['mfa']], ['Ciclo de vida de cuentas', ['ciclo']], ['Ocho eventos de auditoría', ['eventos']], ['Revisión periódica', ['revis']], ['Riesgos del sistema actual', ['ries']]],
    sec: [
      { id: 'grupos', tipo: 'tabla', h: 'Grupos', req: 'Diseña al menos 5 grupos.', min: 5, rowName: 'Grupo', unidad: 'grupos completos',
        cols: [T('grupo', 'Nombre del grupo'), T('quien', 'Quién forma parte', { wide: true })],
        sug: [{ grupo: 'Dirección' }, { grupo: 'Secretaría' }, { grupo: 'Docentes' }, { grupo: 'Soporte' }, { grupo: 'Alumnado' }] },
      { id: 'users', tipo: 'tabla', h: 'Usuarios', req: 'Diseña al menos 8 usuarios ficticios, individuales.', min: 8, rowName: 'Usuario', unidad: 'usuarios completos',
        ayuda: 'Una cuenta por persona: así se sabe quién hizo cada cosa. Inventa los nombres.',
        cols: [T('user', 'Nombre de usuario', { ph: 'por ejemplo: lucia.mora' }), T('nombre', 'Persona (inventada)'), R('grupo', 'Grupo', 'grupos:grupo'), S('admin', 'Administra equipos', ['No', 'Sí (excepción justificada)'])],
        check: rows => { const m = [], seen = {}; rows.forEach((r, i) => { const u = String(r.user || '').trim().toLowerCase(); if (/^(comun|común|compartid|todos|general|usuario\d*|admin|invitado)/.test(u)) m.push(`Usuario ${i + 1}: «${r.user}» parece una cuenta común. Los usuarios deben ser individuales.`); if (u && seen[u]) m.push(`Usuario ${i + 1}: el nombre «${r.user}» está repetido.`); seen[u] = 1; }); return m; } },
      { id: 'matriz', tipo: 'rejilla', h: 'Matriz de permisos', req: 'Crea una matriz de permisos para las 6 áreas de información.', rows: 'grupos:grupo', cols: AREAS, o: ['Sin acceso', 'Lectura', 'Lectura y escritura', 'Control total'], esq: 'Grupo \\ Área', minR: 5, cell: (g, a, x) => cell11(g, a, x), vacio: 'Primero crea los cinco grupos en el apartado «Grupos».',
        leyenda: 'Elige el permiso de cada grupo en cada área. Mínimo privilegio: da solo lo que cada grupo necesita para su trabajo. Cada casilla se corrige al momento: ✓ bien, ! revisa (más o menos de lo necesario) y ✗ incorrecto. Toca una casilla para ver el porqué.',
        check: (v, X) => { const G = X.vals('grupos', 'grupo'), m = []; AREAS.forEach(a => { if (G.length && G.every(g => v[g + '|' + a] === 'Control total')) m.push(`En «${a}» todos los grupos tienen control total: no está permitido.`); }); G.forEach(g => AREAS.forEach(x => { const r = cell11(g, x, v[g + '|' + x]); if (r && r.k === 'mal') m.push(`${g} en «${x}»: «${v[g + '|' + x]}» no es correcto.`); })); G.forEach(g => { if (AREAS.every(x => v[g + '|' + x] === 'Sin acceso')) m.push(`${g} no tiene acceso a nada: dale al menos lo que necesita para su trabajo.`); }); return m; } },
      { id: 'just', tipo: 'texto', h: 'Justificación del mínimo privilegio', req: 'Justifica los permisos aplicando mínimo privilegio. Toda excepción debe justificarse.', min: 80, max: 300,
        guia: ['Por qué cada grupo tiene lo que tiene.', 'Qué excepciones hay (por ejemplo, control total) y por qué.', 'La diferencia entre administrar los equipos y acceder a la información.'],
        ideas: [['Mínimo privilegio', 'minimo privilegio|solo (lo|los permisos|el acceso) que necesit'], ['Las excepciones, justificadas', 'excepcion|justific'], ['Administrar equipos no es acceder a la información', 'administr\\w*[^.]*equip|administrador local|soporte[^.]*(no|sin)[^.]*(dato|informacion|expediente)']] },
      { id: 'ries', tipo: 'tabla', h: 'Riesgos del sistema actual', req: 'Identifica al menos 6 riesgos del sistema actual.', min: 6, rowName: 'Riesgo', unidad: 'riesgos completos',
        cols: [T('riesgo', 'Riesgo', { w: 4, wide: true }), S('causa', 'Causa', ['Cuenta común para algunos recursos', 'Dos docentes son administradores locales', 'Cuentas de antiguos trabajadores activas', 'Otra'], { wide: true }), T('cons', 'Consecuencia', { wide: true })],
        sug: [{ causa: 'Cuenta común para algunos recursos', riesgo: 'No se puede saber quién borró o cambió un archivo' }, { causa: 'Cuenta común para algunos recursos', riesgo: 'La contraseña común circula y la conoce gente que ya no debería' }, { causa: 'Dos docentes son administradores locales', riesgo: 'Instalan programas no autorizados que traen malware' }, { causa: 'Dos docentes son administradores locales', riesgo: 'Un malware en su sesión toma el control de todos los equipos' }, { causa: 'Cuentas de antiguos trabajadores activas', riesgo: 'Un antiguo trabajador sigue entrando a los datos' }, { causa: 'Cuentas de antiguos trabajadores activas', riesgo: 'Un atacante usa una cuenta olvidada sin que nadie lo note' }] },
      { id: 'mfa', tipo: 'tabla', h: 'Política de MFA para accesos críticos', req: 'Propón una política de MFA para los accesos críticos.', min: 4, rowName: 'Acceso', unidad: 'accesos completos',
        cols: [T('acceso', 'Acceso crítico'), T('quien', 'A quién se aplica'), S('metodo', 'Segundo factor', ['App de autenticación', 'Llave de seguridad o passkey', 'SMS (solo si no hay otra opción)']), T('porq', 'Por qué es crítico', { w: 3, wide: true })],
        sug: [{ acceso: 'Cuentas de administración' }, { acceso: 'Acceso remoto' }, { acceso: 'Expedientes de personal' }, { acceso: 'Matrículas y facturación' }, { acceso: 'Correo electrónico' }, { acceso: 'Consola de copias de seguridad' }] },
      { id: 'ciclo', tipo: 'tabla', h: 'Procedimiento de alta, cambio y baja', req: 'Diseña el procedimiento de alta, cambio y baja de usuarios.', fixed: [['Alta (llega alguien nuevo)'], ['Cambio (cambia de puesto)'], ['Baja (deja el centro)']], rowName: 'Fase', min: 3, unidad: 'fases completas',
        cols: [FX('fase', 'Fase'), T('pide', 'Quién lo pide'), T('aprueba', 'Quién lo aprueba'), A('pasos', 'Qué se hace', { w: 6 }), S('plazo', 'Plazo', ['El mismo día', 'En 24 horas', 'En una semana'])],
        check: rows => rows[2] && rows[2].plazo === 'En una semana' ? ['Una baja debe hacerse cuanto antes (el mismo día o en 24 horas): si no, la cuenta sigue abierta.'] : [] },
      { id: 'eventos', tipo: 'lista', h: 'Eventos que deben registrarse', req: 'Define 8 eventos que deberían registrarse.', min: 8, unidad: 'eventos', ph: 'Un suceso que conviene dejar apuntado',
        sug: ['Inicios de sesión fallidos', 'Inicios de sesión fuera de horario', 'Altas y bajas de cuentas', 'Cambios de permisos o de grupo', 'Uso de cuentas de administrador', 'Accesos a expedientes de personal', 'Borrados masivos de archivos', 'Cambios de contraseña', 'Fallos de las copias de seguridad', 'Desactivación del antivirus'] },
      { id: 'revis', tipo: 'tabla', h: 'Revisión trimestral de permisos', req: 'Presenta un plan de revisión trimestral de permisos.', min: 4, rowName: 'Revisión', unidad: 'revisiones completas',
        cols: [T('que', 'Qué se revisa', { wide: true }), T('quien', 'Quién lo revisa'), S('cuando', 'Cuándo', ['Cada trimestre', 'Enero, abril, julio y octubre', 'Al cerrar cada trimestre']), T('evid', 'Qué evidencia queda', { w: 2 })],
        sug: [{ que: 'Cuentas activas frente a la lista de personal' }, { que: 'Miembros de cada grupo' }, { que: 'Cuentas con permisos de administrador' }, { que: 'Excepciones de la matriz de permisos' }, { que: 'Cuentas sin uso en 90 días' }] }
    ] };

  /* ---------- 12 · Práctica 4: servicios, puertos y hardening (servidor) ---------- */
  E[12] = { type: 'entrega', key: 'ud3-04', t: 'Tu entrega: bastionado del servidor de la empresa', doc: 'Plan de bastionado (hardening) del servidor', empresa: 'Servidor Linux de la empresa', archivo: 'Practica04_Hardening_Apellidos.pdf',
    ins: 'Prepara el documento de la Parte B, sin tocar ningún servidor real: servicios, puertos, debilidades, configuración objetivo, plan por fases, acceso remoto, actualizaciones, pruebas y línea base.',
    cond: ['No se ejecutarán cambios en servidores reales.', 'Identifica las dependencias antes de deshabilitar servicios.', 'Cada cambio debe tener una prueba de verificación.', 'No vale «cerrar todos los puertos» como solución.'],
    chk: [['Sistema identificado', ['serv']], ['Puertos y procesos documentados', ['puertos']], ['Servicios justificados', ['serv', 'debil']], ['Actualizaciones revisadas', ['upd']], ['Línea base de 12 controles', ['base']], ['Plan de hardening', ['obj', 'fases', 'remoto']], ['Pruebas y reversión', ['pruebas', 'upd']]],
    sec: [
      { id: 'serv', tipo: 'tabla', h: 'Inventario de servicios esperados', req: 'Inventario de servicios esperados (y qué depende de cada uno).', min: 5, rowName: 'Servicio', unidad: 'servicios completos',
        cols: [T('servicio', 'Servicio'), T('para', 'Para qué sirve'), S('nec', '¿Es necesario?', ['Sí', 'No', 'Hay que confirmarlo']), T('dep', 'Qué depende de él', { w: 2, wide: true })],
        sug: [{ servicio: 'Página web corporativa' }, { servicio: 'Base de datos de la aplicación' }, { servicio: 'Acceso SSH de mantenimiento' }, { servicio: 'Compartición de archivos' }, { servicio: 'Tareas programadas de copia' }, { servicio: 'Servicio desconocido (nadie sabe quién lo instaló)' }],
        check: rows => rows.some(r => /desconoc/i.test(r.servicio || '') && r.nec === 'No' && !/(nadie|ningun|nada|revis|comprob)/i.test(r.dep || '')) ? ['Antes de quitar un servicio desconocido, comprueba qué depende de él (escríbelo).'] : [] },
      { id: 'puertos', tipo: 'tabla', h: 'Puertos y protocolos necesarios', req: 'Tabla de puertos y protocolos necesarios.', min: 4, rowName: 'Puerto', unidad: 'puertos completos',
        cols: [R('servicio', 'Servicio', 'serv:servicio', { wide: true }), T('puerto', 'Puerto', { ph: 'por ejemplo: 443' }), S('proto', 'Protocolo', ['TCP', 'UDP', 'TCP y UDP']), S('escucha', 'Escucha en', ['Todas las interfaces', 'Solo en local (127.0.0.1)', 'Solo en la red interna']), T('quien', 'Quién debe conectarse', { wide: true })],
        check: rows => rows.filter(r => /base de datos|bd|mysql|postgre|5432|3306/i.test((r.servicio || '') + ' ' + (r.puerto || '')) && r.escucha === 'Todas las interfaces').map(() => 'La base de datos no debe escuchar en todas las interfaces: solo en local o en la red interna.') },
      { id: 'debil', tipo: 'tabla', h: 'Debilidades y aspectos que verificar', req: 'Identificación de al menos 8 debilidades o aspectos que verificar.', min: 8, rowName: 'Debilidad', unidad: 'debilidades completas',
        cols: [T('deb', 'Debilidad o aspecto', { w: 3, wide: true }), T('verif', 'Cómo lo verificarías', { w: 3, wide: true }), S('grav', 'Gravedad', PRIO)],
        sug: [{ deb: 'Servicios que nadie sabe quién instaló' }, { deb: 'La base de datos escucha en todas las interfaces' }, { deb: 'SSH acepta contraseña desde cualquier dirección' }, { deb: 'No hay documento de configuración' }, { deb: 'No se revisan las actualizaciones' }, { deb: 'Posible acceso de root por SSH' }, { deb: 'Carpetas compartidas con permisos amplios' }, { deb: 'Copias que nunca se han restaurado' }, { deb: 'Registros que nadie revisa' }] },
      { id: 'obj', tipo: 'tabla', h: 'Configuración objetivo', req: 'Diseño de la configuración objetivo.', min: 5, rowName: 'Elemento', unidad: 'elementos completos',
        cols: [T('elem', 'Elemento'), A('obj', 'Cómo debe quedar', { w: 4 })],
        sug: [{ elem: 'Web' }, { elem: 'Base de datos' }, { elem: 'SSH' }, { elem: 'Compartición de archivos' }, { elem: 'Copias programadas' }, { elem: 'Cortafuegos del servidor' }, { elem: 'Actualizaciones' }] },
      { id: 'fases', tipo: 'tabla', h: 'Plan de hardening por fases', req: 'Plan de hardening ordenado por fases. Cada cambio debe tener una prueba de verificación.', min: 6, rowName: 'Cambio', unidad: 'cambios completos',
        cols: [S('fase', 'Fase', ['Fase 1 · Urgente', 'Fase 2 · Corto plazo', 'Fase 3 · Mejora']), A('cambio', 'Cambio', { w: 4 }), T('dep', 'Dependencias que revisar antes', { w: 2, wide: true }), T('prueba', 'Prueba de verificación', { w: 3, wide: true })],
        sort: byPrio('fase', ['Fase 1 · Urgente', 'Fase 2 · Corto plazo', 'Fase 3 · Mejora']),
        check: rows => [...rows.filter(r => /cerrar todos los puertos|bloquear todo/i.test(r.cambio || '')).map(() => '«Cerrar todos los puertos» no es una solución: el servidor tiene que seguir dando servicio.'), ...(new Set(rows.map(r => r.fase)).size < 2 && rows.length >= 6 ? ['Reparte los cambios en al menos dos fases.'] : [])] },
      { id: 'remoto', tipo: 'texto', h: 'Política de acceso remoto', req: 'Política de acceso remoto.', min: 60, max: 250,
        guia: ['Cómo se entra: claves en lugar de contraseña.', 'Desde dónde: solo red de administración o VPN.', 'Quién: usuarios individuales, sin root directo.', 'Qué queda registrado.'],
        ideas: [['Claves en lugar de contraseña', 'clave|llave|certificad|sin contrasen|desactiv\\w* (la )?contrasen'], ['Solo desde direcciones autorizadas o VPN', 'vpn|\\bip\\b|direcci|red de administr|solo desde'], ['Sin root directo', 'root'], ['Registro de accesos', 'registr|log']] },
      { id: 'upd', tipo: 'texto', h: 'Plan de actualización y reversión', req: 'Plan de actualización y reversión.', min: 60, max: 250,
        guia: ['Cada cuánto se revisan las actualizaciones.', 'Qué se hace antes de actualizar (copia o instantánea).', 'Cuándo se aplican y cómo se comprueba.', 'Cómo se vuelve atrás si algo falla.'],
        ideas: [['Revisión periódica', 'seman|mensual|cada|periodic'], ['Copia o instantánea antes', 'copia|instantanea|snapshot|backup'], ['Prueba después', 'prueba|comprob|verific'], ['Cómo volver atrás', 'revert|reversion|volver atras|restaur|version anterior']] },
      { id: 'pruebas', tipo: 'lista', h: 'Pruebas de funcionamiento', req: 'Lista de pruebas para validar que el servidor sigue funcionando.', min: 6, unidad: 'pruebas', ph: 'Qué compruebas y qué resultado esperas',
        sug: ['La web carga por HTTPS desde fuera', 'La aplicación conecta con la base de datos', 'La base de datos no responde desde otra red', 'SSH con clave funciona desde la red de administración', 'SSH con contraseña es rechazado', 'Los usuarios abren la carpeta compartida', 'La copia programada termina sin errores', 'Se puede restaurar un archivo de la copia'] },
      { id: 'base', tipo: 'lista', h: 'Línea base de seguridad', req: 'Línea base con al menos 12 controles.', min: 12, unidad: 'controles', ph: 'Un control que todo servidor debe cumplir',
        sug: ['Solo están instalados los servicios necesarios', 'Cada servicio escucha solo donde hace falta', 'Cortafuegos activo con denegación por defecto', 'SSH solo con claves y sin root', 'Actualizaciones revisadas cada semana', 'Cuentas individuales para administrar', 'Contraseñas robustas en las cuentas de servicio', 'Registros activos y revisados', 'Copias diarias y restauración probada', 'Hora sincronizada', 'Documento de configuración actualizado', 'Permisos mínimos en carpetas compartidas', 'Base de datos solo accesible para la aplicación', 'Web solo por HTTPS'] }
    ] };

  /* ---------- 13 · Práctica 5: reglas del cortafuegos (academia) ---------- */
  const ORI = ['Administración (10.10.10.0/24)', 'Estación de administración (10.10.10.50)', 'Docentes (10.10.20.0/24)', 'Alumnado (10.10.30.0/24)', 'Servidores (10.10.40.0/24)', 'Aplicación de gestión (10.10.40.20)', 'Internet', 'Cualquiera'];
  const DST = ['DNS interno (10.10.40.53)', 'Web (10.10.40.10)', 'Aplicación de gestión (10.10.40.20)', 'Base de datos (10.10.40.30)', 'Servidores (10.10.40.0/24)', 'Administración (10.10.10.0/24)', 'Docentes (10.10.20.0/24)', 'Alumnado (10.10.30.0/24)', 'Internet', 'Cualquiera'];
  const SRV = ['DNS (TCP/UDP 53)', 'HTTPS (TCP 443)', 'Gestión (TCP 8443)', 'PostgreSQL (TCP 5432)', 'SSH (TCP 22)', 'Navegación (TCP 80/443)', 'Todos'];
  const SEG = ORI.slice(0, 6).filter(x => !/Estaci|Aplicaci/.test(x));
  const SUBO = { 'Estación de administración (10.10.10.50)': 'Administración (10.10.10.0/24)', 'Aplicación de gestión (10.10.40.20)': 'Servidores (10.10.40.0/24)' };
  const SUBD = { 'DNS interno (10.10.40.53)': 'Servidores (10.10.40.0/24)', 'Web (10.10.40.10)': 'Servidores (10.10.40.0/24)', 'Aplicación de gestión (10.10.40.20)': 'Servidores (10.10.40.0/24)', 'Base de datos (10.10.40.30)': 'Servidores (10.10.40.0/24)' };
  const mt = (rv, tv, sub) => rv === 'Cualquiera' || rv === tv || sub[tv] === rv;
  const fwEval = (rules, o, d, s) => { const i = rules.findIndex(r => r.accion && mt(r.origen, o, SUBO) && mt(r.destino, d, SUBD) && (r.servicio === 'Todos' || r.servicio === s)); return i < 0 ? ['Bloqueado', 'política por defecto'] : [rules[i].accion === 'Permitir' ? 'Permitido' : 'Bloqueado', 'regla ' + (i + 1)]; };
  const NEEDS = [...SEG.slice(0, 4).map(z => [z.split(' (')[0] + ' resuelve nombres con el DNS interno', z, 'DNS interno (10.10.40.53)', 'DNS (TCP/UDP 53)', 'Permitido']),
    ['Alumnado entra en la web por HTTPS', 'Alumnado (10.10.30.0/24)', 'Web (10.10.40.10)', 'HTTPS (TCP 443)', 'Permitido'], ['Docentes entran en la web por HTTPS', 'Docentes (10.10.20.0/24)', 'Web (10.10.40.10)', 'HTTPS (TCP 443)', 'Permitido'],
    ['Docentes usan la aplicación de gestión', 'Docentes (10.10.20.0/24)', 'Aplicación de gestión (10.10.40.20)', 'Gestión (TCP 8443)', 'Permitido'], ['Administración usa la aplicación de gestión', 'Administración (10.10.10.0/24)', 'Aplicación de gestión (10.10.40.20)', 'Gestión (TCP 8443)', 'Permitido'],
    ['La aplicación de gestión llega a la base de datos', 'Aplicación de gestión (10.10.40.20)', 'Base de datos (10.10.40.30)', 'PostgreSQL (TCP 5432)', 'Permitido'], ['La estación de administración administra los servidores', 'Estación de administración (10.10.10.50)', 'Servidores (10.10.40.0/24)', 'SSH (TCP 22)', 'Permitido'],
    ...SEG.slice(0, 3).map(z => [z.split(' (')[0] + ' navega por Internet', z, 'Internet', 'Navegación (TCP 80/443)', 'Permitido']),
    ['Alumnado NO entra en Administración', 'Alumnado (10.10.30.0/24)', 'Administración (10.10.10.0/24)', 'Todos', 'Bloqueado'], ['Alumnado NO entra en la base de datos', 'Alumnado (10.10.30.0/24)', 'Base de datos (10.10.40.30)', 'PostgreSQL (TCP 5432)', 'Bloqueado'],
    ['Docentes NO entran en la base de datos', 'Docentes (10.10.20.0/24)', 'Base de datos (10.10.40.30)', 'PostgreSQL (TCP 5432)', 'Bloqueado'], ['Alumnado NO administra servidores por SSH', 'Alumnado (10.10.30.0/24)', 'Servidores (10.10.40.0/24)', 'SSH (TCP 22)', 'Bloqueado']];
  const needRes = rules => NEEDS.map(n => { const r = n[4] === 'Bloqueado' && n[3] === 'Todos' ? (SRV.slice(0, 6).every(s => fwEval(rules, n[1], n[2], s)[0] === 'Bloqueado') ? ['Bloqueado'] : ['Permitido']) : fwEval(rules, n[1], n[2], n[3]); return [n[0], r[0] === n[4]]; });
  E[13] = { type: 'entrega', key: 'ud3-05', t: 'Tu entrega: reglas del cortafuegos de la academia', doc: 'Diseño de reglas de cortafuegos', empresa: 'Academia con cuatro segmentos de red', archivo: 'Practica05_Firewall_Apellidos.pdf',
    ins: 'Prepara el documento de la Parte B. La web comprueba tus reglas al momento: verás qué necesidades del enunciado cumplen y podrás lanzar pruebas para ver si una conexión pasa o se bloquea.',
    cond: ['No se permite una regla «permitir todo» entre segmentos.', 'Distingue el tráfico hacia el DNS del tráfico hacia otros servicios.', 'Identifica quién inicia cada comunicación (el origen).', 'No se aplicarán reglas en infraestructura real sin autorización.'],
    chk: [['Diagrama de red', ['zonas', 'diag']], ['Doce reglas o más', ['reglas']], ['Denegación por defecto', ['defecto']], ['Justificación de permisos', ['reglas']], ['Revisión de reglas amplias', ['amplias']], ['Diez pruebas', ['pruebas']], ['Plan de reversión', ['cambio']]],
    sec: [
      { id: 'zonas', tipo: 'tabla', h: 'Segmentos de la red', req: 'Datos para el diagrama de red: los segmentos y lo que hay en cada uno.', min: 4, rowName: 'Segmento', unidad: 'segmentos completos',
        cols: [T('zona', 'Segmento'), T('red', 'Red'), T('hay', 'Qué hay dentro', { wide: true })],
        sug: [{ zona: 'Administración', red: '10.10.10.0/24', hay: 'Equipos de administración y la estación de administración' }, { zona: 'Docentes', red: '10.10.20.0/24', hay: 'Equipos del profesorado' }, { zona: 'Alumnado', red: '10.10.30.0/24', hay: 'Equipos de las aulas' }, { zona: 'Servidores', red: '10.10.40.0/24', hay: 'Web .10, gestión .20, base de datos .30, DNS .53' }] },
      { id: 'diag', tipo: 'diagrama', h: 'Diagrama de red', req: 'Diagrama de red.', from: 'zonas', nk: 'zona', sk: 'red', ik: 'hay', min: 4, ayuda: 'El dibujo se hace solo con los segmentos del apartado anterior. Revisa que estén los cuatro.' },
      { id: 'reglas', tipo: 'tabla', h: 'Tabla de reglas', req: 'Tabla completa de reglas, con al menos 12 entradas y la justificación de cada permiso.', min: 12, rowName: 'Regla', unidad: 'reglas completas',
        ayuda: 'El cortafuegos lee las reglas de arriba abajo y aplica la primera que encaja. Lo que no encaja en ninguna se bloquea (denegación por defecto). El origen es quien inicia la conexión.',
        cols: [S('origen', 'Origen (quién inicia)', ORI), S('destino', 'Destino', DST), S('servicio', 'Servicio', SRV), S('accion', 'Acción', ['Permitir', 'Denegar']), T('just', 'Justificación', { w: 3, wide: true })],
        extra: rows => `<p class="kick" style="margin-top:1rem">Necesidades del enunciado · se comprueban con tus reglas</p><ul class="fid">${needRes(rows).map(n => `<li class="${n[1] ? 'y' : ''}">${n[1] ? '✓' : '○'} ${esc(n[0])}</li>`).join('')}</ul>`,
        check: rows => { const m = []; rows.forEach((r, i) => { const inner = x => x && x !== 'Internet'; if (r.accion === 'Permitir' && r.servicio === 'Todos' && inner(r.origen) && inner(r.destino)) m.push(`Regla ${i + 1}: «permitir todo» entre segmentos no está permitido.`); if (r.accion === 'Permitir' && r.servicio === 'Todos' && r.destino === 'Internet' && r.origen === 'Cualquiera') m.push(`Regla ${i + 1}: «cualquiera a Internet con todo» es demasiado amplia. Indica el segmento y el servicio.`); }); const bad = needRes(rows).filter(n => !n[1]).map(n => n[0]); if (bad.length) m.push('Tus reglas aún no cumplen: ' + bad.join('; ') + '.'); return m; } },
      { id: 'defecto', tipo: 'tabla', h: 'Política por defecto de cada zona', req: 'Política por defecto para cada zona.', fixed: [['Administración'], ['Docentes'], ['Alumnado'], ['Servidores']], min: 4, rowName: 'Zona', unidad: 'zonas completas',
        cols: [FX('zona', 'Zona'), S('entra', 'Tráfico que entra', ['Denegar todo lo no autorizado', 'Permitir todo']), S('sale', 'Tráfico que sale', ['Solo lo autorizado', 'Permitir todo']), T('porq', 'Por qué', { w: 3, wide: true })],
        check: rows => rows.filter(r => r.entra === 'Permitir todo').map(r => `${r.zona}: la política por defecto debe ser denegar lo que no esté autorizado.`) },
      { id: 'amplias', tipo: 'texto', h: 'Reglas redundantes o demasiado amplias', req: 'Identificación de reglas redundantes o demasiado amplias.', min: 40, max: 250,
        guia: ['Revisa tu tabla: ¿hay reglas repetidas o que una ya incluye a otra?', '¿Alguna usa «Cualquiera» o «Todos» sin necesidad?', 'Explica cómo las dejarías.'],
        ideas: [['Reglas amplias (Cualquiera / Todos)', 'ampli|cualquier|todos|todo'], ['Reglas redundantes o repetidas', 'redundan|repetid|duplicad|sobra|incluid']],
        extra: (v, X) => { const R = X.rows('reglas'), m = []; R.forEach((r, i) => { if (r.origen === 'Cualquiera' || r.destino === 'Cualquiera' || r.servicio === 'Todos') m.push(`Regla ${i + 1} usa «${[r.origen, r.destino, r.servicio].filter(x => x === 'Cualquiera' || x === 'Todos').join('» y «')}»: ¿es necesario?`); R.slice(0, i).forEach((q, j) => { if (q.origen === r.origen && q.destino === r.destino && q.servicio === r.servicio) m.push(`Regla ${i + 1} repite la regla ${j + 1}.`); }); }); return `<p class="kick" style="margin-top:1rem">Lo que la web ha encontrado en tus reglas</p>${m.length ? `<ul class="fid">${m.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : '<p><small>No ha encontrado reglas repetidas ni con «Cualquiera» o «Todos». Explica igualmente qué has revisado.</small></p>'}`; } },
      { id: 'pruebas', tipo: 'tabla', h: 'Plan de pruebas', req: 'Plan de pruebas con al menos 10 comprobaciones.', min: 10, rowName: 'Prueba', unidad: 'pruebas completas',
        ayuda: 'Elige una conexión y lo que debería pasar. La web la prueba contra tus reglas, como haría el cortafuegos.',
        cols: [S('origen', 'Desde', ORI.slice(0, 7)), S('destino', 'Hacia', DST.slice(0, 9)), S('servicio', 'Servicio', SRV.slice(0, 6)), S('esp', 'Lo esperado', ['Permitido', 'Bloqueado']), { k: 'res', h: 'Según tus reglas', t: 'calc', f: (r, X) => { if (!r.origen || !r.destino || !r.servicio) return '—'; const e = fwEval(X.rows('reglas'), r.origen, r.destino, r.servicio); return `${e[0]} (${e[1]})${r.esp ? (e[0] === r.esp ? ' ✓' : ' ✗ no coincide') : ''}`; } }],
        sug: [{ origen: 'Alumnado (10.10.30.0/24)', destino: 'Web (10.10.40.10)', servicio: 'HTTPS (TCP 443)', esp: 'Permitido' }, { origen: 'Alumnado (10.10.30.0/24)', destino: 'Base de datos (10.10.40.30)', servicio: 'PostgreSQL (TCP 5432)', esp: 'Bloqueado' }],
        check: (rows, X) => rows.map((r, i) => { if (!r.origen || !r.destino || !r.servicio || !r.esp) return ''; const e = fwEval(X.rows('reglas'), r.origen, r.destino, r.servicio); return e[0] !== r.esp ? `Prueba ${i + 1}: esperas «${r.esp}», pero tus reglas dan «${e[0]}». Revisa las reglas o lo esperado.` : ''; }).filter(Boolean) },
      { id: 'cambio', tipo: 'texto', h: 'Procedimiento de cambio y reversión', req: 'Procedimiento de cambio y reversión.', min: 60, max: 250,
        guia: ['Quién pide y quién aprueba el cambio.', 'Copia de la configuración antes de tocar nada.', 'Cuándo se aplica y qué pruebas se hacen.', 'Cómo se vuelve atrás si algo falla.'],
        ideas: [['Aprobación', 'aprob|autoriz'], ['Copia de la configuración antes', 'copia|exportar|backup|guardar la configuracion'], ['Pruebas después del cambio', 'prueba|comprob|verific'], ['Cómo volver atrás', 'revert|reversion|volver atras|restaur|deshacer']] }
    ] };

  /* ---------- 14 · Práctica 6: segmentación y auditoría (multiservicio) ---------- */
  const PROB6 = ['La Wi-Fi de invitados alcanza impresoras internas', 'Las cámaras se comunican con los equipos de usuarios', 'Los switches se administran desde cualquier ordenador', 'Reglas de firewall sin descripción', 'No hay copia reciente de la configuración', 'La DMZ de la web no está documentada', 'Otro'];
  E[14] = { type: 'entrega', key: 'ud3-06', t: 'Tu entrega: segmentación y auditoría de la empresa multiservicio', doc: 'Propuesta de segmentación y auditoría de red', empresa: 'Empresa multiservicio (35 trabajadores)', archivo: 'Practica06_Segmentacion_Auditoria_Apellidos.pdf',
    ins: 'Prepara el documento de la Parte B: zonas con VLAN y subred (el diagrama se dibuja solo), la matriz de comunicaciones, las reglas, el acceso remoto, los hallazgos, el plan corrector, la gestión de cambios y las evidencias.',
    cond: ['Debe existir una zona (DMZ) para los servicios públicos.', 'La red de gestión debe estar restringida.', 'IoT e invitados no deben tener acceso general a la red corporativa.', 'Justifica cada comunicación permitida.'],
    chk: [['Diagrama lógico', ['zonas', 'diag']], ['Seis VLAN/subredes', ['zonas']], ['Matriz entre zonas', ['matriz']], ['Reglas específicas', ['reglas']], ['Acceso remoto seguro', ['remoto']], ['Ocho hallazgos', ['hall']], ['Plan corrector', ['plan']], ['Gestión de cambios y evidencias', ['cambios', 'evid']]],
    sec: [
      { id: 'zonas', tipo: 'tabla', h: 'Zonas, VLAN y subredes', req: 'Propuesta de VLAN y subredes para las seis zonas (y una zona para los servicios públicos).', min: 6, rowName: 'Zona', unidad: 'zonas completas',
        cols: [T('zona', 'Zona'), T('vlan', 'VLAN', { ph: 'por ejemplo: 10' }), T('red', 'Subred', { ph: '10.0.10.0/24' }), T('hay', 'Qué hay dentro', { wide: true })],
        sug: [{ zona: 'Administración', vlan: '10', red: '10.0.10.0/24' }, { zona: 'Usuarios', vlan: '20', red: '10.0.20.0/24' }, { zona: 'Servidores', vlan: '30', red: '10.0.30.0/24' }, { zona: 'Invitados (Wi-Fi)', vlan: '40', red: '10.0.40.0/24' }, { zona: 'IoT (cámaras y sensores)', vlan: '50', red: '10.0.50.0/24' }, { zona: 'Gestión de infraestructura', vlan: '99', red: '10.0.99.0/24' }, { zona: 'DMZ (web pública)', vlan: '60', red: '10.0.60.0/24' }],
        check: rows => { const m = []; if (!rows.some(r => /dmz|public/i.test(r.zona || ''))) m.push('Falta una zona para los servicios públicos (DMZ).'); const v = rows.map(r => String(r.vlan).trim()).filter(Boolean); if (new Set(v).size < v.length) m.push('Hay números de VLAN repetidos.'); const s = rows.map(r => String(r.red).trim()).filter(Boolean); if (new Set(s).size < s.length) m.push('Hay subredes repetidas.'); return m; } },
      { id: 'diag', tipo: 'diagrama', h: 'Diagrama lógico', req: 'Diagrama lógico de la nueva arquitectura.', from: 'zonas', nk: 'zona', sk: 'red', ik: 'vlan', min: 6, ayuda: 'Se dibuja solo con tus zonas. Colores: naranja = invitados e IoT, rojo claro = DMZ, morado = gestión y administración.' },
      { id: 'matriz', tipo: 'rejilla', h: 'Matriz de comunicaciones entre zonas', req: 'Matriz de comunicaciones entre zonas.', rows: 'zonas:zona', cols: 'zonas:zona', diag: true, o: ['Bloqueado', 'Solo servicios concretos', 'Permitido'], esq: 'Desde \\ Hacia', minR: 6, vacio: 'Primero crea las zonas en el primer apartado.',
        leyenda: 'Cada fila es la zona que inicia la conexión. «Solo servicios concretos» significa que pasan únicamente los servicios que justificas en las reglas.',
        check: (v, X) => { const Z = X.vals('zonas', 'zona'), m = []; Z.forEach(a => Z.forEach(b => { if (a === b) return; const x = v[a + '|' + b]; if (/invit|iot|camar/i.test(a) && !/dmz|public/i.test(b) && x && x !== 'Bloqueado') m.push(`${a} → ${b}: invitados e IoT no deben llegar a la red corporativa.`); if (/gestion/i.test(b) && !/admin/i.test(a) && x === 'Permitido') m.push(`${a} → ${b}: la red de gestión debe estar restringida.`); })); return m.slice(0, 8); } },
      { id: 'reglas', tipo: 'tabla', h: 'Reglas de firewall principales', req: 'Reglas de firewall principales, justificando cada comunicación permitida.', min: 6, rowName: 'Regla', unidad: 'reglas completas',
        cols: [R('origen', 'Origen', 'zonas:zona', { o: ['Internet'] }), R('destino', 'Destino', 'zonas:zona', { o: ['Internet'] }), T('servicio', 'Servicio y puerto', { ph: 'por ejemplo: HTTPS 443' }), S('accion', 'Acción', ['Permitir', 'Denegar']), T('just', 'Justificación (descripción de la regla)', { w: 3, wide: true })],
        check: rows => rows.map((r, i) => r.accion === 'Permitir' && /todo|any|cualquier/i.test(r.servicio || '') ? `Regla ${i + 1}: indica un servicio concreto en lugar de «todo».` : '').filter(Boolean) },
      { id: 'remoto', tipo: 'texto', h: 'Acceso remoto seguro', req: 'Diseño de acceso remoto seguro para el personal autorizado.', min: 60, max: 250,
        guia: ['Por dónde se entra (VPN).', 'Cómo se comprueba la identidad (MFA).', 'Quién puede y a qué zonas llega.', 'Qué queda registrado.'],
        ideas: [['VPN', 'vpn'], ['MFA o segundo factor', 'mfa|doble factor|segundo factor|multifactor'], ['Solo personal autorizado y zonas necesarias', 'autoriz|solo|necesar'], ['Registro de conexiones', 'registr|log']] },
      { id: 'hall', tipo: 'tabla', h: 'Hallazgos de auditoría', req: 'Identificación de al menos 8 hallazgos de auditoría.', min: 8, rowName: 'Hallazgo', unidad: 'hallazgos completos',
        cols: [A('hallazgo', 'Hallazgo', { w: 3 }), S('dato', 'Problema conocido del que sale', PROB6, { wide: true }), T('riesgo', 'Riesgo', { w: 3, wide: true }), S('prio', 'Prioridad', PRIO)],
        sug: PROB6.slice(0, 6).map(p => ({ hallazgo: p, dato: p })), sort: byPrio('prio', PRIO) },
      { id: 'plan', tipo: 'tabla', h: 'Plan corrector priorizado', req: 'Priorización y plan corrector.', min: 6, rowName: 'Acción', unidad: 'acciones completas',
        cols: [R('hallazgo', 'Hallazgo', 'hall:hallazgo', { wide: true }), A('accion', 'Acción correctora', { w: 4 }), S('prio', 'Prioridad', PRIO), T('resp', 'Responsable'), FE('fecha', 'Fecha objetivo')],
        sort: byPrio('prio', PRIO), check: rows => generic(rows, 'accion', 'Acción') },
      { id: 'cambios', tipo: 'texto', h: 'Procedimiento de gestión de cambios', req: 'Procedimiento de gestión de cambios.', min: 60, max: 250,
        guia: ['Solicitud y aprobación.', 'Copia de la configuración antes del cambio.', 'Ventana de cambio y pruebas.', 'Vuelta atrás y documentación.'],
        ideas: [['Aprobación', 'aprob|autoriz'], ['Copia antes del cambio', 'copia|backup|exportar'], ['Pruebas', 'prueba|comprob|verific'], ['Vuelta atrás', 'revert|reversion|volver atras|restaur|deshacer'], ['Documentar el cambio', 'document|registr|descripcion']] },
      { id: 'evid', tipo: 'lista', h: 'Evidencias que recopilaría el auditor', req: 'Lista de evidencias que recopilaría el auditor.', min: 6, unidad: 'evidencias', ph: 'Un documento, captura o registro que demuestra algo',
        sug: ['Copia de la configuración del firewall', 'Listado de reglas con su descripción', 'Configuración de las VLAN de los switches', 'Registro de accesos a la administración de switches', 'Diagrama de red actualizado', 'Resultado de pruebas de conectividad entre zonas', 'Inventario de cámaras y sensores', 'Documento de la DMZ y de la web pública'] }
    ] };

  /* ---------- 15 · Práctica 7: auditoría integral (pyme) ---------- */
  const DATOS7 = ['1. No hay inventario actualizado', '2. Tres cuentas de antiguos trabajadores activas', '3. Dos usuarios con permisos de administración sin justificar', '4. La red de invitados llega a una impresora y a un servidor', '5. El acceso remoto no exige MFA', '6. El NAS siempre conectado y con cuenta compartida', '7. No consta la última restauración de copias', '8. Reglas de firewall sin descripción', '9. Los registros se generan pero nadie los revisa', '10. No hay procedimiento escrito de incidentes'];
  const RESP7 = ['Dirección', 'Responsable de informática', 'Técnico de sistemas', 'Recursos humanos', 'Proveedor externo'];
  E[15] = { type: 'entrega', key: 'ud3-07', t: 'Tu entrega: informe de auditoría integral de la pyme', doc: 'Informe técnico de auditoría integral', empresa: 'Pyme de 25 trabajadores', archivo: 'Practica07_Auditoria_Integral_Apellidos.pdf',
    ins: 'Prepara el informe técnico completo que pide la Parte B. La portada (fecha, autor y versión) está en el primer paso. Recuerda: solo puedes afirmar lo que dice el escenario, sin decir que lo has comprobado tú.',
    cond: ['No afirmes que has comprobado algo que solo aparece en el escenario.', 'Cada hallazgo debe estar respaldado por un dato.', 'Las recomendaciones deben ser concretas.', 'Comprensible para dirección y útil para el personal técnico.', 'Sin pruebas intrusivas ni escaneos fuera del alcance autorizado.'],
    chk: [['Portada y control de versión', ['meta']], ['Resumen ejecutivo', ['resumen']], ['Alcance y metodología', ['alcance', 'metod']], ['Inventario', ['inv']], ['Diez hallazgos', ['hall']], ['Evidencias y prioridades', ['hall']], ['Recomendaciones verificables', ['hall']], ['Plan de acción', ['plan']], ['Conclusión y seguimiento', ['concl']]],
    sec: [
      { id: 'resumen', tipo: 'texto', h: 'Resumen ejecutivo', req: 'Resumen ejecutivo (para dirección: claro y sin tecnicismos).', min: 80, max: 220,
        guia: ['En pocas líneas: cómo está la empresa.', 'Los problemas más graves.', 'Qué hay que hacer primero.'],
        ideas: [['Situación general', 'situacion|estado|en general|revision'], ['Los hallazgos más graves', 'hallazgo|problema|riesgo|grave'], ['Qué hacer primero', 'prim|priorid|urgent|inmediat|recomend']],
        ejemplo: 'La revisión, basada en la información facilitada, muestra que la empresa funciona pero tiene puntos débiles importantes en cuentas, accesos y copias. Los más graves son… Recomendamos empezar por… en el próximo mes.' },
      { id: 'alcance', tipo: 'tabla', h: 'Objetivo, alcance y limitaciones', req: 'Objetivo, alcance y limitaciones.', fixed: [['Objetivo'], ['Alcance'], ['Limitaciones']], min: 3, rowName: 'Apartado', unidad: 'apartados completos',
        cols: [FX('ap', 'Apartado'), A('txt', 'Texto', { w: 6 })],
        check: rows => rows[2] && rows[2].txt && !/escenario|informacion (facilitada|disponible|aportada)|no se (han|ha) (realizado|hecho|comprobado)|sin pruebas|no intrusiv/i.test(rows[2].txt.normalize('NFD').replace(/[̀-ͯ]/g, '')) ? ['En «Limitaciones» explica que el informe se basa en la información facilitada y que no se han hecho pruebas intrusivas ni escaneos.'] : [] },
      { id: 'metod', tipo: 'lista', h: 'Metodología de revisión', req: 'Metodología de revisión.', min: 4, unidad: 'pasos de la metodología', ph: 'Un paso de cómo has hecho la revisión',
        sug: ['Recopilación de la información facilitada por la empresa', 'Análisis de cada dato observado', 'Clasificación de los hallazgos por prioridad según su riesgo', 'Propuesta de recomendaciones concretas y verificables', 'Plan de acción con responsables y fechas', 'Sin pruebas intrusivas ni escaneos fuera del alcance'] },
      { id: 'inv', tipo: 'tabla', h: 'Inventario de activos afectados', req: 'Inventario de activos afectados.', min: 8, rowName: 'Activo', unidad: 'activos completos',
        cols: [T('activo', 'Activo'), S('crit', 'Importancia', ['Crítica', 'Alta', 'Media', 'Baja']), T('afect', 'Hallazgos que le afectan', { ph: 'por ejemplo: 4 y 8', wide: true })],
        sug: [{ activo: 'Servidor de archivos' }, { activo: 'Servidor de aplicaciones' }, { activo: 'Base de datos' }, { activo: '25 ordenadores' }, { activo: '5 portátiles' }, { activo: 'Wi-Fi corporativa' }, { activo: 'Wi-Fi de invitados' }, { activo: 'Firewall perimetral' }, { activo: 'NAS de copias' }, { activo: 'Acceso remoto de los técnicos' }] },
      { id: 'hall', tipo: 'tabla', h: 'Hallazgos', req: 'Al menos 10 hallazgos, uno por cada dato observado, con prioridad, riesgo e impacto, recomendación concreta y verificable, y evidencia para cerrarlo.', min: 10, rowName: 'Hallazgo', unidad: 'hallazgos completos',
        ayuda: 'Un hallazgo por cada uno de los 10 datos. Escribe «según la información facilitada», nunca «he comprobado».',
        cols: [S('dato', 'Dato del escenario', DATOS7, { wide: true }), A('hallazgo', 'Hallazgo', { w: 4 }), S('prio', 'Prioridad', PRIO4), A('riesgo', 'Riesgo e impacto', { w: 4 }), A('reco', 'Recomendación concreta y verificable', { w: 5 }), T('evid', 'Evidencia para cerrarlo', { w: 3, wide: true })],
        sug: DATOS7.map(d => ({ dato: d })), sort: byPrio('prio', PRIO4),
        check: rows => { const used = rows.map(r => r.dato), m = DATOS7.filter(d => !used.includes(d)).map(d => `Falta un hallazgo para el dato «${d}».`); rows.forEach((r, i) => { if (/\b(he|hemos) comprobado|se ha comprobado|hemos verificado|he verificado|escane/i.test(`${r.hallazgo} ${r.riesgo}`)) m.push(`Hallazgo ${i + 1}: no digas que lo has comprobado; di «según la información facilitada».`); }); return [...m, ...generic(rows, 'reco', 'Hallazgo')]; } },
      { id: 'plan', tipo: 'tabla', h: 'Plan de acción', req: 'Plan de acción con responsable y fecha objetivo.', min: 10, rowName: 'Acción', unidad: 'acciones completas',
        cols: [R('hallazgo', 'Hallazgo', 'hall:dato', { wide: true }), A('accion', 'Acción', { w: 4 }), S('resp', 'Responsable', RESP7), FE('fecha', 'Fecha objetivo')],
        sort: rows => rows.sort((a, b) => String(a.fecha).localeCompare(String(b.fecha))) },
      { id: 'concl', tipo: 'texto', h: 'Conclusión y propuesta de seguimiento', req: 'Conclusión y propuesta de seguimiento.', min: 100, max: 300,
        guia: ['Cómo queda la empresa si aplica el plan.', 'Qué riesgo seguiría existiendo.', 'Cuándo y cómo se revisará el avance.'],
        ideas: [['Conclusión general', 'conclu|en resumen|en definitiva|en general'], ['Seguimiento', 'seguimiento|revis|volver a'], ['Cuándo', 'mes|trimestr|seman|fecha|plazo']] }
    ] };

  (window.CASOS || []).forEach(c => { if (E[c.id] && !c.pasos.some(p => p.type === 'entrega')) c.pasos.push(E[c.id]); });
})();
