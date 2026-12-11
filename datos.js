/* Contenido de la web. Para añadir un tema nuevo, copia un bloque { ... } y cambia sus textos.
   Tipos de práctica: clas (clasificar), ord (ordenar), phish, pass, matriz, fw, cesar. */
window.UNIDADES = [
  { id: 1, t: 'Unidad 1', sub: 'Fundamentos, amenazas y riesgos', c: 'u1' },
  { id: 2, t: 'Unidad 2', sub: 'Gestión de la seguridad y continuidad', c: 'u2' },
  { id: 3, t: 'Taller de Linux', sub: 'Prácticas con Ubuntu en la terminal', c: 'u3' },
  { id: 4, t: 'Extra', sub: 'Inteligencia artificial para el día a día', c: 'u4' }
];

window.TEMAS = [
/* ---------------- 1 ---------------- */
{
  id: 1,
  ud: 1,
  ses: 'S01',
  ic: 'escudo',
  t: 'Qué es la seguridad informática',
  res: 'Proteger equipos, programas, información y personas. Los tres pilares: confidencialidad, integridad y disponibilidad.',
  scr: [
    {
      h: 'Proteger mucho más que el ordenador',
      p: [
        'La seguridad informática es el conjunto de medidas para proteger los equipos, los programas y la información, y también a las personas que los usan.',
        'No consiste solo en instalar un antivirus. Una contraseña fácil, un incendio o un descuido también pueden causar un problema.'
      ],
      ej: 'Es como cuidar tu casa: cerradura, alarma, un seguro y saber a quién le abres la puerta.',
      caso: 'Antonio tiene 56 años y acaba de empezar a usar el banco en el móvil. Le da un poco de miedo. Vamos a ver con él qué significa estar seguro.'
    },
    {
      h: 'Qué hay que proteger',
      p: [
        'Hardware: ordenadores, servidores, móviles, discos.',
        'Software: sistemas operativos, programas y bases de datos.',
        'Información: documentos, datos personales, facturas.',
        'Usuarios, instalaciones (luz, red, climatización) y procesos de trabajo.'
      ],
      ej: 'Una empresa con antivirus puede perderlo todo si alguien borra sin querer la base de datos o si se inunda la sala del servidor.',
      chk: {
        q: '¿Cuál de estas cosas también hay que proteger, aunque no sea un aparato?',
        o: ['Los datos y las personas que usan los equipos', 'Solo el ordenador', 'Solo el antivirus'],
        a: 0,
        x: 'La seguridad protege equipos, programas, información, personas e instalaciones.'
      }
    },
    {
      h: 'Pilar 1: Confidencialidad',
      p: ['La información solo la ven las personas autorizadas.', 'Se consigue con contraseñas, permisos y cifrado.'],
      ej: 'Tu historial médico solo lo debe ver tu médico, no el recepcionista ni tu vecino.',
      caso: 'Nadie más que Antonio debe ver su saldo. Por eso el móvil se bloquea con un PIN y la app del banco le pide su contraseña.',
      chk: {
        q: 'Alguien lee tus correos sin tu permiso. ¿Qué pilar falla?',
        o: ['Confidencialidad', 'Integridad', 'Disponibilidad'],
        a: 0,
        x: 'Lo ha visto quien no debía.'
      },
      an: {
        ic: '✉️',
        t: 'La confidencialidad es un sobre cerrado',
        x: 'Una postal la puede leer el cartero y cualquiera que la coja. Una carta en sobre cerrado solo la lee quien la recibe.',
        map: [['Información confidencial', 'Carta en sobre cerrado'], ['Información sin proteger', 'Postal']]
      }
    },
    {
      h: 'Pilar 2: Integridad',
      p: [
        'La información es correcta y completa, y nadie la cambia sin permiso.',
        'Se protege con permisos de escritura, firmas digitales y registros de cambios.'
      ],
      ej: 'Un estafador cambia el número de cuenta de una factura para que el pago le llegue a él.',
      caso: 'Si un virus cambiara una transferencia de Antonio de 50 € a 500 €, fallaría la integridad: el dato ya no es el correcto.',
      chk: {
        q: 'Alguien cambia una nota en el ordenador del instituto. ¿Qué pilar falla?',
        o: ['Integridad', 'Confidencialidad', 'Disponibilidad'],
        a: 0,
        x: 'La información se ha modificado sin permiso.'
      },
      an: {
        ic: '🧾',
        t: 'La integridad es el ticket sin tachones',
        x: 'Si un ticket de compra llega con un precio tachado y corregido a mano, ya no te fías. La integridad asegura que nadie ha cambiado nada por el camino.',
        map: [['Dato íntegro', 'Ticket tal como salió de la caja'], ['Dato alterado', 'Ticket con tachones']]
      }
    },
    {
      h: 'Pilar 3: Disponibilidad',
      p: [
        'La información y los servicios están accesibles cuando se necesitan.',
        'Se consigue con copias de seguridad, equipos de repuesto y mantenimiento.'
      ],
      ej: 'Vas al cajero a sacar dinero y funciona. Si está caído, falla la disponibilidad.',
      caso: 'Si la app del banco no funciona justo cuando Antonio quiere pagar, falla la disponibilidad, aunque nadie le haya robado nada.',
      chk: {
        q: 'La web de cita previa se cae y nadie puede pedir cita. ¿Qué pilar falla?',
        o: ['Disponibilidad', 'Confidencialidad', 'Integridad'],
        a: 0,
        x: 'El servicio no está accesible cuando se necesita.'
      },
      an: {
        ic: '💡',
        t: 'La disponibilidad es que la luz se encienda',
        x: 'No basta con tener instalación eléctrica: tiene que haber luz cuando pulsas el interruptor. Los datos igual: tienen que estar ahí cuando los necesitas.',
        map: [['Sistema disponible', 'Le das al interruptor y hay luz'], ['Caída del sistema', 'Apagón']]
      }
    },
    {
      h: 'A estos tres pilares se les llama tríada CID',
      p: [
        'C de confidencialidad, I de integridad y D de disponibilidad. En inglés se dice CIA.',
        'Los tres importan a la vez: un sistema que funciona pero que cualquiera puede modificar no es seguro.'
      ]
    },
    {
      h: 'Cómo se usa: tres preguntas',
      p: [
        'Ante cualquier información, hazte tres preguntas:',
        '1. ¿Quién puede verla? (confidencialidad)  2. ¿Alguien puede cambiarla sin permiso? (integridad)  3. ¿La tendré cuando la necesite? (disponibilidad)',
        'Si alguna respuesta te preocupa, ahí hace falta una medida.'
      ],
      tabla: {
        head: ['Pregunta', 'Pilar', 'Medida típica'],
        rows: [
          ['¿Quién puede verla?', 'Confidencialidad', 'Contraseña, permisos, cifrado'],
          ['¿Pueden cambiarla?', 'Integridad', 'Permisos de escritura, registro de cambios'],
          ['¿La tendré cuando la necesite?', 'Disponibilidad', 'Copias de seguridad, equipo de repuesto']
        ]
      },
      caso: 'Antonio lo aplica a las fotos de sus nietos: solo las ve él (PIN), nadie las cambia y tiene una copia en la nube por si pierde el móvil.'
    },
    {
      h: 'Otros principios',
      p: [
        'Autenticidad: comprobar que algo viene de quien dice venir.',
        'Trazabilidad: poder reconstruir quién hizo qué y cuándo, gracias a los registros.',
        'No repudio: que nadie pueda negar después algo que hizo, por ejemplo porque lo firmó electrónicamente.'
      ],
      ej: 'Si firmas un trámite con tu certificado digital, luego no puedes decir que no fuiste tú.',
      chk: {
        q: 'Firmas un trámite con tu certificado digital. ¿Qué principio impide que luego digas que no fuiste tú?',
        o: ['No repudio', 'Disponibilidad', 'Integridad'],
        a: 0,
        x: 'La firma demuestra que lo hiciste tú.'
      }
    },
    {
      h: 'Seguridad activa y pasiva',
      p: [
        'Activa: intenta evitar que ocurra el problema (antivirus, contraseñas, cortafuegos).',
        'Pasiva: reduce el daño cuando ya ha ocurrido (copias de seguridad, SAI).'
      ],
      ej: 'En el coche, los frenos son seguridad activa y el airbag es seguridad pasiva.',
      chk: {
        q: 'Hacer copias de seguridad es seguridad…',
        o: ['Pasiva: reduce el daño cuando ya ha pasado algo', 'Activa: evita que pase'],
        a: 0,
        x: 'La copia no evita el problema, pero permite recuperarse.'
      }
    },
    {
      h: 'Física, lógica y organizativa',
      p: [
        'Física: lo que se puede tocar. Cerraduras, extintores, SAI.',
        'Lógica: lo que está dentro del ordenador. Contraseñas, antivirus, cifrado.',
        'Organizativa: normas y personas. Políticas, formación, responsables.'
      ],
      chk: {
        q: 'Un extintor en la sala de servidores es seguridad…',
        o: ['Física', 'Lógica', 'Organizativa'],
        a: 0,
        x: 'Es algo que se puede tocar.'
      },
      an: {
        ic: '🏠',
        t: 'Las tres clases de medidas son la cerradura, la llave y las normas de casa',
        x: 'Física es la puerta blindada. Lógica es la contraseña, que es como la llave. Organizativa son las normas: «el último en salir cierra con llave».',
        map: [
          ['Física', 'Puerta y cerradura'],
          ['Lógica', 'La llave (contraseña)'],
          ['Organizativa', 'Normas de la casa']
        ]
      }
    }
  ],
  quiz: [
    {
      q: 'Un compañero de ventas puede leer las nóminas de toda la empresa. ¿Qué pilar falla?',
      o: ['Confidencialidad', 'Integridad', 'Disponibilidad'],
      a: 0,
      x: 'Ve información que no le corresponde, así que falla la confidencialidad.'
    },
    {
      q: 'Una copia de seguridad es una medida de seguridad…',
      o: ['Activa', 'Pasiva'],
      a: 1,
      x: 'No evita el problema, pero permite recuperarse después. Es pasiva.'
    },
    {
      q: '¿Qué principio impide negar que firmaste un documento electrónico?',
      o: ['Disponibilidad', 'No repudio', 'Trazabilidad'],
      a: 1,
      x: 'El no repudio garantiza que no puedas negar una acción que realizaste.'
    },
    {
      q: 'Pierdes el móvil y no tenías copia de tus fotos. ¿Qué pilar ha fallado?',
      o: ['Disponibilidad', 'Confidencialidad', 'No repudio'],
      a: 0,
      x: 'Ya no puedes acceder a ellas cuando las necesitas.'
    },
    {
      q: 'Una contraseña es una medida de seguridad…',
      o: ['Lógica', 'Física', 'Pasiva'],
      a: 0,
      x: 'Está dentro del ordenador: es seguridad lógica (y activa).'
    },
    {
      q: 'Los registros que dicen quién hizo qué y cuándo sirven para la…',
      o: ['Trazabilidad', 'Disponibilidad', 'Confidencialidad'],
      a: 0,
      x: 'Permiten reconstruir lo que pasó.'
    }
  ],
  prac: [
    {
      type: 'clas',
      t: '¿Qué pilar falla?',
      ins: 'Lee cada situación y toca el pilar que se ve afectado.',
      cats: ['Confidencialidad', 'Integridad', 'Disponibilidad'],
      items: [
        ['Pierdes el móvil sin bloqueo y alguien lee tus mensajes.', 0, 'Alguien no autorizado ve tu información.'],
        ['Un virus cambia los importes de las facturas.', 1, 'Los datos ya no son correctos.'],
        [
          'La web de la tienda se cae el primer día de rebajas.',
          2,
          'El servicio no está disponible cuando se necesita.'
        ],
        ['Alguien cambia la nota de un examen en el sistema.', 1, 'La información ha sido modificada sin permiso.'],
        ['Se va la luz y nadie puede entrar al programa de citas.', 2, 'No se puede usar el servicio.'],
        ['Un correo con datos de clientes llega a la persona equivocada.', 0, 'Los datos los ve quien no debe.']
      ]
    },
    {
      type: 'clas',
      t: 'Física, lógica u organizativa',
      ins: '¿De qué tipo es cada medida?',
      cats: ['Física', 'Lógica', 'Organizativa'],
      items: [
        ['Una cerradura en la sala del servidor', 0, 'Se puede tocar.'],
        ['Un antivirus', 1, 'Está dentro del ordenador.'],
        ['Una norma que prohíbe compartir contraseñas', 2, 'Es una norma para las personas.'],
        ['Un SAI (batería para los apagones)', 0, 'Es un aparato.'],
        ['Cifrar el disco del portátil', 1, 'Lo hace un programa.'],
        ['Un curso para aprender a detectar correos trampa', 2, 'Es formación de las personas.']
      ]
    }
  ],
  cards: [
    ['¿Qué es la confidencialidad?', 'Que la información solo la vean las personas autorizadas.'],
    ['¿Qué es la integridad?', 'Que la información sea correcta y nadie la cambie sin permiso.'],
    ['¿Qué es la disponibilidad?', 'Que la información y los servicios estén accesibles cuando se necesitan.'],
    [
      'Seguridad activa frente a pasiva',
      'Activa evita el problema (antivirus). Pasiva reduce el daño después (copias).'
    ],
    [
      '¿Qué es el no repudio?',
      'Que nadie pueda negar después una acción que hizo, por ejemplo una firma electrónica.'
    ],
    ['¿Qué es la trazabilidad?', 'Poder reconstruir quién hizo qué y cuándo, gracias a los registros.']
  ],
  caso: 'El móvil de Antonio'
},

/* ---------------- 2 ---------------- */
{
  id: 2,
  ud: 1,
  ses: 'S02 · S07',
  ic: 'caja',
  t: 'Activos, amenazas y vulnerabilidades',
  res: 'Activo es lo que vale, amenaza lo que puede dañarlo, vulnerabilidad la debilidad. El riesgo une las tres.',
  scr: [
    {
      h: 'Activo: lo que tiene valor',
      p: [
        'Un activo es cualquier cosa que tiene valor para la organización y hay que proteger.',
        'Datos, programas, equipos, servicios (como el correo), instalaciones y también las personas.'
      ],
      ej: 'En tu casa, los activos serían tus joyas, tus documentos, tu ordenador y tu familia.',
      paso: 1,
      caso: 'Carmen tiene una peluquería con dos empleadas. Sus activos: la lista de clientas, el programa de citas, el portátil, el router, el móvil del negocio y las propias empleadas.',
      chk: {
        q: '¿Cuál de estas cosas es un activo?',
        o: ['La lista de clientas', 'Un virus', 'Una contraseña fácil de adivinar'],
        a: 0,
        x: 'El virus es una amenaza y la contraseña fácil es una vulnerabilidad.'
      },
      an: {
        ic: '💍',
        t: 'Los activos son lo que guardarías en la caja fuerte',
        x: 'Activo es todo lo que tiene valor y te dolería perder: no solo lo caro, también lo que necesitas para trabajar.',
        map: [['Activo', 'Joyas, papeles, el ordenador']]
      }
    },
    {
      h: 'Primero, hacer inventario',
      p: [
        'No se puede proteger lo que no sabes que tienes.',
        'El inventario es una lista de activos. De cada uno se apunta qué es, dónde está, quién es el responsable, qué guarda, de qué depende y cuánto importa.'
      ],
      ej: 'Antes de contratar un seguro de hogar, haces una lista de lo que hay en casa y lo que vale.',
      paso: 1,
      tabla: {
        head: ['Campo', 'Ejemplo en la peluquería'],
        rows: [
          ['Nombre', 'Portátil de recepción'],
          ['Tipo', 'Hardware (aparato)'],
          ['Dónde está', 'En el mostrador'],
          ['Responsable', 'Carmen'],
          ['Qué guarda', 'Las citas y la lista de clientas'],
          ['Depende de', 'La electricidad y la Wi-Fi'],
          ['Importancia (1 a 5)', '4, alta']
        ]
      }
    },
    {
      h: 'Valorar los activos',
      p: [
        'Cada activo se valora del 1 (muy bajo) al 5 (crítico) según el daño que haría si lo ve quien no debe (confidencialidad), si se cambia sin permiso (integridad) o si no está cuando hace falta (disponibilidad).',
        'Siempre se escribe el porqué de cada nota.'
      ],
      paso: 2,
      tabla: {
        head: ['Activo', 'C', 'I', 'D'],
        rows: [
          ['Lista de clientas (con alergias)', '5', '5', '4'],
          ['Programa de citas', '2', '4', '5'],
          ['Fotos públicas del escaparate', '1', '3', '2']
        ]
      },
      chk: {
        q: 'Las fotos del escaparate ya están en Instagram. ¿Qué les importa menos?',
        o: ['La confidencialidad, porque ya son públicas', 'La integridad', 'Nada: todo vale 5'],
        a: 0,
        x: 'Lo que ya es público no necesita secreto, aunque sí que nadie lo cambie.'
      }
    },
    {
      h: 'Las dependencias: unos activos necesitan a otros',
      paso: 2,
      p: [
        'Los activos suelen depender unos de otros. Si falla uno, pueden fallar todos los que dependen de él.',
        'Por eso no basta con proteger lo que se ve: también hay que proteger aquello de lo que depende.'
      ],
      caso: 'El programa de citas funciona en el portátil. El portátil necesita electricidad, y las citas por Internet necesitan el router. Si se va la luz, falla todo lo demás.',
      chk: {
        q: 'Si se va la luz en la peluquería, ¿qué deja de funcionar?',
        o: ['El portátil, el router y, con ellos, el programa de citas', 'Solo la lámpara', 'Nada'],
        a: 0,
        x: 'Todo lo que depende de la electricidad.'
      },
      an: {
        ic: '🔌',
        t: 'Las dependencias son una regleta',
        x: 'Si se cae la regleta, se apagan todos los aparatos enchufados a ella. Si cae el servidor, caen todos los programas que dependen de él.',
        map: [['Activo del que dependen otros', 'La regleta'], ['Activos que dependen', 'Los aparatos enchufados']]
      }
    },
    {
      h: 'Amenaza: lo que puede hacer daño',
      p: [
        'Naturales: inundaciones, terremotos, tormentas.',
        'Físicas o ambientales: incendio, corte de luz, calor excesivo.',
        'Humanas: un delincuente (intencionada) o un error al borrar un archivo (accidental).',
        'Pueden ser externas (de fuera) o internas (de dentro, como un empleado).'
      ],
      paso: 3,
      caso: 'Amenazas para Carmen: un virus, un ladrón que se lleva el portátil, un correo trampa, una empleada que borra la agenda sin querer y un apagón.',
      chk: {
        q: 'Una empleada borra la agenda sin querer. ¿Qué tipo de amenaza es?',
        o: ['Humana, accidental e interna', 'Natural', 'Humana, intencionada y externa'],
        a: 0,
        x: 'Es una persona de dentro y no lo hizo a propósito.'
      },
      an: {
        ic: '⛈️',
        t: 'La amenaza es la tormenta',
        x: 'La tormenta existe aunque tú no hagas nada. No la puedes eliminar, pero sí protegerte de ella.',
        map: [['Amenaza', 'Tormenta, ladrón, incendio']]
      }
    },
    {
      h: 'Vulnerabilidad: la debilidad',
      p: [
        'Una vulnerabilidad es un punto débil que una amenaza puede aprovechar.',
        'Ejemplos: un programa sin actualizar, una contraseña «123456», un servidor sin SAI, personal sin formación.'
      ],
      ej: 'Una ventana que se queda abierta es una vulnerabilidad. El ladrón es la amenaza.',
      paso: 4,
      caso: 'Puntos débiles de Carmen: el portátil lleva un año sin actualizar, la contraseña es «carmen1», las clientas usan la misma Wi-Fi que el portátil y no hay copias de seguridad.',
      chk: {
        q: '¿Cuál de estas es una vulnerabilidad?',
        o: ['Un portátil sin actualizar', 'Un ladrón', 'La lista de clientas'],
        a: 0,
        x: 'El ladrón es la amenaza y la lista de clientas es el activo.'
      }
    },
    {
      h: 'Riesgo: cuando todo se junta',
      p: [
        'El riesgo es la posibilidad de que una amenaza aproveche una vulnerabilidad y cause daño a un activo.',
        'Sin vulnerabilidad, la amenaza tiene mucho más difícil hacer daño.'
      ],
      ej: 'Joyas (activo) + ladrón (amenaza) + ventana abierta (vulnerabilidad) = riesgo de robo.',
      paso: 5,
      caso: 'Riesgo de Carmen: un virus (amenaza) entra por el portátil sin actualizar (vulnerabilidad) y bloquea la agenda (activo). En el tema 4 aprenderás a medir lo grave que es.',
      chk: {
        q: 'Si Carmen actualiza el portátil, ¿qué cambia?',
        o: ['Baja el riesgo, porque desaparece esa debilidad', 'Desaparecen los virus del mundo', 'Nada'],
        a: 0,
        x: 'La amenaza sigue existiendo, pero tiene más difícil entrar.'
      }
    },
    {
      h: 'Superficie de ataque',
      p: [
        'Son todos los puntos por los que alguien podría entrar o hacer daño: puertas, ventanas, programas, cuentas, personas.',
        'Cuantos menos puntos de entrada, más fácil es vigilar.'
      ],
      chk: {
        q: 'Carmen cierra la Wi-Fi para clientas que no usa nadie. ¿Qué hace con su superficie de ataque?',
        o: ['La reduce', 'La aumenta', 'No cambia'],
        a: 0,
        x: 'Hay un punto de entrada menos que vigilar.'
      },
      an: {
        ic: '🚪',
        t: 'La superficie de ataque son las puertas y ventanas de la casa',
        x: 'Cuantas más puertas y ventanas tiene una casa, más sitios por donde intentar entrar. Cada programa o servicio que sobra es una ventana más.',
        map: [['Superficie de ataque', 'Todas las puertas y ventanas'], ['Reducirla', 'Tapiar las que no usas']]
      }
    }
  ],
  quiz: [
    {
      q: 'Un ordenador con Windows sin actualizar desde hace años es…',
      o: ['Un activo', 'Una amenaza', 'Una vulnerabilidad'],
      a: 2,
      x: 'Es una debilidad que una amenaza podría aprovechar.'
    },
    {
      q: 'Un empleado borra sin querer una carpeta importante. Es una amenaza…',
      o: ['Humana accidental', 'Natural', 'Humana intencionada'],
      a: 0,
      x: 'Es humana y no lo hizo a propósito.'
    },
    {
      q: '¿Qué es el riesgo?',
      o: [
        'Un virus',
        'La posibilidad de que una amenaza aproveche una vulnerabilidad y cause daño',
        'Un programa de seguridad'
      ],
      a: 1,
      x: 'El riesgo combina amenaza, vulnerabilidad y daño al activo.'
    },
    {
      q: '¿Qué se apunta en un inventario de activos?',
      o: [
        'Qué es, dónde está, quién es responsable y cuánto importa',
        'Solo el precio de compra',
        'Las contraseñas de cada equipo'
      ],
      a: 0,
      x: 'El inventario sirve para saber qué tienes y qué proteger primero.'
    },
    {
      q: 'Un incendio es una amenaza…',
      o: ['Física o ambiental', 'Humana intencionada', 'Lógica'],
      a: 0,
      x: 'Afecta al lugar y a los aparatos.'
    },
    {
      q: '¿Qué tres piezas forman un riesgo?',
      o: ['Activo, amenaza y vulnerabilidad', 'Virus, antivirus y contraseña', 'Ordenador, red e Internet'],
      a: 0,
      x: 'Una amenaza aprovecha una vulnerabilidad para dañar un activo.'
    }
  ],
  prac: [
    {
      type: 'clas',
      t: 'Activo, amenaza o vulnerabilidad',
      ins: 'Toca la categoría correcta para cada elemento.',
      cats: ['Activo', 'Amenaza', 'Vulnerabilidad'],
      items: [
        ['La base de datos de clientes', 0, 'Tiene valor y hay que protegerla.'],
        ['Una inundación', 1, 'Es algo que puede causar daño.'],
        ['Usar la contraseña «123456»', 2, 'Es una debilidad fácil de aprovechar.'],
        ['El portátil de la directora', 0, 'Es un equipo con valor.'],
        ['Un ciberdelincuente', 1, 'Es una amenaza humana intencionada.'],
        ['Un programa sin actualizar', 2, 'Tiene fallos conocidos sin corregir.'],
        ['Un servidor sin SAI', 2, 'Si se va la luz, se apaga de golpe.'],
        ['Un empleado descontento', 1, 'Es una amenaza interna.']
      ]
    },
    {
      type: 'build',
      t: 'Arma los riesgos de la peluquería',
      ins: 'Para cada problema, elige las tres piezas que lo forman.',
      cols: ['Activo', 'Amenaza', 'Vulnerabilidad'],
      opts: [
        ['Lista de clientas', 'Portátil', 'Agenda de citas'],
        ['Virus', 'Ladrón', 'Error de una empleada'],
        ['Portátil sin actualizar', 'Portátil a la vista junto a la puerta', 'No hay copia de seguridad']
      ],
      items: [
        {
          c: 'Un programa dañino bloquea los datos de las clientas',
          a: [0, 0, 0],
          x: 'El virus entra por el portátil sin actualizar y bloquea la lista de clientas.'
        },
        {
          c: 'Alguien entra y se lleva el ordenador',
          a: [1, 1, 1],
          x: 'El ladrón aprovecha que el portátil está a la vista junto a la puerta.'
        },
        {
          c: 'Se borran las citas de la semana y no hay forma de recuperarlas',
          a: [2, 2, 2],
          x: 'Un error humano, y sin copia no hay vuelta atrás.'
        }
      ]
    }
  ],
  cards: [
    [
      '¿Qué es un activo?',
      'Todo lo que tiene valor para la organización: datos, equipos, programas, servicios, personas.'
    ],
    ['¿Qué es una amenaza?', 'Algo que puede causar daño: natural, física o humana, interna o externa.'],
    ['¿Qué es una vulnerabilidad?', 'Una debilidad que una amenaza puede aprovechar.'],
    ['¿Qué es el riesgo?', 'La posibilidad de que una amenaza aproveche una vulnerabilidad y dañe un activo.'],
    [
      '¿Para qué sirve el inventario de activos?',
      'Para saber qué tenemos, dónde está, quién es responsable y cuánto importa.'
    ],
    ['¿Qué es la superficie de ataque?', 'Todos los puntos por los que alguien podría entrar o causar daño.'],
    [
      '¿Qué es una dependencia entre activos?',
      'Cuando un activo necesita a otro para funcionar, como el portátil necesita la electricidad.'
    ]
  ],
  caso: 'La peluquería de Carmen',
  ruta: ['Haz la lista', 'Valora', 'Busca amenazas', 'Busca debilidades', 'Junta las piezas']
},

/* ---------------- 3 ---------------- */
{
  id: 3,
  ud: 1,
  ses: 'S03',
  ic: 'bicho',
  t: 'Tipos de ataques',
  res: 'Malware (virus, gusano, troyano, ransomware, spyware, keylogger), engaños como el phishing, ataques a contraseñas y denegación de servicio.',
  scr: [
    {
      h: 'Qué es un ciberataque',
      p: [
        'Es un intento deliberado de dañar, robar, espiar o bloquear sistemas o información.',
        'Muchos ataques no empiezan con tecnología, sino engañando a una persona.'
      ],
      caso: 'Pilar trabaja en la administración de una empresa pequeña. Cada día recibe muchos correos y SMS. Vamos a ver qué ataques le pueden llegar y cómo reconocerlos.',
      an: {
        ic: '🎯',
        t: 'Un ciberataque es un robo, pero a distancia',
        x: 'El ladrón no necesita venir a tu calle: puede intentarlo desde otro país y con miles de casas a la vez.',
        map: [['Ciberataque', 'Robo sin moverse del sofá']]
      }
    },
    {
      h: 'Malware: programas maliciosos',
      p: [
        'Virus: se pega a un archivo y se activa cuando lo abres.',
        'Gusano: se copia solo de un equipo a otro por la red.',
        'Troyano: parece un programa útil, pero esconde algo dañino.'
      ],
      ej: 'El troyano es como el caballo de Troya: un regalo que lleva soldados dentro.',
      chk: {
        q: 'Un programa que parece un juego gratis pero esconde algo dañino es un…',
        o: ['Troyano', 'Gusano', 'Ataque de denegación de servicio'],
        a: 0,
        x: 'Como el caballo de Troya: parece un regalo.'
      }
    },
    {
      h: 'Más malware',
      p: [
        'Ransomware: cifra tus archivos y pide un rescate para devolverlos.',
        'Spyware: te espía y envía tu información a otros.',
        'Keylogger: registra todo lo que tecleas, incluidas las contraseñas.'
      ],
      ej: 'El ransomware es como si alguien cerrara tu casa con su candado y te pidiera dinero por la llave.',
      chk: {
        q: 'Tus archivos aparecen bloqueados y te piden dinero para recuperarlos. ¿Qué es?',
        o: ['Ransomware', 'Spyware', 'Keylogger'],
        a: 0,
        x: 'Secuestra tus archivos y pide un rescate.'
      }
    },
    {
      h: 'Phishing: el engaño por correo',
      p: [
        'Un mensaje que imita a tu banco, a Correos o a Hacienda para que pinches en un enlace o des tus datos.',
        'Smishing si llega por SMS, vishing si es una llamada, spear phishing si va dirigido a ti con tu nombre y datos.'
      ],
      ej: '«Su paquete está retenido, pague 1,99 € aquí». Es uno de los SMS falsos más comunes.',
      caso: 'A Pilar le llega un SMS: «Su paquete está retenido. Pague 1,99 € aquí». No espera ningún paquete. Es smishing: phishing por SMS.',
      chk: {
        q: 'Te llaman diciendo que son de tu banco y te piden el código que te acaba de llegar. ¿Qué es?',
        o: ['Vishing: engaño por llamada', 'Un aviso normal del banco', 'Un gusano'],
        a: 0,
        x: 'Tu banco nunca te pide códigos ni contraseñas por teléfono.'
      },
      an: {
        ic: '🎣',
        t: 'El phishing es pescar con cebo',
        x: 'El pescador no persigue al pez: pone un cebo apetecible y espera a que muerda. El correo falso es el cebo y tus datos son el pez.',
        map: [['Correo falso', 'El cebo'], ['Pinchar el enlace', 'Morder el anzuelo']]
      }
    },
    {
      h: 'Ingeniería social',
      p: [
        'Es manipular a las personas para que hagan algo que no deberían.',
        'Usa la prisa, el miedo, la autoridad o la amabilidad.'
      ],
      ej: 'Alguien llama diciendo que es del servicio técnico y te pide la contraseña «para arreglar un fallo».',
      chk: {
        q: '¿Qué emociones suele usar la ingeniería social?',
        o: ['Prisa, miedo, autoridad o amabilidad', 'Aburrimiento', 'Ninguna: solo usa tecnología'],
        a: 0,
        x: 'Busca que actúes sin pensar.'
      }
    },
    {
      h: 'Cómo reconocer un mensaje trampa: 5 señales',
      p: ['Antes de pinchar en nada, revisa estas cinco señales. Con una sola ya hay que desconfiar.'],
      tabla: {
        head: ['Señal', 'Qué mirar'],
        rows: [
          ['1. El remitente', '¿La dirección o el número es raro, o no es el oficial?'],
          ['2. La prisa o el miedo', '«Urgente», «hoy», «su cuenta será bloqueada»'],
          ['3. El enlace', 'Pon el dedo o el ratón encima: ¿la dirección real es la del banco?'],
          ['4. Lo que te pide', 'Contraseñas, códigos, datos de la tarjeta o un pago'],
          ['5. Cómo está escrito', 'Saludo genérico («Estimado cliente») o faltas raras']
        ]
      },
      caso: 'El SMS de Pilar tiene tres señales: no espera paquetes (remitente), pide pagar ya (prisa) y el enlace no es de Correos.',
      chk: {
        q: 'Un correo de «tu banco» te pide confirmar tu contraseña con urgencia. ¿Cuántas señales ves?',
        o: ['Al menos dos: prisa y pide la contraseña', 'Ninguna', 'Solo una: el logotipo'],
        a: 0,
        x: 'Un banco nunca pide la contraseña por correo.'
      }
    },
    {
      h: 'Qué hacer si te llega… y si ya has pinchado',
      p: [
        'Si te llega: no pinches, no contestes y no llames al número del mensaje. Entra tú mismo en la web o la app oficial, o llama al teléfono de siempre. Después, bórralo o avisa a informática.',
        'Si ya has pinchado o has dado datos: cambia la contraseña desde la web oficial, avisa enseguida al banco o a informática, pasa el antivirus y vigila tus movimientos.'
      ],
      ej: 'Es como si alguien llama a tu puerta diciendo que es del gas: no le abres; llamas tú a la compañía con el teléfono de tu factura.'
    },
    {
      h: 'Ataques a contraseñas',
      p: [
        'Fuerza bruta: probar todas las combinaciones posibles.',
        'Diccionario: probar palabras y contraseñas comunes.',
        'Por eso las contraseñas cortas o típicas caen en segundos.'
      ],
      chk: {
        q: '¿Qué contraseña cae antes en un ataque de diccionario?',
        o: ['verano2024', 'Tortuga-Lenta-Pino-47', 'Las dos igual'],
        a: 0,
        x: 'Las palabras y fechas comunes son lo primero que se prueba.'
      },
      an: {
        ic: '🔢',
        t: 'Un ataque de fuerza bruta es probar todas las combinaciones de un candado de maleta',
        x: 'Con 3 ruedas de números, alguien con paciencia acaba abriéndolo. Con 20 ruedas, no le da la vida. Por eso las contraseñas largas aguantan.',
        map: [['Fuerza bruta', 'Probar 000, 001, 002…'], ['Contraseña larga', 'Candado con muchas ruedas']]
      }
    },
    {
      h: 'Denegación de servicio (DoS)',
      p: [
        'Consiste en saturar un servicio con tantas peticiones que deja de funcionar.',
        'Si llegan desde muchos equipos a la vez se llama DDoS (distribuida).'
      ],
      ej: 'Como si mil personas llamaran a la vez a una pizzería: nadie más puede pedir.',
      chk: {
        q: 'Miles de ordenadores a la vez saturan la web de una tienda. ¿Cómo se llama?',
        o: ['DDoS: denegación de servicio distribuida', 'Phishing', 'Troyano'],
        a: 0,
        x: 'Distribuida porque llega desde muchos equipos.'
      }
    },
    {
      h: 'Interceptación y suplantación',
      p: [
        'Interceptar: alguien se coloca en medio de una comunicación para leerla o cambiarla («hombre en el medio»).',
        'Suplantar: hacerse pasar por otro, por ejemplo con un remitente falso.'
      ],
      an: {
        ic: '📮',
        t: 'Interceptar es abrir las cartas en el buzón',
        x: 'Alguien se pone entre tú y el destinatario, lee lo que mandas e incluso lo cambia antes de que llegue.',
        map: [['Interceptación', 'Un vecino que abre tu correo']]
      }
    }
  ],
  quiz: [
    {
      q: 'Tus archivos aparecen cifrados y un mensaje pide dinero. ¿Qué es?',
      o: ['Gusano', 'Ransomware', 'Spyware'],
      a: 1,
      x: 'El ransomware secuestra los archivos y pide un rescate.'
    },
    {
      q: 'Un programa gratuito para editar fotos que, además, roba tus datos es…',
      o: ['Un troyano', 'Un virus', 'Un DoS'],
      a: 0,
      x: 'Parece útil pero esconde algo dañino: es un troyano.'
    },
    {
      q: 'Recibes un SMS falso de tu banco con un enlace. ¿Cómo se llama?',
      o: ['Vishing', 'Smishing', 'Keylogger'],
      a: 1,
      x: 'Phishing por SMS se llama smishing.'
    },
    {
      q: 'Un SMS te pide pagar 1,99 € por un paquete que no esperas. ¿Qué haces?',
      o: ['No pinchar y borrarlo', 'Pagar, que es poco', 'Contestar para preguntar'],
      a: 0,
      x: 'Es un smishing típico. Si dudas, entra tú en la web oficial.'
    },
    {
      q: 'Has escrito tu contraseña en una web falsa. ¿Qué haces primero?',
      o: ['Cambiarla desde la web oficial y avisar', 'Esperar a ver si pasa algo', 'Apagar el router'],
      a: 0,
      x: 'Cuanto antes la cambies, menos tiempo tiene el atacante.'
    },
    {
      q: 'Un programa que se copia solo de un ordenador a otro por la red es un…',
      o: ['Gusano', 'Troyano', 'Keylogger'],
      a: 0,
      x: 'No necesita que nadie lo abra para extenderse.'
    }
  ],
  prac: [
    { type: 'phish' },
    {
      type: 'clas',
      t: '¿Qué tipo de malware es?',
      ins: 'Lee la descripción y elige el tipo.',
      cats: ['Virus', 'Gusano', 'Troyano', 'Ransomware', 'Keylogger'],
      items: [
        ['Se propaga solo por la red sin que nadie haga nada.', 1, 'Eso es lo propio de un gusano.'],
        ['Graba cada tecla que pulsas.', 4, 'Así roba contraseñas: es un keylogger.'],
        ['Llega como un juego gratis, pero abre una puerta al atacante.', 2, 'Aparenta ser útil: troyano.'],
        ['Se activa al abrir un documento infectado.', 0, 'Necesita un archivo anfitrión: virus.'],
        ['Bloquea los archivos y pide un pago.', 3, 'Secuestro de datos: ransomware.']
      ]
    },
    {
      type: 'ord',
      t: 'Has pinchado en un enlace trampa',
      ins: 'Pilar pinchó en el SMS falso y escribió su contraseña. Ordena lo que debe hacer.',
      items: [
        'Cerrar la página sin escribir nada más',
        'Cambiar la contraseña desde la web oficial',
        'Avisar al banco o a informática',
        'Pasar el antivirus al móvil u ordenador',
        'Vigilar los movimientos de la cuenta los próximos días'
      ]
    }
  ],
  cards: [
    ['¿Qué es un troyano?', 'Un programa que parece útil pero esconde una función dañina.'],
    ['¿Qué es el ransomware?', 'Malware que cifra tus archivos y pide un rescate.'],
    [
      'Diferencia entre virus y gusano',
      'El virus necesita que abras un archivo. El gusano se propaga solo por la red.'
    ],
    ['¿Qué es el phishing?', 'Un engaño que imita a una entidad de confianza para robar datos.'],
    ['Smishing y vishing', 'Smishing: phishing por SMS. Vishing: por llamada de voz.'],
    ['¿Qué es un ataque DDoS?', 'Saturar un servicio desde muchos equipos a la vez para que deje de funcionar.'],
    [
      '¿Qué es la ingeniería social?',
      'Manipular a las personas con prisa, miedo o autoridad para que hagan lo que no deben.'
    ],
    [
      '5 señales de un mensaje trampa',
      'Remitente raro, prisa o miedo, enlace que no es el oficial, te piden datos o pagos, y saludo genérico o faltas.'
    ],
    [
      '¿Qué hacer con un mensaje sospechoso?',
      'No pinchar ni contestar. Entrar tú en la web oficial o llamar al teléfono de siempre.'
    ]
  ],
  caso: 'El correo de Pilar'
},

/* ---------------- 4 ---------------- */
{
  id: 4,
  ud: 1,
  ses: 'S04 · S06 · S07 · S08 · S09 · S10',
  ic: 'medidor',
  t: 'Análisis y gestión de riesgos',
  res: 'Cómo se mide un riesgo en 6 pasos: qué protejo, qué puede pasar, si es probable, cuánto daño haría, calcular (P × I) y ordenar, y decidir qué hacer.',
  caso: 'La peluquería de Carmen',
  ruta: [
    '¿Qué protejo?',
    '¿Qué puede pasar?',
    '¿Es probable?',
    '¿Cuánto daño?',
    'Calcula y ordena',
    'Decide y revisa'
  ],
  scr: [
    {
      h: '¿Qué es un riesgo?',
      p: [
        'Un riesgo es algo malo que podría pasar, pero que todavía no ha pasado.',
        'Para que haya un riesgo hacen falta tres piezas: algo valioso (el activo), algo que lo amenaza (la amenaza) y un punto débil por donde puede entrar (la vulnerabilidad).'
      ],
      ej: 'Tu casa es el activo, un ladrón es la amenaza y una ventana que no cierra es la vulnerabilidad. Si arreglas la ventana, el ladrón sigue existiendo, pero tu riesgo baja.',
      chk: {
        q: 'Si arreglo el punto débil (la vulnerabilidad), ¿qué pasa con el riesgo?',
        o: ['Baja', 'Sube', 'No cambia nada'],
        a: 0,
        x: 'La amenaza sigue ahí, pero le cuesta mucho más hacer daño.'
      }
    },
    {
      h: '¿Para qué sirve medir los riesgos?',
      p: [
        'Ninguna empresa tiene tiempo ni dinero para protegerlo todo a la vez.',
        'Medir los riesgos sirve para saber qué hay que arreglar primero. A todo este trabajo se le llama gestión de riesgos.',
        'El objetivo no es que el riesgo desaparezca, porque es imposible. El objetivo es bajarlo hasta un nivel que la empresa pueda asumir.'
      ]
    },
    {
      h: 'El método en 6 pasos',
      paso: 0,
      p: [
        'Medir un riesgo siempre sigue el mismo camino. Lo verás arriba en cada pantalla:',
        '1. ¿Qué tengo que proteger?  2. ¿Qué le puede pasar?  3. ¿Es probable?  4. ¿Cuánto daño haría?  5. Calcula y ordena.  6. Decide qué hacer y revisa.',
        'Vamos a recorrerlo juntos con un ejemplo de la vida real.'
      ]
    },
    {
      h: 'Te presento la peluquería de Carmen',
      paso: 0,
      p: [
        'Carmen quiere saber qué le puede salir mal en su negocio y por dónde empezar a protegerse. Vamos a ayudarla.'
      ],
      caso: 'Carmen tiene una peluquería con dos empleadas. Usa un portátil con el programa de citas y la lista de clientas (con sus teléfonos y sus alergias a los tintes). Tiene un router con Wi-Fi, que también usan las clientas, un móvil para el WhatsApp del negocio y un disco USB donde a veces copia los datos.'
    },
    {
      h: 'Paso 1. ¿Qué tengo que proteger?',
      paso: 1,
      p: [
        'Lo primero es hacer una lista de todo lo que tiene valor para el negocio. Cada cosa de la lista es un activo. A esa lista se le llama inventario.',
        'No solo son aparatos. También son activos los datos, los programas, los servicios (como Internet) y las personas.'
      ],
      caso: 'Activos de Carmen: la lista de clientas, el programa de citas, el portátil, el router y la Wi-Fi, el móvil, el disco USB… y la propia Carmen, que es quien sabe cómo funciona todo.',
      chk: {
        q: '¿Cuál de estas cosas NO es un activo de la peluquería?',
        o: ['El tiempo que hace hoy', 'La lista de clientas', 'El router'],
        a: 0,
        x: 'Un activo es algo que tiene valor para el negocio y que hay que proteger.'
      }
    },
    {
      h: 'Paso 1. ¿Cuánto vale cada activo?',
      paso: 1,
      p: [
        'No todo vale lo mismo. Para valorar un activo hazte esta pregunta: «¿Qué pasaría si mañana lo pierdo, se estropea o lo ve quien no debe?».',
        'Se puntúa del 1 al 5: 1 es muy bajo (apenas me afecta) y 5 es crítico (no puedo trabajar o tengo un problema grave). Siempre se escribe el porqué.'
      ],
      tabla: {
        head: ['Activo de Carmen', 'Valor', '¿Por qué?'],
        rows: [
          ['Lista de clientas', '5', 'Tiene datos personales y de salud. Sin ella no sabe a quién llamar.'],
          ['Programa de citas', '4', 'Sin él no sabe quién viene hoy.'],
          ['Disco USB de copias', '4', 'Es la única copia de los datos.'],
          ['Portátil', '3', 'Se puede comprar otro. Lo valioso son los datos que guarda.'],
          ['Router y Wi-Fi', '3', 'Sin Internet no le llegan las citas por la web.']
        ]
      },
      chk: {
        q: '¿Qué suele valer más: el portátil o los datos que guarda?',
        o: ['Los datos', 'El portátil', 'Valen lo mismo'],
        a: 0,
        x: 'Un portátil se compra en una tienda. Los datos de tus clientes, no.'
      }
    },
    {
      h: 'Paso 2. ¿Qué le puede pasar?',
      paso: 2,
      p: [
        'Ahora piensa en las amenazas: todo lo que podría hacer daño a tus activos.',
        'Pueden ser personas (un ladrón, un estafador), programas dañinos (un virus), errores o accidentes (un café derramado, borrar algo sin querer) o la naturaleza (un incendio, una inundación, un apagón).'
      ],
      caso: 'Amenazas para Carmen: un virus que secuestra los archivos (se llama ransomware), el robo del portátil, un correo trampa que pide contraseñas (phishing), una avería del disco y un apagón.'
    },
    {
      h: 'Paso 2. ¿Por dónde podría entrar?',
      paso: 2,
      p: [
        'Una amenaza solo hace daño si encuentra un punto débil: la vulnerabilidad.',
        'Junta las tres piezas en una frase y tendrás un escenario de riesgo: «[la amenaza] aprovecha [la vulnerabilidad] y afecta a [el activo]».'
      ],
      caso: 'Escenario R1: un virus de secuestro entra porque el portátil lleva un año sin actualizarse y cifra la lista de clientas. Como el disco USB está siempre enchufado, también se cifra la copia.',
      chk: {
        q: 'En el escenario R1, ¿cuál es la vulnerabilidad?',
        o: ['El portátil sin actualizar y el USB siempre enchufado', 'El virus', 'La lista de clientas'],
        a: 0,
        x: 'El virus es la amenaza y la lista de clientas es el activo. El punto débil es lo que le deja entrar.'
      }
    },
    {
      h: 'Paso 3. ¿Es probable que pase?',
      paso: 3,
      p: [
        'Ahora se le pone una nota del 1 al 5 a la probabilidad: lo fácil que es que ocurra, por ejemplo, en un año.',
        'Para decidir la nota, pregúntate: ¿ha pasado antes aquí o en negocios parecidos? ¿Hay puntos débiles a la vista? ¿Está expuesto a Internet o al público? ¿Hay ya alguna protección?'
      ],
      tabla: {
        head: ['Nota', 'Probabilidad', 'Qué quiere decir'],
        rows: [
          ['1', 'Muy baja', 'Casi imposible'],
          ['2', 'Baja', 'Poco probable'],
          ['3', 'Media', 'Puede ocurrir'],
          ['4', 'Alta', 'Es probable'],
          ['5', 'Muy alta', 'Pasa a menudo']
        ]
      },
      an: {
        ic: '🌧️',
        t: 'La probabilidad es el parte del tiempo',
        x: 'El hombre del tiempo no sabe si lloverá seguro, pero dice si es poco o muy probable. Tú haces lo mismo con cada riesgo: del 1 (casi nunca) al 5 (casi seguro).',
        map: [['Probabilidad 1', 'Lluvia en agosto en Sevilla'], ['Probabilidad 5', 'Lluvia en noviembre en Galicia']]
      }
    },
    {
      h: 'Paso 3. La probabilidad de R1',
      paso: 3,
      p: [
        'No hay una nota exacta ni «la buena». Lo importante es justificarla: escribir por qué has puesto ese número.'
      ],
      caso: 'Los virus de secuestro atacan mucho a los pequeños negocios y el portátil de Carmen lleva un año sin actualizar. Probabilidad de R1: 4 (alta).',
      chk: {
        q: 'Un servidor tiene un fallo conocido y está conectado a Internet. ¿Qué probabilidad le pondrías?',
        o: ['Alta (4)', 'Muy baja (1)', 'Baja (2)'],
        a: 0,
        x: 'Tiene un punto débil conocido y está a la vista de todo Internet: es probable que lo ataquen. Es el ejemplo de la sesión S04.'
      }
    },
    {
      h: 'Paso 4. ¿Cuánto daño haría?',
      paso: 4,
      p: [
        'Ahora la nota del 1 al 5 es para el impacto: cuánto daño haría si pasara.',
        'Pregúntate: ¿cuánto dinero perdería? ¿Cuánto tiempo estaría sin poder trabajar? ¿Afecta a datos de personas, y por tanto a la ley? ¿Perdería clientes o buena fama?'
      ],
      tabla: {
        head: ['Nota', 'Impacto', 'Qué quiere decir'],
        rows: [
          ['1', 'Muy bajo', 'Efectos mínimos'],
          ['2', 'Bajo', 'Una molestia o un daño pequeño'],
          ['3', 'Medio', 'Afecta a una parte importante del trabajo'],
          ['4', 'Alto', 'Pérdidas o paradas importantes'],
          ['5', 'Crítico', 'Pone en peligro el negocio']
        ]
      },
      an: {
        ic: '🤕',
        t: 'El impacto es cuánto duele el golpe',
        x: 'No es lo mismo darse con la puerta que caerse por la escalera. El impacto mide cuánto daño haría si pasara.',
        map: [['Impacto 1', 'Un rasguño'], ['Impacto 5', 'Una pierna rota']]
      }
    },
    {
      h: 'Paso 4. El impacto de R1',
      paso: 4,
      p: [
        'Cuidado: la probabilidad y el impacto son cosas distintas. Algo puede pasar muy a menudo y hacer poco daño, o casi nunca y ser un desastre.'
      ],
      caso: 'Sin la lista de clientas y sin la copia, Carmen no sabe quién tiene cita, pierde datos de salud de sus clientas y puede tener problemas con la ley de protección de datos. Impacto de R1: 5 (crítico).',
      ej: 'Que se atasque la impresora pasa mucho (probabilidad 5), pero hace poco daño (impacto 1). Un incendio casi nunca pasa (probabilidad 1), pero sería terrible (impacto 5).'
    },
    {
      h: 'Paso 5. Multiplica: ya tienes el riesgo',
      paso: 5,
      p: [
        'Riesgo = Probabilidad × Impacto. Como cada nota va del 1 al 5, el resultado va del 1 al 25.',
        'Después mira en qué franja cae: de 1 a 4 es bajo (verde), de 5 a 9 moderado (amarillo), de 10 a 16 alto (naranja) y de 17 a 25 crítico (rojo).'
      ],
      caso: 'R1: probabilidad 4 × impacto 5 = 20. Está entre 17 y 25: riesgo crítico.',
      w: { type: 'calc', p: 4, i: 5 }
    },
    {
      h: 'Paso 5. La matriz: el mapa de colores',
      paso: 5,
      p: [
        'La matriz es una tabla que cruza la probabilidad (filas, de abajo arriba) con el impacto (columnas, de izquierda a derecha). Cada casilla tiene su resultado y su color.',
        'Sirve para ver de un vistazo qué riesgos van primero: los de la esquina roja, arriba a la derecha.'
      ],
      caso: 'Carmen ha medido cinco escenarios. Así quedan en su matriz (R1 es el virus de secuestro).',
      w: { type: 'mapa', pts: [['R1', 4, 5], ['R2', 3, 4], ['R3', 4, 3], ['R4', 3, 2], ['R5', 2, 1]] },
      an: {
        ic: '🚦',
        t: 'La matriz de riesgos es un semáforo',
        x: 'Verde: se puede seguir. Amarillo: atención. Naranja y rojo: hay que parar y actuar primero ahí.',
        map: [['Verde', 'Riesgo bajo'], ['Rojo', 'Riesgo crítico']]
      }
    },
    {
      h: 'Paso 5. Ordena: el registro de riesgos',
      paso: 5,
      p: [
        'Todos los escenarios se apuntan en una tabla llamada registro de riesgos, ordenados de mayor a menor. El de arriba es el primero que hay que atender.'
      ],
      tabla: {
        head: ['', 'Escenario', 'P', 'I', 'Riesgo'],
        rows: [
          ['R1', 'Un virus de secuestro cifra las clientas y la copia', '4', '5', '20 · Crítico'],
          ['R2', 'Roban el portátil, que no tiene contraseña', '3', '4', '12 · Alto'],
          ['R3', 'Una empleada cae en un correo trampa', '4', '3', '12 · Alto'],
          ['R4', 'Un apagón deja sin ordenador una tarde', '3', '2', '6 · Moderado'],
          ['R5', 'Se rompe el ratón', '2', '1', '2 · Bajo']
        ]
      },
      chk: {
        q: 'Un riesgo sale «bajo» pero afecta a datos de salud de clientes. ¿Lo ignoras?',
        o: [
          'No: se apunta y se revisa, porque la ley obliga a proteger esos datos',
          'Sí: si es bajo, no importa',
          'Sí, y además se borra del registro'
        ],
        a: 0,
        x: 'La puntuación ayuda a ordenar, pero un riesgo no se ignora solo porque su número sea bajo (sesión S08).'
      }
    },
    {
      h: 'Paso 6. Decide qué hacer con cada riesgo',
      paso: 6,
      p: [
        'Hay cuatro opciones. Evitar: dejar de hacer lo que provoca el riesgo. Reducir (o mitigar): poner medidas para que sea menos probable o menos grave. Transferir: pasar las consecuencias a otro, como un seguro. Aceptar: asumirlo a conciencia porque es pequeño.',
        'Un seguro no quita la obligación de proteger los datos.'
      ],
      caso: 'Carmen decide: R1, reducir (actualizar el portátil y hacer copias en un disco que se desenchufa y otra en la nube). R2, reducir (contraseña y disco cifrado). R3, reducir (aprender a reconocer correos trampa). R4 y R5, aceptar. Y además contrata un seguro (transferir).',
      ej: 'Riesgo de robo en casa: no salir nunca (evitar), poner una alarma (reducir), contratar un seguro (transferir) o asumirlo (aceptar).'
    },
    {
      h: 'Paso 6. Vuelve a medir y revisa',
      paso: 6,
      p: [
        'Después de poner las medidas se vuelve a calcular. El riesgo de antes de las medidas se llama inherente. El que queda después se llama residual.',
        'El residual nunca llega a cero. Por eso el análisis se repite cada cierto tiempo (por ejemplo, cada año) o cuando algo cambia: un programa nuevo, una empleada nueva, un ataque.'
      ],
      caso: 'R1 antes: 4 × 5 = 20 (crítico). Con el portátil actualizado y copias desenchufadas, la probabilidad baja a 2 y el impacto a 3. Ahora: 2 × 3 = 6 (moderado).',
      chk: {
        q: 'Un riesgo era 4 × 5. Después de las medidas es 2 × 3. ¿Cuánto es el riesgo residual?',
        o: ['6, moderado', '20, crítico', '0, ha desaparecido'],
        a: 0,
        x: '2 × 3 = 6. Ha bajado mucho, pero no ha desaparecido.'
      }
    },
    {
      h: 'Las medidas se llaman salvaguardas',
      p: [
        'Según lo que hacen, son preventivas (evitan el problema: una contraseña, una cerradura), detectivas (avisan de que pasa algo: una alarma, una cámara, los registros) o correctivas (arreglan o recuperan: restaurar una copia).',
        'Según cómo son, pueden ser técnicas (un antivirus), organizativas (una norma, una formación) o físicas (una puerta con llave).'
      ],
      chk: {
        q: 'Restaurar una copia de seguridad después de un virus es una medida…',
        o: ['Correctiva', 'Preventiva', 'Detectiva'],
        a: 0,
        x: 'Sirve para recuperarse cuando el problema ya ha pasado.'
      },
      an: {
        ic: '☂️',
        t: 'Las salvaguardas son el paraguas',
        x: 'No puedes evitar que llueva, pero sí mojarte menos. Cada medida rebaja la probabilidad o el daño.',
        map: [['Salvaguarda', 'Paraguas, chubasquero, botas']]
      }
    },
    {
      h: 'Defensa en profundidad',
      p: [
        'Nunca se confía en una sola medida. Se ponen varias capas de protección para que, si falla una, la siguiente frene el problema.'
      ],
      caso: 'Contra el virus de secuestro, Carmen pone varias capas: actualizaciones (una), antivirus (dos), cuidado con los correos (tres) y copias desenchufadas (cuatro). Si el virus se cuela, la copia la salva.',
      ej: 'Un castillo tiene foso, muralla, guardias y torre. No confía en una sola puerta.'
    },
    {
      h: 'Métodos y normas',
      p: [
        'Lo que has hecho se llama análisis cualitativo: usa notas o niveles (bajo, medio, alto). Es rápido y no necesita saber cuánto dinero vale cada cosa.',
        'El análisis cuantitativo usa cifras en euros. Es más preciso, pero necesita datos fiables y es más costoso.',
        'MAGERIT es la metodología española de análisis de riesgos y la norma internacional es la ISO/IEC 27005. Las dos siguen este mismo camino: activos, amenazas, valoración y tratamiento.'
      ],
      ej: 'En la sesión S04 aparece otra escala de colores con cinco niveles. Las dos sirven para aprender. En esta web usamos la de la sesión S08: bajo, moderado, alto y crítico.'
    },
    {
      h: 'Tu chuleta para medir un riesgo',
      paso: 7,
      p: [
        '1. Haz la lista de lo que vale (activos) y puntúalo.',
        '2. Escribe cada escenario: amenaza + vulnerabilidad + activo.',
        '3. Pon nota a la probabilidad (1 a 5) y 4. al impacto (1 a 5), siempre con el porqué.',
        '5. Multiplica, mira el color y ordena en el registro.',
        '6. Decide (evitar, reducir, transferir o aceptar), vuelve a medir y revisa de vez en cuando.',
        'Ahora te toca a ti: en la práctica guiada mides tú mismo los riesgos de otro negocio.'
      ]
    }
  ],
  quiz: [
    {
      q: 'Probabilidad 3 e impacto 5. ¿Qué nivel de riesgo es?',
      o: ['Moderado (9)', 'Alto (15)', 'Crítico (20)'],
      a: 1,
      x: '3 × 5 = 15. Entre 10 y 16 es alto.'
    },
    {
      q: '¿Cuál es el primer paso para medir los riesgos de una empresa?',
      o: ['Hacer la lista de activos y valorarlos', 'Comprar un antivirus', 'Contratar un seguro'],
      a: 0,
      x: 'Sin saber qué tienes y cuánto vale, no puedes saber qué proteger primero.'
    },
    {
      q: '«Un ladrón entra por una ventana que no cierra y se lleva el portátil.» ¿Qué es la ventana?',
      o: ['La vulnerabilidad', 'La amenaza', 'El activo'],
      a: 0,
      x: 'El ladrón es la amenaza, el portátil es el activo y la ventana es el punto débil.'
    },
    {
      q: 'La impresora se atasca casi cada día, pero apenas molesta. ¿Cómo la puntúas?',
      o: ['Probabilidad alta, impacto bajo', 'Probabilidad baja, impacto alto', 'Probabilidad alta, impacto alto'],
      a: 0,
      x: 'Pasa mucho (probabilidad alta), pero hace poco daño (impacto bajo).'
    },
    {
      q: 'Contratar un ciberseguro es…',
      o: ['Evitar el riesgo', 'Transferir el riesgo', 'Aceptar el riesgo'],
      a: 1,
      x: 'Pasas las consecuencias económicas a la aseguradora, pero sigues teniendo que protegerte.'
    },
    {
      q: 'El riesgo que queda después de aplicar medidas se llama…',
      o: ['Inherente', 'Residual', 'Crítico'],
      a: 1,
      x: 'Es el riesgo residual, y nunca llega a cero.'
    },
    {
      q: 'Una cámara que graba quién entra en la sala de servidores es una medida…',
      o: ['Preventiva', 'Detectiva', 'Correctiva'],
      a: 1,
      x: 'Permite detectar y saber qué ha pasado.'
    }
  ],
  prac: [
    {
      type: 'metodo',
      kick: 'Práctica guiada',
      t: 'Mide tú los riesgos de la ferretería de Luis',
      intro: [
        'Luis tiene una ferretería con tres empleados. Tiene una caja registradora, un ordenador con los pedidos y las facturas y una pequeña tienda online.',
        'Vas a medir tres riesgos de su negocio siguiendo el método: probabilidad, impacto, cálculo, decisión y riesgo residual. Al final tendrás su registro de riesgos.'
      ],
      fin: 'La tienda online da más miedo porque está en Internet, pero el disco viejo es más grave: es igual de probable que falle y el daño sería mayor. Lo que manda es la multiplicación.',
      esc: [
        {
          n: 'La tienda online sin actualizar',
          d: 'La tienda online usa una versión antigua con un fallo de seguridad conocido. Está en Internet a la vista de todo el mundo y guarda los datos de los clientes.',
          p: 4,
          pw: 'Tiene un fallo conocido y está expuesta a Internet: los atacantes buscan justo esto.',
          i: 4,
          iw: 'Pararía las ventas por Internet y dejaría a la vista datos de clientes.',
          t: [
            'Reducir: actualizar la tienda y vigilarla',
            'Aceptar: si hasta ahora no ha pasado nada, no pasará',
            'Evitar: cerrar también la tienda física'
          ],
          tx: 'Hay un arreglo sencillo (actualizar) que baja mucho la probabilidad.',
          res: [2, 4],
          rw: 'Luis ha actualizado la tienda y revisa los avisos de seguridad cada mes.'
        },
        {
          n: 'El disco viejo de las facturas',
          d: 'El ordenador de las facturas tiene un disco de hace siete años que hace ruidos raros. No hay ninguna copia. Las facturas hay que guardarlas por ley.',
          p: 4,
          pw: 'Un disco viejo que hace ruidos suele fallar pronto.',
          i: 5,
          iw: 'Perdería años de facturas que la ley obliga a guardar: un problema muy grave.',
          t: [
            'Reducir: copias de seguridad automáticas y cambiar el disco',
            'Transferir: contratar un seguro y no hacer nada más',
            'Aceptar: ya se verá cuando falle'
          ],
          tx: 'Las copias y un disco nuevo bajan tanto la probabilidad como el daño. Un seguro no recupera las facturas.',
          res: [2, 2],
          rw: 'Luis ha cambiado el disco y ahora hace una copia automática cada noche, con otra fuera de la tienda.'
        },
        {
          n: 'Los apagones en la caja',
          d: 'Una o dos veces al año, una tormenta deja la caja registradora sin luz durante una hora. En ese rato se cobra con el datáfono del banco o en efectivo.',
          p: 3,
          pw: 'Pasa una o dos veces al año: puede ocurrir.',
          i: 2,
          iw: 'Es una molestia pequeña: se sigue cobrando de otra forma.',
          t: [
            'Aceptar: es asumible; se apunta y se revisa',
            'Evitar: cerrar la tienda los días de tormenta',
            'Reducir con un sistema que cuesta más de lo que se pierde'
          ],
          tx: 'Riesgo moderado y con un daño pequeño: se acepta a conciencia, se apunta y se revisa más adelante.'
        }
      ]
    },
    { type: 'matriz' },
    {
      type: 'clas',
      t: '¿Cómo se trata este riesgo?',
      ins: 'Elige la forma de tratamiento que describe cada decisión.',
      cats: ['Evitar', 'Reducir', 'Transferir', 'Aceptar'],
      items: [
        ['Contratar un seguro contra ciberataques.', 2, 'Las pérdidas las cubre otro.'],
        ['Instalar un antivirus y formar al personal.', 1, 'Bajan la probabilidad del problema.'],
        ['Dejar de usar un programa antiguo que no tiene arreglo.', 0, 'Eliminas la actividad que causa el riesgo.'],
        ['Asumir que la impresora auxiliar puede fallar alguna vez.', 3, 'El impacto es pequeño y se acepta.'],
        ['Poner un SAI en el servidor.', 1, 'Reduce el daño de un corte de luz.'],
        [
          'Encargar las copias a una empresa externa con contrato de garantías.',
          2,
          'Parte de la responsabilidad pasa al proveedor.'
        ]
      ]
    }
  ],
  cards: [
    [
      '¿Qué tres piezas forman un riesgo?',
      'Un activo (lo que vale), una amenaza (lo que puede dañarlo) y una vulnerabilidad (el punto débil).'
    ],
    [
      'Los 6 pasos para medir un riesgo',
      'Qué protejo, qué puede pasar, si es probable, cuánto daño haría, calcular y ordenar, y decidir y revisar.'
    ],
    [
      '¿Qué es un inventario de activos?',
      'La lista de todo lo que tiene valor para la empresa, con su valoración del 1 al 5.'
    ],
    ['¿Cómo se escribe un escenario de riesgo?', '«Amenaza» aprovecha «vulnerabilidad» y afecta a «activo».'],
    ['Fórmula del riesgo (curso)', 'Riesgo = Probabilidad × Impacto, con valores de 1 a 5.'],
    ['Niveles del riesgo (1 a 25)', '1-4 bajo, 5-9 moderado, 10-16 alto, 17-25 crítico.'],
    [
      '¿Qué es el registro de riesgos?',
      'La tabla con todos los escenarios, su puntuación y lo que se decide, ordenada de mayor a menor.'
    ],
    ['Las 4 formas de tratar un riesgo', 'Evitar, reducir, transferir y aceptar.'],
    ['Riesgo inherente', 'El riesgo antes de aplicar medidas.'],
    ['Riesgo residual', 'El riesgo que queda después de aplicar medidas. Nunca es cero.'],
    ['Tipos de salvaguarda por función', 'Preventivas, detectivas y correctivas.'],
    ['Cualitativo o cuantitativo', 'Cualitativo: con niveles o notas. Cuantitativo: con cifras en euros.'],
    ['¿Qué es MAGERIT?', 'La metodología española de análisis y gestión de riesgos.'],
    ['Defensa en profundidad', 'Varias capas de protección: si falla una, actúa la siguiente.']
  ]
},

/* ---------------- 5 ---------------- */
{
  id: 5,
  ud: 1,
  ses: 'S11 · S12 · S17 · S34',
  ic: 'documento',
  t: 'Normas y control de acceso',
  res: 'Política, norma, procedimiento y guía. Identificarse, autenticarse y recibir autorización. Mínimo privilegio.',
  scr: [
    {
      h: 'Los documentos de seguridad',
      p: [
        'Política: la idea general de la dirección. Dice qué se quiere proteger y por qué.',
        'Norma: regla obligatoria y concreta.',
        'Procedimiento: los pasos exactos para hacer algo.',
        'Guía: consejos recomendados, no obligatorios.'
      ],
      ej: 'Política: «protegemos los datos de clientes». Norma: «contraseñas de 12 caracteres». Procedimiento: «cómo dar de alta a un usuario, paso a paso». Guía: «trucos para recordar contraseñas».',
      caso: 'Rosa dirige una gestoría con seis personas. Ha escrito una política («protegemos los datos de nuestros clientes») y de ahí salen normas como «nadie comparte su contraseña».',
      chk: {
        q: '«Las contraseñas deben tener 12 caracteres o más.» ¿Qué tipo de documento es?',
        o: ['Una norma: es obligatoria y concreta', 'Una política', 'Una guía'],
        a: 0,
        x: 'La política es la idea general; la norma, la regla concreta que hay que cumplir.'
      }
    },
    {
      h: 'Tres pasos para entrar',
      p: [
        'Identificación: dices quién eres (tu nombre de usuario).',
        'Autenticación: lo demuestras (tu contraseña o tu huella).',
        'Autorización: el sistema decide qué puedes hacer.'
      ],
      ej: 'En un hotel: das tu nombre, enseñas el DNI y te dan la llave solo de tu habitación.',
      caso: 'Juan entra a trabajar en la gestoría. Escribe su usuario «juan.lopez» (se identifica), pone su contraseña y el código del móvil (se autentica) y el sistema le deja abrir solo las carpetas de su puesto (autorización).',
      chk: {
        q: 'Escribir tu nombre de usuario es…',
        o: ['Identificarte', 'Autenticarte', 'Autorizarte'],
        a: 0,
        x: 'Dices quién eres. La contraseña es la prueba (autenticación).'
      },
      an: {
        ic: '🏨',
        t: 'Identificar, autenticar y autorizar es llegar a un hotel',
        x: 'Dices tu nombre en recepción (identificar), enseñas el DNI (autenticar) y te dan la llave de tu habitación y no de otra (autorizar).',
        map: [
          ['Identificar', 'Decir tu nombre'],
          ['Autenticar', 'Enseñar el DNI'],
          ['Autorizar', 'Llave solo de tu habitación']
        ]
      }
    },
    {
      h: 'Mínimo privilegio',
      p: [
        'Cada persona tiene solo los permisos que necesita para su trabajo. Ni uno más.',
        'Si su cuenta cae en malas manos, el daño es menor.'
      ],
      ej: 'La persona de limpieza tiene llave de las oficinas, pero no de la caja fuerte.',
      caso: 'Juan lleva las nóminas. Necesita la carpeta de nóminas, pero no la de contabilidad ni los contratos de otros clientes.',
      chk: {
        q: 'Un becario pide permisos de administrador «por si acaso». ¿Qué principio dice que no?',
        o: ['Mínimo privilegio', 'Disponibilidad', 'Denegación de servicio'],
        a: 0,
        x: 'Solo los permisos que necesita para su trabajo.'
      },
      an: {
        ic: '🗝️',
        t: 'El mínimo privilegio es el llavero de cada empleado',
        x: 'Cada persona lleva solo las llaves de las puertas que necesita abrir para su trabajo. Nadie lleva la llave maestra «por si acaso».',
        map: [['Mínimo privilegio', 'Solo las llaves necesarias']]
      }
    },
    {
      h: 'Otros principios útiles',
      p: [
        'Necesidad de conocer: solo ves la información que necesitas.',
        'Separación de funciones: quien pide un pago no es quien lo aprueba.',
        'Denegación por defecto: todo está prohibido salvo lo que se permite expresamente.'
      ],
      chk: {
        q: 'Juan prepara las nóminas, pero las aprueba Rosa. ¿Qué principio se aplica?',
        o: ['Separación de funciones', 'Necesidad de conocer', 'Denegación por defecto'],
        a: 0,
        x: 'Así nadie puede hacer y aprobar un pago él solo.'
      }
    },
    {
      h: 'Modelos de control de acceso',
      p: [
        'DAC (discrecional): el dueño del archivo decide con quién lo comparte.',
        'MAC (obligatorio): el sistema decide según niveles de clasificación, como «secreto».',
        'RBAC (por roles): los permisos van ligados al puesto, no a la persona.'
      ],
      ej: 'Compartir una carpeta de Google Drive con quien tú quieras es DAC.',
      chk: {
        q: 'En la gestoría, todos los de «Nóminas» tienen los mismos permisos, sea quien sea. ¿Qué modelo es?',
        o: ['Por roles (RBAC)', 'Discrecional (DAC)', 'Obligatorio (MAC)'],
        a: 0,
        x: 'Los permisos van ligados al puesto.'
      },
      an: {
        ic: '🎫',
        t: 'Los modelos de acceso son tipos de entrada',
        x: 'DAC: el dueño de la fiesta decide a quién invita. MAC: la entrada depende del nivel de seguridad, como una zona VIP. RBAC: entras según tu puesto, como el personal con pulsera de «staff».',
        map: [['DAC', 'El anfitrión invita'], ['MAC', 'Zona VIP por nivel'], ['RBAC', 'Pulsera de staff']]
      }
    },
    {
      h: 'El ciclo de vida de una cuenta',
      p: [
        'Alta: se crea cuando alguien entra, con los permisos de su puesto.',
        'Modificación: se ajusta si cambia de puesto (y se quitan permisos viejos).',
        'Baja: se desactiva el mismo día que la persona se va.'
      ],
      caso: 'Cuando Juan se vaya de la gestoría, su cuenta se desactiva su último día de trabajo, no «cuando alguien se acuerde».',
      an: {
        ic: '🔑',
        t: 'El ciclo de vida de una cuenta es la llave de un piso de alquiler',
        x: 'Se entrega al entrar, se revisa quién la tiene y se recoge al irse. Una cuenta de un exempleado sin borrar es una llave que nadie recogió.',
        map: [['Alta', 'Entregar la llave'], ['Baja', 'Recoger la llave al irse']]
      }
    },
    {
      h: 'Dar de alta a alguien, paso a paso',
      p: [
        '1. Recursos humanos avisa de la incorporación y del puesto.',
        '2. Informática crea la cuenta personal (nunca compartida) con los permisos del rol, ni uno más.',
        '3. La persona pone su contraseña y activa el doble factor el primer día.',
        '4. Se le explican las normas y firma que las conoce.',
        '5. Queda apuntado quién pidió el alta, quién la hizo y cuándo.'
      ],
      caso: 'Así se hizo con Juan: cuenta «juan.lopez», rol «Nóminas», doble factor activado y las normas firmadas el primer día.'
    },
    {
      h: 'Revisar y auditar',
      p: [
        'Hay que revisar los permisos cada cierto tiempo.',
        'Es habitual encontrar cuentas de personas que ya no están o permisos acumulados de puestos anteriores.'
      ],
      chk: {
        q: 'En una revisión aparece la cuenta de alguien que se fue hace un año. ¿Qué se hace?',
        o: [
          'Desactivarla y averiguar por qué seguía activa',
          'Dejarla por si vuelve',
          'Cambiarle la contraseña y ya está'
        ],
        a: 0,
        x: 'Una cuenta olvidada es una puerta abierta.'
      }
    }
  ],
  quiz: [
    {
      q: 'Escribir tu contraseña al iniciar sesión es…',
      o: ['Identificación', 'Autenticación', 'Autorización'],
      a: 1,
      x: 'Con la contraseña demuestras que eres tú: autenticación.'
    },
    {
      q: 'Los permisos se asignan según el puesto (contable, comercial…). ¿Qué modelo es?',
      o: ['DAC', 'MAC', 'RBAC'],
      a: 2,
      x: 'RBAC significa control de acceso basado en roles.'
    },
    {
      q: 'Un trabajador se jubila. ¿Cuándo debe desactivarse su cuenta?',
      o: ['Al mes siguiente', 'El mismo día que se va', 'Nunca, por si vuelve'],
      a: 1,
      x: 'Las cuentas sin dueño son una puerta abierta.'
    },
    {
      q: 'Alguien cambia de departamento. ¿Qué se hace con sus permisos antiguos?',
      o: ['Se quitan y se dan solo los del puesto nuevo', 'Se mantienen y se suman los nuevos', 'Nada'],
      a: 0,
      x: 'Si no, los permisos se van acumulando.'
    },
    {
      q: '¿Cuándo se desactiva la cuenta de alguien que deja la empresa?',
      o: ['El mismo día que se va', 'Al mes siguiente', 'Nunca, por si vuelve'],
      a: 0,
      x: 'Desde ese momento ya no necesita entrar.'
    },
    {
      q: 'Todo está prohibido salvo lo que se permite expresamente. ¿Qué principio es?',
      o: ['Denegación por defecto', 'Mínimo privilegio', 'No repudio'],
      a: 0,
      x: 'Primero se cierra todo y luego se abre solo lo necesario.'
    }
  ],
  prac: [
    {
      type: 'clas',
      t: '¿Qué tipo de documento es?',
      ins: 'Elige si cada frase es política, norma, procedimiento o guía.',
      cats: ['Política', 'Norma', 'Procedimiento', 'Guía'],
      items: [
        [
          'La empresa se compromete a proteger la información de sus clientes.',
          0,
          'Es una declaración general de la dirección.'
        ],
        ['Las contraseñas tendrán al menos 12 caracteres.', 1, 'Es una regla concreta y obligatoria.'],
        ['Paso 1: abre la consola. Paso 2: crea el usuario. Paso 3: asigna el grupo.', 2, 'Son pasos detallados.'],
        ['Te recomendamos usar una frase fácil de recordar como contraseña.', 3, 'Es un consejo, no una obligación.'],
        ['Está prohibido instalar programas sin autorización.', 1, 'Regla concreta de obligado cumplimiento.'],
        ['Cómo restaurar una copia de seguridad: instrucciones.', 2, 'Explica cómo hacerlo paso a paso.']
      ]
    },
    {
      type: 'ord',
      t: 'Ordena los pasos para entrar',
      ins: 'Toca los pasos en el orden en que ocurren.',
      items: [
        'Identificación: escribo mi usuario',
        'Autenticación: escribo mi contraseña',
        'Autorización: el sistema me deja abrir mis carpetas'
      ]
    }
  ],
  cards: [
    ['Política de seguridad', 'Documento general de la dirección: qué se protege y por qué.'],
    ['Norma frente a guía', 'La norma es obligatoria. La guía es solo una recomendación.'],
    ['Identificación, autenticación, autorización', 'Decir quién eres, demostrarlo y saber qué puedes hacer.'],
    ['Principio de mínimo privilegio', 'Solo los permisos necesarios para el trabajo.'],
    ['Separación de funciones', 'Las tareas críticas no dependen de una sola persona.'],
    ['DAC, MAC y RBAC', 'DAC: decide el dueño. MAC: decide el sistema por niveles. RBAC: por roles o puestos.'],
    [
      '¿Cómo se da de alta a un usuario?',
      'Aviso de RR. HH., cuenta personal con permisos del rol, doble factor, normas firmadas y registro de quién la creó.'
    ]
  ],
  caso: 'La gestoría de Rosa'
},

/* ---------------- 6 ---------------- */
{
  id: 6,
  ud: 1,
  ses: 'S13',
  ic: 'llave',
  t: 'Contraseñas y autenticación',
  res: 'Contraseñas largas y únicas, gestor de contraseñas y doble factor. Algo que sabes, que tienes o que eres.',
  scr: [
    {
      h: 'Los errores más comunes',
      p: [
        'Contraseñas cortas o típicas: «123456», «password», el nombre del perro.',
        'Usar la misma en todas partes.',
        'Apuntarla en un pósit o compartirla con un compañero.'
      ],
      caso: 'Antonio usaba «antonio1969» para todo: el correo, el banco y la tienda online. Su nombre y su año de nacimiento: lo primero que probaría un atacante.',
      chk: {
        q: '¿Qué es lo más peligroso de usar la misma contraseña en todo?',
        o: ['Que si la roban en un sitio, entran en todos', 'Que se olvida antes', 'Nada'],
        a: 0,
        x: 'Una sola fuga abre todas tus puertas.'
      },
      an: {
        ic: '🗝️',
        t: 'Una contraseña débil es dejar la llave debajo del felpudo',
        x: 'Es el primer sitio donde mira cualquier ladrón. «123456» o tu fecha de nacimiento son ese felpudo.',
        map: [['Contraseña típica', 'Llave bajo el felpudo']]
      }
    },
    {
      h: 'Cómo hacer una buena contraseña',
      p: [
        'Larga: mejor 12 caracteres o más. La longitud es lo que más ayuda.',
        'Única: una distinta para cada servicio.',
        'Sin datos personales como tu fecha de nacimiento.'
      ],
      ej: 'Una frase como «MiGato-Come-3-Sardinas!» es larga y fácil de recordar.',
      chk: {
        q: '¿Qué hace más fuerte a una contraseña?',
        o: ['Que sea larga', 'Que tenga tu fecha de nacimiento', 'Que sea corta pero rara'],
        a: 0,
        x: 'La longitud es lo que más cuesta adivinar.'
      }
    },
    {
      h: 'Crea una contraseña fuerte en 3 pasos',
      p: [
        '1. Piensa en una frase que puedas imaginar, con 4 palabras que no vayan juntas: «tortuga, bicicleta, limón, nube».',
        '2. Únelas con guiones y pon alguna mayúscula: «Tortuga-Bicicleta-Limón-Nube».',
        '3. Añade un número que no sea tu fecha: «Tortuga-Bicicleta-Limón-Nube-47».',
        'Ya tienes 31 caracteres, fáciles de recordar y muy difíciles de adivinar. Usa una distinta para cada servicio importante.'
      ],
      caso: 'Antonio crea así la contraseña maestra de su gestor: una imagen absurda que no se le olvida.',
      chk: {
        q: '¿Cuál de estas sigue el método?',
        o: ['Pino-Sartén-Domingo-Rojo-82', 'Antonio1969!', 'qwerty123'],
        a: 0,
        x: 'Cuatro palabras sin relación, unidas, con un número que no es personal.'
      }
    },
    {
      h: 'Gestor de contraseñas',
      p: [
        'Es una caja fuerte digital que guarda todas tus contraseñas.',
        'Solo tienes que recordar una contraseña maestra, que debe ser muy buena.',
        'Además, crea contraseñas largas y aleatorias por ti.'
      ],
      caso: 'Antonio instala un gestor de contraseñas. Ahora solo recuerda una frase larga, y el gestor crea y rellena las demás por él.'
    },
    {
      h: 'Doble factor (MFA)',
      p: [
        'Combina dos o más tipos de prueba diferentes:',
        'Algo que sabes: contraseña, PIN.',
        'Algo que tienes: el móvil, una tarjeta, una llave USB.',
        'Algo que eres: huella, cara, voz.'
      ],
      ej: 'Sacar dinero del cajero ya es doble factor: tarjeta (tienes) y PIN (sabes).',
      chk: {
        q: 'Contraseña y huella dactilar. ¿Es doble factor?',
        o: ['Sí: algo que sabes y algo que eres', 'No: son lo mismo', 'Solo si son dos contraseñas'],
        a: 0,
        x: 'Son dos tipos de prueba distintos.'
      },
      an: {
        ic: '🏧',
        t: 'El doble factor es el cajero automático',
        x: 'Para sacar dinero necesitas la tarjeta (algo que tienes) y el PIN (algo que sabes). Si te roban solo una de las dos, no sacan nada.',
        map: [['Contraseña', 'PIN'], ['Código del móvil', 'Tarjeta']]
      }
    },
    {
      h: 'Métodos de doble factor',
      p: [
        'Código por SMS: mejor que nada, pero se puede interceptar.',
        'App autenticadora en el móvil: más segura.',
        'Llave física de seguridad: la más resistente al phishing.'
      ],
      chk: {
        q: '¿Qué método de doble factor resiste mejor el phishing?',
        o: ['Una llave física de seguridad', 'Un código por SMS', 'Una segunda contraseña'],
        a: 0,
        x: 'La llave solo funciona en la web verdadera.'
      }
    },
    {
      h: 'Activa el doble factor, paso a paso',
      p: [
        'Casi todos los servicios (correo, banco, redes sociales) siguen pasos parecidos:',
        '1. Entra en «Ajustes» o «Seguridad» de tu cuenta.',
        '2. Busca «Verificación en dos pasos» o «Doble factor».',
        '3. Elige el método: mejor una app autenticadora que el SMS.',
        '4. Escanea el código QR con la app del móvil y escribe el número que te da.',
        '5. Guarda los códigos de recuperación en un sitio seguro (en papel, fuera del ordenador).'
      ],
      caso: 'Antonio lo activa en su correo. Ahora, aunque alguien adivinara su contraseña, le faltaría su móvil.'
    },
    {
      h: 'Certificados y biometría',
      p: [
        'El certificado digital acredita tu identidad en Internet, por ejemplo en trámites con Hacienda.',
        'La biometría usa rasgos del cuerpo: huella, cara. Cómoda, pero no se puede cambiar si se roba.'
      ],
      an: {
        ic: '🪪',
        t: 'El certificado digital es el DNI de internet',
        x: 'Igual que el DNI demuestra quién eres en una ventanilla, el certificado lo demuestra en una web oficial.',
        map: [['Certificado digital', 'DNI en internet'], ['Biometría', 'Tu cara en la foto del DNI']]
      }
    },
    {
      h: 'Cómo roban credenciales',
      p: [
        'Fuerza bruta y diccionario: probar muchas contraseñas.',
        'Credential stuffing: probar en otras webs contraseñas robadas de una web.',
        'Phishing y keyloggers: engañarte o espiar lo que tecleas.'
      ],
      ej: 'Si usas la misma contraseña en todo y roban la de una tienda online, pueden entrar en tu correo.',
      chk: {
        q: 'Roban las contraseñas de una tienda online y las prueban en tu correo. ¿Cómo se llama?',
        o: ['Credential stuffing (relleno de credenciales)', 'Fuerza bruta', 'Ransomware'],
        a: 0,
        x: 'Por eso cada servicio necesita su propia contraseña.'
      }
    }
  ],
  quiz: [
    {
      q: '¿Qué hace más fuerte una contraseña?',
      o: ['Que sea corta y con un símbolo', 'Que sea larga y única', 'Que incluya tu fecha de nacimiento'],
      a: 1,
      x: 'La longitud y no repetirla son lo más importante.'
    },
    {
      q: 'La huella dactilar es un factor de tipo…',
      o: ['Algo que sabes', 'Algo que tienes', 'Algo que eres'],
      a: 2,
      x: 'Es un rasgo de tu cuerpo.'
    },
    {
      q: 'Roban contraseñas de una web y las prueban en otras. Esto es…',
      o: ['Credential stuffing', 'Fuerza bruta', 'Ransomware'],
      a: 0,
      x: 'Por eso cada servicio debe tener una contraseña distinta.'
    },
    {
      q: '¿Qué contraseña es mejor?',
      o: ['Nube-Cartera-Faro-Melón-35', 'Antonio1969', 'P@ss1'],
      a: 0,
      x: 'Larga, sin datos personales y fácil de recordar.'
    },
    {
      q: '¿Para qué sirven los códigos de recuperación del doble factor?',
      o: ['Para entrar si pierdes el móvil', 'Para cambiar la contraseña de otros', 'Para nada'],
      a: 0,
      x: 'Guárdalos fuera del ordenador.'
    },
    {
      q: 'Un gestor de contraseñas…',
      o: [
        'Guarda tus contraseñas cifradas y solo te pide recordar una',
        'Es inseguro porque lo tiene todo',
        'Sirve solo para empresas'
      ],
      a: 0,
      x: 'Es la forma más práctica de tener una contraseña distinta en cada sitio.'
    }
  ],
  prac: [
    { type: 'pass' },
    {
      type: 'clas',
      t: '¿Qué tipo de factor es?',
      ins: 'Clasifica cada prueba de identidad.',
      cats: ['Algo que sabes', 'Algo que tienes', 'Algo que eres'],
      items: [
        ['El PIN de la tarjeta', 0, 'Lo recuerdas: lo sabes.'],
        ['Tu huella dactilar', 2, 'Es parte de ti.'],
        ['El móvil con la app autenticadora', 1, 'Es un objeto que tienes.'],
        ['El reconocimiento de tu cara', 2, 'Rasgo físico.'],
        ['Una llave USB de seguridad', 1, 'Objeto físico.'],
        ['La respuesta a «¿Nombre de tu primer colegio?»', 0, 'Es un dato que sabes.']
      ]
    },
    {
      type: 'ord',
      t: 'Activa el doble factor',
      ins: 'Ordena los pasos para activar la verificación en dos pasos en tu correo.',
      items: [
        'Entrar en «Ajustes» o «Seguridad» de la cuenta',
        'Buscar «Verificación en dos pasos»',
        'Elegir la app autenticadora',
        'Escanear el código QR con el móvil y escribir el número',
        'Guardar los códigos de recuperación en papel'
      ]
    }
  ],
  cards: [
    ['Las tres claves de una buena contraseña', 'Larga, única para cada servicio y sin datos personales.'],
    [
      '¿Qué es un gestor de contraseñas?',
      'Una caja fuerte digital que guarda tus contraseñas bajo una contraseña maestra.'
    ],
    ['¿Qué es MFA o doble factor?', 'Usar dos o más tipos de prueba distintos para entrar.'],
    ['Los tres tipos de factor', 'Algo que sabes, algo que tienes y algo que eres.'],
    ['Ataque de diccionario', 'Probar palabras y contraseñas habituales hasta acertar.'],
    ['Credential stuffing', 'Probar en otras webs contraseñas robadas de una.'],
    [
      'Contraseña fuerte en 3 pasos',
      '4 palabras sin relación, unidas con guiones y con alguna mayúscula, más un número que no sea personal.'
    ],
    [
      '¿Dónde se activa el doble factor?',
      'En «Ajustes» o «Seguridad» de la cuenta: «Verificación en dos pasos». Mejor con app que por SMS.'
    ]
  ],
  caso: 'Las contraseñas de Antonio'
},

/* ---------------- 7 ---------------- */
{
  id: 7,
  ud: 1,
  ses: 'S13 (ampliación)',
  ic: 'boveda',
  t: 'Gestores de contraseñas',
  caso: 'La libreta de Pilar',
  ruta: [
    'Ver el problema',
    'Conocer el gestor',
    'Crear la llave maestra',
    'Guardar y generar',
    'Ordenar y buscar',
    'Añadir el segundo candado'
  ],
  res: 'Un gestor de contraseñas es una caja fuerte cifrada para todas tus claves. Solo tienes que recordar una: la contraseña maestra, larga, única y secreta. El gestor crea contraseñas largas y distintas para cada sitio, las ordena en carpetas y las encuentra con el buscador. Protege la bóveda con un segundo factor (MFA) y mira siempre la dirección de la web antes de escribir nada.',
  scr: [
    {
      h: 'Demasiadas contraseñas para una sola cabeza',
      paso: 1,
      p: [
        'Hoy casi todo pide contraseña: el correo, el banco, la tienda online, la plataforma del curso, las redes sociales… Una persona normal tiene entre 30 y 100 cuentas.',
        'Nadie puede recordar 50 contraseñas largas y distintas. Por eso mucha gente acaba usando la misma en todas partes o apuntándolas en un papel.'
      ],
      caso: 'Pilar tiene 58 años y trabaja en una gestoría. Tiene 32 cuentas. En casi todas usa «pilar66», y las que no recuerda las apunta en un pósit pegado debajo del teclado. En este tema vamos a ordenar su libreta, paso a paso.',
      chk: {
        q: '¿Por qué Pilar usa siempre la misma contraseña?',
        o: [
          'Porque es imposible recordar muchas contraseñas distintas y largas',
          'Porque así es más seguro',
          'Porque los bancos se lo exigen'
        ],
        a: 0,
        x: 'Es lo normal: la memoria no da para tanto. La solución no es esforzarse más, sino usar una herramienta: el gestor de contraseñas.'
      }
    },
    {
      h: 'Las contraseñas que se adivinan en segundos',
      paso: 1,
      p: [
        'Los delincuentes no adivinan a mano: usan programas que prueban millones de contraseñas por segundo, empezando por las más usadas.',
        'Una contraseña débil es corta, típica o lleva datos tuyos: tu nombre, tu año de nacimiento, el nombre de tu perro o tu ciudad.'
      ],
      tabla: {
        head: ['Contraseña', 'Por qué es mala'],
        rows: [
          ['123456', 'Es la más usada del mundo. Es lo primero que se prueba.'],
          ['password', 'Significa «contraseña» en inglés. Está en todas las listas.'],
          ['maria123', 'Un nombre y unos números seguidos: muy previsible.'],
          ['admin', 'Es la que traen muchos aparatos de fábrica.'],
          ['Casa2025', 'Una palabra común con un año. Parece fuerte, pero no lo es.']
        ]
      },
      ej: '«pilar66» tiene su nombre y su año de nacimiento. Cualquiera que vea su Facebook podría adivinarla.',
      chk: {
        q: '¿Cuál de estas contraseñas es la más débil?',
        o: ['Casa2025', 'Una frase larga de cuatro palabras al azar', 'Una de 20 caracteres creada por un generador'],
        a: 0,
        x: 'Casa2025 es una palabra común con un año: los programas de ataque la prueban enseguida.'
      }
    },
    {
      h: 'Repetir contraseña: el efecto dominó',
      paso: 1,
      p: [
        'Si usas la misma contraseña en todas partes, basta con que roben una web para que caigan todas tus cuentas.',
        'A esto se le llama «relleno de credenciales»: los delincuentes prueban tu correo y tu contraseña robados en muchas otras webs, de forma automática.'
      ],
      tabla: {
        head: ['Paso', 'Qué ocurre'],
        rows: [
          ['1', 'Pilar usa «pilar66» en una tienda de manualidades, en su correo y en su banco.'],
          ['2', 'Roban los datos de la tienda de manualidades. Pilar no hizo nada mal.'],
          ['3', 'Los delincuentes obtienen su correo y su contraseña.'],
          ['4', 'Un programa los prueba en cientos de webs: correo, bancos, redes sociales…'],
          ['5', 'Entran en su correo, y desde ahí pueden cambiar las contraseñas de todo lo demás.']
        ]
      },
      chk: {
        q: 'Roban la contraseña de una web donde Pilar compró una vez. ¿Qué cuentas están en peligro?',
        o: ['Todas en las que usa esa misma contraseña', 'Solo la de esa web', 'Ninguna, porque fue culpa de la web'],
        a: 0,
        x: 'Por eso cada cuenta necesita una contraseña distinta: si cae una, las demás siguen a salvo.'
      }
    },
    {
      h: 'Dónde NO hay que guardar las contraseñas',
      paso: 1,
      p: ['Apuntarlas no es malo en sí. Lo malo es dejarlas donde otra persona o un programa las puede leer.'],
      tabla: {
        head: ['Sitio', 'Problema'],
        rows: [
          ['Pósit en la pantalla o debajo del teclado', 'Lo ve cualquiera que pase por la mesa.'],
          [
            'Documento de texto «contraseñas.docx»',
            'Si entra un virus o alguien usa tu ordenador, lo lee todo de golpe.'
          ],
          [
            'Mensajes de WhatsApp o correos',
            'Quedan copiadas en el móvil, en la nube y en el aparato de la otra persona.'
          ],
          ['Hoja de cálculo sin cifrar', 'Es igual que un documento de texto, pero ordenado para el ladrón.'],
          ['Compartirlas con compañeros', 'Ya no sabes quién la tiene ni quién hizo qué con tu cuenta.']
        ]
      },
      caso: 'El pósit de Pilar lo ven el repartidor, la señora de la limpieza y cualquier cliente que se acerque a su mesa.',
      chk: {
        q: 'Un compañero te pide la contraseña del correo de la oficina por WhatsApp. ¿Qué haces?',
        o: [
          'No se la mando: que pida a informática su propio acceso',
          'Se la mando y después borro el mensaje',
          'Se la mando partida en dos mensajes'
        ],
        a: 0,
        x: 'Las contraseñas no se comparten. Aunque borres el mensaje, puede quedar copiado en su móvil o en la nube.'
      },
      an: {
        ic: '📒',
        t: 'Guardar contraseñas en un pósit es colgar las llaves en la puerta',
        x: 'Las tienes a mano, sí, pero cualquiera que pase también.',
        map: [['Pósit en la pantalla', 'Llaves colgadas fuera'], ['Gestor', 'Llaves en una caja fuerte']]
      }
    },
    {
      h: 'Qué es un gestor de contraseñas',
      paso: 2,
      p: [
        'Un gestor de contraseñas es un programa que guarda todas tus contraseñas dentro de una caja fuerte digital, llamada «bóveda».',
        'La bóveda está cifrada: por dentro todo está revuelto y solo se puede leer con una llave, tu contraseña maestra.',
        'Además te ayuda: crea contraseñas fuertes, las rellena por ti en la web correcta y las ordena.'
      ],
      tabla: {
        head: ['Gestor', 'Cómo es'],
        rows: [
          ['Bitwarden', 'Gratuito y de código abierto. Sincroniza en el móvil y el ordenador.'],
          ['1Password', 'De pago. Muy cómodo, pensado para familias y empresas.'],
          ['KeePassXC', 'Gratuito. Guarda la bóveda en un archivo de tu ordenador, sin nube.']
        ]
      },
      ej: 'Es como un llavero con una sola llave maestra: en vez de llevar 30 llaves sueltas, llevas una que abre la caja donde están las otras 29.',
      chk: {
        q: '¿Cuántas contraseñas tiene que recordar quien usa un gestor?',
        o: ['Solo una: la contraseña maestra', 'Todas, por si el gestor falla', 'Ninguna'],
        a: 0,
        x: 'Solo la maestra. Por eso tiene que ser muy buena y no puede apuntarse en cualquier sitio.'
      }
    },
    {
      h: 'Cómo funciona la bóveda',
      paso: 2,
      p: [
        'Todo el trabajo de cifrar y descifrar lo hace el gestor en tu propio aparato. Así funciona, en seis pasos:'
      ],
      tabla: {
        head: ['Paso', 'Qué pasa'],
        rows: [
          ['1', 'Creas tu cuenta y eliges una contraseña maestra.'],
          ['2', 'Con ella, el gestor fabrica la llave que cifra la bóveda.'],
          ['3', 'Guardas tus contraseñas dentro de la bóveda.'],
          ['4', 'Todo se guarda cifrado: si alguien copia la bóveda, solo ve letras revueltas.'],
          ['5', 'Cuando la necesitas, la desbloqueas con la contraseña maestra.'],
          ['6', 'Al terminar, la bóveda se bloquea otra vez sola.']
        ]
      },
      caso: 'Pilar instala un gestor en el ordenador de la oficina y en su móvil. Las dos copias de la bóveda están cifradas.',
      chk: {
        q: 'Un ladrón copia el archivo de la bóveda de Pilar. ¿Qué ve?',
        o: ['Letras revueltas, porque está cifrada', 'Todas sus contraseñas', 'Solo los nombres de las webs'],
        a: 0,
        x: 'Sin la contraseña maestra la bóveda no se puede leer. Por eso la maestra tiene que ser larga y única.'
      },
      an: {
        ic: '🏦',
        t: 'La bóveda es la caja de seguridad del banco',
        x: 'Guardas dentro todo lo valioso y solo tú tienes la llave. El banco guarda la caja, pero no puede abrirla.',
        map: [['Bóveda', 'Caja de seguridad'], ['Contraseña maestra', 'La llave de la caja']]
      }
    },
    {
      h: 'Iniciar sesión y desbloquear no es lo mismo',
      paso: 2,
      p: [
        'Iniciar sesión es entrar en tu cuenta del gestor en un aparato nuevo: pones tu correo, la contraseña maestra y, si lo tienes, el segundo factor.',
        'Desbloquear es abrir la bóveda en un aparato donde ya habías entrado. Solo te pide la contraseña maestra, o la huella si la has activado.',
        'Cuando la bóveda se bloquea, las contraseñas vuelven a quedar cifradas aunque el ordenador siga encendido.'
      ],
      ej: 'Es como tu casa: la primera vez te dan las llaves en la inmobiliaria (iniciar sesión). Después, cada día, solo abres la puerta (desbloquear).',
      chk: {
        q: 'Pilar vuelve del café y su gestor le pide la contraseña maestra. ¿Qué está haciendo?',
        o: ['Desbloquear la bóveda', 'Crear una cuenta nueva', 'Cambiar de gestor'],
        a: 0,
        x: 'La bóveda se bloqueó sola mientras no estaba. Es una protección: nadie puede verla si se acerca a su mesa.'
      }
    },
    {
      h: 'Cifrar no es lo mismo que esconder',
      paso: 2,
      p: [
        'Cifrar es revolver la información con una llave secreta. Sin esa llave, no se puede volver atrás.',
        'Codificar es solo cambiar el formato, como pasar un texto a otro alfabeto. Cualquiera que conozca el formato lo puede leer. No protege nada.',
        'Si alguna vez roban los datos de un gestor, lo que pase depende de lo bien que esté hecho el programa y de lo buena que sea tu contraseña maestra.'
      ],
      ej: 'Codificar es escribir en Braille: quien sepa Braille lo lee. Cifrar es meterlo en una caja con candado: hace falta la llave.',
      chk: {
        q: '¿Qué protege de verdad tus contraseñas dentro de la bóveda?',
        o: [
          'El cifrado y una contraseña maestra fuerte',
          'Esconder el archivo en una carpeta rara',
          'Ponerle un nombre aburrido al archivo'
        ],
        a: 0,
        x: 'Esconder no sirve. Lo que protege es el cifrado, y el cifrado es tan fuerte como la contraseña maestra.'
      }
    },
    {
      h: 'La contraseña maestra: la llave de todo',
      paso: 3,
      p: [
        'Es la única que tienes que recordar, así que tiene que ser excelente:',
        'Larga: 15 caracteres o más. Única: no la usas en ningún otro sitio. Sin datos tuyos: ni nombres, ni fechas, ni tu ciudad. Secreta: no se la dices a nadie.',
        'Lo más fácil es una frase de contraseña: cuatro o cinco palabras al azar unidas con guiones. Es larga, fuerte y se recuerda bien.'
      ],
      tabla: {
        head: ['Ejemplo', 'Valoración'],
        rows: [
          ['Perro123', 'Muy débil: corta, una palabra común y números seguidos.'],
          ['Pilar1966', 'Muy débil: nombre y año de nacimiento.'],
          ['Ventana-Río-Cobre-Planeta', 'Fuerte: cuatro palabras al azar, larga y fácil de recordar.']
        ]
      },
      caso: 'Pilar se imagina una escena absurda con cuatro palabras al azar y las une con guiones. Le resulta fácil recordarla porque es una imagen divertida.',
      chk: {
        q: 'Los ejemplos de este tema, como «Ventana-Río-Cobre-Planeta», ¿se pueden usar como contraseña maestra?',
        o: ['No: están publicados, invéntate la tuya', 'Sí, porque son fuertes', 'Sí, si le añades un 1 al final'],
        a: 0,
        x: 'Una contraseña que aparece en un libro o una web ya no es secreta. Usa la idea, no el ejemplo.'
      }
    },
    {
      h: 'Si olvidas la maestra…',
      paso: 3,
      p: [
        'Muchos gestores no pueden recuperar la contraseña maestra, porque ni la propia empresa la conoce. Si la olvidas, puedes perder la bóveda entera.',
        'Por eso, al principio, escríbela en un papel y guárdalo en casa, en un lugar seguro, no en la oficina ni en la cartera. Cuando la sepas de memoria, puedes destruir el papel.',
        'Algunos gestores dan un código o kit de recuperación: imprímelo y guárdalo junto a tus documentos importantes.'
      ],
      ej: 'Es como la llave de la caja fuerte de un banco: si la pierdes, el banco no tiene copia.',
      chk: {
        q: '¿Dónde guarda Pilar el papel con su contraseña maestra mientras se la aprende?',
        o: [
          'En casa, en un sitio seguro, lejos del ordenador',
          'En un pósit en la pantalla',
          'En una nota del móvil llamada «maestra»'
        ],
        a: 0,
        x: 'En casa y lejos del aparato. Así, si alguien roba el ordenador o el móvil, no encuentra también la llave.'
      }
    },
    {
      h: 'Guardar tu primera contraseña',
      paso: 4,
      p: [
        'Cada contraseña guardada se llama «elemento» o «credencial». Tiene cuatro datos:',
        'Nombre (para reconocerla), usuario o correo, contraseña y la dirección web donde se usa.',
        'La dirección web es importante: el gestor solo rellenará la contraseña en esa web, y no en una copia falsa.'
      ],
      tabla: {
        head: ['Campo', 'Ejemplo de prácticas'],
        rows: [
          ['Nombre', 'Correo de pruebas'],
          ['Usuario', 'alumno01@ejemplo.test'],
          ['Contraseña', 'La crea el generador'],
          ['Dirección web', 'https://ejemplo.test']
        ]
      },
      caso: 'Pilar guarda primero su correo de trabajo. A partir de ahora ya no lo tiene que recordar: el gestor lo rellena por ella.',
      chk: {
        q: '¿Para qué sirve guardar la dirección web junto a la contraseña?',
        o: [
          'Para que el gestor solo la rellene en la web correcta',
          'Para que la contraseña sea más larga',
          'No sirve para nada'
        ],
        a: 0,
        x: 'Así el gestor no la escribe en una web falsa con un nombre parecido. Es una ayuda extra contra el phishing.'
      }
    },
    {
      h: 'El generador: contraseñas que nadie adivina',
      paso: 4,
      p: [
        'El gestor tiene un generador que crea contraseñas al azar. Tú eliges la longitud y qué tipo de caracteres lleva: mayúsculas, minúsculas, números y símbolos.',
        'Lo recomendable es 20 caracteres con todo activado. No tienes que recordarla: se queda guardada en la bóveda.',
        'Ejemplo de lo que crea: «r7#Kp!2vXq@9mL$e4Wz&». Nadie la adivinaría, ni tú tampoco, y no hace falta.'
      ],
      ej: 'Es como tirar los dados 20 veces: el resultado no tiene nada que ver contigo, y por eso nadie lo puede adivinar.',
      chk: {
        q: '¿Qué contraseña es mejor para la tienda online?',
        o: [
          'Una de 20 caracteres creada por el generador',
          'La misma que la del correo, que es muy buena',
          'Tienda2025!'
        ],
        a: 0,
        x: 'Una contraseña generada, distinta para cada sitio. Como el gestor la recuerda, da igual que sea imposible de memorizar.'
      }
    },
    {
      h: 'Ordenar con carpetas y encontrar con el buscador',
      paso: 5,
      p: [
        'Con muchas cuentas, conviene ordenar. Los gestores permiten crear carpetas: Correo, Compras, Estudios, Redes sociales, Nube…',
        'Y si no te acuerdas de dónde está algo, el buscador lo encuentra en un segundo: escribe una parte del nombre, como «tienda».',
        'Para ver una contraseña, el gestor la muestra tapada con puntos. Puedes mostrarla, ocultarla o copiarla sin que nadie la vea en la pantalla.'
      ],
      caso: 'Pilar crea cinco carpetas. Ahora, cuando su jefa le pregunta por la cuenta de la tienda de material, la encuentra escribiendo «tienda» en el buscador.',
      chk: {
        q: 'Necesitas pegar la contraseña de la tienda y hay alguien a tu lado. ¿Qué haces?',
        o: [
          'Uso el botón «Copiar», sin mostrarla en pantalla',
          'Pulso «Mostrar» y la leo en voz alta',
          'La apunto en un papel para escribirla'
        ],
        a: 0,
        x: 'Copiar y pegar evita que se vea en la pantalla. Muchos gestores borran después el portapapeles solos.'
      }
    },
    {
      h: 'El gestor también te protege del engaño',
      paso: 5,
      p: [
        'Si un correo falso te lleva a «bancco-seguro.com» en vez de a tu banco, el gestor no rellena la contraseña, porque la dirección no coincide con la guardada.',
        'Esa es una pista de que algo va mal. Pero no confíes a ciegas: mira tú también la dirección antes de escribir nada.'
      ],
      ej: 'Es como un perro que no ladra a los de casa: si ladra, mira quién hay en la puerta.',
      chk: {
        q: 'Entras en la web del banco y el gestor no rellena tu contraseña. ¿Qué haces?',
        o: [
          'Desconfío y miro bien la dirección de la web',
          'Copio la contraseña a mano y la pego',
          'Desactivo el gestor, que está fallando'
        ],
        a: 0,
        x: 'Puede ser una web falsa. Mira la dirección letra a letra antes de escribir nada.'
      }
    },
    {
      h: 'El segundo candado: MFA',
      paso: 6,
      p: [
        'MFA significa autenticación de varios factores. Además de la contraseña, el gestor te pide una segunda prueba de que eres tú.',
        'Así, aunque alguien descubra tu contraseña maestra, no puede entrar sin el segundo factor.'
      ],
      tabla: {
        head: ['Factor', 'Ejemplo', 'Seguridad'],
        rows: [
          ['Algo que sabes', 'La contraseña maestra', 'Es la base'],
          ['Algo que tienes: SMS', 'Un código que llega al móvil', 'Mejor que nada, pero es el más débil'],
          ['Algo que tienes: app', 'Un código que cambia cada 30 segundos en una app de autenticación', 'Buena'],
          ['Algo que tienes: llave o passkey', 'Una llave USB o tu móvil confirma que eres tú', 'La mejor'],
          ['Algo que eres', 'Tu huella o tu cara', 'Cómoda para desbloquear el aparato']
        ]
      },
      caso: 'Pilar activa una app de autenticación en su móvil. Ahora, para entrar en su gestor desde otro ordenador, necesita su contraseña maestra y el código del móvil.',
      chk: {
        q: 'Alguien descubre la contraseña maestra de Pilar. ¿Puede entrar en su bóveda desde su casa?',
        o: ['No, porque le falta el código de su móvil', 'Sí, porque tiene la contraseña', 'Sí, si espera un día'],
        a: 0,
        x: 'El segundo factor está en el móvil de Pilar. Sin él, la contraseña sola no basta.'
      },
      an: {
        ic: '🔐',
        t: 'El MFA es una puerta con cerradura y cerrojo',
        x: 'Aunque alguien copie la llave de la cerradura, el cerrojo de dentro sigue cerrado.',
        map: [['Contraseña maestra', 'Cerradura'], ['Segundo factor', 'Cerrojo']]
      }
    },
    {
      h: 'Las tres reglas para quedarte',
      paso: 7,
      p: [
        'Primera: protege tu contraseña maestra. Larga, única, sin datos personales y sin compartir.',
        'Segunda: activa el MFA, mejor con app o llave que con SMS.',
        'Tercera: no confíes a ciegas. Mira la dirección de la web antes de escribir tus datos.',
        'En la práctica vas a crear tu propia bóveda de prácticas y a superar el reto de las cinco cuentas. Solo con datos inventados: nunca tus contraseñas reales.'
      ],
      caso: 'Un mes después, Pilar ha quitado el pósit, tiene 32 contraseñas distintas que no conoce de memoria y solo recuerda una frase. Duerme más tranquila.'
    }
  ],
  quiz: [
    {
      q: '¿Qué es un gestor de contraseñas?',
      o: [
        'Una caja fuerte digital cifrada que guarda tus contraseñas',
        'Un antivirus para el navegador',
        'Una lista de contraseñas en un documento de texto'
      ],
      a: 0,
      x: 'Guarda todas tus contraseñas cifradas en una bóveda que solo se abre con tu contraseña maestra.'
    },
    {
      q: '¿Cuál es la mejor contraseña maestra?',
      o: [
        'Una frase inventada de cuatro o cinco palabras al azar unidas con guiones',
        'Tu nombre y tu año de nacimiento',
        'La misma que usas en el correo'
      ],
      a: 0,
      x: 'Larga, única y sin datos personales. Una frase de palabras al azar se recuerda bien y es muy difícil de adivinar.'
    },
    {
      q: 'Roban los datos de una tienda online donde usabas la misma contraseña que en el correo. ¿Qué pasa?',
      o: [
        'Pueden entrar también en tu correo',
        'Nada, porque son webs distintas',
        'Solo pierdes los puntos de la tienda'
      ],
      a: 0,
      x: 'Es el relleno de credenciales: prueban la contraseña robada en otras webs. Por eso cada cuenta lleva la suya.'
    },
    {
      q: '¿Qué diferencia hay entre iniciar sesión y desbloquear la bóveda?',
      o: [
        'Iniciar sesión es entrar en un aparato nuevo; desbloquear es abrir la bóveda en un aparato donde ya entraste',
        'Son exactamente lo mismo',
        'Desbloquear borra las contraseñas'
      ],
      a: 0,
      x: 'Al iniciar sesión pones correo, maestra y segundo factor. Para desbloquear basta la maestra o la huella.'
    },
    {
      q: '¿Qué tipo de MFA es el más débil?',
      o: ['El código por SMS', 'La llave de seguridad o passkey', 'La app de autenticación'],
      a: 0,
      x: 'El SMS es mejor que nada, pero los mensajes se pueden desviar. La app y, sobre todo, la llave o passkey son más seguras.'
    },
    {
      q: '¿Qué ajustes recomienda el tema para el generador?',
      o: [
        '20 caracteres con mayúsculas, minúsculas, números y símbolos',
        '8 caracteres solo con números',
        '12 letras minúsculas'
      ],
      a: 0,
      x: 'Cuanto más larga y variada, más difícil de adivinar. No importa que no la recuerdes: la guarda el gestor.'
    },
    {
      q: 'El gestor no rellena tu contraseña en lo que parece la web de tu banco. ¿Qué significa?',
      o: [
        'Que puede ser una web falsa: mira bien la dirección',
        'Que el gestor está roto',
        'Que tienes que cambiar la contraseña del banco ya mismo'
      ],
      a: 0,
      x: 'El gestor solo rellena en la dirección guardada. Si no lo hace, comprueba la dirección antes de escribir nada.'
    },
    {
      q: '¿Qué pasa si olvidas la contraseña maestra?',
      o: [
        'Puede que pierdas la bóveda, porque muchas veces no se puede recuperar',
        'La empresa te la manda por correo',
        'Se cambia sola al día siguiente'
      ],
      a: 0,
      x: 'Muchos gestores no la conocen y no la pueden recuperar. Guarda una copia en papel en casa mientras te la aprendes.'
    }
  ],
  prac: [
    {
      type: 'boveda',
      t: 'Tu bóveda de prácticas y el reto de las cinco cuentas',
      ins: 'Crea una bóveda de prácticas, guarda cinco cuentas inventadas, ordénalas, búscalas y activa el MFA. Todo pasa dentro de esta página: no se envía nada a ningún sitio. Usa solo datos inventados, nunca tus contraseñas reales.'
    },
    {
      type: 'clas',
      t: '¿Buena idea o mala idea?',
      ins: 'Decide si cada costumbre protege tus contraseñas o las pone en peligro.',
      cats: ['Buena idea', 'Mala idea'],
      items: [
        [
          'Guardar las contraseñas en un gestor con una maestra larga',
          0,
          'La bóveda está cifrada y solo se abre con tu maestra.'
        ],
        ['Usar la misma contraseña en el correo y en el banco', 1, 'Si roban una, caen las dos.'],
        ['Activar el MFA con una app de autenticación', 0, 'Aunque roben la maestra, falta el código del móvil.'],
        ['Apuntar las contraseñas en «claves.docx» en el escritorio', 1, 'Un documento sin cifrar se lee de golpe.'],
        [
          'Crear las contraseñas con el generador, de 20 caracteres',
          0,
          'Son largas, al azar y distintas para cada sitio.'
        ],
        ['Mandar una contraseña a un compañero por WhatsApp', 1, 'Queda copiada en su móvil y en la nube.'],
        ['Usar «Pilar1966» como contraseña maestra', 1, 'Nombre y año: se adivina enseguida.'],
        [
          'Mirar la dirección de la web aunque el gestor rellene los datos',
          0,
          'No hay que confiar a ciegas, ni siquiera en el gestor.'
        ]
      ]
    }
  ],
  cards: [
    [
      '¿Qué es un gestor de contraseñas?',
      'Un programa que guarda tus contraseñas cifradas en una bóveda, que solo se abre con tu contraseña maestra.'
    ],
    ['¿Qué es la bóveda?', 'La caja fuerte digital del gestor, donde están todas tus contraseñas cifradas.'],
    [
      '¿Cómo debe ser la contraseña maestra?',
      'Larga (15 o más), única, sin datos personales y secreta. Mejor una frase de palabras al azar.'
    ],
    [
      '¿Qué es el relleno de credenciales?',
      'Probar en muchas webs un correo y una contraseña robados en otra. Funciona si repites contraseña.'
    ],
    [
      '¿Para qué sirve el generador?',
      'Para crear contraseñas largas, al azar y distintas para cada cuenta. Recomendado: 20 caracteres con todo.'
    ],
    [
      'Iniciar sesión frente a desbloquear',
      'Iniciar sesión: entrar en un aparato nuevo. Desbloquear: abrir la bóveda donde ya habías entrado.'
    ],
    [
      'Cifrar frente a codificar',
      'Cifrar necesita una llave secreta para leerlo. Codificar es solo cambiar el formato y no protege.'
    ],
    [
      '¿Qué MFA es mejor?',
      'Llave de seguridad o passkey, después la app de autenticación. El SMS es el más débil.'
    ],
    [
      '¿Qué pasa si olvidas la maestra?',
      'Puede que no se pueda recuperar. Guarda una copia en papel en casa mientras te la aprendes.'
    ],
    ['Las tres reglas del gestor', 'Protege la maestra, activa el MFA y mira siempre la dirección de la web.']
  ]
},

/* ---------------- 8 ---------------- */
{
  id: 8,
  ud: 1,
  ses: 'S14',
  ic: 'candado',
  t: 'Cifrado de la información',
  res: 'Simétrico (una llave), asimétrico (pública y privada), hash (huella) y firma digital.',
  scr: [
    {
      h: 'Qué es cifrar',
      p: [
        'Cifrar es transformar la información para que sea ilegible sin la clave.',
        'Descifrar es volver a hacerla legible con la clave correcta.'
      ],
      ej: 'Como escribir una carta en un código secreto que solo tu amigo sabe leer.',
      caso: 'Lucía es enfermera y lleva informes en su portátil. Si se lo roban en el tren, quiere que nadie pueda leerlos. Para eso sirve cifrar.',
      chk: {
        q: 'Si alguien roba un disco cifrado y no tiene la clave…',
        o: ['Solo ve datos ilegibles', 'Puede leerlo todo', 'El disco explota'],
        a: 0,
        x: 'Sin la clave, el contenido no tiene sentido.'
      }
    },
    {
      h: 'Cifrado simétrico',
      p: [
        'Usa la misma llave para cerrar y para abrir.',
        'Es muy rápido. Ejemplo: AES.',
        'El problema: cómo le das la llave a la otra persona sin que la vean.'
      ],
      ej: 'Una caja con candado de la que tú y tu hermano tenéis copia de la misma llave.',
      chk: {
        q: 'En el cifrado simétrico…',
        o: ['Se usa la misma llave para cerrar y abrir', 'Hay una llave pública y otra privada', 'No hay llave'],
        a: 0,
        x: 'El reto es pasar esa llave a la otra persona de forma segura.'
      }
    },
    {
      h: 'Cifrado asimétrico',
      p: [
        'Usa dos claves: una pública, que puede tener cualquiera, y una privada, que solo tienes tú.',
        'Lo que se cierra con la pública solo se abre con la privada. Ejemplo: RSA.'
      ],
      ej: 'Un buzón: cualquiera puede echar cartas (clave pública), pero solo tú tienes la llave para abrirlo (clave privada).',
      chk: {
        q: 'Quieres que cualquiera pueda enviarte algo cifrado que solo tú puedas abrir. ¿Qué das a todo el mundo?',
        o: ['Tu clave pública', 'Tu clave privada', 'Tu contraseña'],
        a: 0,
        x: 'La privada no se comparte nunca.'
      }
    },
    {
      h: 'Los dos juntos',
      p: [
        'En la práctica se combinan: el asimétrico sirve para acordar una llave de forma segura y el simétrico para cifrar todo lo demás, rápido.',
        'Así funciona el candado de las webs con https.'
      ],
      an: {
        ic: '📦',
        t: 'Simétrico y asimétrico juntos son un paquete con candado',
        x: 'Con el buzón (asimétrico) te envío la llave de un candado. Después usamos ese candado (simétrico), que es mucho más rápido, para todo lo demás.',
        map: [['Asimétrico', 'Enviar la llave por el buzón seguro'], ['Simétrico', 'Usar el candado compartido']]
      }
    },
    {
      h: 'Simétrico, asimétrico y hash de un vistazo',
      p: ['Tres herramientas distintas para tres trabajos distintos.'],
      tabla: {
        head: ['', 'Llaves', 'Para qué sirve', 'Ejemplo'],
        rows: [
          ['Simétrico', 'Una, la misma para cerrar y abrir', 'Cifrar mucha información, rápido', 'AES, BitLocker'],
          ['Asimétrico', 'Dos: pública y privada', 'Acordar llaves y firmar', 'RSA, certificado digital'],
          ['Hash', 'Ninguna: no se puede descifrar', 'Comprobar que nada ha cambiado', 'SHA-256']
        ]
      }
    },
    {
      h: 'Hash: la huella digital',
      p: [
        'Un hash es un resumen único de un archivo o texto.',
        'Si cambia una sola letra, el hash cambia por completo. Y no se puede volver atrás.',
        'Sirve para comprobar la integridad y para guardar contraseñas de forma segura.'
      ],
      chk: {
        q: 'Cambias una coma en un documento. ¿Qué pasa con su hash?',
        o: ['Cambia por completo', 'Sigue igual', 'Cambia solo un poco'],
        a: 0,
        x: 'Por eso sirve para detectar cualquier cambio.'
      },
      an: {
        ic: '☝️',
        t: 'El hash es la huella dactilar del archivo',
        x: 'Una huella identifica a una persona, pero con la huella no puedes fabricar a la persona. Si el archivo cambia una coma, la huella cambia.',
        map: [['Hash', 'Huella dactilar'], ['Archivo modificado', 'Otra huella distinta']]
      }
    },
    {
      h: 'Firma digital',
      p: [
        'Se calcula el hash del documento y se cifra con la clave privada de quien firma.',
        'Garantiza autenticidad (quién firmó), integridad (no se cambió) y no repudio (no puede negarlo).'
      ],
      chk: {
        q: 'La firma digital garantiza…',
        o: [
          'Quién firmó, que no se cambió y que no lo puede negar',
          'Solo que el documento es bonito',
          'Que nadie lo puede leer'
        ],
        a: 0,
        x: 'Autenticidad, integridad y no repudio.'
      },
      an: {
        ic: '✍️',
        t: 'La firma digital es el lacre de las cartas antiguas',
        x: 'El sello de lacre decía quién enviaba la carta y si alguien la había abierto por el camino.',
        map: [['Firma digital', 'Sello de lacre'], ['Firma rota', 'Carta manipulada']]
      }
    },
    {
      h: 'Cifrado en la vida real',
      p: [
        'Disco: BitLocker en Windows protege los datos si roban el portátil.',
        'Comunicaciones: https y el candado del navegador.',
        'Copias de seguridad y móviles: también conviene cifrarlos.'
      ],
      caso: 'Lucía activa BitLocker en su portátil de Windows. Si se lo roban, quien lo encuentre no podrá leer los informes.'
    },
    {
      h: 'Cómo saber si una web cifra lo que envías',
      p: [
        '1. Mira la barra de direcciones: debe empezar por «https://» y mostrar un candado.',
        '2. Si pone «No seguro», no escribas contraseñas ni datos de la tarjeta.',
        '3. Ojo: el candado dice que la conexión va cifrada, no que la web sea de fiar. Una web falsa también puede tener candado.'
      ],
      chk: {
        q: 'Una web tiene candado. ¿Significa que es de fiar?',
        o: ['No: solo que la conexión va cifrada', 'Sí, siempre', 'Sí, si es de color verde'],
        a: 0,
        x: 'Comprueba también que la dirección sea la oficial.'
      },
      an: {
        ic: '🚚',
        t: 'HTTPS es un furgón blindado',
        x: 'Lo que envías viaja dentro de un furgón cerrado. El candado del navegador te dice que el furgón está cerrado, pero no si el destino es de fiar.',
        map: [['HTTPS', 'Furgón blindado'], ['HTTP', 'Camioneta con la puerta abierta']]
      }
    },
    {
      h: 'Cuidado con las claves',
      p: [
        'Si pierdes la clave, pierdes los datos. Si te la roban, se pierde la protección.',
        'Las claves deben guardarse bien, con copia de recuperación y acceso limitado.'
      ],
      caso: 'BitLocker le da a Lucía una clave de recuperación. La guarda impresa en casa: si la pierde y falla algo, los informes se pierden también.'
    }
  ],
  quiz: [
    {
      q: 'En el cifrado asimétrico, ¿qué clave compartes con todo el mundo?',
      o: ['La privada', 'La pública', 'Ninguna'],
      a: 1,
      x: 'La pública se comparte. La privada nunca.'
    },
    {
      q: 'Cambias una coma de un documento. ¿Qué le pasa a su hash?',
      o: ['No cambia', 'Cambia un poco', 'Cambia por completo'],
      a: 2,
      x: 'Cualquier cambio produce un hash totalmente distinto.'
    },
    {
      q: 'El cifrado con una misma llave para cerrar y abrir es…',
      o: ['Simétrico', 'Asimétrico', 'Un hash'],
      a: 0,
      x: 'Simétrico: una sola llave compartida.'
    },
    {
      q: 'Para comprobar que un archivo descargado no ha cambiado se usa…',
      o: ['Su hash', 'Su clave privada', 'Un antivirus'],
      a: 0,
      x: 'Se compara su huella con la que publica el autor.'
    },
    {
      q: 'BitLocker sirve para…',
      o: ['Cifrar el disco del portátil', 'Navegar más rápido', 'Hacer copias de seguridad'],
      a: 0,
      x: 'Protege los datos si roban el equipo.'
    },
    {
      q: '¿Qué pasa si pierdes la clave de un disco cifrado y no tienes la de recuperación?',
      o: ['Pierdes los datos', 'Microsoft te la devuelve siempre', 'Nada'],
      a: 0,
      x: 'Por eso hay que guardar la clave de recuperación.'
    }
  ],
  prac: [
    { type: 'cesar' },
    {
      type: 'clas',
      t: 'Simétrico, asimétrico o hash',
      ins: 'Clasifica cada descripción.',
      cats: ['Simétrico', 'Asimétrico', 'Hash'],
      items: [
        ['Una sola llave para cifrar y descifrar.', 0, 'Simétrico.'],
        ['Una clave pública y una privada.', 1, 'Asimétrico.'],
        ['Resumen que no se puede revertir.', 2, 'Hash.'],
        ['AES', 0, 'Algoritmo simétrico.'],
        ['RSA', 1, 'Algoritmo asimétrico.'],
        ['Comprobar que un archivo descargado no ha sido modificado.', 2, 'Se compara su hash.']
      ]
    }
  ],
  cards: [
    ['¿Qué es cifrar?', 'Hacer ilegible la información para quien no tiene la clave.'],
    ['Cifrado simétrico', 'Una misma llave para cifrar y descifrar. Ejemplo: AES.'],
    ['Cifrado asimétrico', 'Clave pública para cifrar y privada para descifrar. Ejemplo: RSA.'],
    ['¿Qué es un hash?', 'Una huella única de los datos. No se puede revertir.'],
    ['¿Qué garantiza la firma digital?', 'Autenticidad, integridad y no repudio.'],
    ['¿Qué es BitLocker?', 'El cifrado de disco de Windows.'],
    [
      '¿Cómo sé si una web va cifrada?',
      'Empieza por https:// y tiene candado. Pero el candado no garantiza que la web sea de fiar.'
    ]
  ],
  caso: 'El portátil de Lucía'
},

/* ---------------- 9 ---------------- */
{
  id: 9,
  ud: 1,
  ses: 'S15 · S35',
  ic: 'edificio',
  t: 'Seguridad física',
  res: 'Proteger lo que se puede tocar: accesos, electricidad (SAI), clima, incendios y soportes.',
  scr: [
    {
      h: 'Lo que se puede tocar',
      p: [
        'La seguridad física protege equipos, instalaciones y soportes frente a robos, accidentes y desastres.',
        'Si alguien se lleva el servidor, da igual lo buena que sea la contraseña.'
      ],
      caso: 'En una oficina de una planta 2, la sala del servidor está junto a la recepción. Vamos a recorrerla con ojos de vigilante.',
      an: {
        ic: '🧱',
        t: 'La seguridad física es la muralla del castillo',
        x: 'Da igual lo buenas que sean las contraseñas si alguien entra y se lleva el ordenador bajo el brazo.',
        map: [['Seguridad física', 'Muralla y puertas']]
      }
    },
    {
      h: 'Amenazas físicas y ambientales',
      p: ['Incendio, inundación, robo, sabotaje.', 'Cortes de luz y subidas de tensión.', 'Calor, humedad y polvo.'],
      chk: {
        q: 'Una subida de tensión en una tormenta es una amenaza…',
        o: ['Física o ambiental', 'Lógica', 'De ingeniería social'],
        a: 0,
        x: 'Afecta a los aparatos a través de la electricidad.'
      }
    },
    {
      h: 'Controlar quién entra',
      p: [
        'Tarjetas, cerraduras, registro de visitas, sala de servidores cerrada con llave.',
        'Ojo con el «tailgating»: colarse detrás de alguien que abre la puerta.'
      ],
      ej: 'Sujetar la puerta a un desconocido por amabilidad puede dejar pasar a un intruso.',
      caso: 'Por la mañana, un mensajero entra detrás de un empleado que abre con su tarjeta. Nadie le pregunta. Eso es tailgating.',
      chk: {
        q: 'Alguien sin tarjeta te pide que le sujetes la puerta. ¿Qué haces?',
        o: ['Le acompañas a recepción para que se registre', 'Le dejas pasar por educación', 'Le das tu tarjeta'],
        a: 0,
        x: 'Amable, pero cada persona entra con su acceso o registrada.'
      }
    },
    {
      h: 'Proteger equipos y soportes',
      p: [
        'Bloquear la pantalla al levantarse (en Windows: tecla Windows + L).',
        'Mesa limpia: no dejar papeles con datos a la vista.',
        'Destruir bien discos y papeles antes de tirarlos.'
      ],
      chk: {
        q: 'Te levantas a por un café. ¿Qué haces con el ordenador?',
        o: ['Bloquear la pantalla con Windows + L', 'Dejarlo abierto, vuelves enseguida', 'Apagarlo de golpe'],
        a: 0,
        x: 'Un segundo y nadie puede usar tu sesión.'
      }
    },
    {
      h: 'Revisa tu puesto en un minuto',
      p: ['Antes de irte a casa (o a comer), repasa esta lista:'],
      tabla: {
        head: ['Comprueba', 'Por qué'],
        rows: [
          ['La pantalla está bloqueada o apagada', 'Nadie puede usar tu sesión'],
          ['No hay papeles con datos a la vista', 'Mesa limpia: nadie los lee ni se los lleva'],
          ['No hay contraseñas apuntadas', 'Un pósit lo ve cualquiera'],
          ['Los USB y discos están guardados', 'Se pierden o se roban con facilidad'],
          ['El portátil está guardado o con candado', 'Es lo primero que se llevan'],
          ['Lo impreso está recogido', 'En la impresora lo coge cualquiera']
        ]
      },
      chk: {
        q: '¿Qué falla en un puesto con un pósit con la clave y la pantalla abierta?',
        o: ['Dos cosas: contraseña a la vista y sesión abierta', 'Nada', 'Solo que hay un pósit'],
        a: 0,
        x: 'Cualquiera podría entrar con tu usuario.'
      }
    },
    {
      h: 'Electricidad: el SAI',
      p: [
        'El SAI (sistema de alimentación ininterrumpida) es una batería que mantiene el equipo encendido unos minutos si se va la luz.',
        'Da tiempo a guardar y apagar bien. También protege de picos de tensión.'
      ],
      chk: {
        q: '¿Para qué sirve un SAI?',
        o: [
          'Mantiene el equipo encendido unos minutos si se va la luz',
          'Enfría el servidor',
          'Hace copias de seguridad'
        ],
        a: 0,
        x: 'Da tiempo a guardar y apagar bien.'
      },
      an: {
        ic: '🔋',
        t: 'El SAI es la linterna de emergencia',
        x: 'Cuando se va la luz, te da unos minutos para guardar el trabajo y apagar con calma.',
        map: [['SAI', 'Linterna o luces de emergencia']]
      }
    },
    {
      h: 'Clima e incendios',
      p: [
        'Los servidores necesitan temperatura y humedad controladas.',
        'Detectores de humo y extintores adecuados: de CO2 para equipos eléctricos, nunca agua.'
      ],
      chk: {
        q: '¿Qué extintor se pone junto a los equipos informáticos?',
        o: ['De CO2', 'De agua', 'De arena'],
        a: 0,
        x: 'El agua conduce la electricidad y estropea los equipos.'
      }
    },
    {
      h: 'Protección por capas',
      p: [
        'Perímetro, edificio, planta, sala y armario. Cada capa añade una barrera.',
        'Y revisar periódicamente que todo sigue funcionando.'
      ],
      an: {
        ic: '🧅',
        t: 'La protección por capas es una cebolla',
        x: 'Edificio, planta, sala, armario y equipo: para llegar al centro hay que pasar todas las capas.',
        map: [['Capas físicas', 'Capas de la cebolla']]
      }
    }
  ],
  quiz: [
    {
      q: '¿Para qué sirve un SAI?',
      o: ['Para enfriar el servidor', 'Para dar electricidad unos minutos si se va la luz', 'Para cifrar datos'],
      a: 1,
      x: 'Da tiempo a apagar de forma ordenada.'
    },
    {
      q: 'Alguien sin tarjeta entra detrás de ti al edificio. ¿Cómo se llama?',
      o: ['Phishing', 'Tailgating', 'Hardening'],
      a: 1,
      x: 'Colarse detrás de otra persona se llama tailgating.'
    },
    {
      q: '¿Qué extintor es adecuado en una sala de ordenadores?',
      o: ['De agua', 'De CO2', 'Cualquiera'],
      a: 1,
      x: 'El agua conduce la electricidad y daña los equipos.'
    },
    {
      q: 'Tirar un disco duro viejo a la basura sin más es…',
      o: ['Un riesgo: se pueden recuperar los datos', 'Lo correcto', 'Lo que dice la ley'],
      a: 0,
      x: 'Hay que destruirlo o borrarlo de forma segura.'
    },
    {
      q: 'Colarse detrás de alguien que abre una puerta se llama…',
      o: ['Tailgating', 'Phishing', 'Hardening'],
      a: 0,
      x: 'Es una forma de entrar sin acceso propio.'
    },
    {
      q: 'La seguridad física por capas es…',
      o: ['Perímetro, edificio, planta, sala y armario', 'Poner tres antivirus', 'Tener tres contraseñas'],
      a: 0,
      x: 'Cada capa añade una barrera.'
    }
  ],
  prac: [
    {
      type: 'clas',
      t: '¿Buena o mala práctica?',
      ins: 'Decide si cada hábito mejora o empeora la seguridad física.',
      cats: ['Buena práctica', 'Mala práctica'],
      items: [
        ['Bloquear la pantalla al ir a por un café.', 0, 'Nadie puede usar tu sesión.'],
        ['Dejar la puerta de la sala de servidores abierta para que corra el aire.', 1, 'Cualquiera puede entrar.'],
        ['Tirar a la papelera un disco duro viejo sin borrarlo.', 1, 'Los datos se pueden recuperar.'],
        ['Registrar a las visitas en recepción.', 0, 'Se sabe quién ha entrado.'],
        ['Apuntar la contraseña en un pósit en el monitor.', 1, 'Cualquiera que pase la ve.'],
        ['Conectar el servidor a un SAI.', 0, 'Protege de cortes de luz.']
      ]
    }
  ],
  cards: [
    ['¿Qué es un SAI?', 'Una batería que mantiene los equipos encendidos si se va la luz.'],
    ['¿Qué es el tailgating?', 'Colarse en un edificio detrás de alguien autorizado.'],
    ['Política de mesa limpia', 'No dejar papeles ni soportes con datos a la vista.'],
    ['Atajo para bloquear la pantalla en Windows', 'Tecla Windows + L.'],
    ['Extintor para equipos informáticos', 'De CO2. Nunca agua.'],
    [
      'Revisión del puesto en un minuto',
      'Pantalla bloqueada, mesa limpia, sin contraseñas a la vista, USB guardados, portátil a salvo y lo impreso recogido.'
    ]
  ],
  caso: 'La oficina de la planta 2'
},

/* ---------------- 10 ---------------- */
{
  id: 10,
  ud: 1,
  ses: 'S16 · Teoría S13-S25',
  ic: 'persona',
  t: 'Protección de datos (RGPD)',
  res: 'Datos personales, principios del RGPD, derechos de las personas y brechas: aviso en 72 horas.',
  scr: [
    {
      h: 'Qué es un dato personal',
      p: [
        'Cualquier información sobre una persona identificada o identificable.',
        'Nombre, DNI, correo, teléfono, foto, dirección IP, datos de salud, nómina.'
      ],
      ej: 'Tu número de teléfono es un dato personal. La temperatura de hoy no.',
      caso: 'Una clínica dental guarda nombres, teléfonos, DNI e historiales de sus pacientes. Todos son datos personales, y el historial además es un dato de salud.',
      chk: {
        q: '¿Cuál de estos es un dato personal?',
        o: [
          'La dirección IP del ordenador de casa de un paciente',
          'El precio de una limpieza dental',
          'El horario de la clínica'
        ],
        a: 0,
        x: 'La IP puede identificar a una persona.'
      },
      an: {
        ic: '🪪',
        t: 'Un dato personal es cualquier pieza del puzle que lleva a ti',
        x: 'Tu nombre, tu teléfono, tu matrícula o tu foto. Cada pieza sola, o juntas, dicen quién eres.',
        map: [['Dato personal', 'Pieza del puzle de tu identidad']]
      }
    },
    {
      h: 'Las leyes',
      p: [
        'RGPD: Reglamento General de Protección de Datos, europeo.',
        'LOPDGDD: la ley española que lo complementa (Ley Orgánica 3/2018).',
        'En España vigila su cumplimiento la AEPD (Agencia Española de Protección de Datos).'
      ]
    },
    {
      h: 'Datos especialmente sensibles',
      p: [
        'Salud, origen étnico, opiniones políticas, religión, orientación sexual, datos biométricos y genéticos, entre otros.',
        'Tienen una protección reforzada.'
      ],
      chk: {
        q: 'El historial de un paciente de la clínica es un dato…',
        o: ['Especialmente sensible (de salud)', 'Normal', 'Público'],
        a: 0,
        x: 'Los datos de salud tienen protección reforzada.'
      }
    },
    {
      h: 'Tratamiento, responsable y encargado',
      p: [
        'Tratamiento: cualquier cosa que se haga con datos personales (recoger, guardar, consultar, borrar…).',
        'Responsable: quien decide para qué y cómo se usan.',
        'Encargado: quien los trata por cuenta del responsable.'
      ],
      ej: 'Una empresa (responsable) contrata a una gestoría para hacer las nóminas (encargada).',
      caso: 'La clínica decide qué datos pide y para qué: es la responsable. La empresa que le aloja el programa de citas en la nube trata los datos por encargo: es la encargada.',
      chk: {
        q: 'La gestoría que hace las nóminas de la clínica es…',
        o: ['Encargada del tratamiento', 'Responsable del tratamiento', 'Afectada'],
        a: 0,
        x: 'Trata los datos por cuenta de la clínica.'
      },
      an: {
        ic: '🧺',
        t: 'El responsable y el encargado son el cliente y la tintorería',
        x: 'Tú decides qué ropa llevar y para qué (responsable). La tintorería la trata siguiendo tus instrucciones (encargado), pero no la puede usar para otra cosa.',
        map: [['Responsable', 'El cliente'], ['Encargado', 'La tintorería']]
      }
    },
    {
      h: 'Los principios',
      p: [
        'Licitud, lealtad y transparencia. Limitación de la finalidad. Minimización (solo los datos necesarios).',
        'Exactitud. Limitación del plazo de conservación. Integridad y confidencialidad.',
        'Responsabilidad proactiva: poder demostrar que se cumple.'
      ],
      ej: 'Si para enviarte una factura basta tu correo, no deberían pedirte la fecha de nacimiento.',
      chk: {
        q: 'Para pedir cita, la clínica pide también tu religión. ¿Qué principio incumple?',
        o: ['Minimización: solo los datos necesarios', 'Exactitud', 'Portabilidad'],
        a: 0,
        x: 'Para dar una cita no hace falta.'
      },
      an: {
        ic: '🛒',
        t: 'La minimización es llevar la lista de la compra',
        x: 'Compras solo lo que necesitas, no todo el supermercado. Con los datos igual: pide solo los que hacen falta.',
        map: [['Minimización', 'Comprar solo lo de la lista']]
      }
    },
    {
      h: 'Tus derechos',
      p: [
        'Acceso: saber qué datos tienen de ti.',
        'Rectificación: corregir los que están mal.',
        'Supresión: pedir que los borren (cuando proceda).',
        'Oposición, limitación y portabilidad: llevarte tus datos a otra empresa.',
        'Deben responderte, en general, en un mes.'
      ],
      chk: {
        q: 'Quieres saber qué datos tiene de ti la clínica. ¿Qué derecho ejerces?',
        o: ['Acceso', 'Supresión', 'Portabilidad'],
        a: 0,
        x: 'Tienen que responderte, en general, en un mes.'
      }
    },
    {
      h: 'Brecha de datos',
      p: [
        'Pérdida, robo, alteración o acceso no autorizado a datos personales.',
        'Si hay riesgo para las personas, se notifica a la AEPD en un máximo de 72 horas.',
        'Si el riesgo es alto, también se avisa a los afectados. Todas las brechas se documentan.'
      ],
      ej: 'Un empleado envía un Excel con datos de clientes al destinatario equivocado: es una brecha.',
      an: {
        ic: '💧',
        t: 'Una brecha es una fuga de agua',
        x: 'Hay que cerrar la llave enseguida, avisar a quien corresponda y arreglar la tubería para que no vuelva a pasar.',
        map: [['Brecha de datos', 'Fuga de agua'], ['Avisar en 72 horas', 'Llamar al seguro']]
      }
    },
    {
      h: 'Qué hacer ante una brecha, paso a paso',
      paso: 0,
      p: [
        '1. Detecta: alguien se da cuenta del problema y avisa enseguida al responsable.',
        '2. Contén: se para el daño (se pide al destinatario que borre el correo, se cambia una contraseña, se desconecta un equipo).',
        '3. Valora: ¿qué datos, de cuántas personas, qué riesgo tiene para ellas?',
        '4. Avisa: si hay riesgo, a la AEPD en un máximo de 72 horas; si el riesgo es alto, también a los afectados.',
        '5. Documenta: todas las brechas se apuntan, también las que no se notifican.'
      ],
      caso: 'Una recepcionista envía por error la lista de citas con teléfonos a otro paciente. Avisa a su responsable, llaman al paciente para que la borre, valoran que hay datos de salud y lo notifican a la AEPD antes de 72 horas.'
    },
    {
      h: 'Sanciones',
      p: [
        'Hasta 10 millones de euros o el 2 % de la facturación anual mundial.',
        'Las más graves, hasta 20 millones o el 4 %.',
        'No son automáticas: dependen de la gravedad y de lo que haya hecho la empresa.'
      ]
    }
  ],
  quiz: [
    {
      q: '¿En qué plazo se notifica una brecha a la AEPD, si procede?',
      o: ['24 horas', '72 horas', '30 días'],
      a: 1,
      x: 'Sin dilación y, si es posible, en 72 horas.'
    },
    {
      q: 'Una gestoría que hace las nóminas de una empresa es…',
      o: ['Responsable del tratamiento', 'Encargada del tratamiento', 'Afectada'],
      a: 1,
      x: 'Trata los datos por cuenta de la empresa responsable.'
    },
    {
      q: 'Pedir solo los datos estrictamente necesarios es el principio de…',
      o: ['Minimización', 'Exactitud', 'Portabilidad'],
      a: 0,
      x: 'Minimización de datos.'
    },
    {
      q: '¿En cuánto tiempo hay que avisar a la AEPD de una brecha con riesgo?',
      o: ['En un máximo de 72 horas', 'En un mes', 'En un año'],
      a: 0,
      x: 'Desde que se conoce la brecha.'
    },
    {
      q: 'Se pierde un USB sin cifrar con nóminas. ¿Es una brecha de datos?',
      o: ['Sí', 'No, porque nadie lo ha abierto todavía', 'Solo si sale en las noticias'],
      a: 0,
      x: 'Hay pérdida de datos personales: se valora y se documenta.'
    },
    {
      q: '¿Cuál es el primer paso cuando detectas una brecha?',
      o: ['Avisar enseguida al responsable', 'Esperar a ver si alguien se queja', 'Borrar las pruebas'],
      a: 0,
      x: 'El reloj de las 72 horas ya está corriendo.'
    }
  ],
  prac: [
    {
      type: 'clas',
      t: '¿Qué derecho ejerces?',
      ins: 'Elige el derecho que corresponde a cada petición.',
      cats: ['Acceso', 'Rectificación', 'Supresión', 'Oposición', 'Portabilidad'],
      items: [
        ['Quiero saber qué datos tiene mi gimnasio sobre mí.', 0, 'Conocer tus datos: acceso.'],
        ['Mi dirección está mal escrita en la ficha del ambulatorio.', 1, 'Corregir datos: rectificación.'],
        ['Ya no compro en esta tienda; quiero que borren mis datos.', 2, 'Borrar datos: supresión.'],
        ['No quiero que usen mis datos para enviarme publicidad.', 3, 'Oponerse a un uso: oposición.'],
        [
          'Me cambio de compañía de luz y quiero llevarme mi historial de consumo.',
          4,
          'Llevar tus datos a otro: portabilidad.'
        ]
      ]
    },
    {
      type: 'clas',
      t: '¿Es un dato personal?',
      ins: 'Decide si cada dato identifica (o puede identificar) a una persona.',
      cats: ['Dato personal', 'No es dato personal'],
      items: [
        ['El correo maria.garcia@email.com', 0, 'Identifica a una persona.'],
        ['La matrícula del coche de un cliente', 0, 'Se puede llegar a la persona.'],
        ['El precio de un empaste', 1, 'No dice nada de nadie.'],
        ['Una foto de un paciente', 0, 'Su cara lo identifica.'],
        ['El número de sillones de la clínica', 1, 'Es un dato de la empresa.'],
        ['La alergia a la penicilina de un paciente', 0, 'Y además es un dato de salud.']
      ]
    },
    {
      type: 'ord',
      t: 'Ordena la respuesta a una brecha',
      ins: 'Un correo con datos de pacientes ha ido a quien no debía. Ordena los pasos.',
      items: [
        'Avisar enseguida al responsable',
        'Pedir al destinatario que lo borre',
        'Valorar qué datos y cuántas personas',
        'Notificar a la AEPD en menos de 72 horas si hay riesgo',
        'Apuntarlo en el registro de brechas'
      ]
    }
  ],
  cards: [
    ['¿Qué es un dato personal?', 'Información sobre una persona identificada o identificable.'],
    ['RGPD y LOPDGDD', 'El reglamento europeo y la ley española de protección de datos.'],
    [
      'Responsable frente a encargado',
      'El responsable decide para qué se usan los datos. El encargado los trata por su cuenta.'
    ],
    ['Plazo para notificar una brecha', '72 horas a la AEPD, si supone riesgo para las personas.'],
    ['Principio de minimización', 'Recoger solo los datos necesarios.'],
    ['Sanción máxima del RGPD', '20 millones de euros o el 4 % de la facturación anual mundial.'],
    [
      'Pasos ante una brecha de datos',
      'Detectar y avisar, contener, valorar, notificar (72 h si hay riesgo) y documentar.'
    ]
  ],
  caso: 'La clínica dental',
  ruta: ['Detecta', 'Contén', 'Valora', 'Avisa', 'Documenta']
},

/* ---------------- 11 ---------------- */
{
  id: 11,
  ud: 1,
  ses: 'S18 · S19 · S20',
  ic: 'enchufe',
  t: 'Servicios, puertos y exposición',
  res: 'La IP es la dirección; el puerto, la puerta. TCP confirma, UDP no. Menos puertas abiertas, menos riesgo.',
  scr: [
    {
      h: 'Qué es un servicio',
      p: [
        'Un programa que se queda esperando peticiones: una web, el correo, el escritorio remoto.',
        'Cada servicio escucha en un puerto.'
      ],
      caso: 'Marta vende cerámica por Internet. Su servidor tiene en marcha varios servicios: la web de la tienda, el correo y un acceso para que el informático lo administre a distancia.',
      an: {
        ic: '🛎️',
        t: 'Un servicio es un mostrador de atención',
        x: 'Cada servicio atiende un tipo de petición: uno las webs, otro el correo, otro los archivos.',
        map: [['Servicio', 'Mostrador que atiende']]
      }
    },
    {
      h: 'IP y puerto',
      p: [
        'La dirección IP identifica el equipo en la red.',
        'El puerto identifica el servicio dentro de ese equipo. Va de 0 a 65535.'
      ],
      ej: 'La IP es la dirección del edificio. El puerto es el número de la puerta dentro del edificio.',
      caso: 'El servidor de Marta tiene una dirección IP (el edificio). La web atiende en el puerto 443 y la administración en el 22 (dos puertas distintas del mismo edificio).',
      chk: {
        q: 'Si la IP es la dirección del edificio, el puerto es…',
        o: ['La puerta concreta dentro del edificio', 'La ciudad', 'El cartero'],
        a: 0,
        x: 'Cada servicio atiende en su puerto.'
      },
      an: {
        ic: '🔔',
        t: 'Los puertos son los timbres de un edificio',
        x: 'La IP es la dirección del edificio. Cada servicio vive detrás de un timbre con su número: el 80 es la web, el 25 el correo. Si llamas a un timbre y nadie contesta, ese puerto está cerrado.',
        map: [['IP', 'Dirección del edificio'], ['Puerto', 'Timbre de cada piso'], ['Servicio', 'Quien vive en el piso']]
      }
    },
    {
      h: 'Puertos que conviene conocer',
      p: [
        '80: web (HTTP). 443: web segura (HTTPS).',
        '22: SSH (administración remota segura). 21: FTP (transferir archivos).',
        '25: correo (SMTP). 53: DNS (traduce nombres a IP).',
        '3389: escritorio remoto de Windows (RDP).'
      ],
      chk: {
        q: 'Entras en una web con candado (https). ¿Qué puerto usa?',
        o: ['443', '22', '3389'],
        a: 0,
        x: 'El 443 es la web segura; el 80, la web sin cifrar.'
      },
      an: {
        ic: '📋',
        t: 'Los puertos conocidos son el buzón del portal',
        x: 'Igual que en el buzón ves «1.º A: Correos, 2.º B: Dentista», los números de puerto más comunes son siempre los mismos en todos los edificios.',
        map: [['22', 'Mantenimiento (SSH)'], ['80 y 443', 'La web'], ['3389', 'Escritorio remoto']]
      }
    },
    {
      h: 'Rangos de puertos',
      p: [
        '0 a 1023: bien conocidos (servicios clásicos).',
        '1024 a 49151: registrados (aplicaciones).',
        '49152 a 65535: dinámicos (los usa tu equipo de forma temporal).'
      ]
    },
    {
      h: 'TCP: conversación con confirmación',
      p: [
        'Antes de enviar datos se saluda en tres pasos: SYN, SYN-ACK, ACK.',
        'Confirma que todo llega y en orden. Lo usan la web y el correo.'
      ],
      ej: 'Como una llamada de teléfono: «¿Hola?», «Hola, te oigo», «Vale, empiezo».',
      chk: {
        q: 'Para cargar una web, donde no puede faltar ni un trozo, se usa…',
        o: ['TCP: confirma que todo llega', 'UDP: rápido, sin confirmar'],
        a: 0,
        x: 'TCP comprueba que llega todo y en orden.'
      }
    },
    {
      h: 'UDP: rápido sin confirmación',
      p: [
        'Envía sin saludar ni confirmar. Es más rápido.',
        'Lo usan el DNS, las videollamadas y el streaming, donde importa la rapidez.'
      ],
      ej: 'Como la radio: emite aunque nadie confirme que escucha.',
      chk: {
        q: 'En una videollamada importa más la rapidez que no perder ningún trozo. ¿Qué se usa?',
        o: ['UDP', 'TCP'],
        a: 0,
        x: 'Si se pierde un trozo de imagen, mejor seguir adelante.'
      }
    },
    {
      h: 'Ver las conexiones',
      p: [
        'Estados típicos: LISTEN (escuchando, esperando) y ESTABLISHED (conexión abierta).',
        'Herramientas: netstat (Windows y Linux), ss (Linux) o Get-NetTCPConnection (PowerShell).'
      ]
    },
    {
      h: 'Mira qué puertos escucha tu propio equipo',
      p: [
        'Hazlo solo en tu ordenador o en uno del laboratorio. Nunca se revisan equipos ajenos sin permiso.',
        '1. Abre el menú Inicio, escribe «PowerShell» y ábrelo.',
        '2. Escribe: Get-NetTCPConnection -State Listen y pulsa Intro.',
        '3. En la columna LocalPort verás los puertos que están esperando conexiones.',
        '4. Pregúntate de cada uno: ¿sé qué servicio es? ¿lo necesito? Si no, se investiga y se apaga.'
      ],
      ej: 'Es como dar una vuelta por casa mirando qué ventanas están abiertas antes de salir.'
    },
    {
      h: 'Exposición y superficie de ataque',
      p: [
        'Cada servicio accesible es una puerta más por la que intentar entrar.',
        'Estar expuesto no significa ser vulnerable, pero aumenta las oportunidades del atacante.',
        'Reducirla: apagar lo que no se usa, no publicar en Internet lo interno y usar VPN.'
      ],
      caso: 'Marta descubre que el escritorio remoto (3389) estaba abierto a todo Internet sin que nadie lo usara. Lo apaga: una puerta menos.',
      chk: {
        q: '¿Cuál es la mejor forma de reducir la superficie de ataque?',
        o: ['Apagar los servicios que no se usan', 'Abrir más puertos', 'Cambiar el fondo de pantalla'],
        a: 0,
        x: 'Lo que no está encendido no se puede atacar.'
      },
      an: {
        ic: '🚪',
        t: 'La exposición son los timbres que dan a la calle',
        x: 'Un timbre que solo funciona desde dentro del edificio es menos peligroso que uno que cualquiera puede pulsar desde la acera.',
        map: [['Puerto expuesto a internet', 'Timbre en la calle'], ['Puerto solo interno', 'Timbre dentro del portal']]
      }
    }
  ],
  quiz: [
    {
      q: '¿Qué puerto usa la web segura (HTTPS)?',
      o: ['80', '443', '22'],
      a: 1,
      x: '443 es HTTPS. 80 es HTTP sin cifrar.'
    },
    {
      q: '¿Qué protocolo confirma que los datos llegan?',
      o: ['TCP', 'UDP'],
      a: 0,
      x: 'TCP establece conexión y confirma la entrega.'
    },
    {
      q: 'Una conexión en estado LISTEN significa que…',
      o: ['Está cerrada', 'Está esperando conexiones', 'Está transfiriendo un archivo'],
      a: 1,
      x: 'LISTEN: el servicio está escuchando.'
    },
    {
      q: '¿Qué puerto conviene no dejar abierto a Internet?',
      o: ['3389, el escritorio remoto', '443, la web segura de la tienda', 'Ninguno importa'],
      a: 0,
      x: 'Es uno de los más atacados. Para entrar desde fuera, mejor una VPN.'
    },
    {
      q: 'Un puerto en estado LISTEN…',
      o: ['Está esperando conexiones', 'Está roto', 'Tiene una conexión abierta'],
      a: 0,
      x: 'ESTABLISHED es cuando ya hay una conexión abierta.'
    },
    {
      q: 'Que un servicio esté expuesto a Internet significa que…',
      o: ['Es una puerta más por la que intentar entrar', 'Ya ha sido atacado', 'Es seguro'],
      a: 0,
      x: 'Expuesto no es vulnerable, pero da más oportunidades.'
    }
  ],
  prac: [
    {
      type: 'clas',
      t: '¿Qué servicio hay detrás del puerto?',
      ins: 'Toca el servicio que corresponde a cada número de puerto.',
      cats: ['Web (HTTP)', 'Web segura (HTTPS)', 'SSH', 'DNS', 'Escritorio remoto (RDP)'],
      items: [
        ['Puerto 443', 1, 'HTTPS.'],
        ['Puerto 22', 2, 'SSH.'],
        ['Puerto 3389', 4, 'RDP de Windows.'],
        ['Puerto 53', 3, 'DNS.'],
        ['Puerto 80', 0, 'HTTP.']
      ]
    },
    {
      type: 'clas',
      t: '¿TCP o UDP?',
      ins: 'Decide qué protocolo encaja mejor.',
      cats: ['TCP', 'UDP'],
      items: [
        ['Descargar un documento sin que falte nada.', 0, 'Necesita fiabilidad.'],
        ['Una videollamada en directo.', 1, 'Prima la rapidez.'],
        ['Enviar un correo electrónico.', 0, 'Debe llegar completo.'],
        ['Una consulta DNS normal.', 1, 'Rápida y pequeña.'],
        ['Usa el saludo SYN, SYN-ACK, ACK.', 0, 'Es el saludo de TCP.']
      ]
    }
  ],
  cards: [
    ['IP frente a puerto', 'La IP identifica el equipo. El puerto, el servicio dentro del equipo.'],
    ['Puertos 80 y 443', '80: HTTP. 443: HTTPS (web segura).'],
    ['Puerto 22', 'SSH, administración remota segura.'],
    ['Puerto 3389', 'Escritorio remoto de Windows (RDP).'],
    ['Puerto 53', 'DNS: traduce nombres a direcciones IP.'],
    ['TCP frente a UDP', 'TCP confirma y ordena (fiable). UDP no confirma (rápido).'],
    ['Saludo de TCP', 'SYN, SYN-ACK, ACK.'],
    [
      '¿Cómo veo los puertos que escucha mi equipo?',
      'En PowerShell: Get-NetTCPConnection -State Listen. Solo en tu equipo o en el laboratorio.'
    ]
  ],
  caso: 'La tienda online de Marta'
},

/* ---------------- 12 ---------------- */
{
  id: 12,
  ud: 1,
  ses: 'S21 · S22 · S31',
  ic: 'llaveinglesa',
  t: 'Hardening y actualizaciones',
  res: 'Fortalecer sistemas quitando lo que sobra y aplicar parches con un plan: probar, priorizar, aplicar y verificar.',
  scr: [
    {
      h: 'Qué es el hardening',
      p: [
        'Fortalecer un sistema para que tenga menos puntos débiles.',
        'Quitar lo que no se usa, cambiar lo que viene de fábrica y dar los mínimos permisos.'
      ],
      ej: 'Como cerrar las ventanas que no usas y cambiar la cerradura que venía con el piso.',
      caso: 'La gestoría de Rosa compra un ordenador nuevo para Juan. Antes de usarlo, informática lo fortalece.'
    },
    {
      h: 'Configuraciones de fábrica',
      p: [
        'Muchos equipos vienen con usuario y contraseña por defecto (admin/admin).',
        'Hay que cambiarlos siempre y desactivar servicios y cuentas que no se necesitan.'
      ],
      chk: {
        q: 'Una cámara viene con usuario «admin» y contraseña «admin». ¿Qué haces?',
        o: ['Cambiarla antes de conectarla a la red', 'Dejarla, así no se olvida', 'Apuntarla en la cámara'],
        a: 0,
        x: 'Las contraseñas de fábrica están publicadas en Internet.'
      },
      an: {
        ic: '🔧',
        t: 'La configuración de fábrica es la cerradura con la llave estándar',
        x: 'Todas las unidades salen con la misma contraseña, como si todas las casas de una urbanización tuvieran la misma llave.',
        map: [['Contraseña de fábrica', 'Llave igual para todos']]
      }
    },
    {
      h: 'En Windows y en Linux',
      p: [
        'Windows: actualizaciones automáticas, Microsoft Defender, firewall activado, control de cuentas (UAC), BitLocker, usar cuenta estándar en el día a día.',
        'Linux: actualizar paquetes, no entrar por SSH como root, usar sudo, revisar permisos.'
      ],
      chk: {
        q: '¿Con qué cuenta debe trabajar Juan a diario en Windows?',
        o: ['Una cuenta estándar, sin permisos de administrador', 'La de administrador', 'La de otro compañero'],
        a: 0,
        x: 'Si algo malicioso se cuela, tendrá menos poder.'
      }
    },
    {
      h: 'Fortalece un ordenador nuevo en 6 pasos',
      p: [
        '1. Instala todas las actualizaciones pendientes.',
        '2. Quita los programas que vienen de prueba y no se usan.',
        '3. Crea una cuenta estándar para el día a día y deja la de administrador solo para informática.',
        '4. Comprueba que el antivirus (Microsoft Defender) y el cortafuegos están activados.',
        '5. Cifra el disco con BitLocker y guarda la clave de recuperación.',
        '6. Cambia cualquier contraseña que venga de fábrica.'
      ],
      caso: 'Con el ordenador de Juan se hace todo esto en una mañana, antes de dárselo. Así empieza con la menor cantidad de puntos débiles posible.'
    },
    {
      h: 'Guías de referencia',
      p: [
        'No hay que inventar: existen guías de configuración segura.',
        'Por ejemplo, los CIS Benchmarks o las guías CCN-STIC del Centro Criptológico Nacional.'
      ]
    },
    {
      h: 'Qué es un parche',
      p: [
        'Una actualización que corrige un fallo, a menudo una vulnerabilidad de seguridad.',
        'Las vulnerabilidades conocidas tienen un código CVE y una gravedad (CVSS).'
      ],
      chk: {
        q: 'Un parche es…',
        o: ['Una actualización que corrige un fallo', 'Un virus', 'Un tipo de cable'],
        a: 0,
        x: 'Muchos corrigen fallos de seguridad (con código CVE).'
      },
      an: {
        ic: '🩹',
        t: 'Un parche es arreglar el agujero de la valla',
        x: 'El fabricante descubre un hueco por el que se cuela alguien y te manda la pieza para taparlo. Si no la pones, el hueco sigue ahí.',
        map: [['Parche', 'Tapar el agujero'], ['No actualizar', 'Dejar la valla rota']]
      }
    },
    {
      h: 'Actualizar con un plan',
      p: [
        'Una actualización puede romper un programa. Por eso conviene probar antes en un equipo de pruebas.',
        'Hacer copia de seguridad, elegir una ventana de mantenimiento y tener un plan para volver atrás.'
      ],
      chk: {
        q: '¿Qué se hace antes de actualizar un servidor importante?',
        o: ['Una copia de seguridad y probar el parche en otro equipo', 'Nada, se actualiza y ya', 'Apagar el router'],
        a: 0,
        x: 'Así, si algo falla, se puede volver atrás.'
      }
    },
    {
      h: 'El ciclo de los parches',
      p: [
        '1. Inventario. 2. Detectar vulnerabilidades. 3. Priorizar. 4. Probar. 5. Aplicar. 6. Verificar.',
        'Y volver a empezar, porque cada mes salen nuevos fallos.'
      ],
      paso: 0
    },
    {
      h: 'Qué parchear primero',
      p: [
        'Lo más grave, lo que está expuesto a Internet, lo que ya se está aprovechando activamente y lo más importante para el negocio.',
        'Si no se puede parchear aún, aplicar una mitigación temporal.'
      ],
      chk: {
        q: '¿Qué se parchea primero?',
        o: [
          'Lo grave, expuesto a Internet y que ya se está atacando',
          'La impresora interna',
          'Lo que tenga el nombre más corto'
        ],
        a: 0,
        x: 'Gravedad, exposición, explotación activa e importancia para el negocio.'
      }
    },
    {
      h: 'Software sin soporte',
      p: [
        'Cuando el fabricante deja de dar soporte (como Windows 7), ya no hay parches.',
        'Hay que sustituirlo o, mientras tanto, aislarlo de la red.'
      ],
      chk: {
        q: 'Un programa ya no recibe actualizaciones del fabricante. ¿Qué se hace?',
        o: ['Sustituirlo y, mientras, aislarlo de la red', 'Usarlo igual', 'Instalar dos antivirus'],
        a: 0,
        x: 'Sin parches, sus fallos ya no se corregirán.'
      },
      an: {
        ic: '🏚️',
        t: 'El software sin soporte es una casa que nadie mantiene',
        x: 'Si se rompe el tejado, nadie viene a arreglarlo. Cada fallo nuevo se queda abierto para siempre.',
        map: [['Sin soporte', 'Casa abandonada']]
      }
    }
  ],
  quiz: [
    {
      q: 'Un router viene con usuario «admin» y contraseña «admin». ¿Qué haces?',
      o: ['Nada, funciona', 'Cambiarla al instalarlo', 'Apuntarla en el router'],
      a: 1,
      x: 'Las credenciales por defecto son lo primero que prueba un atacante.'
    },
    {
      q: '¿Por qué no se instala un parche directamente en todos los servidores?',
      o: ['Porque es caro', 'Porque podría romper algo; antes se prueba', 'Porque los parches no sirven'],
      a: 1,
      x: 'Se prueba primero y se tiene plan de vuelta atrás.'
    },
    {
      q: 'Un programa ya no recibe actualizaciones del fabricante. ¿Qué es lo correcto?',
      o: ['Seguir igual', 'Sustituirlo o aislarlo', 'Desinstalar el antivirus'],
      a: 1,
      x: 'Sin soporte, cada nuevo fallo queda abierto para siempre.'
    },
    {
      q: 'Quitar los programas que no se usan es…',
      o: ['Hardening: menos puntos débiles', 'Una pérdida de tiempo', 'Un ataque'],
      a: 0,
      x: 'Lo que no está instalado no se puede atacar.'
    },
    {
      q: 'Las guías CCN-STIC y los CIS Benchmarks sirven para…',
      o: ['Configurar los equipos de forma segura', 'Hacer copias de seguridad', 'Atacar redes'],
      a: 0,
      x: 'Son recetas de configuración segura.'
    },
    {
      q: '¿Por qué se vuelve a empezar el ciclo de los parches?',
      o: ['Porque cada mes salen fallos nuevos', 'Porque se olvida', 'No se vuelve a empezar'],
      a: 0,
      x: 'Es un trabajo continuo.'
    }
  ],
  prac: [
    {
      type: 'ord',
      t: 'Ordena el ciclo de gestión de parches',
      ins: 'Toca las fases en el orden correcto.',
      items: [
        'Hacer inventario de equipos y programas',
        'Detectar las vulnerabilidades',
        'Priorizar las más graves',
        'Probar el parche en un equipo de pruebas',
        'Aplicar el parche',
        'Verificar que todo funciona'
      ]
    },
    {
      type: 'clas',
      t: '¿Fortalece o debilita?',
      ins: 'Decide si cada acción hace el equipo más seguro o menos.',
      cats: ['Fortalece', 'Debilita'],
      items: [
        ['Desinstalar programas de prueba que nadie usa', 0, 'Menos superficie de ataque.'],
        ['Trabajar siempre con la cuenta de administrador', 1, 'Un malware tendría todo el poder.'],
        ['Activar las actualizaciones automáticas', 0, 'Los fallos se corrigen pronto.'],
        ['Desactivar el cortafuegos porque «molesta»', 1, 'Se quita una capa de defensa.'],
        ['Cifrar el disco con BitLocker', 0, 'Protege los datos si roban el equipo.'],
        ['Dejar la contraseña de fábrica del router', 1, 'Es lo primero que se prueba.']
      ]
    }
  ],
  cards: [
    ['¿Qué es el hardening?', 'Fortalecer un sistema reduciendo sus puntos débiles.'],
    ['¿Qué es un parche?', 'Una actualización que corrige un fallo o vulnerabilidad.'],
    ['¿Qué es un CVE?', 'El código que identifica una vulnerabilidad conocida.'],
    ['Antes de parchear producción…', 'Probar, hacer copia y tener plan de vuelta atrás.'],
    ['Software sin soporte', 'Ya no recibe parches: sustituirlo o aislarlo.'],
    ['CIS Benchmarks y CCN-STIC', 'Guías de configuración segura de referencia.'],
    [
      'Fortalecer un ordenador nuevo',
      'Actualizar, quitar lo que sobra, cuenta estándar, antivirus y cortafuegos activos, BitLocker y cambiar contraseñas de fábrica.'
    ]
  ],
  caso: 'El ordenador nuevo de la gestoría',
  ruta: ['Inventario', 'Detectar', 'Priorizar', 'Probar', 'Aplicar', 'Verificar']
},

/* ---------------- 13 ---------------- */
{
  id: 13,
  ud: 1,
  ses: 'S23 · S24 · S25',
  ic: 'muro',
  t: 'Cortafuegos',
  res: 'El cortafuegos es el portero: deja pasar o bloquea según reglas en orden. Denegar por defecto.',
  scr: [
    {
      h: 'Qué es un cortafuegos',
      p: [
        'También llamado firewall. Controla qué tráfico entra y sale de un equipo o de una red.',
        'Decide según reglas: origen, destino, puerto y protocolo.'
      ],
      ej: 'Como el portero de una urbanización con una lista: a quién deja pasar y a quién no.',
      caso: 'La tienda online de Marta tiene un cortafuegos delante del servidor. Decide quién puede llegar a cada servicio.',
      an: {
        ic: '💂',
        t: 'El cortafuegos es el portero del edificio',
        x: 'Los puertos son los timbres; el cortafuegos es el portero que hay delante. Mira quién llega y a qué timbre quiere llamar, y solo deja pasar a quien está en su lista. Eso es filtrar.',
        map: [['Cortafuegos', 'Portero'], ['Reglas', 'Su lista'], ['Paquete', 'Visitante']]
      }
    },
    {
      h: 'Tipos de cortafuegos',
      p: [
        'Filtrado de paquetes: mira direcciones y puertos.',
        'Con estado: además recuerda las conversaciones abiertas.',
        'De aplicación o proxy: mira el contenido.',
        'De nueva generación (NGFW): combina todo y reconoce aplicaciones.'
      ]
    },
    {
      h: 'De red o de equipo',
      p: [
        'De red: protege toda la red, a la entrada (como el portero del edificio).',
        'De host: protege un solo equipo, como el Firewall de Windows (como la cerradura de tu piso).',
        'Lo mejor es tener los dos.'
      ],
      chk: {
        q: 'El Firewall de Windows de tu portátil es un cortafuegos…',
        o: ['De equipo (host)', 'De red', 'De aplicación web'],
        a: 0,
        x: 'Protege solo ese equipo.'
      }
    },
    {
      h: 'Denegar por defecto',
      p: [
        'La política segura es bloquear todo y permitir solo lo necesario.',
        'Al final de la lista suele haber una regla «denegar todo lo demás».'
      ],
      chk: {
        q: '¿Cuál es la política más segura?',
        o: ['Denegar todo y permitir solo lo necesario', 'Permitir todo y denegar lo que moleste', 'No tener reglas'],
        a: 0,
        x: 'Se llama denegación por defecto.'
      },
      an: {
        ic: '📝',
        t: 'Denegar por defecto es la lista de invitados de una boda',
        x: 'Si no estás en la lista, no entras, aunque parezcas simpático. Es más seguro que tener una lista de «personas prohibidas».',
        map: [['Denegar por defecto', 'Solo entra quien está en la lista']]
      }
    },
    {
      h: 'El orden de las reglas importa',
      p: [
        'Las reglas se leen de arriba abajo. Manda la primera que coincide.',
        'Si pones «denegar todo» la primera, nada podrá pasar.'
      ],
      chk: {
        q: 'La primera regla dice «denegar todo» y la segunda «permitir web». ¿Pasa la web?',
        o: ['No: manda la primera que coincide', 'Sí: la segunda es más concreta', 'Depende del día'],
        a: 0,
        x: 'Las reglas se leen de arriba abajo.'
      },
      an: {
        ic: '📜',
        t: 'El orden de las reglas es el portero leyendo de arriba abajo',
        x: 'El portero mira su lista de arriba abajo y hace caso a la primera línea que encaja. Si arriba pone «pasa todo el mundo», lo de abajo ya no se lee.',
        map: [['Primera regla que coincide', 'Primera línea que encaja']]
      }
    },
    {
      h: 'Cómo se escribe una regla',
      p: [
        'Cada regla responde a cinco preguntas: ¿desde dónde? (origen), ¿hacia dónde? (destino), ¿qué servicio? (puerto), ¿qué hago? (permitir o denegar) y ¿por qué? (el motivo, que siempre se apunta).'
      ],
      tabla: {
        head: ['N.º', 'Origen', 'Destino', 'Servicio', 'Acción', 'Motivo'],
        rows: [
          ['1', 'Cualquiera', 'Web de Marta', 'HTTPS 443', 'Permitir', 'Los clientes compran'],
          ['2', 'Equipo del informático', 'Servidor', 'SSH 22', 'Permitir', 'Administrarlo'],
          ['3', 'Cualquiera', 'Cualquiera', 'Todo lo demás', 'Denegar', 'Lo que no hace falta, cerrado']
        ]
      },
      caso: 'Estas son las reglas de Marta. La 3 va siempre al final: si la pusiera la primera, nadie podría comprar.'
    },
    {
      h: 'Entrante y saliente',
      p: [
        'Entrante: lo que llega desde fuera hacia tu equipo o red.',
        'Saliente: lo que sale. También conviene controlarlo, por ejemplo para frenar a un malware que intenta comunicarse.'
      ],
      chk: {
        q: 'Un virus intenta enviar datos a un servidor de fuera. ¿Qué lo puede frenar?',
        o: ['Controlar también el tráfico saliente', 'Solo el tráfico entrante', 'Ocultar la Wi-Fi'],
        a: 0,
        x: 'El saliente también se vigila.'
      },
      an: {
        ic: '🔁',
        t: 'Entrante y saliente son las dos puertas del portal',
        x: 'El portero vigila quién entra, pero también puede vigilar qué sale: por ejemplo, que nadie saque documentos de la empresa.',
        map: [['Entrante', 'Quién entra'], ['Saliente', 'Qué sale']]
      }
    },
    {
      h: 'NAT',
      p: [
        'El router traduce las direcciones privadas de casa o de la oficina a una pública para salir a Internet.',
        'Oculta los equipos internos, pero no sustituye a un cortafuegos.'
      ],
      an: {
        ic: '🏢',
        t: 'El NAT es la centralita de una empresa',
        x: 'Desde fuera solo se ve un número de teléfono. Dentro, la centralita pasa cada llamada a la extensión correcta.',
        map: [['IP pública', 'Número de la empresa'], ['IP privadas', 'Extensiones internas']]
      }
    },
    {
      h: 'Lo que no hace',
      p: [
        'No te protege si abres un adjunto malicioso o caes en un phishing.',
        'No ve lo que ya está dentro de la red ni, en general, el tráfico cifrado.',
        'Por eso es una capa más, no la única.'
      ],
      chk: {
        q: '¿El cortafuegos te protege si abres un adjunto malicioso?',
        o: ['No: es una capa más, no la única', 'Sí, siempre', 'Solo los lunes'],
        a: 0,
        x: 'Por eso se combina con antivirus, formación y copias.'
      }
    }
  ],
  quiz: [
    {
      q: 'Las reglas de un cortafuegos se aplican…',
      o: ['Todas a la vez', 'De arriba abajo; manda la primera que coincide', 'En orden aleatorio'],
      a: 1,
      x: 'Por eso el orden es tan importante.'
    },
    {
      q: '¿Qué pasa si «denegar todo» es la primera regla?',
      o: ['No pasa nada', 'Se bloquea todo el tráfico', 'Se permite todo'],
      a: 1,
      x: 'Coincide con todo y ninguna regla siguiente llega a aplicarse.'
    },
    {
      q: 'El Firewall de Windows es un cortafuegos…',
      o: ['De red', 'De host (de equipo)', 'De aplicación web'],
      a: 1,
      x: 'Protege solo ese equipo.'
    },
    {
      q: '¿Qué datos tiene una regla de cortafuegos?',
      o: ['Origen, destino, servicio, acción y motivo', 'Solo una contraseña', 'El nombre del dueño'],
      a: 0,
      x: 'Y se apunta siempre el motivo.'
    },
    {
      q: 'El NAT del router…',
      o: ['Oculta los equipos internos, pero no sustituye a un cortafuegos', 'Es un antivirus', 'Cifra el disco'],
      a: 0,
      x: 'Traduce direcciones privadas a una pública.'
    },
    {
      q: 'Un cortafuegos de nueva generación (NGFW)…',
      o: ['Combina filtros y reconoce aplicaciones', 'Solo mira el color de los cables', 'Es lo mismo que un SAI'],
      a: 0,
      x: 'Une varias técnicas en un solo equipo.'
    }
  ],
  prac: [{ type: 'fw' }],
  cards: [
    ['¿Qué es un cortafuegos?', 'Un sistema que permite o bloquea tráfico según reglas.'],
    ['Política recomendada', 'Denegar por defecto y permitir solo lo necesario.'],
    ['¿Cómo se aplican las reglas?', 'De arriba abajo. Manda la primera que coincide.'],
    ['Cortafuegos de red frente a de host', 'De red protege toda la red. De host, un solo equipo.'],
    ['Cortafuegos con estado', 'Recuerda las conexiones abiertas y deja pasar sus respuestas.'],
    ['¿Qué no hace un cortafuegos?', 'No evita que caigas en un phishing ni que abras un adjunto malicioso.'],
    ['Las 5 partes de una regla', 'Origen, destino, servicio (puerto), acción (permitir o denegar) y motivo.']
  ],
  caso: 'El cortafuegos de Marta'
},

/* ---------------- 14 ---------------- */
{
  id: 14,
  ud: 2,
  ses: 'S26 · S28',
  ic: 'ojo',
  t: 'Detección de intrusos y registros',
  res: 'El IDS avisa, el IPS además bloquea. Los registros cuentan qué pasó y el SIEM los relaciona.',
  scr: [
    {
      h: 'De la puerta a la alarma',
      p: [
        'El cortafuegos es la puerta. Pero alguien puede colarse por una puerta permitida.',
        'El IDS (sistema de detección de intrusos) vigila y avisa. El IPS (de prevención) además bloquea.'
      ],
      ej: 'IDS es la alarma que suena. IPS es el vigilante que además cierra la puerta.',
      caso: 'La gestoría de Rosa tiene cortafuegos, pero quiere saber si alguien se cuela por una puerta permitida. Instala un sistema que vigila y avisa.',
      chk: {
        q: '¿Qué diferencia hay entre un IDS y un IPS?',
        o: ['El IDS avisa; el IPS además bloquea', 'Son lo mismo', 'El IDS es un antivirus'],
        a: 0,
        x: 'Alarma frente a vigilante que cierra la puerta.'
      }
    },
    {
      h: 'De red o de equipo',
      p: [
        'NIDS: vigila el tráfico de la red.',
        'HIDS: vigila lo que pasa dentro de un equipo (archivos, procesos, registros).'
      ]
    },
    {
      h: 'Cómo detectan',
      p: [
        'Por firmas: compara con ataques ya conocidos. Como una lista de sospechosos con foto.',
        'Por anomalías: avisa de lo que se sale de lo normal.',
        'Por comportamiento: observa acciones sospechosas.'
      ],
      chk: {
        q: 'Alguien de contabilidad descarga 5.000 archivos a las 3 de la mañana. ¿Qué detección lo ve?',
        o: ['Por anomalías: se sale de lo normal', 'Por firmas', 'Ninguna'],
        a: 0,
        x: 'No hay firma conocida, pero no es lo habitual.'
      },
      an: {
        ic: '🐕',
        t: 'Las formas de detectar son un perro guardián',
        x: 'Por firmas: el perro reconoce a los ladrones que ya conoce por su olor. Por anomalías: ladra cuando algo es raro, como alguien en el jardín a las 4 de la mañana.',
        map: [['Por firmas', 'Reconoce olores conocidos'], ['Por anomalías', 'Nota lo que es raro']]
      }
    },
    {
      h: 'Falsas alarmas',
      p: [
        'Falso positivo: salta la alarma y no era nada.',
        'Falso negativo: hay un ataque y no salta. Es el más peligroso.',
        'Hay que ajustar las reglas para no ahogarse en avisos.'
      ],
      ej: 'Falso positivo: la alarma de casa suena por el gato. Falso negativo: entra un ladrón y no suena.',
      chk: {
        q: '¿Cuál es más peligroso?',
        o: ['El falso negativo: hay ataque y no avisa', 'El falso positivo: avisa sin motivo'],
        a: 0,
        x: 'Un ataque que nadie ve puede seguir durante meses.'
      }
    },
    {
      h: 'Qué es un registro (log)',
      p: [
        'Es una anotación de lo que ocurre en un sistema.',
        'Responde a: cuándo, quién, desde dónde, qué hizo y con qué resultado.'
      ],
      ej: '09:14, usuario maria, desde 192.168.1.20, inicio de sesión, correcto.',
      an: {
        ic: '📓',
        t: 'Los registros son el libro de visitas de la recepción',
        x: 'Quién entró, a qué hora, a quién visitaba y cuándo salió. Si pasa algo, se revisa el libro.',
        map: [['Log', 'Libro de visitas']]
      }
    },
    {
      h: 'Cómo se lee una línea de registro',
      p: [
        'Una línea de registro parece un jeroglífico, pero siempre responde a las mismas preguntas. Léela por partes:'
      ],
      tabla: {
        head: ['Parte', 'Ejemplo', 'Pregunta'],
        rows: [
          ['Fecha y hora', '2026-03-10 03:02', '¿Cuándo?'],
          ['Usuario', 'juan.lopez', '¿Quién?'],
          ['Origen', '185.22.14.9 (otro país)', '¿Desde dónde?'],
          ['Acción', 'Inicio de sesión', '¿Qué hizo?'],
          ['Resultado', 'Correcto', '¿Le salió bien?']
        ]
      },
      caso: 'Juan nunca trabaja a las 3 de la mañana ni desde el extranjero. Ese inicio de sesión correcto es sospechoso: alguien puede tener su contraseña.',
      chk: {
        q: '¿Qué te hace sospechar de esa línea?',
        o: ['La hora y el origen no encajan con lo normal de Juan', 'Que el resultado es «correcto»', 'Nada'],
        a: 0,
        x: 'Lo raro es el contexto: cuándo y desde dónde.'
      }
    },
    {
      h: 'Centralizar y sincronizar',
      p: [
        'Conviene reunir los registros de todos los equipos en un sitio.',
        'Todos los relojes deben estar en hora (con NTP), si no, es imposible reconstruir qué pasó.'
      ],
      chk: {
        q: '¿Por qué hay que poner en hora los relojes de todos los equipos?',
        o: ['Para poder reconstruir el orden de lo que pasó', 'Para que no lleguen tarde', 'No hace falta'],
        a: 0,
        x: 'Con relojes distintos, los registros no encajan.'
      },
      an: {
        ic: '🕰️',
        t: 'Sincronizar la hora es poner todos los relojes en hora',
        x: 'Si cada reloj de la casa marca una hora distinta, nadie sabe qué pasó primero. Los equipos igual.',
        map: [['Sincronizar (NTP)', 'Todos los relojes a la misma hora']]
      }
    },
    {
      h: 'SIEM: unir las piezas',
      p: [
        'Un SIEM recoge registros de muchos sitios y los correlaciona para encontrar patrones.',
        'Por ejemplo: diez contraseñas fallidas, después un acceso correcto de madrugada y desde otro país.'
      ],
      caso: 'El SIEM de la gestoría junta varias pistas: diez contraseñas fallidas de «juan.lopez», luego un acceso correcto a las 3:00 desde otro país. Por separado parecen poca cosa; juntas, son una alerta.',
      an: {
        ic: '🎥',
        t: 'El SIEM es la sala de cámaras del vigilante',
        x: 'En vez de ir puerta por puerta, el vigilante ve todas las cámaras en una pantalla y se da cuenta de lo que pasa en varios sitios a la vez.',
        map: [['SIEM', 'Sala de cámaras'], ['Logs de cada equipo', 'Cada cámara']]
      }
    },
    {
      h: 'Conservar con cuidado',
      p: [
        'Los registros también contienen datos personales.',
        'Hay que guardarlos el tiempo necesario, protegidos y con acceso limitado.'
      ]
    }
  ],
  quiz: [
    {
      q: 'El sistema que detecta y además bloquea un ataque es…',
      o: ['IDS', 'IPS', 'SIEM'],
      a: 1,
      x: 'La P es de prevención: actúa.'
    },
    {
      q: 'Hay un ataque real y el sistema no avisa. Es un…',
      o: ['Falso positivo', 'Falso negativo', 'Verdadero positivo'],
      a: 1,
      x: 'No detectar un ataque real es un falso negativo.'
    },
    {
      q: '¿Para qué sirve un SIEM?',
      o: ['Para cifrar discos', 'Para reunir y relacionar registros', 'Para hacer copias'],
      a: 1,
      x: 'Centraliza y correlaciona eventos.'
    },
    {
      q: 'Un registro (log) responde a…',
      o: ['Cuándo, quién, desde dónde, qué hizo y con qué resultado', 'Solo la hora', 'La contraseña del usuario'],
      a: 0,
      x: 'Nunca debería guardar contraseñas.'
    },
    {
      q: 'Un SIEM sirve para…',
      o: ['Juntar registros de muchos sitios y encontrar patrones', 'Cifrar discos', 'Hacer copias'],
      a: 0,
      x: 'Correlaciona pistas sueltas.'
    },
    {
      q: 'Los registros contienen datos personales. Por eso…',
      o: ['Se guardan protegidos y el tiempo necesario', 'Se publican', 'Se borran al momento'],
      a: 0,
      x: 'También se les aplica el RGPD.'
    }
  ],
  prac: [
    {
      type: 'clas',
      t: '¿Qué tipo de alerta es?',
      ins: 'Clasifica cada situación.',
      cats: ['Verdadero positivo', 'Falso positivo', 'Falso negativo'],
      items: [
        ['Salta la alarma por un ataque real de fuerza bruta.', 0, 'Había ataque y avisó.'],
        ['Salta la alarma porque un técnico hizo una copia grande autorizada.', 1, 'Avisó sin que hubiera ataque.'],
        ['Un malware roba datos durante semanas sin ninguna alerta.', 2, 'Hubo ataque y no avisó.'],
        ['Aviso de virus en un archivo que resulta ser un programa legítimo.', 1, 'Falsa alarma.']
      ]
    }
  ],
  cards: [
    ['IDS frente a IPS', 'IDS detecta y avisa. IPS detecta y bloquea.'],
    ['NIDS y HIDS', 'NIDS vigila la red. HIDS vigila un equipo.'],
    ['Detección por firmas', 'Compara con ataques conocidos.'],
    ['Falso positivo', 'Alarma sin ataque real.'],
    ['Falso negativo', 'Ataque real sin alarma. El más peligroso.'],
    ['¿Qué es un SIEM?', 'Sistema que reúne y correlaciona registros de muchos equipos.'],
    ['¿Para qué sirve NTP en los registros?', 'Para que todos los equipos tengan la misma hora.'],
    [
      'Cómo leer una línea de registro',
      'Cuándo, quién, desde dónde, qué hizo y con qué resultado. Lo raro suele ser el contexto.'
    ]
  ],
  caso: 'La alarma de la gestoría'
},

/* ---------------- 15 ---------------- */
{
  id: 15,
  ud: 2,
  ses: 'S27',
  ic: 'tunel',
  t: 'Acceso remoto y VPN',
  res: 'La VPN crea un túnel cifrado a través de Internet. Siempre con doble factor y mínimo privilegio.',
  scr: [
    {
      h: 'Trabajar desde fuera',
      p: [
        'El acceso remoto permite usar los sistemas de la empresa desde casa o de viaje.',
        'Es cómodo, pero abre una puerta desde Internet que hay que cuidar mucho.'
      ],
      caso: 'Elena trabaja dos días a la semana desde casa. Necesita entrar en las carpetas de la empresa sin abrir una puerta peligrosa a Internet.',
      an: {
        ic: '🏡',
        t: 'Trabajar desde fuera es tener la oficina en casa',
        x: 'La oficina tiene portero y cámaras. Tu casa no. Por eso hay que llevar la protección contigo.',
        map: [['Acceso remoto', 'Oficina en casa']]
      }
    },
    {
      h: 'Qué es una VPN',
      p: [
        'Una red privada virtual crea un túnel cifrado entre tu equipo y la red de la empresa, a través de Internet.',
        'Lo que viaja por dentro no se puede leer desde fuera.'
      ],
      ej: 'Como un pasadizo secreto que va de tu casa a la oficina, por debajo de la calle.',
      chk: {
        q: 'Elena se conecta por VPN desde la Wi-Fi de una cafetería. ¿Pueden leer lo que envía?',
        o: ['No: va cifrado por dentro del túnel', 'Sí, todo', 'Solo las fotos'],
        a: 0,
        x: 'El túnel cifra todo lo que viaja por dentro.'
      }
    },
    {
      h: 'Dos modelos',
      p: [
        'De acceso remoto: une a una persona con la red de la empresa.',
        'Sitio a sitio: une dos oficinas de forma permanente.'
      ],
      chk: {
        q: 'Unir de forma fija la oficina de Valencia con la de Madrid es una VPN…',
        o: ['Sitio a sitio', 'De acceso remoto', 'Pública'],
        a: 0,
        x: 'Une dos redes, no una persona.'
      },
      an: {
        ic: '🛣️',
        t: 'Los dos modelos de VPN son un túnel para una persona o un puente entre dos pueblos',
        x: 'Acceso remoto: un túnel para que tú llegues a la oficina. Sitio a sitio: un puente fijo que une dos oficinas siempre.',
        map: [['Acceso remoto', 'Túnel de una persona'], ['Sitio a sitio', 'Puente entre oficinas']]
      }
    },
    {
      h: 'Protocolos',
      p: [
        'IPsec, VPN basadas en SSL/TLS (como OpenVPN) y WireGuard, entre otros.',
        'Lo importante: que usen cifrado actual y estén actualizados.'
      ]
    },
    {
      h: 'Reforzar el acceso',
      p: [
        'Doble factor siempre: la contraseña sola no basta.',
        'Mínimo privilegio: conectarse por VPN no debe dar acceso a todo, solo a lo necesario.'
      ],
      chk: {
        q: 'Elena se conecta por VPN. ¿A qué debe tener acceso?',
        o: ['Solo a lo que necesita para su trabajo', 'A toda la red', 'A los servidores de otros clientes'],
        a: 0,
        x: 'Mínimo privilegio también en remoto.'
      },
      an: {
        ic: '🎟️',
        t: 'Reforzar el acceso es pedir entrada y DNI en el túnel',
        x: 'No basta con conocer la entrada del túnel: hay que demostrar quién eres, con contraseña y segundo factor.',
        map: [['VPN con MFA', 'Túnel con control de entrada']]
      }
    },
    {
      h: 'Conectarse desde casa, paso a paso',
      p: [
        '1. Usa el portátil de la empresa, actualizado y con antivirus.',
        '2. Abre la aplicación de VPN que te dio informática.',
        '3. Escribe tu usuario y contraseña y confirma el doble factor en el móvil.',
        '4. Trabaja solo con lo que necesitas.',
        '5. Al terminar, desconecta la VPN y bloquea el equipo.'
      ],
      caso: 'Elena lo hace así cada martes y jueves. Si le roban la contraseña, sin su móvil no pueden entrar.'
    },
    {
      h: 'El equipo también cuenta',
      p: [
        'Si el portátil desde el que te conectas está infectado, el malware entra por el túnel.',
        'Equipo actualizado, con antivirus y, si es posible, de la empresa.'
      ],
      chk: {
        q: 'El portátil de casa de Elena tiene un virus. Si se conecta por VPN…',
        o: ['El virus puede entrar en la empresa por el túnel', 'La VPN lo elimina', 'No pasa nada'],
        a: 0,
        x: 'La VPN cifra, pero no limpia el equipo.'
      }
    },
    {
      h: 'Lo que no se debe hacer',
      p: [
        'Dejar el escritorio remoto (puerto 3389) abierto directamente a Internet.',
        'Conectarse a la empresa desde una Wi-Fi pública sin VPN.'
      ]
    }
  ],
  quiz: [
    {
      q: '¿Qué hace una VPN?',
      o: ['Acelera Internet', 'Crea un túnel cifrado hasta la red de la empresa', 'Elimina virus'],
      a: 1,
      x: 'Protege la comunicación mientras viaja por Internet.'
    },
    {
      q: 'Una VPN que une la oficina de Madrid con la de Sevilla es…',
      o: ['De acceso remoto', 'Sitio a sitio'],
      a: 1,
      x: 'Une dos redes de forma permanente.'
    },
    {
      q: 'Para entrar por VPN lo recomendable es…',
      o: ['Solo contraseña', 'Contraseña y doble factor', 'Sin contraseña'],
      a: 1,
      x: 'El doble factor frena el robo de contraseñas.'
    },
    {
      q: '¿Qué no se debe hacer para trabajar desde casa?',
      o: [
        'Abrir el escritorio remoto (3389) directamente a Internet',
        'Usar VPN con doble factor',
        'Usar el portátil de la empresa'
      ],
      a: 0,
      x: 'Es una puerta muy atacada.'
    },
    {
      q: 'La VPN crea…',
      o: ['Un túnel cifrado a través de Internet', 'Una Wi-Fi nueva', 'Una copia de seguridad'],
      a: 0,
      x: 'Lo que viaja dentro no se puede leer desde fuera.'
    },
    {
      q: 'WireGuard, IPsec y OpenVPN son…',
      o: ['Protocolos de VPN', 'Antivirus', 'Tipos de cable'],
      a: 0,
      x: 'Lo importante es que estén actualizados.'
    }
  ],
  prac: [
    {
      type: 'clas',
      t: '¿Seguro o arriesgado?',
      ins: 'Valora cada forma de conectarse.',
      cats: ['Seguro', 'Arriesgado'],
      items: [
        ['Conectarse por VPN con doble factor desde el portátil de la empresa.', 0, 'Túnel cifrado y factor extra.'],
        ['Abrir el escritorio remoto (3389) directamente a Internet.', 1, 'Es de lo más atacado.'],
        ['Revisar la contabilidad desde la Wi-Fi del aeropuerto sin VPN.', 1, 'Red pública sin protección.'],
        ['Dar acceso por VPN solo a las carpetas de su departamento.', 0, 'Mínimo privilegio.'],
        [
          'Conectarse por VPN desde un ordenador sin actualizar desde hace años.',
          1,
          'El equipo puede estar comprometido.'
        ]
      ]
    }
  ],
  cards: [
    ['¿Qué es una VPN?', 'Un túnel cifrado a través de Internet hasta otra red.'],
    ['VPN de acceso remoto', 'Une a una persona con la red de la empresa.'],
    ['VPN sitio a sitio', 'Une dos oficinas o redes.'],
    ['Protocolos de VPN', 'IPsec, SSL/TLS (OpenVPN) y WireGuard.'],
    ['Riesgo del puerto 3389 abierto', 'Expone el escritorio remoto a ataques desde Internet.'],
    [
      'Conectarse desde casa',
      'Portátil de la empresa al día, VPN con doble factor, solo lo necesario, y desconectar al terminar.'
    ]
  ],
  caso: 'Elena teletrabaja'
},

/* ---------------- 16 ---------------- */
{
  id: 16,
  ud: 2,
  ses: 'S29',
  ic: 'sirena',
  t: 'Respuesta ante incidentes',
  res: 'Preparación, detección y análisis, contención, erradicación, recuperación y lecciones aprendidas.',
  scr: [
    {
      h: 'Evento, alerta e incidente',
      p: [
        'Evento: cualquier cosa que ocurre en un sistema.',
        'Alerta: un evento que merece atención.',
        'Incidente: algo que compromete la confidencialidad, integridad o disponibilidad y exige respuesta.'
      ],
      ej: 'Un inicio de sesión es un evento. Cien fallidos seguidos son una alerta. Que entren con tu cuenta es un incidente.',
      caso: 'Un lunes, Juan ve que sus archivos tienen una extensión rara y aparece una nota pidiendo dinero. Es un incidente: falla la disponibilidad. Veamos cómo lo gestiona la gestoría, fase a fase.',
      chk: {
        q: 'Cien intentos fallidos de entrar con tu usuario son…',
        o: ['Una alerta', 'Un evento normal', 'Nada'],
        a: 0,
        x: 'Si al final entran con tu cuenta, ya es un incidente.'
      }
    },
    {
      h: '1. Preparación',
      p: [
        'Antes de que pase nada: responsables definidos, teléfonos de contacto, inventario, copias comprobadas y procedimientos escritos.',
        'Quien se prepara no improvisa.'
      ],
      paso: 1,
      caso: 'La gestoría ya tenía escrito a quién avisar, un teléfono de emergencia y copias de seguridad probadas. Por eso no improvisa.',
      an: {
        ic: '🧯',
        t: 'La preparación es el simulacro de incendios',
        x: 'Se ensaya antes de que pase: dónde están los extintores, quién avisa y por dónde se sale.',
        map: [['Preparación', 'Simulacro']]
      }
    },
    {
      h: '2. Detección y análisis',
      p: [
        'Confirmar qué pasa: qué equipo, desde cuándo, qué cuentas y datos están implicados.',
        'Anotar todo lo que se ve y se decide.'
      ],
      paso: 2,
      caso: 'Informática confirma que solo está afectado el ordenador de Juan desde las 8:40 y que entró por un adjunto. Lo apunta todo.'
    },
    {
      h: '3. Contención',
      p: [
        'Limitar el daño: aislar el equipo de la red, bloquear una cuenta, cortar una conexión.',
        'Sin destruir pruebas.'
      ],
      ej: 'Como cerrar la puerta de la habitación donde hay fuego para que no se extienda.',
      paso: 3,
      caso: 'Desconectan el cable y la Wi-Fi del ordenador de Juan y bloquean su cuenta. No lo apagan ni borran nada: hacen falta pruebas.',
      chk: {
        q: '¿Qué es lo primero que se hace con un equipo infectado?',
        o: ['Aislarlo de la red', 'Formatearlo enseguida', 'Seguir trabajando'],
        a: 0,
        x: 'Así no se extiende, sin destruir las pruebas.'
      }
    },
    {
      h: '4 y 5. Erradicación y recuperación',
      p: [
        'Erradicar: eliminar la causa (el malware, la cuenta intrusa, el fallo).',
        'Recuperar: volver a funcionar con normalidad, cambiar contraseñas y vigilar de cerca.'
      ],
      paso: 4,
      caso: 'Limpian el equipo, restauran los archivos desde la copia de la noche anterior y cambian las contraseñas de Juan. Vigilan de cerca unos días.',
      an: {
        ic: '🧹',
        t: 'Erradicar y recuperar es limpiar y volver a abrir',
        x: 'Después del incendio: quitar lo quemado (erradicar) y volver a abrir la tienda con todo revisado (recuperar).',
        map: [['Erradicación', 'Quitar lo quemado'], ['Recuperación', 'Reabrir con todo revisado']]
      }
    },
    {
      h: '6. Lecciones aprendidas',
      p: [
        'Reunirse después y preguntarse: ¿qué falló?, ¿qué funcionó?, ¿qué cambiamos?',
        'Así el siguiente incidente se gestiona mejor.'
      ],
      paso: 5,
      caso: 'En la reunión deciden: más formación sobre adjuntos y bloquear en el correo los archivos .exe. El siguiente susto será menor.',
      chk: {
        q: '¿Para qué sirve la reunión de lecciones aprendidas?',
        o: ['Para mejorar y que no vuelva a pasar igual', 'Para buscar un culpable', 'No sirve'],
        a: 0,
        x: 'Se mira qué falló y qué funcionó.'
      }
    },
    {
      h: 'Pruebas y cadena de custodia',
      p: [
        'Las pruebas deben guardarse intactas, anotando quién las tomó, cuándo y dónde están.',
        'Esa trazabilidad se llama cadena de custodia.'
      ],
      chk: {
        q: 'La cadena de custodia es…',
        o: [
          'Apuntar quién tomó cada prueba, cuándo y dónde está',
          'Una cadena para atar el servidor',
          'Un tipo de cifrado'
        ],
        a: 0,
        x: 'Garantiza que las pruebas no se han tocado.'
      },
      an: {
        ic: '🕵️',
        t: 'La cadena de custodia es la bolsa de pruebas de la policía',
        x: 'Cada prueba va en su bolsa precintada, con quién la cogió y cuándo. Si alguien la toca sin apuntarlo, ya no vale en un juicio.',
        map: [['Cadena de custodia', 'Bolsa de pruebas precintada']]
      }
    },
    {
      h: 'Comunicar bien',
      p: [
        'Avisar a quien corresponda: dirección, técnicos, responsable de privacidad y, si hace falta, a autoridades y afectados.',
        'Contar hechos confirmados, no suposiciones.'
      ],
      chk: {
        q: 'Al comunicar un incidente se cuentan…',
        o: ['Hechos confirmados', 'Suposiciones', 'Rumores'],
        a: 0,
        x: 'Lo que no está confirmado se dice que se está investigando.'
      }
    }
  ],
  quiz: [
    {
      q: 'Desconectar de la red un equipo infectado es parte de…',
      o: ['La preparación', 'La contención', 'Las lecciones aprendidas'],
      a: 1,
      x: 'Limita que el daño se extienda.'
    },
    {
      q: 'Registrar quién recogió una prueba, cuándo y dónde se guarda se llama…',
      o: ['Cadena de custodia', 'Hardening', 'Phishing'],
      a: 0,
      x: 'Garantiza que la prueba es fiable.'
    },
    {
      q: '¿Qué fase viene justo después de la detección y el análisis?',
      o: ['Recuperación', 'Contención', 'Preparación'],
      a: 1,
      x: 'Primero se frena el daño.'
    },
    {
      q: 'Restaurar los archivos desde la copia pertenece a la fase de…',
      o: ['Recuperación', 'Preparación', 'Detección'],
      a: 0,
      x: 'Volver a funcionar con normalidad.'
    },
    {
      q: 'Tener teléfonos de contacto y copias probadas antes de que pase nada es…',
      o: ['Preparación', 'Contención', 'Lecciones aprendidas'],
      a: 0,
      x: 'Quien se prepara no improvisa.'
    },
    {
      q: 'Bloquear la cuenta de un usuario comprometido es…',
      o: ['Contención', 'Erradicación', 'Preparación'],
      a: 0,
      x: 'Limita el daño mientras se investiga.'
    }
  ],
  prac: [
    {
      type: 'ord',
      t: 'Ordena las fases de respuesta',
      ins: 'Toca las fases en orden, de la primera a la última.',
      items: ['Preparación', 'Detección y análisis', 'Contención', 'Erradicación', 'Recuperación', 'Lecciones aprendidas']
    },
    {
      type: 'clas',
      t: '¿En qué fase estamos?',
      ins: 'Coloca cada acción en su fase de la respuesta.',
      cats: ['Preparación', 'Detección', 'Contención', 'Recuperación', 'Lecciones'],
      items: [
        ['Escribir a quién llamar si pasa algo', 0, 'Se hace antes.'],
        ['Averiguar desde cuándo está afectado el equipo', 1, 'Confirmar qué pasa.'],
        ['Desconectar el equipo de la red', 2, 'Limitar el daño.'],
        ['Restaurar los archivos desde la copia', 3, 'Volver a la normalidad.'],
        ['Reunirse para decidir qué cambiar', 4, 'Aprender para la próxima.'],
        ['Bloquear la cuenta comprometida', 2, 'Cortar el acceso.']
      ]
    }
  ],
  cards: [
    [
      'Evento, alerta, incidente',
      'Evento: algo que ocurre. Alerta: merece atención. Incidente: compromete la seguridad.'
    ],
    [
      'Fases de respuesta a incidentes',
      'Preparación, detección y análisis, contención, erradicación, recuperación y lecciones aprendidas.'
    ],
    ['¿Qué es la contención?', 'Limitar el daño sin destruir pruebas, por ejemplo aislando el equipo.'],
    ['¿Qué es la cadena de custodia?', 'El registro de quién tomó una prueba, cuándo y dónde se guarda.'],
    [
      '¿Qué es un indicador de compromiso (IoC)?',
      'Una pista de que un sistema ha sido atacado: una IP, un archivo o un dominio sospechoso.'
    ]
  ],
  caso: 'El lunes del virus en la gestoría',
  ruta: ['Preparación', 'Detección', 'Contención', 'Erradicación y recuperación', 'Lecciones']
},

/* ---------------- 17 ---------------- */
{
  id: 17,
  ud: 2,
  ses: 'S30',
  ic: 'disco',
  t: 'Copias de seguridad y continuidad',
  res: 'RPO es cuántos datos aceptas perder; RTO, cuánto tardas en volver. Copia completa, incremental y diferencial. Regla 3-2-1.',
  scr: [
    {
      h: 'Copia, réplica y alta disponibilidad',
      p: [
        'Copia: una foto de los datos en un momento, guardada aparte.',
        'Réplica: un duplicado al instante. Ojo: si borras algo, la réplica también lo borra.',
        'Alta disponibilidad: equipos de repuesto que toman el relevo si uno falla.'
      ],
      caso: 'Después del susto del virus, Carmen quiere hacer bien las copias de la peluquería. Primero aprende las palabras.',
      chk: {
        q: 'Borras un archivo sin querer. ¿Qué te salva?',
        o: ['Una copia de antes', 'Una réplica al instante', 'Nada'],
        a: 0,
        x: 'La réplica también lo habría borrado.'
      },
      an: {
        ic: '📸',
        t: 'Copia, réplica y alta disponibilidad son una foto, un espejo y un suplente',
        x: 'La copia es una foto de un momento. La réplica es un espejo: copia al instante, también los errores. La alta disponibilidad es un suplente que sale a jugar si el titular se lesiona.',
        map: [['Copia', 'Foto'], ['Réplica', 'Espejo'], ['Alta disponibilidad', 'Jugador suplente']]
      }
    },
    {
      h: 'RPO: cuántos datos puedes perder',
      p: [
        'Es la pérdida máxima de datos aceptable, medida en tiempo.',
        'RPO de 4 horas: aceptas perder como mucho las últimas 4 horas de trabajo.'
      ],
      ej: 'Si haces copia cada noche, podrías perder todo lo hecho durante el día.',
      caso: 'Carmen hace copia cada noche: como mucho perdería un día de citas. Su RPO es de 24 horas.'
    },
    {
      h: 'RTO: cuánto tardas en volver',
      p: [
        'Es el tiempo objetivo para que el servicio vuelva a funcionar.',
        'RTO de 2 horas: el servicio debe volver en 2 horas como máximo.'
      ],
      caso: 'Si el portátil se rompe un sábado, Carmen necesita las citas en 2 horas para seguir atendiendo. Su RTO es de 2 horas.',
      chk: {
        q: '«Necesito volver a funcionar en 2 horas.» ¿Es RPO o RTO?',
        o: ['RTO: tiempo para volver', 'RPO: datos que puedo perder'],
        a: 0,
        x: 'RTO mide el tiempo de vuelta; RPO, cuántos datos se pierden.'
      },
      an: {
        ic: '🚑',
        t: 'El RTO es lo que tarda la grúa',
        x: 'Cuánto tiempo puedes estar parado en la cuneta antes de que sea un problema serio.',
        map: [['RTO', 'Tiempo hasta volver a circular']]
      }
    },
    { h: 'Copia completa', p: ['Copia todo cada vez.', 'Restaurar es sencillo, pero ocupa mucho y tarda.'] },
    {
      h: 'Incremental y diferencial',
      p: [
        'Incremental: copia lo que ha cambiado desde la última copia, sea del tipo que sea. Ocupa poco, pero para restaurar necesitas toda la cadena.',
        'Diferencial: copia lo que ha cambiado desde la última completa. Para restaurar bastan la completa y la última diferencial.'
      ],
      chk: {
        q: 'La copia diferencial guarda lo que ha cambiado desde…',
        o: ['La última copia completa', 'La última copia de cualquier tipo', 'Siempre todo'],
        a: 0,
        x: 'Para restaurar bastan la completa y la última diferencial.'
      },
      an: {
        ic: '📔',
        t: 'Incremental y diferencial son formas de apuntar en el diario',
        x: 'Incremental: cada día apuntas solo lo nuevo de ese día. Diferencial: cada día apuntas todo lo que ha cambiado desde el domingo.',
        map: [['Incremental', 'Solo lo de hoy'], ['Diferencial', 'Todo desde la última completa']]
      }
    },
    {
      h: 'La regla 3-2-1',
      p: [
        '3 copias de los datos.',
        'En 2 soportes distintos (por ejemplo disco y nube).',
        '1 copia fuera del lugar principal.',
        'Una variante añade 1 copia desconectada o que no se puede modificar, contra el ransomware.'
      ],
      caso: 'Carmen: los datos en el portátil (1), una copia en un disco USB que desenchufa (2, otro soporte) y otra en la nube (3, fuera de la peluquería). Cumple el 3-2-1.',
      chk: {
        q: '¿Qué quiere decir el «1» de la regla 3-2-1?',
        o: ['Una copia fuera del lugar principal', 'Una sola copia', 'Copiar una vez al año'],
        a: 0,
        x: 'Por si hay un incendio o un robo en el local.'
      },
      an: {
        ic: '🔑',
        t: 'La regla 3-2-1 es tener tres copias de la llave de casa',
        x: 'Una la llevas tú, otra está en un cajón y otra la tiene tu hermana en su casa. Si pierdes una o se quema la casa, sigues pudiendo entrar.',
        map: [['3 copias', 'Tres llaves'], ['2 soportes', 'Bolsillo y cajón'], ['1 fuera', 'Casa de tu hermana']]
      }
    },
    {
      h: 'Proteger las copias',
      p: [
        'Cifrarlas, limitar quién puede borrarlas y guardar una desconectada.',
        'El ransomware busca y cifra también las copias a su alcance.'
      ],
      chk: {
        q: '¿Por qué conviene una copia desconectada?',
        o: ['Porque el ransomware cifra lo que tiene a su alcance', 'Porque ocupa menos', 'No conviene'],
        a: 0,
        x: 'Lo que no está enchufado no se puede cifrar.'
      }
    },
    {
      h: 'Probar la restauración',
      p: [
        'Una copia que nunca se ha probado puede no servir.',
        'Hay que restaurar de prueba de vez en cuando y medir cuánto se tarda.'
      ]
    },
    {
      h: 'Haz una prueba de restauración',
      p: [
        'Una vez al mes, por ejemplo:',
        '1. Elige un archivo o una carpeta de la copia.',
        '2. Restáuralo en otra carpeta (nunca encima del original).',
        '3. Ábrelo y comprueba que está completo y se lee bien.',
        '4. Apunta la fecha, cuánto has tardado y si ha funcionado.'
      ],
      caso: 'Carmen restaura la agenda de la semana pasada en una carpeta de prueba. Tarda diez minutos y se abre bien: sus copias sirven.'
    }
  ],
  quiz: [
    {
      q: 'La cantidad máxima de datos que aceptas perder se llama…',
      o: ['RTO', 'RPO', 'SAI'],
      a: 1,
      x: 'RPO: punto de recuperación.'
    },
    {
      q: 'La copia que guarda los cambios desde la última COMPLETA es…',
      o: ['Incremental', 'Diferencial', 'Réplica'],
      a: 1,
      x: 'Diferencial: siempre respecto a la última completa.'
    },
    {
      q: 'En la regla 3-2-1, el «1» significa…',
      o: ['Una copia al año', 'Una copia fuera del lugar principal', 'Un solo disco'],
      a: 1,
      x: 'Así un incendio o robo no se lleva todas las copias.'
    },
    {
      q: 'Haces copia cada noche y se rompe el disco a las 18:00. ¿Qué pierdes?',
      o: ['El trabajo de ese día', 'Nada', 'Todo el año'],
      a: 0,
      x: 'Lo hecho desde la última copia.'
    },
    {
      q: 'Una copia que nunca se ha probado…',
      o: ['Puede no servir cuando la necesites', 'Siempre funciona', 'Es ilegal'],
      a: 0,
      x: 'Hay que restaurar de prueba de vez en cuando.'
    },
    {
      q: 'La regla 3-2-1 es…',
      o: ['3 copias, 2 soportes, 1 fuera', '3 discos, 2 ordenadores, 1 nube', '3 días, 2 semanas, 1 mes'],
      a: 0,
      x: 'Y, mejor, una desconectada.'
    }
  ],
  prac: [
    {
      type: 'clas',
      t: '¿Qué tipo de copia es?',
      ins: 'Clasifica cada descripción.',
      cats: ['Completa', 'Incremental', 'Diferencial'],
      items: [
        ['Copia todos los archivos, siempre.', 0, 'Completa.'],
        ['Copia solo lo cambiado desde la copia de ayer, sea del tipo que sea.', 1, 'Incremental.'],
        ['Copia lo cambiado desde la completa del domingo.', 2, 'Diferencial.'],
        ['Para restaurar necesitas la completa y todas las copias posteriores.', 1, 'Incremental: toda la cadena.'],
        ['Para restaurar bastan la completa y la última de este tipo.', 2, 'Diferencial.']
      ]
    },
    {
      type: 'clas',
      t: '¿RPO o RTO?',
      ins: 'Decide de cuál se habla.',
      cats: ['RPO (datos que pierdo)', 'RTO (tiempo en volver)'],
      items: [
        ['La tienda online debe volver a funcionar en menos de 1 hora.', 1, 'Tiempo de recuperación.'],
        ['No podemos perder más de 15 minutos de pedidos.', 0, 'Pérdida de datos aceptable.'],
        ['Copia cada noche: como mucho perdemos un día de trabajo.', 0, 'Pérdida de datos.'],
        ['El servidor de nóminas puede estar parado hasta 2 días.', 1, 'Tiempo de parada.']
      ]
    }
  ],
  cards: [
    ['¿Qué es el RPO?', 'La pérdida máxima de datos aceptable, medida en tiempo.'],
    ['¿Qué es el RTO?', 'El tiempo objetivo para recuperar el servicio.'],
    ['Copia incremental', 'Cambios desde la última copia de cualquier tipo.'],
    ['Copia diferencial', 'Cambios desde la última copia completa.'],
    ['Regla 3-2-1', '3 copias, 2 soportes distintos, 1 fuera del lugar principal.'],
    ['¿Por qué una réplica no es una copia?', 'Porque si borras o cifras algo, la réplica también lo cambia.'],
    ['¿Qué hay que hacer con las copias?', 'Probar a restaurarlas de vez en cuando.'],
    [
      '¿Cómo se prueba una copia?',
      'Restaurar algo en otra carpeta, abrirlo, comprobar que está bien y apuntar fecha y tiempo.'
    ]
  ],
  caso: 'Las copias de Carmen'
},

/* ---------------- 18 ---------------- */
{
  id: 18,
  ud: 2,
  ses: 'S32',
  ic: 'wifi',
  t: 'Redes Wi-Fi seguras',
  res: 'Usar WPA3 o WPA2 con AES, nunca WEP. Red de invitados aparte, WPS desactivado y router actualizado.',
  scr: [
    {
      h: 'La Wi-Fi traspasa paredes',
      p: ['La señal llega a la calle y al piso de al lado.', 'Por eso hay que cifrarla y controlar quién se conecta.'],
      caso: 'Antonio ve que el móvil del vecino detecta su Wi-Fi «MOVISTAR_4F2A». Su red llega más allá de su piso.',
      an: {
        ic: '📻',
        t: 'La Wi-Fi es hablar por un walkie-talkie',
        x: 'Todo el que esté cerca con un aparato puede oír la conversación. Por eso hay que cifrarla.',
        map: [['Wi-Fi', 'Walkie-talkie'], ['Cifrado WPA3', 'Hablar en clave']]
      }
    },
    {
      h: 'Tipos de cifrado',
      p: [
        'WEP: antiguo y roto. No usar nunca.',
        'WPA: obsoleto.',
        'WPA2 con AES: aceptable.',
        'WPA3: el recomendado hoy.'
      ],
      chk: {
        q: '¿Qué cifrado elegirías hoy para tu Wi-Fi?',
        o: ['WPA3 (o WPA2 con AES)', 'WEP', 'Ninguno'],
        a: 0,
        x: 'WEP se rompe en minutos.'
      }
    },
    {
      h: 'Contraseña y WPS',
      p: [
        'La clave de la Wi-Fi debe ser larga.',
        'WPS (el botón para conectar sin clave) tiene fallos conocidos: mejor desactivarlo.'
      ],
      chk: {
        q: 'WPS, el botón para conectar sin clave, conviene…',
        o: ['Desactivarlo', 'Dejarlo siempre encendido', 'Usarlo con todos'],
        a: 0,
        x: 'Tiene fallos conocidos.'
      }
    },
    {
      h: 'Ocultar el nombre no protege',
      p: [
        'Ocultar el SSID (el nombre de la red) no es una medida de seguridad real.',
        'Con herramientas sencillas se descubre igual.'
      ],
      chk: {
        q: 'Ocultar el nombre de la Wi-Fi…',
        o: ['No protege de verdad', 'La hace invisible para siempre', 'Es lo más seguro'],
        a: 0,
        x: 'Se descubre con herramientas sencillas.'
      },
      an: {
        ic: '🏷️',
        t: 'Ocultar el nombre de la red es quitar el número del portal',
        x: 'La casa sigue ahí y cualquiera que pase la ve. Solo molesta a tus visitas.',
        map: [['Red oculta', 'Portal sin número']]
      }
    },
    {
      h: 'Riesgos habituales',
      p: [
        'Contraseñas débiles.',
        'Gemelo malvado: una Wi-Fi falsa con el mismo nombre que la del bar o el hotel.',
        'Wi-Fi públicas abiertas, donde otros pueden ver tu tráfico.'
      ],
      ej: 'En el aeropuerto aparecen dos redes «Aeropuerto_Gratis». Una puede ser trampa.',
      chk: {
        q: 'En un hotel hay dos redes «Hotel_Gratis». ¿Qué haces?',
        o: ['Preguntar en recepción cuál es la buena', 'Conectarte a la que tenga más señal', 'A las dos'],
        a: 0,
        x: 'Una puede ser un gemelo malvado.'
      }
    },
    {
      h: 'Separar redes',
      p: [
        'Red de invitados separada de la red de trabajo.',
        'Los aparatos inteligentes (cámaras, televisores) mejor en otra red aparte.'
      ],
      caso: 'Antonio crea una red de invitados para cuando vienen sus nietos con sus amigos, y pone la tele y la cámara en otra red aparte.',
      an: {
        ic: '🚪',
        t: 'Separar redes es tener una sala de espera',
        x: 'Las visitas esperan en la sala y no pasan a los despachos. La red de invitados es esa sala.',
        map: [['Red de invitados', 'Sala de espera'], ['Red interna', 'Despachos']]
      }
    },
    {
      h: 'Cuidar el router',
      p: [
        'Cambiar la contraseña de administración que trae de fábrica.',
        'Actualizar su firmware y desactivar la administración desde Internet.',
        'Vigilar si aparecen puntos de acceso no autorizados (rogue) conectados a la red.'
      ]
    },
    {
      h: 'Revisa tu router en 5 minutos',
      p: [
        '1. Entra en el panel del router (la dirección suele venir en la pegatina, por ejemplo 192.168.1.1).',
        '2. Cambia la contraseña de administración si es la de fábrica.',
        '3. En «Wi-Fi» o «Inalámbrico», elige WPA3 o WPA2-AES y una clave larga.',
        '4. Desactiva WPS y la administración desde Internet.',
        '5. Busca «Actualizar firmware» y actualiza.',
        '6. Activa la red de invitados si la necesitas.'
      ],
      caso: 'Antonio lo hace con la pegatina del router en la mano. Es su router y su casa: nunca se toca el router de otro.'
    }
  ],
  quiz: [
    {
      q: '¿Qué cifrado Wi-Fi es el recomendado hoy?',
      o: ['WEP', 'WPA', 'WPA3'],
      a: 2,
      x: 'WPA3; WPA2 con AES como mínimo.'
    },
    {
      q: 'Ocultar el nombre de la Wi-Fi…',
      o: ['La hace invisible a los atacantes', 'No es una protección real', 'Sustituye a la contraseña'],
      a: 1,
      x: 'Se descubre fácilmente.'
    },
    {
      q: 'Una Wi-Fi falsa con el mismo nombre que la del hotel se llama…',
      o: ['Gemelo malvado', 'Red de invitados', 'WPS'],
      a: 0,
      x: 'Imita a la red legítima para espiar.'
    },
    {
      q: 'La contraseña del panel del router…',
      o: ['Se cambia si es la de fábrica', 'Se deja la que viene', 'Se pega en el router'],
      a: 0,
      x: 'Las de fábrica son conocidas.'
    },
    {
      q: 'La tele inteligente y la cámara, mejor…',
      o: ['En una red aparte', 'En la misma red que el portátil del trabajo', 'Sin contraseña'],
      a: 0,
      x: 'Si una cae, no llega a lo demás.'
    },
    {
      q: 'Te conectas a una Wi-Fi pública abierta. ¿Qué evitas?',
      o: ['Entrar en el banco sin VPN', 'Leer el periódico', 'Mirar el tiempo'],
      a: 0,
      x: 'Otros podrían ver tu tráfico.'
    }
  ],
  prac: [
    {
      type: 'clas',
      t: 'Configura bien el router',
      ins: '¿Cada ajuste es recomendable o no?',
      cats: ['Recomendable', 'No recomendable'],
      items: [
        ['Usar cifrado WEP.', 1, 'Está roto desde hace años.'],
        ['Activar WPA3.', 0, 'Es el estándar actual.'],
        ['Dejar WPS activado.', 1, 'Tiene fallos conocidos.'],
        ['Crear una red de invitados separada.', 0, 'Aísla a las visitas.'],
        ['Mantener la contraseña «admin» del router.', 1, 'Es lo primero que prueban.'],
        ['Actualizar el firmware del router.', 0, 'Corrige vulnerabilidades.']
      ]
    },
    {
      type: 'ord',
      t: 'Revisa el router',
      ins: 'Ordena los pasos para revisar tu router.',
      items: [
        'Entrar en el panel del router',
        'Cambiar la contraseña de administración de fábrica',
        'Elegir WPA3 o WPA2-AES con una clave larga',
        'Desactivar WPS y la administración desde Internet',
        'Actualizar el firmware'
      ]
    }
  ],
  cards: [
    ['Cifrado Wi-Fi recomendado', 'WPA3. Como mínimo, WPA2 con AES.'],
    ['¿Por qué no usar WEP?', 'Está roto y se descifra en minutos.'],
    ['¿Qué es WPS y qué hacer con él?', 'Conexión con botón o PIN. Desactivarlo, tiene fallos.'],
    ['¿Qué es un gemelo malvado?', 'Una Wi-Fi falsa que imita el nombre de una real.'],
    ['¿Qué es un punto de acceso rogue?', 'Un punto de acceso no autorizado conectado a la red.'],
    [
      'Revisar el router en 5 minutos',
      'Contraseña del panel nueva, WPA3 o WPA2-AES, WPS y administración remota apagados, firmware al día y red de invitados.'
    ]
  ],
  caso: 'La Wi-Fi de casa de Antonio'
},

/* ---------------- 19 ---------------- */
{
  id: 19,
  ud: 2,
  ses: 'S33',
  ic: 'virus',
  t: 'Protección frente a malware',
  res: 'Entra por correo, USB, descargas y webs. Defensa en capas. Ante una infección: aislar, avisar y no pagar.',
  scr: [
    {
      h: 'Por dónde entra',
      p: [
        'Adjuntos y enlaces de correo.',
        'Memorias USB desconocidas.',
        'Programas descargados de webs no oficiales.',
        'Documentos con macros y webs comprometidas.'
      ],
      ej: 'Encontrar un USB en el aparcamiento y enchufarlo «para ver de quién es» es un clásico.',
      caso: 'Un empleado encuentra un USB en el aparcamiento con la etiqueta «Nóminas 2026». Le pica la curiosidad…',
      chk: {
        q: '¿Qué hace con el USB?',
        o: ['No lo enchufa y lo entrega a informática', 'Lo enchufa para ver de quién es', 'Se lo lleva a casa'],
        a: 0,
        x: 'Es un truco clásico para colar malware.'
      }
    },
    {
      h: 'Defensa en capas',
      p: [
        'Actualizaciones al día.',
        'Antivirus o EDR en todos los equipos.',
        'Usar cuentas sin permisos de administrador.',
        'Formación del personal y copias de seguridad.'
      ],
      chk: {
        q: '¿Por qué ayuda trabajar con una cuenta sin permisos de administrador?',
        o: ['Porque el malware tendrá menos poder', 'Porque va más rápido', 'No ayuda'],
        a: 0,
        x: 'Muchos programas dañinos necesitan esos permisos.'
      },
      an: {
        ic: '🛡️',
        t: 'La defensa en capas contra el malware es la higiene en un hospital',
        x: 'Lavarse las manos, mascarilla, guantes y vacunas: ninguna protege del todo, pero juntas casi nada se cuela.',
        map: [['Antivirus, parches, copias, cuidado', 'Manos, mascarilla, guantes, vacunas']]
      }
    },
    {
      h: 'Antes de abrir algo: pregúntate tres cosas',
      p: [
        '1. ¿Lo esperaba? Un adjunto o un USB que no esperabas merece desconfianza.',
        '2. ¿De dónde viene? Descarga programas solo de la web oficial o de la tienda del sistema.',
        '3. ¿Qué me pide? Si un documento pide «habilitar macros» o «habilitar contenido», no lo hagas sin preguntar.'
      ],
      caso: 'El USB del aparcamiento falla las tres: no se esperaba, nadie sabe de dónde viene y pediría abrir un archivo.',
      chk: {
        q: 'Un Word que te llega pide «Habilitar contenido». ¿Qué haces?',
        o: ['No habilitarlo y preguntar a informática', 'Habilitarlo para leerlo', 'Reenviarlo a todos'],
        a: 0,
        x: 'Las macros pueden ejecutar malware.'
      }
    },
    {
      h: 'Cómo se detecta',
      p: [
        'Por firmas: reconoce malware ya conocido.',
        'Por heurística y comportamiento: detecta acciones sospechosas, como cifrar cientos de archivos en un minuto.'
      ],
      chk: {
        q: 'El antivirus ve un programa que cifra cientos de archivos en un minuto. Lo detecta por…',
        o: ['Comportamiento', 'Firma', 'Casualidad'],
        a: 0,
        x: 'Aunque sea nuevo, lo que hace es sospechoso.'
      },
      an: {
        ic: '💉',
        t: 'Detectar por firmas es como la vacuna',
        x: 'Protege contra los virus que ya se conocen. Para los nuevos hace falta además vigilar los síntomas raros (comportamiento).',
        map: [['Firmas', 'Vacuna'], ['Comportamiento', 'Vigilar síntomas']]
      }
    },
    {
      h: 'Analizar sin riesgo',
      p: [
        'Nunca abrir un archivo sospechoso en tu equipo de trabajo.',
        'Se analiza en un entorno aislado: una máquina virtual o un sandbox, sin conexión a la red de la empresa.',
        'Cuidado al subir archivos a servicios públicos de análisis: pueden contener datos confidenciales.'
      ],
      chk: {
        q: '¿Dónde se analiza un archivo sospechoso?',
        o: ['En un entorno aislado (máquina virtual o sandbox)', 'En el ordenador de trabajo', 'En el móvil personal'],
        a: 0,
        x: 'Sin conexión a la red de la empresa.'
      },
      an: {
        ic: '🧪',
        t: 'Analizar sin riesgo es usar una sala de aislamiento',
        x: 'Si no sabes qué tiene un paciente, lo atiendes en una sala aparte para que no contagie al resto. El «sandbox» es esa sala para los archivos sospechosos.',
        map: [['Sandbox', 'Sala de aislamiento']]
      }
    },
    {
      h: 'Si sospechas una infección',
      p: [
        'Desconecta el equipo de la red (cable y Wi-Fi).',
        'Avisa enseguida al responsable de informática.',
        'No borres nada ni intentes arreglarlo por tu cuenta: pueden hacer falta pruebas.',
        'Ante un ransomware, no pagues: no garantiza recuperar nada.'
      ],
      caso: 'El empleado al final lo enchufó y aparecen ventanas raras. Desconecta el cable y la Wi-Fi, llama a informática y no toca nada más.',
      chk: {
        q: 'Te aparece un mensaje pidiendo dinero por tus archivos. ¿Pagas?',
        o: ['No: pagar no garantiza nada', 'Sí, rápido', 'Solo la mitad'],
        a: 0,
        x: 'Se avisa a informática y se recupera desde las copias.'
      },
      an: {
        ic: '🚒',
        t: 'Si sospechas una infección, actúa como con un incendio',
        x: 'Primero aíslas (cierras la puerta: desconectas el cable o la Wi-Fi), después avisas y no intentas apagarlo tú solo.',
        map: [['Desconectar de la red', 'Cerrar la puerta del fuego'], ['Avisar a informática', 'Llamar a los bomberos']]
      }
    }
  ],
  quiz: [
    {
      q: 'Tu ordenador empieza a renombrar archivos solo. ¿Qué haces primero?',
      o: ['Apagar y olvidarlo', 'Desconectarlo de la red y avisar', 'Pagar el rescate'],
      a: 1,
      x: 'Aislar evita que se propague. Después, avisar.'
    },
    {
      q: '¿Dónde se debe abrir un archivo sospechoso para analizarlo?',
      o: ['En el ordenador del jefe', 'En una máquina virtual aislada', 'En el móvil personal'],
      a: 1,
      x: 'Un entorno aislado evita contagios.'
    },
    {
      q: 'Encuentras un USB en la calle. ¿Qué haces?',
      o: ['Conectarlo para ver de quién es', 'Entregarlo sin conectarlo', 'Copiar lo que tenga'],
      a: 1,
      x: 'Puede llevar malware preparado para ejecutarse solo.'
    },
    {
      q: '¿Por dónde entra más a menudo el malware?',
      o: ['Por adjuntos y enlaces de correo', 'Por el teclado', 'Por la pantalla'],
      a: 0,
      x: 'Y por USB y descargas no oficiales.'
    },
    {
      q: 'Si sospechas que tu equipo está infectado, lo primero es…',
      o: ['Desconectarlo de la red', 'Borrar archivos', 'Seguir trabajando'],
      a: 0,
      x: 'Después avisas a informática.'
    },
    {
      q: 'Un EDR es…',
      o: ['Una protección avanzada que vigila el comportamiento del equipo', 'Un tipo de virus', 'Un cable de red'],
      a: 0,
      x: 'Va más allá del antivirus clásico.'
    }
  ],
  prac: [
    {
      type: 'ord',
      t: 'Ordena la respuesta ante una infección',
      ins: 'Toca los pasos en el orden correcto.',
      items: [
        'Desconectar el equipo de la red',
        'Avisar al responsable de informática',
        'Analizar qué ha pasado sin borrar pruebas',
        'Eliminar el malware y corregir el fallo',
        'Restaurar desde una copia limpia'
      ]
    },
    {
      type: 'clas',
      t: '¿Lo abrirías?',
      ins: 'Decide qué harías con cada cosa que te llega.',
      cats: ['Lo abro', 'No lo abro y pregunto'],
      items: [
        [
          'El PDF de la nómina que te envía RR. HH. desde el portal de siempre',
          0,
          'Lo esperabas y viene del sitio de siempre.'
        ],
        ['Un USB encontrado en el aparcamiento', 1, 'No sabes de dónde viene.'],
        ['Un Word de un desconocido que pide habilitar macros', 1, 'Las macros pueden ser malware.'],
        ['Un programa «gratis» de una web que no es la oficial', 1, 'Puede llevar algo escondido.'],
        ['La actualización de Windows desde Windows Update', 0, 'Es el canal oficial.'],
        ['Un archivo «factura.pdf.exe»', 1, 'Doble extensión: es un programa.']
      ]
    }
  ],
  cards: [
    ['Vías de entrada de malware', 'Correo, USB, descargas, macros y webs comprometidas.'],
    ['¿Qué es un sandbox?', 'Un entorno aislado para analizar archivos sin riesgo.'],
    ['Primer paso ante una infección', 'Desconectar el equipo de la red y avisar.'],
    ['¿Pagar un ransomware?', 'No. No garantiza recuperar los datos y financia a los delincuentes.'],
    ['¿Qué es un EDR?', 'Protección avanzada del equipo que vigila el comportamiento y permite responder.'],
    ['Antes de abrir algo, 3 preguntas', '¿Lo esperaba? ¿De dónde viene? ¿Qué me pide?']
  ],
  caso: 'El USB del aparcamiento'
},

/* ---------------- 20 ---------------- */
{
  id: 20,
  ud: 3,
  ses: 'S01 · Práctica 01',
  ic: 'terminal',
  t: 'Primeros pasos con Linux',
  caso: 'La primera terminal de Rosa',
  ruta: [
    'Abrir la terminal',
    'Saber dónde estoy',
    'Moverme',
    'Crear y escribir',
    'Copiar y mover',
    'Borrar con cuidado',
    'Consultar el equipo'
  ],
  res: 'La terminal es una ventana donde le das órdenes al ordenador escribiendo. Primero mira dónde estás (pwd) y qué hay (ls). Muévete con cd y vuelve atrás con cd .. . Crea carpetas con mkdir y archivos con touch; escribe con echo y > (borra lo anterior) o >> (añade al final), y lee con cat. Copia con cp, mueve o renombra con mv, y borra con rm y rmdir, que no piden confirmación. Lee siempre un comando antes de pulsar Intro.',
  scr: [
    {
      h: 'Linux, Ubuntu y la terminal',
      paso: 1,
      p: [
        'Linux es un sistema operativo, como Windows. Ubuntu es una de sus versiones más conocidas y gratuitas.',
        'La mayoría de servidores de internet funcionan con Linux, por eso en seguridad hay que saber manejarlo.',
        'En clase lo usamos dentro de Windows, con una herramienta llamada WSL. Se abre desde el menú de inicio, buscando «Ubuntu».'
      ],
      caso: 'Rosa trabaja en la gestoría y nunca ha usado Linux. Hoy abre Ubuntu por primera vez y ve una ventana negra con letras. Vamos a acompañarla, comando a comando.',
      an: {
        ic: '🍳',
        t: 'Linux es la receta y Ubuntu es el plato',
        x: 'Hay una receta base, que es Linux, y cada cocinero la prepara a su manera: Ubuntu, Debian, Fedora… Todas son Linux, con distinto aspecto.',
        map: [
          ['Linux', 'La receta'],
          ['Ubuntu', 'Un plato hecho con esa receta'],
          ['WSL', 'Cocinarlo dentro de la cocina de Windows']
        ]
      },
      chk: {
        q: '¿Qué es Ubuntu?',
        o: ['Una versión de Linux, gratuita y muy usada', 'Un antivirus', 'Un programa de Windows para escribir textos'],
        a: 0,
        x: 'Ubuntu es Linux. En clase lo abrimos dentro de Windows gracias a WSL.'
      }
    },
    {
      h: 'Qué es la terminal',
      paso: 1,
      p: [
        'La terminal es una ventana donde le das órdenes al ordenador escribiendo, en lugar de pulsar con el ratón.',
        'Cada orden se llama comando. Escribes el comando, pulsas Intro y el ordenador responde debajo.',
        'Parece difícil, pero solo hace falta aprender unas pocas palabras, y siempre son las mismas.'
      ],
      an: {
        ic: '🍽️',
        t: 'La terminal es pedir en la barra de un bar',
        x: 'Con el ratón eliges de la carta con fotos. En la terminal le dices al camarero exactamente lo que quieres, con palabras cortas. Si lo pides bien, te lo sirve enseguida.',
        map: [
          ['Ratón y ventanas', 'Carta con fotos'],
          ['Terminal', 'Pedir de palabra en la barra'],
          ['Comando', 'Lo que pides']
        ]
      },
      chk: {
        q: '¿Qué es un comando?',
        o: ['Una orden que escribes en la terminal', 'Un tipo de virus', 'Una carpeta de Linux'],
        a: 0,
        x: 'Escribes el comando, pulsas Intro y el ordenador lo ejecuta.'
      }
    },
    {
      h: 'El prompt: Linux te está esperando',
      paso: 1,
      p: [
        'Al abrir la terminal ves una línea como esta: usuario arroba equipo, dos puntos, una virgulilla y el símbolo del dólar.',
        'Se llama prompt. Te dice quién eres, en qué ordenador estás y en qué carpeta. La virgulilla significa tu carpeta personal. El dólar indica que eres un usuario normal, no el administrador.',
        'Los comandos se escriben después del dólar. El dólar no se escribe.'
      ],
      tabla: {
        head: ['Parte', 'Qué significa'],
        rows: [
          ['alumno', 'Tu nombre de usuario'],
          ['@equipo', 'El nombre del ordenador'],
          ['~', 'Tu carpeta personal (/home/alumno)'],
          ['$', 'Usuario normal: ya puedes escribir']
        ]
      },
      an: {
        ic: '📞',
        t: 'El prompt es el «¿Dígame?» del teléfono',
        x: 'Cuando descuelgan y dicen «¿Dígame?», sabes que ya puedes hablar. Cuando ves el dólar, sabes que ya puedes escribir tu comando.',
        map: [['Prompt', '«¿Dígame?»'], ['Escribir el comando', 'Hablar']]
      },
      chk: {
        q: 'Ves «alumno@equipo:~$». ¿Qué tienes que escribir?',
        o: ['Solo el comando, después del dólar', 'El dólar y luego el comando', 'Tu contraseña'],
        a: 0,
        x: 'El dólar ya lo pone Linux. Tú escribes solo el comando y pulsas Intro.'
      }
    },
    {
      h: 'Carpetas en Linux: un árbol',
      paso: 2,
      p: [
        'En Linux, a las carpetas se les llama directorios. Todo cuelga de una carpeta principal que se escribe con una barra: /.',
        'Tu carpeta personal está en /home/alumno. Ahí es donde trabajarás.',
        'Una ruta es el camino hasta un archivo, con las carpetas separadas por barras: /home/alumno/PracticaLinux/presentacion.txt.'
      ],
      an: {
        ic: '🌳',
        t: 'El sistema de archivos es un árbol puesto del revés',
        x: 'La raíz, que es /, está arriba. De ella salen las ramas, que son las carpetas, y en las puntas están las hojas, que son los archivos. La ruta es el camino desde la raíz hasta la hoja.',
        map: [['/', 'La raíz'], ['Directorio', 'Una rama'], ['Archivo', 'Una hoja'], ['Ruta', 'El camino hasta la hoja']]
      },
      chk: {
        q: '¿Qué es /home/alumno?',
        o: ['La ruta de la carpeta personal del usuario alumno', 'Un comando', 'El nombre del ordenador'],
        a: 0,
        x: 'Es el camino desde la raíz (/) pasando por home hasta la carpeta de alumno.'
      }
    },
    {
      h: '¿Dónde estoy? pwd',
      paso: 2,
      p: [
        'El primer comando es pwd. Significa «muestra la carpeta en la que estoy trabajando».',
        'Responde con la ruta completa, por ejemplo /home/alumno.',
        'Úsalo siempre que te pierdas: es como mirar el cartel de la estación.'
      ],
      caso: 'Rosa escribe pwd y pulsa Intro. La terminal responde /home/alumno: está en su carpeta personal.',
      an: {
        ic: '📍',
        t: 'pwd es el punto rojo de «Usted está aquí»',
        x: 'En los planos de los centros comerciales hay un punto que te dice dónde estás. pwd hace lo mismo dentro del árbol de carpetas.',
        map: [['pwd', '«Usted está aquí»']]
      },
      chk: {
        q: 'Te has perdido entre carpetas. ¿Qué escribes?',
        o: ['pwd', 'rm', 'touch'],
        a: 0,
        x: 'pwd te dice la ruta completa de la carpeta donde estás.'
      }
    },
    {
      h: '¿Qué hay aquí? ls',
      paso: 2,
      p: [
        'ls muestra lo que hay en la carpeta: archivos y otras carpetas.',
        'ls -l lo muestra en forma de lista con detalles: permisos, dueño, tamaño y fecha.',
        'ls -la añade los archivos ocultos, cuyo nombre empieza por un punto. Las letras con guion, como -l, se llaman opciones.'
      ],
      tabla: {
        head: ['Comando', 'Qué muestra'],
        rows: [
          ['ls', 'Solo los nombres'],
          ['ls -l', 'Lista con detalles'],
          ['ls -la', 'Lista con detalles y archivos ocultos'],
          ['ls -R', 'También lo que hay dentro de cada subcarpeta']
        ]
      },
      an: {
        ic: '🗄️',
        t: 'ls es abrir el cajón y mirar',
        x: 'ls es echar un vistazo rápido al cajón. ls -l es sacar cada cosa y leer su etiqueta. ls -la es mirar también lo que está escondido al fondo.',
        map: [['ls', 'Vistazo rápido'], ['ls -l', 'Leer las etiquetas'], ['ls -a', 'Mirar al fondo del cajón']]
      },
      chk: {
        q: '¿Qué opción muestra también los archivos ocultos?',
        o: ['-a', '-l', '-R'],
        a: 0,
        x: 'La a viene de «all», todos. Los ocultos empiezan por un punto, como .bashrc.'
      }
    },
    {
      h: 'Crear carpetas y entrar: mkdir y cd',
      paso: 3,
      p: [
        'mkdir crea una carpeta. Por ejemplo, mkdir PracticaLinux.',
        'cd te mete dentro de una carpeta: cd PracticaLinux. Después, pwd lo confirma.',
        'Para volver a la carpeta de arriba se escribe cd y dos puntos: cd .. . Y cd solo, sin nada, te lleva siempre a tu carpeta personal.'
      ],
      caso: 'Rosa escribe mkdir PracticaLinux, después cd PracticaLinux, y comprueba con pwd: /home/alumno/PracticaLinux.',
      an: {
        ic: '🏢',
        t: 'cd es moverse por las habitaciones de una casa',
        x: 'cd Cocina es entrar en la cocina. cd .. es salir al pasillo, a la habitación de la que venías. cd a secas es volver a la entrada de tu casa.',
        map: [
          ['cd Carpeta', 'Entrar en una habitación'],
          ['cd ..', 'Salir al pasillo'],
          ['cd', 'Volver a la entrada'],
          ['mkdir', 'Construir una habitación nueva']
        ]
      },
      chk: {
        q: '¿Qué hace cd .. ?',
        o: ['Sube a la carpeta de arriba (la carpeta padre)', 'Borra la carpeta actual', 'Crea una carpeta llamada ..'],
        a: 0,
        x: 'Los dos puntos significan «la carpeta que me contiene».'
      }
    },
    {
      h: 'Crear un archivo y escribir en él',
      paso: 4,
      p: [
        'touch crea un archivo vacío: touch presentacion.txt.',
        'echo escribe un texto. Si después pones el símbolo mayor que y un archivo, el texto se guarda en ese archivo: echo "Hola, estoy aprendiendo Linux" > presentacion.txt.',
        'cat muestra lo que hay dentro de un archivo: cat presentacion.txt.'
      ],
      caso: 'Rosa crea presentacion.txt, le escribe su primera frase con echo y la lee con cat. Funciona.',
      an: {
        ic: '📝',
        t: 'touch, echo y cat son el folio, el bolígrafo y las gafas',
        x: 'touch pone un folio en blanco sobre la mesa. echo escribe en él. cat te pones las gafas y lo lees.',
        map: [['touch', 'Folio en blanco'], ['echo … >', 'Escribir'], ['cat', 'Leer']]
      },
      chk: {
        q: '¿Qué comando muestra el contenido de un archivo?',
        o: ['cat', 'touch', 'mkdir'],
        a: 0,
        x: 'cat enseña el texto del archivo en la pantalla.'
      }
    },
    {
      h: 'Cuidado: uno o dos símbolos mayor que',
      paso: 4,
      p: [
        'Con un solo mayor que, el archivo se sobrescribe: lo que había antes desaparece y queda solo lo nuevo.',
        'Con dos, se añade al final y lo de antes se conserva.',
        'Es un error muy común borrar un archivo sin querer por poner uno en vez de dos.'
      ],
      tabla: {
        head: ['Símbolo', 'Qué hace', 'Ejemplo'],
        rows: [
          ['>', 'Borra lo que había y escribe', 'echo "Hola" > notas.txt'],
          ['>>', 'Añade al final', 'echo "Adiós" >> notas.txt']
        ]
      },
      an: {
        ic: '📼',
        t: '> es grabar encima de una cinta, >> es seguir escribiendo en la libreta',
        x: 'Grabar encima de una cinta borra lo que había. Escribir en la siguiente línea de la libreta conserva todo lo anterior.',
        map: [['>', 'Grabar encima'], ['>>', 'Escribir debajo']]
      },
      chk: {
        q: 'Quieres añadir una línea a tareas.txt sin perder lo que tiene. ¿Qué usas?',
        o: ['>>', '>', 'rm'],
        a: 0,
        x: 'Dos símbolos mayor que añaden al final. Uno solo sobrescribiría todo.'
      }
    },
    {
      h: 'Copiar, mover y renombrar: cp y mv',
      paso: 5,
      p: [
        'cp copia un archivo y deja el original: cp presentacion.txt copia.txt.',
        'mv mueve un archivo a otra carpeta: mv copia.txt Documentos/.',
        'mv también sirve para cambiar el nombre: mv copia.txt presentacion_copia.txt. En Linux, renombrar es mover a un nombre nuevo.'
      ],
      caso: 'Rosa hace una copia de su presentación, le cambia el nombre y la guarda en una carpeta Documentos.',
      an: {
        ic: '📠',
        t: 'cp es la fotocopiadora y mv es cambiar el papel de bandeja',
        x: 'Con la fotocopiadora tienes dos papeles. Al cambiar un papel de bandeja, o ponerle otra etiqueta, sigue habiendo uno solo.',
        map: [['cp', 'Fotocopia: quedan dos'], ['mv', 'Cambiar de sitio o de etiqueta: queda uno']]
      },
      chk: {
        q: '¿Qué pasa con mv archivo.txt nuevo.txt?',
        o: [
          'El archivo cambia de nombre a nuevo.txt',
          'Se crea una copia y quedan los dos',
          'Se borra archivo.txt para siempre'
        ],
        a: 0,
        x: 'mv dentro de la misma carpeta es renombrar. Sigue habiendo un solo archivo.'
      }
    },
    {
      h: 'Borrar: rm y rmdir, sin papelera',
      paso: 6,
      p: [
        'rm borra archivos. rmdir borra carpetas, pero solo si están vacías.',
        'Atención: en la terminal no hay papelera ni confirmación. Lo que borras desaparece.',
        'Nunca escribas rm -rf: borra carpetas enteras con todo dentro, sin preguntar. Y en estas primeras prácticas tampoco uses sudo, que da poderes de administrador.'
      ],
      an: {
        ic: '🗑️',
        t: 'rm es la trituradora de papel',
        x: 'En Windows, borrar es tirar a la papelera: se puede sacar. En la terminal, rm es meter el papel en la trituradora: no se recupera.',
        map: [['Borrar en Windows', 'Papelera'], ['rm', 'Trituradora'], ['rmdir', 'Tirar una caja, solo si está vacía']]
      },
      chk: {
        q: '¿Qué diferencia hay entre rm y rmdir?',
        o: [
          'rm borra archivos; rmdir borra carpetas vacías',
          'Son lo mismo',
          'rmdir borra carpetas aunque tengan cosas dentro'
        ],
        a: 0,
        x: 'rmdir se niega si la carpeta tiene algo dentro. Es una protección.'
      }
    },
    {
      h: 'Preguntarle cosas al equipo',
      paso: 7,
      p: ['Hay comandos que no cambian nada: solo te informan. Son perfectos para practicar sin miedo.'],
      tabla: {
        head: ['Comando', 'Qué te dice'],
        rows: [
          ['whoami', 'Con qué usuario estás'],
          ['hostname', 'Cómo se llama el ordenador'],
          ['date', 'La fecha y la hora'],
          ['uname -a', 'Información del núcleo de Linux (el kernel)'],
          ['df -h', 'Cuánto espacio queda en el disco'],
          ['free -h', 'Cuánta memoria hay y cuánta se usa'],
          ['history', 'Los comandos que has escrito'],
          ['clear', 'Limpia la pantalla']
        ]
      },
      an: {
        ic: '🩺',
        t: 'Estos comandos son el chequeo médico del ordenador',
        x: 'Igual que el médico mira tu tensión, tu peso y tu historial, estos comandos miran el disco, la memoria y lo que has hecho.',
        map: [['df -h', 'Cuánto cabe aún'], ['free -h', 'Cuánta energía queda'], ['history', 'El historial médico']]
      },
      chk: {
        q: '¿Qué comando muestra los comandos que has escrito antes?',
        o: ['history', 'whoami', 'clear'],
        a: 0,
        x: 'history lista tus comandos. En seguridad sirve para ver qué se hizo en un equipo.'
      }
    },
    {
      h: 'Por qué esto importa en seguridad',
      paso: 8,
      p: [
        'Muchos servidores no tienen ratón ni ventanas: solo terminal. Para revisarlos, hay que saber movernos con comandos.',
        'whoami y hostname confirman en qué usuario y qué equipo estás antes de tocar nada. history ayuda a ver qué se hizo.',
        'La regla de oro: lee y entiende un comando antes de pulsar Intro. No copies comandos de internet que no entiendas.'
      ],
      caso: 'Al terminar, Rosa ha creado carpetas, archivos y copias sin romper nada. Y ha aprendido a mirar dos veces antes de pulsar Intro.',
      an: {
        ic: '✂️',
        t: 'Mide dos veces, corta una',
        x: 'Como dicen los carpinteros: antes de cortar, se mide dos veces. Antes de pulsar Intro, se lee el comando dos veces.',
        map: [['Leer el comando', 'Medir'], ['Pulsar Intro', 'Cortar']]
      }
    }
  ],
  quiz: [
    {
      q: '¿Qué comando te dice en qué carpeta estás?',
      o: ['pwd', 'ls', 'cd'],
      a: 0,
      x: 'pwd muestra la ruta completa de la carpeta actual.'
    },
    {
      q: '¿Qué comando crea una carpeta?',
      o: ['mkdir', 'touch', 'cat'],
      a: 0,
      x: 'mkdir viene de «make directory», crear directorio.'
    },
    {
      q: '¿Qué diferencia hay entre > y >>?',
      o: ['> sobrescribe el archivo; >> añade al final', '> añade y >> sobrescribe', 'No hay diferencia'],
      a: 0,
      x: 'Con un solo símbolo se pierde lo que había.'
    },
    {
      q: '¿Qué comando copia un archivo?',
      o: ['cp', 'mv', 'rm'],
      a: 0,
      x: 'cp copia y deja el original. mv mueve o renombra.'
    },
    {
      q: '¿Qué hace cd .. ?',
      o: ['Sube a la carpeta padre', 'Entra en tu carpeta personal siempre', 'Borra la carpeta'],
      a: 0,
      x: 'Los dos puntos son la carpeta que contiene a la actual.'
    },
    {
      q: '¿Qué información da uname -a?',
      o: ['Datos del núcleo (kernel) de Linux', 'El usuario actual', 'El espacio libre del disco'],
      a: 0,
      x: 'uname -a muestra la versión del kernel y del sistema.'
    },
    {
      q: '¿Para qué sirve history?',
      o: ['Para ver los comandos escritos antes', 'Para borrar el historial del navegador', 'Para ver la fecha'],
      a: 0,
      x: 'history lista los comandos que has escrito en la terminal.'
    },
    {
      q: '¿Qué pasa al ejecutar rmdir en una carpeta que tiene archivos?',
      o: ['No la borra y avisa de que no está vacía', 'La borra con todo dentro', 'La mueve a la papelera'],
      a: 0,
      x: 'rmdir solo borra carpetas vacías. Es una protección contra errores.'
    }
  ],
  prac: [
    {
      type: 'terminal',
      modo: 'guiada',
      t: 'Terminal de prácticas: la práctica guiada',
      ins: 'Una terminal de Ubuntu de mentira, dentro de la web. Escribe los comandos y pulsa Intro. No puedes romper nada: si te equivocas, pulsa «Empezar de nuevo».'
    },
    {
      type: 'terminal',
      modo: 'reto',
      t: 'El reto: la carpeta ExamenLinux',
      ins: 'Hazlo sin copiar los comandos: la lista de la derecha se marca sola cuando cada paso está bien hecho. Si te atascas, pulsa «Pista».'
    },
    {
      type: 'clas',
      t: '¿Qué comando uso?',
      ins: 'Elige el comando que hace cada cosa.',
      cats: ['pwd', 'ls', 'cd', 'cp', 'mv'],
      items: [
        ['Saber en qué carpeta estoy', 0, 'pwd muestra la ruta actual.'],
        ['Ver qué archivos hay en la carpeta', 1, 'ls lista el contenido.'],
        ['Entrar en la carpeta Documentos', 2, 'cd Documentos.'],
        ['Hacer una copia de apuntes.txt', 3, 'cp apuntes.txt copia.txt.'],
        ['Cambiar el nombre de un archivo', 4, 'mv viejo.txt nuevo.txt.'],
        ['Volver a la carpeta de arriba', 2, 'cd .. .'],
        ['Ver también los archivos ocultos', 1, 'ls -la.'],
        ['Llevar un archivo a otra carpeta', 4, 'mv archivo.txt Copias/.']
      ]
    }
  ],
  cards: [
    ['¿Qué es la terminal?', 'Una ventana donde das órdenes al ordenador escribiendo comandos.'],
    [
      '¿Qué es el prompt?',
      'La línea usuario@equipo:~$ que indica que Linux espera un comando. El $ no se escribe.'
    ],
    ['pwd', 'Muestra la carpeta en la que estás (la ruta completa).'],
    ['ls, ls -l, ls -la', 'Lista el contenido; -l con detalles; -a también los ocultos.'],
    ['cd y cd ..', 'cd entra en una carpeta; cd .. sube a la carpeta padre; cd solo te lleva a casa.'],
    ['mkdir y touch', 'mkdir crea carpetas; touch crea archivos vacíos.'],
    ['> frente a >>', '> sobrescribe el archivo; >> añade al final.'],
    ['cat', 'Muestra el contenido de un archivo de texto.'],
    ['cp y mv', 'cp copia (quedan dos); mv mueve o cambia el nombre (queda uno).'],
    ['rm y rmdir', 'rm borra archivos; rmdir borra carpetas vacías. No hay papelera.'],
    ['whoami, hostname, uname -a', 'Usuario actual, nombre del equipo e información del kernel.'],
    [
      'Regla de oro de la terminal',
      'Lee y entiende el comando antes de pulsar Intro. No uses sudo ni rm -rf al empezar.'
    ]
  ]
},

/* ---------------- 21 ---------------- */
{
  id: 21,
  ud: 4,
  ses: 'Tema extra',
  ic: 'chispa',
  t: 'Cómo usar la inteligencia artificial',
  caso: 'Carmen le pide ayuda a la IA',
  ruta: ['Qué es', 'Tipos de IA', 'Cuál elegir', 'La receta del prompt', 'Usarla con seguridad'],
  res: 'Una IA generativa crea textos, imágenes, voz o vídeo a partir de lo que le pides. Las de conversación (ChatGPT, Gemini, Claude, Copilot) sirven para escribir, resumir y explicar; Perplexity busca con fuentes; otras crean imágenes, vídeo o música. Un buen prompt lleva rol, tarea, contexto, formato, tono y límites, y se mejora conversando. Comprueba siempre lo importante, no pegues datos personales ni secretos, y desconfía de audios y vídeos que pidan dinero o urgencia.',
  scr: [
    {
      h: 'Qué es la inteligencia artificial generativa',
      paso: 1,
      p: [
        'La inteligencia artificial, o IA, son programas que han aprendido de millones de textos, fotos y sonidos.',
        'La IA generativa es la que crea cosas nuevas a partir de lo que le pides: un texto, un resumen, una imagen, una voz o un vídeo.',
        'Lo que le escribes para pedirle algo se llama prompt. Es una palabra inglesa que significa «instrucción» o «indicación».'
      ],
      caso: 'Carmen, la de la peluquería, quiere escribir un aviso para sus clientas sobre la nueva política de citas. No sabe por dónde empezar y decide probar con una IA.',
      an: {
        ic: '🤖',
        t: 'La IA es un ayudante en prácticas muy leído',
        x: 'Ha leído casi todo y escribe muy rápido, pero no conoce tu negocio y a veces se inventa cosas con mucha seguridad. Le das instrucciones claras y revisas su trabajo.',
        map: [
          ['IA', 'Ayudante en prácticas'],
          ['Prompt', 'Las instrucciones que le das'],
          ['Revisar', 'Lo que hace siempre un buen jefe']
        ]
      },
      chk: {
        q: '¿Qué es un prompt?',
        o: ['Lo que le escribes a la IA para pedirle algo', 'Un virus de la IA', 'El nombre de una empresa de IA'],
        a: 0,
        x: 'El prompt es tu instrucción. Cuanto más clara, mejor resultado.'
      }
    },
    {
      h: 'Cómo «piensa» una IA de texto',
      paso: 1,
      p: [
        'Una IA de texto no busca la respuesta en un libro: escribe la continuación más probable de lo que le has dicho, palabra a palabra.',
        'Por eso suena muy segura incluso cuando se equivoca. A estos errores inventados se les llama «alucinaciones».',
        'Algunas IA pueden buscar en internet y citar de dónde sacan la información. Si no lo hacen, sus datos pueden estar desactualizados.'
      ],
      an: {
        ic: '🗣️',
        t: 'La IA es como el autocompletar del móvil, pero gigante',
        x: 'El móvil te sugiere la siguiente palabra. La IA hace lo mismo con frases enteras y párrafos, tan bien que parece que entiende. Pero sigue adivinando.',
        map: [
          ['Autocompletar del móvil', 'Una palabra'],
          ['IA generativa', 'Textos enteros'],
          ['Alucinación', 'Una adivinanza equivocada dicha con seguridad']
        ]
      },
      chk: {
        q: 'La IA te da una ley con número y fecha. ¿Qué haces?',
        o: [
          'La compruebo en una fuente oficial antes de usarla',
          'Me la creo porque suena muy segura',
          'La copio en un documento para clientes'
        ],
        a: 0,
        x: 'Las IA pueden inventarse datos con mucha seguridad. Lo importante se comprueba siempre.'
      }
    },
    {
      h: 'Tipos de IA según lo que crean',
      paso: 2,
      p: ['Hay IA especializadas en distintas cosas. Muchas ya mezclan varias, pero conviene conocer los tipos.'],
      tabla: {
        head: ['Tipo', 'Qué hace', 'Ejemplos'],
        rows: [
          [
            'Conversación (chatbots)',
            'Escribe, resume, traduce, explica y responde preguntas',
            'ChatGPT, Gemini, Claude, Copilot, Meta AI'
          ],
          [
            'Buscadores con IA',
            'Buscan en internet y responden citando las fuentes',
            'Perplexity, el modo IA de Google'
          ],
          [
            'Imágenes',
            'Crean o editan fotos e ilustraciones',
            'Midjourney, Adobe Firefly, Canva, y los propios chatbots'
          ],
          ['Vídeo', 'Crean vídeos cortos a partir de un texto o una foto', 'Sora, Veo, Runway, Kling'],
          ['Voz y música', 'Leen textos con voz natural, imitan voces o componen canciones', 'ElevenLabs, Suno']
        ]
      },
      an: {
        ic: '🧰',
        t: 'Los tipos de IA son las herramientas de una caja',
        x: 'No usas el martillo para atornillar. Cada IA tiene su herramienta fuerte, aunque algunas, como una navaja suiza, sirven para varias cosas.',
        map: [
          ['Chatbot', 'Navaja suiza'],
          ['IA de imágenes', 'Pinceles'],
          ['IA de vídeo', 'Cámara'],
          ['IA de voz', 'Micrófono']
        ]
      },
      chk: {
        q: 'Necesitas una respuesta con enlaces a las fuentes para comprobarla. ¿Qué tipo usas?',
        o: ['Un buscador con IA, como Perplexity', 'Un generador de música', 'Un generador de vídeo'],
        a: 0,
        x: 'Los buscadores con IA responden citando de dónde sacan cada dato, y así puedes comprobarlo.'
      }
    },
    {
      h: 'Los grandes asistentes y sus puntos fuertes',
      paso: 3,
      p: [
        'Todos hacen bastante bien lo básico: escribir, resumir, traducir y explicar. Se diferencian en sus puntos fuertes y en dónde están integrados.',
        'Cambian muy rápido: cada pocos meses salen versiones nuevas. Esta tabla es una orientación de finales de 2026.'
      ],
      tabla: {
        head: ['Asistente', 'Empresa', 'Destaca en'],
        rows: [
          ['ChatGPT', 'OpenAI', 'Todoterreno: conversación, ideas, imágenes y voz. El más conocido'],
          [
            'Gemini',
            'Google',
            'Va unido a Gmail, Drive, el móvil Android y la búsqueda de Google. Bueno con fotos y vídeo'
          ],
          ['Claude', 'Anthropic', 'Textos largos y documentos, redacción cuidada y programación'],
          ['Copilot', 'Microsoft', 'Va dentro de Word, Excel, Outlook y Windows'],
          ['Perplexity', 'Perplexity', 'Buscar información actual con fuentes citadas'],
          ['Meta AI', 'Meta', 'Está dentro de WhatsApp, Instagram y Facebook']
        ]
      },
      an: {
        ic: '🚗',
        t: 'Elegir IA es como elegir coche',
        x: 'Todos te llevan de un sitio a otro. Uno es más cómodo en ciudad y otro aguanta mejor los viajes largos. Lo importante es que sepas conducir, y eso es escribir buenos prompts.',
        map: [['La IA', 'El coche'], ['Tu prompt', 'Cómo conduces']]
      },
      chk: {
        q: 'Trabajas todo el día con Word y Outlook. ¿Qué asistente te queda más a mano?',
        o: ['Copilot, porque está integrado en esos programas', 'Un generador de vídeo', 'Ninguno, no sirven para eso'],
        a: 0,
        x: 'Copilot va dentro de los programas de Microsoft. Gemini hace lo mismo con los de Google.'
      }
    },
    {
      h: 'Para qué te puede servir en el día a día',
      paso: 3,
      p: [
        'Redactar o mejorar un correo, un aviso o una carta.',
        'Resumir un documento largo, o explicarte con palabras sencillas algo que no entiendes, como una factura o un término de informática.',
        'Practicar: pedirle que te haga preguntas de examen o que corrija tus respuestas. Organizar: listas, horarios, menús, viajes.'
      ],
      caso: 'Carmen le pide un borrador del aviso de citas, otro para recordar el pago con tarjeta, y que le explique qué es «RGPD» con un ejemplo de peluquería.',
      an: {
        ic: '📝',
        t: 'La IA es el borrador, no la versión final',
        x: 'Como cuando alguien te prepara un primer borrador: ahorra mucho tiempo, pero lo lees, lo corriges y firmas tú.',
        map: [['Lo que da la IA', 'Borrador'], ['Lo que haces tú', 'Revisar y firmar']]
      },
      chk: {
        q: '¿Cuál es un buen uso de la IA para estudiar este curso?',
        o: [
          'Pedirle que me haga preguntas de repaso y me corrija',
          'Pedirle que haga el examen por mí',
          'Creerme todo sin repasar los apuntes'
        ],
        a: 0,
        x: 'Como compañera de estudio es estupenda: pregunta, explica y corrige. El que aprende eres tú.'
      }
    },
    {
      h: 'Un prompt flojo y un prompt bueno',
      paso: 4,
      p: [
        'Si le pides «hazme un aviso», la IA tiene que adivinar todo: para quién, cuánto, en qué tono. Y adivina mal.',
        'Si le das los datos, acierta a la primera.'
      ],
      tabla: {
        head: ['Prompt flojo', 'Prompt bueno'],
        rows: [
          [
            'Hazme un aviso de citas.',
            'Eres una peluquera amable. Escribe un aviso para mis clientas, de unos 60 años, explicando que desde enero las citas se piden por WhatsApp. Tono cercano, máximo 5 líneas, sin palabras técnicas. Dame dos versiones.'
          ]
        ]
      },
      an: {
        ic: '🍽️',
        t: 'El prompt es el pedido en un restaurante',
        x: 'Si dices «tráigame comida», te traen lo que quieran. Si dices «un filete poco hecho, con ensalada y sin cebolla», te traen exactamente lo que quieres.',
        map: [['Prompt flojo', '«Tráigame comida»'], ['Prompt bueno', '«Filete poco hecho, sin cebolla»']]
      },
      chk: {
        q: '¿Por qué funciona mejor el prompt bueno?',
        o: [
          'Porque da a la IA los datos que necesita y no le deja adivinar',
          'Porque es más educado',
          'Porque es más corto'
        ],
        a: 0,
        x: 'La IA no conoce tu situación. Cuanto más contexto le das, menos adivina.'
      }
    },
    {
      h: 'La receta del buen prompt: los ingredientes',
      paso: 4,
      p: [
        'Un buen prompt tiene seis ingredientes. No siempre hacen falta todos, pero cuantos más pongas, mejor sale.'
      ],
      tabla: {
        head: ['Ingrediente', 'Pregunta que responde', 'Ejemplo'],
        rows: [
          ['1. Rol', '¿Quién quieres que sea?', 'Eres una profesora de informática paciente.'],
          ['2. Tarea', '¿Qué quieres exactamente?', 'Explícame qué es un cortafuegos.'],
          ['3. Contexto', '¿Para quién y para qué?', 'Tengo 55 años y estoy empezando un curso.'],
          ['4. Formato', '¿Cómo lo quieres?', 'En 5 puntos cortos y con un ejemplo.'],
          ['5. Tono y nivel', '¿Cómo debe sonar?', 'Sencillo, sin palabras técnicas.'],
          ['6. Límites', '¿Qué no quieres?', 'Máximo 150 palabras. No uses inglés.']
        ]
      },
      an: {
        ic: '🥘',
        t: 'Un prompt es una receta de cocina',
        x: 'Con solo «haz un guiso» cada uno hace uno distinto. Con los ingredientes, las cantidades y el tiempo de fuego, sale el que tú quieres.',
        map: [
          ['Rol y tarea', 'Qué plato y quién cocina'],
          ['Contexto', 'Para cuántos comensales'],
          ['Formato y límites', 'Cantidades y tiempo de fuego']
        ]
      },
      chk: {
        q: '«En una tabla de dos columnas» es el ingrediente…',
        o: ['Formato', 'Rol', 'Contexto'],
        a: 0,
        x: 'El formato dice cómo quieres la respuesta: lista, tabla, pasos, número de palabras.'
      }
    },
    {
      h: 'La receta, paso a paso',
      paso: 4,
      p: [
        'Primero, piensa qué quieres conseguir. Segundo, escribe el prompt con los ingredientes. Tercero, lee la respuesta con ojo crítico.',
        'Cuarto, corrige conversando: «más corto», «más sencillo», «dame otra versión», «pásalo a tabla». No hace falta empezar de cero.',
        'Y un truco: pídele que te pregunte lo que le falte. Por ejemplo: «Antes de responder, hazme las preguntas que necesites».'
      ],
      caso: 'Carmen pide el aviso, le parece largo y escribe: «Más corto y con un tono más alegre». La segunda versión ya le sirve.',
      an: {
        ic: '✂️',
        t: 'Usar la IA es como ir a la peluquería',
        x: 'No sales con el corte perfecto de la primera tijera: vas diciendo «un poco más corto por aquí» hasta que te gusta.',
        map: [['Primera respuesta', 'Primer corte'], ['Seguir conversando', '«Un poco más por aquí»']]
      },
      chk: {
        q: 'La respuesta es demasiado técnica. ¿Qué haces?',
        o: [
          'Le pido en la misma conversación que lo explique más sencillo',
          'Cierro y no vuelvo a usar la IA',
          'Copio la respuesta aunque no la entienda'
        ],
        a: 0,
        x: 'Se mejora conversando. La IA recuerda lo que hablasteis en esa conversación.'
      }
    },
    {
      h: 'Lo que nunca debes pegar en una IA',
      paso: 5,
      p: [
        'Lo que escribes en una IA puede guardarse en los servidores de la empresa, y a veces se usa para entrenarla. Trátalo como si lo publicaras.',
        'No pegues contraseñas, números de tarjeta, datos de salud, DNI ni datos de clientes. Con datos de clientes, además, estarías incumpliendo el RGPD.',
        'Si necesitas ayuda con un documento, quita antes los nombres y los datos personales, o cámbialos por otros inventados.'
      ],
      an: {
        ic: '📢',
        t: 'Escribir en una IA es como hablar en un sitio público',
        x: 'Imagina que lo dices en voz alta en la sala de espera del médico. Si no lo dirías ahí, no lo pegues en la IA.',
        map: [['Datos inventados o anónimos', 'Se pueden decir'], ['Contraseñas, DNI, salud, clientes', 'Nunca']]
      },
      chk: {
        q: 'Quieres que la IA mejore una carta con datos de una clienta. ¿Qué haces?',
        o: [
          'Quito o invento los nombres y datos antes de pegarla',
          'La pego tal cual, la IA es privada',
          'Le pego también su DNI para que quede completa'
        ],
        a: 0,
        x: 'Primero se anonimiza. Los datos de clientes no se comparten con servicios externos sin permiso.'
      }
    },
    {
      h: 'Los engaños que usan IA',
      paso: 5,
      p: [
        'Los estafadores también usan IA: correos sin faltas de ortografía, fotos falsas y voces copiadas a partir de unos segundos de audio.',
        'Un «deepfake» es un vídeo o audio falso que imita a una persona real. Hay estafas en las que «el hijo» o «el jefe» llama pidiendo dinero urgente.',
        'Defensa: si te piden dinero o datos con prisa, cuelga y llama tú al número de siempre. En familia, podéis acordar una palabra clave.'
      ],
      an: {
        ic: '🎭',
        t: 'Un deepfake es un disfraz perfecto',
        x: 'La voz y la cara pueden ser idénticas, pero el disfraz no sabe vuestros secretos. La palabra clave familiar es la pregunta que el impostor no sabe responder.',
        map: [['Deepfake', 'Disfraz perfecto'], ['Palabra clave', 'El secreto que no conoce']]
      },
      chk: {
        q: 'Te llama la voz de tu sobrino pidiendo 500 € urgentes para una multa. ¿Qué haces?',
        o: [
          'Cuelgo y le llamo yo a su número de siempre',
          'Hago la transferencia rápido para ayudarle',
          'Le doy mis datos del banco para que lo haga él'
        ],
        a: 0,
        x: 'La voz se puede imitar con IA. Comprueba siempre por otro canal antes de pagar nada.'
      }
    },
    {
      h: 'Las cinco reglas de oro',
      paso: 6,
      p: [
        'Uno: escribe prompts con ingredientes. Dos: comprueba lo importante en fuentes fiables.',
        'Tres: no pegues datos personales, contraseñas ni datos de clientes. Cuatro: la IA ayuda, pero la decisión y la firma son tuyas.',
        'Cinco: desconfía de mensajes, voces o vídeos que pidan dinero o prisa, aunque parezcan reales.'
      ],
      caso: 'Carmen ya usa la IA para sus avisos y para repasar el curso. Siempre revisa lo que le da y nunca pega los datos de sus clientas.',
      an: {
        ic: '🧭',
        t: 'La IA es el GPS: muy útil, pero miras la carretera',
        x: 'El GPS a veces te manda por un camino cerrado. Lo sigues, pero con los ojos abiertos, y si ves una señal que dice otra cosa, haces caso a la señal.',
        map: [['La IA', 'El GPS'], ['Tu criterio', 'Mirar la carretera']]
      }
    }
  ],
  quiz: [
    {
      q: '¿Qué es una «alucinación» de la IA?',
      o: [
        'Un dato inventado que la IA dice con seguridad',
        'Un virus que entra por la IA',
        'Una imagen creada con IA'
      ],
      a: 0,
      x: 'La IA puede inventarse datos con tono muy seguro. Por eso se comprueba lo importante.'
    },
    {
      q: '¿Qué herramienta es mejor para buscar información actual con fuentes?',
      o: ['Un buscador con IA como Perplexity', 'Un generador de música', 'Un generador de imágenes'],
      a: 0,
      x: 'Los buscadores con IA citan de dónde sale cada dato.'
    },
    {
      q: '¿Cuál de estos NO es uno de los ingredientes del buen prompt?',
      o: ['Tu contraseña', 'El formato', 'El contexto'],
      a: 0,
      x: 'Los ingredientes son rol, tarea, contexto, formato, tono y límites. Las contraseñas nunca se pegan en una IA.'
    },
    {
      q: 'La IA te ha dado una respuesta demasiado larga. ¿Qué es lo más práctico?',
      o: ['Pedirle en la misma conversación que la acorte', 'Empezar otra conversación de cero', 'Dejarlo así'],
      a: 0,
      x: 'La IA recuerda la conversación: basta con pedir «más corto».'
    },
    {
      q: '¿Qué asistente está integrado en Word, Excel y Outlook?',
      o: ['Copilot', 'Midjourney', 'Suno'],
      a: 0,
      x: 'Copilot es el asistente de Microsoft. Midjourney hace imágenes y Suno, música.'
    },
    {
      q: '¿Qué es un deepfake?',
      o: ['Un vídeo o audio falso que imita a una persona real', 'Una contraseña muy segura', 'Un antivirus con IA'],
      a: 0,
      x: 'Se usan en estafas. Ante prisas y dinero, comprueba por otro canal.'
    },
    {
      q: '¿Qué haces antes de pedir a la IA que mejore un documento con datos de clientes?',
      o: [
        'Quitar o cambiar los datos personales',
        'Nada, la IA lo guarda en secreto',
        'Añadir más datos para que sea más precisa'
      ],
      a: 0,
      x: 'Lo que escribes puede guardarse. Los datos de clientes están protegidos por el RGPD.'
    },
    {
      q: '«Eres un profesor paciente» es el ingrediente…',
      o: ['Rol', 'Formato', 'Límites'],
      a: 0,
      x: 'El rol le dice a la IA desde qué papel debe responder.'
    }
  ],
  prac: [
    {
      type: 'prompt',
      t: 'Cocina tu prompt: el taller de la receta',
      ins: 'Elige un ingrediente de cada fila para mejorar un prompt flojo. Al final verás el prompt completo para copiarlo y probarlo en la IA que uses.'
    },
    {
      type: 'clas',
      t: '¿Qué tipo de IA uso?',
      ins: 'Elige la herramienta más adecuada para cada tarea.',
      cats: ['Asistente de conversación', 'Buscador con fuentes', 'Imágenes', 'Vídeo', 'Voz o música'],
      items: [
        ['Mejorar un correo para un proveedor', 0, 'Un chatbot redacta y corrige textos.'],
        [
          'Saber el horario de hoy de la oficina de Correos, con la fuente',
          1,
          'Para datos actuales, un buscador con fuentes.'
        ],
        ['Crear un cartel con un dibujo para la peluquería', 2, 'Las IA de imágenes crean ilustraciones.'],
        ['Un vídeo corto de 10 segundos para redes sociales', 3, 'Las IA de vídeo crean clips cortos.'],
        ['Escuchar un texto leído con voz natural', 4, 'Las IA de voz leen textos en voz alta.'],
        ['Que me explique qué es un hash con un ejemplo sencillo', 0, 'Explicar es el punto fuerte de los chatbots.'],
        ['Comprobar una noticia con enlaces a periódicos', 1, 'Un buscador con IA cita las fuentes.'],
        ['Una canción de cumpleaños personalizada', 4, 'Hay IA que componen música, como Suno.']
      ]
    },
    {
      type: 'clas',
      t: '¿Lo pegarías en una IA?',
      ins: 'Decide si se puede escribir en una IA o si no se debe.',
      cats: ['Sí, sin problema', 'No, nunca'],
      items: [
        ['«Explícame qué es una VPN»', 0, 'Una pregunta general no tiene datos personales.'],
        [
          'La contraseña de tu correo para que te diga si es buena',
          1,
          'Las contraseñas no se escriben en ningún sitio que no sea donde se usan.'
        ],
        ['Un Excel con nombres, teléfonos y DNI de clientas', 1, 'Son datos personales protegidos por el RGPD.'],
        ['Un aviso de citas sin nombres ni datos', 0, 'Sin datos personales, no hay problema.'],
        ['El número de tu tarjeta para que calcule cuotas', 1, 'Nunca se comparten datos bancarios.'],
        ['Tus apuntes del curso para que te haga preguntas', 0, 'Son apuntes, sin datos personales.'],
        ['Un informe médico de tu madre con su nombre', 1, 'Los datos de salud son especialmente sensibles.'],
        [
          'Una carta en la que has cambiado los nombres por otros inventados',
          0,
          'Anonimizada, ya no identifica a nadie.'
        ]
      ]
    }
  ],
  cards: [
    [
      '¿Qué es la IA generativa?',
      'Programas que crean textos, imágenes, voz o vídeo a partir de lo que les pides.'
    ],
    ['¿Qué es un prompt?', 'La instrucción que le escribes a la IA.'],
    ['¿Qué es una alucinación?', 'Un dato inventado que la IA dice con seguridad. Lo importante, se comprueba.'],
    [
      'Asistentes de conversación',
      'ChatGPT, Gemini, Claude, Copilot, Meta AI: escriben, resumen, explican y traducen.'
    ],
    ['Buscador con IA', 'Perplexity o el modo IA de Google: responden citando fuentes.'],
    [
      'IA de imágenes, vídeo y voz',
      'Imágenes: Midjourney, Firefly, Canva. Vídeo: Sora, Veo, Runway. Voz y música: ElevenLabs, Suno.'
    ],
    ['Los 6 ingredientes del prompt', 'Rol, tarea, contexto, formato, tono y nivel, límites.'],
    ['¿Cómo se mejora una respuesta?', 'Conversando: «más corto», «más sencillo», «otra versión», «en tabla».'],
    ['¿Qué no se pega en una IA?', 'Contraseñas, tarjetas, DNI, datos de salud y datos de clientes.'],
    [
      '¿Qué es un deepfake?',
      'Un vídeo o audio falso que imita a una persona. Ante dinero y prisas, comprueba por otro canal.'
    ],
    [
      'Las 5 reglas de oro de la IA',
      'Prompts con ingredientes, comprobar, no pegar datos, decides tú, desconfiar de prisas y dinero.'
    ]
  ]
},

/* ---------------- 22 ---------------- */
{
  id: 22,
  ud: 3,
  ses: 'S02 · Permisos',
  ic: 'usuarios',
  t: 'Permisos y usuarios en Linux',
  caso: 'La carpeta compartida de la gestoría',
  ruta: [
    'Leer los permisos',
    'Cambiarlos con letras',
    'Cambiarlos con números',
    'Conocer los usuarios',
    'Crear usuarios',
    'Crear grupos',
    'Carpeta compartida'
  ],
  res: 'En Linux cada archivo tiene un propietario (u), un grupo (g) y los demás (o), y para cada uno tres permisos: leer (r, vale 4), escribir (w, vale 2) y ejecutar o entrar (x, vale 1). Se ven con ls -l y se cambian con chmod, con letras (u+x, o=) o con números (755, 644, 600). Los usuarios se crean con sudo adduser, los grupos con sudo groupadd y se añade a alguien a un grupo con sudo usermod -aG (sin olvidar la a). El dueño se cambia con sudo chown usuario:grupo. Regla de oro: dar solo los permisos necesarios y no usar nunca 777.',
  scr: [
    {
      h: 'Por qué importan los permisos',
      paso: 1,
      p: [
        'En la sesión anterior aprendiste a moverte por las carpetas. Hoy vamos un paso más allá: quién puede entrar en cada sitio y qué puede hacer allí.',
        'Linux es un sistema para muchos usuarios a la vez. Cada archivo y cada carpeta dice quién puede leerlo, quién puede cambiarlo y quién puede usarlo.',
        'Así se protege la información: lo de cada persona solo lo toca esa persona, y lo de un departamento, solo ese departamento.'
      ],
      caso: 'En la gestoría de Rosa han entrado dos compañeros nuevos. Hay una carpeta con las nóminas que solo debe ver el departamento de administración. Rosa va a organizar los usuarios y los permisos en Ubuntu.',
      an: {
        ic: '🏢',
        t: 'Los permisos son las tarjetas de acceso de un edificio de oficinas',
        x: 'Todos trabajan en el mismo edificio, pero cada tarjeta abre unas puertas y otras no. La recepcionista no entra en el despacho del director, y el de informática no abre los archivadores de nóminas.',
        map: [
          ['Sistema Linux', 'El edificio'],
          ['Usuario', 'Una persona con su tarjeta'],
          ['Permisos', 'Las puertas que abre cada tarjeta']
        ]
      },
      chk: {
        q: '¿Para qué sirven los permisos en Linux?',
        o: [
          'Para decidir quién puede leer, cambiar o usar cada archivo y carpeta',
          'Para que el ordenador vaya más rápido',
          'Para cambiar el nombre de los archivos'
        ],
        a: 0,
        x: 'Los permisos protegen la información: cada cual accede solo a lo que le corresponde.'
      }
    },
    {
      h: 'Las tres personas: propietario, grupo y los demás',
      paso: 1,
      p: [
        'Linux mira tres tipos de personas para cada archivo.',
        'El propietario, con la letra u, es el usuario dueño del archivo; normalmente, quien lo creó. El grupo, con la letra g, es un conjunto de usuarios que comparten acceso. Los demás, con la letra o, son todos los otros usuarios del sistema.',
        'Y hay una cuarta letra, a, que significa todos a la vez: propietario, grupo y demás.'
      ],
      tabla: {
        head: ['Letra', 'Quién es', 'Viene del inglés'],
        rows: [
          ['u', 'El propietario (dueño)', 'user'],
          ['g', 'El grupo del archivo', 'group'],
          ['o', 'Los demás usuarios', 'others'],
          ['a', 'Todos a la vez', 'all']
        ]
      },
      an: {
        ic: '🏠',
        t: 'El dueño, la familia y las visitas',
        x: 'En una casa, el dueño hace lo que quiere. La familia puede usar la cocina y el salón. Las visitas solo pueden sentarse en el sofá. Linux reparte los permisos igual: dueño, grupo y los demás.',
        map: [['u, propietario', 'El dueño de la casa'], ['g, grupo', 'La familia'], ['o, los demás', 'Las visitas']]
      },
      chk: {
        q: '¿Qué letra representa al grupo del archivo?',
        o: ['g', 'u', 'o'],
        a: 0,
        x: 'g viene de group. u es el propietario y o son los demás.'
      }
    },
    {
      h: 'Los tres permisos: leer, escribir y ejecutar',
      paso: 1,
      p: [
        'Cada una de esas tres personas puede tener tres permisos.',
        'r, de read, es leer. w, de write, es escribir o modificar. x, de execute, es ejecutar.',
        'Ojo, porque en las carpetas significan algo un poco distinto: r deja ver la lista de archivos, w deja crear y borrar archivos dentro, y x deja entrar en la carpeta.'
      ],
      tabla: {
        head: ['Permiso', 'En un archivo', 'En una carpeta'],
        rows: [
          ['r (leer)', 'Ver su contenido', 'Ver la lista de lo que hay dentro'],
          ['w (escribir)', 'Cambiar su contenido', 'Crear, borrar o renombrar archivos dentro'],
          ['x (ejecutar)', 'Ejecutarlo, si es un programa', 'Entrar en ella (con cd)']
        ]
      },
      an: {
        ic: '📋',
        t: 'El tablón de anuncios de la oficina',
        x: 'Leer es mirar lo que pone el tablón. Escribir es poder colgar o quitar papeles. Y en una carpeta, la x es la puerta de la sala donde está el tablón: sin ella, ni siquiera puedes entrar a mirarlo.',
        map: [['r', 'Mirar el tablón'], ['w', 'Colgar o quitar papeles'], ['x en carpeta', 'Poder entrar en la sala']]
      },
      chk: {
        q: 'En una carpeta, ¿qué permite el permiso x?',
        o: ['Entrar en ella', 'Borrarla', 'Leer los archivos de dentro'],
        a: 0,
        x: 'En las carpetas, x es el permiso para entrar (por ejemplo, con cd).'
      }
    },
    {
      h: 'Cómo se leen los permisos con ls -l',
      paso: 1,
      p: [
        'El comando ls -l enseña los permisos al principio de cada línea. Por ejemplo: guion, r w guion, r guion guion, r guion guion, y luego alumno alumno y el nombre.',
        'El primer carácter dice qué es: un guion es un archivo normal, una d es una carpeta (directorio) y una l es un acceso directo (enlace).',
        'Después vienen tres bloques de tres letras: el del propietario, el del grupo y el de los demás. Un guion significa que ese permiso no está.'
      ],
      tabla: {
        head: ['Trozo', 'Ejemplo', 'Qué significa'],
        rows: [
          ['Tipo', '-', 'Archivo normal (d = carpeta, l = enlace)'],
          ['Propietario', 'rw-', 'El dueño puede leer y escribir'],
          ['Grupo', 'r--', 'El grupo solo puede leer'],
          ['Los demás', 'r--', 'El resto solo puede leer'],
          ['Dueño y grupo', 'alumno alumno', 'Primero el propietario, después el grupo']
        ]
      },
      ej: 'Para ver los permisos de una carpeta, y no de lo que tiene dentro, se añade la d: ls -ld nombre_de_la_carpeta.',
      an: {
        ic: '🏷️',
        t: 'La etiqueta de la puerta',
        x: 'Es como un cartel en cada puerta con tres casillas: lo que puede hacer el dueño, lo que puede hacer su equipo y lo que puede hacer cualquier otro. Un guion es una casilla vacía.',
        map: [
          ['-rw-r--r--', 'El cartel de la puerta'],
          ['Cada bloque de tres', 'Una casilla del cartel'],
          ['Guion', 'Eso no está permitido']
        ]
      },
      chk: {
        q: 'Ves drwxr-x---. ¿Qué es y quién no puede hacer nada?',
        o: [
          'Una carpeta; los demás no pueden hacer nada',
          'Un archivo; el grupo no puede hacer nada',
          'Una carpeta; el propietario no puede hacer nada'
        ],
        a: 0,
        x: 'La d indica carpeta. El último bloque, ---, es el de los demás: sin permisos.'
      }
    },
    {
      h: 'Cambiar permisos con letras: chmod',
      paso: 2,
      p: [
        'El comando chmod cambia los permisos. Una forma es con letras: primero quién, después qué haces y después qué permiso.',
        'El más suma un permiso, el menos lo quita y el igual lo deja exactamente como digas.',
        'Solo el propietario del archivo, o el administrador, puede cambiar sus permisos.'
      ],
      tabla: {
        head: ['Comando', 'Qué hace'],
        rows: [
          ['chmod u+x documento.txt', 'Da ejecución al propietario'],
          ['chmod g-w documento.txt', 'Quita la escritura al grupo'],
          ['chmod o= documento.txt', 'Deja a los demás sin ningún permiso'],
          ['chmod a+r documento.txt', 'Da lectura a todos']
        ]
      },
      caso: 'Rosa crea un documento y quiere que los demás usuarios del equipo no puedan ni mirarlo. Escribe chmod o= documento.txt y lo comprueba con ls -l.',
      an: {
        ic: '🔑',
        t: 'Dar y quitar llaves',
        x: 'chmod es el cerrajero. Le dices a quién (u, g, o o a), si das o quitas (más o menos) y qué llave (r, w o x). chmod o= es como cambiar la cerradura para que las visitas no tengan ninguna llave.',
        map: [['u, g, o, a', 'A quién'], ['+, -, =', 'Dar, quitar o dejar exactamente'], ['r, w, x', 'Qué llave']]
      },
      chk: {
        q: '¿Qué hace chmod u+x programa.sh?',
        o: ['Da permiso de ejecución al propietario', 'Quita la ejecución a todos', 'Da todos los permisos a los demás'],
        a: 0,
        x: 'u es el propietario, + es añadir y x es ejecutar.'
      }
    },
    {
      h: 'Cambiar permisos con números: 4, 2 y 1',
      paso: 3,
      p: [
        'La otra forma, muy usada, es con números. Cada permiso vale un número: leer vale 4, escribir vale 2 y ejecutar vale 1.',
        'Para cada persona se suman los permisos que tiene. Leer y escribir es 4 más 2, que es 6. Los tres juntos son 4 más 2 más 1, que es 7. Nada es 0.',
        'Se escriben tres cifras seguidas: la del propietario, la del grupo y la de los demás. Así, chmod 640 da 6 al dueño, 4 al grupo y 0 a los demás.'
      ],
      w: { type: 'permcalc' },
      an: {
        ic: '🪙',
        t: 'Pagar con monedas de 4, 2 y 1',
        x: 'Imagina que solo hay monedas de 4, 2 y 1 euro, y que cada una compra un permiso. Con 7 euros te llevas los tres. Con 5, leer y ejecutar. Con 6, leer y escribir. Cada número solo se puede pagar de una manera, así que el número dice exactamente qué permisos hay.',
        map: [['4', 'Leer'], ['2', 'Escribir'], ['1', 'Ejecutar'], ['7 = 4+2+1', 'Los tres permisos']]
      },
      chk: {
        q: '¿Qué número corresponde a rw- (leer y escribir)?',
        o: ['6', '7', '5'],
        a: 0,
        x: 'Leer (4) más escribir (2) son 6.'
      }
    },
    {
      h: 'Los números que más vas a ver',
      paso: 3,
      p: [
        'No hace falta calcularlo todo cada vez: hay unos pocos números que se repiten siempre.',
        '644 es lo normal en un documento: tú lo cambias y los demás lo leen. 600 es un archivo privado. 755 es lo normal en una carpeta o un programa. 700 es una carpeta privada.',
        'Y un aviso importante: 777 da todos los permisos a todo el mundo. Casi nunca es buena idea, porque cualquiera podría cambiar o borrar el archivo.'
      ],
      tabla: {
        head: ['Número', 'Letras', 'Uso típico'],
        rows: [
          ['777', 'rwxrwxrwx', 'Todos pueden todo. Evítalo'],
          ['755', 'rwxr-xr-x', 'Carpetas y programas'],
          ['750', 'rwxr-x---', 'Carpeta para ti y tu grupo'],
          ['700', 'rwx------', 'Carpeta privada'],
          ['644', 'rw-r--r--', 'Documento normal'],
          ['640', 'rw-r-----', 'Documento para ti y tu grupo'],
          ['600', 'rw-------', 'Documento privado']
        ]
      },
      an: {
        ic: '🚪',
        t: '777 es dejar la puerta de casa abierta de par en par',
        x: 'Es cómodo, porque nadie necesita llave, pero entra quien quiera y puede llevarse o romper lo que encuentre. Si algo no funciona, la solución nunca es abrir la puerta a todo el mundo.',
        map: [['777', 'La puerta abierta'], ['600 o 700', 'La puerta con llave que solo tienes tú']]
      },
      chk: {
        q: 'Un compañero dice: «Ponle 777 y así funciona seguro». ¿Qué le contestas?',
        o: [
          'Que no: da todos los permisos a cualquiera; hay que dar solo los necesarios',
          'Que vale, que es lo más seguro',
          'Que 777 solo deja leer'
        ],
        a: 0,
        x: '777 permite a cualquier usuario leer, cambiar y ejecutar. Es un riesgo de seguridad.'
      }
    },
    {
      h: 'Paso a paso: una carpeta privada',
      paso: 3,
      p: [
        'Vamos a crear una carpeta que solo puedas abrir tú.',
        'Primero, mkdir privado. Después, chmod 700 privado: todo para ti y nada para los demás. Por último, ls -ld privado para comprobarlo.',
        'Tiene que aparecer d r w x y seis guiones. La d dice que es una carpeta, y los guiones, que nadie más puede entrar.'
      ],
      tabla: {
        head: ['Paso', 'Comando'],
        rows: [
          ['1. Crear la carpeta', 'mkdir privado'],
          ['2. Cerrarla', 'chmod 700 privado'],
          ['3. Comprobar', 'ls -ld privado']
        ]
      },
      caso: 'Rosa guarda los borradores de los contratos en una carpeta privada. Con chmod 700 se asegura de que ni sus compañeros pueden curiosear.',
      an: {
        ic: '🗄️',
        t: 'El cajón con llave de tu mesa',
        x: 'La oficina es de todos, pero tu cajón con llave solo lo abres tú. chmod 700 convierte una carpeta en ese cajón.',
        map: [['Carpeta con 700', 'El cajón con llave'], ['ls -ld', 'Comprobar que está cerrado']]
      },
      chk: {
        q: '¿Qué comando muestra los permisos de la carpeta privado (y no de lo que hay dentro)?',
        o: ['ls -ld privado', 'ls privado', 'cat privado'],
        a: 0,
        x: 'La d de -ld hace que ls muestre la carpeta misma.'
      }
    },
    {
      h: 'Usuarios: quién soy y a qué grupos pertenezco',
      paso: 4,
      p: [
        'Cada persona que usa el sistema tiene su usuario. Además, cada usuario tiene un número, el uid, y pertenece a uno o varios grupos.',
        'whoami dice tu nombre de usuario. id enseña tu número, tu grupo principal y todos tus grupos. groups enseña solo los grupos.',
        'Si escribes el nombre de otro usuario detrás, por ejemplo id alumno2, te da los datos de ese usuario.'
      ],
      tabla: {
        head: ['Comando', 'Qué te dice'],
        rows: [
          ['whoami', 'Tu nombre de usuario'],
          ['id', 'Tu uid, tu grupo principal y tus grupos'],
          ['groups', 'Los grupos a los que perteneces'],
          ['id alumno2', 'Los datos de otro usuario']
        ]
      },
      ej: 'Al ejecutar id puede salir: uid=1000(alumno) gid=1000(alumno) grupos=1000(alumno),27(sudo). Estar en el grupo sudo significa que puedes hacer tareas de administrador.',
      an: {
        ic: '🪪',
        t: 'El carné de socio del gimnasio',
        x: 'Tu carné lleva tu nombre, tu número de socio y las actividades a las que estás apuntado. whoami lee el nombre, e id lee el carné entero.',
        map: [
          ['Usuario', 'Tu nombre en el carné'],
          ['uid', 'Tu número de socio'],
          ['Grupos', 'Las actividades a las que estás apuntado']
        ]
      },
      chk: {
        q: '¿Qué comando te enseña tu número de usuario y todos tus grupos?',
        o: ['id', 'whoami', 'pwd'],
        a: 0,
        x: 'whoami solo dice el nombre; id da el carné completo.'
      }
    },
    {
      h: 'La lista de usuarios: /etc/passwd',
      paso: 4,
      p: [
        'Linux guarda la lista de usuarios en el archivo /etc/passwd. Puedes leerlo con cat /etc/passwd.',
        'Cada línea es un usuario, con datos separados por dos puntos: el nombre, una x, el número de usuario, el número de grupo, una descripción, su carpeta personal y su terminal.',
        'La x significa que la contraseña no está ahí: se guarda cifrada en otro archivo que solo puede leer el administrador. Verás también muchas cuentas del sistema, que usan los programas, no las personas.'
      ],
      tabla: {
        head: ['Trozo', 'Ejemplo', 'Qué es'],
        rows: [
          ['Nombre', 'alumno', 'El usuario'],
          ['Contraseña', 'x', 'Guardada aparte, cifrada'],
          ['uid', '1000', 'Número de usuario'],
          ['gid', '1000', 'Número del grupo principal'],
          ['Carpeta personal', '/home/alumno', 'Su casa'],
          ['Terminal', '/bin/bash', 'Lo que se abre al entrar']
        ]
      },
      ej: 'Para buscar solo una línea se usa grep: grep alumno2 /etc/passwd enseña únicamente la del usuario alumno2.',
      an: {
        ic: '📒',
        t: 'El listín de vecinos de la comunidad',
        x: 'En el portal hay un listín con el nombre de cada vecino, su piso y su número. Las llaves de cada piso no están en el listín: las guarda el administrador de la finca. Igual que la x de /etc/passwd.',
        map: [
          ['/etc/passwd', 'El listín de vecinos'],
          ['La x', 'Las llaves, guardadas en otro sitio'],
          ['Cuentas del sistema', 'Los cuartos de contadores y del ascensor']
        ]
      },
      chk: {
        q: '¿Qué significa la x que aparece en cada línea de /etc/passwd?',
        o: [
          'Que la contraseña se guarda en otro archivo, cifrada',
          'Que el usuario está bloqueado',
          'Que el usuario puede ejecutar programas'
        ],
        a: 0,
        x: 'La contraseña cifrada está en otro archivo que solo lee root.'
      }
    },
    {
      h: 'sudo: actuar como administrador',
      paso: 5,
      p: [
        'Hay tareas que un usuario normal no puede hacer: crear usuarios, crear grupos, cambiar el dueño de un archivo o tocar carpetas del sistema.',
        'Para eso existe el administrador, que en Linux se llama root. Con sudo delante de una orden, la ejecutas como root, solo esa vez. Te pedirá tu contraseña, y al escribirla no se ve nada: es normal.',
        'Solo pueden usar sudo los usuarios del grupo sudo. Úsalo solo cuando haga falta, y lee el comando dos veces antes de pulsar Intro.'
      ],
      ej: 'Si el prompt termina en almohadilla en lugar de en dólar, estás como root. En la práctica no vas a quedarte como root: pondrás sudo delante de cada orden que lo necesite.',
      an: {
        ic: '🗝️',
        t: 'sudo es pedirle al conserje la llave maestra',
        x: 'El conserje tiene una llave que abre todas las puertas. Se la pides para una tarea concreta y se la devuelves en cuanto acabas. No vas por el edificio con la llave maestra en el bolsillo todo el día.',
        map: [
          ['root', 'El conserje con la llave maestra'],
          ['sudo', 'Pedir la llave para una sola tarea'],
          ['Tu contraseña', 'Demostrar quién eres al pedirla']
        ]
      },
      chk: {
        q: '¿Qué hace sudo delante de un comando?',
        o: ['Lo ejecuta con permisos de administrador, solo esa vez', 'Lo ejecuta más rápido', 'Lo deshace'],
        a: 0,
        x: 'sudo ejecuta esa orden como root. Por eso hay que usarlo con cuidado.'
      }
    },
    {
      h: 'Paso a paso: crear un usuario',
      paso: 5,
      p: [
        'Para crear un usuario se escribe sudo adduser y el nombre, por ejemplo sudo adduser alumno2.',
        'Te pedirá la contraseña del nuevo usuario dos veces; al escribirla no se ve. Después pregunta datos opcionales, como el nombre completo, que puedes dejar en blanco pulsando Intro.',
        'Para comprobarlo, id alumno2. Para cambiarle la contraseña, sudo passwd alumno2. Para convertirte en ese usuario, su guion alumno2; y para volver, exit.'
      ],
      tabla: {
        head: ['Paso', 'Comando'],
        rows: [
          ['1. Crear el usuario', 'sudo adduser alumno2'],
          ['2. Comprobarlo', 'id alumno2'],
          ['3. Cambiar su contraseña', 'sudo passwd alumno2'],
          ['4. Entrar como él', 'su - alumno2'],
          ['5. Volver a tu usuario', 'exit']
        ]
      },
      caso: 'Rosa crea la cuenta alumno2 para Javier, el compañero nuevo, con una contraseña provisional. Luego entra con su - alumno2 para comprobar que funciona, y vuelve a su usuario con exit.',
      an: {
        ic: '👔',
        t: 'su es ponerte el uniforme de otro',
        x: 'Con su - alumno2 te pones el uniforme de alumno2: mientras lo llevas, solo puedes abrir lo que abre él. Con exit te lo quitas y vuelves a ser tú. Y para ponértelo necesitas su contraseña.',
        map: [
          ['adduser', 'Dar de alta a un empleado nuevo'],
          ['su - usuario', 'Ponerte su uniforme'],
          ['exit', 'Quitártelo y volver a ser tú']
        ]
      },
      chk: {
        q: 'Estás como alumno2 después de usar su. ¿Cómo vuelves a tu usuario?',
        o: ['Con exit', 'Con sudo', 'Cerrando la ventana y perdiendo el trabajo'],
        a: 0,
        x: 'exit cierra la sesión de alumno2 y vuelves a ser tú.'
      }
    },
    {
      h: 'Grupos: compartir sin dar todo a todos',
      paso: 6,
      p: [
        'Un grupo junta a varios usuarios que necesitan el mismo acceso, como los de un departamento.',
        'Se crea con sudo groupadd departamento. Para meter a alguien se usa sudo usermod guion a G departamento alumno2. Y se comprueba con groups alumno2 o con getent group departamento.',
        'Mucho cuidado con la a. Si escribes solo guion G, sin la a, el usuario pierde todos sus otros grupos y se queda solo en ese. La a significa añadir.'
      ],
      tabla: {
        head: ['Comando', 'Qué hace'],
        rows: [
          ['sudo groupadd departamento', 'Crea el grupo'],
          ['sudo usermod -aG departamento alumno2', 'Añade a alumno2 sin quitarle otros grupos'],
          ['groups alumno2', 'Muestra sus grupos'],
          ['getent group departamento', 'Muestra el grupo y sus miembros']
        ]
      },
      ej: 'getent group departamento devuelve algo como departamento:x:1002:alumno2. Al final aparecen los miembros, separados por comas.',
      an: {
        ic: '🔗',
        t: 'El llavero del departamento',
        x: 'Cada grupo es una llave más en tu llavero. usermod -aG engancha una llave nueva al llavero. Sin la a, es como tirar el llavero entero y quedarte solo con la llave nueva.',
        map: [
          ['Grupo', 'Una llave compartida por un equipo'],
          ['-aG', 'Añadir la llave al llavero'],
          ['-G sin a', 'Tirar el llavero y quedarte con una']
        ]
      },
      chk: {
        q: '¿Por qué hay que poner la a en usermod -aG?',
        o: [
          'Porque sin ella el usuario pierde los grupos que ya tenía',
          'Porque sin ella no se crea el grupo',
          'No hace falta, es lo mismo'
        ],
        a: 0,
        x: '-G solo reemplaza la lista de grupos. -aG añade sin quitar.'
      }
    },
    {
      h: 'Cambiar el dueño: chown y chgrp',
      paso: 6,
      p: [
        'Además de los permisos, se puede cambiar de quién es un archivo.',
        'chown cambia el propietario: sudo chown alumno2 informe.txt. Con dos puntos cambias a la vez propietario y grupo: sudo chown alumno2:departamento informe.txt.',
        'chgrp cambia solo el grupo: sudo chgrp departamento informe.txt. Cambiar el dueño de algo es tarea de administrador, por eso lleva sudo.'
      ],
      tabla: {
        head: ['Comando', 'Qué cambia'],
        rows: [
          ['sudo chown alumno2 informe.txt', 'El propietario'],
          ['sudo chown alumno2:departamento informe.txt', 'El propietario y el grupo'],
          ['sudo chgrp departamento informe.txt', 'Solo el grupo']
        ]
      },
      an: {
        ic: '📜',
        t: 'chown es cambiar el nombre en la escritura',
        x: 'Cuando un piso cambia de dueño, el notario cambia el nombre en la escritura. Tú no puedes hacerlo por tu cuenta: hace falta el notario. En Linux, el notario es sudo.',
        map: [
          ['chown', 'Cambiar el nombre en la escritura'],
          ['chgrp', 'Cambiar la comunidad a la que pertenece'],
          ['sudo', 'El notario']
        ]
      },
      chk: {
        q: '¿Qué hace sudo chown alumno2:departamento informe.txt?',
        o: ['Pone a alumno2 como dueño y a departamento como grupo', 'Copia el informe a alumno2', 'Borra el informe'],
        a: 0,
        x: 'Lo que va antes de los dos puntos es el propietario, y lo que va detrás, el grupo.'
      }
    },
    {
      h: 'Paso a paso: la carpeta del departamento',
      paso: 7,
      p: [
        'Ahora lo juntamos todo para crear una carpeta que solo pueda usar un departamento.',
        'Primero se crea en /opt, que es del sistema, así que todo lleva sudo. Se le da el grupo departamento con chown y se le ponen permisos 770: todo para el dueño y el grupo, nada para los demás.',
        'Dentro, cada documento lleva el mismo grupo y permisos 660: leer y escribir para dueño y grupo. Al final se comprueba con ls -ld y ls -l.'
      ],
      tabla: {
        head: ['Paso', 'Comando'],
        rows: [
          ['1. Crear la carpeta', 'sudo mkdir /opt/empresa'],
          ['2. Darle el grupo', 'sudo chown root:departamento /opt/empresa'],
          ['3. Permisos de la carpeta', 'sudo chmod 770 /opt/empresa'],
          ['4. Comprobar', 'ls -ld /opt/empresa'],
          ['5. Crear un documento', 'sudo touch /opt/empresa/documento.txt'],
          ['6. Darle el grupo', 'sudo chown root:departamento /opt/empresa/documento.txt'],
          ['7. Permisos del documento', 'sudo chmod 660 /opt/empresa/documento.txt']
        ]
      },
      caso: 'Rosa crea la carpeta de nóminas para el grupo administración, con 770. Javier, que está en el grupo, puede trabajar en ella. Su otra compañera, que no lo está, recibe «Permiso denegado» si intenta entrar.',
      an: {
        ic: '🚪',
        t: 'La sala del departamento con lector de tarjetas',
        x: 'La puerta solo se abre con las tarjetas del departamento. Dentro, todos los del equipo pueden leer y escribir en los archivadores. Quien no es del departamento ni siquiera ve lo que hay detrás de la puerta.',
        map: [
          ['/opt/empresa con 770', 'La sala con lector de tarjetas'],
          ['Grupo departamento', 'Las tarjetas que abren'],
          ['Documento con 660', 'Archivadores que el equipo puede usar']
        ]
      },
      chk: {
        q: 'La carpeta es drwxrwx--- root departamento. Un usuario que NO es del grupo intenta entrar. ¿Qué pasa?',
        o: ['Recibe «Permiso denegado»', 'Entra pero no puede escribir', 'Entra sin problema'],
        a: 0,
        x: 'Los demás tienen ---: ni leer, ni escribir, ni entrar.'
      }
    },
    {
      h: 'Buenas prácticas de seguridad',
      paso: 8,
      p: [
        'Da a cada usuario solo los permisos que necesita para su trabajo, ni uno más. Se llama principio de mínimo privilegio.',
        'No uses 777. Usa sudo solo cuando haga falta. Pon contraseñas seguras a los usuarios. Usa grupos para compartir, en lugar de abrir los archivos a todo el mundo.',
        'Y revisa de vez en cuando los permisos con ls -l. Para mantener el sistema al día, el administrador usa sudo apt update, que consulta las actualizaciones disponibles.'
      ],
      ej: 'La idea clave de esta sesión: en Linux no basta con saber dónde está un archivo. También hay que saber quién puede acceder a él y qué puede hacer con él.',
      an: {
        ic: '🧹',
        t: 'Cada empleado con las llaves de su trabajo',
        x: 'A la persona de la limpieza le das la llave de las salas que limpia, no la del archivo de nóminas. No es desconfianza: si pierde el llavero, el daño es pequeño. Eso es el mínimo privilegio.',
        map: [
          ['Mínimo privilegio', 'Solo las llaves necesarias'],
          ['777', 'Dar la llave maestra a todo el mundo'],
          ['Grupos', 'Un llavero por departamento']
        ]
      },
      chk: {
        q: '¿Qué dice el principio de mínimo privilegio?',
        o: [
          'Que cada usuario tenga solo los permisos que necesita',
          'Que todos sean administradores para no tener problemas',
          'Que nadie tenga permisos'
        ],
        a: 0,
        x: 'Menos permisos significa menos daño si algo sale mal o alguien roba una cuenta.'
      }
    }
  ],
  quiz: [
    {
      q: '¿Qué significa la r en los permisos?',
      o: ['Leer', 'Borrar', 'Renombrar'],
      a: 0,
      x: 'r viene de read: leer.'
    },
    {
      q: 'En -rw-r-----, ¿qué puede hacer el grupo?',
      o: ['Solo leer', 'Leer y escribir', 'Nada'],
      a: 0,
      x: 'El segundo bloque, r--, es el del grupo: solo lectura.'
    },
    {
      q: '¿Qué permisos da chmod 755?',
      o: ['rwx al dueño y r-x al grupo y a los demás', 'Todo a todos', 'Solo lectura a todos'],
      a: 0,
      x: '7 = 4+2+1 (rwx) y 5 = 4+1 (r-x).'
    },
    {
      q: '¿Qué número usarías para un documento privado que solo tú lees y cambias?',
      o: ['600', '644', '777'],
      a: 0,
      x: '6 (rw-) para ti y 0 para el grupo y los demás.'
    },
    {
      q: '¿Qué comando crea un usuario nuevo en Ubuntu?',
      o: ['sudo adduser nombre', 'mkdir nombre', 'sudo groupadd nombre'],
      a: 0,
      x: 'adduser crea el usuario, su grupo, su carpeta personal y le pide contraseña.'
    },
    {
      q: '¿Qué comando añade a alumno2 al grupo departamento sin quitarle sus otros grupos?',
      o: ['sudo usermod -aG departamento alumno2', 'sudo usermod -G departamento alumno2', 'sudo groupadd alumno2'],
      a: 0,
      x: 'La a de -aG significa añadir. Sin ella, se reemplazan los grupos.'
    },
    {
      q: '¿Para qué sirve chown?',
      o: [
        'Para cambiar el propietario (y el grupo) de un archivo',
        'Para cambiar los permisos',
        'Para cambiar de usuario'
      ],
      a: 0,
      x: 'chown cambia de quién es. chmod cambia los permisos. su cambia de usuario.'
    },
    {
      q: '¿Por qué en /etc/passwd aparece una x en lugar de la contraseña?',
      o: [
        'Porque la contraseña se guarda cifrada en otro archivo',
        'Porque el usuario no tiene contraseña',
        'Porque la contraseña es la letra x'
      ],
      a: 0,
      x: 'Las contraseñas cifradas están en un archivo que solo puede leer root.'
    },
    {
      q: '¿Qué hace su - alumno2?',
      o: [
        'Te convierte en el usuario alumno2, tras pedir su contraseña',
        'Borra al usuario alumno2',
        'Da permisos de administrador a alumno2'
      ],
      a: 0,
      x: 'Para volver a tu usuario, escribe exit.'
    },
    {
      q: '¿Por qué no es buena idea usar chmod 777?',
      o: [
        'Porque cualquier usuario podría leer, cambiar o borrar el archivo',
        'Porque el archivo deja de funcionar',
        'Porque solo funciona como root'
      ],
      a: 0,
      x: '777 abre el archivo a todo el mundo. Va contra el mínimo privilegio.'
    }
  ],
  prac: [
    {
      type: 'permisos',
      modo: 'permisos',
      t: 'Terminal de prácticas: permisos, usuarios y grupos',
      ins: 'Una terminal de Ubuntu de mentira, dentro de la web, con sudo simulado. Sigue los pasos de la derecha. Las contraseñas que pongas son inventadas y solo existen aquí. Si te lías, pulsa «Empezar de nuevo».'
    },
    {
      type: 'permisos',
      modo: 'permreto',
      t: 'El reto de la oficina',
      ins: 'La actividad de evaluación de la sesión: crea a trabajador1 y trabajador2, el grupo oficina y la carpeta /opt/oficina con su informe. Hazlo sin copiar; la lista se marca sola. Si te atascas, pulsa «Pista».'
    },
    {
      type: 'chmodcalc',
      t: 'Calculadora de permisos',
      ins: 'Pulsa las letras para encender o apagar cada permiso hasta conseguir el número que se pide. Debajo ves cómo se suma.',
      retos: [
        [
          '644',
          'Un documento normal: tú lo cambias, los demás solo lo leen',
          '644: rw- para ti, r-- para el grupo y para los demás.',
          'tú: leer y escribir (4+2); grupo y demás: solo leer (4).'
        ],
        [
          '600',
          'Un archivo privado: solo tú lo lees y lo cambias',
          '600: los demás no pueden ni mirarlo.',
          'solo tu columna: leer y escribir.'
        ],
        [
          '755',
          'Una carpeta que todos pueden abrir, pero solo tú cambias',
          '755: rwx para ti y r-x para el resto.',
          'tú: los tres (4+2+1); los demás: leer y entrar (4+1).'
        ],
        ['700', 'Tu carpeta privada', '700: el cajón con llave.', 'solo tu columna, con los tres permisos.'],
        [
          '770',
          'La carpeta del departamento',
          '770: todo para ti y tu grupo, nada para los demás.',
          'tu columna y la del grupo, con los tres permisos.'
        ],
        [
          '660',
          'Un documento compartido del departamento',
          '660: leer y escribir para ti y el grupo.',
          'tu columna y la del grupo: leer y escribir.'
        ]
      ]
    },
    {
      type: 'clas',
      t: '¿Qué comando uso?',
      ins: 'Elige el comando que hace cada cosa.',
      cats: ['chmod', 'chown', 'adduser', 'usermod -aG', 'su'],
      items: [
        ['Quitar todos los permisos a los demás en un archivo', 0, 'chmod o= archivo.'],
        ['Hacer que informe.txt sea de alumno2', 1, 'sudo chown alumno2 informe.txt.'],
        ['Dar de alta a una compañera nueva', 2, 'sudo adduser nombre.'],
        ['Meter a alumno2 en el grupo departamento', 3, 'sudo usermod -aG departamento alumno2.'],
        ['Convertirte en alumno2 para probar su cuenta', 4, 'su - alumno2, y exit para volver.'],
        ['Dejar una carpeta en 700', 0, 'chmod 700 carpeta.'],
        ['Cambiar el grupo y el dueño de una carpeta a la vez', 1, 'sudo chown root:departamento carpeta.'],
        ['Añadir a un usuario a un segundo grupo sin quitarle el primero', 3, 'La a de -aG es la clave.']
      ]
    }
  ],
  cards: [
    ['u, g, o y a', 'Propietario (user), grupo (group), los demás (others) y todos (all).'],
    ['r, w, x en un archivo', 'Leer el contenido, cambiarlo y ejecutarlo.'],
    ['r, w, x en una carpeta', 'Ver la lista, crear o borrar dentro, y entrar.'],
    ['Primer carácter de ls -l', '- archivo normal, d carpeta, l enlace.'],
    ['chmod con letras', 'Quién (u g o a), + - = y qué permiso. Ej.: chmod o= archivo.'],
    ['Valores de los permisos', 'r = 4, w = 2, x = 1. Se suman para cada persona.'],
    ['644, 600, 755, 700', 'Documento normal, documento privado, carpeta normal, carpeta privada.'],
    ['¿Por qué no 777?', 'Da todos los permisos a cualquier usuario. Va contra el mínimo privilegio.'],
    ['whoami, id, groups', 'Tu usuario; tu uid y tus grupos; solo tus grupos.'],
    ['/etc/passwd', 'La lista de usuarios. La x indica que la contraseña está cifrada en otro sitio.'],
    ['sudo', 'Ejecuta una orden como administrador (root), solo esa vez.'],
    ['adduser, passwd, su, exit', 'Crear usuario, cambiar contraseña, convertirte en otro usuario y volver.'],
    ['groupadd y usermod -aG', 'Crear un grupo y añadir un usuario sin quitarle sus otros grupos.'],
    ['chown y chgrp', 'chown usuario:grupo archivo cambia el dueño y el grupo; chgrp, solo el grupo.'],
    ['Carpeta de departamento', 'root:departamento con 770; sus documentos con 660.']
  ]
}
];
