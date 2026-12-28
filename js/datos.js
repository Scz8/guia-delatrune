/* imp: 1 = esencial, 0 = extra · tipo: futuro, pierdes, jefe, decision, paso
   img: números de imagen del documento de witlium. No cambies los id: guardan tu progreso. */
const PARTES = [
{ id:"c1", nombre:"Capítulo 1", sub:"Partida buena", color:"#ff5d8f", intro:"Rejuega en paz y no salgas del Mundo Oscuro sin el huevo, el Starwalker y Jevil.", zonas:[
 { n:"Field", t:[
  {id:"ruta",imp:1,tipo:"decision",t:"Juega sin derrotar a nadie",por:"Define la escena final y es la base de tu partida buena.",como:"Perdona siempre. Mientras Susie vaya por libre, usa Warning al empezar cada combate para que no golpee a nadie.",img:[5]},
  {id:"pastel",imp:1,tipo:"pierdes",t:"Coge el pastel roto",por:"Abre una cura gratis e ilimitada que sigue en otros capítulos.",como:"Sala de Top Chef: examina el pastel quemado. Se repara más adelante, en el Forest.",img:[11]},
  {id:"ribbon",imp:1,tipo:"futuro",t:"White Ribbon",por:"Se fusiona en el Capítulo 2. No la vendas.",como:"Maze of Death: en el cruce de cuatro caminos, ve a la izquierda y abre el cofre.",img:[13,14]},
  {id:"llavec",imp:1,tipo:"jefe",t:"Pieza de llave C",por:"Una de las tres piezas para llegar a Jevil.",como:"Antes del Great Board, sube en vez de ir a la derecha. Resuelve los palos y abre el cofre.",palos:["♦♥♣♠","♦⇄♦♠⇄♠"],img:[19,20]},
  {id:"agujero",imp:0,tipo:"futuro",t:"Echa 1 D$ al agujero",por:"Te lo agradecen en el Capítulo 2.",como:"Junto a la tienda de Seam. Rechaza dos veces a Jigsaw Joe y su tutorial costará solo 1 D$.",img:[17]},
  {id:"profecia",imp:0,tipo:"futuro",t:"Escucha la profecía",por:"Cambia un comentario de Susie en el Capítulo 4.",como:"Cuando Ralsei ofrezca contarla, elige escuchar.",img:[4]},
  {id:"folleto",imp:0,tipo:"decision",t:"Nombre del equipo",por:"Reaparece en los Capítulos 4 y 5.",como:"Papel limpio: The Fun Gang. Arrugado: $!$? Squad. El de Lancer: The Lancer Fan Club.",img:[21]}
 ]},
 { n:"Forest", t:[
  {id:"spincake",imp:1,tipo:"futuro",t:"Devuelve el pastel a Top Chef",por:"SpinCakes gratis en este capítulo y en Castle Town.",como:"Malius lo repara al norte de la Bake Sale. No te lo comas: vuelve al Field por la puerta de atajo y entrégaselo a Top Chef.",img:[26,27]},
  {id:"llaveb",imp:1,tipo:"jefe",t:"Pieza de llave B",por:"La segunda pieza para Jevil, y la más escondida.",como:"Sala oscura de los Sheary: desde la parte baja del círculo, mantén pulsado abajo hasta entrar en un camino invisible. Síguelo hasta el cofre.",img:[32,33]},
  {id:"thrash",imp:1,tipo:"decision",t:"Diseña la Thrash Machine",por:"Cambia dos combates del Capítulo 2 y te preguntan por ella en el 3.",como:"Con las tres piezas de pato, el ataque de la máquina en el combate contra Rouxls hace solo 1 de daño. Haz una foto a tu diseño.",img:[34]},
  {id:"starwalker",imp:1,tipo:"futuro",t:"Habla con el Starwalker",por:"Si no lo haces aquí, no aparece en los siguientes capítulos.",como:"Sala del pájaro de estrellas: toca la campana del final, vuelve al principio y habla con él.",img:[35]},
  {id:"huevo",imp:1,tipo:"futuro",t:"El huevo",por:"Hay uno por capítulo y el juego lleva la cuenta.",como:"Cruza una y otra vez entre la sala del Starwalker y la del interruptor en el árbol. Cada cruce tiene un 2 %, así que ten paciencia. En la sala nueva, ponte detrás del árbol y di que sí. Si dices que no, se pierde.",img:[37,38,39]},
  {id:"dice",imp:0,tipo:"pierdes",t:"Ragger y Dice Brace",por:"Equipo único de este capítulo.",como:"Ragger: sala de los rombos giratorios, arriba y a la izquierda. Dice Brace: sala siguiente al acertijo de Susie y Lancer, con estos palos.",palos:["♠♦♣","♠♦⇄♠⇄"],img:[24,25]},
  {id:"galletas",imp:0,tipo:"futuro",t:"Compra en la Bake Sale",por:"Comprar una Lancer Cookie las hace ilimitadas en los Capítulos 2 y 4.",como:"Llévate también un Hearts Donut: no se vende en ningún otro sitio.",img:[29]}
 ]},
 { n:"Card Castle y Jevil", t:[
  {id:"shackle",imp:1,tipo:"futuro",t:"IronShackle",por:"Es único y se fusiona en el Capítulo 2.",como:"En tu celda, examina los grilletes de la pared.",img:[43]},
  {id:"musgo",imp:1,tipo:"futuro",t:"Come el musgo",por:"Hay uno en cada capítulo y juntarlos tiene premio en el 5.",como:"Esquina de la misma celda.",img:[42]},
  {id:"llavea",imp:1,tipo:"jefe",t:"Pieza de llave A",por:"La última pieza, y la única que exige hablar antes con Jevil.",como:"Cuando Susie se una de verdad, baja en ascensor a «??????» y habla con Jevil. Luego sal, ve al Field y pregunta a Seam por el prisionero.",img:[45]},
  {id:"doorkey",imp:1,tipo:"jefe",t:"Repara la llave",por:"Sin ella no se abre la celda.",como:"Lleva las piezas A, B y C a Malius, en la Bake Sale.",img:[46]},
  {id:"jvictoria",imp:1,tipo:"jefe",t:"Vence a Jevil",por:"Da el primer Shadow Crystal y un objeto muy fuerte que conservas.",como:"Perdonar da Jevilstail, armadura con +2 a todo. Luchar da Devilsknife, arma de Susie. Solo puedes tener una, y pelear con él no rompe tu ruta pacífica. Para perdonarlo, usa Pirouette o Hypnosis hasta que se canse y remata con Pacify.",img:[47,48,49]},
  {id:"camas",imp:0,tipo:"futuro",t:"Mira las cuatro camas",por:"Empieza una broma que continúa en el Capítulo 2.",como:"Planta 3F, sala de corazones a la derecha.",img:[56]},
  {id:"rouxls",imp:0,tipo:"pierdes",t:"Tienda de Rouxls",por:"Brave Ax y DaintyScarf no se venden en ningún otro sitio.",como:"Planta 5F.",img:[58]},
  {id:"king",imp:1,tipo:"decision",t:"King: confirma el final bueno",por:"Aquí sabrás si tu partida es pacífica.",como:"Aguanta 15 turnos o baja su vida. Si llegan Lancer y todo su pueblo, lo has conseguido. Después puedes volver a despedirte de todos.",img:[59,60]}
 ], alto:"Antes de sellar la fuente: huevo, Starwalker, musgo, IronShackle, White Ribbon y Jevil. Después no podrás volver."},
 { n:"Hometown", t:[
  {id:"nevera",imp:1,tipo:"pierdes",t:"Guarda el huevo",por:"El huevo no pasa al Capítulo 2 en tu inventario.",como:"Sótano de la floristería de Asgore: abre la nevera. Al salir te dará un ramo.",img:[73,74]},
  {id:"onion",imp:1,tipo:"futuro",t:"Hazte amigo de Onion",por:"Si lo ignoras o lo rechazas, pierdes su historia.",como:"Lago, a la derecha de la floristería. Quédate quieto sobre la mancha marrón y sé amable.",img:[77]},
  {id:"noelle",imp:1,tipo:"futuro",t:"Habla con Noelle de Susie",por:"Te da un objeto único al empezar el Capítulo 2.",como:"Visita antes a Rudy en el hospital. Luego ve a la verja, a la izquierda de la calle bajo tu casa. Háblale de Susie y elige que come tiza.",img:[79]},
  {id:"sans",imp:0,tipo:"futuro",t:"Sans y su hermano",por:"El teléfono que te da solo funciona en este capítulo.",como:"Dile que seáis amigos, aléjate y escucha. Después llama al número.",img:[69]},
  {id:"alphys",imp:0,tipo:"futuro",t:"Alphys en el callejón",por:"Empieza una historia que sigue después.",como:"A la derecha de la tienda de Sans.",img:[70]},
  {id:"fregadero",imp:0,tipo:"futuro",t:"El fregadero de Rudy",por:"Broma que se repite en cada capítulo.",como:"Examínalo en su habitación del hospital.",img:[66]},
  {id:"ramo",imp:0,tipo:"futuro",t:"Dale el ramo a Toriel",por:"Deja un detalle en casa más adelante.",como:"Hazlo al volver, cuando ya no te quede nada en el pueblo.",img:[75]}
 ], alto:"Antes de irte a dormir: huevo en la nevera, Onion y Noelle."}
]},
{ id:"c2", nombre:"Capítulo 2", sub:"Partida buena", color:"#5ce1e6", intro:"Recluta a todos, no derrotes a Berdly peleando y deja guardada una copia para la Weird Route.", zonas:[
 { n:"Castle Town", t:[
  {id:"c2luz",imp:1,tipo:"futuro",t:"No gastes la LightCandy",por:"Es la recompensa de hablar con Noelle y solo existe una.",como:"La tiza que recibe Susie se convierte en LightCandy en el Mundo Oscuro.",img:[82]},
  {id:"c2seam",imp:1,tipo:"futuro",t:"Lleva el Shadow Crystal a Seam",por:"Seam los colecciona y da información importante.",como:"Habla con Seam en su tienda de Castle Town.",img:[91]},
  {id:"c2hoyo",imp:0,tipo:"jefe",t:"El hueco del acantilado",por:"Recupera el premio de un jefe secreto que ya venciste en esa misma ranura.",como:"A la izquierda de la entrada de Castle Town, en la base del acantilado. Solo sirve si te falta el premio.",img:[88]},
  {id:"c2king",imp:0,tipo:"pierdes",t:"Visita a King",por:"Tiene escenas distintas cada vez que vuelves.",como:"Sótano del castillo de Ralsei.",img:[93]},
  {id:"c2coches",imp:0,tipo:"pierdes",t:"El hombre del coche",por:"Un encuentro raro muy fácil de pasar por alto.",como:"Antes de entrar en la biblioteca, examina los coches grises.",img:[94]}
 ]},
 { n:"Cyber Field", t:[
  {id:"c2reclutas",imp:1,tipo:"decision",t:"Recluta a todos",por:"Llena Castle Town, abre retos y desbloquea personajes después.",como:"Perdona, nunca derrotes. Necesitas: Werewire 6, Tasque 5, Swatchling 5, Virovirokun 4, Ambyu-Lance 4, Poppup 3, Maus 3, y uno de Werewerewire, Tasque Manager y Mauswheel. El menú de los SAVE muestra cuántos llevas.",img:[174]},
  {id:"c2hacker",imp:1,tipo:"pierdes",t:"Las tres marcas de Hacker",por:"Es un recluta especial.",como:"Habla con él, al norte tras la sala del CD Bagel. Primera marca: camino entre los dos tramos de esquivar, abajo a la derecha. Segunda: primera taza, acertijo largo del teclado. Tercera: segunda taza. Vuelve con él antes de subir a la tercera taza.",detalle:"Teclado: empieza en la G superior izquierda y baja recto hasta la S. Luego: → ↑ → ↓ → → → ↑ ← ↓ ← ↑",img:[101,103,104]},
  {id:"c2nubert",imp:0,tipo:"pierdes",t:"Nubert y la FiberScarf",por:"Personaje querido y arma única para Ralsei.",como:"Sala a la derecha de la Cyberpedia. Teclado: empieza en la A de arriba y sigue → ↓ → ↑.",img:[98]},
  {id:"c2tension",imp:1,tipo:"futuro",t:"TensionBit: guárdalo",por:"Es único y sirve para una de las mejores fusiones.",como:"Sala de las cintas transportadoras, tras la tienda de Sweet Cap'n Cakes. No lo uses.",img:[107]},
  {id:"c2ragger",imp:0,tipo:"pierdes",t:"Ragger2",por:"Arma única para Ralsei.",como:"Coge los 70 orbes en el viaje en taza. Guarda antes: si fallas, no puedes repetirlo hasta la mansión.",img:[109]},
  {id:"c2berdly",imp:1,tipo:"decision",t:"No derrotes a Berdly peleando",por:"Si lo haces, aparece con el brazo roto y sigue así en otros capítulos.",como:"Vale para todos sus combates, también cuando lo controla Queen. Usa ACT y perdónalo.",img:[110]},
  {id:"c2copia",imp:1,tipo:"decision",t:"Guarda otra copia para la Weird Route",por:"Así no tienes que repetir el Capítulo 1 ni el principio del 2.",como:"En el último SAVE antes de que Noelle se una, guarda también en otra ranura. La Weird Route empieza justo después. Sigue aquí con tu ranura buena.",img:[]}
 ]},
 { n:"Cyber City", t:[
  {id:"c2reloj",imp:1,tipo:"pierdes",t:"Quítale el SilverWatch a Noelle",por:"Es único y se va con ella.",como:"Menú de equipo de Noelle. Llévate también su RoyalPin y dale otra armadura a cambio.",img:[115]},
  {id:"c2pink",imp:1,tipo:"futuro",t:"Pink Ribbon",por:"Se une a la White Ribbon del Capítulo 1.",como:"Sala del primer Virovirokun con Noelle: callejón de abajo a la izquierda.",img:[117]},
  {id:"c2noria",imp:0,tipo:"pierdes",t:"Escenas con Noelle",por:"Solo ocurren una vez.",como:"Examina el cartel de la noria y habla con el Addison rosa de al lado.",img:[120,121]},
  {id:"c2maniqui",imp:0,tipo:"jefe",t:"Mannequin",por:"Reduce el daño de Spamton NEO. Después deja de venderse.",como:"Tras ver a Sweet Cap'n Cakes en la ciudad, ve a la derecha del todo y baja hasta el Addison del escaparate.",img:[123]},
  {id:"c2huevo",imp:1,tipo:"futuro",t:"El huevo del Capítulo 2",por:"Segundo huevo de la colección.",como:"Sala de coches rojos y amarillos: activa el interruptor izquierdo y luego el derecho. Corre por la carretera hasta la amarilla y baja hasta el callejón con señales de perro. Cruza entre ese callejón y la sala del contenedor hasta que salga la sala del árbol (2 % por cruce). Di que sí.",img:[126,128,129,131]},
  {id:"c2musgo",imp:1,tipo:"futuro",t:"No comas el musgo con Noelle",por:"Hacerlo te cierra títulos y un trofeo en los Capítulos 4 y 5.",como:"Está junto al contenedor del huevo. Déjalo y vuelve con Susie desde la mansión, por la puerta de atajo.",img:[132]},
  {id:"c2regalo",imp:0,tipo:"decision",t:"¿A quién das el peluche?",por:"Con Susie o Ralsei se queda en su cuarto. Con Noelle o Berdly solo cambia la escena.",como:"Elige en el juego de lanzar bolas.",img:[140]}
 ]},
 { n:"Mansión de Queen y Spamton NEO", t:[
  {id:"c2keygen",imp:1,tipo:"jefe",t:"Compra el KeyGen",por:"Abre el sótano del jefe secreto.",como:"Vuelve por la puerta de atajo a la Trash Zone y ve a la izquierda. El precio cambia: compra cuando baje. Llévate también dos «BSHOT BOWTIE», que sirven en el Capítulo 5.",img:[145]},
  {id:"c2disco",imp:1,tipo:"jefe",t:"Consigue el disco vacío",por:"Paso necesario para llegar a Spamton NEO.",como:"Sala con cofre pasado el pasillo de coches: examina el poste entre una estatua y una taza. Se abre un camino abajo; usa el KeyGen y entra solo. En el sótano, ve a la izquierda hasta el final y apaga el campo de fuerza. Luego toma el pasillo derecho hasta el robot.",img:[151,152,154]},
  {id:"c2cargado",imp:1,tipo:"jefe",t:"Lleva el disco a Spamton",por:"Prepara el combate y cierra su tienda para siempre.",como:"Compra antes todo lo que quieras de él. Después, dale el disco.",img:[155]},
  {id:"c2neo",imp:1,tipo:"jefe",t:"Vence a Spamton NEO",por:"Segundo Shadow Crystal y un objeto que solo puedes elegir una vez.",como:"Mete el disco en el robot e intenta salir. Perdonarlo da Dealmaker, muy útil siempre; derrotarlo da Puppet Scarf. Equipa RoyalPin y Mannequin.",img:[156,157,158]},
  {id:"c2foto",imp:0,tipo:"decision",t:"La foto con Ralsei",por:"Cambia su título. El abrazo añade una escena tras Spamton NEO.",como:"Túnel de ácido. Para ver la escena, elige abrazarlo, pelea después contra Spamton NEO y responde «No» cuando Ralsei pregunte si estás bien.",img:[170]},
  {id:"c2polvo",imp:0,tipo:"pierdes",t:"ReviveDust",por:"Solo hay uno en el juego.",como:"Zona de las casas que mueven los caminos: súbelas hacia el Werewire, gánale en paz y aparecerá el cofre.",img:[168]},
  {id:"c2estatuas",imp:0,tipo:"futuro",t:"Cuarto de Noelle",por:"Las estatuas decoran habitaciones en otros capítulos.",como:"Coge la de ICE-E y la de Susie. Mira también la cama si hiciste lo de las camas en el Capítulo 1.",img:[171,172,173]},
  {id:"c2control",imp:1,tipo:"pierdes",t:"Última revisión",por:"Al ir a por GIGA Queen se cierra todo este mundo.",como:"Comprueba en un SAVE los reclutas. Confirma huevo, musgo con Susie y Spamton NEO. Compra un B.Shot Bowtie en la tienda de Swatch y ten un GlowWrist para las fusiones.",img:[]}
 ], alto:"Antes de GIGA Queen: reclutas, huevo, musgo con Susie, Spamton NEO y B.Shot Bowtie. No hay vuelta atrás."},
 { n:"Hometown y Castle Town", t:[
  {id:"c2seam2",imp:1,tipo:"futuro",t:"Segundo cristal para Seam",por:"Tiene diálogo importante nuevo.",como:"Entrégaselo y vuelve a hablarle.",img:[181]},
  {id:"c2fusion",imp:1,tipo:"futuro",t:"Haz las fusiones",por:"Aquí dan fruto los objetos únicos que has guardado.",como:"Malius: Twin Ribbon (las dos cintas), Spike Band (IronShackle y GlowWrist) y Tension Bow (TensionBit y B.Shot Bowtie).",img:[185,186]},
  {id:"c2temmie",imp:0,tipo:"futuro",t:"Cuenta tus huevos",por:"Confirma cuántos llevas.",como:"Escuela: habla con Temmie en clase antes de volver a Castle Town y examina el pupitre.",img:[180]},
  {id:"c2onion",imp:1,tipo:"futuro",t:"Vuelve con Onion",por:"Continúa la historia del lago.",como:"Mismo sitio que en el Capítulo 1.",img:[179]},
  {id:"c2nevera",imp:1,tipo:"pierdes",t:"Guarda el segundo huevo",por:"Hay una escena que no conviene saltarse.",como:"Tienda de Sans: habla con él, deja el huevo en la cesta y sigue a la izquierda.",img:[194]},
  {id:"c2bunker",imp:1,tipo:"pierdes",t:"El búnker del sur",por:"Escena inquietante, fácil de perder.",como:"Extremo sur de Hometown.",img:[192]},
  {id:"c2undyne",imp:0,tipo:"futuro",t:"Los bombones de Undyne",por:"Darlos a Alphys cambia un diálogo del Capítulo 4.",como:"Comisaría: habla con Alphys fuera y cuéntale a Undyne lo del Mundo Oscuro.",img:[190]},
  {id:"c2alvin",imp:0,tipo:"futuro",t:"Alvin en el cementerio",por:"Adelanta algo del Capítulo 4.",como:"Háblale dos veces y aléjate.",img:[193]},
  {id:"c2mtt",imp:0,tipo:"futuro",t:"La casa azul",por:"Deja un encargo para otro día.",como:"Llama y pide hablar con otra persona.",img:[178]}
 ], alto:"Antes de volver a casa: Seam, fusiones, Onion, huevo y búnker."}
]},
{ id:"w", nombre:"Weird Route", sub:"Otra ranura", color:"#b9c7ff", intro:"Aquí sí hay que seguir el orden: un enemigo olvidado puede cancelar la ruta. Los pasos evitan contar la trama.", zonas:[
 { n:"Preparación", t:[
  {id:"w0",imp:1,tipo:"decision",t:"Carga la copia, no tu partida buena",por:"Esta ruta pierde el huevo, el musgo y el Dealmaker del Capítulo 2.",como:"Usa la otra ranura desde el momento en que Noelle se une. Lo anterior del capítulo es igual.",img:[]},
  {id:"w1",imp:1,tipo:"paso",t:"Coge el SilverWatch y el RoyalPin",por:"El reloj cambia una escena final y el RoyalPin no se podrá comprar.",como:"Menú de equipo de Noelle. Ponte tú el RoyalPin.",img:[674]},
  {id:"w2",imp:1,tipo:"paso",t:"La regla de la ruta",por:"Son 19 encuentros y no puede faltar ninguno.",como:"El golpe final siempre lo da Noelle con IceShock. Si aparece «Proceed» entre las respuestas, elígelo.",img:[675,677]}
 ]},
 { n:"Los 19 encuentros", t:[
  {id:"w3",imp:1,tipo:"paso",n:4,t:"Enemigos 1 a 4: retrocede",por:"Están detrás de ti. Es lo primero que se olvida.",como:"1: Virovirokun en la sala anterior. 2: Poppup disfrazado de cono, por donde se fueron Susie y Ralsei. 3 y 4: Virovirokun y Werewire en la Trash Zone.",img:[678,679,680,681]},
  {id:"w4",imp:1,tipo:"paso",n:2,t:"Enemigos 5 y 6",por:"",como:"Ambyu-Lance y Tasque, en la sala donde antes pasaban coches.",img:[684,685]},
  {id:"w5",imp:1,tipo:"paso",n:1,t:"Enemigo 7",por:"El Pink Ribbon también está en esta sala.",como:"Dos Ambyu-Lance que cuentan como un encuentro. La cinta está abajo a la izquierda.",img:[687,689]},
  {id:"w6",imp:1,tipo:"paso",n:3,t:"Enemigos 8 a 10",por:"",como:"A la derecha, Virovirokun y Werewire. Junto al cartel de la noria, una pareja que cuenta como uno.",img:[690,691,692]},
  {id:"w7",imp:1,tipo:"paso",t:"FreezeRing",por:"Si no te lo ofrecen, te falta un enemigo.",como:"Addison rosa: elige «We're something else», aléjate y pide a Noelle que lo consiga cada vez. Equípaselo.",img:[694,695]},
  {id:"w8",imp:1,tipo:"paso",n:1,t:"Campo de fuerza y enemigo 11",por:"A partir de aquí la ciudad cambia.",como:"Resuelve el acertijo con Noelle; esa respuesta es libre. Después, un Tasque.",img:[696,697]},
  {id:"w9",imp:1,tipo:"paso",n:4,t:"Enemigos 12 a 15",por:"Ahora casi todos huyen de ti.",como:"Sala siguiente: Werewire a la derecha y Virovirokun al sur, junto al cofre con BounceBlade. En las carreteras grandes: Ambyu-Lance a la entrada y Virovirokun arriba.",img:[699,700,702,703]},
  {id:"w10",imp:1,tipo:"paso",t:"Comprueba: quedan 4",por:"Es la mejor forma de saber que vas bien.",como:"Callejón al final de la carretera grande, en el contenedor. Si el número no es 4, retrocede.",img:[704]},
  {id:"w11",imp:1,tipo:"paso",n:2,t:"Enemigos 16 y 17",por:"",como:"Segunda sala de los ratones: elige «Proceed». Después, dos Maus: uno en el centro y otro en el callejón izquierdo.",img:[706,707,708]},
  {id:"w12",imp:1,tipo:"paso",n:2,t:"Enemigos 18 y 19",por:"No entres todavía en la sala siguiente.",como:"Tras la tercera sala de ratones, dos Poppup. Recoge el dinero de las papeleras y vuelve al contenedor.",img:[712,713]}
 ], alto:"Con los 19 hechos, vuelve al contenedor. Si sigues adelante, puedes cancelar la ruta."},
 { n:"El final", t:[
  {id:"w13",imp:1,tipo:"paso",t:"ThornRing",por:"Sin él equipado, la ruta se cancela.",como:"Cómpralo en el contenedor por 1997 D$ y equípaselo a Noelle.",img:[715]},
  {id:"w14",imp:1,tipo:"paso",t:"El hechizo nuevo",por:"Es la decisión que fija la ruta en este capítulo.",como:"Vuelve a la sala de los Poppup y baja junto al semáforo. Defiende hasta el 100 % de TP, usa Snowgrave e insiste aunque Noelle se niegue.",img:[716]},
  {id:"w15",imp:1,tipo:"jefe",t:"Prepárate para luchar solo",por:"El último combate es difícil y no se puede perdonar.",como:"Antes de la escena con Queen, saca del almacén IronShackle y Jevilstail. Lleva MechaSaber, RoyalPin, CD Bagels y SpinCake. Los ReviveMint no sirven.",img:[723]},
  {id:"w16",imp:1,tipo:"jefe",t:"Combate final",por:"Da el segundo Shadow Crystal y Puppet Scarf, aunque no lo avisa.",como:"Reserva TP para curarte. Cuando le quede un 10 % de vida, atacar deja de servir: usa cada turno el ACT nuevo.",img:[724]},
  {id:"w17",imp:1,tipo:"futuro",t:"Visita el hospital",por:"La escena depende de si llevas puesto el SilverWatch.",como:"Equípalo antes de salir del Mundo Oscuro. Guarda en Castle Town si quieres ver las variantes.",img:[726]},
  {id:"w18",imp:0,tipo:"futuro",t:"Más adelante: haz copia de seguridad",por:"Terminar esta ruta en el Capítulo 5 deja una marca común a todas tus ranuras.",como:"Por ahora no se conoce ningún efecto. Copia la carpeta de guardado antes de llegar allí si te preocupa.",img:[]}
 ]}
]}];
