/* Escenas interactivas para los casos prácticos (plano de oficina, mapa de red, cortafuegos, correo).
   Cada escena: { vb, t, ins, kick, mode: 'find' (buscar) | 'show' (riesgos marcados), meter, labs, svg, spots }
   spot: { k, x, y, r, n, q, o[], a (índice correcto, 0 por defecto), x (explicación), fine (está bien), qs (varias preguntas), fix (no barajar) }
   En el dibujo, class="sb" data-s="k" es el estado "antes" y class="sg" data-s="k" el estado "arreglado". class="lab" son los nombres. */
(function () {
  const W = {}; // escenas
  const lab = (x, y, s) => { const w = Math.round(s.length * 7.4 + 20); return `<g class="lab"><rect x="${x - w / 2}" y="${y - 13}" width="${w}" height="26" rx="13"/><text x="${x}" y="${y + 5}">${s}</text></g>`; };
  const pill = (x, y, s, kind) => { const w = Math.round(s.length * 6.9 + 18); return `<g class="pill ${kind}"><rect x="${x - w / 2}" y="${y - 12}" width="${w}" height="24" rx="12"/><text x="${x}" y="${y + 5}">${s}</text></g>`; };
  const sb = (k, s) => `<g class="sb" data-s="${k}">${s}</g>`;
  const sg = (k, s) => `<g class="sg" data-s="${k}">${s}</g>`;
  const person = (x, y, shirt, extra = '') => `<g><ellipse cx="${x}" cy="${y + 16}" rx="17" ry="11" fill="${shirt}"/><circle cx="${x}" cy="${y}" r="10" fill="#f2c9a0"/><path d="M${x - 10} ${y - 3}q10-12 20 0" fill="#5b3a29"/>${extra}</g>`;
  const desk = (x, y) => `<rect x="${x}" y="${y}" width="150" height="70" rx="10" fill="#d9a46c"/><rect x="${x}" y="${y}" width="150" height="8" rx="4" fill="#fff" opacity=".25"/>`;
  const monitor = (x, y, inner = '') => `<rect x="${x + 50}" y="${y + 44}" width="12" height="8" fill="#2b3242"/><rect x="${x + 36}" y="${y + 50}" width="40" height="5" rx="2" fill="#2b3242"/><rect x="${x + 22}" y="${y + 6}" width="68" height="40" rx="5" fill="#2b3242"/><rect x="${x + 26}" y="${y + 10}" width="60" height="32" rx="3" fill="#8fc1ff"/>${inner}`;
  const kb = (x, y) => `<rect x="${x + 96}" y="${y + 40}" width="44" height="14" rx="3" fill="#eef0f4" stroke="#9aa2b1"/><ellipse cx="${x + 130}" cy="${y + 26}" rx="5" ry="7" fill="#eef0f4" stroke="#9aa2b1"/>`;
  const chair = (x, y) => `<circle cx="${x}" cy="${y}" r="17" fill="#4b6cb7"/><path d="M${x - 17} ${y + 8}q17 18 34 0" fill="none" stroke="#2f4a8a" stroke-width="7" stroke-linecap="round"/>`;

  /* ================= OFICINA (P35) ================= */
  const arrowDots = (pts) => `<path d="${pts}" fill="none" stroke="#c8341f" stroke-width="3" stroke-dasharray="2 8" stroke-linecap="round"/>`;
  W.oficina = {
    vb: '0 0 900 585', kick: 'Práctica P35', mode: 'find', meter: 'Riesgos arreglados',
    t: 'Recorre la oficina y arregla los riesgos',
    ins: 'Toca los objetos del plano. Si es un riesgo, elige cómo arreglarlo y verás el cambio en el dibujo. Hay 8 riesgos y varias cosas que están bien.',
    svg: `
    <rect x="10" y="10" width="880" height="540" rx="18" style="fill:var(--card)"/>
    <rect x="14" y="14" width="306" height="266" style="fill:color-mix(in srgb,var(--u1) 13%,var(--card))"/>
    <rect x="14" y="280" width="306" height="266" style="fill:color-mix(in srgb,var(--co) 13%,var(--card))"/>
    <rect x="320" y="14" width="566" height="532" style="fill:color-mix(in srgb,var(--u2) 10%,var(--card))"/>
    <text x="28" y="44" class="rt">Sala del servidor</text><text x="28" y="314" class="rt">Recepción</text><text x="338" y="44" class="rt">Oficina</text>
    <!-- paredes -->
    <path d="M10 10H890M890 10V470M890 530V550M890 550H170M90 550H10M10 550V10M320 10V410M320 470V550M10 280H240M300 280H320" style="stroke:var(--ink)" stroke-width="8" stroke-linecap="round" fill="none"/>
    <rect x="120" y="4" width="90" height="12" rx="4" fill="#bfe3ff" stroke="#5aa9ff" stroke-width="2"/>
    <text x="130" y="578" class="rt">↑ Entrada</text>
    <!-- rack -->
    <rect x="26" y="62" width="76" height="168" rx="8" fill="#2b3242"/>
    ${[0, 1, 2, 3, 4, 5].map(k => k === 4 ? `<rect x="34" y="${72 + k * 25}" width="60" height="18" rx="3" fill="#1a1f2b" stroke="#4b556b" stroke-dasharray="3 3"/>` : `<rect x="34" y="${72 + k * 25}" width="60" height="18" rx="3" fill="#4b556b"/><circle cx="86" cy="${81 + k * 25}" r="3" fill="#52d8a0"/><rect x="40" y="${79 + k * 25}" width="30" height="3" fill="#6c7790"/>`).join('')}
    ${sg('servidor', `<rect x="34" y="172" width="60" height="18" rx="3" fill="#2f9e6e"/><circle cx="86" cy="181" r="3" fill="#d6ffe9"/><text x="58" y="186" class="tiny" style="fill:#fff">SERV</text>`)}
    ${lab(98, 252, 'Rack de servidores')}
    <!-- climatización -->
    <rect x="222" y="18" width="84" height="22" rx="6" fill="#f4f6fa" stroke="#9aa2b1" stroke-width="2"/><path d="M230 30h68M230 35h68" stroke="#9aa2b1" stroke-width="2"/><path d="M240 46q4 8 0 14M262 46q4 8 0 14M284 46q4 8 0 14" fill="none" stroke="#5aa9ff" stroke-width="2.5" stroke-linecap="round"/>
    ${lab(262, 76, 'Climatización')}
    <!-- servidor en el suelo -->
    ${sb('servidor', `<path d="M146 24q4 8 0 12q-4-4 0-12zM176 30q4 8 0 12q-4-4 0-12zM160 46q4 8 0 12q-4-4 0-12z" fill="#3d8bff"/><rect x="142" y="62" width="46" height="70" rx="6" fill="#3b4458"/><rect x="148" y="70" width="34" height="5" rx="2" fill="#6c7790"/><rect x="148" y="80" width="34" height="5" rx="2" fill="#6c7790"/><circle cx="178" cy="120" r="4" fill="#52d8a0"/>${lab(172, 150, 'Servidor en el suelo')}`)}
    ${sg('servidor', `<path d="M146 24q4 8 0 12q-4-4 0-12zM176 30q4 8 0 12q-4-4 0-12z" fill="#3d8bff" opacity=".5"/>${lab(172, 150, 'Servidor en el rack')}`)}
    <!-- extintor -->
    ${sb('extintor', `<rect x="272" y="108" width="26" height="62" rx="11" fill="#e8513a"/><rect x="277" y="98" width="16" height="12" rx="3" fill="#2b3242"/><path d="M292 102q20 2 14 30" fill="none" stroke="#2b3242" stroke-width="4"/><path d="M285 126q6 10 0 16q-6-6 0-16z" fill="#fff"/>${lab(246, 190, 'Extintor de agua')}`)}
    ${sg('extintor', `<rect x="272" y="108" width="26" height="62" rx="11" fill="#2b3242"/><rect x="277" y="98" width="16" height="12" rx="3" fill="#111"/><path d="M292 102q22 0 18 22l6 10h-14z" fill="#111"/><text x="285" y="144" class="tiny" style="fill:#fff" text-anchor="middle">CO₂</text>${lab(246, 190, 'Extintor de CO₂')}`)}
    <!-- detector de humo -->
    <circle cx="196" cy="256" r="13" fill="#f4f6fa" stroke="#9aa2b1" stroke-width="2"/><circle cx="196" cy="256" r="4" fill="#e8513a"/>
    ${lab(146, 224, 'Detector de humo')}
    <!-- puerta sala -->
    ${sb('puerta', `<path d="M240 280L240 222" stroke="#9b6a3c" stroke-width="7" stroke-linecap="round"/><path d="M240 222A58 58 0 0 1 298 280" fill="none" style="stroke:var(--mut)" stroke-width="2" stroke-dasharray="5 6"/><path d="M244 272l18 8h-18z" fill="#f2b600" stroke="#8a5a00"/>${lab(250, 302, 'Puerta abierta')}`)}
    ${sg('puerta', `<path d="M240 280H300" stroke="#9b6a3c" stroke-width="9" stroke-linecap="round"/><rect x="300" y="244" width="15" height="22" rx="4" fill="#2b3242"/><circle cx="307" cy="252" r="3" fill="#52d8a0"/><rect x="302" y="258" width="10" height="4" rx="1" fill="#8fc1ff"/>${lab(240, 302, 'Puerta con tarjeta')}`)}
    <!-- recepción: mostrador -->
    <rect x="30" y="350" width="175" height="46" rx="12" fill="#d9a46c"/>
    ${person(110, 324, '#7a5bd6')}
    <rect x="52" y="356" width="40" height="22" rx="3" fill="#2b3242"/><rect x="55" y="359" width="34" height="16" rx="2" fill="#8fc1ff"/>
    ${lab(118, 414, 'Mostrador')}
    <!-- cámara -->
    <path d="M300 534l-110 0l20 -40z" fill="#2f5bea" opacity=".10"/><rect x="294" y="528" width="22" height="13" rx="3" fill="#2b3242" transform="rotate(-20 305 534)"/><circle cx="297" cy="531" r="3" fill="#e8513a"/>
    ${lab(282, 508, 'Cámara')}
    <!-- visitante -->
    ${sb('visitante', `${arrowDots('M270 430Q300 440 316 440')}${person(258, 420, '#e8513a')}<path d="M300 432l16 8l-16 8" fill="none" stroke="#c8341f" stroke-width="3"/>${lab(262, 392, 'Visitante solo')}`)}
    ${sg('visitante', `<rect x="168" y="356" width="30" height="20" rx="2" fill="#fff" stroke="#9aa2b1"/><path d="M183 356v20M172 362h8M172 367h8M186 362h8" stroke="#9aa2b1"/>${person(232, 420, '#e8513a', '<rect x="226" y="430" width="12" height="9" rx="2" fill="#ffd84a" stroke="#8a5a00"/>')}${person(272, 420, '#0e9460')}${lab(244, 392, 'Visita acompañada')}`)}
    <!-- sofá y planta -->
    <rect x="24" y="430" width="36" height="74" rx="12" fill="#c9a3e8"/><rect x="24" y="430" width="14" height="74" rx="7" fill="#a77fcc"/>
    <circle cx="44" cy="528" r="14" fill="#3cc58b"/><circle cx="36" cy="520" r="9" fill="#0e9460"/>
    <!-- portátil junto a la entrada -->
    <circle cx="150" cy="506" r="26" fill="#d9a46c"/>
    <rect x="132" y="490" width="36" height="22" rx="3" fill="#2b3242"/><rect x="135" y="493" width="30" height="16" rx="2" fill="#8fc1ff"/><rect x="128" y="512" width="44" height="8" rx="2" fill="#9aa2b1"/>
    ${sb('portatil', `${lab(150, 466, 'Portátil sin vigilar')}`)}
    ${sg('portatil', `<path d="M170 516q16 4 20 18" fill="none" stroke="#5a6171" stroke-width="3"/><rect x="184" y="530" width="14" height="12" rx="2" fill="#f2b600"/><path d="M187 530v-4a4 4 0 0 1 8 0v4" fill="none" stroke="#8a5a00" stroke-width="2"/>${lab(150, 466, 'Portátil con candado')}`)}
    <!-- puestos de trabajo -->
    ${desk(350, 70)}${monitor(350, 70)}${kb(350, 70)}${chair(425, 165)}
    ${desk(530, 70)}${chair(605, 165)}
    ${sb('postit', `${monitor(530, 70, '<rect x="598" y="78" width="22" height="20" rx="2" fill="#ffd84a" transform="rotate(8 609 88)"/><text x="609" y="92" class="tiny" text-anchor="middle" transform="rotate(8 609 88)" style="fill:#5a3b00">Sol24</text>')}${kb(530, 70)}${lab(605, 58, 'Pósit con la contraseña')}`)}
    ${sg('postit', `${monitor(530, 70, '<rect x="556" y="80" width="60" height="32" rx="3" fill="#1d2433"/><rect x="578" y="94" width="16" height="12" rx="2" fill="#ffd84a"/><path d="M581 94v-4a5 5 0 0 1 10 0v4" fill="none" stroke="#ffd84a" stroke-width="2.5"/>')}${kb(530, 70)}${lab(605, 58, 'Pantalla bloqueada')}`)}
    ${desk(710, 70)}${monitor(710, 70)}${kb(710, 70)}${chair(785, 165)}
    ${desk(350, 290)}${monitor(350, 290)}${kb(350, 290)}${chair(425, 385)}
    ${desk(530, 290)}${monitor(530, 290)}${kb(530, 290)}${chair(605, 385)}
    ${desk(710, 290)}${monitor(710, 290)}${kb(710, 290)}${chair(785, 385)}
    <!-- regletas -->
    ${sb('regletas', `<rect x="344" y="446" width="44" height="14" rx="4" fill="#f4f6fa" stroke="#9aa2b1"/><rect x="392" y="462" width="44" height="14" rx="4" fill="#f4f6fa" stroke="#9aa2b1"/><rect x="440" y="446" width="44" height="14" rx="4" fill="#f4f6fa" stroke="#9aa2b1"/><path d="M388 453q4 0 6 9M436 469q4-2 6-10M366 446q-6-20 20-30M462 446q4-18 20-26" fill="none" stroke="#2b3242" stroke-width="3"/><path d="M412 430l6 10h-5l4 10l-12-13h6l-4-7z" fill="#f2b600" stroke="#8a5a00"/>${lab(414, 498, 'Regletas en cadena')}`)}
    ${sg('regletas', `<rect x="350" y="440" width="46" height="36" rx="6" fill="#2b3242"/><rect x="358" y="450" width="22" height="12" rx="2" fill="none" stroke="#52d8a0" stroke-width="2"/><rect x="361" y="453" width="13" height="6" fill="#52d8a0"/><text x="373" y="472" class="tiny" text-anchor="middle" style="fill:#fff">SAI</text><rect x="410" y="452" width="50" height="14" rx="4" fill="#f4f6fa" stroke="#9aa2b1"/><path d="M396 459h14M436 452q4-18 20-26" fill="none" stroke="#2b3242" stroke-width="3"/>${lab(414, 498, 'SAI (batería de emergencia)')}`)}
    <!-- impresora -->
    <rect x="590" y="470" width="80" height="44" rx="8" fill="#d6dae2" stroke="#9aa2b1" stroke-width="2"/><rect x="602" y="460" width="56" height="12" rx="2" fill="#fff" stroke="#9aa2b1"/><rect x="604" y="496" width="52" height="6" rx="2" fill="#9aa2b1"/>
    ${lab(630, 530, 'Impresora')}
    <!-- papelera -->
    ${sb('papelera', `<path d="M826 424h44l-6 46h-32z" fill="#8b93a3"/><rect x="822" y="418" width="52" height="8" rx="3" fill="#6c7790"/><circle cx="840" cy="414" r="10" fill="#c9ced8" stroke="#5a6171" stroke-width="2"/><circle cx="840" cy="414" r="3" fill="#5a6171"/><circle cx="858" cy="410" r="10" fill="#c9ced8" stroke="#5a6171" stroke-width="2"/><circle cx="858" cy="410" r="3" fill="#5a6171"/>${lab(730, 444, 'Discos en la papelera')}`)}
    ${sg('papelera', `<rect x="822" y="422" width="54" height="50" rx="6" fill="#2b3242"/><rect x="828" y="414" width="42" height="10" rx="3" fill="#4b556b"/><path d="M834 430v34M842 430v34M850 430v34M858 430v34M866 430v34" stroke="#6c7790" stroke-width="2"/>${lab(768, 444, 'Destructora')}`)}
    <!-- salida de emergencia -->
    <rect x="828" y="488" width="56" height="22" rx="4" fill="#0e9460"/><text x="856" y="503" class="tiny" text-anchor="middle" style="fill:#fff">SALIDA</text><path d="M884 470v60" stroke="#0e9460" stroke-width="5" stroke-dasharray="6 5"/>
    <!-- planta oficina -->
    <circle cx="866" cy="40" r="15" fill="#3cc58b"/><circle cx="856" cy="32" r="9" fill="#0e9460"/>`,
    spots: [
      { k: 'puerta', cx: 268, cy: 258, r: 34, n: 'Puerta de la sala del servidor', q: 'La puerta está abierta y sujeta con una cuña. ¿Qué harías?', o: ['Cerrarla y poner un control de acceso con tarjeta o llave', 'Dejarla abierta para que se ventile la sala', 'Poner un cartel de «Prohibido pasar»'], x: 'Solo debe entrar el personal autorizado y conviene que quede registrado quién entra.' },
      { k: 'servidor', cx: 165, cy: 96, r: 40, n: 'Servidor en el suelo, bajo la ventana', q: '¿Dónde debería estar el servidor?', o: ['Dentro del rack, lejos de la ventana', 'En la recepción, para tenerlo a mano', 'Debajo de una mesa de la oficina'], x: 'En el rack está ordenado, ventilado, cerrado con llave y a salvo del agua.' },
      { k: 'extintor', cx: 285, cy: 136, r: 36, n: 'Extintor junto a los equipos', q: 'El extintor que hay es de agua. ¿Cuál es el adecuado para una sala con equipos?', o: ['Un extintor de CO₂', 'Un segundo extintor de agua', 'Un cubo de arena'], x: 'El agua conduce la electricidad y estropea los equipos. El CO₂ apaga el fuego sin dañarlos.' },
      { k: 'regletas', cx: 414, cy: 458, r: 44, n: 'Regletas enchufadas en cadena', q: 'Hay regletas enchufadas unas en otras y no hay SAI. ¿Qué propones?', o: ['Una instalación eléctrica adecuada y un SAI para los equipos importantes', 'Añadir otra regleta más', 'Desenchufar la impresora para que haya sitio'], x: 'Las regletas en cadena pueden recalentarse. El SAI es una batería: mantiene los equipos encendidos si se va la luz y los protege de subidas de tensión.' },
      { k: 'visitante', cx: 258, cy: 428, r: 34, n: 'Visitante que entra solo', q: 'Un visitante va solo hacia la zona de trabajo. ¿Qué debería pasar?', o: ['Registrarlo en recepción, darle una tarjeta de visita y acompañarlo', 'Dejarle pasar si parece de confianza', 'Pedirle que no toque nada'], x: 'El registro de visitas y un acompañante evitan que alguien ajeno ande solo entre los ordenadores.' },
      { k: 'postit', cx: 605, cy: 98, r: 40, n: 'Monitor con un pósit', q: 'En el monitor hay un pósit con la contraseña. ¿Qué haces?', o: ['Quitar el pósit, cambiar la contraseña y bloquear la pantalla al levantarse', 'Esconder el pósit debajo del teclado', 'Escribir la contraseña más pequeña'], x: 'Una contraseña a la vista ya no es secreta. Con las teclas Windows + L se bloquea la pantalla en un momento.' },
      { k: 'papelera', cx: 848, cy: 440, r: 34, n: 'Discos duros en la papelera', q: 'Hay discos duros viejos en la papelera. ¿Qué se hace con ellos?', o: ['Borrarlos de forma segura o destruirlos', 'Tirarlos tal cual a la basura', 'Regalarlos a un compañero'], x: 'Los datos de un disco se pueden recuperar aunque se hayan borrado. Hay que destruirlo o borrarlo con un método seguro.' },
      { k: 'portatil', cx: 150, cy: 506, r: 32, n: 'Portátil junto a la entrada', q: 'Un portátil se ha quedado solo en la mesa, al lado de la puerta de la calle. ¿Qué harías?', o: ['No dejarlo sin vigilancia: candado de cable o guardarlo bajo llave', 'Taparlo con una revista', 'Dejarlo, porque la recepción está cerca'], x: 'Junto a la entrada es fácil llevárselo sin que nadie lo vea. Además, su disco debería estar cifrado.' },
      { k: 'rack', cx: 64, cy: 146, r: 40, fine: 1, n: 'Rack de servidores', x: 'Esto está bien: es el sitio correcto para los equipos y se puede cerrar con llave.' },
      { k: 'clima', cx: 264, cy: 36, r: 26, fine: 1, n: 'Climatización', x: 'Esto está bien: los servidores necesitan una temperatura estable.' },
      { k: 'humo', cx: 196, cy: 256, r: 22, fine: 1, n: 'Detector de humo', x: 'Esto está bien: avisa enseguida si hay fuego.' },
      { k: 'camara', cx: 302, cy: 532, r: 22, fine: 1, n: 'Cámara de la recepción', x: 'Esto está bien: permite saber quién entra y sale.' },
      { k: 'impresora', cx: 630, cy: 490, r: 34, fine: 1, n: 'Impresora', x: 'Nada raro aquí. Eso sí: recoge siempre tus impresiones para no dejar papeles a la vista.' },
      { k: 'salida', cx: 856, cy: 499, r: 26, fine: 1, n: 'Salida de emergencia', x: 'Esto está bien: está señalizada y despejada.' },
      { k: 'planta', cx: 864, cy: 38, r: 20, fine: 1, n: 'Planta', x: 'Nada raro aquí. Mejor lejos de los equipos, para no mojarlos al regarla.' }
    ]
  };

  /* ================= MAPA DE RED (S05) ================= */
  const node = (x, y, name, icon, st) => `${icon}<text x="${x}" y="${y + 52}" class="nm">${name}</text>${st || ''}`;
  const status = (k, x, y, bad, good) => sb(k, pill(x, y + 76, bad, 'b')) + sg(k, pill(x, y + 76, good, 'g'));
  const cloud = (x, y) => `<path d="M${x - 44} ${y + 18}a20 20 0 0 1 4-38a26 26 0 0 1 48-8a22 22 0 0 1 38 22a16 16 0 0 1-6 24z" fill="#cfe2ff" stroke="#2f5bea" stroke-width="3"/>`;
  const pc = (x, y) => `<rect x="${x - 22}" y="${y - 22}" width="44" height="30" rx="4" fill="#2b3242"/><rect x="${x - 18}" y="${y - 18}" width="36" height="22" rx="2" fill="#8fc1ff"/><rect x="${x - 4}" y="${y + 8}" width="8" height="8" fill="#2b3242"/><rect x="${x - 14}" y="${y + 15}" width="28" height="5" rx="2" fill="#2b3242"/>`;
  W.red = {
    vb: '0 0 900 585', kick: 'Práctica S05', mode: 'show', meter: 'Problemas resueltos', labs: false,
    t: 'Revisa la red de TecnoServicios',
    ins: 'Cada círculo rojo es uno de los 10 problemas. Tócalo y responde dos preguntas: qué riesgo provoca y qué medida lo soluciona. Al acertar, verás el cambio en el mapa.',
    svg: `
    <rect x="250" y="160" width="636" height="410" rx="26" style="fill:color-mix(in srgb,var(--u2) 8%,var(--card));stroke:color-mix(in srgb,var(--u2) 40%,var(--card))" stroke-width="3" stroke-dasharray="10 8"/>
    <rect x="14" y="160" width="226" height="190" rx="22" style="fill:color-mix(in srgb,var(--u1) 10%,var(--card));stroke:color-mix(in srgb,var(--u1) 40%,var(--card))" stroke-width="3"/>
    <text x="268" y="188" class="rt">Oficina de TecnoServicios</text><text x="30" y="186" class="rt">Sala del servidor</text>
    <!-- cables -->
    <path d="M140 80H760M760 80V136M80 136H830M80 136V212M400 136V220M540 136V216M680 136V214M830 136V224M300 136V378M140 378H700M140 378V408M400 378V432M700 378V410" style="stroke:color-mix(in srgb,var(--ink) 35%,transparent)" stroke-width="4" fill="none" stroke-linecap="round"/>
    <!-- Internet, router, cortafuegos, switch -->
    ${cloud(80, 80)}<text x="80" y="128" class="nm">Internet</text>
    <rect x="232" y="62" width="70" height="34" rx="8" fill="#3b4458"/><circle cx="248" cy="80" r="4" fill="#52d8a0"/><circle cx="262" cy="80" r="4" fill="#52d8a0"/><path d="M250 62l-8-18M284 62l8-18" stroke="#3b4458" stroke-width="4" stroke-linecap="round"/><text x="267" y="128" class="nm">Router</text>
    <g>${[0, 1, 2].map(r => [0, 1, 2].map(c => `<rect x="${404 + c * 24 + (r % 2 ? 12 : 0)}" y="${54 + r * 18}" width="22" height="16" rx="2" fill="#e8513a" stroke="#a3301c"/>`).join('')).join('')}</g>
    <text x="446" y="128" class="nm">Cortafuegos</text>
    ${sb('fw', `<rect x="486" y="40" width="22" height="26" rx="3" fill="#fff" stroke="#9aa2b1"/><text x="497" y="59" class="tiny" text-anchor="middle" style="fill:#c8341f;font-size:16px">?</text>`)}
    ${sg('fw', `<rect x="486" y="40" width="22" height="26" rx="3" fill="#fff" stroke="#0b7a43"/><path d="M490 48h14M490 54h14M490 60h9" stroke="#0b7a43" stroke-width="2"/>`)}
    ${sb('fw', pill(446, 156, 'Reglas sin documentar', 'b'))}${sg('fw', pill(446, 156, 'Reglas documentadas', 'g'))}
    <rect x="720" y="64" width="80" height="30" rx="6" fill="#4b556b"/>${[0, 1, 2, 3, 4].map(k => `<rect x="${728 + k * 14}" y="72" width="10" height="8" rx="1" fill="#1d2433"/><circle cx="${733 + k * 14}" cy="86" r="2" fill="#52d8a0"/>`).join('')}<text x="760" y="40" class="nm">Switch</text>
    <!-- sala: servidor y puerta --><g transform="translate(-29,0)">
    <rect x="86" y="214" width="46" height="62" rx="6" fill="#3b4458"/><rect x="92" y="222" width="34" height="5" rx="2" fill="#6c7790"/><rect x="92" y="232" width="34" height="5" rx="2" fill="#6c7790"/><circle cx="122" cy="264" r="4" fill="#52d8a0"/>
    <text x="109" y="300" class="nm">Servidor</text>
    ${sb('srv', `<rect x="138" y="206" width="30" height="28" rx="4" fill="#fff" stroke="#c8341f" stroke-width="2"/><text x="153" y="225" class="tiny" text-anchor="middle" style="fill:#c8341f">2019</text>`)}
    ${sg('srv', `<circle cx="153" cy="220" r="13" fill="#0b7a43"/><path d="M146 220l5 5l9-10" fill="none" stroke="#fff" stroke-width="3"/>`)}
    ${sb('srv', pill(109, 326, 'Sin parches', 'b'))}${sg('srv', pill(109, 326, 'Actualizado', 'g'))}
    <rect x="186" y="208" width="40" height="70" rx="3" fill="#e9d6bf" stroke="#9b6a3c" stroke-width="3"/>
    ${sb('sala', `<path d="M186 208l26 10v66l-26-6z" fill="#c08a55"/>`)}${sg('sala', `<rect x="186" y="208" width="40" height="70" rx="3" fill="#c08a55"/><rect x="214" y="236" width="8" height="14" rx="2" fill="#2b3242"/><circle cx="218" cy="241" r="2" fill="#52d8a0"/>`)}
    </g>
    <text x="206" y="300" class="nm">Puerta</text>
    ${sb('sala', pill(200, 326, 'Abierta', 'b'))}${sg('sala', pill(200, 326, 'Con llave', 'g'))}
    <!-- carpeta compartida --><g transform="translate(-41,0)">
    <path d="M410 222h22l6 8h34v40h-62z" fill="#f2b600" stroke="#8a5a00" stroke-width="2"/>
    ${sb('carpeta', `<text x="441" y="258" class="tiny" text-anchor="middle" style="fill:#5a3b00">1234</text>`)}${sg('carpeta', person(441, 246, '#2f5bea').replace(/r="10"/, 'r="7"').replace('rx="17" ry="11"', 'rx="11" ry="7"'))}
    <text x="441" y="300" class="nm">Carpeta común</text>
    ${status('carpeta', 441, 250, 'Clave compartida', 'Usuario propio')}
    </g>
    <!-- copias --><g transform="translate(-60,0)">
    <rect x="576" y="218" width="48" height="56" rx="8" fill="#5a6171"/><circle cx="600" cy="240" r="12" fill="#c9ced8"/><circle cx="600" cy="240" r="4" fill="#5a6171"/>
    ${sb('copias', `<path d="M584 226l32 40M616 226l-32 40" stroke="#c8341f" stroke-width="5" stroke-linecap="round"/>`)}${sg('copias', `<path d="M630 240a14 14 0 0 1 26-6a10 10 0 0 1 8 18h-30a8 8 0 0 1-4-12z" fill="#cfe2ff" stroke="#2f5bea" stroke-width="2"/>`)}
    <text x="600" y="300" class="nm">Copias</text>
    ${status('copias', 600, 250, 'Sin copias', 'Copias 3-2-1')}
    </g>
    <!-- registros --><g transform="translate(-81,0)">
    <rect x="740" y="216" width="42" height="56" rx="4" fill="#fff" stroke="#5a6171" stroke-width="2"/><path d="M740 216h-4v56h4" stroke="#5a6171" stroke-width="4"/>
    ${sg('registros', `<path d="M748 230h26M748 240h26M748 250h26M748 260h18" stroke="#2f5bea" stroke-width="2.5"/>`)}
    <text x="761" y="300" class="nm">Registros</text>
    ${status('registros', 761, 250, 'Sin registro', 'Accesos registrados')}
    </g>
    <!-- correo -->
    <rect x="836" y="226" width="44" height="32" rx="4" fill="#fff" stroke="#2f5bea" stroke-width="2.5"/><path d="M836 228l22 16l22-16" fill="none" stroke="#2f5bea" stroke-width="2.5"/>
    ${sb('correo', `<circle cx="878" cy="226" r="9" fill="#c8341f"/><text x="878" y="231" class="tiny" text-anchor="middle" style="fill:#fff">!</text>`)}${sg('correo', `<path d="M846 196h24v8l-12 10l-12-10z" fill="#0e9460"/>`)}
    <text x="846" y="300" class="nm">Correo</text>
    ${sb('correo', pill(830, 326, 'Correos trampa', 'b'))}${sg('correo', pill(830, 326, 'Filtro activo', 'g'))}
    <!-- ordenadores -->
    ${pc(110, 440)}${pc(166, 440)}
    ${sb('pcs', `<path d="M196 404v20M188 416l8 8l8-8" stroke="#c8341f" stroke-width="4" fill="none" stroke-linecap="round"/>`)}${sg('pcs', `<rect x="188" y="410" width="16" height="13" rx="2" fill="#0e9460"/><path d="M191 410v-4a5 5 0 0 1 10 0v4" fill="none" stroke="#0e9460" stroke-width="2.5"/>`)}
    <text x="140" y="490" class="nm">15 ordenadores</text>
    ${status('pcs', 140, 440, 'Instalan de todo', 'Sin ser administrador')}
    <!-- wifi -->
    <circle cx="400" cy="444" r="8" fill="#2f5bea"/><path d="M384 430a22 22 0 0 1 32 0M374 420a36 36 0 0 1 52 0" fill="none" stroke="#2f5bea" stroke-width="4" stroke-linecap="round"/>
    <text x="400" y="490" class="nm">Wi-Fi</text>
    ${person(520, 432, '#f2643f')}<rect x="530" y="438" width="10" height="16" rx="2" fill="#2b3242"/><text x="522" y="490" class="nm">Visitas</text>
    ${sb('wifi', `<path d="M420 444H498" stroke="#c8341f" stroke-width="4" stroke-dasharray="8 6"/>`)}
    ${sg('wifi', `<rect x="470" y="404" width="104" height="66" rx="16" fill="none" stroke="#0e9460" stroke-width="3" stroke-dasharray="6 5"/><path d="M420 444H466" stroke="#0e9460" stroke-width="4"/><text x="522" y="400" class="tiny" text-anchor="middle" style="fill:#0b7a43">Red de invitados</text>`)}
    ${status('wifi', 460, 440, 'Visitas en la red interna', 'Invitados aparte')}
    <!-- incidentes -->
    ${person(700, 432, '#5a6171')}
    ${sb('inc', `<text x="726" y="424" style="fill:#c8341f;font:900 26px Nunito">?</text>`)}${sg('inc', `<rect x="720" y="408" width="26" height="32" rx="3" fill="#fff" stroke="#0b7a43" stroke-width="2"/><path d="M725 418h16M725 425h16M725 432h10" stroke="#0b7a43" stroke-width="2"/>`)}
    <text x="710" y="490" class="nm">Incidentes</text>
    ${status('inc', 710, 440, 'Nadie sabe qué hacer', 'Procedimiento escrito')}
    `,
    spots: [
      { k: 'carpeta', cx: 400, cy: 246, r: 38, n: 'Carpeta compartida', qs: [
        { q: 'Todos usan la misma contraseña para la carpeta compartida. ¿Qué riesgo provoca?', o: ['Acceso indebido sin saber quién fue', 'Un incendio', 'Una respuesta tardía'], x: 'Cualquiera puede entrar y no se sabe quién fue.' },
        { q: '¿Qué medida lo soluciona?', o: ['Cuentas individuales', 'Comprar más ordenadores', 'Apagar la Wi-Fi'], x: 'Cada persona con su usuario y su contraseña.' }] },
      { k: 'srv', cx: 91, cy: 240, r: 38, n: 'Servidor sin actualizar', qs: [
        { q: 'El servidor lleva dos años sin actualizaciones. ¿Qué riesgo provoca?', o: ['Que aprovechen fallos conocidos', 'Que se rompa la pantalla', 'Phishing'], x: 'Los fallos sin parchear se pueden explotar.' },
        { q: '¿Qué medida lo soluciona?', o: ['Un plan de actualizaciones', 'Cambiar el fondo de pantalla', 'Registrar las visitas'], x: 'Probar y aplicar los parches de forma ordenada.' }] },
      { k: 'copias', cx: 540, cy: 246, r: 38, n: 'Copias de seguridad', qs: [
        { q: 'No hay copias de seguridad automáticas. ¿Qué riesgo provoca?', o: ['Pérdida de información', 'Acceso desde la red de invitados', 'Falta de registros'], x: 'Si algo falla, no hay forma de recuperar los datos.' },
        { q: '¿Qué medida lo soluciona?', o: ['Plan de copias (regla 3-2-1) y pruebas de restauración', 'Un antivirus nuevo', 'Formación sobre phishing'], x: 'Copias automáticas, una fuera de la oficina, y comprobadas.' }] },
      { k: 'pcs', cx: 150, cy: 436, r: 46, n: 'Ordenadores de los empleados', qs: [
        { q: 'Los trabajadores pueden instalar programas sin permiso. ¿Qué riesgo provoca?', o: ['Malware y programas no autorizados', 'Un corte de luz', 'El robo del servidor'], x: 'Cualquier descarga puede traer malware.' },
        { q: '¿Qué medida lo soluciona?', o: ['Quitar los permisos de administrador', 'Instalar más programas', 'Ocultar la Wi-Fi'], x: 'Solo informática instala programas.' }] },
      { k: 'sala', cx: 206, cy: 244, r: 32, n: 'Puerta de la sala del servidor', qs: [
        { q: 'La sala del servidor está siempre abierta. ¿Qué riesgo provoca?', o: ['Acceso físico indebido', 'Phishing', 'Un fallo de actualización'], x: 'Cualquiera puede entrar, desconectar o llevarse el equipo.' },
        { q: '¿Qué medida lo soluciona?', o: ['Control de acceso a la sala', 'Más luz en la sala', 'Cambiar el router'], x: 'Puerta con llave o tarjeta y registro de quién entra.' }] },
      { k: 'fw', cx: 446, cy: 80, r: 40, n: 'Cortafuegos', qs: [
        { q: 'El cortafuegos no tiene reglas documentadas. ¿Qué riesgo provoca?', o: ['Tráfico sin controlar', 'Pérdida de las copias', 'Contraseñas débiles'], x: 'Nadie sabe qué está permitido ni por qué.' },
        { q: '¿Qué medida lo soluciona?', o: ['Una política de filtrado documentada', 'Desactivarlo', 'Comprar otro igual'], x: 'Reglas escritas, justificadas y revisadas.' }] },
      { k: 'correo', cx: 858, cy: 240, r: 34, n: 'Correo electrónico', qs: [
        { q: 'Algunos empleados reciben correos sospechosos. ¿Qué riesgo es?', o: ['Phishing', 'Una inundación', 'Acceso físico'], x: 'Son intentos de engaño por correo.' },
        { q: '¿Qué medida lo soluciona?', o: ['Formación y filtros de correo', 'Cerrar la empresa', 'Desconectar el SAI'], x: 'Enseñar a detectar engaños y filtrar el correo.' }] },
      { k: 'registros', cx: 680, cy: 244, r: 36, n: 'Registros de acceso', qs: [
        { q: 'No se registran los accesos a la información. ¿Qué riesgo provoca?', o: ['Falta de trazabilidad: no se sabe quién hizo qué', 'Malware', 'Un incendio'], x: 'Si pasa algo, no se puede averiguar quién hizo qué.' },
        { q: '¿Qué medida lo soluciona?', o: ['Activar y revisar los registros (auditoría)', 'Borrar los registros', 'Usar una sola cuenta para todos'], x: 'Registrar quién accede a qué y revisarlo.' }] },
      { k: 'wifi', cx: 400, cy: 436, r: 38, n: 'Wi-Fi de visitas', qs: [
        { q: 'La Wi-Fi de visitas es la misma red que la de los ordenadores. ¿Qué riesgo provoca?', o: ['Que un visitante llegue a los equipos internos', 'Que se pierdan las copias', 'Un fallo eléctrico'], x: 'Un visitante puede llegar a los ordenadores de la empresa.' },
        { q: '¿Qué medida lo soluciona?', o: ['Separar redes: una red de invitados aislada', 'Ocultar el nombre de la Wi-Fi', 'Cambiar el canal'], x: 'Las visitas solo tienen Internet.' }] },
      { k: 'inc', cx: 706, cy: 436, r: 38, n: 'Comunicar incidentes', qs: [
        { q: 'No hay un procedimiento para comunicar incidentes. ¿Qué riesgo provoca?', o: ['Una respuesta tardía y desordenada', 'Phishing', 'Robo físico'], x: 'Nadie sabe a quién avisar ni qué hacer.' },
        { q: '¿Qué medida lo soluciona?', o: ['Escribir un procedimiento de gestión de incidentes', 'Esperar a que pase algo', 'Comprar un antivirus'], x: 'Quién avisa, a quién y qué se hace, por escrito.' }] }
    ]
  };

  /* ================= CORTAFUEGOS (S25) ================= */
  const zone = (x, y, w, h, title, sub, col) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" style="fill:color-mix(in srgb,${col} 14%,var(--card));stroke:${col}" stroke-width="3"/><text x="${x + w / 2}" y="${y + h / 2 - 2}" class="zt">${title}</text><text x="${x + w / 2}" y="${y + h / 2 + 18}" class="zs">${sub}</text>`;
  const L = { inet: 90, admin: 220, emp: 350, inv: 480 }, R = { web: 90, app: 220, bd: 350, out: 480 };
  const flows = [
    ['f1', L.inet, R.web, 1, 'Internet → Servidor web (HTTPS 443)', 'Es la web de la empresa: los clientes tienen que poder verla.'],
    ['f2', L.inet, R.app, 0, 'Internet → Servidores, SSH 22', 'La administración nunca se abre a todo Internet.'],
    ['f3', L.admin, R.app, 1, 'Red de administración → Servidores, SSH 22', 'Los administradores sí necesitan entrar, y solo desde su red.'],
    ['f5', L.emp, R.bd, 0, 'Empleados → Base de datos, directamente', 'Los empleados llegan a los datos a través de la aplicación, no directamente.'],
    ['f6', L.inv, R.bd, 0, 'Invitados → Servidores internos', 'Los invitados solo necesitan Internet.'],
    ['f7', L.inv, R.out, 1, 'Invitados → Internet (navegar)', 'Es justo para lo que existe la red de invitados.'],
    ['f8', L.emp, R.app, 1, 'Empleados → Aplicación de gestión', 'La usan para trabajar cada día.']
  ];
  const X1 = 236, X2 = 664, WX = 450;
  const flowSvg = flows.map(([k, ys, yd, allow, , ], i) => {
    const my = (ys + yd) / 2, num = k.slice(1);
    const wy = ys + (yd - ys) * ((WX - 22 - X1) / (X2 - X1));
    const base = `<path d="M${X1} ${ys}L${X2} ${yd}" stroke="#9aa2b1" stroke-width="3" stroke-dasharray="6 7" fill="none"/>`;
    const after = allow
      ? `<path d="M${X1} ${ys}L${X2 - 6} ${yd}" stroke="#0e9460" stroke-width="5" fill="none" marker-end="url(#ahG)"/>`
      : `<path d="M${X1} ${ys}L${WX - 22} ${wy}" stroke="#c8341f" stroke-width="5" fill="none"/>`;
    return `${base}${sg(k, after)}${sb(k, `<circle cx="${WX}" cy="${my}" r="17" fill="#fff" stroke="#5a6171" stroke-width="3"/><text x="${WX}" y="${my + 6}" class="fn">${num}</text>`)}${sg(k, `<circle cx="${WX}" cy="${my}" r="17" fill="${allow ? '#0e9460' : '#c8341f'}"/><text x="${WX}" y="${my + 6}" class="fn" style="fill:#fff">${allow ? '✓' : '✕'}</text>`)}`;
  }).join('');
  W.fw = {
    vb: '0 0 900 585', kick: 'Práctica S25 · Parte E', mode: 'show', meter: 'Reglas decididas', labs: false, badge: false,
    t: 'Decide qué tráfico deja pasar el cortafuegos',
    ins: 'Cada número es un tipo de tráfico que llega al cortafuegos. Tócalo y decide si lo permites o lo deniegas. Recuerda: se permite solo lo necesario y todo lo demás se deniega.',
    svg: `<defs><marker id="ahG" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#0e9460"/></marker></defs>
    <text x="133" y="34" class="zs" style="font-weight:900">Desde…</text><text x="767" y="34" class="zs" style="font-weight:900">Hacia…</text>
    ${zone(30, L.inet - 44, 206, 88, 'Internet', 'cualquiera, de fuera', '#2f5bea')}
    ${zone(30, L.admin - 44, 206, 88, 'Administración', 'equipos de informática', '#7a5bd6')}
    ${zone(30, L.emp - 44, 206, 88, 'Empleados', 'red de trabajo', '#0e9460')}
    ${zone(30, L.inv - 44, 206, 88, 'Invitados', 'Wi-Fi de visitas', '#f2643f')}
    ${zone(664, R.web - 44, 206, 88, 'Servidor web', 'zona pública (DMZ)', '#2f5bea')}
    ${zone(664, R.app - 44, 206, 88, 'Servidor de aplicaciones', 'zona interna', '#5a6171')}
    ${zone(664, R.bd - 44, 206, 88, 'Base de datos', 'clientes', '#5a6171')}
    ${zone(664, R.out - 44, 206, 88, 'Internet', 'navegar por la web', '#2f5bea')}
    <g>${Array.from({ length: 26 }, (_, r) => `<rect x="${428 + (r % 2 ? 11 : 0)}" y="${40 + r * 19}" width="${r % 2 ? 22 : 44}" height="17" rx="2" fill="#e8513a" stroke="#a3301c"/>`).join('')}</g>
    <text x="450" y="560" class="zt">Cortafuegos</text>
    ${flowSvg}
    <path d="M800 264V300" stroke="#9aa2b1" stroke-width="3" stroke-dasharray="6 7"/>
    ${sg('f4', '<path d="M800 264V300" stroke="#0e9460" stroke-width="5" marker-end="url(#ahG)"/>')}
    ${sb('f4', '<circle cx="830" cy="285" r="17" fill="#fff" stroke="#5a6171" stroke-width="3"/><text x="830" y="291" class="fn">4</text>')}
    ${sg('f4', '<circle cx="830" cy="285" r="17" fill="#0e9460"/><text x="830" y="291" class="fn" style="fill:#fff">✓</text>')}
    `,
    spots: flows.map(([k, ys, yd, allow, n, x]) => ({ k, cx: WX, cy: (ys + yd) / 2, r: 24, n: k.slice(1) + ' · ' + n, q: '¿Qué hace el cortafuegos con este tráfico?', o: ['Permitir', 'Denegar'], a: allow ? 0 : 1, fix: 1, x }))
      .concat([{ k: 'f4', cx: 830, cy: 285, r: 24, n: '4 · Servidor de aplicaciones → Base de datos', q: '¿Qué hace el cortafuegos con este tráfico?', o: ['Permitir', 'Denegar'], a: 0, fix: 1, x: 'La aplicación necesita leer y guardar los datos. Es la única que habla con la base de datos.' }])
      .sort((a, b) => a.n.localeCompare(b.n, 'es', { numeric: true }))
  };

  /* ================= CORREO SOSPECHOSO (P33) ================= */
  const hl = (k, x, y, w) => sg(k, `<rect x="${x}" y="${y}" width="${w}" height="28" rx="6" fill="#ffd84a" opacity=".55"/>`);
  W.correo = {
    vb: '0 0 900 520', kick: 'Práctica P33', mode: 'find', meter: 'Pistas encontradas', labs: false,
    t: 'Busca las pistas en el correo y en el informe',
    ins: 'Este es el correo que recibió el empleado y, a la derecha, el informe del laboratorio. Toca cada dato que te parezca una pista. Hay 6 pistas y algunos datos normales.',
    svg: `
    <rect x="14" y="14" width="872" height="492" rx="20" style="fill:var(--card);stroke:var(--line)" stroke-width="3"/>
    <path d="M14 34a20 20 0 0 1 20-20h832a20 20 0 0 1 20 20v24H14z" style="fill:var(--soft)"/>
    <circle cx="40" cy="36" r="7" fill="#ff6159"/><circle cx="62" cy="36" r="7" fill="#ffbd2e"/><circle cx="84" cy="36" r="7" fill="#28c941"/>
    <text x="110" y="42" class="mt" style="font-weight:800">Correo · Bandeja de entrada</text>
    <rect x="14" y="58" width="150" height="448" style="fill:color-mix(in srgb,var(--soft) 60%,var(--card))"/>
    <rect x="22" y="72" width="134" height="32" rx="10" style="fill:color-mix(in srgb,var(--u1) 18%,var(--card))"/>
    <text x="32" y="93" class="mt" style="font-weight:800">Entrada (3)</text><text x="32" y="133" class="mt">Enviados</text><text x="32" y="168" class="mt">Papelera</text>
    <!-- mensaje -->
    ${hl('remitente', 180, 82, 386)}${hl('asunto', 180, 148, 386)}${hl('adjunto', 186, 336, 250)}
    <text x="186" y="96" class="mt"><tspan style="font-weight:800">De:</tspan> Departamento de Pagos</text>
    <text x="226" y="116" class="ms">facturas@proveedor-pagos.example</text>
    <text x="186" y="138" class="ms">Para: ti</text><text x="560" y="138" class="ms" text-anchor="end">Hoy, 9:14</text>
    <text x="186" y="168" class="mt" style="font-weight:900">¡URGENTE! Factura impagada: ábrala hoy</text>
    <path d="M186 184H566" style="stroke:var(--line)" stroke-width="2"/>
    <text x="186" y="206" class="mt">Estimado cliente:</text>
    <text x="186" y="236" class="mt">Tiene una factura pendiente de pago.</text>
    <text x="186" y="260" class="mt">Si no la paga hoy, cortaremos el servicio.</text>
    <text x="186" y="290" class="mt">Abra el archivo adjunto para ver el importe.</text>
    <rect x="186" y="336" width="250" height="28" rx="0" fill="none"/>
    <rect x="190" y="322" width="240" height="56" rx="14" style="fill:var(--soft);stroke:var(--line)" stroke-width="2"/>
    <rect x="202" y="332" width="28" height="36" rx="4" fill="#e8513a"/><text x="216" y="355" class="tiny" text-anchor="middle" style="fill:#fff">PDF?</text>
    <text x="240" y="347" class="mt" style="font-weight:800">factura_marzo.pdf.exe</text><text x="240" y="368" class="ms">1,2 MB</text>
    <!-- informe -->
    <rect x="590" y="74" width="282" height="418" rx="18" style="fill:color-mix(in srgb,var(--u2) 10%,var(--card));stroke:color-mix(in srgb,var(--u2) 45%,var(--card))" stroke-width="2"/>
    <text x="606" y="104" class="mt" style="font-weight:900">Informe del laboratorio</text>
    ${hl('hash', 600, 168, 264)}${hl('persist', 600, 262, 264)}${hl('dominio', 600, 302, 264)}
    <text x="606" y="140" class="ms">Tipo real</text><text x="606" y="160" class="mt">Programa de Windows (.exe)</text>
    <text x="606" y="166" class="ms" style="opacity:0">.</text>
    <text x="606" y="188" class="mt"><tspan style="font-weight:800">Huella SHA-256:</tspan> 9f2c…e71a</text>
    <text x="606" y="236" class="ms">Comportamiento observado</text>
    <text x="606" y="282" class="mt">• Se copia en la carpeta de Inicio</text>
    <text x="606" y="322" class="mt">• Se conecta a</text><text x="620" y="344" class="mt" style="font-weight:800">update-checker.example</text>
    <rect x="606" y="400" width="250" height="60" rx="14" style="fill:var(--card)"/>
    <path d="M626 416h20v16a10 10 0 0 1-20 0z" fill="none" stroke="#0e9460" stroke-width="3"/><path d="M630 424h12" stroke="#0e9460" stroke-width="3"/>
    <text x="660" y="426" class="ms">Analizado en un</text><text x="660" y="446" class="ms" style="font-weight:800">entorno aislado</text>
    `,
    spots: [
      { k: 'remitente', cx: 370, cy: 104, r: 40, n: 'El remitente', q: '«facturas@proveedor-pagos.example». ¿Qué te parece?', o: ['Sospechoso: un remitente desconocido con un nombre que suena oficial', 'Fiable, porque pone «facturas»', 'Da igual quién lo envíe'], x: 'Que suene oficial no garantiza nada. Además, es un indicador: se puede bloquear en el filtro de correo.' },
      { k: 'asunto', cx: 370, cy: 162, r: 30, n: 'El asunto', q: '«¡URGENTE! Factura impagada: ábrala hoy». ¿Qué busca?', o: ['Meter prisa y miedo para que no pienses', 'Es un aviso normal de un proveedor', 'Ofrecerte un premio'], x: 'La urgencia y la amenaza son señales típicas de engaño (ingeniería social).' },
      { k: 'adjunto', cx: 310, cy: 350, r: 36, n: 'El archivo adjunto', q: '«factura_marzo.pdf.exe». ¿Qué tiene de raro?', o: ['Doble extensión: parece un PDF pero es un programa', 'Nada, es un PDF normal', 'Que tiene una fecha en el nombre'], x: 'La extensión que cuenta es la última: .exe. El nombre también sirve para buscar copias en otros equipos.' },
      { k: 'hash', cx: 732, cy: 182, r: 32, n: 'La huella SHA-256', q: '¿Para qué sirve la huella del archivo?', o: ['Identifica este archivo exacto, para buscarlo y bloquearlo en otros equipos', 'Es la contraseña del archivo', 'Dice quién lo envió'], x: 'Es un indicador de compromiso (IoC): dos archivos con la misma huella son el mismo archivo.' },
      { k: 'persist', cx: 732, cy: 276, r: 26, n: 'Se copia en Inicio', q: 'El archivo se copia en la carpeta de Inicio. ¿Para qué?', o: ['Para volver a ejecutarse cada vez que se enciende el ordenador', 'Para ocupar espacio', 'Para hacer una copia de seguridad'], x: 'Se llama persistencia. Es un hecho observado en el laboratorio.' },
      { k: 'dominio', cx: 732, cy: 326, r: 30, n: 'La dirección update-checker.example', q: 'El archivo se conecta a esa dirección. ¿Qué haces con ella?', o: ['Bloquearla y buscarla en los registros de la red', 'Visitarla para ver qué es', 'Nada, parece una actualización'], x: 'Nunca se visita. Es otro indicador: si un equipo se conecta ahí, puede estar infectado.' },
      { k: 'hora', cx: 530, cy: 134, r: 22, fine: 1, n: 'La hora del correo', x: 'Nada raro: la hora por sí sola no indica nada.' },
      { k: 'tam', cx: 256, cy: 368, r: 16, fine: 1, n: 'El tamaño: 1,2 MB', x: 'El tamaño por sí solo no dice si un archivo es peligroso.' },
      { k: 'aislado', cx: 730, cy: 430, r: 34, fine: 1, n: 'Analizado en un entorno aislado', x: 'Esto está bien: así se estudia sin poner en riesgo los equipos de trabajo.' }
    ]
  };

  window.ESCENAS = W;
})();
