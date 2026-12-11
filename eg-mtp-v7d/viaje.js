/* =========================================================
   DATOS DEL VIAJE — María Teresa Hevia y Pablo Zelaya · Madrid, Luxor, crucero por el Nilo y El Cairo (1 al 15 de abril de 2027)
   Diseño «Álbum de viaje», colores «Nilo» (arena y terracota). Itinerario y textos de Madrid: Catalina Rozas.
   ========================================================= */
const PFX="egm-";
const VIAJE=(()=>{
const APP="Egipto";
const STATS="Egipto";
const DISENO="album";
const ESTILO="nilo";
const PORTADA={kicker:"María Teresa y Pablo · Abril 2027",titulo:"EGIPTO",sello:["Luxor","El Cairo","2027"],
  polas:[["karnak","Luxor","Luxor"],["faluca","El Nilo","A bordo"],["giza","El Cairo","El Cairo"]]};
const T={
  lugar:"Egipto", origen:"Santiago", origenIni:"S",
  sub:"Del 1 al 15 de abril de 2027", sub2:"Madrid, Luxor, el Nilo y El Cairo",
  antes:"sale el vuelo de LATAM a Madrid a las 20:00.",
  antesLista:[["plane","Vuelo LATAM LA 706 desde Santiago (Terminal 2) a las 20:00 (reserva ENYHGD). Llegan a Madrid el viernes 2 a las 14:00."],["case","Pasaportes, dólares en billetes chicos para la visa y las propinas, y los remedios en el bolso de mano."]],
  hoyAntes:"¡Hoy vuelan a Madrid! El vuelo de LATAM sale a las 20:00.",
  hoyLista:[["case","Pasaportes, el bolso de mano con los remedios y los cargadores."],["ticket","Lleguen al aeropuerto unas 3 horas antes del vuelo."]],
  despues:"Ojalá el viaje haya sido inolvidable.",
  fin:"Se acabó el viaje. ¡Buen regreso a Santiago!",
  planNota:"Las horas son aproximadas: en Egipto las marca el guía. Itinerario preparado por Catalina Rozas.",
  viaje:"Su crucero por el Nilo", viajeIco:"ic-lago.webp",
  platosTit:"Antes de pedir",
  comer:""
};
const TRANSPORTE="tren";
const ANF=null;
const NOMBRE="";
const BANY=[25.6995,32.6391],BDN=[-33.4489,-70.6693];
const bx=(la,lo)=>[[la+.008,lo-.01],[la-.008,lo+.01]];
const CAJA=[bx(40.4469,-3.6455),bx(40.4220,-3.6965),bx(25.6995,32.6391),bx(25.7188,32.6573),bx(24.0889,32.8998),bx(30.0444,31.2357),bx(29.9792,31.1342)];
const CIUDADES=[
 {n:"Madrid",s:"MAD",tz:"Europe/Madrid",corto:"Madrid",f:"oy-salon",ll:[40.4300,-3.6700],pais:"España",noches:3,col:"#b5452f",norm:[19,7]},
 {n:"Luxor",s:"LXR",tz:"Africa/Cairo",corto:"Luxor",f:"luxor",ll:[25.6995,32.6391],pais:"Egipto",noches:2,col:"#c98a2b",norm:[35,17]},
 {n:"A bordo",s:"Nilo",tz:"Africa/Cairo",corto:"Nilo",f:"faluca",ll:[24.98,32.87],pais:"Crucero Nile Style",noches:4,col:"#2f8f8f",norm:[36,19],caja:false},
 {n:"El Cairo",s:"CAI",tz:"Africa/Cairo",corto:"El Cairo",f:"giza",ll:[30.0444,31.2357],pais:"Egipto",noches:4,col:"#8a5a33",norm:[28,15]}];
const DIAS=[
 {f:"2027-04-01",c:"Madrid",t:"Vuelo a Madrid",w:"Vuelo nocturno de LATAM desde Santiago",st:[
  {h:"17:00",m:1020,n:"Al aeropuerto de Santiago",ic:"car",la:-33.3930,lo:-70.7858,q:"Aeropuerto Internacional Arturo Merino Benítez",
   t:"Tres horas antes del vuelo internacional. Pasaportes y la reserva LATAM ENYHGD a mano.",dur:""},
  {h:"20:00",m:1200,n:"Vuelo LATAM a Madrid",ic:"plane",la:null,lo:null,q:"",
   t:"Vuelo LA 706, de noche y en Clase Ejecutiva. Sale del Terminal 2. Llegan a Madrid (Terminal 4S) el viernes 2 a las 14:00, hora de España.",tip:"Reserva ENYHGD.",dur:""}]},
 {f:"2027-04-02",c:"Madrid",t:"Una tarde en Madrid",w:"Meliá Avenida de América · 1 noche",st:[
  {h:"14:00",m:840,n:"Aterrizaje, equipaje y traslado",img:"mel-shuttle",ic:"plane",la:40.4719,lo:-3.5626,q:"Aeropuerto Adolfo Suárez Madrid-Barajas",
   t:"14:00 – 15:15: aterrizaje, equipaje y traslado (unos 15 min en taxi, o el traslado gratis del hotel si coincide).",dur:"1 h 15 min"},
  {h:"15:15",m:915,n:"Check-in (15:00) y descanso",ic:"bed",la:40.4469,lo:-3.6455,q:"Meliá Avenida de América Madrid",dir:1,img:"mel-fachada",
   t:"15:15 – 16:30: check-in en el Meliá Avenida de América (C/ Juan Ignacio Luca de Tena 36) y descanso.",tip:"El hotel tiene traslado gratis ida y vuelta al aeropuerto, a pedido. Desayuno buffet de 7 a 11 (aparte).",dur:"1 h 15 min"},
  {h:"16:30",m:990,n:"Quinta de los Molinos o Torre Arias",img:"mol-almendros",ic:"tree",la:40.4466,lo:-3.6214,q:"Parque Quinta de los Molinos Madrid",
   t:"16:30 – 18:30: paseo por la Quinta de los Molinos o por la Quinta de Torre Arias. Molinos si quieren baños y café; Torre Arias si quieren silencio. Se pasa de una a otra por la Puerta Entrequintas.",tip:"Molinos abre todos los días de 6:30 a 22:00; Torre Arias de martes a domingo, de 10:00 a 20:30. Lo que cuenta la Cata de cada parque está en «Útil» › «Madrid a la ida».",dur:"2 h"},
  {h:"18:45",m:1125,n:"Masaje o sauna",img:"mel-sauna",ic:"drop",la:40.4469,lo:-3.6455,q:"Meliá Avenida de América Madrid",
   t:"18:45 – 20:00: área de bienestar del hotel, solo adultos: sauna, masajes y tratamientos.",tip:"Con costo extra. Reservar escribiendo al hotel unos días antes.",dur:"1 h 15 min"},
  {h:"20:30",m:1230,n:"Cena en el restaurante Uno",img:"mel-terraza",ic:"food",la:40.4469,lo:-3.6455,q:"Meliá Avenida de América Madrid",
   t:"20:30 – 21:30: cocina mediterránea en el mismo hotel. Después, el piano bar, tranquilo.",dur:"1 h"}]},
 {f:"2027-04-03",c:"Luxor",t:"De Madrid a Luxor",w:"Vuelo Egyptair · Hilton Luxor",st:[
  {h:"10:30",m:630,n:"Check-out y al aeropuerto",ic:"car",la:40.4469,lo:-3.6455,q:"Meliá Avenida de América Madrid",
   t:"Check-out (hasta las 12:00) y traslado al aeropuerto con el servicio del hotel. Ojo: Egyptair sale del Terminal 1 de Barajas.",dur:""},
  {h:"14:00",m:840,n:"Vuelo Egyptair a Luxor",ic:"plane",la:null,lo:null,q:"",
   t:"Vuelo MS 2754, en Business, desde el Terminal 1. Llegan a Luxor a las 19:00, hora de Egipto.",tip:"Reserva 2IW2M4. En Egipto se paga la visa: USD 45 por persona.",dur:""},
  {h:"19:00",m:1140,n:"Llegada a Luxor y traslado al Hilton",img:"hil-piscina",ic:"bed",la:25.7366,lo:32.6567,q:"Hilton Luxor Resort & Spa",dir:1,
   t:"Hilton Luxor, a orillas del Nilo. Check-in desde las 15:00.",dur:""}]},
 {f:"2027-04-04",c:"Luxor",t:"Día libre en Luxor",w:"Descanso y opcionales",st:[
  {h:"09:00",m:540,n:"Mañana tranquila en el Hilton",img:"hil-terraza",ic:"sun",la:25.7366,lo:32.6567,q:"Hilton Luxor Resort & Spa",
   t:"Desayuno sin apuro y piscina frente al Nilo. De 12 a 16, mejor a la sombra: es la hora de más calor.",dur:""},
  {h:"10:30",m:630,n:"Museo de Luxor (opcional)",ic:"art",la:25.7074,lo:32.6449,q:"Luxor Museum",
   t:"Pequeño, fresco y muy bien montado. Buen plan para las horas de calor.",dur:"1 h 30 min"},
  {h:"17:30",m:1050,n:"Paseo en calesa (opcional)",ic:"walk",la:25.7000,lo:32.6380,q:"Luxor Corniche",
   t:"Por la corniche, junto al río, al atardecer.",tip:"Acordar el precio total antes de subir.",dur:"45 min"},
  {h:"19:00",m:1140,n:"Templo de Luxor iluminado",ic:"castle",la:25.6995,lo:32.6391,q:"Luxor Temple",img:"luxor",
   t:"Lo empezó Amenhotep III y lo agrandó Ramsés II. Una avenida de esfinges de casi 3 km lo une con Karnak. En la entrada hay un obelisco de más de 25 metros: su gemelo está hoy en la Plaza de la Concordia, en París. Las estatuas gigantes de la puerta son de Ramsés II, y dentro del templo sigue funcionando una mezquita, la de Abu el-Haggag. De noche lo iluminan y es uno de los momentos más lindos de Luxor.",dur:"1 h 30 min"}]},
 {f:"2027-04-05",c:"A bordo",t:"Embarque y Karnak",w:"Crucero Nile Style · Luxor",st:[
  {h:"12:00",m:720,n:"Check-out del Hilton",ic:"case",la:25.7366,lo:32.6567,q:"Hilton Luxor Resort & Spa",t:"",dur:""},
  {h:"13:00",m:780,n:"Embarque en el crucero Nile Style",ic:"boat",la:25.7030,lo:32.6410,q:"Luxor Nile cruise dock",img:"crucero",
   t:"Check-in a bordo desde las 13:00. Almuerzo en el barco.",dur:""},
  {h:"15:30",m:930,n:"Templo de Karnak",ic:"castle",la:25.7188,lo:32.6573,q:"Karnak Temple",img:"karnak",
   t:"Karnak no es un templo: es una ciudad de templos que los faraones fueron ampliando durante unos 2.000 años, casi todo dedicado al dios Amón. Se entra por la avenida de carneros. Lo más impresionante es la Sala Hipóstila: un bosque de 134 columnas de piedra; las doce del centro miden 21 metros, como un edificio de siete pisos. Miren hacia arriba: aún quedan restos de pintura. Junto al lago sagrado hay un gran escarabajo de piedra: dicen que, si se le dan siete vueltas pidiendo un deseo, se cumple.",tip:"Hay poca sombra: sombrero y agua.",dur:"2 h"},
  {h:"18:00",m:1080,n:"Vuelta al barco",ic:"sos",la:25.7030,lo:32.6410,q:"Luxor Nile cruise dock",vuelta:1,
   t:"La hora exacta de volver a bordo la dice el guía en cada visita.",dur:""}]},
 {f:"2027-04-06",c:"A bordo",t:"Valle de los Reyes",w:"Orilla oeste · zarpe hacia Esna",st:[
  {h:"07:00",m:420,n:"Valle de los Reyes",ic:"castle",la:25.7402,lo:32.6014,q:"Valley of the Kings",img:"valle",
   t:"Durante 500 años los faraones se hicieron enterrar aquí, en tumbas excavadas en la roca y escondidas de los ladrones. Se conocen más de 60. La entrada general incluye tres; la de Tutankamón, la única que se encontró casi intacta en 1922, tiene entrada aparte. Dentro, los colores de las paredes parecen recién pintados. Desde el centro de visitantes, un trencito eléctrico acerca hasta las tumbas.",tip:"Es lo más caluroso del viaje: temprano y con sombrero. Dentro de las tumbas está más fresco.",dur:"2 h"},
  {h:"09:30",m:570,n:"Templo de Hatshepsut",ic:"castle",la:25.7380,lo:32.6065,q:"Mortuary Temple of Hatshepsut",img:"hatshepsut",
   t:"Hatshepsut fue una reina que gobernó como faraón unos 20 años, con barba postiza como los reyes. Su templo sube en tres grandes terrazas al pie de un acantilado: parece moderno y tiene 3.500 años.",dur:"1 h"},
  {h:"11:00",m:660,n:"Colosos de Memnón",ic:"art",la:25.7206,lo:32.6105,q:"Colossi of Memnon",img:"colosos",
   t:"Dos estatuas sentadas de Amenhotep III, de unos 18 metros. Los griegos creían que una de ellas cantaba al amanecer: era el viento sobre la piedra agrietada.",dur:"20 min"},
  {h:"12:00",m:720,n:"Vuelta al barco",ic:"sos",la:25.7030,lo:32.6410,q:"Luxor Nile cruise dock",vuelta:1,t:"El barco zarpa hacia las 13:00.",dur:""},
  {h:"13:00",m:780,n:"El barco zarpa",ic:"boat",la:null,lo:null,q:"",t:"Almuerzo a bordo y navegación río arriba.",dur:""},
  {h:"18:00",m:1080,n:"Esclusa de Esna",ic:"boat",la:25.2946,lo:32.5550,q:"Esna Lock",img:"esna",
   t:"Para seguir río arriba, el barco entra en una esclusa que lo sube de nivel. Mientras esperan turno, vendedores en bote se acercan y lanzan telas a la cubierta: se regatea a gritos, entre risas.",dur:""}]},
 {f:"2027-04-07",c:"A bordo",t:"Edfu y Kom Ombo",w:"Navegación por el Nilo · fiesta egipcia",st:[
  {h:"07:30",m:450,n:"Templo de Edfu",ic:"castle",la:24.9777,lo:32.8734,q:"Temple of Edfu",img:"edfu",
   t:"Dedicado a Horus, el dios halcón, es el templo mejor conservado de Egipto: tiene sus techos casi completos. A la entrada, dos halcones de granito montan guardia. Fíjense en cómo las salas son cada vez más pequeñas y oscuras hasta el santuario, donde solo entraban los sacerdotes.",tip:"Desde el muelle se va en calesa: acordar el precio antes y dar una propina de 50–100 EGP al cochero.",dur:"1 h 30 min"},
  {h:"10:00",m:600,n:"Vuelta al barco",ic:"sos",la:24.9800,lo:32.8700,q:"Edfu Nile cruise dock",vuelta:1,t:"La hora exacta la dice el guía.",dur:""},
  {h:"17:00",m:1020,n:"Templo de Kom Ombo",ic:"castle",la:24.4521,lo:32.9284,q:"Kom Ombo Temple",img:"komombo",
   t:"Un templo doble, partido en dos mitades iguales: una para Sobek, el dios cocodrilo, y otra para Haroeris, Horus el Viejo. La leyenda habla de dos hermanos, uno a cada lado. Busquen el relieve con instrumentos médicos de hace 2.000 años. Al lado, un pequeño museo guarda cocodrilos momificados.",dur:"1 h"},
  {h:"18:30",m:1110,n:"Vuelta al barco",ic:"sos",la:24.4521,lo:32.9284,q:"Kom Ombo Temple",vuelta:1,t:"La hora exacta la dice el guía.",dur:""},
  {h:"21:00",m:1260,n:"Fiesta egipcia a bordo",ic:"heart",la:null,lo:null,q:"",t:"Noche de fiesta en el barco.",dur:""}]},
 {f:"2027-04-08",c:"A bordo",t:"Asuán",w:"Presa, obelisco, Filae y faluca",st:[
  {h:"08:00",m:480,n:"Presa Alta de Asuán",ic:"drop",la:23.9706,lo:32.8778,q:"Aswan High Dam",img:"presa",
   t:"Terminada en 1970, mide 3.800 metros de largo y 111 de alto. Controla las crecidas del Nilo y da electricidad a todo Egipto. Detrás quedó el lago Nasser, uno de los lagos artificiales más grandes del mundo.",dur:"40 min"},
  {h:"09:00",m:540,n:"Obelisco Inacabado",ic:"art",la:24.0766,lo:32.8963,q:"Unfinished Obelisk Aswan",img:"obelisco",
   t:"Iba a ser el obelisco más grande jamás hecho: 42 metros y unas 1.176 toneladas de granito rosa. Mientras lo tallaban en la roca apareció una grieta y lo abandonaron. Por eso sigue ahí, acostado.",dur:"45 min"},
  {h:"10:30",m:630,n:"Templo de Filae",ic:"castle",la:24.0256,lo:32.8840,q:"Philae Temple",img:"filae",
   t:"Dedicado a Isis, la diosa madre. Se llega en lancha. Con la presa quedaba bajo el agua: entre 1972 y 1980 lo desmontaron piedra por piedra y lo armaron de nuevo en la isla de Agilkia.",dur:"1 h 30 min"},
  {h:"12:30",m:750,n:"Vuelta al barco",ic:"sos",la:24.0889,lo:32.8998,q:"Aswan Corniche",vuelta:1,t:"La hora exacta la dice el guía.",dur:""},
  {h:"16:30",m:990,n:"Paseo en faluca",ic:"boat",la:24.0900,lo:32.8880,q:"Elephantine Island Aswan",img:"faluca",
   t:"El velero tradicional del Nilo, alrededor de la isla Elefantina, a la hora en que baja el sol.",tip:"Propina al capitán: 100–200 EGP en total.",dur:"1 h"},
  {h:"21:00",m:1260,n:"Espectáculo nubio",ic:"heart",la:null,lo:null,q:"",t:"Música y baile de Nubia, por la noche.",dur:""}]},
 {f:"2027-04-09",c:"El Cairo",t:"Rumbo a El Cairo",w:"Desembarque y vuelo a El Cairo",st:[
  {h:"08:00",m:480,n:"Desembarque",ic:"case",la:24.0889,lo:32.8998,q:"Aswan Corniche",t:"Check-out del crucero a las 08:00.",dur:""},
  {h:"15:00",m:900,n:"Vuelo Asuán → El Cairo",ic:"plane",la:null,lo:null,q:"",t:"Vuelo doméstico incluido en el programa. La hora exacta la confirma el operador en Egipto.",dur:""},
  {h:"18:00",m:1080,n:"Sheraton Cairo",img:"sh-noche",ic:"bed",la:30.0390,lo:31.2240,q:"Sheraton Cairo Hotel",dir:1,t:"Check-in y descanso.",dur:""}]},
 {f:"2027-04-10",c:"El Cairo",t:"Pirámides de Giza",w:"Y la Esfinge",st:[
  {h:"08:30",m:510,n:"Pirámides de Giza",ic:"castle",la:29.9792,lo:31.1342,q:"Giza Pyramids",img:"giza",
   t:"La gran pirámide es la de Keops: medía 146 metros y fue el edificio más alto del mundo durante casi 4.000 años. Al lado, Kefrén y Micerinos, la más pequeña. Desde el mirador se ven las nueve pirámides juntas.",tip:"Entrar a las pirámides es opcional y con entrada aparte; no lo recomendamos: los pasillos son estrechos, empinados y calurosos. Se disfrutan mucho más desde fuera y desde el mirador.",dur:"2 h 30 min"},
  {h:"11:00",m:660,n:"La Esfinge",ic:"art",la:29.9753,lo:31.1376,q:"Great Sphinx of Giza",img:"esfinge",
   t:"Mide unos 73 metros de largo: cuerpo de león y cabeza de faraón, tallada en la misma roca de la meseta.",dur:"45 min"}]},
 {f:"2027-04-11",c:"El Cairo",t:"El Gran Museo Egipcio",w:"El tesoro de Tutankamón",st:[
  {h:"09:30",m:570,n:"Gran Museo Egipcio",img:"gem-escalera",ic:"art",la:29.9942,lo:31.1197,q:"Grand Egyptian Museum",
   t:"Abrió por completo en noviembre de 2025, a 2 km de las pirámides: es el museo arqueológico más grande del mundo. En el atrio los recibe Ramsés II, una estatua de 11 metros y 83 toneladas. La Gran Escalera sube entre estatuas de faraones hasta una ventana con vista a las pirámides. Por primera vez se expone completo el tesoro de Tutankamón, más de 5.000 objetos, con la máscara de oro.",tip:"Día bajo techo y con aire acondicionado: el más cómodo del viaje.",dur:"4 h"}]},
 {f:"2027-04-12",c:"El Cairo",t:"El Cairo islámico y copto",w:"Ciudadela · barrio copto · Khan el-Khalili",st:[
  {h:"09:00",m:540,n:"Ciudadela y Mezquita de Alabastro",ic:"church",la:30.0287,lo:31.2599,q:"Mosque of Muhammad Ali Cairo",img:"ciudadela",
   t:"La Ciudadela la levantó Saladino en el siglo XII. Arriba está la mezquita de Muhammad Ali, llamada de Alabastro por sus muros, con cúpulas que se ven desde toda la ciudad. Desde la terraza hay una vista enorme de El Cairo.",tip:"Zapatos fuera, hombros y rodillas cubiertos; a María Teresa le prestan un pañuelo.",dur:"1 h 30 min"},
  {h:"11:30",m:690,n:"Barrio copto",ic:"church",la:30.0053,lo:31.2302,q:"Hanging Church Cairo",img:"copto",
   t:"El barrio cristiano más antiguo de El Cairo. La iglesia de San Sergio se construyó sobre la cueva donde, según la tradición, se refugió la Sagrada Familia. Muy cerca están la Iglesia Colgante, sobre una antigua puerta romana, y la sinagoga Ben Ezra.",dur:"1 h 30 min"},
  {h:"15:00",m:900,n:"Mercado Khan el-Khalili",ic:"bag",la:30.0477,lo:31.2622,q:"Khan el-Khalili",img:"khan",
   t:"Un bazar del siglo XIV: pasillos de lámparas, especias, plata, papiros y telas. Aquí se regatea siempre, sin apuro y con buen humor (ver «Propinas y regateo» en Útil). Para descansar, un té de menta en el café El Fishawy, abierto desde 1773.",dur:"2 h"}]},
 {f:"2027-04-13",c:"Madrid",t:"Vuelta a Madrid",w:"Only YOU Boutique Hotel · 2 noches",st:[
  {h:"06:00",m:360,n:"Check-out del Sheraton",ic:"case",la:30.0390,lo:31.2240,q:"Sheraton Cairo Hotel",t:"Salida temprano: el vuelo sale a las 09:25 y conviene estar en el aeropuerto unas tres horas antes. El traslado está incluido.",dur:""},
  {h:"09:25",m:565,n:"Vuelo Egyptair El Cairo → Madrid",ic:"plane",la:null,lo:null,q:"",t:"Vuelo MS 753, en Business, desde el Terminal 3. Llegan a Madrid (Terminal 1) a las 14:30, hora de España.",tip:"Reserva 2IW2M4.",dur:""},
  {h:"15:30",m:930,n:"Only YOU Boutique Hotel",ic:"bed",la:40.4220,lo:-3.6965,q:"Only YOU Boutique Hotel Madrid",dir:1,img:"oy-patio",
   t:"Un palacio del siglo XIX restaurado, con diseño de Lázaro Rosa-Violán, en la calle Barquillo 21. Cuatro estrellas, en el mejor barrio para pasear.",tip:"Lo que cuenta la Cata del barrio está en «Útil» › «Madrid a la vuelta».",dur:""}]},
 {f:"2027-04-14",c:"Madrid",t:"Madrid a su aire",w:"Las Salesas, Justicia y Chueca",st:[
  {h:"10:30",m:630,n:"Paseo por Las Salesas",ic:"walk",la:40.4240,lo:-3.6950,q:"Calle Fernando VI Madrid",img:"oy-azulejos",
   t:"Calles Fernando VI y Conde de Xiquena: edificios del siglo XIX con balcones de hierro, tiendas de autor, perfumerías y cafés de especialidad.",dur:"2 h"},
  {h:"19:00",m:1140,n:"Tarde en la calle Barquillo",ic:"cup",la:40.4225,lo:-3.6962,q:"Calle del Barquillo Madrid",
   t:"Al caer la tarde, la calle se llena de tabernas, coctelerías de autor y terrazas.",dur:""}]},
 {f:"2027-04-15",c:"Madrid",t:"De vuelta a casa",w:"Madrid → Santiago",st:[
  {h:"10:00",m:600,n:"Al aeropuerto",ic:"car",la:40.4220,lo:-3.6965,q:"Only YOU Boutique Hotel Madrid",t:"Tres horas antes del vuelo. LATAM sale del Terminal 4S de Barajas.",dur:""},
  {h:"13:15",m:795,n:"Vuelo LATAM a Santiago",ic:"plane",la:null,lo:null,q:"",t:"Vuelo LA 707, en Clase Ejecutiva. Llegan a Santiago (Terminal 2) a las 20:45.",tip:"Reserva ENYHGD.",dur:""}]}];
const RN=[];
const LLUVIA=[["sun","En Egipto casi nunca llueve: el plan B es para el <b>calor</b>. Las visitas al aire libre, temprano; de 12 a 16, barco, hotel o museo."],["drop","Agua siempre a mano, sombrero y protector solar."]];
const RT={},R=[],PLATOS=[];
const TAREAS=[
 ["pas","Pasaportes con al menos 6 meses de vigencia.","Antes de salir"],
 ["visa","Visa de Egipto: USD 45 por persona, se paga al llegar.","Llevar en efectivo"],
 ["prop","Propinas obligatorias del programa: USD 55 por persona (no incluyen al guía).","Llevar en efectivo"],
 ["chicos","Dólares en billetes chicos para propinas.","Antes de salir"],
 ["banco","Avisar al banco que viajan a España y Egipto.","Antes de salir"],
 ["masaje","Reservar el masaje del Meliá escribiendo al hotel.","Unos días antes del 2 de abril"],
 ["seguro","Guardar en el celular los datos del seguro de viaje.","Antes de salir"],
 ["latam","Check-in en línea de LATAM (reserva ENYHGD).","Se abre 48 h antes"],
 ["app","Abrir esta app una vez con internet para que quede todo guardado.","Antes de salir"]];
const MALETA=[
 ["En el bolso de mano",[["pasaporte","Pasaportes y reservas"],["remedios","Remedios habituales"],["dolares","Dólares en billetes chicos"],["cargador","Cargadores del celular"],["abrigo","Algo abrigado para el avión"]]],
 ["En la maleta",[["fresca","Ropa fresca de algodón o lino"],["cubierta","Algo que cubra hombros y rodillas (mezquitas)"],["panuelo","Pañuelo para la cabeza (María Teresa)"],["chaqueta","Chaqueta liviana: Madrid y noches del Nilo"],["zapatos","Zapatos cómodos ya usados"],["bano","Traje de baño"],["sol","Sombrero, lentes de sol y protector solar"],["estomago","Botiquín con remedios para el dolor de estómago, por si la comida les cae mal"],["toallitas","Toallitas húmedas y alcohol gel"]]]];
const TREN=[["boat","<b>Crucero Nile Style</b>: del lunes 5 al viernes 9 de abril, 4 noches, de Luxor a Asuán."],["clock","<b>Embarque</b>: lunes 5, desde las 13:00. <b>Desembarque</b>: viernes 9, a las 08:00."],["pin","<b>Ruta</b>: Luxor · Esna · Edfu · Kom Ombo · Asuán."],["sos","En cada parada, el guía dice a qué hora vuelve a zarpar el barco: anótenla en el celular."]];
const VUELOS_VIVO={api:"https://script.google.com/macros/s/AKfycbzPt457cM2dqgFFR-G2q6p-ozQXOvo0ZsQ-aPd-zTQs0mHWwtrQZakzOJCvnpoyWDhy/exec",
 checkin:"https://www.latamairlines.com/cl/es/check-in",checkin2:"https://digital.egyptair.com/ssci/identification",res:"Reserva ENYHGD",lista:[
 {n:"LA706",res:"Reserva LATAM ENYHGD",num:"LA 706",d:"2027-04-01",dep:"2027-04-01T20:00:00-03:00",arr:"2027-04-02T14:00:00+02:00",dia:"jue 1 abr",de:"Santiago",a:"Madrid",ca:"SCL",cb:"MAD",h1:"20:00",h2:"14:00 (vie 2)",as:"Clase Ejecutiva · sale del Terminal 2, llega al 4S · 2 maletas cada uno"},
 {n:"MS2754",res:"Reserva Egyptair 2IW2M4",num:"MS 2754",d:"2027-04-03",dep:"2027-04-03T14:00:00+02:00",arr:"2027-04-03T19:00:00+02:00",dia:"sáb 3 abr",de:"Madrid",a:"Luxor",ca:"MAD",cb:"LXR",h1:"14:00",h2:"19:00",as:"Business · sale de Barajas Terminal 1 · 2 maletas cada uno"},
 {n:"MS753",res:"Reserva Egyptair 2IW2M4",num:"MS 753",d:"2027-04-13",dep:"2027-04-13T09:25:00+02:00",arr:"2027-04-13T14:30:00+02:00",dia:"mar 13 abr",de:"El Cairo",a:"Madrid",ca:"CAI",cb:"MAD",h1:"09:25",h2:"14:30",as:"Business · sale del Terminal 3 de El Cairo, llega a Barajas Terminal 1"},
 {n:"LA707",res:"Reserva LATAM ENYHGD",num:"LA 707",d:"2027-04-15",dep:"2027-04-15T13:15:00+02:00",arr:"2027-04-15T20:45:00-04:00",dia:"jue 15 abr",de:"Madrid",a:"Santiago",ca:"MAD",cb:"SCL",h1:"13:15",h2:"20:45",as:"Clase Ejecutiva · sale de Barajas Terminal 4S, llega al Terminal 2"}]};
const TRAYECTOS=[
 {f:"2027-04-01",de:"Santiago",a:"Madrid",cod:["SCL","MAD"],tipo:"avion",sale:"20:00",llega:"14:00 (vie 2)",num:"LA 706",live:"LAN706",emp:"LATAM",dur:"13 h",tip:"Clase Ejecutiva, 2 maletas cada uno. Sale del Terminal 2 de Santiago y llega al Terminal 4S de Barajas. Reserva ENYHGD."},
 {f:"2027-04-03",de:"Madrid",a:"Luxor",cod:["MAD","LXR"],tipo:"avion",sale:"14:00",llega:"19:00",num:"MS 2754",live:"MSR2754",emp:"Egyptair",dur:"5 h",tip:"Business, 2 maletas cada uno. Ojo: sale del Terminal 1 de Barajas. Reserva 2IW2M4."},
 {f:"2027-04-05",de:"Luxor",a:"Asuán",tipo:"barco",sale:"13:00",num:"Nile Style",emp:"Crucero por el Nilo",dur:"4 noches"},
 {f:"2027-04-09",de:"Asuán",a:"El Cairo",cod:["ASW","CAI"],tipo:"avion",emp:"Vuelo doméstico",tip:"Va incluido en el programa: la hora la confirma el operador en Egipto."},
 {f:"2027-04-13",de:"El Cairo",a:"Madrid",cod:["CAI","MAD"],tipo:"avion",sale:"09:25",llega:"14:30",num:"MS 753",live:"MSR753",emp:"Egyptair",dur:"5 h 05 min",tip:"Business. Sale del Terminal 3 de El Cairo y llega al Terminal 1 de Barajas. Reserva 2IW2M4."},
 {f:"2027-04-15",de:"Madrid",a:"Santiago",cod:["MAD","SCL"],tipo:"avion",sale:"13:15",llega:"20:45",num:"LA 707",live:"LAN707",emp:"LATAM",dur:"13 h 30 min",tip:"Clase Ejecutiva. Sale del Terminal 4S de Barajas y llega al Terminal 2 de Santiago. Reserva ENYHGD."}];
const RESERVAS={grupos:{vuelo:["Vuelos","plane"],aloj:["Hoteles y crucero","bed"]},lista:[
 ["vu-ida","vuelo","LATAM LA 706 Santiago → Madrid · jue 1, 20:00","Reserva ENYHGD",""],
 ["vu-lxr","vuelo","Egyptair MS 2754 Madrid → Luxor · sáb 3, 14:00","Reserva 2IW2M4",""],
 ["vu-cai","vuelo","Vuelo Asuán → El Cairo · vie 9","Incluido en el programa",""],
 ["vu-mad","vuelo","Egyptair MS 753 El Cairo → Madrid · mar 13, 09:25","Reserva 2IW2M4",""],
 ["vu-vue","vuelo","LATAM LA 707 Madrid → Santiago · jue 15, 13:15","Reserva ENYHGD",""],
 ["ho-mel","aloj","Meliá Avenida de América · 2–3 abr","1 noche",""],
 ["ho-hil","aloj","Hilton Luxor · 3–5 abr","2 noches",""],
 ["cr-nil","aloj","Crucero Nile Style · 5–9 abr","4 noches",""],
 ["ho-she","aloj","Sheraton Cairo · 9–13 abr","4 noches",""],
 ["ho-oy","aloj","Only YOU Boutique Hotel · 13–15 abr","2 noches",""]]};
const GASTOS={presupuesto:0,moneda:"USD",nota:"Lo que gastan aparte del programa: propinas, opcionales, compras y comidas."};
const MONEDAS={lista:[["EGP","Libra egipcia"],["USD","Dólar"],["EUR","Euro"],["CLP","Peso chileno"]],tasas:{USD:1,EGP:54,EUR:0.86,CLP:1029},rapidos:[10,50,100,500,1000]};
const EMERGENCIAS=[
 ["126","Policía turística de Egipto","Para cualquier problema con turistas."],
 ["123","Ambulancia en Egipto",""],
 ["122","Policía en Egipto",""],
 ["112","Emergencias en España","Policía, ambulancia y bomberos."],
 ["+20 2 2735 8711","Embajada de Chile en El Cairo","1 El-Saleh Ayoub, Zamalek. Domingo a jueves, 9:00 a 14:00."],
 ["+20 101 702 4499","Emergencias de la Embajada de Chile","Solo para chilenos: accidente, salud, pasaporte perdido."],
 ["+56 9 7376 4358","Catalina Rozas","Su asesora de viaje","+56973764358"]];
const EMERG_NOTA="Los datos del seguro de viaje y del operador en Egipto se suman aquí cuando lleguen.";
const UTIL_EXTRA=[
 ["u-inst","Instalar la app","phone",`<p class="note" style="margin-bottom:10px">Instalada en la pantalla de inicio se abre como una app y funciona sin internet.</p><div class="acts"><button class="btn" type="button" onclick="aszInst()">Ver cómo instalarla</button></div>`],
 ["u-nilo","Su crucero por el Nilo","boat",`<img src="fotos/faluca.jpg" alt="" style="width:100%;border-radius:6px;margin-bottom:10px" onerror="this.remove()">
  <p class="note" style="margin-bottom:8px"><b>Nile Style</b> · del lunes 5 al viernes 9 de abril · Luxor → Asuán.</p>
  <ul class="list"><li>{{ic:clock}}<span>Embarque desde las 13:00 del lunes 5; desembarque a las 08:00 del viernes 9.</span></li>
  <li>{{ic:sos}}<span>En cada parada el guía dice a qué hora vuelve a zarpar el barco. En el plan, «Vuelta al barco» marca cada regreso.</span></li>
  <li>{{ic:boat}}<span>Lun 5 Luxor y Karnak · Mar 6 Valle de los Reyes y Esna · Mié 7 Edfu y Kom Ombo · Jue 8 Asuán · Vie 9 desembarque.</span></li></ul>
  <div class="acts" style="margin-top:10px"><a class="btn ghost" href="https://www.youtube.com/watch?v=28h0_OisHlE" target="_blank" rel="noopener">Video del crucero</a><a class="btn ghost" href="https://www.youtube.com/watch?v=K36QrBHn4Bo" target="_blank" rel="noopener">Video: la maleta</a></div>`],
 ["u-mad1","Madrid a la ida","home",`<p class="note" style="margin-bottom:8px"><b>Meliá Avenida de América</b> · 1 noche · vie 2 abr · C/ Juan Ignacio Luca de Tena 36 · Metro Suanzes (L5).</p>
  <ul class="list"><li>{{ic:check}}<span>Traslado gratis ida y vuelta al aeropuerto (se pide al hotel). Desayuno buffet de 7 a 11, aparte. Check-in desde las 15:00.</span></li>
  <li>{{ic:drop}}<span>Área de bienestar solo para adultos, con sauna, masajes y tratamientos de belleza, con costo extra: reservar escribiendo al hotel unos días antes. Restaurante mediterráneo «Uno» y un piano bar tranquilo.</span></li>
  <li>{{ic:pin}}<span>Zona de oficinas junto a la A-2, sin calles comerciales; parques y restaurantes de barrio a 10–15 minutos a pie. Para tiendas o plazas: taxi de unos 15 minutos al Barrio de Salamanca (Goya, Velázquez) o al centro.</span></li></ul>
  <h4 style="margin:14px 0 6px">Los dos parques junto al hotel</h4>
  <p class="note">Los viajeros que visitan ambos parques coinciden en describirlos como dos auténticos "oasis escondidos" fuera del circuito turístico habitual de Madrid, muy tranquilos y cuidados, pero con personalidades bastante distintas entre sí.</p>
  <p class="note" style="margin-top:8px"><b>Parque Quinta de los Molinos: el jardín romántico y florido.</b> En portales como Tripadvisor y reseñas de Google (donde mantiene una valoración media de 4,5 sobre 5), los visitantes destacan: Lo que más enamora. Su estética de jardín mediterráneo con olivos, pinos, estanques con patos, un palacete de estilo modernista y sus curiosos molinos de viento históricos. Quienes van en primavera (especialmente entre marzo y abril) comentan el aroma de los lilos y el colorido de los árboles en flor tras pasar el pico de los almendros. Comodidad y servicios. Gustan mucho sus senderos anchos, accesibles y bien señalizados para caminar sin esfuerzo, además de contar con baños públicos y una cafetería con terraza agradable (La Quinta Cocina) dentro del recinto. Las pocas críticas. Algunos viajeros señalan que los fines de semana soleados (sobre todo en época de floración) puede llenarse de familias y fotógrafos, perdiendo parte de su calma habitual.</p>
  <p class="note" style="margin-top:8px"><b>Quinta de Torre Arias: el secreto silvestre y rural.</b> En las opiniones de Tripadvisor sobre Quinta de Torre Arias, el tono de los visitantes es de sorpresa por encontrar un lugar tan silencioso y poco conocido incluso para los propios madrileños: Lo que más enamora. Su carácter de antigua finca agropecuaria nobiliaria: los turistas destacan la sensación de estar en pleno campo sin salir de la ciudad, con huertas históricas, antiguos invernaderos, tallas de madera escondidas junto a los senderos y una monumental encina de más de 300 años. En abril, muchos resaltan el espectáculo de los "árboles del amor" con pétalos rosas cubriendo los caminos y el olor de los lilos. Calma absoluta. Al ser un parque de acceso peatonal estricto (no se permiten bicicletas ni perros en su interior), los visitantes agradecen la paz y seguridad para pasear sin sobresaltos. Las pocas críticas. Algunos reseñadores mencionan que, al ser un jardín más rústico y en proceso paulatino de restauración, no tiene cafetería propia en su interior y ciertas zonas del palacio histórico permanecen valladas por obras.</p>
  <p class="note" style="margin-top:8px"><b>En resumen: ¿cuál conviene más para la pareja?</b> Quinta de los Molinos es más arreglada, luminosa y cómoda si quieren tener baños a mano o sentarse a tomar un café en una terraza dentro del parque. Quinta de Torre Arias (justo al lado, separadas apenas por una calle) es ideal si buscan silencio total, sombra frondosa y un paseo más campestre y contemplativo. De hecho, ambos parques están conectados por una puerta peatonal interior (Puerta Entrequintas), por lo que pueden entrar por uno y cruzar al otro sin salir a la avenida.</p>
  <p class="note" style="margin-top:8px">Molinos abre todos los días de 6:30 a 22:00; Torre Arias de martes a domingo, de 10:00 a 20:30. El viernes 2 están abiertos los dos.</p>`],
 ["u-mad2","Madrid a la vuelta","home",`<img src="fotos/oy-habitacion.jpg" alt="" style="width:100%;border-radius:6px;margin-bottom:6px" onerror="this.remove()">
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:10px"><img src="fotos/oy-salon.jpg" alt="" style="width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:6px" onerror="this.remove()"><img src="fotos/oy-pasillo.jpg" alt="" style="width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:6px" onerror="this.remove()"></div>
  <p class="note" style="margin-bottom:8px"><b>Only YOU Boutique Hotel</b> · 2 noches · 13–15 abr · C/ Barquillo 21, Chueca. Palacio del siglo XIX restaurado, diseño de Lázaro Rosa-Violán, 4 estrellas. <span style="opacity:.7">Fotos: Booking.com</span></p>
  <h4 style="margin:12px 0 6px">El barrio: Las Salesas, Justicia y Chueca</h4>
  <p class="note">La zona del Only YOU Boutique Hotel Madrid (el cruce entre Las Salesas / Justicia y Chueca) se compara habitualmente con Le Marais en París, especialmente con la parte del Haut Marais (o North Marais) y los alrededores de la Rue des Francs-Bourgeois y el Canal Saint-Martin. Aquí tienes por qué encaja tan bien esa comparación y qué matices la hacen única en Madrid:</p>
  <p class="note" style="margin-top:8px"><b>Similitudes con Le Marais (París).</b> Arquitectura señorial y calles caminables: Al igual que en Le Marais, en Las Salesas predominan edificios históricos del siglo XIX con balcones de hierro forjado, fachadas clásicas y calles estrechas o semipeatonales que invitan a caminar sin rumbo fijo. Comercio de autor frente a grandes cadenas: Tal como ocurre en el Haut Marais (alrededor de Rue de Bretagne o Rue Charlot), aquí no dominan las macrotiendas de Gran Vía, sino boutiques de moda independiente, perfumerías nicho (como Le Labo), galerías de arte, floristerías de diseño y tiendas de decoración. Cultura de café y vida vibrante: Comparte con Le Marais esa mezcla natural entre cafés de especialidad de estética cuidada, panaderías artesanales y un ambiente muy abierto y cosmopolita.</p>
  <p class="note" style="margin-top:8px"><b>Los matices madrileños (en qué se diferencia).</b> Un ritmo más relajado y de barrio: Mientras el centro de Le Marais puede sentirse muy turístico y concurrido los fines de semana, Las Salesas conserva un aire más residencial y sofisticado, parecido también al ambiente de Saint-Germain-des-Prés en sus calles más tranquilas (como Fernando VI o Conde de Xiquena). Vida nocturna y tapeo: A diferencia de París, donde muchas calles comerciales se apagan tras el cierre de las tiendas, alrededor de la Calle del Barquillo el movimiento se transforma al caer la tarde hacia tabernas contemporáneas, coctelerías de autor y terrazas animadas hasta tarde. En resumen, si te gusta alojarte en Le Marais por su mezcla de elegancia clásica, tiendas independientes y buenos cafés a la puerta del hotel, esta ubicación en Madrid te resultará sumamente familiar y cómoda.</p>
  <h4 style="margin:12px 0 6px">Series y películas que capturan esta zona</h4>
  <p class="note"><b>Valeria (Serie – Netflix):</b> Es la referencia más directa y luminosa. El departamento de la protagonista está en pleno Chueca/Justicia (calle San Gregorio 17, a pasos de la calle Barquillo) y gran parte de la serie transcurre en cafés reales como Frida (frente a su portal), tiendas de diseño, terrazas y paseos por Justicia y Malasaña. Muestra exactamente esa mezcla de edificios clásicos con balcones, vida de café y comercio moderno.</p>
  <p class="note" style="margin-top:6px"><b>Madres paralelas y Dolor y gloria (Películas de Pedro Almodóvar):</b> El cine de Almodóvar retrata constantemente el barrio de Justicia y Chueca desde una estética sofisticada, colorida y cosmopolita, mostrando sus interiores señoriales, galerías, plazas y la vida cultural de la zona.</p>
  <p class="note" style="margin-top:6px"><b>Paquita Salas (Serie – Netflix):</b> Aunque en tono de comedia, capta muy bien el pulso creativo, moderno y de agencias/oficinas que se mueve entre Chueca y Las Salesas.</p>
  <h4 style="margin:12px 0 6px">Barrios europeos del mismo estilo</h4>
  <p class="note">Si buscas esa misma combinación de arquitectura burguesa del siglo XIX, calles caminables, boutiques de autor y cafés de especialidad (sin caer en zonas puramente turísticas o demasiado alternativas), estos barrios europeos comparten exactamente el ADN de Las Salesas / Justicia:</p>
  <ul class="list" style="margin-top:6px"><li>{{ic:pin}}<span><b>París · Haut Marais / Saint-Germain.</b> Es su espejo más exacto: edificios clásicos, perfumerías nicho, panaderías artesanales y comercio independiente sin grandes cadenas.</span></li>
  <li>{{ic:pin}}<span><b>Londres · Marylebone</b> (especialmente Marylebone High Street). Conserva un aire residencial elegante y tranquilo en pleno centro, con librerías independientes, cafés cuidados y boutiques sofisticadas.</span></li></ul>`],
 ["u-prop","Propinas y regateo","euro",`<p class="note" style="margin-bottom:8px">El programa tiene <b>propinas obligatorias de USD 55 por persona</b> (no incluyen al guía). En Egipto la propina (bakshish) es parte del día a día:</p>
  <ul class="list"><li>{{ic:wc}}<span>Baños: 10–20 EGP</span></li><li>{{ic:case}}<span>Maleteros: 20–50 EGP por maleta</span></li><li>{{ic:bed}}<span>Camarera del hotel: 50–100 EGP por noche</span></li><li>{{ic:food}}<span>Restaurante: un 10 %</span></li><li>{{ic:boat}}<span>Capitán de la faluca: 100–200 EGP en total</span></li></ul>
  <p class="note" style="margin:10px 0 6px"><b>Cómo regatear:</b> pregunten el precio sin apuro; ofrezcan alrededor de un tercio y suban de a poco; si no los convence, «La, shukran» (no, gracias) y sigan caminando. En calesas, camellos y taxis, acordar el precio total antes de subir.</p>
  <p class="note" style="opacity:.75">Montos aproximados (dic 2026). Tengan billetes chicos de libras en un bolsillo aparte.</p>`],
 ["u-fras","Frases útiles en árabe","head",`<p class="note" style="margin:0 0 8px">Toquen una frase para escucharla, dicha como en Egipto.</p><ul class="list">
  <li class="fr" data-fr="audio/egipto-frase-01.mp3" role="button" tabindex="0" aria-label="Escuchar">{{ic:head}}<span><b>Salam aleikum</b> · Hola</span></li><li class="fr" data-fr="audio/egipto-frase-02.mp3" role="button" tabindex="0" aria-label="Escuchar">{{ic:head}}<span><b>Sabah el jer</b> · Buenos días</span></li><li class="fr" data-fr="audio/egipto-frase-03.mp3" role="button" tabindex="0" aria-label="Escuchar">{{ic:head}}<span><b>Shukran</b> · Gracias</span></li><li class="fr" data-fr="audio/egipto-frase-04.mp3" role="button" tabindex="0" aria-label="Escuchar">{{ic:head}}<span><b>Min fadlak</b> · Por favor (a una mujer: min fadlik)</span></li><li class="fr" data-fr="audio/egipto-frase-05.mp3" role="button" tabindex="0" aria-label="Escuchar">{{ic:head}}<span><b>Aiua / La</b> · Sí / No</span></li><li class="fr" data-fr="audio/egipto-frase-06.mp3" role="button" tabindex="0" aria-label="Escuchar">{{ic:head}}<span><b>La, shukran</b> · No, gracias</span></li><li class="fr" data-fr="audio/egipto-frase-07.mp3" role="button" tabindex="0" aria-label="Escuchar">{{ic:head}}<span><b>Bikam?</b> · ¿Cuánto cuesta?</span></li><li class="fr" data-fr="audio/egipto-frase-08.mp3" role="button" tabindex="0" aria-label="Escuchar">{{ic:head}}<span><b>Ghali aui</b> · Muy caro</span></li><li class="fr" data-fr="audio/egipto-frase-09.mp3" role="button" tabindex="0" aria-label="Escuchar">{{ic:head}}<span><b>Fein el hammam?</b> · ¿Dónde está el baño?</span></li><li class="fr" data-fr="audio/egipto-frase-10.mp3" role="button" tabindex="0" aria-label="Escuchar">{{ic:head}}<span><b>El hisab, min fadlak</b> · La cuenta, por favor</span></li><li class="fr" data-fr="audio/egipto-frase-11.mp3" role="button" tabindex="0" aria-label="Escuchar">{{ic:head}}<span><b>Shuaia shuaia</b> · Despacio, despacio</span></li></ul>`],
 ["u-ropa","Qué ponerse","shirt",`<ul class="list"><li>{{ic:sun}}<span><b>Egipto:</b> ropa clara de algodón o lino, sombrero, lentes de sol y protector. Zapatos cómodos ya usados: en los templos se camina sobre arena y piedra.</span></li>
  <li>{{ic:church}}<span><b>Mezquitas e iglesias:</b> hombros y rodillas cubiertos; María Teresa, un pañuelo para la cabeza.</span></li>
  <li>{{ic:shirt}}<span><b>Madrid y noches en el barco:</b> una chaqueta liviana.</span></li>
  <li>{{ic:drop}}<span><b>Agua:</b> solo embotellada, también para lavarse los dientes. Los enchufes son como los de Chile (dos patas redondas, 220 V).</span></li></ul>`],
 ["u-cred","Crédito fotos","info",`<p class="note" style="font-size:12.5px">Fotos de los lugares de Egipto: Wikimedia Commons — Templo de Karnak, Valle de los Reyes, Hatshepsut, Colosos de Memnón, Obelisco inacabado y Khan el-Khalili: Diego Delso (CC BY-SA 4.0) · Templo de Luxor, Filae y faluca en Asuán: Marc Ryckaert (CC BY 3.0) · Kom Ombo y Presa Alta: Olaf Tausch (CC BY 3.0) · Esna: Dennis G. Jarvis (CC BY-SA 2.0) · Edfu: Steven C. Price (CC BY-SA 4.0) · Pirámides de Giza: Ricardo Liberato (CC BY-SA 2.0) · Esfinge y Mezquita de Alabastro: kallerna (CC BY-SA 4.0 / 3.0) · Iglesia Colgante: Ovedc (CC BY-SA 4.0). Only YOU Boutique Hotel: Booking.com.</p>`]];
const ESPECIAL=[];
const RELOJ={casa:"Santiago",tzCasa:"America/Santiago"};
const COSTOS={
 "2027-04-02":[["Traslado al hotel","gratis con el traslado del hotel; en taxi, con taxímetro"],["Masaje o sauna","según la carta del hotel"]],
 "2027-04-03":[["Visa de Egipto",45]],
 "2027-04-04":[["Paseo en calesa","acordar el precio antes"],["Museo de Luxor (opcional)","se paga allá"]],
 "2027-04-06":[["Tumba de Tutankamón (opcional)","entrada aparte"]],
 "2027-04-07":[["Propina del cochero en Edfu","50–100 EGP"]],
 "2027-04-08":[["Propina del capitán de la faluca","100–200 EGP en total"]],
};
const SECRETOS={
 "2027-04-02":["Los molinos de la Quinta","En la Quinta de los Molinos quedan los molinos de viento que sacaban agua para regar la finca. Búsquenlos en la parte alta del parque.",40.4466,-3.6214,"Quinta de los Molinos Madrid"],
 "2027-04-04":["Luxor de noche","El templo de Luxor se puede visitar de noche, iluminado. Con menos calor y menos gente, es otro templo.",25.6995,32.6391,"Luxor Temple"],
 "2027-04-05":["El escarabajo de los deseos","En Karnak, junto al lago sagrado, hay un escarabajo de granito sobre una columna. La tradición: siete vueltas a su alrededor pidiendo un deseo.",25.7188,32.6573,"Karnak Temple sacred lake"],
 "2027-04-06":["Los vendedores de Esna","Mientras el barco espera la esclusa, suban a cubierta: los vendedores en bote lanzan telas hasta el barco. Si les gusta algo, se regatea a gritos y se devuelve lo que no.",25.2946,32.5550,"Esna Lock"],
 "2027-04-07":["Los cocodrilos de Kom Ombo","Al lado del templo hay un museo pequeño con cocodrilos momificados, el animal de Sobek. Se ve en diez minutos.",24.4521,32.9284,"Crocodile Museum Kom Ombo"],
 "2027-04-08":["El Nilómetro de Elefantina","Desde la faluca, miren la orilla de la isla Elefantina: hay una escalera de piedra que baja al río. Es un nilómetro, con el que medían la crecida para fijar los impuestos.",24.0846,32.8885,"Nilometer Elephantine Island"],
 "2027-04-10":["El mirador de las nueve pirámides","En la meseta de Giza hay un mirador (Panorama Point) desde donde se ven las nueve pirámides juntas. Es la foto clásica.",29.9725,31.1300,"Giza Panorama Point"],
 "2027-04-11":["La barca de Keops","En el Gran Museo está la barca solar de Keops: un barco de madera de 43 metros, enterrado junto a la Gran Pirámide hace 4.500 años.",29.9942,31.1197,"Grand Egyptian Museum"],
 "2027-04-12":["El café de los espejos","En Khan el-Khalili, el café El Fishawy está abierto desde 1773, con espejos antiguos y mesitas en el pasillo. Un té de menta ahí es una pausa perfecta.",30.0475,31.2620,"El Fishawy Cafe Cairo"],
 "2027-04-14":["El Palacio Longoria","En la calle Fernando VI, a pasos del hotel, está el Palacio Longoria: un edificio modernista de 1904 con fachada ondulada, como de Gaudí.",40.4249,-3.6960,"Palacio Longoria Madrid"]};
const LLUVIA_DIA={
 "2027-04-04":"La mañana para el paseo; de 12 a 16, hotel y piscina. Salir de nuevo cuando baja el sol.",
 "2027-04-05":"Karnak tiene poca sombra: sombrero, agua y caminar por el lado de las columnas.",
 "2027-04-06":"El Valle de los Reyes es lo más caluroso: temprano, con sombrero. Dentro de las tumbas está más fresco.",
 "2027-04-07":"En Edfu, ir en calesa desde el muelle; Kom Ombo se visita al atardecer.",
 "2027-04-08":"Asuán es lo más cálido del viaje: las visitas temprano y la siesta a bordo.",
 "2027-04-09":"Día de viaje: descanso en el hotel al llegar.",
 "2027-04-10":"En la meseta no hay sombra: ir temprano y descansar en el bus entre parada y parada.",
 "2027-04-11":"Día bajo techo, con aire acondicionado.",
 "2027-04-12":"En el mercado hay sombra entre los pasillos; un té en un café para descansar."};
/* avances: tráiler corto para escuchar antes de llegar (voz de Azure) */
const AUDIOS=[
 {id:"karnak",n:"Avance: Templo de Karnak",src:"audio/egipto-avance-karnak.mp3",ok:true,stop:"Templo de Karnak",pistas:[{t:"Avance de Karnak",s:0}]},
 {id:"valle",n:"Avance: Valle de los Reyes",src:"audio/egipto-avance-valle.mp3",ok:true,stop:"Valle de los Reyes",pistas:[{t:"Avance del Valle de los Reyes",s:0}]},
 {id:"giza",n:"Avance: Pirámides de Giza y la Esfinge",src:"audio/egipto-avance-giza.mp3",ok:true,stop:"Pirámides de Giza",pistas:[{t:"Avance de Giza",s:0}]},
 {id:"gem",n:"Avance: Gran Museo, Tutankamón",src:"audio/egipto-avance-gem.mp3",ok:true,stop:"Gran Museo Egipcio",pistas:[{t:"Avance del Gran Museo",s:0}]}];
const OPINION={desde:"2027-04-15",hora:600,wa:"56973764358",quien:"Catalina",usos:["El plan día a día","«Hoy»","El mapa","Las guías de cada lugar","Los avances","El crucero","Madrid","Gastos y conversor","Fotos y video","Frases en árabe"]};
const AUTO_DIAS=["2027-04-05","2027-04-06","2027-04-07","2027-04-08","2027-04-09"];
const RIN_DIAS=[];
return {VUELOS_VIVO,AUTO_DIAS,RIN_DIAS,ESPECIAL,RELOJ,COSTOS,SECRETOS,LLUVIA_DIA,AUDIOS,OPINION,MALETA,APP,STATS,DISENO,ESTILO,PORTADA,T,TRANSPORTE,ANF,CAJA,NOMBRE,BANY,BDN,CIUDADES,DIAS,RN,LLUVIA,RT,R,PLATOS,TAREAS,TREN,TRAYECTOS,RESERVAS,GASTOS,MONEDAS,EMERGENCIAS,EMERG_NOTA,UTIL_EXTRA};
})();
