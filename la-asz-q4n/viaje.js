/* =========================================================
   DATOS DEL VIAJE — Familia Andonie Saez · Los Ángeles + crucero por México (5 al 16 de febrero de 2027)
   Diseño «Álbum de viaje», colores «Mar Mediterráneo». Itinerario y textos de Catalina Rozas.
   ========================================================= */
const PFX="asz-";
const VIAJE=(()=>{
const APP="¡A zarpar!";
const STATS="A zarpar";   /* nombre corto para el panel de estadísticas (palabra del título)*/
const DISENO="album";
const ESTILO="mar";
const PORTADA={kicker:"Familia Andonie Saez · Feb 2027",titulo:"¡A|zarpar!",sello:["Los","Ángeles","2027"],
  polas:[["la","Los Ángeles","Los Ángeles"],["cabo","Cabo","Cabo San Lucas"],["vallarta","Vallarta","Puerto Vallarta"]]};
const T={
  lugar:"Los Ángeles", origen:"Santiago", origenIni:"S",
  sub:"Del 5 al 16 de febrero de 2027", sub2:"Los Ángeles y crucero por México",
  antes:"sale el vuelo a Los Ángeles: LA 602 a las 23:55.",
  antesLista:[["plane","Vuelo LA 602 desde Santiago a las 23:55. Llegan a Los Ángeles el sábado a las 06:15."],["case","En el bolso de mano: muda de ropa, traje de baño y snacks sin gluten (ver «La maleta»)."]],
  hoyAntes:"¡Hoy vuelan a Los Ángeles! El LA 602 sale a las 23:55.",
  hoyLista:[["case","Pasaportes, el bolso de mano con la muda de ropa y los cargadores."],["ticket","La hora para llegar al aeropuerto sale en la tarjeta de embarque."]],
  despues:"Ojalá el viaje haya estado inolvidable.",
  fin:"Se acabó el viaje. ¡Buen regreso a Santiago!",
  planNota:"Las horas son aproximadas. Itinerario preparado por Catalina Rozas.",
  viaje:"Su auto en Los Ángeles", viajeIco:"ic-auto.webp",
  platosTit:"Antes de pedir",
  comer:"Lugares seguros sin gluten en cada parada. Al pedir, avisen «celiac allergy»."
};
const TRANSPORTE="tren";   /* Google Maps elige cómo llegar; los tramos en auto usan su propia ruta */
const ANF=null;
const NOMBRE="";
const BANY=[34.0076,-118.4896],BDN=[33.4489,-70.6693];
const map=q=>"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(q);
/* calles guardadas para el mapa sin señal: un cuadro chico alrededor de cada lugar */
const bx=(la,lo)=>[[la+.007,lo-.009],[la-.007,lo+.009]];
const CAJA=[bx(34.0076,-118.4896),bx(34.0130,-118.4950),bx(34.0780,-118.4741),bx(34.0700,-118.4020),bx(34.1020,-118.3400),bx(34.0553,-118.2498),bx(33.7676,-118.1901),bx(33.7465,-118.2782)];
/* ciudades: nombre, sigla del timbre, foto, coordenadas, color, tiempo normal de febrero [máx, mín] */
const CIUDADES=[
 {n:"Los Ángeles",s:"LA",tz:"America/Los_Angeles",corto:"Los Ángeles",f:"la",ll:[34.0195,-118.4912],pais:"Estados Unidos",noches:2,col:"#d9822b",norm:[20,9]},
 {n:"A bordo",s:"Mar",f:"barco",ll:[27.2,-114.8],pais:"Voyager of the Seas",noches:7,col:"#0b5ea8",norm:[22,15],caja:false},
 {n:"Cabo San Lucas",s:"Cabo",tz:"America/Mazatlan",corto:"Cabo",f:"cabo",ll:[22.8820,-109.9100],pais:"México",col:"#c9971c",norm:[26,15]},
 {n:"Mazatlán",s:"Maz",tz:"America/Mazatlan",corto:"Mazatlán",f:"mazatlan",ll:[23.1990,-106.4220],pais:"México",col:"#1f8a6c",norm:[25,16]},
 {n:"Puerto Vallarta",s:"PV",tz:"America/Mexico_City",corto:"Vallarta",f:"vallarta",ll:[20.6106,-105.2335],pais:"México",col:"#8a1d6b",norm:[28,17]}];
const AVIS_LB="Avis Downtown Long Beach, 249 E Ocean Blvd, Long Beach",TERM="Los Angeles World Cruise Center, 100 Swinford St, San Pedro";
const DIAS=[
 {f:"2027-02-05",c:"Los Ángeles",t:"Vuelo a Los Ángeles",w:"Vuelo nocturno directo desde Santiago",st:[
  {h:"21:00",m:1260,n:"Al aeropuerto de Santiago",ic:"car",la:-33.3930,lo:-70.7858,q:"Aeropuerto Internacional Arturo Merino Benítez",
   t:"El vuelo LA 602 sale a las 23:55 del Aeropuerto Arturo Merino Benítez. La hora de presentación en el aeropuerto sale en la tarjeta de embarque.",
   tip:"Lleven en el bolso de mano la muda de ropa, el traje de baño y los snacks sin gluten: las maletas grandes quedan guardadas en el hotel hasta las 15:00–16:00.",dur:""},
  {h:"23:55",m:1435,n:"Vuelo LA 602 a Los Ángeles",ic:"plane",la:null,lo:null,q:"",
   t:"Vuelo directo de LATAM, 11 h 20 min. Llegan a Los Ángeles el sábado 6 a las 06:15.",
   tip:"Asientos 14D, 14H, 14J y 14K (reserva IPNVJX). Carlos va en el mismo vuelo con su propia reserva, INJSCO (asiento por elegir).",dur:"11 h 20 min"}]},
 {f:"2027-02-06",c:"Los Ángeles",t:"Llegada, descanso y playa",w:"Sin mover la SUV",st:[
  {h:"06:15",m:375,n:"Llegada a LAX y retiro de la SUV",ic:"plane",la:33.9416,lo:-118.4085,q:"Avis LAX 9217 Airport Blvd Los Angeles",
   t:"06:15 – 08:30: Aterrizaje en LAX, migración, maletas y retiro de la SUV en Avis.",
   tip:"La SUV se devuelve el lunes en Avis Downtown Long Beach. Mira «Su auto en Los Ángeles».",dur:"2 h 15 min"},
  {h:"09:00",m:540,n:"Sandbourne Santa Monica",ic:"bed",la:34.0076,lo:-118.4896,q:"Sandbourne Santa Monica 1740 Ocean Ave",dir:1,img:"hotel",
   t:"Llegada al Sandbourne Santa Monica. Dejan maletas en custodia (pre-check-in), estacionan la SUV en Civic Center y usan las duchas, sauna y piscina del hotel para asearse y cambiarse (llevar muda de ropa, traje de baño y snacks sin gluten en el bolso de mano).",
   tip:"Civic Center Parking Structure (333 Civic Center Dr, a 3 min a pie del hotel): USD 5 por día sábado y domingo, USD 14 el lunes. Solo tarjeta; dejar la SUV sin bolsos ni maletas a la vista.",dur:"1 h"},
  {h:"10:00",m:600,n:"Desayuno tranquilo",ic:"cup",la:34.0076,lo:-118.4896,q:"Marelle Sandbourne Santa Monica",go:"comer",gt:"Sin gluten cerca",
   t:"Desayuno tranquilo en Marelle (hotel, pedir sartén limpia sin gluten) o cafetería cercana.",dur:"1 h 30 min"},
  {h:"11:30",m:690,n:"Muelle de Santa Mónica y Third Street Promenade",ic:"walk",la:34.0092,lo:-118.4977,q:"Santa Monica Pier",img:"muelle",
   t:"11:30 – 14:30: Paseo suave al sol por el Muelle de Santa Mónica (fin Ruta 66) y Third Street Promenade.",dur:"3 h"},
  {h:"15:00",m:900,n:"Check-in en las habitaciones",ic:"bed",la:34.0076,lo:-118.4896,q:"Sandbourne Santa Monica 1740 Ocean Ave",
   t:"15:00 – 16:00: Check-in en habitaciones, ducha y siesta.",dur:"1 h"},
  {h:"19:30",m:1170,n:"Cena relajada a pasos del hotel",ic:"food",la:34.0136,lo:-118.4943,q:"True Food Kitchen 395 Santa Monica Place",go:"comer",gt:"Ver opciones",
   t:"Cena relajada a pasos del hotel (ej. True Food Kitchen en Santa Monica Place, menú certificado sin gluten).",dur:"1 h 30 min"}]},
 {f:"2027-02-07",c:"Los Ángeles",t:"Ruta cultural y urbana en SUV",w:"Getty, Beverly Hills, Hollywood y el Disney Hall",st:[
  {h:"10:00",m:600,n:"The Getty Center",ic:"art",la:34.0780,lo:-118.4741,q:"The Getty Center 1200 Getty Center Dr",dir:1,img:"getty",
   t:"10:00 – 12:30 — The Getty Center (1200 Getty Center Dr): Subida en tranvía, miradores, Central Garden, Cactus Garden y obras clave (Van Gogh, Monet). Entrada gratis con reserva previa; parking USD 25.",
   tip:"El Getty Center cerrará por completo durante un año a partir del 15 de marzo de 2027 por una gran renovación: alcanzan a visitarlo en sus últimas semanas abiertas.",dur:"2 h 30 min"},
  {h:"12:45",m:765,n:"Beverly Hills y almuerzo",ic:"food",la:34.0700,lo:-118.4020,q:"Rodeo Drive Beverly Hills",dir:1,img:"beverly",go:"comer",gt:"Almuerzo sin gluten",
   t:"12:45 – 14:45 — Beverly Hills y Almuerzo: Almuerzo seguro sin gluten (Kreation Organic Kafe en 9609 S Santa Monica Blvd o Urth Caffé), foto en el letrero de Beverly Gardens Park y paseo por Rodeo Drive. (Parking municipal en 241 N. Cañon Dr, 2 horas gratis).",dur:"2 h"},
  {h:"15:00",m:900,n:"Hollywood Boulevard",ic:"walk",la:34.1022,lo:-118.3409,q:"Ovation Hollywood 6801 Hollywood Blvd",dir:1,img:"hollywood",
   t:"15:00 – 16:45 — Hollywood Boulevard (6801 Hollywood Blvd): Estacionar en Ovation Hollywood. Ver huellas en TCL Chinese Theatre, Dolby Theatre y Paseo de la Fama.",dur:"1 h 45 min"},
  {h:"17:15",m:1035,n:"Walt Disney Concert Hall",ic:"art",la:34.0553,lo:-118.2498,q:"Walt Disney Concert Hall 111 S Grand Ave",dir:1,img:"disney",go:"util",gt:"Leer la guía",
   t:"17:15 – 18:15 — Walt Disney Concert Hall (111 S Grand Ave, Downtown): Estacionar en el subsuelo del edificio por 2nd St (USD 10 tarifa fin de semana). Recorrer el Gran Vestíbulo, la tienda LA Phil Store y subir al Blue Ribbon Garden (fuente de porcelana en forma de rosa y arquitectura de Frank Gehry).",
   tip:"La guía de arquitectura para leer en el lugar está en «Útil › Guía del Disney Hall».",dur:"1 h"},
  {h:"18:15",m:1095,n:"Regreso a Santa Mónica y cena",ic:"car",la:34.0076,lo:-118.4896,q:"Sandbourne Santa Monica 1740 Ocean Ave",dir:1,
   t:"18:15 – 19:00: Regreso por autopista I-10 Oeste a Santa Mónica y cena.",dur:"45 min"}]},
 {f:"2027-02-08",c:"Los Ángeles",t:"Devolución del auto y embarque",w:"Long Beach y el Voyager of the Seas",st:[
  {h:"08:30",m:510,n:"Desayuno y check-out",ic:"bed",la:34.0076,lo:-118.4896,q:"Sandbourne Santa Monica 1740 Ocean Ave",
   t:"08:30 – 09:30: Desayuno, check-out y carga de maletas en la SUV.",tip:"El check-out del hotel es a las 11:00. Estacionamiento del lunes: USD 14.",dur:"1 h"},
  {h:"09:30",m:570,n:"Manejo a Long Beach",ic:"car",la:33.7676,lo:-118.1901,q:AVIS_LB,dir:1,
   t:"09:30 – 10:30: Manejo por autopista I-405 Sur hacia Avis Downtown Long Beach (249 E Ocean Blvd).",dur:"1 h"},
  {h:"10:30",m:630,n:"Entrega de la SUV y Uber al terminal",ic:"car",la:33.7465,lo:-118.2782,q:TERM,
   t:"10:30 – 11:00: Entrega de la SUV en Avis y traslado en UberXL / Lyft XL (20–25 min por rodeo de puente Vincent Thomas) directo al Los Angeles World Cruise Center (100 Swinford St, San Pedro) para abordar el Voyager of the Seas.",
   tip:"Hora de embarque: por confirmar con la naviera.",dur:"30 min"},
  {h:"16:00",m:960,n:"¡A zarpar! El barco sale de Los Ángeles",ic:"boat",la:33.7465,lo:-118.2782,q:TERM,img:"barco",
   t:"El Voyager of the Seas zarpa a las 16:00 rumbo a Cabo San Lucas, Mazatlán y Puerto Vallarta.",
   tip:"Mira «Útil › Vida a bordo» para los camarotes y todo lo que tiene el barco.",dur:"7 noches"}]},
 {f:"2027-02-09",c:"A bordo",t:"Navegación",w:"Un día entero en el barco",st:[
  {h:"09:00",m:540,n:"Día de navegación",ic:"boat",la:null,lo:null,q:"",img:"promenade",go:"util",gt:"Vida a bordo",
   t:"Un barco de 15 cubiertas con un paseo de tiendas y cafés adentro: pista de patinaje sobre hielo, muro de escalada, toboganes de agua, cancha de básquetbol, minigolf y teatro con shows cada noche.",
   tip:"Casi todo viene incluido en el crucero. Los restaurantes de especialidad se pagan aparte.",dur:"Todo el día"}]},
 {f:"2027-02-10",c:"Cabo San Lucas",t:"Cabo San Lucas",w:"En puerto de 12:30 a 20:00 · todos a bordo hacia las 19:30",st:[
  {h:"12:30",m:750,n:"Llegada a Cabo San Lucas",ic:"boat",la:22.8820,lo:-109.9100,q:"Marina Cabo San Lucas",
   t:"El barco llega a las 12:30 y zarpa a las 20:00.",tip:"Todos a bordo hacia las 19:30 (normalmente 30 minutos antes de zarpar). La hora exacta sale en el programa diario del barco: revísenla antes de bajar. En Cabo se baja y se vuelve en lancha (tender), así que dejen margen.",dur:""},
  {h:"13:00",m:780,n:"El Arco",ic:"walk",la:22.8747,lo:-109.8913,q:"El Arco Cabo San Lucas",img:"cabo",
   t:"La roca donde se juntan el mar de Cortés y el Pacífico, en la punta de la península. Se ve de cerca en un paseo corto en lancha desde la marina.",dur:"1 h 30 min"},
  {h:"19:00",m:1140,n:"Vuelta al barco",ic:"sos",la:22.8820,lo:-109.9100,q:"Marina Cabo San Lucas",vuelta:1,
   t:"A las 19:00, vuelta al barco: tomen la lancha de regreso con tiempo. Todos a bordo hacia las 19:30; la hora exacta sale en el programa diario.",dur:""},
  {h:"20:00",m:1200,n:"El barco zarpa",ic:"boat",la:null,lo:null,q:"",t:"El Voyager of the Seas sale de Cabo San Lucas a las 20:00 rumbo a Mazatlán.",dur:""}]},
 {f:"2027-02-11",c:"Mazatlán",t:"Mazatlán",w:"En puerto de 08:00 a 18:00 · todos a bordo hacia las 17:30",st:[
  {h:"08:00",m:480,n:"Llegada a Mazatlán",ic:"boat",la:23.1800,lo:-106.4200,q:"Terminal de cruceros Mazatlán",
   t:"El barco llega a las 08:00 y zarpa a las 18:00.",tip:"Todos a bordo hacia las 17:30 (normalmente 30 minutos antes de zarpar). La hora exacta sale en el programa diario del barco: revísenla antes de bajar.",dur:""},
  {h:"09:30",m:570,n:"El centro histórico",ic:"walk",la:23.1990,lo:-106.4220,q:"Centro Histórico Mazatlán",img:"mazatlan",
   t:"Casonas de colores, balcones con flores y plazas para caminar. Después, el malecón frente al mar.",dur:"2 h"},
  {h:"11:30",m:690,n:"La Catedral",ic:"church",la:23.1987,lo:-106.4234,q:"Catedral Basílica de la Inmaculada Concepción Mazatlán",
   t:"Por fuera, dos torres amarillas; por dentro, columnas, lámparas y un altar que brilla.",dur:"30 min"},
  {h:"17:00",m:1020,n:"Vuelta al barco",ic:"sos",la:23.1800,lo:-106.4200,q:"Terminal de cruceros Mazatlán",vuelta:1,
   t:"A las 17:00, vuelta al barco. Todos a bordo hacia las 17:30; la hora exacta sale en el programa diario.",dur:""},
  {h:"18:00",m:1080,n:"El barco zarpa",ic:"boat",la:null,lo:null,q:"",t:"El Voyager of the Seas sale de Mazatlán a las 18:00 rumbo a Puerto Vallarta.",dur:""}]},
 {f:"2027-02-12",c:"Puerto Vallarta",t:"Puerto Vallarta",w:"En puerto de 08:00 a 18:00 · todos a bordo hacia las 17:30",st:[
  {h:"08:00",m:480,n:"Llegada a Puerto Vallarta",ic:"boat",la:20.6530,lo:-105.2440,q:"Terminal Marítima Puerto Vallarta",
   t:"El barco llega a las 08:00 y zarpa a las 18:00.",tip:"Todos a bordo hacia las 17:30 (normalmente 30 minutos antes de zarpar). La hora exacta sale en el programa diario del barco: revísenla antes de bajar.",dur:""},
  {h:"10:00",m:600,n:"Los Arcos del Malecón",ic:"walk",la:20.6106,lo:-105.2335,q:"Los Arcos del Malecón Puerto Vallarta",img:"vallarta",
   t:"El símbolo de Vallarta, en un malecón lleno de esculturas frente a la bahía de Banderas.",dur:"2 h"},
  {h:"17:00",m:1020,n:"Vuelta al barco",ic:"sos",la:20.6530,lo:-105.2440,q:"Terminal Marítima Puerto Vallarta",vuelta:1,
   t:"A las 17:00, vuelta al barco. Todos a bordo hacia las 17:30; la hora exacta sale en el programa diario. El barco zarpa a las 18:00.",dur:""},
  {h:"17:30",m:1050,n:"La bahía de Banderas",ic:"boat",la:20.6500,lo:-105.2600,q:"Bahía de Banderas",img:"bahia",
   t:"Una de las bahías más grandes de México. Para despedirse desde la cubierta del barco.",dur:"30 min"}]},
 {f:"2027-02-13",c:"A bordo",t:"Navegación",w:"De vuelta hacia California",st:[
  {h:"09:00",m:540,n:"Día de navegación",ic:"boat",la:null,lo:null,q:"",img:"promenade",go:"util",gt:"Vida a bordo",
   t:"Otro día entero a bordo: patinaje sobre hielo, muro de escalada, toboganes, básquetbol, minigolf y el teatro en la noche.",dur:"Todo el día"}]},
 {f:"2027-02-14",c:"A bordo",t:"¡Feliz cumple, Laura!",w:"Un cumpleaños en alta mar",st:[
  {h:"09:00",m:540,n:"¡Feliz cumple, Laura!",ic:"heart",la:null,lo:null,q:"",
   t:"Un cumpleaños navegando de vuelta a California.",tip:"Si quieren, se le pide a la naviera una sorpresa para ese día.",dur:"Todo el día"},
  {h:"20:00",m:1200,n:"Última noche a bordo",ic:"case",la:null,lo:null,q:"",
   t:"Preparen las maletas: el barco llega a Los Ángeles mañana a las 07:00.",dur:""}]},
 {f:"2027-02-15",c:"Los Ángeles",t:"Llegada a Los Ángeles y vuelo a casa",w:"Traslado privado al aeropuerto",st:[
  {h:"07:00",m:420,n:"El barco llega a Los Ángeles",ic:"boat",la:33.7465,lo:-118.2782,q:TERM,
   t:"El barco llega a Los Ángeles a las 07:00 y un traslado privado los lleva al aeropuerto.",dur:""},
  {h:"09:00",m:540,n:"Traslado privado al aeropuerto",ic:"car",la:33.9416,lo:-118.4085,q:"LAX Tom Bradley International Terminal",
   t:"Traslado privado del terminal de cruceros directo al aeropuerto de Los Ángeles.",dur:"45 min"},
  {h:"13:55",m:835,n:"Vuelo LA 603 a Santiago",ic:"plane",la:33.9416,lo:-118.4085,q:"Los Angeles International Airport",
   t:"Vuelo directo de LATAM, 10 h 40 min. Aterrizan en Santiago el martes 16 a las 05:35.",
   tip:"Asientos 17F, 17H, 17J y 17K (reserva IPNVJX). Carlos va en el mismo vuelo con su propia reserva, INJSCO (asiento por elegir).",dur:"10 h 40 min"}]}];
/* rincones: nombre, nota, ciudad, lat, lon, búsqueda */
const RN=[
 ["Cactus Garden del Getty","En la terraza sur, con vista directa al océano Pacífico y al centro de Los Ángeles.","Los Ángeles",34.0770,-118.4746,"Getty Center Cactus Garden"],
 ["Central Garden del Getty","El laberinto flotante de azaleas.","Los Ángeles",34.0775,-118.4748,"Getty Center Central Garden"],
 ["«A Rose for Lilly»","En el Blue Ribbon Garden del Disney Hall: una fuente con forma de flor hecha con miles de fragmentos de porcelana azul y blanca de Delft.","Los Ángeles",34.0558,-118.2495,"Blue Ribbon Garden Walt Disney Concert Hall"],
 ["Walk of Style","En Rodeo Drive: placas dedicadas a íconos de la moda.","Los Ángeles",34.0690,-118.4030,"Rodeo Drive Walk of Style"],
 ["Fin de la Ruta 66","En el Muelle de Santa Mónica.","Los Ángeles",34.0098,-118.4966,"Route 66 End of the Trail Santa Monica Pier"]];
const LLUVIA=[["art","El <b>Getty Center</b> tiene mucho bajo techo: se puede pasar más tiempo en las salas y menos en los jardines."],["art","El <b>Gran Vestíbulo del Disney Hall</b> y la tienda LA Phil Store son bajo techo."],["boat","A bordo: el paseo de tiendas y cafés y el teatro, con shows cada noche."]];
/* comer: nombre, tipo, precio, nota, búsqueda, zona, lat, lon, ciudad */
const RT={sg:["Sin gluten seguro","food","comer/pedir.png"],pan:["Pan y desayunos sin gluten","cake","comer/dulces.png"]};
const R=[
 ["Erin McKenna's Bakery","pan","$","100% libre de gluten: ideal para comprar pan, muffins, sándwiches o pastelería segura para el desayuno del sábado y domingo.","Erin McKenna's Bakery 1415 Montana Ave Santa Monica","1415 Montana Ave",34.0356,-118.4997,"Los Ángeles"],
 ["Marelle","sg","$$","En el mismo hotel Sandbourne: sirve platos a la carta sin gluten (huevos, omelettes, fruta), pidiendo preparación en sartén limpia.","Marelle Sandbourne Santa Monica","Hotel Sandbourne",34.0076,-118.4896,"Los Ángeles"],
 ["True Food Kitchen","sg","$$","395 Santa Monica Place, a 5 min caminando del hotel. Muy confiable para celíacos; tienen menú certificado sin gluten, cocinan en áreas separadas si avisas «celiac allergy» y queda justo en el centro comercial al lado del muelle.","True Food Kitchen 395 Santa Monica Place","Santa Monica Place",34.0136,-118.4943,"Los Ángeles"],
 ["Garden Terrace Cafe (Getty)","sg","$","En el Garden Terrace Cafe y los carros de café del museo siempre tienen opciones envasadas certificadas sin gluten (snacks, ensaladas selladas y frutas), lo que evita riesgos si les da hambre antes de bajar a Beverly Hills.","Getty Center Garden Terrace Cafe","Getty Center",34.0777,-118.4743,"Los Ángeles"],
 ["Kreation Organic Kafe","sg","$$","9609 S Santa Monica Blvd, Beverly Hills. Muy cerca de Rodeo Drive; casi toda su carta (omelettes, wraps sin gluten, bowls y jugos) es apta y tienen protocolos claros para celíacos.","Kreation Organic 9609 S Santa Monica Blvd Beverly Hills","Beverly Hills",34.0688,-118.4053,"Los Ángeles"],
 ["Urth Caffé Beverly Hills","sg","$$","267 S Beverly Dr. Muy popular para almorzar; ofrece pan sin gluten, ensaladas, platos calientes y postres sin gluten (hay que especificar alergia celíaca al ordenar en caja).","Urth Caffé 267 S Beverly Dr Beverly Hills","Beverly Hills",34.0632,-118.3984,"Los Ángeles"]];
const PLATOS=[["food","En Los Ángeles hay muy buena cultura sin gluten, pero conviene distinguir entre locales <b>100% libres de gluten</b> (cero contaminación cruzada) y restaurantes con <b>protocolos estrictos</b>.","Los Ángeles"]];
const TAREAS=[
 ["esta","Tramitar la ESTA de los cinco (el permiso para entrar a EE. UU.) en esta.cbp.dhs.gov. Quien tenga visa de EE. UU. vigente no la necesita.","Cuanto antes · mínimo 72 h antes del vuelo"],
 ["getty","Reservar la entrada gratis al Getty Center para el domingo 7 a las 10:00, en getty.edu.","Unas semanas antes"],
 ["sg","Avisar a Royal Caribbean que viajan con comida sin gluten (en el check-in en línea del crucero o con su asesora).","Antes del embarque, lun 8"],
 ["rcl","Check-in en línea del crucero en la app Royal Caribbean. Ahí también se elige la hora de llegada al terminal.","Antes del embarque, lun 8"],
 ["latam","Check-in en línea de LATAM y tarjetas de embarque en el celular. Reserva IPNVJX (Carlos: INJSCO), en latamairlines.com o en la app LATAM.","Se abre 48 h antes · desde el miércoles 3"],
 ["seguro","Guardar en el celular el voucher y el WhatsApp del seguro de viaje (llegan la próxima semana).","Antes de salir"],
 ["pasaporte","Pasaportes de los cinco, vigentes.","Antes de salir"],
 ["licencia","Licencia de conducir y tarjeta de crédito de quien maneje la SUV.","Antes de salir"],
 ["app","Abrir esta app una vez con internet para que quede todo guardado.","Antes de salir"]];
/* la maleta: lista para ir marcando al empacar (la del bolso de mano es de Catalina) */
const MALETA=[
 ["En el bolso de mano",[
  ["muda","Muda completa de ropa fresca y ligera (polera, pantalón cómodo o short, ropa interior y calcetines)"],
  ["bano","Traje de baño y sandalias/chalas para la piscina y el sauna al llegar"],
  ["aseo","Kit de aseo tamaño viaje (líquidos de máx. 100 ml en bolsa transparente)"],
  ["snacks","Snacks seguros sin gluten para el vuelo y la espera"],
  ["cargador","Cargadores y adaptador de corriente tipo A/B (sirve en EE. UU., México y el barco)"],
  ["abrigo","Algo abrigado: en febrero las mañanas en Los Ángeles son frescas (12–15 °C)"],
  ["remedios","Remedios de cada uno"]]],
 ["En la maleta",[
  ["capas","Ropa en capas para Los Ángeles (mañanas de 12–15 °C, mediodía de 18–21 °C)"],
  ["verano","Ropa de verano para México y la cubierta del barco (unos 25–28 °C)"],
  ["sol","Protector solar, gorro y lentes de sol"],
  ["elegante","Una tenida más elegante para las noches especiales a bordo"],
  ["zapatillas","Zapatillas cómodas para caminar en los puertos"],
  ["snacks2","Snacks sin gluten para los días de puerto"]]]];
const TREN=[["car","<b>SUV Premium</b>: Ford Expedition Max o similar. 7 asientos, 4 puertas, 3 maletas grandes y 4 chicas, automática, aire acondicionado y cámara de retroceso."],["pin","<b>Retiro</b>: Avis del aeropuerto LAX, el sábado 6 al llegar."],["pin","<b>Entrega</b>: Avis Downtown Long Beach (249 E Ocean Blvd), el lunes 8 por la mañana."],["ticket","<b>En Santa Mónica</b>: Civic Center Parking Structure (333 Civic Center Dr, a 3 min a pie del hotel). USD 5 por día sábado y domingo, USD 14 el lunes. Solo tarjeta; dejar la SUV sin bolsos ni maletas a la vista."],["info","<b>Estacionamientos del domingo</b>: Getty USD 25 · Beverly Hills, 241 N. Cañon Dr, 2 horas gratis · Hollywood, Ovation Hollywood · Disney Hall, subsuelo por 2nd St, USD 10."]];
/* ---- módulos de vacaciones ---- */
/* «Tus vuelos» en la portada: códigos de reserva, check-in y estado en vivo desde 8 h antes (Apps Script «Estado de vuelos», AeroDataBox) */
const VUELOS_VIVO={api:"https://script.google.com/macros/s/AKfycbzPt457cM2dqgFFR-G2q6p-ozQXOvo0ZsQ-aPd-zTQs0mHWwtrQZakzOJCvnpoyWDhy/exec",
 checkin:"https://www.latamairlines.com/cl/es/check-in",res:"Reserva IPNVJX · Carlos: INJSCO",lista:[
 {n:"LA602",num:"LA 602",d:"2027-02-05",dep:"2027-02-05T23:55:00-03:00",arr:"2027-02-06T06:15:00-08:00",dia:"vie 5 feb",de:"Santiago",a:"Los Ángeles",ca:"SCL",cb:"LAX",h1:"23:55",h2:"06:15 (sáb 6)",as:"Asientos 14D, 14H, 14J y 14K · Carlos: por elegir"},
 {n:"LA603",num:"LA 603",d:"2027-02-15",dep:"2027-02-15T13:55:00-08:00",arr:"2027-02-16T05:35:00-03:00",dia:"lun 15 feb",de:"Los Ángeles",a:"Santiago",ca:"LAX",cb:"SCL",h1:"13:55",h2:"05:35 (mar 16)",as:"Asientos 17F, 17H, 17J y 17K · Carlos: por elegir"}]};
const TRAYECTOS=[
 {f:"2027-02-05",de:"Santiago",a:"Los Ángeles",cod:["SCL","LAX"],tipo:"avion",sale:"23:55",llega:"06:15 (sáb 6)",num:"LA 602",live:"LAN602",emp:"LATAM",dur:"11 h 20 min",tip:"Asientos 14D, 14H, 14J y 14K (reserva IPNVJX). Carlos va en el mismo vuelo con su propia reserva, INJSCO (asiento por elegir). Tarifa Economy Light."},
 {f:"2027-02-06",de:"LAX",a:"Santa Mónica",tipo:"coche",sale:"08:30",emp:"SUV de Avis",dur:"unos 30 min"},
 {f:"2027-02-08",de:"Santa Mónica",a:"Long Beach",tipo:"coche",sale:"09:30",est:"I-405 Sur hasta Avis Downtown Long Beach",dur:"1 h"},
 {f:"2027-02-08",de:"Long Beach",a:"Terminal de cruceros",tipo:"coche",sale:"10:30",emp:"UberXL / Lyft XL",dur:"20–25 min",tip:"Por el rodeo del puente Vincent Thomas, hasta el Los Angeles World Cruise Center (100 Swinford St, San Pedro)."},
 {f:"2027-02-08",de:"Los Ángeles",a:"Crucero por México",tipo:"barco",sale:"16:00",num:"Voyager of the Seas",emp:"Royal Caribbean",dur:"7 noches",tip:"Hora de embarque: por confirmar con la naviera."},
 {f:"2027-02-15",de:"Crucero",a:"Los Ángeles",tipo:"barco",llega:"07:00",emp:"Royal Caribbean"},
 {f:"2027-02-15",de:"Terminal de cruceros",a:"Aeropuerto LAX",tipo:"coche",emp:"Traslado privado",tip:"Del terminal de cruceros directo al aeropuerto."},
 {f:"2027-02-15",de:"Los Ángeles",a:"Santiago",cod:["LAX","SCL"],tipo:"avion",sale:"13:55",llega:"05:35 (mar 16)",num:"LA 603",live:"LAN603",emp:"LATAM",dur:"10 h 40 min",tip:"Asientos 17F, 17H, 17J y 17K (reserva IPNVJX). Carlos va en el mismo vuelo con su propia reserva, INJSCO (asiento por elegir)."}];
const RESERVAS={grupos:{vuelo:["Vuelos","plane"],aloj:["Hotel y crucero","bed"],auto:["Auto","car"],ent:["Entradas","ticket"]},lista:[
 ["vu-ida","vuelo","LA 602 Santiago → Los Ángeles · vie 5","Reserva IPNVJX · Carlos: INJSCO",""],
 ["vu-vue","vuelo","LA 603 Los Ángeles → Santiago · lun 15","Reserva IPNVJX · Carlos: INJSCO",""],
 ["ho-sbn","aloj","Sandbourne Santa Monica · 6–8 feb","Dos habitaciones, sin desayuno",""],
 ["cr-voy","aloj","Voyager of the Seas · 8–15 feb","Camarote vista al mar (cat. YO) y camarote espacioso (cat. 3M, cubierta 8)",""],
 ["au-avs","auto","SUV Avis · 6–8 feb","Retiro LAX, entrega Long Beach",""],
 ["en-get","ent","Getty Center · dom 7, 10:00","Entrada gratis con reserva previa","https://www.getty.edu/visit/center/"]]};
const GASTOS={presupuesto:0,moneda:"USD",nota:"Lo que gastan aparte del paquete: comidas, estacionamientos, Uber y paseos en los puertos."};
const MONEDAS={lista:[["USD","Dólar"],["CLP","Peso chileno"],["MXN","Peso mexicano"]],tasas:{USD:1,CLP:1023,MXN:17.5},rapidos:[5,10,25,50,100]};
const EMERGENCIAS=[
 ["911","Emergencias en EE. UU. y México","Policía, ambulancia y bomberos."],
 ["+56 9 7376 4358","Catalina Rozas","Su asesora de viaje","+56973764358"]];
const EMERG_NOTA="Los teléfonos del seguro de viaje se suman aquí cuando lleguen los vouchers nuevos.";
/* cajas propias de «Útil» */
const UTIL_EXTRA=[
 ["u-inst","Instalar la app","phone",`<p class="note" style="margin-bottom:10px">Instalada en la pantalla de inicio se abre como una app y funciona sin internet.</p><div class="acts"><button class="btn" type="button" onclick="aszInst()">Ver cómo instalarla</button></div>`],
 ["u-seg","Seguro de viaje","sos",`<p class="note" style="margin-bottom:8px"><b>Los seguros de viaje se están emitiendo de nuevo.</b> Los vouchers nuevos, con sus números y teléfonos, quedan aquí la próxima semana.</p>
  <ul class="list"><li>{{ic:info}}<span>Mientras tanto, cualquier duda se la pueden hacer a Catalina por WhatsApp.</span></li></ul>`],
 ["u-bordo","Vida a bordo","boat",`<img src="fotos/promenade.jpg" alt="" style="width:100%;border-radius:6px;margin-bottom:10px" onerror="this.remove()">
  <p class="note" style="margin-bottom:8px"><b>Voyager of the Seas</b>, Royal Caribbean · «7 Night Cabo, Vallarta & Mazatlan» · del 8 al 15 de febrero.</p>
  <ul class="list"><li>{{ic:boat}}<span>Un barco de 15 cubiertas con un paseo de tiendas y cafés adentro: pista de patinaje sobre hielo, muro de escalada, toboganes de agua, cancha de básquetbol, minigolf y teatro con shows cada noche.</span></li>
  <li>{{ic:check}}<span>Casi todo viene incluido en el crucero. Los restaurantes de especialidad se pagan aparte.</span></li>
  <li>{{ic:bed}}<span><b>Camarote con vista al mar</b> (cat. YO, 14,86 m²): cama Royal King que se puede convertir en dos individuales.</span></li>
  <li>{{ic:bed}}<span><b>Camarote espacioso con vista al mar</b> (cat. 3M, cubierta 8, 19,6 m²): cama Royal King y sofá cama doble.</span></li></ul>
  <p class="note" style="margin-top:10px">Lun 8 Los Ángeles, zarpa 16:00 · Mar 9 navegación · Mié 10 Cabo San Lucas 12:30–20:00 · Jue 11 Mazatlán 08:00–18:00 · Vie 12 Puerto Vallarta 08:00–18:00 · Sáb 13 y dom 14 navegación · Lun 15 Los Ángeles, llega 07:00.</p>`],
 ["u-hotel","Su hotel en Santa Mónica","bed",`<img src="fotos/hotel.jpg" alt="" style="width:100%;border-radius:6px;margin-bottom:10px" onerror="this.remove()">
  <p class="note" style="margin-bottom:8px"><b>Sandbourne Santa Monica, Autograph Collection</b> · 1740 Ocean Ave · check-in 15:00–16:00 · check-out 11:00.</p>
  <ul class="list"><li>{{ic:drop}}<span><b>Piscina exterior climatizada</b>: está temperada durante todo el año y abre desde las 8:00 hasta el atardecer. Es un espacio boutique y tranquilo, rodeado de reposeras y cabañas, con salida directa hacia la arena.</span></li>
  <li>{{ic:cloud}}<span><b>Sauna y baño de vapor</b>: en la zona de bienestar y vestuarios del gimnasio, incluidos en la tarifa diaria (destination fee). Muy útiles para entrar en calor después de nadar o tras el vuelo desde Chile.</span></li>
  <li>{{ic:info}}<span>En invierno, hasta fines de abril, el bar en la piscina puede estar cerrado; la piscina, las toallas, las reposeras y el sauna siguen funcionando.</span></li></ul>
  <div class="acts" style="margin-top:10px"><a class="btn ghost" href="${map("Sandbourne Santa Monica 1740 Ocean Ave")}" target="_blank" rel="noopener">Ver en Google Maps</a></div>`],
 ["u-guia","Guía del Disney Hall","art",`<p class="note" style="margin-bottom:10px">Para leer o escuchar en el lugar (con «Leer en voz alta» del teléfono y audífonos) mientras caminan por el edificio.</p>
  <details class="gd" open><summary><b>1. El origen y el regalo de Lillian Disney</b></summary><p>Estás frente a una de las obras maestras de la arquitectura contemporánea, diseñada por Frank Gehry e inaugurada en octubre de 2003. El proyecto nació en 1987 gracias a una donación inicial de 50 millones de dólares de Lillian Disney, viuda de Walt Disney, quien quiso regalarle a la ciudad de Los Ángeles un espacio público abierto a la música y a la comunidad, alejado de los edificios cerrados y solemnes tradicionales.</p></details>
  <details class="gd"><summary><b>2. Las velas de acero inoxidable (exterior)</b></summary><p>Gehry —un apasionado de la navegación a vela— diseñó el exterior como un barco con sus velas desplegadas al viento. El edificio está cubierto por más de 6.000 paneles curvos de acero inoxidable, cada uno con una forma única. Para calcular y fabricar estas curvas imposibles sin errores, el estudio de Gehry utilizó CATIA, un software diseñado originalmente para la industria aeroespacial francesa.</p><p><b>Curiosidad:</b> al inaugurarse en 2003, algunas placas muy pulidas reflejaban tanto el sol de California que calentaban las veredas hasta los 60 °C y encandilaban a los vecinos de enfrente; en 2005 tuvieron que lijar suavemente esos paneles para darles el acabado mate sedoso que ves hoy.</p></details>
  <details class="gd"><summary><b>3. El Gran Vestíbulo: la «sala de estar» de Los Ángeles</b></summary><p>Al entrar al Grand Lobby, nota que no hay líneas rectas ni rincones oscuros. Gehry lo concibió como la «sala de estar de la ciudad», llena de luz natural. Las enormes columnas que sostienen el techo tienen formas orgánicas que imitan troncos de árboles y están revestidas en abeto de Douglas (Douglas fir), la misma madera elegida por el ingeniero acústico Yasuhisa Toyota para que el interior del auditorio resuene como estar dentro de un violonchelo o un violín.</p></details>
  <details class="gd"><summary><b>4. Los jardines secretos y «Una rosa para Lillian»</b></summary><p>Al subir por las escaleras exteriores hacia el tercer nivel llegas al Blue Ribbon Garden, un parque público suspendido entre las paredes metálicas con vistas al centro de Los Ángeles. En el centro verás una fuente con forma de flor llamada «A Rose for Lilly» (Una rosa para Lilly), construida con miles de fragmentos rotos de porcelana azul y blanca de Delft. Es un homenaje directo a Lillian Disney, cuyas flores favoritas eran las rosas y quien coleccionaba este tipo de porcelana. Además, este es el rincón favorito de Frank Gehry para caminar entre las curvas de acero.</p></details>`],
 ["u-getty","El Getty con adolescentes","art",`<p class="note" style="margin-bottom:8px">Aunque es un museo de arte clásico, The Getty Center resulta muy atractivo para adolescentes porque funciona más como un complejo arquitectónico futurista con miradores, jardines y espacios fotogénicos que como un museo tradicional encerrado.</p>
  <ul class="list"><li>{{ic:train}}<span><b>El viaje en tranvía elevado.</b> Desde el estacionamiento suben a la cima de la colina en un tren eléctrico blanco sin conductor, con vistas a la autopista I-405 y las montañas de Santa Mónica.</span></li>
  <li>{{ic:heart}}<span><b>Spots de fotos.</b> Edificios blancos de piedra travertina (Richard Meier), pasarelas suspendidas y espejos de agua. Imperdibles: el Cactus Garden y el laberinto de azaleas del Central Garden.</span></li>
  <li>{{ic:art}}<span><b>Obras famosas sin aburrirse.</b> Pueden ir directo a <i>Los lirios</i> (Irises) de Van Gogh o a pinturas de Monet y Rembrandt.</span></li>
  <li>{{ic:list}}<span><b>Audioguías.</b> La app gratuita GettyGuide (con Wi-Fi gratis en todo el recinto) tiene recorridos cortos, como «Demonios, ángeles y monstruos».</span></li>
  <li>{{ic:cart}}<span><b>La tienda.</b> The Getty Museum Store: libros de arte gráfico, pósteres, ropa y objetos de diseño.</span></li></ul>`],
 ["u-cred","Créditos de las fotos","info",`<p class="note">Hotel: del alojamiento. Barco: Royal Caribbean. Lugares: Wikimedia Commons, Getty Center (Robert F. Tobler, CC BY-SA 4.0), Voyager of the Seas (0-0t, CC BY-SA 3.0), El Arco (Comisión Mexicana de Filmaciones, CC BY-SA 2.0), Mazatlán (Dennis Sylvester Hurd, dominio público), Los Arcos (Mtmontenegro, CC BY-SA 4.0), Bahía de Banderas (Another Believer, CC BY-SA 4.0).</p>`]];
/* ---- funciones del pedido de Catalina (3 dic) ---- */
/* un día especial: ese día la portada amanece con un saludo */
const ESPECIAL=[{f:"2027-02-14",t:"¡Feliz cumple, Laura!",s:"Un cumpleaños en alta mar"}];
/* dos relojes: la hora del lugar y la de Santiago */
const RELOJ={casa:"Santiago",tzCasa:"America/Santiago"};
/* lo que se paga ese día aparte del paquete (USD aprox.; sin contar comidas ni compras) */
const COSTOS={
 "2027-02-06":[["Estacionamiento Civic Center (sábado)",5]],
 "2027-02-07":[["Estacionamiento del Getty Center",25],["Estacionamiento en Beverly Hills (241 N. Cañon Dr, las primeras 2 horas)",0],["Estacionamiento en Ovation Hollywood","según la tarifa del lugar"],["Estacionamiento del Disney Hall (subsuelo por 2nd St)",10],["Estacionamiento Civic Center (domingo)",5]],
 "2027-02-08":[["Estacionamiento Civic Center (lunes)",14],["UberXL / Lyft XL de Long Beach al terminal","el precio sale en la app al pedirlo"]],
 "2027-02-10":[["Lancha al Arco desde la marina","se paga allá"]]};
/* lugares secretos: un rincón sorpresa que se abre solo el día que toca */
const SECRETOS={
 "2027-02-06":["Inspiration Point, en Palisades Park","Un mirador sobre el acantilado, al final de Montana Ave y a pasos de Erin McKenna's: se ve toda la bahía de Santa Mónica. Al atardecer, el sol cae al mar.",34.0306,-118.5025,"Inspiration Point Palisades Park Santa Monica"],
 "2027-02-07":["El letrero de Hollywood desde Ovation","Suban a las terrazas de Ovation Hollywood, donde estacionan: desde el gran arco se ve el letrero de Hollywood en el cerro.",34.1017,-118.3389,"Ovation Hollywood Babylon Court"],
 "2027-02-08":["La despedida desde la cubierta más alta","Al zarpar, a las 16:00, suban a la cubierta de arriba: se ve todo el puerto de Los Ángeles quedando atrás.",null,null,""],
 "2027-02-09":["La capilla del cielo","Arriba de todo, en la cubierta 15, está la Skylight Chapel: una capilla con ventanales al mar. Casi nadie sube.",null,null,""],
 "2027-02-10":["Playa del Amor y Playa del Divorcio","Junto al Arco hay dos playas espalda con espalda: una mira al mar de Cortés, tranquilo, y la otra al Pacífico, bravo. Pídanle al lanchero que se acerque.",22.8778,-109.8934,"Playa del Amor Cabo San Lucas"],
 "2027-02-11":["Los clavadistas de Olas Altas","En el Paseo Olas Altas, junto al malecón, unos clavadistas se lanzan al mar desde una roca alta. Se acostumbra dejarles una propina.",23.1996,-106.4290,"El Clavadista Mazatlán"],
 "2027-02-12":["La isla del río Cuale","Una isla en medio del río, a pasos del malecón: puentes colgantes, árboles grandes y puestos de artesanía.",20.6057,-105.2353,"Isla Río Cuale Puerto Vallarta"],
 "2027-02-13":["El show sobre hielo","En Studio B, la pista de patinaje del barco, hay un espectáculo sobre hielo. Resérvenlo en la app del barco: se llena.",null,null,""],
 "2027-02-14":["Una sorpresa en el comedor","Avisen en el comedor que es el cumpleaños de Laura: suelen traer un postre con vela y cantarle. Pidan que sea sin gluten si hace falta.",null,null,""],
 "2027-02-15":["La llegada al amanecer","El barco entra al puerto de Los Ángeles hacia las 07:00: salgan a cubierta un rato antes para ver la llegada.",null,null,""]};
/* plan B si llueve: una alternativa bajo techo para cada día */
const LLUVIA_DIA={
 "2027-02-05":"Es el día del vuelo nocturno: no cambia nada.",
 "2027-02-06":"Santa Monica Place, el centro comercial techado junto al muelle (ahí está True Food Kitchen), en vez del paseo largo por la playa.",
 "2027-02-07":"Más tiempo dentro del Getty, en las salas, y menos en Hollywood Boulevard. El Gran Vestíbulo del Disney Hall y la LA Phil Store son bajo techo.",
 "2027-02-08":"El día es en auto y en el terminal: no cambia nada.",
 "2027-02-09":"A bordo todo sigue: el paseo de tiendas y cafés, el teatro y Studio B son bajo techo.",
 "2027-02-10":"Puerto Paraíso, el centro comercial junto a la marina, en vez de la lancha al Arco.",
 "2027-02-11":"El Teatro Ángela Peralta y el Museo Arqueológico de Mazatlán, en el centro histórico.",
 "2027-02-12":"El mercado del río Cuale, techado, y la Parroquia de Nuestra Señora de Guadalupe.",
 "2027-02-13":"A bordo todo sigue: el paseo de tiendas y cafés, el teatro y Studio B son bajo techo.",
 "2027-02-14":"A bordo todo sigue: el paseo de tiendas y cafés, el teatro y Studio B son bajo techo.",
 "2027-02-15":"Traslado y vuelo: no cambia nada."};
/* audioguías con la voz de Catalina: cuando llegue la grabación, se pone el archivo y ok:true */
const AUDIOS=[{id:"getty",n:"Getty Center",src:"audio/aud-getty.mp3",ok:true,stop:"The Getty Center",pistas:[{t:"Bienvenida al Getty Center",s:0.0},{t:"El viaje en tranvía elevado",s:13.9},{t:"Fotos y arquitectura moderna",s:29.1},{t:"Obras mundialmente famosas",s:54.8},{t:"Fotografía contemporánea",s:68.4},{t:"Audioguías temáticas",s:82.0},{t:"Tiendas con diseño",s:97.1},{t:"Dato clave para su visita",s:111.5}]},{id:"wdch",n:"Walt Disney Concert Hall",src:"audio/aud-wdch.mp3",ok:true,stop:"Walt Disney Concert Hall",pistas:[{t:"El origen y el regalo de Lillian Disney",s:0.0},{t:"Las velas de acero inoxidable",s:30.1},{t:"El Gran Vestíbulo",s:76.9},{t:"Los jardines y Una rosa para Lilly",s:109.6}]}];
/* «¿Cómo les fue?»: aparece el último día desde las 12:00 y después del viaje; se manda por WhatsApp a Catalina */
const OPINION={desde:"2027-02-15",hora:720,wa:"56973764358",quien:"Catalina",usos:["El plan día a día","«Hoy»","El mapa","Comer sin gluten","Las guías","El auto","Vida a bordo","Los puertos","Gastos y conversor","Fotos y video"]};
const AUTO_DIAS=["2027-02-06","2027-02-07","2027-02-08"];   /* días con la SUV */
const RIN_DIAS=["2027-02-06","2027-02-07","2027-02-08"];    /* días con tiempo para los rincones */
return {VUELOS_VIVO,AUTO_DIAS,RIN_DIAS,ESPECIAL,RELOJ,COSTOS,SECRETOS,LLUVIA_DIA,AUDIOS,OPINION,MALETA,APP,STATS,DISENO,ESTILO,PORTADA,T,TRANSPORTE,ANF,CAJA,NOMBRE,BANY,BDN,CIUDADES,DIAS,RN,LLUVIA,RT,R,PLATOS,TAREAS,TREN,TRAYECTOS,RESERVAS,GASTOS,MONEDAS,EMERGENCIAS,EMERG_NOTA,UTIL_EXTRA};
})();
