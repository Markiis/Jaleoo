// Retoma una partida detenida: los relojes siguen donde estaban.
function resumeRoom(r,since){
 const elapsed=Math.max(0,Date.now()-(r.paused??since))
 delete r.paused
 if(r.end)r.end+=elapsed
 if(r.game?.a.end)r.game.a.end+=elapsed
 if(r.extra?.g.since)r.extra.g.since+=elapsed
 // El vídeo se cortó: quien pinchaba vuelve a ponerlo.
 if(r.stage===9&&r.phase==='listenDJ'&&!(r.extra.g.hint>=2)){r.phase=r.extra.g.side==null?'cueDJ':'replyDJ';r.end=r.phase==='cueDJ'?0:Date.now()+40000}
 r.rev++
}
function createEngine(id,mode,{randomInt,randomUUID,addresses,words,panels,auction,library,mimeGroups,program}){
library??=require('./variety')()
const take=library.draw
function distance(guess,answer){
 let row=Array.from({length:answer.length+1},(_,i)=>i)
 for(let i=1;i<=guess.length;i++){
  const next=[i]
  for(let j=1;j<=answer.length;j++)next[j]=Math.min(row[j]+1,next[j-1]+1,row[j-1]+Number(guess[i-1]!==answer[j-1]))
  row=next
 }
 return row[answer.length]
}
// Una errata por cada diez letras, hasta dos. Si se parece igual o más a otro panel («gato» por «pato»), es otra respuesta.
function solves(guess,answer){
 const d=distance(guess,answer)
 if(!d)return true
 if(d>Math.min(2,Math.floor(answer.length/10)))return false
 return !panels.some(p=>{const other=norm(p[1]);return other!==answer&&distance(guess,other)<=d})
}
const norm=s=>s.toUpperCase().normalize('NFC').replace(/[ÁÉÍÓÚÜ]/g,c=>'AEIOUU'['ÁÉÍÓÚÜ'.indexOf(c)]).replace(/[^A-ZÑ]/g,'')
function shuffle(a){
 a=a.slice()
 for(let n=a.length-1;n>0;n--){const i=randomInt(n+1);[a[i],a[n]]=[a[n],a[i]]}
 return a
}
const titles=['Mímica','Giro clave','La Puja','A ojo','Desbloquea','Testigo','Jeroglíficos','La Escalera','El infiltrado']
const clues=`Brújula|Me puedes llevar de excursión|Tengo una aguja|Señalo el norte
Volcán|Puedo dormir siglos|Tengo cráter|Expulso lava
Biblioteca|En mí reina el silencio|Presto sin cobrar|Tengo estantes de libros
Semáforo|Trabajo por turnos de color|Estoy en cruces|El rojo obliga a parar
Espejo|Imito tus movimientos|No guardo imágenes|Reflejo tu cara
Ancla|Trabajo bajo la superficie|Me sujeta una cadena|Detengo un barco
Acordeón|Respiro al tocarme|Tengo un fuelle|Soy un instrumento con botones
Candado|A veces uso números|Protejo una taquilla|Mi arco se abre con llave
Ascensor|Viajo sin salir del edificio|Tengo botones numerados|Subo entre plantas
Pincel|Tengo pelo y mango|Dejo trazos|Me mojan en pintura
Colmena|Soy una casa muy concurrida|Tengo celdas hexagonales|Aquí viven las abejas
Paraguas|Cerrado parezco un bastón|Tengo varillas|Te cubro de la lluvia
Faro|Aviso desde lejos|Vivo en la costa|Guío barcos con luz
Glaciar|Avanzo muy despacio|Puedo formar valles|Soy una masa de hielo
Orquesta|Trabajo con una batuta|Me divido en secciones|Reúno muchos instrumentos
Telescopio|Acerco lo lejano|Uso lentes o espejos|Sirvo para observar planetas
Calendario|Me renuevo cada enero|Marco festivos|Muestro días y meses
Imán|Tengo dos polos|Puedo atraer o repeler|Me pego al hierro
Cremallera|Tengo dientes y no muerdo|Un cursor me recorre|Cierro chaquetas
Molino|El viento puede moverme|Tengo aspas|Convierto grano en harina
Cometa|Puedo tener cola|Vuelo con el viento|Me sujetas con un hilo
Termómetro|Puedo subir sin moverme|Uso grados|Mido la temperatura
Micrófono|Doy voz a un escenario|Me usan en entrevistas|Transformo sonido en señal
Helicóptero|Puedo quedarme quieto en el aire|Uso un rotor|Vuelo con aspas sobre la cabina`.split('\n').map(x=>x.split('|'))
const puzzles=`🦁👑|El rey león
🐀👨‍🍳|Ratatouille
🚢🧊💔|Titanic
🐼🥋|Kung Fu Panda
🏠🎈👴|Up
👦🏠🎄🪤|Solo en casa
🦖🏝️🧬|Parque Jurásico
🐠🔎🌊|Buscando a Nemo
👻🚫|Cazafantasmas
🕷️🧑🏙️|Spider-Man
❄️👭⛄|Frozen
🚗⚡🏁|Cars
🧑‍🚀🚀🌽🪐|Interstellar
🧙‍♂️💍🌋|El señor de los anillos
🐒🌍|El planeta de los simios
🍫🏭🎫|Charlie y la fábrica de chocolate
👽🚲🌕|E.T.
🤖🗑️🌱|WALL-E
🏴‍☠️⚓🌴|Piratas del Caribe
👸👠🕛|Cenicienta
👸🍎🪞7️⃣|Blancanieves
🧜‍♀️🦀🌊|La sirenita
🧞‍♂️🪔🕌|Aladdín
👹🫏👸|Shrek
🐘👂✈️|Dumbo
👦🤥🪵|Pinocho
🦇👨🌃|Batman
🧸🚀🤠|Toy Story
🚗⏰⚡|Regreso al futuro
🦈🏊🌊|Tiburón`.split('\n').map(x=>x.split('|'))
const facts=`Capital de Portugal|Lisboa|Oporto|Faro|Coímbra
El planeta rojo|Marte|Venus|Júpiter|Mercurio
Lados de un hexágono|6|5|7|8
Animal que produce lana habitualmente|Oveja|Gallina|Caballo|Gato
Minutos de dos horas y media|150|120|130|180
Capital de Italia|Roma|Pisa|Venecia|Milán
Un siglo tiene estos años|100|10|50|1000
Océano más extenso|Pacífico|Índico|Atlántico|Ártico
Órgano que bombea la sangre|Corazón|Pulmón|Riñón|Hígado
Cuántos meses tienen 31 días|7|6|5|8
Autor del Quijote|Cervantes|Lorca|Quevedo|Lope de Vega
Río que atraviesa Badajoz|Guadiana|Tajo|Duero|Ebro
Instrumento con 88 teclas en su versión estándar|Piano|Flauta|Violín|Arpa
Resultado de 12 × 8|96|86|98|108
País de Kioto|Japón|China|Corea del Sur|Vietnam
Capital de Argentina|Buenos Aires|Lima|Montevideo|Quito
Pintor del Guernica|Picasso|Dalí|Miró|Goya
Símbolo del oro|Au|Ag|Fe|Hg
Autor de Hamlet|Shakespeare|Dickens|Byron|Poe
Satélite natural de la Tierra|Luna|Europa|Fobos|Titán
País del Taj Mahal|India|Nepal|Pakistán|Bangladés
Capital de Australia|Canberra|Sídney|Melbourne|Perth
Raíz cuadrada de 169|13|12|14|11
Planeta más cercano al Sol|Mercurio|Venus|Marte|Saturno
Quién pintó Las meninas|Velázquez|Murillo|Goya|Rubens
Año del primer alunizaje tripulado|1969|1965|1972|1961
Gas más abundante en la atmósfera terrestre|Nitrógeno|Oxígeno|Argón|Hidrógeno
Número de casillas de un tablero de ajedrez|64|72|81|56
Continente del Kalahari|África|Asia|Oceanía|Europa
Ciudad del Partenón|Atenas|Roma|Estambul|Alejandría
Autor de La metamorfosis|Kafka|Camus|Joyce|Hesse
Capital de Canadá|Ottawa|Toronto|Montreal|Vancouver
Elemento con símbolo K|Potasio|Calcio|Cobre|Carbono
Capital de Islandia|Reikiavik|Oslo|Helsinki|Tórshavn
Planeta de la Gran Mancha Roja|Júpiter|Neptuno|Marte|Saturno
Pintor de La noche estrellada|Van Gogh|Monet|Manet|Degas
Autor de La Odisea según la tradición|Homero|Sófocles|Platón|Virgilio
Instrumento que mide la presión atmosférica|Barómetro|Higrómetro|Anemómetro|Altímetro
Año de la caída del muro de Berlín|1989|1987|1991|1985
Río que atraviesa Budapest|Danubio|Rin|Sena|Volga
Símbolo del tungsteno|W|T|Tu|Tg
Capital de Nueva Zelanda|Wellington|Auckland|Dunedin|Hamilton
Primer elemento de la tabla periódica|Hidrógeno|Helio|Litio|Oxígeno
Autor de Cien años de soledad|García Márquez|Borges|Cortázar|Vargas Llosa
Pico más alto de la península ibérica|Mulhacén|Teide|Aneto|Veleta
Compositor de Las cuatro estaciones|Vivaldi|Bach|Mozart|Chopin
Capital de Noruega|Oslo|Bergen|Estocolmo|Copenhague
Número primo entre estas opciones|97|91|87|93
País donde se encuentra Petra|Jordania|Egipto|Israel|Irán
Número de caras de un dodecaedro|12|20|10|8`.split('\n').map(x=>x.split('|'))
clues.push(...`Buzón|Me visitan en la calle|Tengo una ranura|Recibo cartas
Pulpo|Puedo esconderme cambiando de color|Suelto tinta|Tengo ocho brazos
Bicicleta|Me mantengo en equilibrio al avanzar|Tengo cadena|Me mueven dos pedales
Mochila|Viajo a la espalda|Tengo dos tirantes|Llevo los libros al colegio
Linterna|Trabajo en la oscuridad|Suelo usar pilas|Doy luz desde tu mano
Aguja|Tengo un ojo y no veo|Soy pequeña y afilada|Me atraviesa el hilo para coser
Cebolla|Estoy hecha de capas|Crezco bajo tierra|Al cortarme haces lágrimas
Termo|Conservo lo que me confían|Tengo una pared doble|Mantengo caliente el café
Almohada|Paso casi todo el día quieta|Tengo funda|Apoyas la cabeza en mí al dormir
Sirena|A veces aparezco en cuentos|También aviso de emergencias|Soy mitad mujer y mitad pez
Balón|Puedo tener cámara|Me inflan con aire|Me chutan a portería
Desierto|De noche puedo ser frío|Casi nunca llueve|El Sáhara es uno
Teclado|Tengo muchas filas|Tengo espacio y escape|Sirvo para escribir en el ordenador
Túnel|Suelo tener dos bocas|Atravieso montañas|Por dentro me iluminan los faros
Aspiradora|Hago ruido mientras trabajo|Tengo filtro|Aspiro el polvo del suelo
Tijeras|Tengo dos ojos|Me abro y me cierro|Corto con dos hojas
Cactus|Aguanto mucho sin beber|Almaceno agua|Tengo espinas y vivo en zonas áridas
Canguro|Viajo dando saltos|Soy australiano|Llevo a mi cría en una bolsa
Pez|Respiro sin pulmones en muchos casos|Tengo aletas|Vivo en el agua y tengo branquias
Catedral|Puedo tener vidrieras|Soy un templo|Soy la sede de un obispo
Semilla|Puedo dormir años|Me ayuda la humedad|Al germinar doy una planta
Caracol|Dejo un rastro brillante|Me muevo despacio|Llevo una concha en espiral
Castillo|Suelo dominar el paisaje|Tengo almenas|Soy una fortaleza con torres
Batería|Almaceno energía|También soy un instrumento|Me recargas cuando tu móvil se apaga`.split('\n').map(x=>x.split('|')))
puzzles.push(...`🧙‍♂️⚡🦉🪄|Harry Potter
🏎️💨👮|Fast & Furious
🌪️🏠👠🦁|El mago de Oz
👩‍🚀🚀🌎🛰️|Gravity
🥊🏃‍♂️🏛️|Rocky
🌂👜👩‍👧‍👦|Mary Poppins
🐭🐭🛟|Los rescatadores
🐶⚫⚪💯1️⃣|101 dálmatas
🧑‍🍳🐸👑|Tiana y el sapo
🐝🍯⚖️|Bee Movie
🤠🐍🏺|Indiana Jones
🐒🏙️🦍🏢|King Kong
👦🍫🏃‍♂️🦐|Forrest Gump
🤖🕶️🔙|Terminator
🐟🧠❓🔎|Buscando a Dory
🏹🔥🐦|Los juegos del hambre
💍👰🤵4️⃣⚰️|Cuatro bodas y un funeral
🤫🐑|El silencio de los corderos
👧🐇🕳️🫖|Alicia en el país de las maravillas
👸🌹🦁🏰|La bella y la bestia
🌊🏐🏝️📦|Náufrago
🐲🛡️🧑‍🦰|Cómo entrenar a tu dragón
🐜🦸‍♂️|Ant-Man
🌃🏛️🦖|Noche en el museo
🧊🦣🐿️|Ice Age
👨‍👩‍👧‍👦🦸‍♀️🦸‍♂️🔴|Los Increíbles
🧒🎸💀🌼|Coco
👩‍🦰🏹🐻|Brave
👦👽🌺🏄|Lilo y Stitch
🟦🌳🌌🏹|Avatar`.split('\n').map(x=>x.split('|')))

const moreFacts=`Capital de Francia|París|Lyon|Marsella|Niza
Continente donde se encuentra Chile|América|Asia|Europa|África
Número de patas de una araña|8|6|10|12
Mes que sigue a septiembre|Octubre|Agosto|Noviembre|Febrero
Deporte que utiliza una canasta|Baloncesto|Tenis|Natación|Golf
Animal que relincha|Caballo|Oveja|Gato|Perro
Días de un año bisiesto|366|365|364|367
Figura plana con tres lados|Triángulo|Cuadrado|Pentágono|Círculo
Color que resulta de mezclar pintura azul y amarilla|Verde|Morado|Naranja|Rojo
Instrumento que tiene seis cuerdas en su versión clásica|Guitarra|Trompeta|Flauta|Tambor
Capital de Bélgica|Bruselas|Brujas|Gante|Amberes
Océano que baña la costa oeste de México|Pacífico|Índico|Atlántico|Ártico
Órgano que utilizamos para oír|Oído|Ojo|Lengua|Nariz
Planeta famoso por sus grandes anillos|Saturno|Marte|Venus|Mercurio
Ciudad donde se encuentra la Alhambra|Granada|Córdoba|Málaga|Sevilla
Capital de Grecia|Atenas|Patras|Esparta|Corinto
Animal que fabrica miel|Abeja|Libélula|Mariposa|Mosquito
Número de jugadores por equipo en pista en baloncesto FIBA|5|6|7|9
Estrella más cercana a la Tierra|Sol|Sirio|Vega|Polaris
Qué mide el kilogramo|Masa|Distancia|Tiempo|Temperatura
País de la ciudad de Marrakech|Marruecos|Egipto|Argelia|Túnez
Río que atraviesa Londres|Támesis|Danubio|Ródano|Loira
Elemento con símbolo Na|Sodio|Nitrógeno|Neón|Níquel
Capital de Alemania|Berlín|Hamburgo|Múnich|Bonn
Año en que comenzó la Segunda Guerra Mundial en Europa|1939|1936|1941|1945
Pintor de la Mona Lisa|Leonardo da Vinci|Miguel Ángel|Rafael|Botticelli
Nombre del hueso del muslo|Fémur|Tibia|Radio|Húmero
Autor de El principito|Saint-Exupéry|Julio Verne|Victor Hugo|Molière
País donde se encuentra Machu Picchu|Perú|Ecuador|Chile|Bolivia
Capital de Irlanda|Dublín|Belfast|Cork|Galway
País de la ciudad de Dubrovnik|Croacia|Grecia|Italia|Albania
Elemento con símbolo Cu|Cobre|Calcio|Cobalto|Carbono
Capital de Hungría|Budapest|Bucarest|Bratislava|Praga
Compositor de la Novena Sinfonía con la Oda a la alegría|Beethoven|Bach|Mozart|Haydn
Mar que separa Italia de Croacia|Adriático|Egeo|Negro|Rojo
Autor de La vida es sueño|Calderón de la Barca|Cervantes|Góngora|Quevedo
Capital de Uruguay|Montevideo|Asunción|Salto|Rosario
Punto más alto de España|Teide|Mulhacén|Aneto|Torre Cerredo
Pintor de La persistencia de la memoria|Dalí|Miró|Picasso|Velázquez
Capital de Finlandia|Helsinki|Tampere|Turku|Tallin
País de origen de la moneda llamada forinto|Hungría|Polonia|Rumanía|Serbia
Número de aristas de un cubo|12|6|8|16
Capital de Eslovenia|Liubliana|Bratislava|Zagreb|Belgrado
Quién escribió Rayuela|Julio Cortázar|Mario Vargas Llosa|Isabel Allende|Juan Rulfo
Qué unidad mide la resistencia eléctrica|Ohmio|Amperio|Vatio|Voltio
Capital de Estonia|Tallin|Riga|Vilna|Helsinki
Pintor de El jardín de las delicias|El Bosco|Rubens|Durero|Rembrandt
Qué planeta tiene un satélite llamado Tritón|Neptuno|Marte|Urano|Saturno
Capital de Mongolia|Ulán Bator|Astaná|Taskent|Biskek
Autor de Crimen y castigo|Dostoievski|Tolstói|Chéjov|Gógol`.split('\n').map(x=>x.split('|'))
const bank=typeof ladderBank==='function'?ladderBank():require('./ladder')()
const bonus=[]
for(const line of `¿Qué país tiene como capital a @?|Buenos Aires=Argentina|Montevideo=Uruguay|Asunción=Paraguay|Lima=Perú|Quito=Ecuador|Bogotá=Colombia|Caracas=Venezuela|Brasilia=Brasil|Santiago de Chile=Chile|Ottawa=Canadá|La Habana=Cuba|Managua=Nicaragua|Tegucigalpa=Honduras|San José de Costa Rica=Costa Rica|Kingston=Jamaica|Puerto Príncipe=Haití|Nassau=Bahamas|Paramaribo=Surinam
¿Con qué deporte se asocia a @?|Rafa Nadal=Tenis|Pau Gasol=Baloncesto|Carolina Marín=Bádminton|Fernando Alonso=Automovilismo|Marc Márquez=Motociclismo|Miguel Induráin=Ciclismo|Iker Casillas=Fútbol|Mireia Belmonte=Natación|Javier Fernández, campeón de Europa sobre hielo=Patinaje artístico|Simone Biles=Gimnasia artística|Usain Bolt=Atletismo|Tiger Woods=Golf|Muhammad Ali=Boxeo|Lydia Valentín=Halterofilia|Tony Hawk=Monopatín|Joan Cañellas=Balonmano|Jennifer Pareja=Waterpolo|Sandra Sánchez, campeona de kata=Kárate
¿De qué país es típico el plato llamado @?|paella=España|risotto=Italia|sushi=Japón|ceviche limeño=Perú|taco al pastor=México|moussaka ateniense=Grecia|raclette del Valais=Suiza|bibimbap=Corea del Sur|poutine de Quebec=Canadá|churrasco gaúcho de Porto Alegre=Brasil|pad thai=Tailandia|ratatouille=Francia|baklava de Estambul=Turquía|gulasch de Budapest=Hungría|bacalao a la brasa de Lisboa=Portugal|wiener schnitzel de Viena=Austria|fish and chips londinense=Reino Unido|pato pekinés=China
¿Quién compuso «@»?|Las cuatro estaciones=Vivaldi|La flauta mágica=Mozart|El lago de los cisnes=Chaikovski|Para Elisa=Beethoven|El Mesías=Händel|El barbero de Sevilla=Rossini|Carmen, la ópera ambientada en Sevilla=Bizet|La traviata=Verdi|El bolero estrenado en París en 1928=Ravel|Claro de luna de la Suite bergamasque=Debussy|Concierto de Aranjuez=Joaquín Rodrigo|El amor brujo=Manuel de Falla|El Danubio azul=Johann Strauss hijo|Madama Butterfly=Puccini|La consagración de la primavera=Stravinski|La cabalgata de las valquirias=Wagner|La creación, oratorio de 1798=Haydn|El carnaval de los animales=Saint-Saëns
¿Qué número representa @ en cifras romanas?|IV=4|VI=6|IX=9|XIV=14|XIX=19|XXVII=27|XL=40|XLIV=44|L=50|LX=60|LXXV=75|XC=90|XCIX=99|CD=400|D=500|CM=900|MCMXC=1990|MMXXIV=2024
¿En qué provincia española se encuentra @?|Plasencia=Cáceres|Zafra=Badajoz|Ronda=Málaga|Jerez de la Frontera=Cádiz|Úbeda=Jaén|Dos Hermanas=Sevilla|Motril=Granada|Elche=Alicante|Gandía=Valencia|Benicàssim=Castellón|Cambrils=Tarragona|Figueres=Girona|Ponferrada=León|Aranda de Duero=Burgos|Talavera de la Reina=Toledo|Vigo=Pontevedra|Ferrol=A Coruña|Peñafiel=Valladolid
¿Qué país tiene como capital a @?|Oslo=Noruega|Helsinki=Finlandia|Dublín=Irlanda|Varsovia=Polonia|Estocolmo=Suecia|Copenhague=Dinamarca|Praga=Chequia|Viena=Austria|Zagreb=Croacia|Budapest=Hungría|Sofía=Bulgaria|Atenas=Grecia|Bucarest=Rumanía|Tirana=Albania|Riga=Letonia|Tallin=Estonia|Vilna=Lituania|Bratislava=Eslovaquia|Liubliana=Eslovenia|Reikiavik=Islandia
¿En qué comunidad autónoma se encuentra @?|Cáceres=Extremadura|Huelva=Andalucía|Lugo=Galicia|Tarragona=Cataluña|Burgos=Castilla y León|Teruel=Aragón|Cuenca=Castilla-La Mancha|Castellón=Comunidad Valenciana|Bilbao=País Vasco|Ibiza=Islas Baleares|Lanzarote=Canarias|Gijón=Asturias|Santander=Cantabria|Cartagena=Región de Murcia|Logroño=La Rioja|Pamplona=Navarra|Alcalá de Henares=Comunidad de Madrid
¿Qué elemento químico tiene el símbolo @?|Na=Sodio|K=Potasio|Au=Oro|Ag=Plata|Cu=Cobre|Fe=Hierro|Hg=Mercurio|Pb=Plomo|Sn=Estaño|W=Wolframio|Ca=Calcio|Mg=Magnesio|Si=Silicio|F=Flúor|Ne=Neón|He=Helio|Al=Aluminio|Zn=Zinc|Mn=Manganeso|Co=Cobalto|Pt=Platino|Li=Litio|Ti=Titanio|Cr=Cromo|Ni=Níquel|Pd=Paladio|I=Yodo|S=Azufre|P=Fósforo|U=Uranio
¿Quién escribió «@»?|La casa de Bernarda Alba=Federico García Lorca|Nada=Carmen Laforet|La Regenta=Leopoldo Alas Clarín|El camino=Miguel Delibes|La colmena=Camilo José Cela|Platero y yo=Juan Ramón Jiménez|Niebla=Miguel de Unamuno|Campos de Castilla=Antonio Machado|Fortunata y Jacinta=Benito Pérez Galdós|El árbol de la ciencia=Pío Baroja|Luces de bohemia=Ramón del Valle-Inclán|La sombra del viento=Carlos Ruiz Zafón|La casa de los espíritus=Isabel Allende|Rayuela=Julio Cortázar|Pedro Páramo=Juan Rulfo|Ficciones=Jorge Luis Borges|La ciudad y los perros=Mario Vargas Llosa|Como agua para chocolate=Laura Esquivel|Crónica de una muerte anunciada=Gabriel García Márquez|El nombre de la rosa=Umberto Eco
¿A qué deporte pertenece el término «@» en este contexto?|ippon=Judo|touchdown=Fútbol americano|birdie=Golf|melé=Rugby|home run=Béisbol|triple salto axel=Patinaje artístico sobre hielo|jaque mate=Ajedrez|maillot amarillo del Tour=Ciclismo|pole del Gran Premio de Mónaco=Automovilismo|mate a dos manos en el aro=Baloncesto|penalti desde once metros=Fútbol|volante de plumas sobre la red=Bádminton|nocaut en el cuadrilátero de los pesos pesados=Boxeo|sable en la pista de duelo=Esgrima|gol desde los siete metros en pista de cuarenta metros=Balonmano
¿En qué país se encuentra @?|Petra=Jordania|Angkor Wat=Camboya|Chichén Itzá=México|Machu Picchu=Perú|el monte Fuji=Japón|la torre de Belém=Portugal|la ciudad de Tombuctú=Mali|la ciudad de Samarcanda=Uzbekistán|el Partenón=Grecia|la Gran Esfinge de Guiza=Egipto|el castillo de Neuschwanstein=Alemania|el palacio de Versalles=Francia|el monasterio de El Escorial=España|la ciudad de Pompeya=Italia|el parque nacional de Yellowstone=Estados Unidos|el parque nacional de Banff=Canadá|el salar de Uyuni=Bolivia|la isla de Pascua=Chile|la Gran Barrera de Coral=Australia|la ciudad de Dubrovnik=Croacia
¿Quién pintó «@»?|Las meninas=Velázquez|El tres de mayo en Madrid=Goya|La persistencia de la memoria=Salvador Dalí|El nacimiento de Venus de los Uffizi=Botticelli|La escuela de Atenas=Rafael|Impresión, sol naciente=Claude Monet|La joven de la perla=Vermeer|El grito=Edvard Munch|La noche estrellada=Van Gogh|La ronda de noche=Rembrandt|El jardín de las delicias=El Bosco|La libertad guiando al pueblo=Delacroix|Las dos Fridas=Frida Kahlo|El beso de la Galería Belvedere=Gustav Klimt|El entierro del señor de Orgaz=El Greco
¿En qué ciudad española puedes visitar @?|la Giralda=Sevilla|la Mezquita-Catedral junto al Guadalquivir=Córdoba|el Museo del Prado=Madrid|el Museo Guggenheim junto al Nervión=Bilbao|la Ciudad de las Artes y las Ciencias=Valencia|el acueducto de la plaza del Azoguejo=Segovia|la casa Batlló=Barcelona|la Torre de Hércules=A Coruña|la basílica del Pilar=Zaragoza|la catedral conocida como la Pulchra Leonina=León|la Alcazaba junto al río Guadiana en la capital pacense=Badajoz|el Teatro Romano de la antigua Emerita Augusta=Mérida|la Casa de las Conchas junto a la Clerecía=Salamanca|el castillo de Santa Bárbara en el monte Benacantil=Alicante|el Palacio de la Magdalena=Santander
¿Qué instrumento se utiliza para medir @?|la presión atmosférica=Barómetro|la humedad del aire=Higrómetro|la velocidad del viento=Anemómetro|la cantidad de lluvia=Pluviómetro|la temperatura=Termómetro|la intensidad de corriente eléctrica=Amperímetro|la tensión eléctrica=Voltímetro|la resistencia eléctrica=Ohmímetro|el nivel de sonido=Sonómetro|la iluminancia en lux=Luxómetro|la densidad de un líquido por flotación=Densímetro|la rapidez de giro en revoluciones por minuto=Tacómetro|el tiempo de una carrera=Cronómetro|el ángulo entre dos líneas sobre papel=Transportador|el número de pasos que das=Podómetro
¿Cómo se traduce al español la palabra inglesa «@»?|umbrella=Paraguas|pillow=Almohada|window=Ventana|blanket=Manta|shelf=Estante|ceiling=Techo|carpet=Alfombra|drawer=Cajón|mirror=Espejo|kettle=Hervidor|spoon=Cuchara|fork=Tenedor|knife=Cuchillo|broom=Escoba|towel=Toalla|button=Botón|glove=Guante|scarf=Bufanda|sock=Calcetín|belt=Cinturón|pocket=Bolsillo|suitcase=Maleta|wallet=Cartera|necklace=Collar|earring=Pendiente`.split('\n')){
 const [prompt,...pairs]=line.split('|')
 const answers=pairs.map(pair=>pair.split('=')[1])
 for(const pair of pairs){
  const [key,a]=pair.split('=')
  bonus.push([prompt.replace('@',key),a,...shuffle(answers.filter(x=>x!==a)).slice(0,3)])
 }
}
// Lógica con distractores escritos a mano.
for(const line of `¿Cuántos meses tienen al menos 28 días?|Doce|Uno|Once|Cuatro
Un pastor tiene 17 ovejas y mueren todas menos 9. ¿Cuántas le quedan?|9|8|17|0
¿Qué pesa más, un kilo de hierro o un kilo de plumas?|Pesan igual|El hierro|Las plumas|Depende del día
Si adelantas al segundo en una carrera, ¿en qué puesto quedas?|Segundo|Primero|Tercero|Último
La madre de Ana tiene tres hijas. Dos se llaman Lunes y Martes. ¿Cómo se llama la tercera?|Ana|Miércoles|Domingo|Jueves
Un nenúfar dobla su tamaño cada día y cubre el lago el día 30. ¿Qué día cubría la mitad?|El 29|El 15|El 20|El 28
Un bate y una pelota cuestan 1,10 €. El bate cuesta 1 € más que la pelota. ¿Cuánto cuesta la pelota?|5 céntimos|10 céntimos|1 céntimo|15 céntimos
Si 5 máquinas hacen 5 piezas en 5 minutos, ¿cuánto tardan 100 máquinas en hacer 100 piezas?|5 minutos|100 minutos|1 minuto|20 minutos
Un tren eléctrico va hacia el norte y el viento sopla hacia el sur. ¿Hacia dónde va su humo?|No echa humo|Al norte|Al sur|Al este
¿Cuántos animales de cada especie metió Moisés en el arca?|Ninguno|Dos|Uno|Siete
Entras a oscuras con una cerilla, una vela y una estufa. ¿Qué enciendes primero?|La cerilla|La vela|La estufa|La lámpara
¿Qué número sigue? 2, 4, 8, 16|32|24|20|30
¿Qué número sigue? 1, 1, 2, 3, 5, 8|13|11|12|10
¿Qué número sigue? 1, 4, 9, 16, 25|36|30|35|49
¿Qué número sigue? 3, 6, 12, 24|48|36|30|42
¿Qué número sigue? 100, 90, 81, 73|66|64|65|63
¿Qué letra sigue? L, M, X, J|V|S|D|K
¿Qué letra sigue? E, F, M, A, M|J|A|S|N
¿Qué letra sigue? U, D, T, C, C|S|O|N|D
Dos padres y dos hijos pescan un pez cada uno y juntan tres peces. ¿Cuántas personas son?|Tres|Cuatro|Dos|Seis
Un caracol sube 3 metros de día y resbala 2 de noche. ¿En qué día sale de un pozo de 10 metros?|El 8|El 10|El 7|El 9
Hay tres manzanas y coges dos. ¿Cuántas tienes tú?|Dos|Una|Tres|Ninguna
Si ayer fue jueves, ¿qué día será pasado mañana?|Domingo|Sábado|Viernes|Lunes
¿Qué es para ti el hermano de tu madre?|Tío|Primo|Cuñado|Abuelo
¿Qué es para ti la hija de tu hermano?|Sobrina|Prima|Nieta|Cuñada
¿Cuántos minutos hay en un cuarto de día?|360|240|180|480
Si 3 gatos cazan 3 ratones en 3 minutos, ¿cuánto tarda un gato en cazar uno?|3 minutos|1 minuto|9 minutos|6 minutos
Un ladrillo pesa un kilo más medio ladrillo. ¿Cuánto pesa entero?|2 kilos|1,5 kilos|1 kilo|3 kilos
Un avión cae en la frontera entre dos países. ¿Dónde entierran a los supervivientes?|En ningún sitio|En el más cercano|En el de origen|En la frontera
¿Cuántos cortes necesitas para dividir una cuerda estirada en 5 trozos?|4|5|6|3
Cinco hermanos varones tienen una hermana cada uno, que es la misma. ¿Cuántos son en total?|6|10|5|7
¿Cuántos dedos hay en diez manos?|50|100|40|60
Un reloj tarda 5 segundos en dar 6 campanadas. ¿Cuánto tarda en dar 12?|11 segundos|10 segundos|12 segundos|15 segundos
¿Qué palabra sobra? Rosa, clavel, roble, margarita|Roble|Rosa|Clavel|Margarita
¿Qué palabra sobra? Violín, flauta, guitarra, arpa|Flauta|Violín|Guitarra|Arpa
¿Qué palabra sobra? Júpiter, Marte, Luna, Venus|Luna|Júpiter|Marte|Venus
¿Qué palabra sobra? Delfín, ballena, tiburón, orca|Tiburón|Delfín|Ballena|Orca
Día es a noche como blanco es a...|Negro|Claro|Gris|Azul
Pez es a escamas como pájaro es a...|Plumas|Vuelo|Pico|Nido
Libro es a leer como canción es a...|Escuchar|Escribir|Mirar|Dibujar`.split('\n'))bonus.push(line.split('|'))
// Cada banda tiene sus temas, más dos huecos finales: cultura general y acertijos.
const topicsFor=band=>Array.from({length:bank[band].length+2},(_,i)=>i)
const factsFor=band=>[...facts.slice(10*band,10*band+10),...moreFacts.slice(10*band,10*band+10)]
function questionFor(band,g){
 const subjectCount=bank[band].length,topics=topicsFor(band)
 let pick=take(topics,'ladder-topics-'+band,g.lastTopic),again=''
 if(library.strict){
  const can=(b,i)=>i<bank[b].length?library.available(bank[b][i].items,'ladder-bank-'+b+'-'+i).length:library.available(factsFor(b),'questions'+b).length
  const riddles=library.available(bonus,'questions99').length
  // Los acertijos sueltos solo salen en la mitad baja de la escalera.
  if(pick===subjectCount+1&&band<3&&riddles)return take(bonus,'questions99')
  if(!can(band,pick)){
   const alt=shuffle(topics).find(i=>can(band,i))
   if(alt!==undefined)pick=alt
   else if(riddles)return take(bonus,'questions99')
   else{
    const other=[4,3,2,1].find(b=>topicsFor(b).some(i=>can(b,i)))
    if(other!==undefined)return questionFor(other,g)
    again='again-' // Todo usado: mejor repetir que cortar la final.
   }
  }
 }
 g.lastTopic=pick
 if(pick<subjectCount){
  const items=bank[band][pick].items
  const [q,a]=take(items,again+'ladder-bank-'+band+'-'+pick)
  return [q,a,...shuffle([...new Set(items.map(row=>row[1]))].filter(x=>x!==a)).slice(0,3)]
 }
 return take(factsFor(band),again+'questions'+band)
}

const rebus={Cine:puzzles}
function pack(theme,lines){rebus[theme]=lines.trim().split('\n').map(line=>line.split('|'))}
pack('Refranes',`
🐴🎁🚫🦷|A caballo regalado no le mires el diente
🐦✋⚖️💯🕊️|Más vale pájaro en mano que ciento volando
👀🚫👁️❤️🚫😢|Ojos que no ven, corazón que no siente
🐶🔊🚫🦷|Perro ladrador, poco mordedor
🌧️⛈️😊|Al mal tiempo, buena cara
🤐🚫🪰|En boca cerrada no entran moscas
🍞🍞🍷🍷|Al pan, pan y al vino, vino
🐱🚪🐭🎉|Cuando el gato no está, los ratones bailan
🏠🔨🔪🪵|En casa del herrero, cuchillo de palo
🐟👄☠️|Por la boca muere el pez
💨🌱🌪️🧺|Quien siembra vientos recoge tempestades
🛌🦐🌊➡️|Camarón que se duerme se lo lleva la corriente
🌊🔊💧|Cuando el río suena, agua lleva
🗣️👿👂🙉|A palabras necias, oídos sordos
⏰🏃🚫🌅|No por mucho madrugar amanece más temprano
🥖🚫🍰✅|A falta de pan, buenas son tortas`)
pack('Ciudades',`
🗽🍎🚕|Nueva York
🥐🗼🇫🇷|París
🛶🌉🎭🇮🇹|Venecia
💂🕰️🚍☔|Londres
🏛️🏟️🍝🇮🇹|Roma
🌸🚅🗼🇯🇵|Tokio
🐪🔺🏜️🇪🇬|El Cairo
🎡🚲🌷🇳🇱|Ámsterdam
🎭🏖️⛰️🇧🇷|Río de Janeiro
🐨⛵🎶🇦🇺|Sídney
🏛️🫒🇬🇷|Atenas
🚋🌉🥧🇵🇹|Lisboa
🐻🌳👑🇪🇸|Madrid
💃🍊🔔🇪🇸|Sevilla
🎰🎲🏜️🇺🇸|Las Vegas
🌁🌉🚋🇺🇸|San Francisco`)
pack('Profesiones',`
🧱🏗️🪣|Albañil
🌱🪴✂️|Jardinero
🦷🪥🪞|Dentista
🍞🌾🔥|Panadero
🪵🪚🔨|Carpintero
🐾🩺💊|Veterinario
🧯🚒🪜|Bombero
🔭🪐🌌|Astrónomo
🎬📣🎥|Director de cine
🧵🪡📏👔|Sastre
✈️🧭🛬|Piloto
⚖️🔨🏛️|Juez
🚰🔧💧|Fontanero
🎨🖌️🖼️|Pintor
🔬🧪🥼|Químico
📸💡🖼️|Fotógrafo`)
pack('Gastronomía',`
🥔🥚🍳🇪🇸|Tortilla de patatas
🍅🥒🫑🥣❄️|Gazpacho
🍚🥘🔥🇪🇸|Paella
🍞🧀🥓🔥|Sándwich mixto
☕🍪🧀🇮🇹|Tiramisú
🍚🥛🍋🥄|Arroz con leche
🍝🥚🥓🧀|Pasta carbonara
🥑🍋🧅🇲🇽|Guacamole
🐟🍚🌿🥢|Sushi
🥔🥕🐟🥚🥣|Ensaladilla rusa
🍎🥧🔥|Tarta de manzana
🍞🥛🥚🍯|Torrijas
🍅🧀🌿🍕|Pizza margarita
🥬🍗🍞🧀|Ensalada César
🍫🥛🔥🥨|Chocolate con churros
🫘🥓🌭🇪🇸|Fabada`)
pack('Deportes',`
🏃🚲🏊|Triatlón
🐎🪵🏇|Salto ecuestre
⛵🌬️🌊|Vela
🏔️🪢🧗|Escalada
🏒🥅🧊|Hockey sobre hielo
🤿🌊🐠|Buceo
🥊🔔🧤|Boxeo
🛶💦🚣|Piragüismo
🏹🎯🏅|Tiro con arco
🏃🥢🤝🏃|Carrera de relevos
⛷️🎯❄️|Biatlón
🛹🛝🤸|Skateboarding
🏊🤽🥅|Waterpolo
🤺⚔️🎭|Esgrima
🤸🎀🎶|Gimnasia rítmica
🏖️🏐🕸️|Vóley playa`)
pack('Palabras compuestas',`
☀️🌻🔄|Girasol
🕸️➕🕷️|Telaraña
🔪✏️|Sacapuntas
💧⛔🌧️|Paraguas
🧊🔨🚢|Rompehielos
🪰✋💥|Matamoscas
🚗🪟🧽💦|Limpiaparabrisas
🍾🌀⬆️|Sacacorchos
🧱🌊💥|Rompeolas
🌈🏹|Arcoíris
🎂🥳📅|Cumpleaños
🛟❤️🌊|Salvavidas
🥫🔓|Abrelatas
✈️⚓🚢|Portaaviones
🧠🧩💥|Rompecabezas
🧥🚪👤|Guardarropa`)
pack('Expresiones',`
☁️☁️🧍☁️|Estar en las nubes
🏠➡️🪟|Tirar la casa por la ventana
🦶➡️🪣|Meter la pata
🪨➡️🏠🔝|Tirar piedras sobre tu propio tejado
🤲🔥|Poner la mano en el fuego
🔍🐱3️⃣🦶|Buscarle tres pies al gato
🚶🥚🥚|Andar pisando huevos
🌊💧🥛😵|Ahogarse en un vaso de agua
🗣️💪💪|Hablar por los codos
🐊💧😭|Lágrimas de cocodrilo
🌙⬇️🤲|Bajar la luna
🔨🎯🔩|Dar en el clavo
🩸❄️|Tener la sangre fría
💰👁️😱|Costar un ojo de la cara
👐🧼💦|Lavarse las manos
👅🦷🤐|Morderse la lengua`)
pack('Naturaleza',`
🌋🔥🌊|Erupción volcánica
🌞🌑🌍|Eclipse solar
🌊🌍🫨|Tsunami
☀️🌧️🌈|Arcoíris
❄️🏔️⬇️|Avalancha
🌲🔥💨|Incendio forestal
🌊⬆️🌕|Marea alta
🌵☀️🏜️|Desierto
🌌🟢❄️|Aurora boreal
🌬️🌀🏚️|Tornado
🪨💧⬇️🏞️|Cascada
🧊🌊🚢|Iceberg
🌩️⚡🔊|Tormenta eléctrica
🍂🍁🌰|Otoño
🏝️🌴🥥|Isla tropical
🌧️🧊⚪|Granizo`)
pack('Inventos',`
🔍🌌🪐|Telescopio
🔍🦠🧫|Microscopio
🚗🗺️📍🛰️|GPS
🖨️📄🖋️|Impresora
🥶🥦🚪|Frigorífico
⚡💡🏠|Bombilla
🌀🧦🫧|Lavadora
🎶👂🔇|Auriculares
⏱️🔔🛏️|Despertador
🎞️💡🧱|Proyector
🍞⚡🔥|Tostadora
🦷⚡🔋|Cepillo eléctrico
📡🗣️🎵|Radio
🧹💨🔌|Aspiradora
🛗🏢⬆️⬇️|Ascensor
🧭🧲🗺️|Brújula`)
clues.push(...`Micrófono|Trabajo con ondas|Puedo estar en un escenario|Transformo la voz en una señal de audio
Claqueta|Aparezco antes de la acción|Llevo números de escena y toma|Cierro dos piezas con un golpe al rodar
Telón|A veces soy de terciopelo|Puedo caer al terminar|Oculto el escenario antes de la función
Batuta|Soy pequeña y ligera|Marco entradas y ritmos|Me mueve quien dirige la orquesta
Tocadiscos|Giro sin desplazarme|Tengo brazo y aguja|Reproduzco vinilos
Marioneta|Parezco tener vida|Puedo actuar en un teatro|Me mueven desde arriba con hilos
Dron|Puedo grabar desde lejos|Me controlan a distancia|Vuelo sin piloto a bordo
Píxel|Formo parte de un conjunto|Me ves al ampliar una foto digital|Soy un punto de color en la pantalla
Impresora|A veces me atasco|Puedo gastar tinta o tóner|Paso documentos digitales al papel
Contraseña|Conviene que sea secreta|Puedo combinar letras y cifras|Me escribes para acceder a tu cuenta
Auriculares|Viajo a menudo en un estuche|Puedo cancelar ruido|Me colocas en los oídos para escuchar música
Trípode|Evito movimientos|Sostengo cámaras|Tengo tres patas
Dedal|Soy pequeño y duro|Me usan al coser|Protejo un dedo de los pinchazos
Cremallera|Tengo dientes pero no muerdo|Me deslizo en dos sentidos|Uno los dos lados de una chaqueta
Ovillo|Puedo rodar por casa|Me desenredo poco a poco|Soy una bola de lana para tejer
Percha|Paso mucho tiempo colgada|Tengo hombros y gancho|Sostengo camisas en el armario
Espantapájaros|Suelo vestir ropa vieja|Me quedo quieto en el campo|Alejo aves de los cultivos
Invernadero|Dejo pasar la luz|Mantengo un clima controlado|Protejo cultivos bajo cristal o plástico
Colmena|Tengo muchas habitantes|En mi interior hay celdas hexagonales|Soy el hogar de una colonia de abejas
Regadera|Tengo asa y boca|Puedo imitar la lluvia|Me inclinas para dar agua a las macetas
Asteroide|Viajo por el espacio|Muchos como yo están entre Marte y Júpiter|Soy un pequeño cuerpo rocoso en órbita solar
Eclipse|Puedo durar pocos minutos|Dependo de una alineación|Ocurro cuando un astro oculta a otro
Constelación|Me dieron un nombre hace siglos|Se me reconoce en el cielo nocturno|Soy una figura imaginaria de estrellas
Satélite|Doy vueltas sin parar|Puedo ser natural o artificial|La Luna es el de la Tierra
Momia|Puedo tener miles de años|A veces descanso en un sarcófago|Soy un cuerpo conservado y envuelto en vendas
Gladiador|Luchaba ante el público|Podía llevar escudo y casco|Combatía en las arenas de la antigua Roma
Faraón|Gobernaba hace milenios|Mi poder se extendía junto al Nilo|Era el soberano del antiguo Egipto
Acueducto|Cruzo desniveles|Puedo tener varios pisos de arcos|Transporto agua hasta una población
Detective|Hago muchas preguntas|Investigo casos|Sigo pistas para resolver misterios
Coartada|Puedo desmontarme|Me respaldan los testigos|Demuestro que estabas en otro lugar durante un delito
Caja fuerte|Guardo secretos|Suelo tener paredes de acero|Protejo objetos de valor con una combinación
Catalejo|Me puedo alargar|Me asocian con los piratas|Me acercas a un ojo para ver barcos lejanos
Salvavidas|Suelo ser muy visible|Puedo tener forma de aro|Me lanzan a alguien para que flote
Timón|Cambio el rumbo|Trabajo bajo el agua|Dirijo un barco al girar mi pala
Submarino|Puedo pasar inadvertido|Uso lastre para descender|Navego bajo la superficie del mar
Iglú|Mi forma recuerda a una cúpula|Conservo el calor interior|Soy un refugio de bloques de nieve`.split('\n').map(x=>x.split('|')).filter(row=>!clues.some(c=>c[0]===row[0])))
pack('Cuentos',`
👠🎃🕛|Cenicienta
🐺👵🧺|Caperucita Roja
🐷🐷🐷🏠|Los tres cerditos
🍎💤🪞|Blancanieves
🪵👃🤥|Pinocho
🐇⏱️🕳️|Alicia en el país de las maravillas
🧜‍♀️🌊👣|La sirenita
🍞🌲🍬🏠|Hansel y Gretel
🐈👢👢|El gato con botas
🦢🐣🦆|El patito feo
👧🥣🐻🐻🐻|Ricitos de oro
🌱🫘☁️🏰|Juan y las habichuelas mágicas
`)
pack('Celebraciones',`
🎃👻🍬|Halloween
🍇🕛🥂|Nochevieja
💍👰🤵|Boda
🥚🐇🍫|Pascua
👑👑👑🐪|Día de Reyes
🎂🕯️🎁|Cumpleaños
🎄🎅🦌|Navidad
🎭🎉🥁|Carnaval
🎓📜👏|Graduación
❤️🏹🌹|San Valentín
🔥🪵🏖️🌙|Noche de San Juan
🍅🍅🤾|La Tomatina
`)
pack('Instrumentos',`
🎹🦶🎶|Piano
🪵🥢🥁|Tambor
🎻🪑🦵🦵|Violonchelo
💨🪈🖐️|Flauta
🎸⚡🔌|Guitarra eléctrica
🪗↔️💨|Acordeón
🔺🥢🎵|Triángulo
🎷💨🎶|Saxofón
🪇🪇💃|Maracas
🎺👄🎵|Trompeta
⛪🔔🔔|Campanas
🪘🖐️🖐️|Bongós
`)
pack('Transportes',`
🚲➕🛶🌊|Hidropedal
🚗🔋🔌|Coche eléctrico
🚂💨🔥|Tren de vapor
🚐🛏️🍳|Autocaravana
🚁🏥🚑|Helicóptero sanitario
🚢🚗🌊|Ferri
🚌🎒🏫|Autobús escolar
🚇🌃⬇️|Metro
🎈🔥🧺|Globo aerostático
🚡🏔️❄️|Teleférico
🛷🐕🐕|Trineo de perros
🚚📦🏠|Camión de mudanzas
`)
pack('Aficiones',`
🧵🪡🌸|Bordado
🧩🖼️🧩|Hacer puzles
📷🌄🖼️|Fotografía
🌱🪴💧|Jardinería
📚🛋️👓|Lectura
🥾⛰️🎒|Senderismo
🎣🐟🪱|Pesca
🔭🌌⭐|Astronomía
♟️👑⏱️|Ajedrez
🧶🥢🧣|Tejer
📜✋🦢|Papiroflexia
🐦👀🔭|Observación de aves
`)
pack('Mitología',`
🐴🪵⚔️|Caballo de Troya
👩🐍🪨|Medusa
🐂👨🌀|Minotauro
☀️🪽🕯️🌊|Ícaro
🔱🌊👑|Poseidón
⚡☁️👑|Zeus
🐴🪽☁️|Pegaso
🏹❤️👶|Cupido
👩📦😱|Pandora
🔥🐦♻️|Ave fénix
👨🐴🏹|Centauro
🐶🐶🐶🚪🔥|Cerbero
`)
const known=new Set(clues.map(r=>norm(r[0])))
for(const line of `Animales|Koala/eucalipto/Australia/parece un osito que vive en árboles|Jirafa/sabana/manchas/cuello larguísimo|Pingüino/colonia/frac/ave que nada y no vuela|Murciélago/cueva/noche/mamífero que vuela|Flamenco/laguna/rosa/ave que descansa sobre una pata|Erizo/jardín/bola/púas en el lomo|Castor/río/troncos/construye presas|Camaleón/rama/lengua larga/cambia de color|Medusa/mar/gelatina/tentáculos urticantes|Nutria/buceo/pelaje/abre conchas con piedras|Perezoso/selva/ramas/mamífero famoso por su lentitud|Armadillo/coraza/América/mamífero con bandas protectoras
Cocina|Colador/mango/orificios/separa la pasta del agua|Sacacorchos/espiral/botella/extrae el tapón del vino|Mortero/piedra/maza/machaca ajos y especias|Rallador/metal/filos/convierte el queso en virutas|Rodillo/masa/cilindro/aplana la masa de una pizza|Tostadora/desayuno/ranuras/expulsa pan caliente|Congelador/hielo/frío/conserva alimentos bajo cero|Batidora/vaso/cuchillas/tritura fruta para hacer un batido|Espumadera/fritura/agujeros/saca alimentos del aceite|Cucharón/sopa/mango largo/sirve caldo en platos|Delantal/tela/manchas/se ata a la cintura para cocinar|Servilleta/mesa/papel/sirve para limpiarte la boca
Juegos|Dominó/mesa/puntos/fichas divididas en dos mitades|Ajedrez/estrategia/rey/jaque mate|Parchís/cuatro colores/dado/puedes comer una ficha y contar veinte|Oca/espiral/tablero/de puente a puente y tiro porque me lleva la corriente|Bingo/cartón/números/se canta línea antes del premio completo|Comba/patio/cuerda/saltas mientras la haces girar|Peonza/punta/cordel/gira al lanzarla al suelo|Canicas/cristal/bolitas/se lanzan con el pulgar|Billar/tapete/taco/bolas que chocan sobre una mesa|Dardos/puntería/pared/se clavan en una diana|Petanca/parque/metal/hay que acercar una bola al boliche|Puzle/paciencia/piezas/encajas fragmentos de una imagen
Paisajes|Volcán/montaña/cráter/expulsa lava|Glaciar/valle/hielo/avanza lentamente como un río helado|Archipiélago/mar/conjunto/grupo de islas|Península/costa/tierra/rodeada de agua salvo por un istmo|Desierto/sequedad/dunas/el Sáhara es uno|Cascada/río/desnivel/caída de agua|Acantilado/oleaje/altura/pared de roca sobre el mar|Oasis/palmeras/agua/lugar fértil en el desierto|Cueva/roca/oscuridad/cavidad natural subterránea|Delta/desembocadura/sedimentos/el del Ebro tiene arrozales|Estalactita/gotas/minerales/cuelga del techo de una cueva|Géiser/calor/presión/chorro natural de agua caliente que sale del suelo
Profesiones|Bombero/uniforme/manguera/apaga incendios|Dentista/consulta/espejo pequeño/trata las caries|Piloto/cabina/altura/dirige un avión|Apicultor/traje protector/miel/cuida colmenas|Fontanero/llave inglesa/tuberías/repara fugas de agua|Sastre/tela/cinta métrica/confecciona trajes a medida|Alfarero/barro/torno/moldea vasijas|Locutor/estudio/micrófono/presenta un programa de radio|Socorrista/silbato/piscina/rescata bañistas|Jardinero/tijeras/plantas/poda setos y cuida jardines|Cerrajero/herramientas/puertas/abre cerraduras bloqueadas|Cartero/ruta/buzones/reparte cartas
Transporte|Tranvía/ciudad/cables/vehículo que circula por raíles en la calle|Funicular/pendiente/cable/tren que sube una montaña por raíles|Teleférico/altura/cabina/viaja suspendido de cables|Helicóptero/aire/rescate/rotor sobre la cabina|Ambulancia/sirena/camilla/traslada enfermos al hospital|Caravana/ruedas/cama/casa que se remolca con un coche|Kayak/agua/asiento/se impulsa con pala de doble hoja|Góndola/canales/remo/embarcación típica de Venecia|Velero/mástil/viento/navega con velas|Patinete/manillar/plataforma/te impulsas con un pie sobre el suelo|Trineo/nieve/perros/se desliza sobre patines|Cohete/cuenta atrás/despegue/propulsa naves al espacio`.split('\n')){
 const [topic,...rows]=line.split('|')
 for(const row of rows){
  const [a,x,y,z]=row.split('/')
  if(!known.has(norm(a))){known.add(norm(a));clues.push([a,topic+' · '+x,y,z])}
 }
}
pack('Lugares de España',`
🐻🌳🚇|Madrid
🍊🥘🔥|Valencia
🐂🏃🧣|Pamplona
🐚🥾⛪|Santiago de Compostela
🏰🦁🌉|León
🏝️🌋⛰️|Tenerife
💃🍊🗼|Sevilla
🎸🌊🐟|Málaga
🌉🐶🌷🏛️|Bilbao
🪨🌉🐖|Segovia
`)
pack('Juegos de mesa',`
♟️👑🏁|Ajedrez
⚫⚪🧱|Dominó
🪿🎲🌀|La oca
🚢💥🌊|Hundir la flota
🟥🟨🟩🟦🎲|Parchís
🔍🕵️🏠🔪|Cluedo
🧱🏗️🤏💥|Jenga
🔴🟡🔴🟡4️⃣|Cuatro en raya
🔢🎱📣|Bingo
🃏♠️♥️💰|Póquer
`)
pack('Tiempo atmosférico',`
🌦️🌈☀️|Arcoíris
🌪️🏠💨|Tornado
🌧️⚡🔊|Tormenta eléctrica
🌫️🚘🔦|Niebla
☀️🌡️🥵|Ola de calor
🌧️🧊🚗|Granizo
❄️⛄🌨️|Nevada
💨🏜️🟠|Tormenta de arena
🌧️🌊🏘️|Inundación
☀️🏜️🚱|Sequía
`)
pack('Superpoderes',`
👁️🧱🦴|Visión de rayos X
🧠💭👤|Leer la mente
🏃💨⚡|Supervelocidad
💪🚗⬆️|Superfuerza
🧍🌫️👻|Invisibilidad
👤🪽☁️|Volar
🧊🖐️❄️|Congelar objetos
⏰✋🛑|Detener el tiempo
🧍➡️🐜|Encogerse
🧜🌊🫁|Respirar bajo el agua
`)
pack('Tareas domésticas',`
🧹🧽🪣|Fregar el suelo
👕💦☀️|Tender la ropa
🪴🚿💧|Regar las plantas
🛏️🧺👐|Hacer la cama
🗑️🛍️🚪|Sacar la basura
🪟🧽✨|Limpiar cristales
🧦🧦🧺|Emparejar calcetines
🐕🦮🌳|Pasear al perro
🍽️🧼🚰|Lavar los platos
🧊❄️🔌💧|Descongelar la nevera
`)
clues.push(...[["Tigre","Felinos · 5 letras · empieza por T","Termina en RE","T _ g _ e"],
["Gorila","Primates · 6 letras · empieza por G","Termina en LA","G _ r _ l _"],
["Águila","Aves rapaces · 6 letras · empieza por Á","Termina en LA","Á _ u _ l _"],
["Pato","Aves acuáticas · 4 letras · empieza por P","Termina en TO","P _ t _"],
["Canario","Pájaros cantores · 7 letras · empieza por C","Termina en IO","C _ n _ r _ o"],
["Grillo","Insectos · 6 letras · empieza por G","Termina en LO","G _ i _ l _"],
["Iguana","Reptiles · 6 letras · empieza por I","Termina en NA","I _ u _ n _"],
["Ballena","Mamíferos marinos · 7 letras · empieza por B","Termina en NA","B _ l _ e _ a"],
["Merluza","Pescados · 7 letras · empieza por M","Termina en ZA","M _ r _ u _ a"],
["Gamba","Marisco · 5 letras · empieza por G","Termina en BA","G _ m _ a"],
["Ratón","Roedores · 5 letras · empieza por R","Termina en ÓN","R _ t _ n"],
["Cerdo","Animales de granja · 5 letras · empieza por C","Termina en DO","C _ r _ o"],
["Beagle","Razas de perro · 6 letras · empieza por B","Termina en LE","B _ a _ l _"],
["Roble","Árboles de bosque · 5 letras · empieza por R","Termina en LE","R _ b _ e"],
["Manzano","Árboles frutales · 7 letras · empieza por M","Termina en NO","M _ n _ a _ o"],
["Rosa","Flores · 4 letras · empieza por R","Termina en SA","R _ s _"],
["Albahaca","Hierbas aromáticas · 8 letras · empieza por A","Termina en CA","A _ b _ h _ c _"],
["Canela","Especias · 6 letras · empieza por C","Termina en LA","C _ n _ l _"],
["Manzana","Frutas · 7 letras · empieza por M","Termina en NA","M _ n _ a _ a"],
["Calabacín","Hortalizas · 9 letras · empieza por C","Termina en ÍN","C _ l _ b _ c _ n"],
["Lenteja","Legumbres y cereales · 7 letras · empieza por L","Termina en JA","L _ n _ e _ a"],
["Pistacho","Frutos secos · 8 letras · empieza por P","Termina en HO","P _ s _ a _ h _"],
["Espagueti","Pasta italiana · 9 letras · empieza por E","Termina en TI","E _ p _ g _ e _ i"],
["Natillas","Postres · 8 letras · empieza por N","Termina en AS","N _ t _ l _ a _"],
["Turrón","Dulces españoles · 6 letras · empieza por T","Termina en ÓN","T _ r _ ó _"],
["Barra","Panadería · 5 letras · empieza por B","Termina en RA","B _ r _ a"],
["Limonada","Bebidas sin alcohol · 8 letras · empieza por L","Termina en DA","L _ m _ n _ d _"],
["Manchego","Quesos · 8 letras · empieza por M","Termina en GO","M _ n _ h _ g _"],
["Croquetas","Tapas y raciones · 9 letras · empieza por C","Termina en AS","C _ o _ u _ t _ s"],
["Mayonesa","Salsas · 8 letras · empieza por M","Termina en SA","M _ y _ n _ s _"],
["Sartén","Menaje · 6 letras · empieza por S","Termina en ÉN","S _ r _ é _"],
["Plato","Vajilla y cristalería · 5 letras · empieza por P","Termina en TO","P _ a _ o"],
["Lavadora","Electrodomésticos · 8 letras · empieza por L","Termina en RA","L _ v _ d _ r _"],
["Sofá","Muebles · 4 letras · empieza por S","Termina en FÁ","S _ f _"],
["Sábana","Ropa de cama y baño · 6 letras · empieza por S","Termina en NA","S _ b _ n _"],
["Ducha","Cuarto de baño · 5 letras · empieza por D","Termina en HA","D _ c _ a"],
["Cocina","Estancias de una casa · 6 letras · empieza por C","Termina en NA","C _ c _ n _"],
["Fachada","Elementos de un edificio · 7 letras · empieza por F","Termina en DA","F _ c _ a _ a"],
["Martillo","Caja de herramientas · 8 letras · empieza por M","Termina en LO","M _ r _ i _ l _"],
["Clavo","Ferretería · 5 letras · empieza por C","Termina en VO","C _ a _ o"],
["Cemento","Materiales de obra · 7 letras · empieza por C","Termina en TO","C _ m _ n _ o"],
["Bufanda","Prendas de abrigo · 7 letras · empieza por B","Termina en DA","B _ f _ n _ a"],
["Camisa","Ropa de calle · 6 letras · empieza por C","Termina en SA","C _ m _ s _"],
["Sandalia","Calzado · 8 letras · empieza por S","Termina en IA","S _ n _ a _ i _"],
["Bolso","Complementos · 5 letras · empieza por B","Termina en SO","B _ l _ o"],
["Anillo","Joyas · 6 letras · empieza por A","Termina en LO","A _ i _ l _"],
["Seda","Tejidos y fibras · 4 letras · empieza por S","Termina en DA","S _ d _"],
["Secador","Peluquería · 7 letras · empieza por S","Termina en OR","S _ c _ d _ r"],
["Pintalabios","Maquillaje · 11 letras · empieza por P","Termina en OS","P _ n _ a _ a _ i _ s"],
["Cuaderno","Material escolar · 8 letras · empieza por C","Termina en NO","C _ a _ e _ n _"],
["Matemáticas","Asignaturas · 11 letras · empieza por M","Termina en AS","M _ t _ m _ t _ c _ s"],
["Círculo","Geometría · 7 letras · empieza por C","Termina en LO","C _ r _ u _ o"],
["Punto","Signos de escritura · 5 letras · empieza por P","Termina en TO","P _ n _ o"],
["Libro","Biblioteca · 5 letras · empieza por L","Termina en RO","L _ b _ o"],
["Portada","Partes de un libro · 7 letras · empieza por P","Termina en DA","P _ r _ a _ a"],
["Ordenador","Informática · 9 letras · empieza por O","Termina en OR","O _ d _ n _ d _ r"],
["Mando","Videojuegos · 5 letras · empieza por M","Termina en DO","M _ n _ o"],
["Objetivo","Fotografía · 8 letras · empieza por O","Termina en VO","O _ j _ t _ v _"],
["Director","Rodaje de cine · 8 letras · empieza por D","Termina en OR","D _ r _ c _ o _"],
["Comedia","Géneros de cine · 7 letras · empieza por C","Termina en IA","C _ m _ d _ a"],
["Escenario","Teatro y espectáculos · 9 letras · empieza por E","Termina en IO","E _ c _ n _ r _ o"],
["Violín","Instrumentos de cuerda · 6 letras · empieza por V","Termina en ÍN","V _ o _ í _"],
["Flauta","Instrumentos de viento · 6 letras · empieza por F","Termina en TA","F _ a _ t _"],
["Tambor","Percusión · 6 letras · empieza por T","Termina en OR","T _ m _ o _"],
["Salsa","Bailes · 5 letras · empieza por S","Termina en SA","S _ l _ a"],
["Rock","Estilos musicales · 4 letras · empieza por R","Termina en CK","R _ c _"],
["Lienzo","Pintura y dibujo · 6 letras · empieza por L","Termina en ZO","L _ e _ z _"],
["Rojo","Colores · 4 letras · empieza por R","Termina en JO","R _ j _"],
["Portería","Fútbol · 8 letras · empieza por P","Termina en ÍA","P _ r _ e _ í _"],
["Canasta","Baloncesto · 7 letras · empieza por C","Termina en TA","C _ n _ s _ a"],
["Tenis","Raqueta y pala · 5 letras · empieza por T","Termina en IS","T _ n _ s"],
["Velocidad","Atletismo · 9 letras · empieza por V","Termina en AD","V _ l _ c _ d _ d"],
["Natación","Deportes de agua · 8 letras · empieza por N","Termina en ÓN","N _ t _ c _ ó _"],
["Mancuerna","Gimnasio · 9 letras · empieza por M","Termina en NA","M _ n _ u _ r _ a"],
["Boxeo","Deportes de combate · 5 letras · empieza por B","Termina en EO","B _ x _ o"],
["Sombrilla","Playa · 9 letras · empieza por S","Termina en LA","S _ m _ r _ l _ a"],
["Columpio","Parque infantil · 8 letras · empieza por C","Termina en IO","C _ l _ m _ i _"],
["Muñeca","Juguetes · 6 letras · empieza por M","Termina en CA","M _ ñ _ c _"],
["Escondite","Juegos tradicionales · 9 letras · empieza por E","Termina en TE","E _ c _ n _ i _ e"],
["Rey","Ajedrez · 3 letras · empieza por R","Termina en EY","R _ y"],
["Cabeza","Cuerpo humano · 6 letras · empieza por C","Termina en ZA","C _ b _ z _"],
["Ojo","Rostro · 3 letras · empieza por O","Termina en JO","O _ o"],
["Corazón","Órganos del cuerpo · 7 letras · empieza por C","Termina en ÓN","C _ r _ z _ n"],
["Fémur","Huesos · 5 letras · empieza por F","Termina en UR","F _ m _ r"],
["Médico","Hospital · 6 letras · empieza por M","Termina en CO","M _ d _ c _"],
["Cirujano","Profesiones sanitarias · 8 letras · empieza por C","Termina en NO","C _ r _ j _ n _"],
["Panadero","Oficios · 8 letras · empieza por P","Termina en RO","P _ n _ d _ r _"],
["Avenida","Ciudad · 7 letras · empieza por A","Termina en DA","A _ e _ i _ a"],
["Panadería","Comercios · 9 letras · empieza por P","Termina en ÍA","P _ n _ d _ r _ a"],
["Coche","Vehículos de carretera · 5 letras · empieza por C","Termina en HE","C _ c _ e"],
["Volante","Partes del coche · 7 letras · empieza por V","Termina en TE","V _ l _ n _ e"],
["Aeropuerto","Viaje en avión · 10 letras · empieza por A","Termina en TO","A _ r _ p _ e _ t _"],
["Barco","Embarcaciones · 5 letras · empieza por B","Termina en CO","B _ r _ o"],
["Sol","Astronomía · 3 letras · empieza por S","Termina en OL","S _ l"],
["Lluvia","Tiempo atmosférico · 6 letras · empieza por L","Termina en IA","L _ u _ i _"],
["Montaña","Paisajes · 7 letras · empieza por M","Termina en ÑA","M _ n _ a _ a"],
["Diamante","Piedras y minerales · 8 letras · empieza por D","Termina en TE","D _ a _ a _ t _"],
["Hierro","Metales · 6 letras · empieza por H","Termina en RO","H _ e _ r _"],
["Dragón","Fantasía · 6 letras · empieza por D","Termina en ÓN","D _ a _ ó _"],
["Tesoro","Piratas · 6 letras · empieza por T","Termina en RO","T _ s _ r _"],
["Cumpleaños","Fiestas · 10 letras · empieza por C","Termina en OS","C _ m _ l _ a _ o _"],
["Leopardo","Felinos · 8 letras · empieza por L","Termina en DO","L _ o _ a _ d _"],
["Chimpancé","Primates · 9 letras · empieza por C","Termina en CÉ","C _ i _ p _ n _ é"],
["Buitre","Aves rapaces · 6 letras · empieza por B","Termina en RE","B _ i _ r _"],
["Cisne","Aves acuáticas · 5 letras · empieza por C","Termina en NE","C _ s _ e"],
["Jilguero","Pájaros cantores · 8 letras · empieza por J","Termina en RO","J _ l _ u _ r _"],
["Hormiga","Insectos · 7 letras · empieza por H","Termina en GA","H _ r _ i _ a"],
["Cocodrilo","Reptiles · 9 letras · empieza por C","Termina en LO","C _ c _ d _ i _ o"],
["Orca","Mamíferos marinos · 4 letras · empieza por O","Termina en CA","O _ c _"],
["Salmón","Pescados · 6 letras · empieza por S","Termina en ÓN","S _ l _ ó _"],
["Langostino","Marisco · 10 letras · empieza por L","Termina en NO","L _ n _ o _ t _ n _"],
["Rata","Roedores · 4 letras · empieza por R","Termina en TA","R _ t _"],
["Oveja","Animales de granja · 5 letras · empieza por O","Termina en JA","O _ e _ a"],
["Dálmata","Razas de perro · 7 letras · empieza por D","Termina en TA","D _ l _ a _ a"],
["Abeto","Árboles de bosque · 5 letras · empieza por A","Termina en TO","A _ e _ o"],
["Peral","Árboles frutales · 5 letras · empieza por P","Termina en AL","P _ r _ l"],
["Margarita","Flores · 9 letras · empieza por M","Termina en TA","M _ r _ a _ i _ a"],
["Orégano","Hierbas aromáticas · 7 letras · empieza por O","Termina en NO","O _ é _ a _ o"],
["Pimienta","Especias · 8 letras · empieza por P","Termina en TA","P _ m _ e _ t _"],
["Pera","Frutas · 4 letras · empieza por P","Termina en RA","P _ r _"],
["Berenjena","Hortalizas · 9 letras · empieza por B","Termina en NA","B _ r _ n _ e _ a"],
["Garbanzo","Legumbres y cereales · 8 letras · empieza por G","Termina en ZO","G _ r _ a _ z _"],
["Anacardo","Frutos secos · 8 letras · empieza por A","Termina en DO","A _ a _ a _ d _"],
["Macarrón","Pasta italiana · 8 letras · empieza por M","Termina en ÓN","M _ c _ r _ ó _"],
["Flan","Postres · 4 letras · empieza por F","Termina en AN","F _ a _"],
["Polvorón","Dulces españoles · 8 letras · empieza por P","Termina en ÓN","P _ l _ o _ ó _"],
["Baguette","Panadería · 8 letras · empieza por B","Termina en TE","B _ g _ e _ t _"],
["Batido","Bebidas sin alcohol · 6 letras · empieza por B","Termina en DO","B _ t _ d _"],
["Parmesano","Quesos · 9 letras · empieza por P","Termina en NO","P _ r _ e _ a _ o"],
["Aceitunas","Tapas y raciones · 9 letras · empieza por A","Termina en AS","A _ e _ t _ n _ s"],
["Alioli","Salsas · 6 letras · empieza por A","Termina en LI","A _ i _ l _"],
["Olla","Menaje · 4 letras · empieza por O","Termina en LA","O _ l _"],
["Vaso","Vajilla y cristalería · 4 letras · empieza por V","Termina en SO","V _ s _"],
["Secadora","Electrodomésticos · 8 letras · empieza por S","Termina en RA","S _ c _ d _ r _"],
["Sillón","Muebles · 6 letras · empieza por S","Termina en ÓN","S _ l _ ó _"],
["Manta","Ropa de cama y baño · 5 letras · empieza por M","Termina en TA","M _ n _ a"],
["Bañera","Cuarto de baño · 6 letras · empieza por B","Termina en RA","B _ ñ _ r _"],
["Salón","Estancias de una casa · 5 letras · empieza por S","Termina en ÓN","S _ l _ n"],
["Escalera","Elementos de un edificio · 8 letras · empieza por E","Termina en RA","E _ c _ l _ r _"],
["Taladro","Caja de herramientas · 7 letras · empieza por T","Termina en RO","T _ l _ d _ o"],
["Tornillo","Ferretería · 8 letras · empieza por T","Termina en LO","T _ r _ i _ l _"],
["Hormigón","Materiales de obra · 8 letras · empieza por H","Termina en ÓN","H _ r _ i _ ó _"],
["Abrigo","Prendas de abrigo · 6 letras · empieza por A","Termina en GO","A _ r _ g _"],
["Pantalón","Ropa de calle · 8 letras · empieza por P","Termina en ÓN","P _ n _ a _ ó _"],
["Bota","Calzado · 4 letras · empieza por B","Termina en TA","B _ t _"],
["Pulsera","Joyas · 7 letras · empieza por P","Termina en RA","P _ l _ e _ a"],
["Hilo","Costura · 4 letras · empieza por H","Termina en LO","H _ l _"],
["Algodón","Tejidos y fibras · 7 letras · empieza por A","Termina en ÓN","A _ g _ d _ n"],
["Rulo","Peluquería · 4 letras · empieza por R","Termina en LO","R _ l _"],
["Rímel","Maquillaje · 5 letras · empieza por R","Termina en EL","R _ m _ l"],
["Lápiz","Material escolar · 5 letras · empieza por L","Termina en IZ","L _ p _ z"],
["Lengua","Asignaturas · 6 letras · empieza por L","Termina en UA","L _ n _ u _"],
["Cuadrado","Geometría · 8 letras · empieza por C","Termina en DO","C _ a _ r _ d _"],
["Coma","Signos de escritura · 4 letras · empieza por C","Termina en MA","C _ m _"],
["Novela","Biblioteca · 6 letras · empieza por N","Termina en LA","N _ v _ l _"],
["Lomo","Partes de un libro · 4 letras · empieza por L","Termina en MO","L _ m _"],
["Cargador","Teléfono móvil · 8 letras · empieza por C","Termina en OR","C _ r _ a _ o _"],
["Consola","Videojuegos · 7 letras · empieza por C","Termina en LA","C _ n _ o _ a"],
["Flash","Fotografía · 5 letras · empieza por F","Termina en SH","F _ a _ h"],
["Actor","Rodaje de cine · 5 letras · empieza por A","Termina en OR","A _ t _ r"],
["Terror","Géneros de cine · 6 letras · empieza por T","Termina en OR","T _ r _ o _"],
["Butaca","Teatro y espectáculos · 6 letras · empieza por B","Termina en CA","B _ t _ c _"],
["Viola","Instrumentos de cuerda · 5 letras · empieza por V","Termina en LA","V _ o _ a"],
["Clarinete","Instrumentos de viento · 9 letras · empieza por C","Termina en TE","C _ a _ i _ e _ e"],
["Tamboril","Percusión · 8 letras · empieza por T","Termina en IL","T _ m _ o _ i _"],
["Tango","Bailes · 5 letras · empieza por T","Termina en GO","T _ n _ o"],
["Pop","Estilos musicales · 3 letras · empieza por P","Termina en OP","P _ p"],
["Verde","Colores · 5 letras · empieza por V","Termina en DE","V _ r _ e"],
["Aro","Baloncesto · 3 letras · empieza por A","Termina en RO","A _ o"],
["Pádel","Raqueta y pala · 5 letras · empieza por P","Termina en EL","P _ d _ l"],
["Relevo","Atletismo · 6 letras · empieza por R","Termina en VO","R _ l _ v _"],
["Waterpolo","Deportes de agua · 9 letras · empieza por W","Termina en LO","W _ t _ r _ o _ o"],
["Pesa","Gimnasio · 4 letras · empieza por P","Termina en SA","P _ s _"],
["Judo","Deportes de combate · 4 letras · empieza por J","Termina en DO","J _ d _"],
["Mapa","Montaña y acampada · 4 letras · empieza por M","Termina en PA","M _ p _"],
["Toalla","Playa · 6 letras · empieza por T","Termina en LA","T _ a _ l _"],
["Tobogán","Parque infantil · 7 letras · empieza por T","Termina en ÁN","T _ b _ g _ n"],
["Peluche","Juguetes · 7 letras · empieza por P","Termina en HE","P _ l _ c _ e"],
["Rayuela","Juegos tradicionales · 7 letras · empieza por R","Termina en LA","R _ y _ e _ a"],
["Reina","Ajedrez · 5 letras · empieza por R","Termina en NA","R _ i _ a"],
["Cuello","Cuerpo humano · 6 letras · empieza por C · termina en o","Termina en LO","C _ e _ l _"],
["Nariz","Rostro · 5 letras · empieza por N","Termina en IZ","N _ r _ z"],
["Hígado","Órganos del cuerpo · 6 letras · empieza por H","Termina en DO","H _ g _ d _"],
["Tibia","Huesos · 5 letras · empieza por T","Termina en IA","T _ b _ a"],
["Enfermera","Hospital · 9 letras · empieza por E","Termina en RA","E _ f _ r _ e _ a"],
["Pediatra","Profesiones sanitarias · 8 letras · empieza por P","Termina en RA","P _ d _ a _ r _"],
["Albañil","Oficios · 7 letras · empieza por A","Termina en IL","A _ b _ ñ _ l"],
["Calle","Ciudad · 5 letras · empieza por C","Termina en LE","C _ l _ e"],
["Carnicería","Comercios · 10 letras · empieza por C","Termina en ÍA","C _ r _ i _ e _ í _"],
["Autobús","Vehículos de carretera · 7 letras · empieza por A","Termina en ÚS","A _ t _ b _ s"],
["Freno","Partes del coche · 5 letras · empieza por F","Termina en NO","F _ e _ o"],
["Terminal","Viaje en avión · 8 letras · empieza por T","Termina en AL","T _ r _ i _ a _"],
["Yate","Embarcaciones · 4 letras · empieza por Y","Termina en TE","Y _ t _"],
["Luna","Astronomía · 4 letras · empieza por L","Termina en NA","L _ n _"],
["Nieve","Tiempo atmosférico · 5 letras · empieza por N","Termina en VE","N _ e _ e"],
["Valle","Paisajes · 5 letras · empieza por V","Termina en LE","V _ l _ e"],
["Rubí","Piedras y minerales · 4 letras · empieza por R","Termina en BÍ","R _ b _"],
["Cobre","Metales · 5 letras · empieza por C","Termina en RE","C _ b _ e"],
["Unicornio","Fantasía · 9 letras · empieza por U","Termina en IO","U _ i _ o _ n _ o"],
["Cofre","Piratas · 5 letras · empieza por C","Termina en RE","C _ f _ e"],
["Pista","Misterio · 5 letras · empieza por P","Termina en TA","P _ s _ a"],
["Aniversario","Fiestas · 11 letras · empieza por A","Termina en IO","A _ i _ e _ s _ r _ o"],
["Puma","Felinos · 4 letras · empieza por P","Termina en MA","P _ m _"],
["Orangután","Primates · 9 letras · empieza por O","Termina en ÁN","O _ a _ g _ t _ n"],
["Halcón","Aves rapaces · 6 letras · empieza por H","Termina en ÓN","H _ l _ ó _"],
["Ganso","Aves acuáticas · 5 letras · empieza por G","Termina en SO","G _ n _ o"],
["Ruiseñor","Pájaros cantores · 8 letras · empieza por R","Termina en OR","R _ i _ e _ o _"],
["Mosca","Insectos · 5 letras · empieza por M","Termina en CA","M _ s _ a"],
["Lagarto","Reptiles · 7 letras · empieza por L","Termina en TO","L _ g _ r _ o"],
["Delfín","Mamíferos marinos · 6 letras · empieza por D","Termina en ÍN","D _ l _ í _"],
["Atún","Pescados · 4 letras · empieza por A","Termina en ÚN","A _ ú _"],
["Cigala","Marisco · 6 letras · empieza por C","Termina en LA","C _ g _ l _"],
["Hámster","Roedores · 7 letras · empieza por H","Termina en ER","H _ m _ t _ r"],
["Cabra","Animales de granja · 5 letras · empieza por C · termina en a","Termina en RA","C _ b _ a"],
["Galgo","Razas de perro · 5 letras · empieza por G","Termina en GO","G _ l _ o"],
["Abedul","Árboles de bosque · 6 letras · empieza por A","Termina en UL","A _ e _ u _"],
["Ciruelo","Árboles frutales · 7 letras · empieza por C","Termina en LO","C _ r _ e _ o"],
["Tulipán","Flores · 7 letras · empieza por T","Termina en ÁN","T _ l _ p _ n"],
["Perejil","Hierbas aromáticas · 7 letras · empieza por P","Termina en IL","P _ r _ j _ l"],
["Comino","Especias · 6 letras · empieza por C · termina en o","Termina en NO","C _ m _ n _"],
["Uva","Frutas · 3 letras · empieza por U","Termina en VA","U _ a"],
["Pimiento","Hortalizas · 8 letras · empieza por P","Termina en TO","P _ m _ e _ t _"],
["Alubia","Legumbres y cereales · 6 letras · empieza por A","Termina en IA","A _ u _ i _"],
["Almendra","Frutos secos · 8 letras · empieza por A · termina en a","Termina en RA","A _ m _ n _ r _"],
["Ravioli","Pasta italiana · 7 letras · empieza por R","Termina en LI","R _ v _ o _ i"],
["Tarta","Postres · 5 letras · empieza por T","Termina en TA","T _ r _ a"],
["Mantecado","Dulces españoles · 9 letras · empieza por M","Termina en DO","M _ n _ e _ a _ o"],
["Bollo","Panadería · 5 letras · empieza por B · termina en o","Termina en LO","B _ l _ o"],
["Refresco","Bebidas sin alcohol · 8 letras · empieza por R","Termina en CO","R _ f _ e _ c _"],
["Mozzarella","Quesos · 10 letras · empieza por M","Termina en LA","M _ z _ a _ e _ l _"],
["Calamares","Tapas y raciones · 9 letras · empieza por C · termina en s","Termina en ES","C _ l _ m _ r _ s"],
["Kétchup","Salsas · 7 letras · empieza por K","Termina en UP","K _ t _ h _ p"],
["Cazuela","Menaje · 7 letras · empieza por C","Termina en LA","C _ z _ e _ a"],
["Copa","Vajilla y cristalería · 4 letras · empieza por C","Termina en PA","C _ p _"],
["Lavavajillas","Electrodomésticos · 12 letras · empieza por L","Termina en AS","L _ v _ v _ j _ l _ a _"],
["Silla","Muebles · 5 letras · empieza por S","Termina en LA","S _ l _ a"],
["Edredón","Ropa de cama y baño · 7 letras · empieza por E","Termina en ÓN","E _ r _ d _ n"],
["Lavabo","Cuarto de baño · 6 letras · empieza por L","Termina en BO","L _ v _ b _"],
["Dormitorio","Estancias de una casa · 10 letras · empieza por D","Termina en IO","D _ r _ i _ o _ i _"],
["Alicates","Caja de herramientas · 8 letras · empieza por A","Termina en ES","A _ i _ a _ e _"],
["Tuerca","Ferretería · 6 letras · empieza por T","Termina en CA","T _ e _ c _"],
["Arena","Materiales de obra · 5 letras · empieza por A","Termina en NA","A _ e _ a"],
["Chaqueta","Prendas de abrigo · 8 letras · empieza por C","Termina en TA","C _ a _ u _ t _"],
["Vestido","Ropa de calle · 7 letras · empieza por V","Termina en DO","V _ s _ i _ o"],
["Zapatilla","Calzado · 9 letras · empieza por Z","Termina en LA","Z _ p _ t _ l _ a"],
["Cartera","Complementos · 7 letras · empieza por C","Termina en RA","C _ r _ e _ a"],
["Collar","Joyas · 6 letras · empieza por C","Termina en AR","C _ l _ a _"],
["Alfiler","Costura · 7 letras · empieza por A","Termina en ER","A _ f _ l _ r"],
["Lana","Tejidos y fibras · 4 letras · empieza por L","Termina en NA","L _ n _"],
["Tinte","Peluquería · 5 letras · empieza por T","Termina en TE","T _ n _ e"],
["Colorete","Maquillaje · 8 letras · empieza por C","Termina en TE","C _ l _ r _ t _"],
["Bolígrafo","Material escolar · 9 letras · empieza por B","Termina en FO","B _ l _ g _ a _ o"],
["Historia","Asignaturas · 8 letras · empieza por H","Termina en IA","H _ s _ o _ i _"],
["Triángulo","Geometría · 9 letras · empieza por T","Termina en LO","T _ i _ n _ u _ o"],
["Tilde","Signos de escritura · 5 letras · empieza por T","Termina en DE","T _ l _ e"],
["Cuento","Biblioteca · 6 letras · empieza por C","Termina en TO","C _ e _ t _"],
["Página","Partes de un libro · 6 letras · empieza por P","Termina en NA","P _ g _ n _"],
["Funda","Teléfono móvil · 5 letras · empieza por F","Termina en DA","F _ n _ a"],
["Partida","Videojuegos · 7 letras · empieza por P","Termina en DA","P _ r _ i _ a"],
["Carrete","Fotografía · 7 letras · empieza por C","Termina en TE","C _ r _ e _ e"],
["Actriz","Rodaje de cine · 6 letras · empieza por A","Termina en IZ","A _ t _ i _"],
["Suspense","Géneros de cine · 8 letras · empieza por S","Termina en SE","S _ s _ e _ s _"],
["Palco","Teatro y espectáculos · 5 letras · empieza por P","Termina en CO","P _ l _ o"],
["Violonchelo","Instrumentos de cuerda · 11 letras · empieza por V","Termina en LO","V _ o _ o _ c _ e _ o"],
["Oboe","Instrumentos de viento · 4 letras · empieza por O","Termina en OE","O _ o _"],
["Bombo","Percusión · 5 letras · empieza por B","Termina en BO","B _ m _ o"],
["Vals","Bailes · 4 letras · empieza por V","Termina en LS","V _ l _"],
["Rap","Estilos musicales · 3 letras · empieza por R","Termina en AP","R _ p"],
["Pintura","Pintura y dibujo · 7 letras · empieza por P","Termina en RA","P _ n _ u _ a"],
["Azul","Colores · 4 letras · empieza por A","Termina en UL","A _ u _"],
["Penalti","Fútbol · 7 letras · empieza por P","Termina en TI","P _ n _ l _ i"],
["Tablero","Baloncesto · 7 letras · empieza por T","Termina en RO","T _ b _ e _ o"],
["Bádminton","Raqueta y pala · 9 letras · empieza por B","Termina en ON","B _ d _ i _ t _ n"],
["Valla","Atletismo · 5 letras · empieza por V","Termina en LA","V _ l _ a"],
["Surf","Deportes de agua · 4 letras · empieza por S","Termina en RF","S _ r _"],
["Banco","Gimnasio · 5 letras · empieza por B","Termina en CO","B _ n _ o"],
["Karate","Deportes de combate · 6 letras · empieza por K","Termina en TE","K _ r _ t _"],
["Ruta","Montaña y acampada · 4 letras · empieza por R","Termina en TA","R _ t _"],
["Balancín","Parque infantil · 8 letras · empieza por B","Termina en ÍN","B _ l _ n _ í _"],
["Tren","Juguetes · 4 letras · empieza por T","Termina en EN","T _ e _"],
["Gallinita","Juegos tradicionales · 9 letras · empieza por G","Termina en TA","G _ l _ i _ i _ a"],
["Dama","Ajedrez · 4 letras · empieza por D","Termina en MA","D _ m _"],
["Hombro","Cuerpo humano · 6 letras · empieza por H","Termina en RO","H _ m _ r _"],
["Boca","Rostro · 4 letras · empieza por B","Termina en CA","B _ c _"],
["Cerebro","Órganos del cuerpo · 7 letras · empieza por C · termina en o","Termina en RO","C _ r _ b _ o"],
["Peroné","Huesos · 6 letras · empieza por P","Termina en NÉ","P _ r _ n _"],
["Paciente","Hospital · 8 letras · empieza por P","Termina en TE","P _ c _ e _ t _"],
["Cardiólogo","Profesiones sanitarias · 10 letras · empieza por C","Termina en GO","C _ r _ i _ l _ g _"],
["Carpintero","Oficios · 10 letras · empieza por C","Termina en RO","C _ r _ i _ t _ r _"],
["Plaza","Ciudad · 5 letras · empieza por P","Termina en ZA","P _ a _ a"],
["Pescadería","Comercios · 10 letras · empieza por P","Termina en ÍA","P _ s _ a _ e _ í _"],
["Moto","Vehículos de carretera · 4 letras · empieza por M","Termina en TO","M _ t _"],
["Embrague","Partes del coche · 8 letras · empieza por E","Termina en UE","E _ b _ a _ u _"],
["Proa","Navegación · 4 letras · empieza por P","Termina en OA","P _ o _"],
["Lancha","Embarcaciones · 6 letras · empieza por L","Termina en HA","L _ n _ h _"],
["Planeta","Astronomía · 7 letras · empieza por P","Termina en TA","P _ a _ e _ a"],
["Viento","Tiempo atmosférico · 6 letras · empieza por V","Termina en TO","V _ e _ t _"],
["Llanura","Paisajes · 7 letras · empieza por L","Termina en RA","L _ a _ u _ a"],
["Esmeralda","Piedras y minerales · 9 letras · empieza por E","Termina en DA","E _ m _ r _ l _ a"],
["Plata","Metales · 5 letras · empieza por P","Termina en TA","P _ a _ a"],
["Hada","Fantasía · 4 letras · empieza por H","Termina en DA","H _ d _"],
["Huella","Misterio · 6 letras · empieza por H","Termina en LA","H _ e _ l _"],
["Boda","Fiestas · 4 letras · empieza por B","Termina en DA","B _ d _"],
["Jaguar","Felinos · 6 letras · empieza por J","Termina en AR","J _ g _ a _"],
["Lémur","Primates · 5 letras · empieza por L","Termina en UR","L _ m _ r"],
["Azor","Aves rapaces · 4 letras · empieza por A","Termina en OR","A _ o _"],
["Pelícano","Aves acuáticas · 8 letras · empieza por P","Termina en NO","P _ l _ c _ n _"],
["Mirlo","Pájaros cantores · 5 letras · empieza por M","Termina en LO","M _ r _ o"],
["Escarabajo","Insectos · 10 letras · empieza por E","Termina en JO","E _ c _ r _ b _ j _"],
["Salamanquesa","Reptiles · 12 letras · empieza por S","Termina en SA","S _ l _ m _ n _ u _ s _"],
["Morsa","Mamíferos marinos · 5 letras · empieza por M","Termina en SA","M _ r _ a"],
["Bacalao","Pescados · 7 letras · empieza por B","Termina en AO","B _ c _ l _ o"],
["Langosta","Marisco · 8 letras · empieza por L","Termina en TA","L _ n _ o _ t _"],
["Ardilla","Roedores · 7 letras · empieza por A","Termina en LA","A _ d _ l _ a"],
["Vaca","Animales de granja · 4 letras · empieza por V","Termina en CA","V _ c _"],
["Labrador","Razas de perro · 8 letras · empieza por L","Termina en OR","L _ b _ a _ o _"],
["Pino","Árboles de bosque · 4 letras · empieza por P","Termina en NO","P _ n _"],
["Cerezo","Árboles frutales · 6 letras · empieza por C","Termina en ZO","C _ r _ z _"],
["Clavel","Flores · 6 letras · empieza por C","Termina en EL","C _ a _ e _"],
["Tomillo","Hierbas aromáticas · 7 letras · empieza por T","Termina en LO","T _ m _ l _ o"],
["Cúrcuma","Especias · 7 letras · empieza por C","Termina en MA","C _ r _ u _ a"],
["Cereza","Frutas · 6 letras · empieza por C","Termina en ZA","C _ r _ z _"],
["Zanahoria","Hortalizas · 9 letras · empieza por Z","Termina en IA","Z _ n _ h _ r _ a"],
["Guisante","Legumbres y cereales · 8 letras · empieza por G · termina en e","Termina en TE","G _ i _ a _ t _"],
["Nuez","Frutos secos · 4 letras · empieza por N","Termina en EZ","N _ e _"],
["Lasaña","Pasta italiana · 6 letras · empieza por L","Termina en ÑA","L _ s _ ñ _"],
["Helado","Postres · 6 letras · empieza por H","Termina en DO","H _ l _ d _"],
["Mazapán","Dulces españoles · 7 letras · empieza por M","Termina en ÁN","M _ z _ p _ n"],
["Hogaza","Panadería · 6 letras · empieza por H","Termina en ZA","H _ g _ z _"],
["Granizado","Bebidas sin alcohol · 9 letras · empieza por G","Termina en DO","G _ a _ i _ a _ o"],
["Cheddar","Quesos · 7 letras · empieza por C","Termina en AR","C _ e _ d _ r"],
["Patatas","Tapas y raciones · 7 letras · empieza por P","Termina en AS","P _ t _ t _ s"],
["Pesto","Salsas · 5 letras · empieza por P","Termina en TO","P _ s _ o"],
["Cazo","Menaje · 4 letras · empieza por C","Termina en ZO","C _ z _"],
["Jarra","Vajilla y cristalería · 5 letras · empieza por J","Termina en RA","J _ r _ a"],
["Microondas","Electrodomésticos · 10 letras · empieza por M","Termina en AS","M _ c _ o _ n _ a _"],
["Mesa","Muebles · 4 letras · empieza por M","Termina en SA","M _ s _"],
["Grifo","Cuarto de baño · 5 letras · empieza por G","Termina en FO","G _ i _ o"],
["Comedor","Estancias de una casa · 7 letras · empieza por C","Termina en OR","C _ m _ d _ r"],
["Portal","Elementos de un edificio · 6 letras · empieza por P","Termina en AL","P _ r _ a _"],
["Destornillador","Caja de herramientas · 14 letras · empieza por D","Termina en OR","D _ s _ o _ n _ l _ a _ o _"],
["Arandela","Ferretería · 8 letras · empieza por A","Termina en LA","A _ a _ d _ l _"],
["Yeso","Materiales de obra · 4 letras · empieza por Y","Termina en SO","Y _ s _"],
["Anorak","Prendas de abrigo · 6 letras · empieza por A · termina en k","Termina en AK","A _ o _ a _"],
["Falda","Ropa de calle · 5 letras · empieza por F","Termina en DA","F _ l _ a"],
["Chancla","Calzado · 7 letras · empieza por C","Termina en LA","C _ a _ c _ a"],
["Cinturón","Complementos · 8 letras · empieza por C","Termina en ÓN","C _ n _ u _ ó _"],
["Pendiente","Joyas · 9 letras · empieza por P","Termina en TE","P _ n _ i _ n _ e"],
["Lino","Tejidos y fibras · 4 letras · empieza por L · termina en o","Termina en NO","L _ n _"],
["Laca","Peluquería · 4 letras · empieza por L","Termina en CA","L _ c _"],
["Sombra","Maquillaje · 6 letras · empieza por S","Termina en RA","S _ m _ r _"],
["Rotulador","Material escolar · 9 letras · empieza por R","Termina en OR","R _ t _ l _ d _ r"],
["Geografía","Asignaturas · 9 letras · empieza por G","Termina en ÍA","G _ o _ r _ f _ a"],
["Rombo","Geometría · 5 letras · empieza por R","Termina en BO","R _ m _ o"],
["Guion","Signos de escritura · 5 letras · empieza por G","Termina en ON","G _ i _ n"],
["Diccionario","Biblioteca · 11 letras · empieza por D","Termina en IO","D _ c _ i _ n _ r _ o"],
["Capítulo","Partes de un libro · 8 letras · empieza por C","Termina en LO","C _ p _ t _ l _"],
["Pantalla","Informática · 8 letras · empieza por P","Termina en LA","P _ n _ a _ l _"],
["Cámara","Teléfono móvil · 6 letras · empieza por C","Termina en RA","C _ m _ r _"],
["Nivel","Videojuegos · 5 letras · empieza por N","Termina en EL","N _ v _ l"],
["Extra","Rodaje de cine · 5 letras · empieza por E","Termina en RA","E _ t _ a"],
["Drama","Géneros de cine · 5 letras · empieza por D","Termina en MA","D _ a _ a"],
["Platea","Teatro y espectáculos · 6 letras · empieza por P","Termina en EA","P _ a _ e _"],
["Contrabajo","Instrumentos de cuerda · 10 letras · empieza por C","Termina en JO","C _ n _ r _ b _ j _"],
["Saxofón","Instrumentos de viento · 7 letras · empieza por S","Termina en ÓN","S _ x _ f _ n"],
["Platillos","Percusión · 9 letras · empieza por P","Termina en OS","P _ a _ i _ l _ s"],
["Merengue","Bailes · 8 letras · empieza por M","Termina en UE","M _ r _ n _ u _"],
["Jazz","Estilos musicales · 4 letras · empieza por J","Termina en ZZ","J _ z _"],
["Paleta","Pintura y dibujo · 6 letras · empieza por P","Termina en TA","P _ l _ t _"],
["Amarillo","Colores · 8 letras · empieza por A","Termina en LO","A _ a _ i _ l _"],
["Córner","Fútbol · 6 letras · empieza por C","Termina en ER","C _ r _ e _"],
["Triple","Baloncesto · 6 letras · empieza por T","Termina en LE","T _ i _ l _"],
["Squash","Raqueta y pala · 6 letras · empieza por S","Termina en SH","S _ u _ s _"],
["Pértiga","Atletismo · 7 letras · empieza por P","Termina en GA","P _ r _ i _ a"],
["Vela","Deportes de agua · 4 letras · empieza por V","Termina en LA","V _ l _"],
["Taekwondo","Deportes de combate · 9 letras · empieza por T","Termina en DO","T _ e _ w _ n _ o"],
["Tienda","Montaña y acampada · 6 letras · empieza por T","Termina en DA","T _ e _ d _"],
["Concha","Playa · 6 letras · empieza por C","Termina en HA","C _ n _ h _"],
["Arenero","Parque infantil · 7 letras · empieza por A","Termina en RO","A _ e _ e _ o"],
["Pilla","Juegos tradicionales · 5 letras · empieza por P","Termina en LA","P _ l _ a"],
["Alfil","Ajedrez · 5 letras · empieza por A","Termina en IL","A _ f _ l"],
["Brazo","Cuerpo humano · 5 letras · empieza por B","Termina en ZO","B _ a _ o"],
["Oreja","Rostro · 5 letras · empieza por O","Termina en JA","O _ e _ a"],
["Pulmón","Órganos del cuerpo · 6 letras · empieza por P","Termina en ÓN","P _ l _ ó _"],
["Radio","Huesos · 5 letras · empieza por R","Termina en IO","R _ d _ o"],
["Camilla","Hospital · 7 letras · empieza por C","Termina en LA","C _ m _ l _ a"],
["Enfermero","Profesiones sanitarias · 9 letras · empieza por E","Termina en RO","E _ f _ r _ e _ o"],
["Mecánico","Oficios · 8 letras · empieza por M","Termina en CO","M _ c _ n _ c _"],
["Rotonda","Ciudad · 7 letras · empieza por R","Termina en DA","R _ t _ n _ a"],
["Frutería","Comercios · 8 letras · empieza por F","Termina en ÍA","F _ u _ e _ í _"],
["Camión","Vehículos de carretera · 6 letras · empieza por C","Termina en ÓN","C _ m _ ó _"],
["Acelerador","Partes del coche · 10 letras · empieza por A","Termina en OR","A _ e _ e _ a _ o _"],
["Equipaje","Viaje en avión · 8 letras · empieza por E","Termina en JE","E _ u _ p _ j _"],
["Popa","Navegación · 4 letras · empieza por P · termina en a","Termina en PA","P _ p _"],
["Estrella","Astronomía · 8 letras · empieza por E","Termina en LA","E _ t _ e _ l _"],
["Niebla","Tiempo atmosférico · 6 letras · empieza por N","Termina en LA","N _ e _ l _"],
["Colina","Paisajes · 6 letras · empieza por C","Termina en NA","C _ l _ n _"],
["Zafiro","Piedras y minerales · 6 letras · empieza por Z","Termina en RO","Z _ f _ r _"],
["Oro","Metales · 3 letras · empieza por O","Termina en RO","O _ o"],
["Duende","Fantasía · 6 letras · empieza por D · termina en e","Termina en DE","D _ e _ d _"],
["Parche","Piratas · 6 letras · empieza por P","Termina en HE","P _ r _ h _"],
["Sospechoso","Misterio · 10 letras · empieza por S","Termina en SO","S _ s _ e _ h _ s _"],
["Carnaval","Fiestas · 8 letras · empieza por C","Termina en AL","C _ r _ a _ a _"],
["Lince","Felinos · 5 letras · empieza por L","Termina en CE","L _ n _ e"],
["Macaco","Primates · 6 letras · empieza por M","Termina en CO","M _ c _ c _"],
["Gavilán","Aves rapaces · 7 letras · empieza por G","Termina en ÁN","G _ v _ l _ n"],
["Cormorán","Aves acuáticas · 8 letras · empieza por C","Termina en ÁN","C _ r _ o _ á _"],
["Petirrojo","Pájaros cantores · 9 letras · empieza por P","Termina en JO","P _ t _ r _ o _ o"],
["Avispa","Insectos · 6 letras · empieza por A","Termina en PA","A _ i _ p _"],
["Tortuga","Reptiles · 7 letras · empieza por T","Termina en GA","T _ r _ u _ a"],
["Foca","Mamíferos marinos · 4 letras · empieza por F","Termina en CA","F _ c _"],
["Sardina","Pescados · 7 letras · empieza por S","Termina en NA","S _ r _ i _ a"],
["Centollo","Marisco · 8 letras · empieza por C","Termina en LO","C _ n _ o _ l _"],
["Cobaya","Roedores · 6 letras · empieza por C","Termina en YA","C _ b _ y _"],
["Gallina","Animales de granja · 7 letras · empieza por G","Termina en NA","G _ l _ i _ a"],
["Caniche","Razas de perro · 7 letras · empieza por C","Termina en HE","C _ n _ c _ e"],
["Haya","Árboles de bosque · 4 letras · empieza por H","Termina en YA","H _ y _"],
["Melocotonero","Árboles frutales · 12 letras · empieza por M","Termina en RO","M _ l _ c _ t _ n _ r _"],
["Amapola","Flores · 7 letras · empieza por A","Termina en LA","A _ a _ o _ a"],
["Romero","Hierbas aromáticas · 6 letras · empieza por R","Termina en RO","R _ m _ r _"],
["Jengibre","Especias · 8 letras · empieza por J","Termina en RE","J _ n _ i _ r _"],
["Plátano","Frutas · 7 letras · empieza por P","Termina en NO","P _ á _ a _ o"],
["Alcachofa","Hortalizas · 9 letras · empieza por A","Termina en FA","A _ c _ c _ o _ a"],
["Haba","Legumbres y cereales · 4 letras · empieza por H","Termina en BA","H _ b _"],
["Avellana","Frutos secos · 8 letras · empieza por A · termina en a · segunda letra v","Termina en NA","A _ e _ l _ n _"],
["Tallarín","Pasta italiana · 8 letras · empieza por T","Termina en ÍN","T _ l _ a _ í _"],
["Bizcocho","Postres · 8 letras · empieza por B","Termina en HO","B _ z _ o _ h _"],
["Torrija","Dulces españoles · 7 letras · empieza por T","Termina en JA","T _ r _ i _ a"],
["Panecillo","Panadería · 9 letras · empieza por P","Termina en LO","P _ n _ c _ l _ o"],
["Zumo","Bebidas sin alcohol · 4 letras · empieza por Z","Termina en MO","Z _ m _"],
["Brie","Quesos · 4 letras · empieza por B","Termina en IE","B _ i _"],
["Tortilla","Tapas y raciones · 8 letras · empieza por T","Termina en LA","T _ r _ i _ l _"],
["Bechamel","Salsas · 8 letras · empieza por B","Termina en EL","B _ c _ a _ e _"],
["Cuchillo","Menaje · 8 letras · empieza por C","Termina en LO","C _ c _ i _ l _"],
["Taza","Vajilla y cristalería · 4 letras · empieza por T","Termina en ZA","T _ z _"],
["Horno","Electrodomésticos · 5 letras · empieza por H","Termina en NO","H _ r _ o"],
["Taburete","Muebles · 8 letras · empieza por T","Termina en TE","T _ b _ r _ t _"],
["Colcha","Ropa de cama y baño · 6 letras · empieza por C","Termina en HA","C _ l _ h _"],
["Inodoro","Cuarto de baño · 7 letras · empieza por I","Termina en RO","I _ o _ o _ o"],
["Pasillo","Estancias de una casa · 7 letras · empieza por P","Termina en LO","P _ s _ l _ o"],
["Tejado","Elementos de un edificio · 6 letras · empieza por T","Termina en DO","T _ j _ d _"],
["Serrucho","Caja de herramientas · 8 letras · empieza por S","Termina en HO","S _ r _ u _ h _"],
["Taco","Ferretería · 4 letras · empieza por T","Termina en CO","T _ c _"],
["Ladrillo","Materiales de obra · 8 letras · empieza por L","Termina en LO","L _ d _ i _ l _"],
["Gabardina","Prendas de abrigo · 9 letras · empieza por G","Termina en NA","G _ b _ r _ i _ a"],
["Blusa","Ropa de calle · 5 letras · empieza por B","Termina en SA","B _ u _ a"],
["Mocasín","Calzado · 7 letras · empieza por M","Termina en ÍN","M _ c _ s _ n"],
["Sombrero","Complementos · 8 letras · empieza por S","Termina en RO","S _ m _ r _ r _"],
["Broche","Joyas · 6 letras · empieza por B","Termina en HE","B _ o _ h _"],
["Patrón","Costura · 6 letras · empieza por P","Termina en ÓN","P _ t _ ó _"],
["Terciopelo","Tejidos y fibras · 10 letras · empieza por T","Termina en LO","T _ r _ i _ p _ l _"],
["Flequillo","Peluquería · 9 letras · empieza por F","Termina en LO","F _ e _ u _ l _ o"],
["Base","Maquillaje · 4 letras · empieza por B","Termina en SE","B _ s _"],
["Goma","Material escolar · 4 letras · empieza por G","Termina en MA","G _ m _"],
["Biología","Asignaturas · 8 letras · empieza por B","Termina en ÍA","B _ o _ o _ í _"],
["Rectángulo","Geometría · 10 letras · empieza por R","Termina en LO","R _ c _ á _ g _ l _"],
["Paréntesis","Signos de escritura · 10 letras · empieza por P","Termina en IS","P _ r _ n _ e _ i _"],
["Enciclopedia","Biblioteca · 12 letras · empieza por E","Termina en IA","E _ c _ c _ o _ e _ i _"],
["Índice","Partes de un libro · 6 letras · empieza por Í","Termina en CE","Í _ d _ c _"],
["Disco","Informática · 5 letras · empieza por D","Termina en CO","D _ s _ o"],
["Llamada","Teléfono móvil · 7 letras · empieza por L","Termina en DA","L _ a _ a _ a"],
["Jefe","Videojuegos · 4 letras · empieza por J","Termina en FE","J _ f _"],
["Acción","Géneros de cine · 6 letras · empieza por A","Termina en ÓN","A _ c _ ó _"],
["Entrada","Teatro y espectáculos · 7 letras · empieza por E","Termina en DA","E _ t _ a _ a"],
["Guitarra","Instrumentos de cuerda · 8 letras · empieza por G","Termina en RA","G _ i _ a _ r _"],
["Trompeta","Instrumentos de viento · 8 letras · empieza por T","Termina en TA","T _ o _ p _ t _"],
["Bachata","Bailes · 7 letras · empieza por B","Termina en TA","B _ c _ a _ a"],
["Blues","Estilos musicales · 5 letras · empieza por B","Termina en ES","B _ u _ s"],
["Caballete","Pintura y dibujo · 9 letras · empieza por C","Termina en TE","C _ b _ l _ e _ e"],
["Naranja","Colores · 7 letras · empieza por N","Termina en JA","N _ r _ n _ a"],
["Árbitro","Fútbol · 7 letras · empieza por Á","Termina en RO","Á _ b _ t _ o"],
["Mate","Baloncesto · 4 letras · empieza por M","Termina en TE","M _ t _"],
["Saque","Raqueta y pala · 5 letras · empieza por S","Termina en UE","S _ q _ e"],
["Jabalina","Atletismo · 8 letras · empieza por J","Termina en NA","J _ b _ l _ n _"],
["Remo","Deportes de agua · 4 letras · empieza por R","Termina en MO","R _ m _"],
["Esgrima","Deportes de combate · 7 letras · empieza por E","Termina en MA","E _ g _ i _ a"],
["Saco","Montaña y acampada · 4 letras · empieza por S","Termina en CO","S _ c _"],
["Ola","Playa · 3 letras · empieza por O","Termina en LA","O _ a"],
["Robot","Juguetes · 5 letras · empieza por R","Termina en OT","R _ b _ t"],
["Pañuelo","Juegos tradicionales · 7 letras · empieza por P","Termina en LO","P _ ñ _ e _ o"],
["Caballo","Ajedrez · 7 letras · empieza por C","Termina en LO","C _ b _ l _ o"],
["Codo","Cuerpo humano · 4 letras · empieza por C","Termina en DO","C _ d _"],
["Ceja","Rostro · 4 letras · empieza por C","Termina en JA","C _ j _"],
["Estómago","Órganos del cuerpo · 8 letras · empieza por E","Termina en GO","E _ t _ m _ g _"],
["Cúbito","Huesos · 6 letras · empieza por C","Termina en TO","C _ b _ t _"],
["Quirófano","Hospital · 9 letras · empieza por Q","Termina en NO","Q _ i _ ó _ a _ o"],
["Fisioterapeuta","Profesiones sanitarias · 14 letras · empieza por F","Termina en TA","F _ s _ o _ e _ a _ e _ t _"],
["Electricista","Oficios · 12 letras · empieza por E","Termina en TA","E _ e _ t _ i _ i _ t _"],
["Acera","Ciudad · 5 letras · empieza por A","Termina en RA","A _ e _ a"],
["Farmacia","Comercios · 8 letras · empieza por F · termina en a","Termina en IA","F _ r _ a _ i _"],
["Marcha","Partes del coche · 6 letras · empieza por M","Termina en HA","M _ r _ h _"],
["Maleta","Viaje en avión · 6 letras · empieza por M","Termina en TA","M _ l _ t _"],
["Babor","Navegación · 5 letras · empieza por B","Termina en OR","B _ b _ r"],
["Canoa","Embarcaciones · 5 letras · empieza por C","Termina en OA","C _ n _ a"],
["Granizo","Tiempo atmosférico · 7 letras · empieza por G","Termina en ZO","G _ a _ i _ o"],
["Cordillera","Paisajes · 10 letras · empieza por C","Termina en RA","C _ r _ i _ l _ r _"],
["Cuarzo","Piedras y minerales · 6 letras · empieza por C","Termina en ZO","C _ a _ z _"],
["Estaño","Metales · 6 letras · empieza por E","Termina en ÑO","E _ t _ ñ _"],
["Trol","Fantasía · 4 letras · empieza por T","Termina en OL","T _ o _"],
["Loro","Piratas · 4 letras · empieza por L","Termina en RO","L _ r _"],
["Testigo","Misterio · 7 letras · empieza por T","Termina en GO","T _ s _ i _ o"],
["Navidad","Fiestas · 7 letras · empieza por N","Termina en AD","N _ v _ d _ d"],
["Gato","Felinos · 4 letras · empieza por G","Termina en TO","G _ t _"],
["Babuino","Primates · 7 letras · empieza por B","Termina en NO","B _ b _ i _ o"],
["Búho","Aves rapaces · 4 letras · empieza por B","Termina en HO","B _ h _"],
["Garza","Aves acuáticas · 5 letras · empieza por G · termina en a","Termina en ZA","G _ r _ a"],
["Alondra","Pájaros cantores · 7 letras · empieza por A","Termina en RA","A _ o _ d _ a"],
["Cigarra","Insectos · 7 letras · empieza por C","Termina en RA","C _ g _ r _ a"],
["Caimán","Reptiles · 6 letras · empieza por C","Termina en ÁN","C _ i _ á _"],
["Manatí","Mamíferos marinos · 6 letras · empieza por M","Termina en TÍ","M _ n _ t _"],
["Anchoa","Pescados · 6 letras · empieza por A","Termina en OA","A _ c _ o _"],
["Mejillón","Marisco · 8 letras · empieza por M","Termina en ÓN","M _ j _ l _ ó _"],
["Chinchilla","Roedores · 10 letras · empieza por C","Termina en LA","C _ i _ c _ i _ l _"],
["Chihuahua","Razas de perro · 9 letras · empieza por C","Termina en UA","C _ i _ u _ h _ a"],
["Cedro","Árboles de bosque · 5 letras · empieza por C","Termina en RO","C _ d _ o"],
["Limonero","Árboles frutales · 8 letras · empieza por L","Termina en RO","L _ m _ n _ r _"],
["Orquídea","Flores · 8 letras · empieza por O","Termina en EA","O _ q _ í _ e _"],
["Eneldo","Hierbas aromáticas · 6 letras · empieza por E","Termina en DO","E _ e _ d _"],
["Piña","Frutas · 4 letras · empieza por P · termina en a","Termina en ÑA","P _ ñ _"],
["Tomate","Hortalizas · 6 letras · empieza por T","Termina en TE","T _ m _ t _"],
["Soja","Legumbres y cereales · 4 letras · empieza por S","Termina en JA","S _ j _"],
["Castaña","Frutos secos · 7 letras · empieza por C","Termina en ÑA","C _ s _ a _ a"],
["Canelón","Pasta italiana · 7 letras · empieza por C","Termina en ÓN","C _ n _ l _ n"],
["Mousse","Postres · 6 letras · empieza por M","Termina en SE","M _ u _ s _"],
["Churro","Dulces españoles · 6 letras · empieza por C","Termina en RO","C _ u _ r _"],
["Chapata","Panadería · 7 letras · empieza por C","Termina en TA","C _ a _ a _ a"],
["Horchata","Bebidas sin alcohol · 8 letras · empieza por H","Termina en TA","H _ r _ h _ t _"],
["Gouda","Quesos · 5 letras · empieza por G","Termina en DA","G _ u _ a"],
["Empanadillas","Tapas y raciones · 12 letras · empieza por E","Termina en AS","E _ p _ n _ d _ l _ a _"],
["Boloñesa","Salsas · 8 letras · empieza por B · termina en a","Termina en SA","B _ l _ ñ _ s _"],
["Tenedor","Menaje · 7 letras · empieza por T","Termina en OR","T _ n _ d _ r"],
["Cuenco","Vajilla y cristalería · 6 letras · empieza por C","Termina en CO","C _ e _ c _"],
["Frigorífico","Electrodomésticos · 11 letras · empieza por F","Termina en CO","F _ i _ o _ í _ i _ o"],
["Escritorio","Muebles · 10 letras · empieza por E","Termina en IO","E _ c _ i _ o _ i _"],
["Bidé","Cuarto de baño · 4 letras · empieza por B","Termina en DÉ","B _ d _"],
["Terraza","Estancias de una casa · 7 letras · empieza por T","Termina en ZA","T _ r _ a _ a"],
["Chimenea","Elementos de un edificio · 8 letras · empieza por C","Termina en EA","C _ i _ e _ e _"],
["Sierra","Caja de herramientas · 6 letras · empieza por S","Termina en RA","S _ e _ r _"],
["Bisagra","Ferretería · 7 letras · empieza por B","Termina en RA","B _ s _ g _ a"],
["Azulejo","Materiales de obra · 7 letras · empieza por A","Termina en JO","A _ u _ e _ o"],
["Impermeable","Prendas de abrigo · 11 letras · empieza por I","Termina en LE","I _ p _ r _ e _ b _ e"],
["Camiseta","Ropa de calle · 8 letras · empieza por C","Termina en TA","C _ m _ s _ t _"],
["Alpargata","Calzado · 9 letras · empieza por A","Termina en TA","A _ p _ r _ a _ a"],
["Gorra","Complementos · 5 letras · empieza por G","Termina en RA","G _ r _ a"],
["Medalla","Joyas · 7 letras · empieza por M","Termina en LA","M _ d _ l _ a"],
["Botón","Costura · 5 letras · empieza por B","Termina en ÓN","B _ t _ n"],
["Nailon","Tejidos y fibras · 6 letras · empieza por N","Termina en ON","N _ i _ o _"],
["Coleta","Peluquería · 6 letras · empieza por C","Termina en TA","C _ l _ t _"],
["Delineador","Maquillaje · 10 letras · empieza por D","Termina en OR","D _ l _ n _ a _ o _"],
["Sacapuntas","Material escolar · 10 letras · empieza por S","Termina en AS","S _ c _ p _ n _ a _"],
["Física","Asignaturas · 6 letras · empieza por F","Termina en CA","F _ s _ c _"],
["Trapecio","Geometría · 8 letras · empieza por T","Termina en IO","T _ a _ e _ i _"],
["Comillas","Signos de escritura · 8 letras · empieza por C","Termina en AS","C _ m _ l _ a _"],
["Atlas","Biblioteca · 5 letras · empieza por A","Termina en AS","A _ l _ s"],
["Prólogo","Partes de un libro · 7 letras · empieza por P · termina en o","Termina en GO","P _ ó _ o _ o"],
["Memoria","Informática · 7 letras · empieza por M","Termina en IA","M _ m _ r _ a"],
["Mensaje","Teléfono móvil · 7 letras · empieza por M","Termina en JE","M _ n _ a _ e"],
["Misión","Videojuegos · 6 letras · empieza por M","Termina en ÓN","M _ s _ ó _"],
["Enfoque","Fotografía · 7 letras · empieza por E","Termina en UE","E _ f _ q _ e"],
["Plano","Rodaje de cine · 5 letras · empieza por P","Termina en NO","P _ a _ o"],
["Aventura","Géneros de cine · 8 letras · empieza por A","Termina en RA","A _ e _ t _ r _"],
["Público","Teatro y espectáculos · 7 letras · empieza por P","Termina en CO","P _ b _ i _ o"],
["Arpa","Instrumentos de cuerda · 4 letras · empieza por A","Termina en PA","A _ p _"],
["Trombón","Instrumentos de viento · 7 letras · empieza por T","Termina en ÓN","T _ o _ b _ n"],
["Xilófono","Percusión · 8 letras · empieza por X","Termina en NO","X _ l _ f _ n _"],
["Soul","Estilos musicales · 4 letras · empieza por S","Termina en UL","S _ u _"],
["Boceto","Pintura y dibujo · 6 letras · empieza por B","Termina en TO","B _ c _ t _"],
["Morado","Colores · 6 letras · empieza por M","Termina en DO","M _ r _ d _"],
["Tarjeta","Fútbol · 7 letras · empieza por T","Termina en TA","T _ r _ e _ a"],
["Rebote","Baloncesto · 6 letras · empieza por R","Termina en TE","R _ b _ t _"],
["Revés","Raqueta y pala · 5 letras · empieza por R","Termina en ÉS","R _ v _ s"],
["Piragüismo","Deportes de agua · 10 letras · empieza por P","Termina en MO","P _ r _ g _ i _ m _"],
["Cinta","Gimnasio · 5 letras · empieza por C","Termina en TA","C _ n _ a"],
["Lucha","Deportes de combate · 5 letras · empieza por L","Termina en HA","L _ c _ a"],
["Cantimplora","Montaña y acampada · 11 letras · empieza por C","Termina en RA","C _ n _ i _ p _ o _ a"],
["Bañador","Playa · 7 letras · empieza por B","Termina en OR","B _ ñ _ d _ r"],
["Pelota","Parque infantil · 6 letras · empieza por P","Termina en TA","P _ l _ t _"],
["Chapas","Juegos tradicionales · 6 letras · empieza por C","Termina en AS","C _ a _ a _"],
["Torre","Ajedrez · 5 letras · empieza por T","Termina en RE","T _ r _ e"],
["Pestaña","Rostro · 7 letras · empieza por P","Termina en ÑA","P _ s _ a _ a"],
["Riñón","Órganos del cuerpo · 5 letras · empieza por R","Termina en ÓN","R _ ñ _ n"],
["Húmero","Huesos · 6 letras · empieza por H","Termina en RO","H _ m _ r _"],
["Consulta","Hospital · 8 letras · empieza por C","Termina en TA","C _ n _ u _ t _"],
["Farmacéutico","Profesiones sanitarias · 12 letras · empieza por F","Termina en CO","F _ r _ a _ é _ t _ c _"],
["Cocinero","Oficios · 8 letras · empieza por C","Termina en RO","C _ c _ n _ r _"],
["Supermercado","Comercios · 12 letras · empieza por S","Termina en DO","S _ p _ r _ e _ c _ d _"],
["Tractor","Vehículos de carretera · 7 letras · empieza por T","Termina en OR","T _ a _ t _ r"],
["Motor","Partes del coche · 5 letras · empieza por M","Termina en OR","M _ t _ r"],
["Billete","Viaje en avión · 7 letras · empieza por B","Termina en TE","B _ l _ e _ e"],
["Estribor","Navegación · 8 letras · empieza por E","Termina en OR","E _ t _ i _ o _"],
["Balsa","Embarcaciones · 5 letras · empieza por B · termina en a","Termina en SA","B _ l _ a"],
["Trueno","Tiempo atmosférico · 6 letras · empieza por T","Termina en NO","T _ u _ n _"],
["Río","Paisajes · 3 letras · empieza por R","Termina en ÍO","R _ o"],
["Amatista","Piedras y minerales · 8 letras · empieza por A","Termina en TA","A _ a _ i _ t _"],
["Plomo","Metales · 5 letras · empieza por P · termina en o","Termina en MO","P _ o _ o"],
["Ogro","Fantasía · 4 letras · empieza por O","Termina en RO","O _ r _"],
["Garfio","Piratas · 6 letras · empieza por G","Termina en IO","G _ r _ i _"],
["Nochevieja","Fiestas · 10 letras · empieza por N","Termina en JA","N _ c _ e _ i _ j _"],
["Guepardo","Felinos · 8 letras · empieza por G","Termina en DO","G _ e _ a _ d _"],
["Tití","Primates · 4 letras · empieza por T","Termina en TÍ","T _ t _"],
["Lechuza","Aves rapaces · 7 letras · empieza por L","Termina en ZA","L _ c _ u _ a"],
["Cigüeña","Aves acuáticas · 7 letras · empieza por C","Termina en ÑA","C _ g _ e _ a"],
["Verderón","Pájaros cantores · 8 letras · empieza por V","Termina en ÓN","V _ r _ e _ ó _"],
["Libélula","Insectos · 8 letras · empieza por L","Termina en LA","L _ b _ l _ l _"],
["Serpiente","Reptiles · 9 letras · empieza por S","Termina en TE","S _ r _ i _ n _ e"],
["Narval","Mamíferos marinos · 6 letras · empieza por N","Termina en AL","N _ r _ a _"],
["Trucha","Pescados · 6 letras · empieza por T","Termina en HA","T _ u _ h _"],
["Almeja","Marisco · 6 letras · empieza por A","Termina en JA","A _ m _ j _"],
["Marmota","Roedores · 7 letras · empieza por M","Termina en TA","M _ r _ o _ a"],
["Burro","Animales de granja · 5 letras · empieza por B","Termina en RO","B _ r _ o"],
["Mastín","Razas de perro · 6 letras · empieza por M","Termina en ÍN","M _ s _ í _"],
["Ciprés","Árboles de bosque · 6 letras · empieza por C","Termina en ÉS","C _ p _ é _"],
["Naranjo","Árboles frutales · 7 letras · empieza por N","Termina en JO","N _ r _ n _ o"],
["Lirio","Flores · 5 letras · empieza por L","Termina en IO","L _ r _ o"],
["Hierbabuena","Hierbas aromáticas · 11 letras · empieza por H","Termina en NA","H _ e _ b _ b _ e _ a"],
["Pimentón","Especias · 8 letras · empieza por P · termina en n","Termina en ÓN","P _ m _ n _ ó _"],
["Fresa","Frutas · 5 letras · empieza por F","Termina en SA","F _ e _ a"],
["Pepino","Hortalizas · 6 letras · empieza por P","Termina en NO","P _ p _ n _"],
["Trigo","Legumbres y cereales · 5 letras · empieza por T","Termina en GO","T _ i _ o"],
["Piñón","Frutos secos · 5 letras · empieza por P","Termina en ÓN","P _ ñ _ n"],
["Tortellini","Pasta italiana · 10 letras · empieza por T","Termina en NI","T _ r _ e _ l _ n _"],
["Gelatina","Postres · 8 letras · empieza por G","Termina en NA","G _ l _ t _ n _"],
["Ensaimada","Dulces españoles · 9 letras · empieza por E","Termina en DA","E _ s _ i _ a _ a"],
["Levadura","Panadería · 8 letras · empieza por L","Termina en RA","L _ v _ d _ r _"],
["Agua","Bebidas sin alcohol · 4 letras · empieza por A","Termina en UA","A _ u _"],
["Roquefort","Quesos · 9 letras · empieza por R","Termina en RT","R _ q _ e _ o _ t"],
["Jamón","Tapas y raciones · 5 letras · empieza por J","Termina en ÓN","J _ m _ n"],
["Carbonara","Salsas · 9 letras · empieza por C","Termina en RA","C _ r _ o _ a _ a"],
["Cuchara","Menaje · 7 letras · empieza por C · termina en a","Termina en RA","C _ c _ a _ a"],
["Tetera","Vajilla y cristalería · 6 letras · empieza por T","Termina en RA","T _ t _ r _"],
["Armario","Muebles · 7 letras · empieza por A","Termina en IO","A _ m _ r _ o"],
["Cojín","Ropa de cama y baño · 5 letras · empieza por C","Termina en ÍN","C _ j _ n"],
["Patio","Estancias de una casa · 5 letras · empieza por P","Termina en IO","P _ t _ o"],
["Ventana","Elementos de un edificio · 7 letras · empieza por V","Termina en NA","V _ n _ a _ a"],
["Lima","Caja de herramientas · 4 letras · empieza por L","Termina en MA","L _ m _"],
["Baldosa","Materiales de obra · 7 letras · empieza por B","Termina en SA","B _ l _ o _ a"],
["Guantes","Prendas de abrigo · 7 letras · empieza por G","Termina en ES","G _ a _ t _ s"],
["Vaqueros","Ropa de calle · 8 letras · empieza por V","Termina en OS","V _ q _ e _ o _"],
["Zueco","Calzado · 5 letras · empieza por Z","Termina en CO","Z _ e _ o"],
["Gargantilla","Joyas · 11 letras · empieza por G","Termina en LA","G _ r _ a _ t _ l _ a"],
["Madeja","Costura · 6 letras · empieza por M","Termina en JA","M _ d _ j _"],
["Poliéster","Tejidos y fibras · 9 letras · empieza por P","Termina en ER","P _ l _ é _ t _ r"],
["Trenza","Peluquería · 6 letras · empieza por T","Termina en ZA","T _ e _ z _"],
["Corrector","Maquillaje · 9 letras · empieza por C","Termina en OR","C _ r _ e _ t _ r"],
["Regla","Material escolar · 5 letras · empieza por R","Termina en LA","R _ g _ a"],
["Química","Asignaturas · 7 letras · empieza por Q","Termina en CA","Q _ í _ i _ a"],
["Óvalo","Geometría · 5 letras · empieza por Ó","Termina en LO","Ó _ a _ o"],
["Diéresis","Signos de escritura · 8 letras · empieza por D","Termina en IS","D _ é _ e _ i _"],
["Revista","Biblioteca · 7 letras · empieza por R","Termina en TA","R _ v _ s _ a"],
["Epílogo","Partes de un libro · 7 letras · empieza por E","Termina en GO","E _ í _ o _ o"],
["Contacto","Teléfono móvil · 8 letras · empieza por C · termina en o","Termina en TO","C _ n _ a _ t _"],
["Recompensa","Videojuegos · 10 letras · empieza por R","Termina en SA","R _ c _ m _ e _ s _"],
["Zoom","Fotografía · 4 letras · empieza por Z","Termina en OM","Z _ o _"],
["Escena","Rodaje de cine · 6 letras · empieza por E","Termina en NA","E _ c _ n _"],
["Fantasía","Géneros de cine · 8 letras · empieza por F","Termina en ÍA","F _ n _ a _ í _"],
["Aplauso","Teatro y espectáculos · 7 letras · empieza por A","Termina en SO","A _ l _ u _ o"],
["Laúd","Instrumentos de cuerda · 4 letras · empieza por L","Termina en ÚD","L _ ú _"],
["Tuba","Instrumentos de viento · 4 letras · empieza por T","Termina en BA","T _ b _"],
["Maracas","Percusión · 7 letras · empieza por M","Termina en AS","M _ r _ c _ s"],
["Sevillanas","Bailes · 10 letras · empieza por S","Termina en AS","S _ v _ l _ a _ a _"],
["Reggae","Estilos musicales · 6 letras · empieza por R","Termina en AE","R _ g _ a _"],
["Acuarela","Pintura y dibujo · 8 letras · empieza por A","Termina en LA","A _ u _ r _ l _"],
["Blanco","Colores · 6 letras · empieza por B","Termina en CO","B _ a _ c _"],
["Portero","Fútbol · 7 letras · empieza por P · termina en o","Termina en RO","P _ r _ e _ o"],
["Asistencia","Baloncesto · 10 letras · empieza por A","Termina en IA","A _ i _ t _ n _ i _"],
["Volea","Raqueta y pala · 5 letras · empieza por V","Termina en EA","V _ l _ a"],
["Buceo","Deportes de agua · 5 letras · empieza por B","Termina en EO","B _ c _ o"],
["Aikido","Deportes de combate · 6 letras · empieza por A","Termina en DO","A _ k _ d _"],
["Bikini","Playa · 6 letras · empieza por B","Termina en NI","B _ k _ n _"],
["Trompo","Juguetes · 6 letras · empieza por T","Termina en PO","T _ o _ p _"],
["Carreras","Juegos tradicionales · 8 letras · empieza por C","Termina en AS","C _ r _ e _ a _"],
["Peón","Ajedrez · 4 letras · empieza por P","Termina en ÓN","P _ ó _"],
["Mano","Cuerpo humano · 4 letras · empieza por M","Termina en NO","M _ n _"],
["Párpado","Rostro · 7 letras · empieza por P · termina en o","Termina en DO","P _ r _ a _ o"],
["Intestino","Órganos del cuerpo · 9 letras · empieza por I","Termina en NO","I _ t _ s _ i _ o"],
["Clavícula","Huesos · 9 letras · empieza por C","Termina en LA","C _ a _ í _ u _ a"],
["Urgencias","Hospital · 9 letras · empieza por U","Termina en AS","U _ g _ n _ i _ s"],
["Psicólogo","Profesiones sanitarias · 9 letras · empieza por P","Termina en GO","P _ i _ ó _ o _ o"],
["Camarero","Oficios · 8 letras · empieza por C · termina en o","Termina en RO","C _ m _ r _ r _"],
["Paso","Ciudad · 4 letras · empieza por P","Termina en SO","P _ s _"],
["Librería","Comercios · 8 letras · empieza por L","Termina en ÍA","L _ b _ e _ í _"],
["Furgoneta","Vehículos de carretera · 9 letras · empieza por F","Termina en TA","F _ r _ o _ e _ a"],
["Depósito","Partes del coche · 8 letras · empieza por D","Termina en TO","D _ p _ s _ t _"],
["Pasaporte","Viaje en avión · 9 letras · empieza por P","Termina en TE","P _ s _ p _ r _ e"],
["Mástil","Navegación · 6 letras · empieza por M","Termina en IL","M _ s _ i _"],
["Crucero","Embarcaciones · 7 letras · empieza por C","Termina en RO","C _ u _ e _ o"],
["Relámpago","Tiempo atmosférico · 9 letras · empieza por R","Termina en GO","R _ l _ m _ a _ o"],
["Lago","Paisajes · 4 letras · empieza por L","Termina en GO","L _ g _"],
["Turquesa","Piedras y minerales · 8 letras · empieza por T","Termina en SA","T _ r _ u _ s _"],
["Aluminio","Metales · 8 letras · empieza por A","Termina en IO","A _ u _ i _ i _"],
["Gigante","Fantasía · 7 letras · empieza por G","Termina en TE","G _ g _ n _ e"],
["Sable","Piratas · 5 letras · empieza por S","Termina en LE","S _ b _ e"],
["Interrogatorio","Misterio · 14 letras · empieza por I","Termina en IO","I _ t _ r _ o _ a _ o _ i _"],
["Regalo","Fiestas · 6 letras · empieza por R","Termina en LO","R _ g _ l _"],
["Pantera","Felinos · 7 letras · empieza por P","Termina en RA","P _ n _ e _ a"],
["Bonobo","Primates · 6 letras · empieza por B","Termina en BO","B _ n _ b _"],
["Milano","Aves rapaces · 6 letras · empieza por M","Termina en NO","M _ l _ n _"],
["Ibis","Aves acuáticas · 4 letras · empieza por I","Termina en IS","I _ i _"],
["Zorzal","Pájaros cantores · 6 letras · empieza por Z","Termina en AL","Z _ r _ a _"],
["Mariquita","Insectos · 9 letras · empieza por M","Termina en TA","M _ r _ q _ i _ a"],
["Lagartija","Reptiles · 9 letras · empieza por L","Termina en JA","L _ g _ r _ i _ a"],
["Beluga","Mamíferos marinos · 6 letras · empieza por B","Termina en GA","B _ l _ g _"],
["Dorada","Pescados · 6 letras · empieza por D","Termina en DA","D _ r _ d _"],
["Berberecho","Marisco · 10 letras · empieza por B","Termina en HO","B _ r _ e _ e _ h _"],
["Capibara","Roedores · 8 letras · empieza por C","Termina en RA","C _ p _ b _ r _"],
["Pavo","Animales de granja · 4 letras · empieza por P","Termina en VO","P _ v _"],
["Bóxer","Razas de perro · 5 letras · empieza por B","Termina en ER","B _ x _ r"],
["Encina","Árboles de bosque · 6 letras · empieza por E","Termina en NA","E _ c _ n _"],
["Olivo","Árboles frutales · 5 letras · empieza por O","Termina en VO","O _ i _ o"],
["Violeta","Flores · 7 letras · empieza por V","Termina en TA","V _ o _ e _ a"],
["Menta","Hierbas aromáticas · 5 letras · empieza por M","Termina en TA","M _ n _ a"],
["Azafrán","Especias · 7 letras · empieza por A","Termina en ÁN","A _ a _ r _ n"],
["Sandía","Frutas · 6 letras · empieza por S","Termina en ÍA","S _ n _ í _"],
["Puerro","Hortalizas · 6 letras · empieza por P · termina en o","Termina en RO","P _ e _ r _"],
["Maíz","Legumbres y cereales · 4 letras · empieza por M","Termina en ÍZ","M _ í _"],
["Macadamia","Frutos secos · 9 letras · empieza por M","Termina en IA","M _ c _ d _ m _ a"],
["Ñoqui","Pasta italiana · 5 letras · empieza por Ñ","Termina en UI","Ñ _ q _ i"],
["Tiramisú","Postres · 8 letras · empieza por T","Termina en SÚ","T _ r _ m _ s _"],
["Pestiño","Dulces españoles · 7 letras · empieza por P","Termina en ÑO","P _ s _ i _ o"],
["Harina","Panadería · 6 letras · empieza por H · termina en a","Termina en NA","H _ r _ n _"],
["Leche","Bebidas sin alcohol · 5 letras · empieza por L","Termina en HE","L _ c _ e"],
["Feta","Quesos · 4 letras · empieza por F","Termina en TA","F _ t _"],
["Ensaladilla","Tapas y raciones · 11 letras · empieza por E","Termina en LA","E _ s _ l _ d _ l _ a"],
["Vinagreta","Salsas · 9 letras · empieza por V","Termina en TA","V _ n _ g _ e _ a"],
["Tabla","Menaje · 5 letras · empieza por T","Termina en LA","T _ b _ a"],
["Fuente","Vajilla y cristalería · 6 letras · empieza por F","Termina en TE","F _ e _ t _"],
["Plancha","Electrodomésticos · 7 letras · empieza por P","Termina en HA","P _ a _ c _ a"],
["Estantería","Muebles · 10 letras · empieza por E · termina en a","Termina en ÍA","E _ t _ n _ e _ í _"],
["Albornoz","Ropa de cama y baño · 8 letras · empieza por A","Termina en OZ","A _ b _ r _ o _"],
["Desagüe","Cuarto de baño · 7 letras · empieza por D","Termina en ÜE","D _ s _ g _ e"],
["Garaje","Estancias de una casa · 6 letras · empieza por G","Termina en JE","G _ r _ j _"],
["Persiana","Elementos de un edificio · 8 letras · empieza por P","Termina en NA","P _ r _ i _ n _"],
["Brocha","Caja de herramientas · 6 letras · empieza por B","Termina en HA","B _ o _ h _"],
["Cadena","Ferretería · 6 letras · empieza por C","Termina en NA","C _ d _ n _"],
["Mármol","Materiales de obra · 6 letras · empieza por M","Termina en OL","M _ r _ o _"],
["Gorro","Prendas de abrigo · 5 letras · empieza por G","Termina en RO","G _ r _ o"],
["Traje","Ropa de calle · 5 letras · empieza por T","Termina en JE","T _ a _ e"],
["Botín","Calzado · 5 letras · empieza por B","Termina en ÍN","B _ t _ n"],
["Abanico","Complementos · 7 letras · empieza por A","Termina en CO","A _ a _ i _ o"],
["Bordado","Costura · 7 letras · empieza por B","Termina en DO","B _ r _ a _ o"],
["Cuero","Tejidos y fibras · 5 letras · empieza por C","Termina en RO","C _ e _ o"],
["Moño","Peluquería · 4 letras · empieza por M","Termina en ÑO","M _ ñ _"],
["Esmalte","Maquillaje · 7 letras · empieza por E","Termina en TE","E _ m _ l _ e"],
["Compás","Material escolar · 6 letras · empieza por C","Termina en ÁS","C _ m _ á _"],
["Música","Asignaturas · 6 letras · empieza por M","Termina en CA","M _ s _ c _"],
["Esfera","Geometría · 6 letras · empieza por E","Termina en RA","E _ f _ r _"],
["Exclamación","Signos de escritura · 11 letras · empieza por E","Termina en ÓN","E _ c _ a _ a _ i _ n"],
["Periódico","Biblioteca · 9 letras · empieza por P","Termina en CO","P _ r _ ó _ i _ o"],
["Ilustración","Partes de un libro · 11 letras · empieza por I","Termina en ÓN","I _ u _ t _ a _ i _ n"],
["Escáner","Informática · 7 letras · empieza por E","Termina en ER","E _ c _ n _ r"],
["Alarma","Teléfono móvil · 6 letras · empieza por A","Termina en MA","A _ a _ m _"],
["Personaje","Videojuegos · 9 letras · empieza por P","Termina en JE","P _ r _ o _ a _ e"],
["Retrato","Fotografía · 7 letras · empieza por R","Termina en TO","R _ t _ a _ o"],
["Doblaje","Rodaje de cine · 7 letras · empieza por D","Termina en JE","D _ b _ a _ e"],
["Animación","Géneros de cine · 9 letras · empieza por A","Termina en ÓN","A _ i _ a _ i _ n"],
["Camerino","Teatro y espectáculos · 8 letras · empieza por C","Termina en NO","C _ m _ r _ n _"],
["Ukelele","Instrumentos de cuerda · 7 letras · empieza por U","Termina en LE","U _ e _ e _ e"],
["Trompa","Instrumentos de viento · 6 letras · empieza por T","Termina en PA","T _ o _ p _"],
["Castañuelas","Percusión · 11 letras · empieza por C","Termina en AS","C _ s _ a _ u _ l _ s"],
["Pasodoble","Bailes · 9 letras · empieza por P","Termina en LE","P _ s _ d _ b _ e"],
["Metal","Estilos musicales · 5 letras · empieza por M","Termina en AL","M _ t _ l"],
["Óleo","Pintura y dibujo · 4 letras · empieza por Ó","Termina en EO","Ó _ e _"],
["Negro","Colores · 5 letras · empieza por N","Termina en RO","N _ g _ o"],
["Delantero","Fútbol · 9 letras · empieza por D","Termina en RO","D _ l _ n _ e _ o"],
["Tapón","Baloncesto · 5 letras · empieza por T","Termina en ÓN","T _ p _ n"],
["Red","Raqueta y pala · 3 letras · empieza por R","Termina en ED","R _ d"],
["Peso","Atletismo · 4 letras · empieza por P","Termina en SO","P _ s _"],
["Esquí","Deportes de agua · 5 letras · empieza por E","Termina en UÍ","E _ q _ í"],
["Polea","Gimnasio · 5 letras · empieza por P","Termina en EA","P _ l _ a"],
["Kendo","Deportes de combate · 5 letras · empieza por K","Termina en DO","K _ n _ o"],
["Flotador","Playa · 8 letras · empieza por F","Termina en OR","F _ o _ a _ o _"],
["Yoyo","Juguetes · 4 letras · empieza por Y","Termina en YO","Y _ y _"],
["Sillas","Juegos tradicionales · 6 letras · empieza por S","Termina en AS","S _ l _ a _"],
["Dedo","Cuerpo humano · 4 letras · empieza por D","Termina en DO","D _ d _"],
["Mejilla","Rostro · 7 letras · empieza por M","Termina en LA","M _ j _ l _ a"],
["Páncreas","Órganos del cuerpo · 8 letras · empieza por P","Termina en AS","P _ n _ r _ a _"],
["Costilla","Huesos · 8 letras · empieza por C","Termina en LA","C _ s _ i _ l _"],
["Vacuna","Hospital · 6 letras · empieza por V","Termina en NA","V _ c _ n _"],
["Radiólogo","Profesiones sanitarias · 9 letras · empieza por R","Termina en GO","R _ d _ ó _ o _ o"],
["Conductor","Oficios · 9 letras · empieza por C","Termina en OR","C _ n _ u _ t _ r"],
["Farola","Ciudad · 6 letras · empieza por F","Termina en LA","F _ r _ l _"],
["Papelería","Comercios · 9 letras · empieza por P · termina en a","Termina en ÍA","P _ p _ l _ r _ a"],
["Taxi","Vehículos de carretera · 4 letras · empieza por T","Termina en XI","T _ x _"],
["Rueda","Partes del coche · 5 letras · empieza por R","Termina en DA","R _ e _ a"],
["Despegue","Viaje en avión · 8 letras · empieza por D","Termina en UE","D _ s _ e _ u _"],
["Cubierta","Navegación · 8 letras · empieza por C","Termina en TA","C _ b _ e _ t _"],
["Fragata","Embarcaciones · 7 letras · empieza por F","Termina en TA","F _ a _ a _ a"],
["Meteorito","Astronomía · 9 letras · empieza por M","Termina en TO","M _ t _ o _ i _ o"],
["Rayo","Tiempo atmosférico · 4 letras · empieza por R","Termina en YO","R _ y _"],
["Bosque","Paisajes · 6 letras · empieza por B","Termina en UE","B _ s _ u _"],
["Topacio","Piedras y minerales · 7 letras · empieza por T","Termina en IO","T _ p _ c _ o"],
["Zinc","Metales · 4 letras · empieza por Z","Termina en NC","Z _ n _"],
["Mago","Fantasía · 4 letras · empieza por M","Termina en GO","M _ g _"],
["Bandera","Piratas · 7 letras · empieza por B","Termina en RA","B _ n _ e _ a"],
["Secreto","Misterio · 7 letras · empieza por S","Termina en TO","S _ c _ e _ o"],
["León","Felinos · 4 letras · empieza por L","Termina en ÓN","L _ ó _"],
["Gibón","Primates · 5 letras · empieza por G","Termina en ÓN","G _ b _ n"],
["Cernícalo","Aves rapaces · 9 letras · empieza por C","Termina en LO","C _ r _ í _ a _ o"],
["Albatros","Aves acuáticas · 8 letras · empieza por A","Termina en OS","A _ b _ t _ o _"],
["Pinzón","Pájaros cantores · 6 letras · empieza por P","Termina en ÓN","P _ n _ ó _"],
["Mariposa","Insectos · 8 letras · empieza por M","Termina en SA","M _ r _ p _ s _"],
["Cobra","Reptiles · 5 letras · empieza por C","Termina en RA","C _ b _ a"],
["Cachalote","Mamíferos marinos · 9 letras · empieza por C","Termina en TE","C _ c _ a _ o _ e"],
["Lubina","Pescados · 6 letras · empieza por L","Termina en NA","L _ b _ n _"],
["Vieira","Marisco · 6 letras · empieza por V","Termina en RA","V _ e _ r _"],
["Puercoespín","Roedores · 11 letras · empieza por P","Termina en ÍN","P _ e _ c _ e _ p _ n"],
["Gallo","Animales de granja · 5 letras · empieza por G","Termina en LO","G _ l _ o"],
["Bulldog","Razas de perro · 7 letras · empieza por B","Termina en OG","B _ l _ d _ g"],
["Alcornoque","Árboles de bosque · 10 letras · empieza por A","Termina en UE","A _ c _ r _ o _ u _"],
["Almendro","Árboles frutales · 8 letras · empieza por A","Termina en RO","A _ m _ n _ r _"],
["Azucena","Flores · 7 letras · empieza por A · termina en a","Termina en NA","A _ u _ e _ a"],
["Cilantro","Hierbas aromáticas · 8 letras · empieza por C","Termina en RO","C _ l _ n _ r _"],
["Vainilla","Especias · 8 letras · empieza por V","Termina en LA","V _ i _ i _ l _"],
["Melón","Frutas · 5 letras · empieza por M","Termina en ÓN","M _ l _ n"],
["Lechuga","Hortalizas · 7 letras · empieza por L","Termina en GA","L _ c _ u _ a"],
["Cebada","Legumbres y cereales · 6 letras · empieza por C","Termina en DA","C _ b _ d _"],
["Fusilli","Pasta italiana · 7 letras · empieza por F","Termina en LI","F _ s _ l _ i"],
["Buñuelo","Dulces españoles · 7 letras · empieza por B","Termina en LO","B _ ñ _ e _ o"],
["Masa","Panadería · 4 letras · empieza por M","Termina en SA","M _ s _"],
["Cacao","Bebidas sin alcohol · 5 letras · empieza por C","Termina en AO","C _ c _ o"],
["Emmental","Quesos · 8 letras · empieza por E","Termina en AL","E _ m _ n _ a _"],
["Barbacoa","Salsas · 8 letras · empieza por B · termina en a · segunda letra a","Termina en OA","B _ r _ a _ o _"],
["Espátula","Menaje · 8 letras · empieza por E","Termina en LA","E _ p _ t _ l _"],
["Sopera","Vajilla y cristalería · 6 letras · empieza por S","Termina en RA","S _ p _ r _"],
["Cafetera","Electrodomésticos · 8 letras · empieza por C","Termina en RA","C _ f _ t _ r _"],
["Vitrina","Muebles · 7 letras · empieza por V","Termina en NA","V _ t _ i _ a"],
["Mampara","Cuarto de baño · 7 letras · empieza por M","Termina en RA","M _ m _ a _ a"],
["Desván","Estancias de una casa · 6 letras · empieza por D","Termina en ÁN","D _ s _ á _"],
["Puerta","Elementos de un edificio · 6 letras · empieza por P · termina en a","Termina en TA","P _ e _ t _"],
["Muelle","Ferretería · 6 letras · empieza por M","Termina en LE","M _ e _ l _"],
["Granito","Materiales de obra · 7 letras · empieza por G","Termina en TO","G _ a _ i _ o"],
["Chaleco","Prendas de abrigo · 7 letras · empieza por C","Termina en CO","C _ a _ e _ o"],
["Corbata","Ropa de calle · 7 letras · empieza por C","Termina en TA","C _ r _ a _ a"],
["Tacón","Calzado · 5 letras · empieza por T","Termina en ÓN","T _ c _ n"],
["Sortija","Joyas · 7 letras · empieza por S","Termina en JA","S _ r _ i _ a"],
["Costura","Costura · 7 letras · empieza por C","Termina en RA","C _ s _ u _ a"],
["Satén","Tejidos y fibras · 5 letras · empieza por S","Termina en ÉN","S _ t _ n"],
["Gomina","Peluquería · 6 letras · empieza por G","Termina en NA","G _ m _ n _"],
["Escuadra","Material escolar · 8 letras · empieza por E","Termina en RA","E _ c _ a _ r _"],
["Dibujo","Asignaturas · 6 letras · empieza por D","Termina en JO","D _ b _ j _"],
["Cubo","Geometría · 4 letras · empieza por C","Termina en BO","C _ b _"],
["Interrogación","Signos de escritura · 13 letras · empieza por I","Termina en ÓN","I _ t _ r _ o _ a _ i _ n"],
["Cómic","Biblioteca · 5 letras · empieza por C","Termina en IC","C _ m _ c"],
["Título","Partes de un libro · 6 letras · empieza por T","Termina en LO","T _ t _ l _"],
["Monitor","Informática · 7 letras · empieza por M · termina en r","Termina en OR","M _ n _ t _ r"],
["Avatar","Videojuegos · 6 letras · empieza por A","Termina en AR","A _ a _ a _"],
["Paisaje","Fotografía · 7 letras · empieza por P","Termina en JE","P _ i _ a _ e"],
["Vestuario","Rodaje de cine · 9 letras · empieza por V","Termina en IO","V _ s _ u _ r _ o"],
["Western","Géneros de cine · 7 letras · empieza por W","Termina en RN","W _ s _ e _ n"],
["Función","Teatro y espectáculos · 7 letras · empieza por F","Termina en ÓN","F _ n _ i _ n"],
["Banjo","Instrumentos de cuerda · 5 letras · empieza por B","Termina en JO","B _ n _ o"],
["Armónica","Instrumentos de viento · 8 letras · empieza por A","Termina en CA","A _ m _ n _ c _"],
["Pandereta","Percusión · 9 letras · empieza por P · termina en a","Termina en TA","P _ n _ e _ e _ a"],
["Jota","Bailes · 4 letras · empieza por J","Termina en TA","J _ t _"],
["Punk","Estilos musicales · 4 letras · empieza por P","Termina en NK","P _ n _"],
["Carboncillo","Pintura y dibujo · 11 letras · empieza por C","Termina en LO","C _ r _ o _ c _ l _ o"],
["Gris","Colores · 4 letras · empieza por G","Termina en IS","G _ i _"],
["Defensa","Fútbol · 7 letras · empieza por D","Termina en SA","D _ f _ n _ a"],
["Salto","Atletismo · 5 letras · empieza por S","Termina en TO","S _ l _ o"],
["Windsurf","Deportes de agua · 8 letras · empieza por W","Termina en RF","W _ n _ s _ r _"],
["Colchoneta","Gimnasio · 10 letras · empieza por C","Termina en TA","C _ l _ h _ n _ t _"],
["Kickboxing","Deportes de combate · 10 letras · empieza por K","Termina en NG","K _ c _ b _ x _ n _"],
["Fogata","Montaña y acampada · 6 letras · empieza por F","Termina en TA","F _ g _ t _"],
["Hamaca","Playa · 6 letras · empieza por H","Termina en CA","H _ m _ c _"],
["Patín","Parque infantil · 5 letras · empieza por P","Termina en ÍN","P _ t _ n"],
["Sonajero","Juguetes · 8 letras · empieza por S","Termina en RO","S _ n _ j _ r _"],
["Jaque","Ajedrez · 5 letras · empieza por J","Termina en UE","J _ q _ e"],
["Pecho","Cuerpo humano · 5 letras · empieza por P","Termina en HO","P _ c _ o"],
["Frente","Rostro · 6 letras · empieza por F","Termina en TE","F _ e _ t _"],
["Bazo","Órganos del cuerpo · 4 letras · empieza por B","Termina en ZO","B _ z _"],
["Cráneo","Huesos · 6 letras · empieza por C · termina en o","Termina en EO","C _ á _ e _"],
["Jeringuilla","Hospital · 11 letras · empieza por J","Termina en LA","J _ r _ n _ u _ l _ a"],
["Veterinario","Profesiones sanitarias · 11 letras · empieza por V","Termina en IO","V _ t _ r _ n _ r _ o"],
["Herrero","Oficios · 7 letras · empieza por H","Termina en RO","H _ r _ e _ o"],
["Floristería","Comercios · 11 letras · empieza por F","Termina en ÍA","F _ o _ i _ t _ r _ a"],
["Grúa","Vehículos de carretera · 4 letras · empieza por G","Termina en ÚA","G _ ú _"],
["Neumático","Partes del coche · 9 letras · empieza por N","Termina en CO","N _ u _ á _ i _ o"],
["Aterrizaje","Viaje en avión · 10 letras · empieza por A · termina en e","Termina en JE","A _ e _ r _ z _ j _"],
["Camarote","Navegación · 8 letras · empieza por C · termina en e","Termina en TE","C _ m _ r _ t _"],
["Galeón","Embarcaciones · 6 letras · empieza por G","Termina en ÓN","G _ l _ ó _"],
["Galaxia","Astronomía · 7 letras · empieza por G","Termina en IA","G _ l _ x _ a"],
["Tormenta","Tiempo atmosférico · 8 letras · empieza por T","Termina en TA","T _ r _ e _ t _"],
["Selva","Paisajes · 5 letras · empieza por S","Termina en VA","S _ l _ a"],
["Ópalo","Piedras y minerales · 5 letras · empieza por Ó","Termina en LO","Ó _ a _ o"],
["Níquel","Metales · 6 letras · empieza por N","Termina en EL","N _ q _ e _"],
["Bruja","Fantasía · 5 letras · empieza por B","Termina en JA","B _ u _ a"],
["Calavera","Piratas · 8 letras · empieza por C","Termina en RA","C _ l _ v _ r _"],
["Enigma","Misterio · 6 letras · empieza por E","Termina en MA","E _ i _ m _"],
["Confeti","Fiestas · 7 letras · empieza por C","Termina en TI","C _ n _ e _ i"],
["Ocelote","Felinos · 7 letras · empieza por O","Termina en TE","O _ e _ o _ e"],
["Mandril","Primates · 7 letras · empieza por M","Termina en IL","M _ n _ r _ l"],
["Cóndor","Aves rapaces · 6 letras · empieza por C","Termina en OR","C _ n _ o _"],
["Frailecillo","Aves acuáticas · 11 letras · empieza por F","Termina en LO","F _ a _ l _ c _ l _ o"],
["Gorrión","Pájaros cantores · 7 letras · empieza por G","Termina en ÓN","G _ r _ i _ n"],
["Termita","Insectos · 7 letras · empieza por T","Termina en TA","T _ r _ i _ a"],
["Pitón","Reptiles · 5 letras · empieza por P","Termina en ÓN","P _ t _ n"],
["Marsopa","Mamíferos marinos · 7 letras · empieza por M","Termina en PA","M _ r _ o _ a"],
["Besugo","Pescados · 6 letras · empieza por B","Termina en GO","B _ s _ g _"],
["Navaja","Marisco · 6 letras · empieza por N","Termina en JA","N _ v _ j _"],
["Lirón","Roedores · 5 letras · empieza por L","Termina en ÓN","L _ r _ n"],
["Conejo","Animales de granja · 6 letras · empieza por C","Termina en JO","C _ n _ j _"],
["Teckel","Razas de perro · 6 letras · empieza por T","Termina en EL","T _ c _ e _"],
["Arce","Árboles de bosque · 4 letras · empieza por A","Termina en CE","A _ c _"],
["Nogal","Árboles frutales · 5 letras · empieza por N","Termina en AL","N _ g _ l"],
["Jazmín","Flores · 6 letras · empieza por J","Termina en ÍN","J _ z _ í _"],
["Salvia","Hierbas aromáticas · 6 letras · empieza por S","Termina en IA","S _ l _ i _"],
["Mostaza","Especias · 7 letras · empieza por M","Termina en ZA","M _ s _ a _ a"],
["Ciruela","Frutas · 7 letras · empieza por C","Termina en LA","C _ r _ e _ a"],
["Espinaca","Hortalizas · 8 letras · empieza por E","Termina en CA","E _ p _ n _ c _"],
["Avena","Legumbres y cereales · 5 letras · empieza por A","Termina en NA","A _ e _ a"],
["Penne","Pasta italiana · 5 letras · empieza por P","Termina en NE","P _ n _ e"],
["Pudin","Postres · 5 letras · empieza por P","Termina en IN","P _ d _ n"],
["Rosquilla","Dulces españoles · 9 letras · empieza por R","Termina en LA","R _ s _ u _ l _ a"],
["Corteza","Panadería · 7 letras · empieza por C · termina en a","Termina en ZA","C _ r _ e _ a"],
["Té","Bebidas sin alcohol · 2 letras · empieza por T","Termina en TÉ","T _"],
["Cabrales","Quesos · 8 letras · empieza por C","Termina en ES","C _ b _ a _ e _"],
["Albóndigas","Tapas y raciones · 10 letras · empieza por A","Termina en AS","A _ b _ n _ i _ a _"],
["Guacamole","Salsas · 9 letras · empieza por G","Termina en LE","G _ a _ a _ o _ e"],
["Bandeja","Menaje · 7 letras · empieza por B","Termina en JA","B _ n _ e _ a"],
["Salero","Vajilla y cristalería · 6 letras · empieza por S · termina en o","Termina en RO","S _ l _ r _"],
["Licuadora","Electrodomésticos · 9 letras · empieza por L","Termina en RA","L _ c _ a _ o _ a"],
["Aparador","Muebles · 8 letras · empieza por A","Termina en OR","A _ a _ a _ o _"],
["Alfombra","Ropa de cama y baño · 8 letras · empieza por A · termina en a","Termina en RA","A _ f _ m _ r _"],
["Esponja","Cuarto de baño · 7 letras · empieza por E","Termina en JA","E _ p _ n _ a"],
["Sótano","Estancias de una casa · 6 letras · empieza por S","Termina en NO","S _ t _ n _"],
["Timbre","Elementos de un edificio · 6 letras · empieza por T · termina en e","Termina en RE","T _ m _ r _"],
["Metro","Caja de herramientas · 5 letras · empieza por M","Termina en RO","M _ t _ o"],
["Remache","Ferretería · 7 letras · empieza por R","Termina en HE","R _ m _ c _ e"],
["Pizarra","Materiales de obra · 7 letras · empieza por P","Termina en RA","P _ z _ r _ a"],
["Jersey","Prendas de abrigo · 6 letras · empieza por J","Termina en EY","J _ r _ e _"],
["Americana","Ropa de calle · 9 letras · empieza por A","Termina en NA","A _ e _ i _ a _ a"],
["Náutico","Calzado · 7 letras · empieza por N","Termina en CO","N _ u _ i _ o"],
["Gafas","Complementos · 5 letras · empieza por G · termina en s","Termina en AS","G _ f _ s"],
["Brazalete","Joyas · 9 letras · empieza por B","Termina en TE","B _ a _ a _ e _ e"],
["Dobladillo","Costura · 10 letras · empieza por D","Termina en LO","D _ b _ a _ i _ l _"],
["Fieltro","Tejidos y fibras · 7 letras · empieza por F","Termina en RO","F _ e _ t _ o"],
["Mecha","Peluquería · 5 letras · empieza por M","Termina en HA","M _ c _ a"],
["Polvos","Maquillaje · 6 letras · empieza por P","Termina en OS","P _ l _ o _"],
["Cartabón","Material escolar · 8 letras · empieza por C · termina en n","Termina en ÓN","C _ r _ a _ ó _"],
["Filosofía","Asignaturas · 9 letras · empieza por F","Termina en ÍA","F _ l _ s _ f _ a"],
["Cono","Geometría · 4 letras · empieza por C · termina en o","Termina en NO","C _ n _"],
["Asterisco","Signos de escritura · 9 letras · empieza por A","Termina en CO","A _ t _ r _ s _ o"],
["Manual","Biblioteca · 6 letras · empieza por M","Termina en AL","M _ n _ a _"],
["Contraportada","Partes de un libro · 13 letras · empieza por C","Termina en DA","C _ n _ r _ p _ r _ a _ a"],
["Procesador","Informática · 10 letras · empieza por P","Termina en OR","P _ o _ e _ a _ o _"],
["Aplicación","Teléfono móvil · 10 letras · empieza por A","Termina en ÓN","A _ l _ c _ c _ ó _"],
["Laberinto","Videojuegos · 9 letras · empieza por L","Termina en TO","L _ b _ r _ n _ o"],
["Filtro","Fotografía · 6 letras · empieza por F","Termina en RO","F _ l _ r _"],
["Decorado","Rodaje de cine · 8 letras · empieza por D · termina en o","Termina en DO","D _ c _ r _ d _"],
["Musical","Géneros de cine · 7 letras · empieza por M","Termina en AL","M _ s _ c _ l"],
["Ensayo","Teatro y espectáculos · 6 letras · empieza por E","Termina en YO","E _ s _ y _"],
["Mandolina","Instrumentos de cuerda · 9 letras · empieza por M","Termina en NA","M _ n _ o _ i _ a"],
["Gaita","Instrumentos de viento · 5 letras · empieza por G","Termina en TA","G _ i _ a"],
["Timbal","Percusión · 6 letras · empieza por T · termina en l","Termina en AL","T _ m _ a _"],
["Rumba","Bailes · 5 letras · empieza por R","Termina en BA","R _ m _ a"],
["Tecno","Estilos musicales · 5 letras · empieza por T","Termina en NO","T _ c _ o"],
["Témpera","Pintura y dibujo · 7 letras · empieza por T","Termina en RA","T _ m _ e _ a"],
["Gol","Fútbol · 3 letras · empieza por G","Termina en OL","G _ l"],
["Escolta","Baloncesto · 7 letras · empieza por E","Termina en TA","E _ c _ l _ a"],
["Maratón","Atletismo · 7 letras · empieza por M","Termina en ÓN","M _ r _ t _ n"],
["Rafting","Deportes de agua · 7 letras · empieza por R","Termina en NG","R _ f _ i _ g"],
["Sentadilla","Gimnasio · 10 letras · empieza por S","Termina en LA","S _ n _ a _ i _ l _"],
["Sumo","Deportes de combate · 4 letras · empieza por S","Termina en MO","S _ m _"],
["Refugio","Montaña y acampada · 7 letras · empieza por R","Termina en IO","R _ f _ g _ o"],
["Carrusel","Parque infantil · 8 letras · empieza por C · termina en l","Termina en EL","C _ r _ u _ e _"],
["Enroque","Ajedrez · 7 letras · empieza por E","Termina en UE","E _ r _ q _ e"],
["Espalda","Cuerpo humano · 7 letras · empieza por E","Termina en DA","E _ p _ l _ a"],
["Barbilla","Rostro · 8 letras · empieza por B","Termina en LA","B _ r _ i _ l _"],
["Vejiga","Órganos del cuerpo · 6 letras · empieza por V","Termina en GA","V _ j _ g _"],
["Pelvis","Huesos · 6 letras · empieza por P · termina en s","Termina en IS","P _ l _ i _"],
["Vendaje","Hospital · 7 letras · empieza por V","Termina en JE","V _ n _ a _ e"],
["Dermatólogo","Profesiones sanitarias · 11 letras · empieza por D","Termina en GO","D _ r _ a _ ó _ o _ o"],
["Peluquero","Oficios · 9 letras · empieza por P","Termina en RO","P _ l _ q _ e _ o"],
["Parque","Ciudad · 6 letras · empieza por P","Termina en UE","P _ r _ u _"],
["Zapatería","Comercios · 9 letras · empieza por Z","Termina en ÍA","Z _ p _ t _ r _ a"],
["Remolque","Vehículos de carretera · 8 letras · empieza por R","Termina en UE","R _ m _ l _ u _"],
["Llanta","Partes del coche · 6 letras · empieza por L","Termina en TA","L _ a _ t _"],
["Turbulencia","Viaje en avión · 11 letras · empieza por T","Termina en IA","T _ r _ u _ e _ c _ a"],
["Puerto","Navegación · 6 letras · empieza por P","Termina en TO","P _ e _ t _"],
["Piragua","Embarcaciones · 7 letras · empieza por P","Termina en UA","P _ r _ g _ a"],
["Universo","Astronomía · 8 letras · empieza por U","Termina en SO","U _ i _ e _ s _"],
["Huracán","Tiempo atmosférico · 7 letras · empieza por H","Termina en ÁN","H _ r _ c _ n"],
["Pradera","Paisajes · 7 letras · empieza por P","Termina en RA","P _ a _ e _ a"],
["Ágata","Piedras y minerales · 5 letras · empieza por Á","Termina en TA","Á _ a _ a"],
["Titanio","Metales · 7 letras · empieza por T","Termina en IO","T _ t _ n _ o"],
["Hechizo","Fantasía · 7 letras · empieza por H","Termina en ZO","H _ c _ i _ o"],
["Isla","Piratas · 4 letras · empieza por I","Termina en LA","I _ l _"],
["Lupa","Misterio · 4 letras · empieza por L","Termina en PA","L _ p _"],
["Serpentina","Fiestas · 10 letras · empieza por S","Termina en NA","S _ r _ e _ t _ n _"],
["Pulga","Insectos · 5 letras · empieza por P","Termina en GA","P _ l _ a"],
["Víbora","Reptiles · 6 letras · empieza por V","Termina en RA","V _ b _ r _"],
["Lenguado","Pescados · 8 letras · empieza por L","Termina en DO","L _ n _ u _ d _"],
["Percebes","Marisco · 8 letras · empieza por P","Termina en ES","P _ r _ e _ e _"],
["Toro","Animales de granja · 4 letras · empieza por T","Termina en RO","T _ r _"],
["Dóberman","Razas de perro · 8 letras · empieza por D","Termina en AN","D _ b _ r _ a _"],
["Fresno","Árboles de bosque · 6 letras · empieza por F","Termina en NO","F _ e _ n _"],
["Higuera","Árboles frutales · 7 letras · empieza por H","Termina en RA","H _ g _ e _ a"],
["Geranio","Flores · 7 letras · empieza por G","Termina en IO","G _ r _ n _ o"],
["Estragón","Hierbas aromáticas · 8 letras · empieza por E","Termina en ÓN","E _ t _ a _ ó _"],
["Anís","Especias · 4 letras · empieza por A","Termina en ÍS","A _ í _"],
["Kiwi","Frutas · 4 letras · empieza por K","Termina en WI","K _ w _"],
["Acelga","Hortalizas · 6 letras · empieza por A","Termina en GA","A _ e _ g _"],
["Centeno","Legumbres y cereales · 7 letras · empieza por C","Termina en NO","C _ n _ e _ o"],
["Sorbete","Postres · 7 letras · empieza por S","Termina en TE","S _ r _ e _ e"],
["Roscón","Dulces españoles · 6 letras · empieza por R","Termina en ÓN","R _ s _ ó _"],
["Miga","Panadería · 4 letras · empieza por M · termina en a","Termina en GA","M _ g _"],
["Café","Bebidas sin alcohol · 4 letras · empieza por C","Termina en FÉ","C _ f _"],
["Mascarpone","Quesos · 10 letras · empieza por M · termina en e","Termina en NE","M _ s _ a _ p _ n _"],
["Pinchos","Tapas y raciones · 7 letras · empieza por P · termina en s","Termina en OS","P _ n _ h _ s"],
["Escurridor","Menaje · 10 letras · empieza por E","Termina en OR","E _ c _ r _ i _ o _"],
["Azucarero","Vajilla y cristalería · 9 letras · empieza por A","Termina en RO","A _ u _ a _ e _ o"],
["Exprimidor","Electrodomésticos · 10 letras · empieza por E","Termina en OR","E _ p _ i _ i _ o _"],
["Cómoda","Muebles · 6 letras · empieza por C","Termina en DA","C _ m _ d _"],
["Jabón","Cuarto de baño · 5 letras · empieza por J","Termina en ÓN","J _ b _ n"],
["Recibidor","Estancias de una casa · 9 letras · empieza por R","Termina en OR","R _ c _ b _ d _ r"],
["Antena","Elementos de un edificio · 6 letras · empieza por A","Termina en NA","A _ t _ n _"],
["Cuerda","Ferretería · 6 letras · empieza por C · termina en a","Termina en DA","C _ e _ d _"],
["Madera","Materiales de obra · 6 letras · empieza por M · termina en a","Termina en RA","M _ d _ r _"],
["Sudadera","Prendas de abrigo · 8 letras · empieza por S","Termina en RA","S _ d _ d _ r _"],
["Bermudas","Ropa de calle · 8 letras · empieza por B","Termina en AS","B _ r _ u _ a _"],
["Zapato","Calzado · 6 letras · empieza por Z","Termina en TO","Z _ p _ t _"],
["Visera","Complementos · 6 letras · empieza por V","Termina en RA","V _ s _ r _"],
["Colgante","Joyas · 8 letras · empieza por C","Termina en TE","C _ l _ a _ t _"],
["Ojal","Costura · 4 letras · empieza por O","Termina en AL","O _ a _"],
["Licra","Tejidos y fibras · 5 letras · empieza por L","Termina en RA","L _ c _ a"],
["Peluca","Peluquería · 6 letras · empieza por P","Termina en CA","P _ l _ c _"],
["Carpeta","Material escolar · 7 letras · empieza por C","Termina en TA","C _ r _ e _ a"],
["Tecnología","Asignaturas · 10 letras · empieza por T","Termina en ÍA","T _ c _ o _ o _ í _"],
["Cilindro","Geometría · 8 letras · empieza por C · termina en o","Termina en RO","C _ l _ n _ r _"],
["Corchete","Signos de escritura · 8 letras · empieza por C · termina en e","Termina en TE","C _ r _ h _ t _"],
["Biografía","Biblioteca · 9 letras · empieza por B","Termina en ÍA","B _ o _ r _ f _ a"],
["Dedicatoria","Partes de un libro · 11 letras · empieza por D","Termina en IA","D _ d _ c _ t _ r _ a"],
["Webcam","Informática · 6 letras · empieza por W","Termina en AM","W _ b _ a _"],
["Notificación","Teléfono móvil · 12 letras · empieza por N","Termina en ÓN","N _ t _ f _ c _ c _ ó _"],
["Plataforma","Videojuegos · 10 letras · empieza por P","Termina en MA","P _ a _ a _ o _ m _"],
["Encuadre","Fotografía · 8 letras · empieza por E","Termina en RE","E _ c _ a _ r _"],
["Montaje","Rodaje de cine · 7 letras · empieza por M","Termina en JE","M _ n _ a _ e"],
["Romance","Géneros de cine · 7 letras · empieza por R","Termina en CE","R _ m _ n _ e"],
["Monólogo","Teatro y espectáculos · 8 letras · empieza por M","Termina en GO","M _ n _ l _ g _"],
["Sitar","Instrumentos de cuerda · 5 letras · empieza por S","Termina en AR","S _ t _ r"],
["Fagot","Instrumentos de viento · 5 letras · empieza por F","Termina en OT","F _ g _ t"],
["Gong","Percusión · 4 letras · empieza por G","Termina en NG","G _ n _"],
["Samba","Bailes · 5 letras · empieza por S · termina en a","Termina en BA","S _ m _ a"],
["Country","Estilos musicales · 7 letras · empieza por C","Termina en RY","C _ u _ t _ y"],
["Marrón","Colores · 6 letras · empieza por M · termina en n","Termina en ÓN","M _ r _ ó _"],
["Regate","Fútbol · 6 letras · empieza por R","Termina en TE","R _ g _ t _"],
["Alero","Baloncesto · 5 letras · empieza por A","Termina en RO","A _ e _ o"],
["Raqueta","Raqueta y pala · 7 letras · empieza por R","Termina en TA","R _ q _ e _ a"],
["Sprint","Atletismo · 6 letras · empieza por S","Termina en NT","S _ r _ n _"],
["Flexión","Gimnasio · 7 letras · empieza por F","Termina en ÓN","F _ e _ i _ n"],
["Cumbre","Montaña y acampada · 6 letras · empieza por C","Termina en RE","C _ m _ r _"],
["Crema","Playa · 5 letras · empieza por C","Termina en MA","C _ e _ a"],
["Plastilina","Juguetes · 10 letras · empieza por P","Termina en NA","P _ a _ t _ l _ n _"],
["Cintura","Cuerpo humano · 7 letras · empieza por C","Termina en RA","C _ n _ u _ a"],
["Labio","Rostro · 5 letras · empieza por L","Termina en IO","L _ b _ o"],
["Piel","Órganos del cuerpo · 4 letras · empieza por P","Termina en EL","P _ e _"],
["Vértebra","Huesos · 8 letras · empieza por V","Termina en RA","V _ r _ e _ r _"],
["Oculista","Profesiones sanitarias · 8 letras · empieza por O","Termina en TA","O _ u _ i _ t _"],
["Pintor","Oficios · 6 letras · empieza por P","Termina en OR","P _ n _ o _"],
["Ferretería","Comercios · 10 letras · empieza por F","Termina en ÍA","F _ r _ e _ e _ í _"],
["Motocicleta","Vehículos de carretera · 11 letras · empieza por M","Termina en TA","M _ t _ c _ c _ e _ a"],
["Capó","Partes del coche · 4 letras · empieza por C","Termina en PÓ","C _ p _"],
["Cabina","Viaje en avión · 6 letras · empieza por C","Termina en NA","C _ b _ n _"],
["Órbita","Astronomía · 6 letras · empieza por Ó","Termina en TA","Ó _ b _ t _"],
["Tornado","Tiempo atmosférico · 7 letras · empieza por T","Termina en DO","T _ r _ a _ o"],
["Jade","Piedras y minerales · 4 letras · empieza por J","Termina en DE","J _ d _"],
["Platino","Metales · 7 letras · empieza por P","Termina en NO","P _ a _ i _ o"],
["Poción","Fantasía · 6 letras · empieza por P","Termina en ÓN","P _ c _ ó _"],
["Cañón","Piratas · 5 letras · empieza por C · termina en n","Termina en ÓN","C _ ñ _ n"],
["Ladrón","Misterio · 6 letras · empieza por L","Termina en ÓN","L _ d _ ó _"],
["Disfraz","Fiestas · 7 letras · empieza por D","Termina en AZ","D _ s _ r _ z"],
["Abeja","Insectos · 5 letras · empieza por A","Termina en JA","A _ e _ a"],
["Anaconda","Reptiles · 8 letras · empieza por A","Termina en DA","A _ a _ o _ d _"],
["Caballa","Pescados · 7 letras · empieza por C","Termina en LA","C _ b _ l _ a"],
["Bogavante","Marisco · 9 letras · empieza por B","Termina en TE","B _ g _ v _ n _ e"],
["Mula","Animales de granja · 4 letras · empieza por M","Termina en LA","M _ l _"],
["Podenco","Razas de perro · 7 letras · empieza por P","Termina en CO","P _ d _ n _ o"],
["Olmo","Árboles de bosque · 4 letras · empieza por O","Termina en MO","O _ m _"],
["Granado","Árboles frutales · 7 letras · empieza por G","Termina en DO","G _ a _ a _ o"],
["Gardenia","Flores · 8 letras · empieza por G","Termina en IA","G _ r _ e _ i _"],
["Laurel","Hierbas aromáticas · 6 letras · empieza por L","Termina en EL","L _ u _ e _"],
["Cardamomo","Especias · 9 letras · empieza por C","Termina en MO","C _ r _ a _ o _ o"],
["Mango","Frutas · 5 letras · empieza por M · termina en o","Termina en GO","M _ n _ o"],
["Calabaza","Hortalizas · 8 letras · empieza por C","Termina en ZA","C _ l _ b _ z _"],
["Arroz","Legumbres y cereales · 5 letras · empieza por A · termina en z","Termina en OZ","A _ r _ z"],
["Gofre","Postres · 5 letras · empieza por G","Termina en RE","G _ f _ e"],
["Sobao","Dulces españoles · 5 letras · empieza por S","Termina en AO","S _ b _ o"],
["Tostada","Panadería · 7 letras · empieza por T","Termina en DA","T _ s _ a _ a"],
["Infusión","Bebidas sin alcohol · 8 letras · empieza por I","Termina en ÓN","I _ f _ s _ ó _"],
["Ricotta","Quesos · 7 letras · empieza por R","Termina en TA","R _ c _ t _ a"],
["Torreznos","Tapas y raciones · 9 letras · empieza por T","Termina en OS","T _ r _ e _ n _ s"],
["Batidor","Menaje · 7 letras · empieza por B · termina en r","Termina en OR","B _ t _ d _ r"],
["Aceitera","Vajilla y cristalería · 8 letras · empieza por A","Termina en RA","A _ e _ t _ r _"],
["Freidora","Electrodomésticos · 8 letras · empieza por F","Termina en RA","F _ e _ d _ r _"],
["Mesilla","Muebles · 7 letras · empieza por M","Termina en LA","M _ s _ l _ a"],
["Champú","Cuarto de baño · 6 letras · empieza por C","Termina en PÚ","C _ a _ p _"],
["Despensa","Estancias de una casa · 8 letras · empieza por D","Termina en SA","D _ s _ e _ s _"],
["Azotea","Elementos de un edificio · 6 letras · empieza por A · termina en a","Termina en EA","A _ o _ e _"],
["Cincel","Caja de herramientas · 6 letras · empieza por C","Termina en EL","C _ n _ e _"],
["Cable","Ferretería · 5 letras · empieza por C · termina en e","Termina en LE","C _ b _ e"],
["Acero","Materiales de obra · 5 letras · empieza por A · termina en o","Termina en RO","A _ e _ o"],
["Pasamontañas","Prendas de abrigo · 12 letras · empieza por P","Termina en AS","P _ s _ m _ n _ a _ a _"],
["Mono","Ropa de calle · 4 letras · empieza por M","Termina en NO","M _ n _"],
["Tirantes","Complementos · 8 letras · empieza por T","Termina en ES","T _ r _ n _ e _"],
["Diadema","Joyas · 7 letras · empieza por D","Termina en MA","D _ a _ e _ a"],
["Tela","Costura · 4 letras · empieza por T","Termina en LA","T _ l _"],
["Franela","Tejidos y fibras · 7 letras · empieza por F · termina en a","Termina en LA","F _ a _ e _ a"],
["Estuche","Material escolar · 7 letras · empieza por E","Termina en HE","E _ t _ c _ e"],
["Literatura","Asignaturas · 10 letras · empieza por L","Termina en RA","L _ t _ r _ t _ r _"],
["Pirámide","Geometría · 8 letras · empieza por P","Termina en DE","P _ r _ m _ d _"],
["Apóstrofo","Signos de escritura · 9 letras · empieza por A · termina en o","Termina en FO","A _ ó _ t _ o _ o"],
["Margen","Partes de un libro · 6 letras · empieza por M","Termina en EN","M _ r _ e _"],
["Altavoz","Informática · 7 letras · empieza por A","Termina en OZ","A _ t _ v _ z"],
["Vibración","Teléfono móvil · 9 letras · empieza por V","Termina en ÓN","V _ b _ a _ i _ n"],
["Puntuación","Videojuegos · 10 letras · empieza por P · termina en n","Termina en ÓN","P _ n _ u _ c _ ó _"],
["Negativo","Fotografía · 8 letras · empieza por N","Termina en VO","N _ g _ t _ v _"],
["Estreno","Rodaje de cine · 7 letras · empieza por E","Termina en NO","E _ t _ e _ o"],
["Misterio","Géneros de cine · 8 letras · empieza por M","Termina en IO","M _ s _ e _ i _"],
["Ópera","Teatro y espectáculos · 5 letras · empieza por Ó","Termina en RA","Ó _ e _ a"],
["Bajo","Instrumentos de cuerda · 4 letras · empieza por B","Termina en JO","B _ j _"],
["Cajón","Percusión · 5 letras · empieza por C","Termina en ÓN","C _ j _ n"],
["Mambo","Bailes · 5 letras · empieza por M","Termina en BO","M _ m _ o"],
["Góspel","Estilos musicales · 6 letras · empieza por G","Termina en EL","G _ s _ e _"],
["Mural","Pintura y dibujo · 5 letras · empieza por M","Termina en AL","M _ r _ l"],
["Remate","Fútbol · 6 letras · empieza por R · termina en e","Termina en TE","R _ m _ t _"],
["Pívot","Baloncesto · 5 letras · empieza por P","Termina en OT","P _ v _ t"],
["Dominada","Gimnasio · 8 letras · empieza por D","Termina en DA","D _ m _ n _ d _"],
["Sendero","Montaña y acampada · 7 letras · empieza por S","Termina en RO","S _ n _ e _ o"],
["Globo","Juguetes · 5 letras · empieza por G","Termina en BO","G _ o _ o"],
["Empate","Ajedrez · 6 letras · empieza por E","Termina en TE","E _ p _ t _"],
["Cadera","Cuerpo humano · 6 letras · empieza por C · termina en a","Termina en RA","C _ d _ r _"],
["Diente","Rostro · 6 letras · empieza por D","Termina en TE","D _ e _ t _"],
["Rótula","Huesos · 6 letras · empieza por R","Termina en LA","R _ t _ l _"],
["Estetoscopio","Hospital · 12 letras · empieza por E","Termina en IO","E _ t _ t _ s _ o _ i _"],
["Matrona","Profesiones sanitarias · 7 letras · empieza por M","Termina en NA","M _ t _ o _ a"],
["Zapatero","Oficios · 8 letras · empieza por Z","Termina en RO","Z _ p _ t _ r _"],
["Kiosco","Ciudad · 6 letras · empieza por K","Termina en CO","K _ o _ c _"],
["Pastelería","Comercios · 10 letras · empieza por P · termina en a","Termina en ÍA","P _ s _ e _ e _ í _"],
["Ciclomotor","Vehículos de carretera · 10 letras · empieza por C","Termina en OR","C _ c _ o _ o _ o _"],
["Maletero","Partes del coche · 8 letras · empieza por M","Termina en RO","M _ l _ t _ r _"],
["Ala","Viaje en avión · 3 letras · empieza por A","Termina en LA","A _ a"],
["Ferri","Embarcaciones · 5 letras · empieza por F","Termina en RI","F _ r _ i"],
["Brisa","Tiempo atmosférico · 5 letras · empieza por B","Termina en SA","B _ i _ a"],
["Playa","Paisajes · 5 letras · empieza por P","Termina en YA","P _ a _ a"],
["Pirita","Piedras y minerales · 6 letras · empieza por P","Termina en TA","P _ r _ t _"],
["Mercurio","Metales · 8 letras · empieza por M","Termina en IO","M _ r _ u _ i _"],
["Varita","Fantasía · 6 letras · empieza por V","Termina en TA","V _ r _ t _"],
["Capitán","Piratas · 7 letras · empieza por C","Termina en ÁN","C _ p _ t _ n"],
["Robo","Misterio · 4 letras · empieza por R","Termina en BO","R _ b _"],
["Máscara","Fiestas · 7 letras · empieza por M","Termina en RA","M _ s _ a _ a"],
["Mosquito","Insectos · 8 letras · empieza por M · termina en o","Termina en TO","M _ s _ u _ t _"],
["Boa","Reptiles · 3 letras · empieza por B","Termina en OA","B _ a"],
["Boquerón","Pescados · 8 letras · empieza por B","Termina en ÓN","B _ q _ e _ ó _"],
["Camarón","Marisco · 7 letras · empieza por C","Termina en ÓN","C _ m _ r _ n"],
["Ternero","Animales de granja · 7 letras · empieza por T","Termina en RO","T _ r _ e _ o"],
["Husky","Razas de perro · 5 letras · empieza por H","Termina en KY","H _ s _ y"],
["Sauce","Árboles de bosque · 5 letras · empieza por S","Termina en CE","S _ u _ e"],
["Avellano","Árboles frutales · 8 letras · empieza por A · termina en o","Termina en NO","A _ e _ l _ n _"],
["Dalia","Flores · 5 letras · empieza por D","Termina en IA","D _ l _ a"],
["Lavanda","Hierbas aromáticas · 7 letras · empieza por L","Termina en DA","L _ v _ n _ a"],
["Melocotón","Frutas · 9 letras · empieza por M","Termina en ÓN","M _ l _ c _ t _ n"],
["Rábano","Hortalizas · 6 letras · empieza por R","Termina en NO","R _ b _ n _"],
["Mijo","Legumbres y cereales · 4 letras · empieza por M · termina en o","Termina en JO","M _ j _"],
["Crepe","Postres · 5 letras · empieza por C","Termina en PE","C _ e _ e"],
["Magdalena","Dulces españoles · 9 letras · empieza por M · termina en a","Termina en NA","M _ g _ a _ e _ a"],
["Gaseosa","Bebidas sin alcohol · 7 letras · empieza por G","Termina en SA","G _ s _ o _ a"],
["Mejillones","Tapas y raciones · 10 letras · empieza por M","Termina en ES","M _ j _ l _ o _ e _"],
["Vinagrera","Vajilla y cristalería · 9 letras · empieza por V","Termina en RA","V _ n _ g _ e _ a"],
["Ventilador","Electrodomésticos · 10 letras · empieza por V","Termina en OR","V _ n _ i _ a _ o _"],
["Cama","Muebles · 4 letras · empieza por C","Termina en MA","C _ m _"],
["Cepillo","Cuarto de baño · 7 letras · empieza por C","Termina en LO","C _ p _ l _ o"],
["Trastero","Estancias de una casa · 8 letras · empieza por T","Termina en RO","T _ a _ t _ r _"],
["Rellano","Elementos de un edificio · 7 letras · empieza por R","Termina en NO","R _ l _ a _ o"],
["Maza","Caja de herramientas · 4 letras · empieza por M","Termina en ZA","M _ z _"],
["Enchufe","Ferretería · 7 letras · empieza por E","Termina en FE","E _ c _ u _ e"],
["Vidrio","Materiales de obra · 6 letras · empieza por V","Termina en IO","V _ d _ i _"],
["Chándal","Ropa de calle · 7 letras · empieza por C · termina en l","Termina en AL","C _ á _ d _ l"],
["Pajarita","Complementos · 8 letras · empieza por P","Termina en TA","P _ j _ r _ t _"],
["Remiendo","Costura · 8 letras · empieza por R","Termina en DO","R _ m _ e _ d _"],
["Pana","Tejidos y fibras · 4 letras · empieza por P","Termina en NA","P _ n _"],
["Horquilla","Peluquería · 9 letras · empieza por H","Termina en LA","H _ r _ u _ l _ a"],
["Tiza","Material escolar · 4 letras · empieza por T","Termina en ZA","T _ z _"],
["Economía","Asignaturas · 8 letras · empieza por E","Termina en ÍA","E _ o _ o _ í _"],
["Prisma","Geometría · 6 letras · empieza por P","Termina en MA","P _ i _ m _"],
["Poema","Biblioteca · 5 letras · empieza por P","Termina en MA","P _ e _ a"],
["Párrafo","Partes de un libro · 7 letras · empieza por P · termina en o · segunda letra á","Termina en FO","P _ r _ a _ o"],
["Portátil","Informática · 8 letras · empieza por P · termina en l","Termina en IL","P _ r _ á _ i _"],
["Selfie","Teléfono móvil · 6 letras · empieza por S","Termina en IE","S _ l _ i _"],
["Récord","Videojuegos · 6 letras · empieza por R","Termina en RD","R _ c _ r _"],
["Revelado","Fotografía · 8 letras · empieza por R","Termina en DO","R _ v _ l _ d _"],
["Reparto","Rodaje de cine · 7 letras · empieza por R","Termina en TO","R _ p _ r _ o"],
["Ballet","Teatro y espectáculos · 6 letras · empieza por B · termina en t","Termina en ET","B _ l _ e _"],
["Bolero","Bailes · 6 letras · empieza por B","Termina en RO","B _ l _ r _"],
["Reguetón","Estilos musicales · 8 letras · empieza por R","Termina en ÓN","R _ g _ e _ ó _"],
["Grafiti","Pintura y dibujo · 7 letras · empieza por G","Termina en TI","G _ a _ i _ i"],
["Estadio","Fútbol · 7 letras · empieza por E","Termina en IO","E _ t _ d _ o"],
["Bote","Baloncesto · 4 letras · empieza por B","Termina en TE","B _ t _"],
["Meta","Atletismo · 4 letras · empieza por M","Termina en TA","M _ t _"],
["Abdominal","Gimnasio · 9 letras · empieza por A","Termina en AL","A _ d _ m _ n _ l"],
["Pala","Playa · 4 letras · empieza por P","Termina en LA","P _ l _"],
["Diana","Juguetes · 5 letras · empieza por D","Termina en NA","D _ a _ a"],
["Rodilla","Cuerpo humano · 7 letras · empieza por R","Termina en LA","R _ d _ l _ a"],
["Esternón","Huesos · 8 letras · empieza por E","Termina en ÓN","E _ t _ r _ ó _"],
["Radiografía","Hospital · 11 letras · empieza por R","Termina en ÍA","R _ d _ o _ r _ f _ a"],
["Relojero","Oficios · 8 letras · empieza por R","Termina en RO","R _ l _ j _ r _"],
["Joyería","Comercios · 7 letras · empieza por J","Termina en ÍA","J _ y _ r _ a"],
["Limusina","Vehículos de carretera · 8 letras · empieza por L","Termina en NA","L _ m _ s _ n _"],
["Retrovisor","Partes del coche · 10 letras · empieza por R","Termina en OR","R _ t _ o _ i _ o _"],
["Azafata","Viaje en avión · 7 letras · empieza por A","Termina en TA","A _ a _ a _ a"],
["Nebulosa","Astronomía · 8 letras · empieza por N","Termina en SA","N _ b _ l _ s _"],
["Helada","Tiempo atmosférico · 6 letras · empieza por H","Termina en DA","H _ l _ d _"],
["Bahía","Paisajes · 5 letras · empieza por B","Termina en ÍA","B _ h _ a"],
["Cromo","Metales · 5 letras · empieza por C · termina en o","Termina en MO","C _ o _ o"],
["Grumete","Piratas · 7 letras · empieza por G","Termina en TE","G _ u _ e _ e"],
["Espía","Misterio · 5 letras · empieza por E","Termina en ÍA","E _ p _ a"],
["Fiesta","Fiestas · 6 letras · empieza por F","Termina en TA","F _ e _ t _"],
["Cucaracha","Insectos · 9 letras · empieza por C","Termina en HA","C _ c _ r _ c _ a"],
["Rodaballo","Pescados · 9 letras · empieza por R","Termina en LO","R _ d _ b _ l _ o"],
["Ostra","Marisco · 5 letras · empieza por O","Termina en RA","O _ t _ a"],
["Cordero","Animales de granja · 7 letras · empieza por C","Termina en RO","C _ r _ e _ o"],
["Carlino","Razas de perro · 7 letras · empieza por C · termina en o","Termina en NO","C _ r _ i _ o"],
["Castaño","Árboles de bosque · 7 letras · empieza por C","Termina en ÑO","C _ s _ a _ o"],
["Membrillero","Árboles frutales · 11 letras · empieza por M","Termina en RO","M _ m _ r _ l _ e _ o"],
["Narciso","Flores · 7 letras · empieza por N","Termina en SO","N _ r _ i _ o"],
["Manzanilla","Hierbas aromáticas · 10 letras · empieza por M","Termina en LA","M _ n _ a _ i _ l _"],
["Espelta","Legumbres y cereales · 7 letras · empieza por E","Termina en TA","E _ p _ l _ a"],
["Brownie","Postres · 7 letras · empieza por B","Termina en IE","B _ o _ n _ e"],
["Mollete","Panadería · 7 letras · empieza por M","Termina en TE","M _ l _ e _ e"],
["Mosto","Bebidas sin alcohol · 5 letras · empieza por M","Termina en TO","M _ s _ o"],
["Boquerones","Tapas y raciones · 10 letras · empieza por B","Termina en ES","B _ q _ e _ o _ e _"],
["Embudo","Menaje · 6 letras · empieza por E","Termina en DO","E _ b _ d _"],
["Botellín","Vajilla y cristalería · 8 letras · empieza por B","Termina en ÍN","B _ t _ l _ í _"],
["Litera","Muebles · 6 letras · empieza por L","Termina en RA","L _ t _ r _"],
["Peine","Cuarto de baño · 5 letras · empieza por P","Termina en NE","P _ i _ e"],
["Buhardilla","Estancias de una casa · 10 letras · empieza por B","Termina en LA","B _ h _ r _ i _ l _"],
["Suelo","Elementos de un edificio · 5 letras · empieza por S","Termina en LO","S _ e _ o"],
["Formón","Caja de herramientas · 6 letras · empieza por F","Termina en ÓN","F _ r _ ó _"],
["Interruptor","Ferretería · 11 letras · empieza por I","Termina en OR","I _ t _ r _ u _ t _ r"],
["Grava","Materiales de obra · 5 letras · empieza por G","Termina en VA","G _ a _ a"],
["Top","Ropa de calle · 3 letras · empieza por T","Termina en OP","T _ p"],
["Boina","Complementos · 5 letras · empieza por B · termina en a","Termina en NA","B _ i _ a"],
["Puntada","Costura · 7 letras · empieza por P","Termina en DA","P _ n _ a _ a"],
["Cachemira","Tejidos y fibras · 9 letras · empieza por C","Termina en RA","C _ c _ e _ i _ a"],
["Inglés","Asignaturas · 6 letras · empieza por I","Termina en ÉS","I _ g _ é _"],
["Hexágono","Geometría · 8 letras · empieza por H","Termina en NO","H _ x _ g _ n _"],
["Fábula","Biblioteca · 6 letras · empieza por F","Termina en LA","F _ b _ l _"],
["Tableta","Informática · 7 letras · empieza por T","Termina en TA","T _ b _ e _ a"],
["Cobertura","Teléfono móvil · 9 letras · empieza por C","Termina en RA","C _ b _ r _ u _ a"],
["Pausa","Videojuegos · 5 letras · empieza por P","Termina en SA","P _ u _ a"],
["Imagen","Fotografía · 6 letras · empieza por I","Termina en EN","I _ a _ e _"],
["Productora","Rodaje de cine · 10 letras · empieza por P","Termina en RA","P _ o _ u _ t _ r _"],
["Magia","Teatro y espectáculos · 5 letras · empieza por M","Termina en IA","M _ g _ a"],
["Claqué","Bailes · 6 letras · empieza por C","Termina en UÉ","C _ a _ u _"],
["Granate","Colores · 7 letras · empieza por G","Termina en TE","G _ a _ a _ e"],
["Grada","Fútbol · 5 letras · empieza por G","Termina en DA","G _ a _ a"],
["Dorsal","Atletismo · 6 letras · empieza por D","Termina en AL","D _ r _ a _"],
["Zancada","Gimnasio · 7 letras · empieza por Z","Termina en DA","Z _ n _ a _ a"],
["Arnés","Montaña y acampada · 5 letras · empieza por A","Termina en ÉS","A _ n _ s"],
["Canica","Juguetes · 6 letras · empieza por C","Termina en CA","C _ n _ c _"],
["Tobillo","Cuerpo humano · 7 letras · empieza por T","Termina en LO","T _ b _ l _ o"],
["Bigote","Rostro · 6 letras · empieza por B","Termina en TE","B _ g _ t _"],
["Receta","Hospital · 6 letras · empieza por R","Termina en TA","R _ c _ t _"],
["Minero","Oficios · 6 letras · empieza por M","Termina en RO","M _ n _ r _"],
["Juguetería","Comercios · 10 letras · empieza por J","Termina en ÍA","J _ g _ e _ e _ í _"],
["Descapotable","Vehículos de carretera · 12 letras · empieza por D","Termina en LE","D _ s _ a _ o _ a _ l _"],
["Escala","Viaje en avión · 6 letras · empieza por E","Termina en LA","E _ c _ l _"],
["Cabo","Navegación · 4 letras · empieza por C","Termina en BO","C _ b _"],
["Pesquero","Embarcaciones · 8 letras · empieza por P","Termina en RO","P _ s _ u _ r _"],
["Sequía","Tiempo atmosférico · 6 letras · empieza por S","Termina en ÍA","S _ q _ í _"],
["Golfo","Paisajes · 5 letras · empieza por G","Termina en FO","G _ l _ o"],
["Litio","Metales · 5 letras · empieza por L","Termina en IO","L _ t _ o"],
["Príncipe","Fantasía · 8 letras · empieza por P","Termina en PE","P _ í _ c _ p _"],
["Abordaje","Piratas · 8 letras · empieza por A","Termina en JE","A _ o _ d _ j _"],
["Código","Misterio · 6 letras · empieza por C","Termina en GO","C _ d _ g _"],
["Baile","Fiestas · 5 letras · empieza por B","Termina en LE","B _ i _ e"],
["Polilla","Insectos · 7 letras · empieza por P","Termina en LA","P _ l _ l _ a"],
["Rape","Pescados · 4 letras · empieza por R","Termina en PE","R _ p _"],
["Eucalipto","Árboles de bosque · 9 letras · empieza por E","Termina en TO","E _ c _ l _ p _ o"],
["Mandarino","Árboles frutales · 9 letras · empieza por M","Termina en NO","M _ n _ a _ i _ o"],
["Girasol","Flores · 7 letras · empieza por G · termina en l","Termina en OL","G _ r _ s _ l"],
["Mandarina","Frutas · 9 letras · empieza por M · termina en a","Termina en NA","M _ n _ a _ i _ a"],
["Ajo","Hortalizas · 3 letras · empieza por A","Termina en JO","A _ o"],
["Cuajada","Postres · 7 letras · empieza por C","Termina en DA","C _ a _ a _ a"],
["Croissant","Panadería · 9 letras · empieza por C","Termina en NT","C _ o _ s _ a _ t"],
["Tapadera","Menaje · 8 letras · empieza por T","Termina en RA","T _ p _ d _ r _"],
["Radiador","Electrodomésticos · 8 letras · empieza por R","Termina en OR","R _ d _ a _ o _"],
["Cabecero","Muebles · 8 letras · empieza por C","Termina en RO","C _ b _ c _ r _"],
["Dentífrico","Cuarto de baño · 10 letras · empieza por D","Termina en CO","D _ n _ í _ r _ c _"],
["Balcón","Estancias de una casa · 6 letras · empieza por B","Termina en ÓN","B _ l _ ó _"],
["Techo","Elementos de un edificio · 5 letras · empieza por T","Termina en HO","T _ c _ o"],
["Llave","Caja de herramientas · 5 letras · empieza por L","Termina en VE","L _ a _ e"],
["Cerradura","Ferretería · 9 letras · empieza por C","Termina en RA","C _ r _ a _ u _ a"],
["Cal","Materiales de obra · 3 letras · empieza por C","Termina en AL","C _ l"],
["Imperdible","Costura · 10 letras · empieza por I","Termina en LE","I _ p _ r _ i _ l _"],
["Rizador","Peluquería · 7 letras · empieza por R","Termina en OR","R _ z _ d _ r"],
["Pegamento","Material escolar · 9 letras · empieza por P","Termina en TO","P _ g _ m _ n _ o"],
["Latín","Asignaturas · 5 letras · empieza por L","Termina en ÍN","L _ t _ n"],
["Pentágono","Geometría · 9 letras · empieza por P","Termina en NO","P _ n _ á _ o _ o"],
["Catálogo","Biblioteca · 8 letras · empieza por C","Termina en GO","C _ t _ l _ g _"],
["Router","Informática · 6 letras · empieza por R","Termina en ER","R _ u _ e _"],
["Multijugador","Videojuegos · 12 letras · empieza por M","Termina en OR","M _ l _ i _ u _ a _ o _"],
["Corto","Rodaje de cine · 5 letras · empieza por C","Termina en TO","C _ r _ o"],
["Circo","Teatro y espectáculos · 5 letras · empieza por C","Termina en CO","C _ r _ o"],
["Tinta","Pintura y dibujo · 5 letras · empieza por T","Termina en TA","T _ n _ a"],
["Beige","Colores · 5 letras · empieza por B","Termina en GE","B _ i _ e"],
["Banquillo","Fútbol · 9 letras · empieza por B","Termina en LO","B _ n _ u _ l _ o"],
["Podio","Atletismo · 5 letras · empieza por P","Termina en IO","P _ d _ o"],
["Estiramiento","Gimnasio · 12 letras · empieza por E","Termina en TO","E _ t _ r _ m _ e _ t _"],
["Mosquetón","Montaña y acampada · 9 letras · empieza por M","Termina en ÓN","M _ s _ u _ t _ n"],
["Orilla","Playa · 6 letras · empieza por O","Termina en LA","O _ i _ l _"],
["Pierna","Cuerpo humano · 6 letras · empieza por P","Termina en NA","P _ e _ n _"],
["Barba","Rostro · 5 letras · empieza por B","Termina en BA","B _ r _ a"],
["Agricultor","Oficios · 10 letras · empieza por A","Termina en OR","A _ r _ c _ l _ o _"],
["Museo","Ciudad · 5 letras · empieza por M","Termina en EO","M _ s _ o"],
["Matrícula","Partes del coche · 9 letras · empieza por M","Termina en LA","M _ t _ í _ u _ a"],
["Destino","Viaje en avión · 7 letras · empieza por D","Termina en NO","D _ s _ i _ o"],
["Transatlántico","Embarcaciones · 14 letras · empieza por T","Termina en CO","T _ a _ s _ t _ á _ t _ c _"],
["Humedad","Tiempo atmosférico · 7 letras · empieza por H · termina en d","Termina en AD","H _ m _ d _ d"],
["Princesa","Fantasía · 8 letras · empieza por P · termina en a","Termina en SA","P _ i _ c _ s _"],
["Motín","Piratas · 5 letras · empieza por M","Termina en ÍN","M _ t _ n"],
["Brindis","Fiestas · 7 letras · empieza por B","Termina en IS","B _ i _ d _ s"],
["Mantis","Insectos · 6 letras · empieza por M","Termina en IS","M _ n _ i _"],
["Bonito","Pescados · 6 letras · empieza por B · termina en o","Termina en TO","B _ n _ t _"],
["Álamo","Árboles de bosque · 5 letras · empieza por Á","Termina en MO","Á _ a _ o"],
["Hortensia","Flores · 9 letras · empieza por H","Termina en IA","H _ r _ e _ s _ a"],
["Limón","Frutas · 5 letras · empieza por L","Termina en ÓN","L _ m _ n"],
["Brócoli","Hortalizas · 7 letras · empieza por B","Termina en LI","B _ ó _ o _ i"],
["Abrebotellas","Menaje · 12 letras · empieza por A","Termina en AS","A _ r _ b _ t _ l _ a _"],
["Calefactor","Electrodomésticos · 10 letras · empieza por C","Termina en OR","C _ l _ f _ c _ o _"],
["Pared","Elementos de un edificio · 5 letras · empieza por P","Termina en ED","P _ r _ d"],
["Tenazas","Caja de herramientas · 7 letras · empieza por T · termina en s","Termina en AS","T _ n _ z _ s"],
["Pestillo","Ferretería · 8 letras · empieza por P","Termina en LO","P _ s _ i _ l _"],
["Arcilla","Materiales de obra · 7 letras · empieza por A · termina en a","Termina en LA","A _ c _ l _ a"],
["Encaje","Costura · 6 letras · empieza por E","Termina en JE","E _ c _ j _"],
["Folio","Material escolar · 5 letras · empieza por F","Termina en IO","F _ l _ o"],
["Octógono","Geometría · 8 letras · empieza por O","Termina en NO","O _ t _ g _ n _"],
["Servidor","Informática · 8 letras · empieza por S","Termina en OR","S _ r _ i _ o _"],
["Silencio","Teléfono móvil · 8 letras · empieza por S","Termina en IO","S _ l _ n _ i _"],
["Inventario","Videojuegos · 10 letras · empieza por I","Termina en IO","I _ v _ n _ a _ i _"],
["Diafragma","Fotografía · 9 letras · empieza por D","Termina en MA","D _ a _ r _ g _ a"],
["Documental","Rodaje de cine · 10 letras · empieza por D","Termina en AL","D _ c _ m _ n _ a _"],
["Payaso","Teatro y espectáculos · 6 letras · empieza por P · termina en o","Termina en SO","P _ y _ s _"],
["Barniz","Pintura y dibujo · 6 letras · empieza por B · termina en z","Termina en IZ","B _ r _ i _"],
["Coral","Colores · 5 letras · empieza por C","Termina en AL","C _ r _ l"],
["Entrenador","Fútbol · 10 letras · empieza por E","Termina en OR","E _ t _ e _ a _ o _"],
["Piolet","Montaña y acampada · 6 letras · empieza por P","Termina en ET","P _ o _ e _"],
["Chiringuito","Playa · 11 letras · empieza por C","Termina en TO","C _ i _ i _ g _ i _ o"],
["Pie","Cuerpo humano · 3 letras · empieza por P","Termina en IE","P _ e"],
["Mandíbula","Rostro · 9 letras · empieza por M","Termina en LA","M _ n _ í _ u _ a"],
["Muleta","Hospital · 6 letras · empieza por M · termina en a","Termina en TA","M _ l _ t _"],
["Ganadero","Oficios · 8 letras · empieza por G","Termina en RO","G _ n _ d _ r _"],
["Teatro","Ciudad · 6 letras · empieza por T","Termina en RO","T _ a _ r _"],
["Quiosco","Comercios · 7 letras · empieza por Q","Termina en CO","Q _ i _ s _ o"],
["Aduana","Viaje en avión · 6 letras · empieza por A","Termina en NA","A _ u _ n _"],
["Cráter","Astronomía · 6 letras · empieza por C","Termina en ER","C _ á _ e _"],
["Nube","Tiempo atmosférico · 4 letras · empieza por N","Termina en BE","N _ b _"],
["Caballero","Fantasía · 9 letras · empieza por C","Termina en RO","C _ b _ l _ e _ o"],
["Saltamontes","Insectos · 11 letras · empieza por S","Termina en ES","S _ l _ a _ o _ t _ s"],
["Mero","Pescados · 4 letras · empieza por M","Termina en RO","M _ r _"],
["Tejo","Árboles de bosque · 4 letras · empieza por T","Termina en JO","T _ j _"],
["Peonía","Flores · 6 letras · empieza por P","Termina en ÍA","P _ o _ í _"],
["Pomelo","Frutas · 6 letras · empieza por P","Termina en LO","P _ m _ l _"],
["Coliflor","Hortalizas · 8 letras · empieza por C · termina en r","Termina en OR","C _ l _ f _ o _"],
["Pinzas","Menaje · 6 letras · empieza por P","Termina en AS","P _ n _ a _"],
["Perchero","Muebles · 8 letras · empieza por P","Termina en RO","P _ r _ h _ r _"],
["Columna","Elementos de un edificio · 7 letras · empieza por C","Termina en NA","C _ l _ m _ a"],
["Cúter","Caja de herramientas · 5 letras · empieza por C","Termina en ER","C _ t _ r"],
["Grapadora","Material escolar · 9 letras · empieza por G","Termina en RA","G _ a _ a _ o _ a"],
["Diámetro","Geometría · 8 letras · empieza por D","Termina en RO","D _ á _ e _ r _"],
["Archivo","Informática · 7 letras · empieza por A · termina en o","Termina en VO","A _ c _ i _ o"],
["Acróbata","Teatro y espectáculos · 8 letras · empieza por A","Termina en TA","A _ r _ b _ t _"],
["Magenta","Colores · 7 letras · empieza por M","Termina en TA","M _ g _ n _ a"],
["Talón","Cuerpo humano · 5 letras · empieza por T","Termina en ÓN","T _ l _ n"],
["Mascarilla","Hospital · 10 letras · empieza por M","Termina en LA","M _ s _ a _ i _ l _"],
["Pescador","Oficios · 8 letras · empieza por P · termina en r","Termina en OR","P _ s _ a _ o _"],
["Estación","Ciudad · 8 letras · empieza por E","Termina en ÓN","E _ t _ c _ ó _"],
["Mercería","Comercios · 8 letras · empieza por M","Termina en ÍA","M _ r _ e _ í _"],
["Asiento","Partes del coche · 7 letras · empieza por A","Termina en TO","A _ i _ n _ o"],
["Arcoíris","Tiempo atmosférico · 8 letras · empieza por A","Termina en IS","A _ c _ í _ i _"],
["Espada","Fantasía · 6 letras · empieza por E","Termina en DA","E _ p _ d _"],
["Invitación","Fiestas · 10 letras · empieza por I","Termina en ÓN","I _ v _ t _ c _ ó _"],
["Luciérnaga","Insectos · 10 letras · empieza por L","Termina en GA","L _ c _ é _ n _ g _"],
["Corvina","Pescados · 7 letras · empieza por C · termina en a","Termina en NA","C _ r _ i _ a"],
["Secuoya","Árboles de bosque · 7 letras · empieza por S","Termina en YA","S _ c _ o _ a"],
["Camelia","Flores · 7 letras · empieza por C","Termina en IA","C _ m _ l _ a"],
["Frambuesa","Frutas · 9 letras · empieza por F","Termina en SA","F _ a _ b _ e _ a"],
["Espárrago","Hortalizas · 9 letras · empieza por E","Termina en GO","E _ p _ r _ a _ o"],
["Balanza","Menaje · 7 letras · empieza por B · termina en a","Termina en ZA","B _ l _ n _ a"],
["Tocador","Muebles · 7 letras · empieza por T","Termina en OR","T _ c _ d _ r"],
["Viga","Elementos de un edificio · 4 letras · empieza por V","Termina en GA","V _ g _"],
["Calculadora","Material escolar · 11 letras · empieza por C","Termina en RA","C _ l _ u _ a _ o _ a"],
["Malabarista","Teatro y espectáculos · 11 letras · empieza por M","Termina en TA","M _ l _ b _ r _ s _ a"],
["Lila","Colores · 4 letras · empieza por L","Termina en LA","L _ l _"],
["Muslo","Cuerpo humano · 5 letras · empieza por M","Termina en LO","M _ s _ o"],
["Marinero","Oficios · 8 letras · empieza por M · termina en o","Termina en RO","M _ r _ n _ r _"],
["Puente","Ciudad · 6 letras · empieza por P · termina en e","Termina en TE","P _ e _ t _"],
["Bocina","Partes del coche · 6 letras · empieza por B","Termina en NA","B _ c _ n _"],
["Rocío","Tiempo atmosférico · 5 letras · empieza por R","Termina en ÍO","R _ c _ o"],
["Escudo","Fantasía · 6 letras · empieza por E · termina en o","Termina en DO","E _ c _ d _"],
["Albaricoque","Frutas · 11 letras · empieza por A","Termina en UE","A _ b _ r _ c _ q _ e"],
["Remolacha","Hortalizas · 9 letras · empieza por R","Termina en HA","R _ m _ l _ c _ a"],
["Tabique","Elementos de un edificio · 7 letras · empieza por T","Termina en UE","T _ b _ q _ e"],
["Vértice","Geometría · 7 letras · empieza por V","Termina en CE","V _ r _ i _ e"],
["Trapecista","Teatro y espectáculos · 10 letras · empieza por T","Termina en TA","T _ a _ e _ i _ t _"],
["Escarlata","Colores · 9 letras · empieza por E","Termina en TA","E _ c _ r _ a _ a"],
["Prórroga","Fútbol · 8 letras · empieza por P · termina en a","Termina en GA","P _ ó _ r _ g _"],
["Palma","Cuerpo humano · 5 letras · empieza por P · termina en a","Termina en MA","P _ l _ a"],
["Juez","Oficios · 4 letras · empieza por J","Termina en EZ","J _ e _"],
["Parabrisas","Partes del coche · 10 letras · empieza por P","Termina en AS","P _ r _ b _ i _ a _"],
["Granada","Frutas · 7 letras · empieza por G","Termina en DA","G _ a _ a _ a"],
["Apio","Hortalizas · 4 letras · empieza por A","Termina en IO","A _ i _"],
["Ángulo","Geometría · 6 letras · empieza por Á","Termina en LO","Á _ g _ l _"],
["Añil","Colores · 4 letras · empieza por A · termina en l","Termina en IL","A _ i _"],
["Ombligo","Cuerpo humano · 7 letras · empieza por O","Termina en GO","O _ b _ i _ o"],
["Abogado","Oficios · 7 letras · empieza por A · termina en o","Termina en DO","A _ o _ a _ o"],
["Monumento","Ciudad · 9 letras · empieza por M","Termina en TO","M _ n _ m _ n _ o"],
["Intermitente","Partes del coche · 12 letras · empieza por I","Termina en TE","I _ t _ r _ i _ e _ t _"],
["Océano","Paisajes · 6 letras · empieza por O","Termina en NO","O _ é _ n _"],
["Aguacate","Frutas · 8 letras · empieza por A","Termina en TE","A _ u _ c _ t _"],
["Nabo","Hortalizas · 4 letras · empieza por N","Termina en BO","N _ b _"],
["Navegador","Informática · 9 letras · empieza por N","Termina en OR","N _ v _ g _ d _ r"],
["Periodista","Oficios · 10 letras · empieza por P","Termina en TA","P _ r _ o _ i _ t _"],
["Coco","Frutas · 4 letras · empieza por C","Termina en CO","C _ c _"],
["Patata","Hortalizas · 6 letras · empieza por P · termina en a","Termina en TA","P _ t _ t _"],
["Enlace","Informática · 6 letras · empieza por E","Termina en CE","E _ l _ c _"],
["Maestro","Oficios · 7 letras · empieza por M","Termina en RO","M _ e _ t _ o"],
["Dátil","Frutas · 5 letras · empieza por D","Termina en IL","D _ t _ l"],
["Boniato","Hortalizas · 7 letras · empieza por B · termina en o","Termina en TO","B _ n _ a _ o"],
["Buscador","Informática · 8 letras · empieza por B","Termina en OR","B _ s _ a _ o _"],
["Mora","Frutas · 4 letras · empieza por M","Termina en RA","M _ r _"],
["Correo","Informática · 6 letras · empieza por C","Termina en EO","C _ r _ e _"],
["Higo","Frutas · 4 letras · empieza por H","Termina en GO","H _ g _"],
["Papaya","Frutas · 6 letras · empieza por P · termina en a","Termina en YA","P _ p _ y _"],
["Guayaba","Frutas · 7 letras · empieza por G · termina en a","Termina en BA","G _ a _ a _ a"],
["Arándano","Frutas · 8 letras · empieza por A · termina en o","Termina en NO","A _ á _ d _ n _"]])
Object.assign(rebus,{"Iniciales de los dibujos":[["🍅🏝️🐱🐭🐘","Tigre"],
["🍎🐘🐭🌙🍇👞🐝","Merluza"],
["🐝🌙🚲🐝🍦🐝🏠🐝","Albahaca"],
["🌙🏝️🍎🐻☁️🐝🎲🐝","Limonada"],
["🎲🍇🏠🍦🐝","Ducha"],
["☀️🐝☁️🎲🐝🌙🏝️🐝","Sandalia"],
["🌙🏝️🚲🐭🐻","Libro"],
["🍅🐝🍎🚲🐻🐭","Tambor"],
["☁️🐝🍅🐝🏠🏝️🐻☁️","Natación"],
["🏠🏝️🐭🍇🦒🐝☁️🐻","Cirujano"],
["🎲🏝️🐝🍎🐝☁️🍅🐘","Diamante"],
["🍦🐻🐭🍎🏝️🐱🐝","Hormiga"],
["🐻🐭🐘🐱🐝☁️🐻","Orégano"],
["🚲🐝🐱🍇🐘🍅🍅🐘","Baguette"],
["☀️🐝🌙🐻☁️","Salón"],
["🐟🍇🌙☀️🐘🐭🐝","Pulsera"],
["🏠🐻🍎🐝","Coma"],
["🚲🍇🍅🐝🏠🐝","Butaca"],
["🦒🍇🎲🐻","Judo"],
["☁️🐝🐭🏝️👞","Nariz"],
["🍅🐘🐭🍎🏝️☁️🐝🌙","Terminal"],
["🐟🏝️☀️🍅🐝","Pista"],
["🐝🍅🍇☁️","Atún"],
["🐟🐘🐭🐘🦒🏝️🌙","Perejil"],
["🐭🐘🌸🐭🐘☀️🏠🐻","Refresco"],
["🍅🍇🐘🐭🏠🐝","Tuerca"],
["🍅🏝️☁️🍅🐘","Tinte"],
["🏠🐝🐭🐭🐘🍅🐘","Carrete"],
["🐝👞🍇🌙","Azul"],
["🚲🐝🌙🐝☁️🏠🏝️☁️","Balancín"],
["🐟🌙🐝👞🐝","Plaza"],
["🐟🌙🐝🍅🐝","Plata"],
["🍎🏝️🐭🌙🐻","Mirlo"],
["🏠🐘🐭🐘👞🐻","Cerezo"],
["🍦🐘🌙🐝🎲🐻","Helado"],
["🍎🐘☀️🐝","Mesa"],
["🏠🍦🐝☁️🏠🌙🐝","Chancla"],
["🏠🐝🍎🐝🐭🐝","Cámara"],
["🐟🐝🌙🐘🍅🐝","Paleta"],
["🏠🐻☁️🏠🍦🐝","Concha"],
["🏠🐝🍎🏝️🌙🌙🐝","Camilla"],
["☁️🏝️🐘🚲🌙🐝","Niebla"],
["🐱🐝🐄🏝️🌙🐝☁️","Gavilán"],
["🐱🐝🌙🌙🏝️☁️🐝","Gallina"],
["🐝🐄🐘🌙🌙🐝☁️🐝","Avellana"],
["🏠🍇🏠🍦🏝️🌙🌙🐻","Cuchillo"],
["☀️🐘🐭🐭🍇🏠🍦🐻","Serrucho"],
["🚲🐝☀️🐘","Base"],
["🐘☁️🍅🐭🐝🎲🐝","Entrada"],
["☀️🐝🧀🍇🐘","Saque"],
["🏠🐻🎲🐻","Codo"],
["🚲🐝🚲🐻🐭","Babor"],
["☁️🐝🐄🏝️🎲🐝🎲","Navidad"],
["🍎🐝☁️🐝🍅🏝️","Manatí"],
["🍅🐻🍎🐝🍅🐘","Tomate"],
["🐱🐻🍇🎲🐝","Gouda"],
["🚲🏝️☀️🐝🐱🐭🐝","Bisagra"],
["🌸🏝️☀️🏝️🏠🐝","Física"],
["🐘☁️🌸🐻🧀🍇🐘","Enfoque"],
["🍎🐻🐭🐝🎲🐻","Morado"],
["🏠🍦🐝🐟🐝☀️","Chapas"],
["🍎🐻🍅🐻🐭","Motor"],
["🐱🐝🐭🌸🏝️🐻","Garfio"],
["🍅🐭🍇🏠🍦🐝","Trucha"],
["🐟🏝️🍎🐘☁️🍅🐻☁️","Pimentón"],
["🦒🐝🍎🐻☁️","Jamón"],
["🚲🐝🌙🎲🐻☀️🐝","Baldosa"],
["🐻🐄🐝🌙🐻","Óvalo"],
["🐝🐟🌙🐝🍇☀️🐻","Aplauso"],
["🐄🐻🌙🐘🐝","Volea"],
["🐟🐝🐭🐟🐝🎲🐻","Párpado"],
["🍅🍇🐭🧀🍇🐘☀️🐝","Turquesa"],
["🏝️🚲🏝️☀️","Ibis"],
["🐄🏝️🐻🌙🐘🍅🐝","Violeta"],
["🍦🐝🐭🏝️☁️🐝","Harina"],
["🐱🐝🐭🐝🦒🐘","Garaje"],
["🐝🚲🐝☁️🏝️🏠🐻","Abanico"],
["🐘☀️🏠🐝☁️🐘🐭","Escáner"],
["🐻🌙🐘🐻","Óleo"],
["☀️🏝️🌙🌙🐝☀️","Sillas"],
["🐭🍇🐘🎲🐝","Rueda"],
["🍎🐝🐱🐻","Mago"],
["🏠🐻🚲🐭🐝","Cobra"],
["🐄🐝🏝️☁️🏝️🌙🌙🐝","Vainilla"],
["🐘🍎🍎🐘☁️🍅🐝🌙","Emmental"]],"Lee de derecha a izquierda":[["ALIROG","Gorila"],
["ABMAG","Gamba"],
["ALENAC","Canela"],
["OGEHCNAM","Manchego"],
["ANICOC","Cocina"],
["OSLOB","Bolso"],
["ADATROP","Portada"],
["ASLAS","Salsa"],
["OEXOB","Boxeo"],
["OREDANAP","Panadero"],
["ORREIH","Hierro"],
["ACRO","Orca"],
["ATNEIMIP","Pimienta"],
["ODITAB","Batido"],
["ARELACSE","Escalera"],
["OLIH","Hilo"],
["ALEVON","Novela"],
["ALOIV","Viola"],
["APAM","Mapa"],
["ODAGIH","Hígado"],
["ETAY","Yate"],
["AMUP","Puma"],
["ALAGIC","Cigala"],
["ONIMOC","Comino"],
["PUHCTEK","Kétchup"],
["ANERA","Arena"],
["ETEROLOC","Colorete"],
["ZIRTCA","Actriz"],
["ITLANEP","Penalti"],
["NERT","Tren"],
["OTOM","Moto"],
["ADAH","Hada"],
["ASROM","Morsa"],
["LEVALC","Clavel"],
["NAPAZAM","Mazapán"],
["OFIRG","Grifo"],
["NORUTNIC","Cinturón"],
["LEVIN","Nivel"],
["OLLIRAMA","Amarillo"],
["ORENERA","Arenero"],
["OCINACEM","Mecánico"],
["ANILOC","Colina"],
["NAROMROC","Cormorán"],
["EHCINAC","Caniche"],
["NIRALLAT","Tallarín"],
["AZAT","Taza"],
["OCAT","Taco"],
["AMOG","Goma"],
["ARRATIUG","Guitarra"],
["ANILABAJ","Jabalina"],
["AJEC","Ceja"],
["AONAC","Canoa"],
["OTAG","Gato"],
["AOHCNA","Anchoa"],
["AJOS","Soja"],
["ASEÑOLOB","Boloñesa"],
["OJELUZA","Azulejo"],
["OICEPART","Trapecio"],
["ONALP","Plano"],
["ATEJRAT","Tarjeta"],
["ERROT","Torre"],
["ETELLIB","Billete"],
["ODRAPEUG","Guepardo"],
["AJEMLA","Almeja"],
["ASERF","Fresa"],
["ARAHCUC","Cuchara"],
["SETNAUG","Guantes"],
["SISEREID","Diéresis"],
["DUAL","Laúd"],
["OECUB","Buceo"],
["ORERAMAC","Camarero"],
["OINIMULA","Aluminio"],
["LAZROZ","Zorzal"],
["ATNEM","Menta"],
["EHCEL","Leche"],
["ANAISREP","Persiana"],
["ODADROB","Bordado"],
["AMRALA","Alarma"],
["ORGEN","Negro"],
["ODED","Dedo"],
["EUGEPSED","Despegue"],
["AREDNAB","Bandera"],
["ANIBUL","Lubina"],
["NOLEM","Melón"],
["AOCABRAB","Barbacoa"]],"Recupera las vocales":[["◇G◇◇L◇","Águila"],
["R◇T◇N","Ratón"],
["M◇NZ◇N◇","Manzana"],
["M◇Y◇N◇S◇","Mayonesa"],
["F◇CH◇D◇","Fachada"],
["◇N◇LL◇","Anillo"],
["M◇ND◇","Mando"],
["R◇CK","Rock"],
["C◇L◇MP◇◇","Columpio"],
["◇V◇N◇D◇","Avenida"],
["DR◇G◇N","Dragón"],
["S◇LM◇N","Salmón"],
["P◇R◇","Pera"],
["◇L◇◇L◇","Alioli"],
["T◇L◇DR◇","Taladro"],
["◇LG◇D◇N","Algodón"],
["L◇M◇","Lomo"],
["T◇MB◇R◇L","Tamboril"],
["T◇◇LL◇","Toalla"],
["T◇B◇◇","Tibia"],
["L◇N◇","Luna"],
["H◇LC◇N","Halcón"],
["H◇MST◇R","Hámster"],
["P◇M◇◇NT◇","Pimiento"],
["C◇Z◇◇L◇","Cazuela"],
["CH◇Q◇◇T◇","Chaqueta"],
["H◇ST◇R◇◇","Historia"],
["S◇SP◇NS◇","Suspense"],
["T◇BL◇R◇","Tablero"],
["D◇M◇","Dama"],
["◇MBR◇G◇◇","Embrague"],
["H◇◇LL◇","Huella"],
["B◇C◇L◇◇","Bacalao"],
["T◇M◇LL◇","Tomillo"],
["H◇G◇Z◇","Hogaza"],
["C◇M◇D◇R","Comedor"],
["L◇C◇","Laca"],
["◇XTR◇","Extra"],
["C◇RN◇R","Córner"],
["P◇LL◇","Pilla"],
["R◇T◇ND◇","Rotonda"],
["Z◇F◇R◇","Zafiro"],
["◇V◇SP◇","Avispa"],
["H◇Y◇","Haya"],
["B◇ZC◇CH◇","Bizcocho"],
["H◇RN◇","Horno"],
["L◇DR◇LL◇","Ladrillo"],
["B◇◇L◇G◇◇","Biología"],
["TR◇MP◇T◇","Trompeta"],
["R◇M◇","Remo"],
["◇ST◇M◇G◇","Estómago"],
["GR◇N◇Z◇","Granizo"],
["B◇B◇◇N◇","Babuino"],
["M◇J◇LL◇N","Mejillón"],
["C◇ST◇Ñ◇","Castaña"],
["T◇N◇D◇R","Tenedor"],
["C◇M◇S◇T◇","Camiseta"],
["C◇M◇LL◇S","Comillas"],
["◇V◇NT◇R◇","Aventura"],
["R◇B◇T◇","Rebote"],
["P◇ST◇Ñ◇","Pestaña"],
["◇STR◇B◇R","Estribor"],
["T◇T◇","Tití"],
["M◇RM◇T◇","Marmota"],
["P◇P◇N◇","Pepino"],
["T◇T◇R◇","Tetera"],
["V◇Q◇◇R◇S","Vaqueros"],
["R◇V◇ST◇","Revista"],
["T◇B◇","Tuba"],
["◇◇K◇D◇","Aikido"],
["P◇S◇","Paso"],
["G◇G◇NT◇","Gigante"],
["B◇L◇G◇","Beluga"],
["◇Z◇FR◇N","Azafrán"],
["F◇T◇","Feta"],
["BR◇CH◇","Brocha"],
["C◇◇R◇","Cuero"],
["R◇TR◇T◇","Retrato"],
["T◇P◇N","Tapón"],
["M◇J◇LL◇","Mejilla"],
["C◇B◇◇RT◇","Cubierta"],
["S◇CR◇T◇","Secreto"],
["V◇◇◇R◇","Vieira"],
["L◇CH◇G◇","Lechuga"]],"Cambia números por letras":[["P4T0","Pato"],
["C3RD0","Cerdo"],
["L3NT3J4","Lenteja"],
["54RT3N","Sartén"],
["M4RT1LL0","Martillo"],
["53D4","Seda"],
["0BJ3T1V0","Objetivo"],
["L13NZ0","Lienzo"],
["MUÑ3C4","Muñeca"],
["C0CH3","Coche"],
["T350R0","Tesoro"],
["R4T4","Rata"],
["G4RB4NZ0","Garbanzo"],
["0LL4","Olla"],
["T0RN1LL0","Tornillo"],
["RUL0","Rulo"],
["C4RG4D0R","Cargador"],
["T4NG0","Tango"],
["T0B0G4N","Tobogán"],
["P3D14TR4","Pediatra"],
["N13V3","Nieve"],
["G4N50","Ganso"],
["C4BR4","Cabra"],
["4LUB14","Alubia"],
["C0P4","Copa"],
["V35T1D0","Vestido"],
["T1LD3","Tilde"],
["P4LC0","Palco"],
["V4LL4","Valla"],
["H0MBR0","Hombro"],
["PR04","Proa"],
["B0D4","Boda"],
["L4NG05T4","Langosta"],
["CURCUM4","Cúrcuma"],
["CH3DD4R","Cheddar"],
["P0RT4L","Portal"],
["50MBR4","Sombra"],
["DR4M4","Drama"],
["TR1PL3","Triple"],
["4LF1L","Alfil"],
["FRUT3R14","Frutería"],
["DU3ND3","Duende"],
["T0RTUG4","Tortuga"],
["4M4P0L4","Amapola"],
["T0RR1J4","Torrija"],
["T4BUR3T3","Taburete"],
["BLU54","Blusa"],
["1ND1C3","Índice"],
["B4CH4T4","Bachata"],
["35GR1M4","Esgrima"],
["CUB1T0","Cúbito"],
["CU4RZ0","Cuarzo"],
["BUH0","Búho"],
["C3DR0","Cedro"],
["C4N3L0N","Canelón"],
["CU3NC0","Cuenco"],
["G0RR4","Gorra"],
["4TL45","Atlas"],
["PUBL1C0","Público"],
["R3V35","Revés"],
["R1Ñ0N","Riñón"],
["B4L54","Balsa"],
["L3CHUZ4","Lechuza"],
["BURR0","Burro"],
["TR1G0","Trigo"],
["4RM4R10","Armario"],
["ZU3C0","Zueco"],
["3P1L0G0","Epílogo"],
["M4R4C45","Maracas"],
["B1K1N1","Bikini"],
["L1BR3R14","Librería"],
["54BL3","Sable"],
["D0R4D4","Dorada"],
["54ND14","Sandía"],
["T4BL4","Tabla"],
["C4D3N4","Cadena"],
["M0Ñ0","Moño"],
["D0BL4J3","Doblaje"],
["P350","Peso"],
["P4NCR345","Páncreas"],
["FR4G4T4","Fragata"],
["L30N","León"],
["G4LL0","Gallo"],
["C3B4D4","Cebada"]],"Lee las letras impares":[["CZAZNZAZRZIZO","Canario"],
["BZEZAZGZLZE","Beagle"],
["PZIZSZTZAZCZHZO","Pistacho"],
["PZLZAZTZO","Plato"],
["CZLZAZVZO","Clavo"],
["SZEZCZAZDZOZR","Secador"],
["DZIZRZEZCZTZOZR","Director"],
["RZOZJZO","Rojo"],
["CZAZBZEZZZA","Cabeza"],
["VZOZLZAZNZTZE","Volante"],
["LZEZOZPZAZRZDZO","Leopardo"],
["OZVZEZJZA","Oveja"],
["AZNZAZCZAZRZDZO","Anacardo"],
["VZAZSZO","Vaso"],
["HZOZRZMZIZGZOZN","Hormigón"],
["RZIZMZEZL","Rímel"],
["CZOZNZSZOZLZA","Consola"],
["VZEZRZDZE","Verde"],
["PZEZLZUZCZHZE","Peluche"],
["AZLZBZAZÑZIZL","Albañil"],
["VZAZLZLZE","Valle"],
["RZUZIZSZEZÑZOZR","Ruiseñor"],
["GZAZLZGZO","Galgo"],
["AZLZMZEZNZDZRZA","Almendra"],
["SZIZLZLZA","Silla"],
["CZAZRZTZEZRZA","Cartera"],
["CZUZEZNZTZO","Cuento"],
["OZBZOZE","Oboe"],
["SZUZRZF","Surf"],
["BZOZCZA","Boca"],
["LZAZNZCZHZA","Lancha"],
["JZAZGZUZAZR","Jaguar"],
["AZRZDZIZLZLZA","Ardilla"],
["CZEZRZEZZZA","Cereza"],
["PZAZTZAZTZAZS","Patatas"],
["AZRZAZNZDZEZLZA","Arandela"],
["RZOZMZBZO","Rombo"],
["PZLZAZTZEZA","Platea"],
["SZQZUZAZSZH","Squash"],
["BZRZAZZZO","Brazo"],
["CZAZMZIZOZN","Camión"],
["PZAZRZCZHZE","Parche"],
["FZOZCZA","Foca"],
["RZOZMZEZRZO","Romero"],
["ZZUZMZO","Zumo"],
["CZOZLZCZHZA","Colcha"],
["MZOZCZAZSZIZN","Mocasín"],
["DZIZSZCZO","Disco"],
["BZLZUZEZS","Blues"],
["SZAZCZO","Saco"],
["AZCZEZRZA","Acera"],
["EZSZTZAZÑZO","Estaño"],
["GZAZRZZZA","Garza"],
["LZIZMZOZNZEZRZO","Limonero"],
["MZOZUZSZSZE","Mousse"],
["BZIZDZE","Bidé"],
["MZEZDZAZLZLZA","Medalla"],
["PZRZOZLZOZGZO","Prólogo"],
["AZRZPZA","Arpa"],
["CZIZNZTZA","Cinta"],
["HZUZMZEZRZO","Húmero"],
["TZRZUZEZNZO","Trueno"],
["CZIZGZUZEZÑZA","Cigüeña"],
["MZAZSZTZIZN","Mastín"],
["PZIZÑZOZN","Piñón"],
["CZOZJZIZN","Cojín"],
["MZAZDZEZJZA","Madeja"],
["CZOZNZTZAZCZTZO","Contacto"],
["RZEZGZGZAZE","Reggae"],
["TZRZOZMZPZO","Trompo"],
["DZEZPZOZSZIZTZO","Depósito"],
["RZEZGZAZLZO","Regalo"],
["CZAZPZIZBZAZRZA","Capibara"],
["PZUZEZRZRZO","Puerro"],
["FZUZEZNZTZE","Fuente"],
["MZAZRZMZOZL","Mármol"],
["EZSZMZAZLZTZE","Esmalte"],
["CZAZMZEZRZIZNZO","Camerino"],
["EZSZQZUZI","Esquí"],
["CZOZSZTZIZLZLZA","Costilla"],
["RZAZYZO","Rayo"],
["GZIZBZOZN","Gibón"],
["BZUZLZLZDZOZG","Bulldog"],
["FZUZSZIZLZLZI","Fusilli"]],"Ordena las mitades":[["LLO ↔ GRI","Grillo"],
["LE ↔ ROB","Roble"],
["LLAS ↔ NATI","Natillas"],
["DORA ↔ LAVA","Lavadora"],
["NTO ↔ CEME","Cemento"],
["ERNO ↔ CUAD","Cuaderno"],
["DIA ↔ COME","Comedia"],
["ERIA ↔ PORT","Portería"],
["ZON ↔ CORA","Corazón"],
["CO ↔ BAR","Barco"],
["TRE ↔ BUI","Buitre"],
["ATA ↔ DALM","Dálmata"],
["RRON ↔ MACA","Macarrón"],
["DORA ↔ SECA","Secadora"],
["IGO ↔ ABR","Abrigo"],
["IZ ↔ LAP","Lápiz"],
["SH ↔ FLA","Flash"],
["EL ↔ PAD","Pádel"],
["ELA ↔ RAYU","Rayuela"],
["LE ↔ CAL","Calle"],
["BI ↔ RU","Rubí"],
["CA ↔ MOS","Mosca"],
["DUL ↔ ABE","Abedul"],
["OLI ↔ RAVI","Ravioli"],
["DON ↔ EDRE","Edredón"],
["LAR ↔ COL","Collar"],
["INA ↔ PAG","Página"],
["BO ↔ BOM","Bombo"],
["CO ↔ BAN","Banco"],
["BRO ↔ CERE","Cerebro"],
["ETA ↔ PLAN","Planeta"],
["UR ↔ LEM","Lémur"],
["CA ↔ VA","Vaca"],
["ANTE ↔ GUIS","Guisante"],
["TO ↔ PES","Pesto"],
["SO ↔ YE","Yeso"],
["ON ↔ GUI","Guion"],
["FON ↔ SAXO","Saxofón"],
["IGA ↔ PERT","Pértiga"],
["JA ↔ ORE","Oreja"],
["PAJE ↔ EQUI","Equipaje"],
["AVAL ↔ CARN","Carnaval"],
["INA ↔ SARD","Sardina"],
["IBRE ↔ JENG","Jengibre"],
["IE ↔ BR","Brie"],
["ORO ↔ INOD","Inodoro"],
["RERO ↔ SOMB","Sombrero"],
["ADA ↔ LLAM","Llamada"],
["NJA ↔ NARA","Naranja"],
["OT ↔ ROB","Robot"],
["ACIA ↔ FARM","Farmacia"],
["OL ↔ TR","Trol"],
["DRA ↔ ALON","Alondra"],
["IDEA ↔ ORQU","Orquídea"],
["RRO ↔ CHU","Churro"],
["AZA ↔ TERR","Terraza"],
["ON ↔ BOT","Botón"],
["RIA ↔ MEMO","Memoria"],
["BON ↔ TROM","Trombón"],
["HA ↔ LUC","Lucha"],
["ULTA ↔ CONS","Consulta"],
["ISTA ↔ AMAT","Amatista"],
["ERON ↔ VERD","Verderón"],
["RES ↔ CIP","Ciprés"],
["TINA ↔ GELA","Gelatina"],
["IO ↔ PAT","Patio"],
["NZA ↔ TRE","Trenza"],
["OM ↔ ZO","Zoom"],
["RELA ↔ ACUA","Acuarela"],
["ERAS ↔ CARR","Carreras"],
["TIL ↔ MAS","Mástil"],
["ERA ↔ PANT","Pantera"],
["VO ↔ PA","Pavo"],
["IZ ↔ MA","Maíz"],
["CHA ↔ PLAN","Plancha"],
["RO ↔ GOR","Gorro"],
["PAS ↔ COM","Compás"],
["ELE ↔ UKEL","Ukelele"],
["EA ↔ POL","Polea"],
["UNA ↔ VAC","Vacuna"],
["QUE ↔ BOS","Bosque"],
["TROS ↔ ALBA","Albatros"],
["NDRO ↔ ALME","Almendro"],
["ELO ↔ BUÑU","Buñuelo"]],"Quita las equis":[["IXGXUXAXNXA","Iguana"],
["MXAXNXZXAXNXO","Manzano"],
["TXUXRXRXOXN","Turrón"],
["SXOXFXA","Sofá"],
["BXUXFXAXNXDXA","Bufanda"],
["CXIXRXCXUXLXO","Círculo"],
["VXIXOXLXIXN","Violín"],
["CXAXNXAXSXTXA","Canasta"],
["FXEXMXUXR","Fémur"],
["LXLXUXVXIXA","Lluvia"],
["CXIXSXNXE","Cisne"],
["AXBXEXTXO","Abeto"],
["FXLXAXN","Flan"],
["SXIXLXLXOXN","Sillón"],
["PXAXNXTXAXLXOXN","Pantalón"],
["LXEXNXGXUXA","Lengua"],
["AXCXTXOXR","Actor"],
["RXEXLXEXVXO","Relevo"],
["RXEXIXNXA","Reina"],
["AXUXTXOXBXUXS","Autobús"],
["CXOXBXRXE","Cobre"],
["LXAXGXAXRXTXO","Lagarto"],
["CXIXRXUXEXLXO","Ciruelo"],
["TXAXRXTXA","Tarta"],
["LXAXVXAXBXO","Lavabo"],
["AXLXFXIXLXEXR","Alfiler"],
["FXUXNXDXA","Funda"],
["VXAXLXS","Vals"],
["KXAXRXAXTXE","Karate"],
["PXEXRXOXNXE","Peroné"],
["VXIXEXNXTXO","Viento"],
["AXZXOXR","Azor"],
["LXAXBXRXAXDXOXR","Labrador"],
["NXUXEXZ","Nuez"],
["CXAXZXO","Cazo"],
["AXNXOXRXAXK","Anorak"],
["CXAXPXIXTXUXLXO","Capítulo"],
["MXEXRXEXNXGXUXE","Merengue"],
["VXEXLXA","Vela"],
["PXUXLXMXOXN","Pulmón"],
["PXOXPXA","Popa"],
["LXIXNXCXE","Lince"],
["CXEXNXTXOXLXLXO","Centollo"],
["PXLXAXTXAXNXO","Plátano"],
["TXOXRXTXIXLXLXA","Tortilla"],
["PXAXSXIXLXLXO","Pasillo"],
["BXRXOXCXHXE","Broche"],
["JXEXFXE","Jefe"],
["AXRXBXIXTXRXO","Árbitro"],
["PXAXÑXUXEXLXO","Pañuelo"],
["MXAXRXCXHXA","Marcha"],
["LXOXRXO","Loro"],
["CXIXGXAXRXRXA","Cigarra"],
["EXNXEXLXDXO","Eneldo"],
["CXHXAXPXAXTXA","Chapata"],
["CXHXIXMXEXNXEXA","Chimenea"],
["NXAXIXLXOXN","Nailon"],
["MXEXNXSXAXJXE","Mensaje"],
["SXOXUXL","Soul"],
["BXAXÑXAXDXOXR","Bañador"],
["CXOXCXIXNXEXRXO","Cocinero"],
["PXLXOXMXO","Plomo"],
["LXIXBXEXLXUXLXA","Libélula"],
["NXAXRXAXNXJXO","Naranjo"],
["LXEXVXAXDXUXRXA","Levadura"],
["VXEXNXTXAXNXA","Ventana"],
["RXEXGXLXA","Regla"],
["EXSXCXEXNXA","Escena"],
["BXLXAXNXCXO","Blanco"],
["PXEXOXN","Peón"],
["CXRXUXCXEXRXO","Crucero"],
["BXOXNXOXBXO","Bonobo"],
["EXNXCXIXNXA","Encina"],
["ÑXOXQXUXI","Ñoqui"],
["AXLXBXOXRXNXOXZ","Albornoz"],
["TXRXAXJXE","Traje"],
["MXUXSXIXCXA","Música"],
["TXRXOXMXPXA","Trompa"],
["KXEXNXDXO","Kendo"],
["FXAXRXOXLXA","Farola"],
["TXOXPXAXCXIXO","Topacio"],
["PXIXNXZXOXN","Pinzón"],
["AXZXUXCXEXNXA","Azucena"],
["MXAXSXA","Masa"]],"Primero pares, luego impares":[["LBEANLA","Ballena"],
["SRAO","Rosa"],
["RBRAA","Barra"],
["ASNAAB","Sábana"],
["ICSAAM","Camisa"],
["NPTUO","Punto"],
["UFTLAA","Flauta"],
["NTIES","Tenis"],
["IMCEOD","Médico"],
["TMAOÑNA","Montaña"],
["UJEIRLOG","Jilguero"],
["RPAEL","Peral"],
["OPROOLNV","Polvorón"],
["NMTAA","Manta"],
["TBAO","Bota"],
["RCAUDAOD","Cuadrado"],
["RTOERR","Terror"],
["SPAE","Pesa"],
["LCLUOE","Cuello"],
["EFNRO","Freno"],
["FCROE","Cofre"],
["FDIENL","Delfín"],
["ITPUALN","Tulipán"],
["LBLOO","Bollo"],
["AATLEISC","Alicates"],
["NLAA","Lana"],
["TPIADRA","Partida"],
["TPUIRNA","Pintura"],
["TRAU","Ruta"],
["EPNATCEI","Paciente"],
["NLULRAA","Llanura"],
["CPAENLOI","Pelícano"],
["NPOI","Pino"],
["ALÑAAS","Lasaña"],
["RJRAA","Jarra"],
["LFDAA","Falda"],
["APLALNAT","Pantalla"],
["ZJZA","Jazz"],
["NTDIAE","Tienda"],
["DRIAO","Radio"],
["EELSLTAR","Estrella"],
["AMCAOC","Macaco"],
["ACYOAB","Cobaya"],
["BHAA","Haba"],
["ABMEECLH","Bechamel"],
["ATDEOJ","Tejado"],
["RPOANT","Patrón"],
["IAOCNC","Acción"],
["TMEA","Mate"],
["ACLALBO","Caballo"],
["EMTAAL","Maleta"],
["TTIEGSO","Testigo"],
["MCAANI","Caimán"],
["ÑPAI","Piña"],
["HHAOTRAC","Horchata"],
["RSRIAE","Sierra"],
["ECTOAL","Coleta"],
["IMOINS","Misión"],
["EBTOOC","Boceto"],
["OPTEAL","Pelota"],
["CTTROAR","Tractor"],
["ROOG","Ogro"],
["VNAALR","Narval"],
["RLIIO","Lirio"],
["UAAG","Agua"],
["MLAI","Lima"],
["MQIUCIA","Química"],
["AFSAINAT","Fantasía"],
["TPEORRO","Portero"],
["NMOA","Mano"],
["GLOA","Lago"],
["AMNIOL","Milano"],
["IOVLO","Olivo"],
["MTIISRUA","Tiramisú"],
["ADGEUSE","Desagüe"],
["TBION","Botín"],
["EERSAF","Esfera"],
["TMAEL","Metal"],
["AFDLOORT","Flotador"],
["XTIA","Taxi"],
["NZCI","Zinc"],
["PMOASRAI","Mariposa"],
["NCTIRLOA","Cilantro"],
["CCAAO","Cacao"]]})
pack('Series y dibujos animados',`
🧪👨‍🦲🚐|Breaking Bad
💰🎭🔴|La casa de papel
🦑🎮💀|El juego del calamar
🐉👑⚔️❄️|Juego de tronos
🍩👨‍👩‍👧‍👦🟡|Los Simpson
🧽🍍🌊|Bob Esponja
🐷👧💦👢|Peppa Pig
🐶🚓🚒🦸|La Patrulla Canina
🔦🚲👧🩸|Stranger Things
🧟🚶🔫|The Walking Dead
☕🛋️👫👫👫|Friends
🐱🤖🔔💙|Doraemon
🐉🔮7️⃣🥋|Dragon Ball
⚡🐭🔴⚪|Pokémon
🐢🐢🐢🐢🍕|Tortugas Ninja
🦖🦴👨‍👩‍👧🚗|Los Picapiedra
👧🏔️🐐👴|Heidi
🐝🌼😊|La abeja Maya
`)
pack('Videojuegos',`
🍄👨‍🔧🐢👑|Super Mario
🟡👻🍒|Pac-Man
🦔💙💨💍|Sonic
⛏️🟩🐷🧱|Minecraft
🟦🟧🟩⬇️|Tetris
🏎️🍌🐢🍄|Mario Kart
🗡️🛡️🧝👸|Zelda
🐦🐷💥🏗️|Angry Birds
🍬🍭💥|Candy Crush
🪂🏝️🔫💃|Fortnite
🚀🔪👨‍🚀🤫|Among Us
👊🥋🌍🥊|Street Fighter
🏠👨‍👩‍👧💬💚|Los Sims
⚽🎮🏟️|FIFA
🏝️🦝🏠🎣|Animal Crossing
🦍🛢️🍌|Donkey Kong
`)
pack('Canciones',`
🐌🎶❤️|Despacito
🚲💛🌴|La bicicleta
👁️🐅|Eye of the Tiger
☂️🌧️👩‍🎤|Umbrella
🟡🚢🌊|Yellow Submarine
🎄🐟🌊🍷|Los peces en el río
🌙👶✨|Hijo de la luna
💃👑|Dancing Queen
🚫👩😭|No Woman, No Cry
🌈☁️👠|Over the Rainbow
🪜☁️|Stairway to Heaven
🥁👦👶⭐|El tamborilero
🦈👶🎵|Baby Shark
🖤👕|La camisa negra
🦁😴🌴|The Lion Sleeps Tonight
🎆🔥✨👩|Firework
`)
pack('Libros',`
🤴🌹🦊🪐|El principito
🐎🌬️⚔️🛡️|Don Quijote
🏴‍☠️🗺️🏝️|La isla del tesoro
🐋⚓😡|Moby Dick
🧛🏰🩸|Drácula
👨‍🔬⚡🧟|Frankenstein
🐛🛏️😱|La metamorfosis
👁️📺🚫🗣️|1984
🐷🚜👑|Rebelión en la granja
🌍🎈8️⃣0️⃣|La vuelta al mundo en 80 días
🌊🐙🚢2️⃣0️⃣|20.000 leguas de viaje submarino
❤️☠️👦👧|Romeo y Julieta
🌹🔍📚⛪|El nombre de la rosa
👻🎄💰👴|Cuento de Navidad
⛪🔔🧍💃|Nuestra Señora de París
👨‍🦳🐟🌊🚣|El viejo y el mar
`)
pack('Personajes históricos',`
👩‍🔬☢️🏅|Marie Curie
🚢🌎🧭👑|Cristóbal Colón
🍎🌳⬇️🧠|Isaac Newton
👨‍🚀🌕👣|Neil Armstrong
🎨👂🌻|Vincent van Gogh
🐍👑🏺|Cleopatra
🎨🕰️🥖🐜|Salvador Dalí
💡👨‍🔬🔌|Thomas Edison
🐒➡️🧍🚢|Charles Darwin
🎹👂🚫🎼|Beethoven
🗡️🏛️👑🥗|Julio César
⚔️👧🔥⛪|Juana de Arco
🎩🥸🎬🤫|Charles Chaplin
🧪👨‍🦳👅⚛️|Albert Einstein
🌺👩‍🎨🦜|Frida Kahlo
🖼️🙂✈️✍️|Leonardo da Vinci
`)
pack('Países',`
🥖🗼🧀|Francia
🍕🛵🏛️|Italia
🍣🗻🌸|Japón
🦘🏄🐨|Australia
🌮🌵💀|México
⚽🎉🦜🏖️|Brasil
🍁🏒🐻|Canadá
🐼🏯🥟|China
🐪🔺🏜️|Egipto
🧀⌚🏔️🍫|Suiza
🌷🚲🧀|Países Bajos
☕💂🚌👑|Reino Unido
🦙⛰️🥔|Perú
🥩💃⚽🧉|Argentina
🐘🍛🛕|India
🥨🍺🚗|Alemania
🏛️🌊🐙|Grecia
🌋🧊♨️🐑|Islandia
`)
rebus['Cine'].push(...`👨‍🚀🥔🔴|Marte
🕶️💊🟢|Matrix
🤡🎈🚸|It
🧙‍♀️🟢🧹|Wicked
🥊👧💰|Million Dollar Baby
👗😈👠📰|El diablo viste de Prada
🚗🤖💥|Transformers
👶💼|El bebé jefazo
🎹🌆💃⭐|La La Land
⚔️🏛️👨‍🌾|Gladiator
🪓🏨❄️👯|El resplandor
💗🏠👱‍♀️👠|Barbie
💣⚛️🎩|Oppenheimer
😀😢😡😱🧠|Del revés
🐻🧥🥪🧳|Paddington
🦊👮🐰|Zootrópolis
🌊⛵👧🥥|Vaiana
🐧🕺🎵|Happy Feet
🟡🥽🍌|Los Minions
👻👦6️⃣|El sexto sentido`.split('\n').map(x=>x.split('|')))
rebus['Refranes'].push(...`🌅⏰🙏|A quien madruga, Dios le ayuda
🪵👨👦🪵|De tal palo, tal astilla
🐱⚫🌙|De noche todos los gatos son pardos
⏰🐌✅|Más vale tarde que nunca
👑💀👑✅|A rey muerto, rey puesto
🔊🥜|Mucho ruido y pocas nueces
🐒👗🐒|Aunque la mona se vista de seda, mona se queda
🔨📌➡️📌|Un clavo saca otro clavo`.split('\n').map(x=>x.split('|')))
rebus['Expresiones'].push(...`🐦🐦1️⃣🪨|Matar dos pájaros de un tiro
🧊🔨|Romper el hielo
🪵🔥➕|Echar leña al fuego
🏳️🥊|Tirar la toalla
🐱🔄🐰|Dar gato por liebre
🐂✋|Coger el toro por los cuernos
🗡️😰🧱|Estar entre la espada y la pared
🐐🤪|Estar como una cabra
🍐🌳🙏|Pedir peras al olmo
🪡🌾🔍|Buscar una aguja en un pajar
😴🪵|Dormir como un tronco
🔋👤|Ponerse las pilas`.split('\n').map(x=>x.split('|')))
// Acertijos escritos a mano. Sustituyen a la pista mecánica de la misma palabra o amplían la bolsa.
const place=new Map()
clues.forEach((c,i)=>{if(!place.has(norm(c[0])))place.set(norm(c[0]),i)})
for(const line of `Sombra|Sin luz no existo|Te sigo sin hacer ruido|Me ves en el suelo cuando hace sol
Eco|Nunca hablo primero|Repito lo que oigo|Vivo entre montañas
Silencio|Si me nombras, me rompo|Me piden en la biblioteca|Estoy cuando nadie habla
Hielo|Floto en aquello de lo que estoy hecho|Soy duro y me vuelvo líquido|Me echan en los refrescos
Humo|Subo sin escalera|Nazco del fuego|Salgo por la chimenea
Huella|Me dejas al marcharte|Un detective me busca|El pie me dibuja en la arena
Reloj|Doy vueltas sin moverme del sitio|Tengo manecillas|Te digo la hora
Escoba|Trabajo por los suelos|Dicen que alguna bruja me conduce|Barro tu casa
Botón|Tengo agujeros y no pierdo nada|Paso por un ojal|Cierro tu camisa
Peine|Tengo púas y no pincho|Trabajo en las cabezas|Desenredo el pelo
Vela|Me hago pequeña mientras trabajo|Lloro cera|Me soplas en tu cumpleaños
Cama|Tengo patas y no camino|Me haces cada mañana|Duermes encima de mí
Mesa|Tengo cuatro patas y ningún zapato|Me ponen antes de comer|Tengo un mantel
Silla|Tengo respaldo y no es de nadie|Me ocupas sin alquilarme|Te sientas en mí
Llave|Tengo dientes y vivo en el bolsillo|Doy vueltas para trabajar|Abro la puerta
Cuchara|Me vacías para llenarte|Soy cóncava|Te tomas la sopa conmigo
Tenedor|Pincho y no soy un cactus|Tengo púas|Vivo junto al cuchillo
Botella|Tengo cuello y no tengo cabeza|Llevo tapón|Dentro guardo agua o vino
Libro|Tengo hojas y no soy planta|Tengo lomo y no soy animal|Me lees de principio a fin
Lápiz|Me gasto cuando hablo por ti|Me sacan punta|Escribo y se puede borrar
Mapa|Tengo ríos sin agua|Tengo ciudades sin gente|Te ayudo a no perderte
Tren|Siempre sigo el mismo camino|Voy sobre raíles|Paro en las estaciones
Barco|Me muevo sin ruedas|Tengo proa y popa|Navego por el mar
Avión|Tengo alas y no plumas|Tengo cola y no soy animal|Despego en el aeropuerto
Puente|Uno lo que el agua separa|Me pisan para no mojarse|Cruzo el río
Escalera|Subo y bajo sin moverme|Tengo peldaños|Soy la alternativa al ascensor
Luna|Cambio de forma cada noche|Influyo en las mareas|Brillo cuando se va el Sol
Nube|Floto sin alas|A veces lloro sobre ti|Tapo el Sol
Lluvia|Caigo y nunca me hago daño|Me esperan los agricultores|Te obligo a abrir el paraguas
Viento|Silbo sin boca|Empujo sin manos|Despeino a la gente
Nieve|Lo cubro todo en silencio|Caigo en copos|Contigo hago un muñeco
Montaña|Tengo falda y no me visto|Tengo pico y no soy ave|Me escalan hasta la cima
Playa|Me pisan descalzos|Tengo orilla|Extiendes tu toalla sobre mí
Árbol|Tengo copa y no bebo|Tengo raíces y no apellido|En otoño pierdo las hojas
Rosa|Huelo bien y puedo pinchar|Soy también un color|Me regalan en San Valentín
Plátano|Me desnudan antes de comerme|Llevo un traje amarillo|Le gusto mucho al mono
Coco|Asusto a los niños y crezco en una palmera|Tengo agua y no soy fuente|Soy duro y peludo por fuera
Huevo|Me rompen para usarme|Tengo yema y no soy dedo|Lo pone la gallina
Queso|Algunos llevamos agujeros|Nazco de la leche|Vuelvo loco al ratón de los cuentos
Pan|Me hacen de madrugada|Tengo miga y corteza|Me vende el panadero
Helado|Si me haces esperar, me derrito|Tengo bolas y no juego|Me tomas en cucurucho
Chocolate|Vengo de un fruto americano|Me hay negro, blanco y con leche|Soy la tentación en tableta
Sal|Un mar entero me contiene|Me añaden con una pizca|Sin mí, la comida está sosa
Miel|Soy dulce y no llevo azúcar añadido|Me fabrican miles de obreras|Me guardan las abejas
Ajo|Tengo cabeza y no pienso|Tengo dientes y no como|Espanto a los vampiros
Sandía|Soy verde y roja sin ser bandera|Llevo muchas pepitas|Soy la fruta grande del verano
Araña|Tejo sin agujas|Tengo ocho patas|Vivo en una tela que atrapa moscas
Hormiga|Trabajo en fila|Cargo mucho más de lo que peso|Vivo en un hormiguero
Abeja|Bailo para dar direcciones|Pico una sola vez a una persona|Fabrico miel
Mariposa|De joven me arrastraba|Llevo polvo de colores|Antes fui oruga
Mosquito|Zumbo en tu oído de noche|La hembra es la que pica|Te dejo un picor en verano
Tortuga|Nunca salgo de casa|Gané una carrera a una liebre|Llevo caparazón
Serpiente|Mudo el traje entero|No tengo patas|Saco la lengua bífida
Búho|Giro la cabeza más que nadie|Trabajo de noche|Soy ave y símbolo de sabiduría
Gallo|Soy el despertador del pueblo|Llevo cresta|Digo quiquiriquí
Elefante|Dicen que nunca olvido|Tengo dos colmillos|Uso la trompa como mano
León|Bostezo en un trono de hierba|Llevo melena|Me llaman rey de la selva
Cebra|Ninguna de nosotras es igual a otra|Voy a rayas|Doy nombre a un paso de peatones
Camello|Guardo reservas en la espalda|Resisto en el desierto|Tengo dos jorobas
Ballena|Soy enorme y doy de mamar|Respiro por arriba|Echo un chorro en el mar
Tiburón|Pierdo dientes toda mi vida|Asomo la aleta|Protagonicé una película de Spielberg
Delfín|Duermo con medio cerebro|Me comunico con silbidos|Salto en el mar y parezco sonreír
Rana|Cambié de cuerpo al crecer|Croo en la charca|Un beso podría hacerme príncipe
Gato|Dicen que tengo siete vidas|Me lavo sin agua|Ronroneo en tu regazo
Perro|Muevo la cola si vuelves|Entierro huesos|Soy el mejor amigo del hombre
Toro|Llevo cuernos y no engaño|Soy un signo con otro nombre|Me ponen en una plaza
Oveja|Me cuentan para dormir|Doy abrigo sin ser tienda|Hago bee
Cerdo|Me relaciono con las huchas|Me gusta el barro|De mí sale el jamón
Loro|Hablo sin saber lo que digo|Tengo plumas de colores|Voy en el hombro del pirata
Piano|Tengo teclas y no escribo|Las tengo blancas y negras|Me toca un pianista
Guitarra|Tengo cuerdas y no ato|Tengo cuello, boca y no hablo|Me rasguean en el flamenco
Tambor|Cuanto más me pegan, más hablo|Llevo una piel tensa|Marco el ritmo con baquetas
Violín|Me sujetan con la barbilla|Uso arco y no disparo flechas|Soy el pequeño de la cuerda
Campana|Me oye todo el pueblo|Vivo en una torre|Hago talán
Teléfono|Llevo voces lejos|Antes tuve cable y disco|Contestas diciendo «¿sí?»
Televisión|Todos me miran y no me sonrojo|Tengo canales sin agua|Me encienden con un mando
Nevera|Mi luz se enciende cuando me abres|Trabajo día y noche en la cocina|Mantengo fría la comida
Lavadora|Doy vueltas hasta marearme|Hago desaparecer calcetines|Centrifugo la ropa
Ducha|Hago cantar a la gente|Lluevo dentro de casa|Te mojo cada mañana
Jabón|Me gasto por limpiarte|Resbalo si me mojas|Hago espuma
Toalla|Me mojo cuando seco|Voy a la playa sin nadar|Me usas al salir de la ducha
Calcetín|Suelo perder a mi pareja|Vivo dentro de un zapato|Abrigo tu pie
Zapato|Tengo lengua y no hablo|Tengo suela|Voy en el pie y llevo cordones
Sombrero|Vivo en las alturas de una persona|Tengo ala y no vuelo|El mago saca de mí un conejo
Gafas|Voy sobre la nariz|Tengo patillas y no barba|Ayudo a ver mejor
Anillo|Soy un círculo con compromiso|Tolkien me hizo único|Me llevas en el dedo
Bolsillo|Soy un hueco que te acompaña|Guardo monedas y llaves|Estoy en tu pantalón
Moneda|Tengo cara y no soy persona|Me lanzan para decidir|Tengo cruz y valgo dinero
Sello|Viajo por el mundo sin salir de una esquina|Me pegan y no protesto|Voy en la carta
Bandera|Bailo con el viento|Represento a un país|Me izan en un mástil
Fuego|Si me das de beber, muero|Lo devoro todo|Me apagan los bomberos
Dado|Tengo seis caras y ninguna boca|Decido tu suerte|Ruedo con puntos del uno al seis
Baraja|Tengo reyes sin trono|Me cortan y no sangro|Tengo cuatro palos y cuarenta cartas
Globo|Vivo mientras guardo aire|Me asustan las agujas|Decoro cumpleaños
Muñeca|Estoy en tu brazo y en tu juguetero|Me rodea el reloj|También llevo vestiditos
Corona|Peso más de lo que parece|También soy el nombre de un grupo de estrellas|Me lleva el rey
Pirata|Busco lo que otro enterró|Llevo un parche en los dibujos|Navego con bandera de calavera
Vampiro|No me encuentro en el espejo|Duermo en un ataúd|Bebo sangre
Fantasma|Atravieso paredes|Me visten con una sábana|Digo ¡buuu!
Bruja|Cocino en caldero|Tengo un gato negro|Vuelo en escoba
Dragón|Existo solo en las leyendas|Guardo princesas y tesoros|Echo fuego por la boca
Robot|Obedezco un programa|Mi nombre viene del checo|Soy una máquina que imita a las personas
Astronauta|Trabajo fuera de este mundo|Peso muy poco en mi oficina|Viajo en cohete
Payaso|Me pinto para trabajar|Llevo zapatos enormes|Hago reír en el circo
Mago|Hago desaparecer cosas|Tengo una varita|Saco conejos de la chistera
Juez|Uso una maza y no construyo|Llevo toga|Dicto sentencia
Profesor|Pregunto lo que ya sé|Escribo en la pizarra|Pongo notas
Camarero|Me llaman con la mano|Llevo bandeja|Te traigo la cuenta
Médico|Te pido que saques la lengua|Escucho corazones|Paso consulta con bata
Futbolista|Me gano la vida a patadas|Llevo número en la espalda|Celebro goles
Hospital|Muchos entran y todos quieren salir|Hay quirófanos|Allí trabajan médicos
Museo|Guardo el pasado tras cristales|No se puede tocar nada|Expongo cuadros
Cine|Pagan por sentarse a oscuras|Huelo a palomitas|Proyecto películas
Circo|Mi techo es una carpa|Tengo pista y no soy aeropuerto|Allí actúan trapecistas
Parque|Soy verde en mitad del gris|Tengo bancos sin dinero|Los niños usan mis columpios
Nariz|Estoy entre dos ventanas que miran|Tengo alas y no vuelo|Me sueno cuando estás resfriado
Oreja|Tengo lóbulo|Sujeto las gafas|Llevo pendientes
Lengua|Vivo en una cueva húmeda|Conozco todos los sabores|También significo idioma
Corazón|Trabajo sin vacaciones|Me dibujan los enamorados|Hago latir tu pecho
Bigote|Vivo bajo la nariz|También lo lleva el gato|Dalí lo llevaba hacia arriba
Sueño|Te visito con los ojos cerrados|Me olvidas al despertar|Si soy malo, soy pesadilla
Tiempo|Pasé y no me viste|Dicen que soy oro|Me miden los relojes
Nombre|Es tuyo y lo usan los demás|Te lo eligieron otros|Lo dices al presentarte
Agujero|Crezco cuando me quitan|No peso nada|Estoy en el centro del dónut
Secreto|Si me cuentas, dejo de ser|Me dicen al oído|«No se lo digas a nadie»
Mentira|Tengo las patas muy cortas|Hago crecer una nariz de madera|Soy lo contrario de la verdad
Domingo|Vengo antes del día más odiado|Suelo oler a paella|Soy el último de la semana
Enero|Subo una cuesta sin moverme|Traigo propósitos|Soy el primero de doce
Horizonte|Nunca llegas a mí|Parezco una línea|Uno el cielo y el mar
Burbuja|Soy redonda y casi no peso|Estoy en los refrescos|Si me tocas, exploto
Chicle|Me masticas y no me tragas|Me pego al zapato|Hago globos en tu boca
Tirita|Me pegan donde duele|Al quitarme, mejor de golpe|Tapo una herida pequeña
Columpio|Voy y vuelvo sin llegar|Necesito que me empujen|Me usan los niños en el parque
Tobogán|Me suben por detrás|Bajas sentado|Termino en la piscina o en la arena
Cicatriz|Cuento una historia en tu piel|Llego después de la herida|Harry Potter lleva una con forma de rayo
Trampolín|Te lanzo hacia arriba|Tiemblo cuando saltas|Estoy al borde de la piscina
Croqueta|Llevo bechamel|La mejor es la de la abuela|Me rebozan y me fríen
Siesta|Soy breve y sagrada|Llego después de comer|Me echas en el sofá
Karaoke|Lees mientras actúas|Cualquiera se cree artista|Cantas con la letra en pantalla
Matrícula|Identifico sin decir nombres|Me pagan en la universidad|Llevo números en el coche
Contraluz|Convierto a las personas en siluetas|Preocupo a los fotógrafos|Ocurre con el Sol detrás
Espejismo|Engaño a quien tiene sed|Me crea el calor|Parezco agua en el desierto
Ronquido|El que me hace no me oye|Separo matrimonios|Sueno mientras duermes
Bostezo|Me contagio sin ser enfermedad|Abro mucho la boca|Aparezco cuando tienes sueño`.split('\n')){
 const row=line.split('|'),i=place.get(norm(row[0]))
 if(i===undefined)place.set(norm(row[0]),clues.push(row)-1);else clues[i]=row
}
const themes=Object.keys(rebus)

const steps=[0,20,40,60,90,120,150,180,220,260,300]
const memoryRules={
 'Localiza el dibujo':['figuras','locate'],'Localiza la palabra':['palabras','locate'],'Localiza el número':['números','locate'],'Localiza el símbolo':['símbolos','locate'],
 'Vecino izquierdo':['figuras','left'],'Vecino derecho':['palabras','right'],'Justo encima':['símbolos','up'],'Justo debajo':['figuras','down'],
 'Una casilla antes':['palabras','prev'],'Una casilla después':['números','next'],
 'Espejo horizontal':['figuras','mirror'],'Giro de 180 grados':['números','rotate'],
 'El doble':['números','double'],'Una unidad más':['números','plus'],'Suma de cifras':['números','sum'],'Cifras al revés':['números','reverse'],'Diez más':['números','ten'],
 'Fauna':['animales'],'La frutería':['frutas'],'En ruta':['viajes'],'Deportes':['deporte'],'En la mesa':['mesa'],'El jardín':['jardín'],'Caras y muecas':['caras']
}
function memoryGuide(type){
 const op=memoryRules[type]?.[1]
 const guide={
  locate:'Relaciona cada elemento con el número de su casilla. Verás un elemento y tendrás que indicar dónde estaba.',
  left:'Recuerda qué dibujo hay justo a la izquierda de cada dibujo, en la misma fila.',
  right:'Recuerda qué palabra hay justo a la derecha de cada palabra, en la misma fila.',
  up:'Recuerda qué símbolo hay justo encima de cada símbolo, en la misma columna.',
  down:'Recuerda qué dibujo hay justo debajo de cada dibujo, en la misma columna.',
  prev:'Memoriza las palabras en orden del 1 al 12. Te preguntaremos qué palabra iba justo antes de otra. Antes de la casilla 5 va la 4.',
  next:'Memoriza los números en orden de casilla, del 1 al 12. Te preguntaremos qué número venía justo después de otro. Después de la casilla 4 va la 5.',
  mirror:'Recuerda las parejas de cada fila. La primera casilla se refleja en la cuarta y la segunda en la tercera. Te preguntaremos por el dibujo del lado opuesto.',
  rotate:'Recuerda los números en las casillas opuestas del tablero. Al girarlo media vuelta, la casilla 12 ocupa el lugar de la 1, la 11 el de la 2 y así sucesivamente.',
  double:'Recuerda el número de cada casilla. Después tendrás que multiplicarlo por dos. Por ejemplo, si ves 24, responde 48.',
  plus:'Recuerda el número de cada casilla. Después suma 1 al número que había dentro, sin cambiar de casilla. Si ves 24, responde 25.',
  ten:'Recuerda el número de cada casilla. Después suma 10 al número que había dentro. Si ves 24, responde 34.',
  sum:'Recuerda el número de cada casilla. Después suma sus dos cifras. Si ves 24, responde 6.',
  reverse:'Recuerda el número de cada casilla. Después invierte el orden de sus cifras. Si ves 24, responde 42.'
 }
 return guide[op]||'Fíjate en el contenido de cada casilla y en su posición. Te daremos un número de casilla y tendrás que recordar qué había dentro.'
}
function memoryTargets(g){
 const op=memoryRules[g.type]?.[1]
 const cells=g.scene.map((_,i)=>i).filter(i=>({left:i%4!==0,right:i%4!==3,up:i>=4,down:i<8,prev:i>0,next:i<11})[op]??true)
 return shuffle(cells).slice(0,5)
}
function memoryQuiz(g,i,quiz){
 const n=i+1,op=memoryRules[g.type]?.[1],x=g.scene[i]
 if(op==='locate')return quiz('¿En qué casilla estaba '+x+'?',String(n),g.scene.map((_,j)=>String(j+1)))
 const links={left:['a la izquierda de',i-1],right:['a la derecha de',i+1],up:['encima de',i-4],down:['debajo de',i+4],prev:['justo antes de',i-1],next:['justo después de',i+1]}
 if(links[op])return quiz('¿Qué había '+links[op][0]+' '+x+'?',g.scene[links[op][1]],g.scene)
 if(op==='mirror')return quiz('¿Qué había en el reflejo de la casilla '+n+' en la misma fila?',g.scene[i+3-2*(i%4)],g.scene)
 if(op==='rotate')return quiz('Al girar el tablero 180°, ¿qué llega a la casilla '+n+'?',g.scene[11-i],g.scene)
 const math={double:['El doble del número',2*Number(x)],plus:['Una unidad más que el número',Number(x)+1],ten:['Suma 10 al número',Number(x)+10],sum:['Suma las cifras del número',Number(x[0])+Number(x[1])],reverse:['Invierte las cifras del número',Number(x[1]+x[0])]}
 if(math[op]){
  const [label,a]=math[op]
  return quiz(label+' de la casilla '+n,String(a),[a-1,a+1,a+2].map(String))
 }
 quiz('¿Qué había en la casilla '+n+'?',x,g.scene)
}
function memoryBoard(){
 const pictures=[...'🎸🚕🌳🍉🎈🔑🍕🐶🌵🍓🐙🎲🧁⚽🚲🏆🎁🍄🍋🍏🥑🥨🍐🍔🥕🍑🍣🍒🥝🍍🍩🍇🌽🥥🍅🍪🐧🦁🐱🐼🐵🐭🐨🐷🐮🐔🐴🦊🐸🐢🦋🐰🐻🐝🏀🎾🏓🏈🎳🎯🏐🥊🏒🥋🥇🎣🥅🛹🏸🤿🏹🥏🚒🚀🚂🚜🚑🚁🚙🚠🚚🛶🚇🛺🚤🚋🚌🛵🚛🎹🎻🎷🎺🥁🎤🎧📻📺🎬📷🎮🎨🎪🎡🎢🧩💎🔭💡💻📱⏰🧲💰🔨🧰👑🕶👓👒👟👢🧤🎒🧦🌈🌙⭐🌍🔥💧🌊🍁🌻🌷🌴🌲🌋🏠🏰🗽🏝🏔🏜🏦📚✏📎📌🔔💌✂📏🪥🪑🛋🚪🛏🕯🛁🚿🧼🪴🧸🎀🪁🥁🦉🦊🐬🐘🦒🦓🦔🐳🐛🐌🐍🐟🦀🐫🦖🦜🦆🐓🐩🦇🐿🦩🐊🦚🍌🍎🍊🍈🍭🍬🥞🥐🍞🧀🍤🌮🍦🍰🍿🥚🥪🍜🍫🥦🥜🍯🍳🍆🥒🥭🥔🥗🍚🍙🍡☕🥤🍵🥛🍼']
 const nouns='Sol Luna Mar Río Faro Tren Coche Perro Gato Libro Café Mesa Silla Sal Ojo Boca Mano Dedo Lobo Hoja Vaso Pato Flor Pera Ratón Mapa Casa Torre Agua Barco Arena Sopa Pico Taza Queso Luz Dado Nube Cielo Hielo Pelo Pez Nudo Roca Vela Puño Rey Dama Campo Seta Puerta Playa Cine Pan Tomate Huevo Fruta León Tigre Oso Circo Gol Foto Capa Rosa Pista Ala Caja Papel Sandía Limón Onda Pala Ducha Foco Año Clave Bolsa Leche Reloj Vino Ropa Pared Piso Árbol Bota Oro Pozo Copa Lápiz Lupa Saco Sur Norte Raíz Búho Llave Tinta Isla Puente Cubo Pato Olla Lago Pluma Oveja Hilo Arco Moto Tren Bici Balsa Avión Nieve Cerro Pirata Menta Loto Muro Lazo Suelo Barro Tela Vasija Piña Cabo Miel Llama Jarra Fuego Vapor Hierro Pulpo Banco Nido Novia Café Fresa Color Hada Pino Cuna Cobre Caja Techo Nuez Grano Agua Rayo Hoja Piel Pico Piedra Noche Tarde Leña Cera Plata Risa Ficha Baúl Ruta Lente Sonido Valle Sello Reina Pila Salto Pollo Peine Mago Rosa Suma Rueda Plato Joya Clavo Lata Pera Nata Uva Zorro Ramo Cinta Onda Lluvia Globo Cacao Silla Guante Botón Llano Tecla Gota Duna Oído Diente Vuelo Humo Túnel'.split(' ')
 const pools={figuras:[...new Set(pictures)],palabras:[...new Set(nouns)],números:Array.from({length:90},(_,i)=>String(10+i)),símbolos:[...'▲●◆★♣♥☀☂☯☷⚓⚡✈✉✂✿♪♫☃☾♟♜✚∞πΩΣ√%#@€£¥§¶©®¿¡÷×±&!?→↓←↑↔⊕⊗⌂⌛✦♠♦☁☘⚙☮☢⚑⚒✋']}
 pools.símbolos=[...new Set(pools.símbolos)].filter(c=>!pools.figuras.includes(c))
 const extraPools={
  colores:'Azul Rojo Verde Rosa Lila Gris Ocre Añil Coral Oro Plata Blanco Negro Morado Crema Siena Malva Violeta Salmón Cobre Marfil Menta Mostaza Granate',
  lugares:'Roma París Lima Tokio Quito Oslo Cádiz León Pekín Berlín Londres Sevilla Atenas Lisboa Praga Viena Madrid Ávila Mérida Lugo Toledo Milán Dublín Vigo',
  nombres:'Ana Luis Marta Pablo Lucía Hugo Sara Iván Elena Raúl Nuria Óscar Carla Jaime Irene Mario Alba Diego Julia Bruno',
  oficios:'Juez Piloto Chef Pintor Actor Mago Poeta Médico Sastre Minero Pastor Cura Cajero Bombero Herrero Músico Espía Payaso',
  cuerpo:'Mano Pie Ojo Nariz Boca Codo Oreja Dedo Cuello Rodilla Frente Talón Hombro Ceja Pecho Uña Labio Muñeca',
  postres:'Flan Helado Tarta Churro Natilla Dónut Mousse Crepe Bizcocho Turrón Gofre Sorbete Rosquilla Merengue Brownie Cuajada',
  música:'Piano Arpa Bajo Tuba Viola Gaita Flauta Oboe Bombo Sitar Banjo Laúd Violín Chelo Órgano Tambor Trompa Platillo Gong Maraca Clave Lira Caja Cítara'
 }
 const themed={animales:'🐙🐢🦊🐼🐵🐶🐸🦉🐝🐴🦋🐔🐧🐻🐨🐆🐳🐬🐱🦁🦆🐠🐘🐰',frutas:'🍉🍇🍏🍊🍓🍐🍈🍍🍒🍋🍌🥥🥝🍑🥭🥑🍎🍅',viajes:'🚂🚲🚗🚀🚤🚆🚜🚑🚁🚐🚕🚌🚒🚢🚋🚛🛶🚚🚇🚠',deporte:'⚽🏀🏈🎾🏐🎱🏓🏸🥊🎯⛳🎳🏆🏅🏹🏏🏒🥋',mesa:'🥨🍕🍔🍟🌮🍣🍳🍰🍩🍪🍫🍿🍜🍲🥗🥪🍝🍞🥐🍦',caras:'😀😂😍😎😡😭😱😴🤢🤠🤡👻👽🤖💩😈🥶🥳🤓🤯',jardín:'🌳🌲🌴🌵🌷🌻🌹🌸🍄🍀🌾🌱🍂🍁🌿🌼💐🌺'}
 const type=take([...Object.keys(memoryRules),...Object.keys(extraPools),'figuras','palabras','mixto','números','símbolos'],'memoryModes')
 if(extraPools[type])pools[type]=extraPools[type].split(' ')
 const base=memoryRules[type]?.[0]||type
 if(themed[base])pools[base]=[...themed[base]]
 const values=type==='mixto'?Object.keys(pools):[base]
 const chosen=new Set()
 const cells=Array.from({length:12},(_,i)=>{
  const k=values[i%values.length]
  let value
  do{value=take(pools[k],'memory-'+k)}while(chosen.has(value))
  chosen.add(value)
  return value
 })
 const scene=shuffle(cells)
 if(library.strict&&!library.reserve('boards',JSON.stringify(scene)))return memoryBoard()
 return {type,scene}
}

function challenge(r,saved){
 if(r.stage===9)return require('./music')(r,saved,{shuffle,randomInt,library,advance,check,honour})
 const g=saved||{rounds:r.rounds,turn:0,sum:[0,0],base:r.scores.slice(),stage:r.stage,previous:[],finalists:[],metrics:[],tie:false}
 const people=r.players,stage=r.stage
 const setPhase=p=>r.phase=p
 const active=()=>r.active
 function quiz(q,answer,others){g.q=q;g.answer=answer;g.options=shuffle([answer,...shuffle(others.filter(x=>x!==answer)).slice(0,3)])}

 function question(){
  g.since=Date.now()
  if(stage===4){
   const [a,...h]=g.card
   g.q=h.slice(0,g.hints).join(' · ');g.answer=a
  }else if(stage===5){
   const i=g.cells[g.pos]
   memoryQuiz(g,i,quiz)
  }else if(stage===6){
   // Las salas comparten barajas. Nunca repetir un tema dentro del mismo turno.
   const seen=new Set(g.log.map(x=>x.theme))
   let theme=take(themes,'rebusThemes')
   for(let tries=0;seen.has(theme)&&tries<themes.length;tries++)theme=take(themes,'rebusThemes')
   g.theme=seen.has(theme)?shuffle(themes.filter(t=>!seen.has(t)))[0]:theme
   if(library.strict){
    const choices=themes.filter(t=>library.available(rebus[t],'rebus-'+t).length)
    if(!choices.length)library.exhausted()
    const fresh=choices.filter(t=>!seen.has(t))
    const pool=fresh.length?fresh:choices
    if(!pool.includes(g.theme))g.theme=shuffle(pool)[0]
   }
   const pack=rebus[g.theme]
   const [q,a]=take(pack,'rebus-'+g.theme)
   // Rank near misses by length, shared clue symbols and letter patterns.
   const target=norm(a),symbols=new Set([...q].filter(c=>!/\s|\uFE0F/.test(c)))
   const candidates=pack.filter(x=>norm(x[1])!==target).map(([prompt,answer])=>{
    const word=norm(answer),gap=Math.abs(word.length-target.length)
    const common=new Set([...prompt].filter(c=>symbols.has(c))).size
    const overlap=[...new Set(word)].filter(c=>target.includes(c)).length
    const score=(gap===0?8:0)-gap*2+Math.min(common,5)*2+overlap+(target[0]===word[0]?2:0)+randomInt(4)
    return {answer,score}
   }).sort((x,y)=>y.score-x.score)
   const alternatives=[...new Set(candidates.map(x=>x.answer))].slice(0,3)
   quiz(q,a,alternatives)
  }else if(stage===7){
   // Sin las preguntas más fáciles: se empieza en la segunda banda y la última pesa más.
   const band=g.tie?4:[1,1,2,2,3,3,3,4,4,4][g.level]
   const [q,a,...wrong]=questionFor(band,g)
   quiz(q,a,wrong)
  }
 }
 function setup(){
  r.side=(g.turn%2+Math.floor(g.turn/2)+stage)%2
  const t=r.teams[r.side]
  r.active=stage===7?g.finalists[r.side]:t[Math.floor(g.turn/2)%t.length]
  Object.assign(g,{level:0,pos:0,hints:1,correct:0,time:0,log:[],q:'',answer:'',options:[],message:'',seconds:[45,60,90,75,120][stage-3]})
  r.score=0
  if(g.tie)g.seconds=20
  if(stage===3&&g.turn%2===0){
   g.item=library.weight()
   g.est=[null,null]
  }
  if(stage===4)g.card=take(clues,'clueBag')
  if(stage===5){Object.assign(g,memoryBoard());g.cells=memoryTargets(g)}
  setPhase('ready')
 }
 function finishTurn(reason){
  if(reason==='Turno anulado')g.log=[]
  if(g.tie&&reason!=='answer')r.score=0
  g.reason=reason
  if(g.turn%2===0)g.firstReview=turnReview(r)
  if(g.turn%2===0)g.firstScore=r.score
  if(stage===3){
   if(g.turn%2){
    const d=g.est.map(n=>n===null?Infinity:Math.abs(n-g.item.grams))
    g.points=d.map((x,i)=>x===Infinity?0:x===0?100:x===d[1-i]?50:x<d[1-i]?70:0)
    g.points.forEach((v,i)=>{g.sum[i]+=v;honour(r.teams[i][Math.floor(g.turn/2)%r.teams[i].length],v)})
   }
  }else if(stage===7){
   const passes=g.log.filter(x=>x.selected===null).length
   g.metrics[r.side]={level:g.level,correct:g.correct,time:g.time,points:r.score,errors:g.log.length-g.correct-passes,passes}
   if(!g.tie){g.sum[r.side]=r.score;honour(r.active,r.score)}
  }else{g.sum[r.side]+=r.score;honour(r.active,r.score)}
  setPhase('summary')
 }
 function next(){
  g.turn++
  if(stage===7&&g.turn===2){
   r.scores=g.base.map((n,i)=>n+g.sum[i])
   const [a,b]=g.metrics
   // Positive differences favour team zero. Recovered steps never count twice.
   const average=m=>m.correct?m.time/m.correct:Infinity
   const criteria=g.tie?[[a.correct-b.correct,'Muerte súbita'],[b.time-a.time,'Muerte súbita']]:[
    [r.scores[0]-r.scores[1],'Puntos'],
    [a.level-b.level,'Nivel alcanzado'],
    [(b.errors||0)-(a.errors||0),'Menos fallos'],
    [(b.passes||0)-(a.passes||0),'Menos pases'],
    [average(b)-average(a),'Tiempo medio de acierto']
   ]
   const [gap,reason]=criteria.find(([diff])=>diff)||[0,'Empate']
   if(gap||r.mode!==-1){
    recordStage(7)
    r.winner=gap===0?null:Number(gap<0)
    r.decider=reason
    return setPhase('done')
   }
   g.tie=true;g.turn=0
  }else if(stage!==7&&g.turn===2*g.rounds){
   r.scores=g.base.map((n,i)=>n+Math.round(g.sum[i]/g.rounds))
   return advance(stage+1)
  }
  setup()
 }
 function tick(){
  if(r.phase==='observe'&&Date.now()>=r.end){
   r.end+=g.seconds*1000;setPhase('play');question();r.rev++
  }
  if(r.phase==='play'&&Date.now()>=r.end){finishTurn('Tiempo agotado');r.rev++}
 }
 function act(b,host,lead){
  const op=b.op
  if(stage===8)return infiltrator(b,lead)
  if(lead&&r.phase==='select'&&op==='select'){
   const finalists=r.teams.map((t,i)=>t.find(p=>p.id===b['p'+i]))
   check(finalists.every(Boolean));g.finalists=finalists;return setup()
  }
  if(lead&&op==='next'&&r.phase==='summary')return next()
  if(op==='void'&&(host&&['play','observe'].includes(r.phase)||lead&&r.phase==='ready')){r.score=g.correct=g.level=0;return finishTurn('Turno anulado')}
  check(active().key===b.key)
  if(r.phase==='ready'&&op==='go'){
   r.end=Date.now()+(stage===5?20000:g.seconds*1000)
   if(stage===5)return setPhase('observe')
   setPhase('play');if(stage!==3)question();return
  }
  check(r.phase==='play')
  if(stage===3){
   check(op==='answer');const n=Number(b.guess);check(String(b.guess).trim()&&Number.isInteger(n)&&n>=0&&n<=99999,'Introduce un peso entero en gramos')
   g.est[r.side]=n;return finishTurn('Estimación guardada')
  }
  if(stage===4&&op==='hint'){check(g.hints<3);g.hints++;return question()}
  const pass=op==='skip'
  check(op==='answer'||(pass&&stage>=6))
  if(!pass&&stage!==4){
   check(/^[0-3]$/.test(String(b.id)),'Opción no válida')
   if(b.choice!==undefined)check(b.choice===g.options[Number(b.id)],'La pregunta ha cambiado')
  }
  const guess=stage===4?String(b.guess||'').trim():g.options[Number(b.id)]
  if(!pass)check(guess,'Falta la respuesta')
  const correct=!pass&&(stage===4?norm(guess)===norm(g.answer):guess===g.answer)
  const receipt={theme:g.theme,question:g.q,solution:g.answer,selected:pass?null:guess,correct,number:g.log.length+1,points:0}
  g.log.push(receipt)
  g.correct=g.log.filter(x=>x.correct).length
  if(correct)g.time+=Date.now()-g.since
  if(stage===4){r.score=receipt.points=correct?[100,60,30][g.hints-1]:0;return finishTurn(correct?'Palabra resuelta':'Respuesta incorrecta')}
  if(stage===7){
   if(g.tie){r.score=0;return finishTurn('answer')}
   if(pass)r.end-=5000
   else if(correct)g.level++
   else{
    // Fallar cuesta más que pasar. Solo se guardan el nivel 3 y el 6.
    r.end-=8000
    if(![0,3,6].includes(g.level))g.level--
   }
   receipt.points=steps[g.level]-r.score;r.score=steps[g.level]
   if(g.level===10||Date.now()>=r.end)return finishTurn(g.level===10?'¡Cima alcanzada!':'Tiempo agotado')
  }else{
   receipt.points=correct?20:0;r.score=g.log.reduce((sum,x)=>sum+x.points,0)
   if(++g.pos===5)return finishTurn('Prueba completada')
  }
  question()
 }
 function infiltrator(b,lead){
  if(lead&&b.op==='next'&&r.phase==='debate'){setPhase('vote');return}
  const p=people.find(p=>p.key===b.key);check(p)
  if(r.phase==='roles'&&b.op==='seen'){
   g.seen.add(p.id);if(g.seen.size===people.length)setPhase('debate');return
  }
  check(r.phase==='vote'&&b.op==='vote'&&p.id!==b.id&&people.some(x=>x.id===b.id)&&!g.votes.has(p.id))
  g.votes.set(p.id,b.id)
  if(g.votes.size===people.length){
   const count=people.map(x=>[x,[...g.votes.values()].filter(id=>id===x.id).length]).sort((a,b)=>b[1]-a[1])
   r.spyResult={name:g.spy.name,word:g.secret,caught:count[0][1]>count[1][1]&&count[0][0]===g.spy}
   setPhase('done')
  }
 }
 function project(v,p){
  const phase=r.phase
  v.stage=stage
  if(stage===8){
   v.seen=g.seen.size;v.voted=g.votes.size
   if(p&&phase==='roles'&&!g.seen.has(p.id))v.role=p===g.spy?'Eres el infiltrado':g.secret
   if(p&&phase==='vote'&&!g.votes.has(p.id))v.voters=people.filter(x=>x!==p).map(({id,name})=>({id,name}))
   return v
  }
  if(phase==='select')return v
  Object.assign(v,{active:r.active.name,mine:p===active(),side:r.side,round:1+Math.floor(g.turn/2),rounds:g.rounds,score:r.score,seconds:g.seconds,tie:g.tie,opens:g.turn%2===0,
   reps:stage===7?g.finalists.map(p=>p.name):r.teams.map(t=>t[Math.floor(g.turn/2)%t.length].name)})
  if(stage===5&&phase==='ready'){v.boardType=g.type;v.memoryGuide=memoryGuide(g.type)}
  if(['play','observe'].includes(phase)){
   v.ms=Math.max(0,r.end-Date.now())
   // En sala el tablero solo sale en el plató, para que nadie lo capture con el móvil.
   if(phase==='observe'){v.seconds=20;v.boardType=g.type;if(r.code==='local')v.scene=g.scene}
   if(stage===3)v.item={icon:g.item.icon,title:g.item.title}
   if(phase==='play'){
    Object.assign(v,{q:g.q,options:v.mine?g.options:undefined,hints:g.hints,pos:g.pos,level:g.level})
    if(stage===6)v.theme=g.theme
    if(stage===5||stage===6)v.progress=g.log.map(x=>x.selected===null?'skip':x.correct?'correct':'wrong')
   }
  }
  if(g.log.length&&(phase==='play'||phase==='summary')){
   const x=g.log[g.log.length-1]
   v.feedback={correct:x.correct,number:x.number,passed:x.selected===null,points:x.points}
  }
  if(phase==='summary'){
   v.reason=g.reason
   if(stage===7){v.level=g.level;v.errors=g.metrics[r.side].errors;v.passes=g.metrics[r.side].passes;if(g.turn%2)v.levels=g.metrics.map(m=>m.level)}
   if(stage===3&&g.turn%2)Object.assign(v,{grams:g.item.grams,est:g.est,points:g.points})
   if(stage!==3)Object.assign(v,{solution:stage===4?g.answer:'',log:g.log.map(x=>stage===4&&p!==active()?{...x,selected:undefined}:x),correct:g.correct,time:g.time})
  }
  return v
 }
 if(saved)return {act,tick,project,g}
 if(stage===8){
  g.spy=people[randomInt(people.length)];g.secret=take(clues,'clueBag')[0];g.seen=new Set();g.votes=new Map();setPhase('roles')
 }else if(stage===7)setPhase('select')
 else setup()
 return {act,tick,project,g}
}

let room
function reset(){
 room={code:String(randomInt(100000,1000000)),phase:'lobby',players:[],names:['Equipo azul','Equipo coral'],scores:[0,0],rev:0}
}
reset()
room.mode=mode;room.code=id
if(mode===-1){
 const plan=program??[0,1,2,3,4,5,6]
 if(!Array.isArray(plan)||!plan.length||plan.length>8||new Set(plan).size!==plan.length||!plan.every(x=>Number.isInteger(x)&&x>=0&&(x<7||x===9)))throw Error('Elige entre una y ocho pruebas distintas.')
 room.program=[...plan].sort((a,b)=>a-b).concat(7)
}
function restore(data){
 Object.assign(room,data)
 if(room.extra)room.extra=challenge(room,room.extra.g)
 if(room.game){
  const a=room.game.a
  room.game=auction(room.teams,a.rounds,a.coin,a.base,take,a)
 }
}
Object.defineProperty(room,"restore",{value:restore})
function mimeDeck(){
 // Reservar los veinte retos en parejas del mismo tema, sin repetirlos.
 const groups=mimeGroups||[words]
 const available=library.strict?library.available(words,'mime'):words
 if(available.length<20)library.exhausted()
 const left=new Set(available)
 const pools=shuffle(groups.map(group=>group.filter(w=>left.has(w))))
 const one=[],two=[]
 function pair(pool){
  const first=take(pool,'mime')
  const second=take(pool.filter(w=>w!==first),'mime')
  left.delete(first);left.delete(second)
  one.push(first);two.push(second)
 }
 for(const pool of pools)if(pool.length>=2)pair(pool)
 while(one.length<10)pair([...left])
 return one.concat(two)
}
function recordStage(stage){
 const r=room
 if(!r.breakdown||!Number.isInteger(stage)||stage===8)return
 const totals=r.breakdown.reduce((a,x)=>a.map((v,i)=>v+x.points[i]),[0,0])
 r.breakdown.push({stage,points:r.scores.map((n,i)=>n-totals[i])})
}
function advance(stage){
 const r=room
 if(r.breakdown&&r.stage!=null)recordStage(r.stage)
 if(r.mode===-1&&r.program)stage=r.stage===9?7:r.program.find(n=>n>=stage)
 if(r.mode!==-1&&stage!==r.mode){r.phase='done';return}
 r.stage=stage;r.step=0;if(!stage)r.deck=mimeDeck();r.sum=[0,0]
 // Quien entró o salió a mitad cuenta en las rondas desde la prueba siguiente.
 if(r.resized){r.rounds=Math.max(...r.teams.map(t=>t.length));delete r.resized}
 if(stage<2)ready()
 else if(stage===2){r.game=auction(r.teams,r.rounds,randomInt(2),r.scores,take);r.phase='bid'}
 else r.extra=challenge(r)
}
function check(condition,msg='Acción no disponible'){if(!condition)throw Error(msg)}
function ready(){
 const r=room
 r.phase='ready'
 r.side=r.stage===0?r.step%2:(1+r.step+Math.floor(r.step/2))%2
 const team=r.teams[r.side]
 r.active=team[Math.floor(r.step/2)%team.length]
 r.score=0;r.lastMark=null;r.guess=null;r.count=0;r.used='';r.value=0;r.message='';r.solving=false
 if(r.stage===1&&r.step%2===0){
  if(library.strict){
   const old=panels.slice(0,84).sort((a,b)=>a[1].length-b[1].length)
   library.available(Array.from({length:42},(_,i)=>old.slice(i*2,i*2+2)),'panelPair')
  }
  r.panel=take(panels.map(p=>[p]),'panelPair')[0]
  r.duel=[0,0];r.idle=0;r.afterLetter=false
  r.draws=Array.from({length:27},()=>5*randomInt(1,5))
 }

}
function passPanel(message){
 const r=room
 r.duel[r.side]=r.score
 r.idle=r.afterLetter?0:r.idle+1
 r.afterLetter=false
 if(r.idle>=2)return finish('stalled')
 r.side=1-r.side
 const team=r.teams[r.side]
 r.active=team[Math.floor(r.step/2)%team.length]
 r.score=r.duel[r.side];r.guess=null;r.message=message;r.value=0;r.solving=false
 r.end=Date.now()+30000;r.rev++
}
// Puntos por persona y prueba, para los premios del final.
function honour(p,points){
 const mine=((room.honours??={})[room.stage]??={})
 mine[p.id]=(mine[p.id]||0)+points
}
function honours(r){
 const name=id=>r.players.find(p=>p.id===id)?.name
 const best=by=>{
  const points=Math.max(0,...Object.values(by))
  return points?{points,names:Object.keys(by).filter(id=>by[id]===points).map(name).filter(Boolean)}:null
 }
 const total={},prizes=[]
 for(const [stage,by] of Object.entries(r.honours||{})){
  for(const id in by)total[id]=(total[id]||0)+by[id]
  const top=best(by)
  if(top)prizes.push({stage:Number(stage),...top})
 }
 const star=best(total)
 return star?{star,prizes}:undefined
}
function finish(reason){
 const r=room
 if(r.stage===1&&r.duel){
  r.duel[r.side]=r.score
  r.teams.forEach((team,t)=>honour(team[Math.floor(r.step/2)%team.length],r.duel[t]))
  r.sum[1-r.side]+=r.duel[1-r.side]
 }
 if(!r.stage)honour(r.active,r.score)
 if(r.step%2===0)r.firstScore=r.score
 r.sum[r.side]+=r.score
 r.reason=reason
 if(r.step%2===0)r.firstReview=turnReview(r)
 r.ms=reason==='void'?0:Math.max(0,r.end-Date.now());r.phase='summary'
 r.rev++
}
function auctionAction(op,n){
 const r=room
 const before=r.phase,won=before==='summary'&&r.game.a.reason==='target'
 r.game.act(op,n)
 r.phase=r.game.a.phase
 if(won&&r.phase==='play')honour(r.game.a.reps[r.game.a.side],-100)
 if(r.phase==='summary'&&before!=='summary'&&r.game.a.reason==='target')honour(r.game.a.reps[r.game.a.side],100)
 if(r.phase==='done'){r.scores=r.game.snapshot().scores;advance(3)}
 r.rev++
}
function safeRun(fn){
 if(room.phase==='empty')return
 try{return fn()}catch(e){
  if(!e.empty&&!e.storage)throw e
  room.phase='empty';room.storage=!!e.storage;room.rev++
 }
}
function expire(){return safeRun(expireTurn)}
function action(b,host){return safeRun(()=>playAction(b,host))}
// Altas y bajas a mitad de partida. Se aplican entre turnos para no cambiar el que está en juego.
function seat(){
 const r=room,g=r.extra?.g
 if(!r.teams)return
 const gone=r.players.filter(p=>p.gone),stays=p=>!gone.includes(p)
 r.players=r.players.filter(stays)
 for(const p of r.players)if(p.late){delete p.late;r.resized=true;r.teams[p.team].push(p);g?.teams?.[p.team].push(p)}
 if(!gone.length)return
 r.resized=true
 for(const t of [0,1]){r.teams[t]=r.teams[t].filter(stays);if(g?.teams)g.teams[t]=g.teams[t].filter(stays)}
 const sub=p=>!p||stays(p)?p:r.teams[p.team][0]
 r.active=sub(r.active)
 if(r.game)r.game.a.reps=r.game.a.reps.map(sub)
 if(g?.finalists)g.finalists=g.finalists.map(sub)
 if(g?.djs){g.djs=g.djs.map(sub);g.reps=g.reps.map(sub)}
 for(const by of Object.values(r.honours||{}))for(const p of gone)delete by[p.id]
 // Turno sin empezar: el nombre anunciado debe salir del equipo que queda.
 if(r.phase==='ready'&&[0,1,3,4,5,6].includes(r.stage)){
  const team=r.teams[r.side]
  r.active=team[Math.floor((r.stage>=3?g.turn:r.step)/2)%team.length]
 }
}
// Turnos que faltan para que le toque a esta persona en la prueba actual. 0: ya no le toca.
function turnsAway(p){
 const r=room,i=r.teams?.[p.team].indexOf(p),s=r.stage
 if(s==null||s>6||!(i>=0))return
 const size=r.teams[p.team].length
 const g=s>=3?r.extra.g:null
 if(s===1||s===2){
  const now=s===1?Math.floor(r.step/2):r.game.a.round-1,rounds=s===1?r.rounds:r.game.a.rounds
  for(let n=now+1;n<rounds;n++)if(n%size===i)return n-now
  return 0
 }
 const now=g?g.turn:r.step,turns=2*(g?g.rounds:r.rounds)
 for(let k=now+1;k<turns;k++){
  const side=g?(k%2+Math.floor(k/2)+s)%2:k%2
  if(side===p.team&&Math.floor(k/2)%size===i)return k-now
 }
 return 0
}
function expireTurn(){
 if(room.paused)return
 if(room.stage>=3){room.extra.tick();return}
 if(room.stage===2){
  if(room.phase==='play'&&Date.now()>=room.game.a.end)auctionAction('timeout')
  return
 }
if(room.phase==='play'&&Date.now()>=room.end){if(room.stage===1&&room.duel)passPanel('Tiempo agotado · cambia el turno');else finish('timeout')}}
// Puede no haber nadie dirigiendo: quien juega también empieza, da paso, elige finalistas, reanuda y salta turnos sin empezar.
const leads=(host,key)=>host||!!key&&room.players.some(p=>p.key===key&&!p.gone)
function playAction(b,host){
 const r=room,lead=leads(host,b.key)
 if((b.op==='reset'||b.op==='repeat')&&(host||lead&&r.phase==='done')){
  check(b.code===r.code&&b.rev===r.rev,'La partida ha cambiado.')
  const repeat=b.op==='repeat'
  if(repeat)check(r.phase==='done'&&mode!==-1)
  seat();delete r.paused
  Object.assign(r,{stage:undefined,phase:'lobby',scores:[0,0],breakdown:[],winner:undefined,decider:'',spyResult:null,honours:{},score:0,active:null,game:null,extra:null,firstReview:[],firstScore:undefined})
  if(repeat)advance(mode)
  r.rev++;return
 }
 check(b.code===r.code,'La sala ha cambiado. Escanea el QR de nuevo.')
 if(b.op==='pause'||b.op==='resume'){
  check((host||lead&&b.op==='resume')&&!['lobby','done','empty'].includes(r.phase))
  if(b.op==='resume'){if(r.paused)resumeRoom(r)}
  else if(!r.paused){r.paused=Date.now();r.rev++}
  return
 }
 check(!r.paused,'La partida está en pausa.')
 if(b.op==='join'){
  // El infiltrado reparte papeles al empezar: ahí no se puede entrar tarde.
  check(r.phase==='lobby'||r.phase!=='done'&&r.stage!==8,'Partida en curso')
  const name=String(b.name||'').trim().slice(0,22)
  check(name&&!r.players.some(p=>p.name.toLowerCase()===name.toLowerCase()),'Elige otro nombre')
  const team=b.team===0||b.team===1?b.team:Number(r.players.filter(p=>p.team===0).length>r.players.length/2)
  const p={name,team,key:randomUUID(),id:randomUUID()}
  if(r.phase!=='lobby')p.late=true
  r.players.push(p);r.rev++;return p.key
 }
 if(b.op==='leave'&&r.phase==='lobby'){
  r.players=r.players.filter(p=>p.key!==b.key);r.rev++;return
 }
 const independent=(r.stage===9&&r.phase==='judgeDJ'&&b.op==='voteDJ'&&b.rev===r.extra.g.voteRev)||r.stage===8&&((r.phase==='roles'&&b.op==='seen')||(r.phase==='vote'&&b.op==='vote'))
 const removing=host&&b.op==='remove'&&r.phase!=='lobby'
 check(independent||removing||b.rev===r.rev,'La partida ha cambiado. Vuelve a intentarlo.')
 check(r.phase!=='done')
 if(removing){
  check(r.stage!==8,'En El infiltrado, vuelve a la sala para quitar a alguien.')
  const p=r.players.find(p=>p.id===b.id);check(p&&!p.gone)
  if(p.late)r.players=r.players.filter(x=>x!==p)
  else{
   // Dale al Play necesita dos personas por equipo: quien pincha y quien canta.
   const dj=mode===9||r.program?.includes(9)&&r.stage!==7
   check(r.teams[p.team].filter(x=>!x.gone).length>(dj?2:1),'Su equipo se quedaría sin gente suficiente.')
   p.gone=true
   // Si el turno no ha empezado, el relevo es inmediato.
   if(['ready','bid','select'].includes(r.phase))seat()
  }
  r.rev++;return
 }
 if(lead&&(b.op==='next'&&r.phase==='summary'||b.op==='select'&&r.phase==='select'))seat()
 if(r.stage>=3){r.extra.act(b,host,lead);r.rev++;return}
 if(r.stage===2){
  const a=r.game.a
  if(['void','next'].includes(b.op))check(host||lead&&(b.op==='next'||r.phase==='ready'))
  else check(['bid','pass','go','hit','skip','defer','undo'].includes(b.op)&&(a.reps[a.side].key===b.key||host&&b.op==='undo'),'No eres el portavoz activo.')
  auctionAction(b.op,Number(b.id));return
 }
 if(lead&&r.phase==='lobby'){
  if(host&&b.op==='shuffle'){
   check(r.players.length>0,'La sala está vacía.')
   shuffle(r.players).forEach((p,i)=>p.team=i%2)
  }
  else if(host&&(b.op==='move'||b.op==='remove')){
   const p=r.players.find(p=>p.id===b.id);check(p)
   if(b.op==='move')p.team=1-p.team
   else r.players=r.players.filter(x=>x!==p)
  }else if(b.op==='start'||b.op==='practice'){
   r.teams=[0,1].map(t=>r.players.filter(p=>p.team===t))
   if(mode===9||r.program?.includes(9))check(b.op==='start'&&r.teams.every(a=>a.length>=2),'Dale al Play requiere dos personas por equipo.')
   if(mode===8)check(r.players.length>=3,'Se necesitan tres personas')
   else if(b.op==='practice')check(r.teams.every(a=>a.length===1),'Para el ensayo hace falta un móvil por equipo.')
   else check(r.teams.every(a=>a.length>=2),'Se necesitan dos jugadores por equipo.')
   r.practice=b.op==='practice'
   r.rounds=Math.max(...r.teams.map(t=>t.length))
   r.breakdown=[];r.honours={};r.stage=undefined;r.step=0;r.sum=[0,0];advance(mode===-1?0:mode)
  }else check(false)
 }else if(lead&&b.op==='next'&&r.phase==='summary'){
  r.step+=r.stage===1&&r.duel?2:1
  if(r.step===2*r.rounds){
   r.scores=r.scores.map((n,i)=>n+Math.round(r.sum[i]/r.rounds))
   advance(r.stage+1)
  }else{
   if(!r.stage&&r.step%2===0)r.deck=mimeDeck()
   ready()
  }
 }else if(b.op==='void'&&(host&&r.phase==='play'||lead&&r.phase==='ready')){r.score=0;finish('void')}
 else if(b.op==='undo'){
  // La última tarjeta cierra el turno, así que también se puede deshacer desde el resumen.
  check(r.stage===0&&r.lastMark&&(host||r.active.key===b.key)&&(r.phase==='play'||r.phase==='summary'&&r.reason==='deck'),'No hay nada que deshacer.')
  if(r.phase==='summary'){r.sum[r.side]-=r.score;honour(r.active,-r.score);r.phase='play';r.end=Date.now()+r.ms}
  r.count--;if(r.lastMark==='hit')r.score-=10
  r.lastMark=null
 }
 else{
  check(r.active&&r.active.key===b.key,'Es el turno de otra persona.')
  if(b.op==='go'&&r.phase==='ready'){r.phase='play';r.end=Date.now()+(r.stage===0?90000:30000)}
  else{
   check(r.phase==='play')
   if(r.stage===0){
    check(['hit','skip'].includes(b.op))
    r.lastMark=b.op;if(b.op==='hit')r.score+=10
    if(++r.count===10)finish('deck')
   }else{
    const answer=norm(r.panel[1])
    if(r.solving)check(['solve','passPanel'].includes(b.op))
    if(b.op==='openSolve'){r.solving=true;r.value=0;r.message='';r.end=Date.now()+40000}
    else if(b.op==='spin'&&!r.value&&!r.afterLetter){r.message='';r.value=r.draws[r.used.length]}
    else if(b.op==='letter'&&r.value){
     const c=b.letter
     check(typeof c==='string'&&/^[A-ZÑ]$/.test(c)&&!r.used.includes(c))
     const hits=answer.split(c).length-1
     r.used+=c;r.score=Math.min(70,r.score+hits*r.value);r.value=0
     r.message=c+' · '+hits+' apariciones'
     if([...answer].every(x=>r.used.includes(x))){r.score=100;finish('complete')}
     else if(r.duel){r.afterLetter=true;r.duel[r.side]=r.score;r.idle=0}
    }else if(b.op==='passPanel'&&(r.afterLetter||r.solving)){
     passPanel(r.message)
    }else if(b.op==='solve'){

     const guess=norm(String(b.guess||'').slice(0,120));check(guess,'Escribe una solución')
     const right=solves(guess,answer)
     r.guess=String(b.guess).trim().slice(0,120)
     if(right)r.score=100
     if(r.duel&&!right)passPanel('Solución incorrecta · cambia el turno')
     else finish(right?'solved':'wrong')
    }else check(false)
   }
  }
 }
 r.rev++
}
function turnReview(r){
 const g=r.extra?.g
 const entry=(question,solution)=>({side:r.side,question,solution})
 if(r.stage===0)return r.deck.slice(10*(r.step%2),10*(r.step%2)+Math.min(10,r.count+Number(r.reason==='timeout'&&r.count<10))).map((w,j)=>entry('Gesto '+(j+1),w))
 if(r.stage===1)return [{...entry(r.panel[0],r.panel[1]),...(r.guess?{selected:r.guess,correct:r.reason==='solved'}:{})}]
 if(r.stage===3)return [{question:g.item.title,solution:g.item.grams+' g',estimates:g.est.slice()}]
 const rows=g.log.map(x=>({...entry(x.question,x.solution),selected:typeof x.selected==='string'?x.selected.slice(0,120):x.selected,correct:x.correct}))
 if(g.reason==='Tiempo agotado'&&g.q&&g.answer&&g.log[g.log.length-1]?.question!==g.q)rows.push({...entry(g.q,g.answer),timeout:true})
 return rows
}
function view(host,key,code){
 const v=projectView(host,key,code),r=room
 const me=r.players.find(p=>p.key===key)
 if(me&&!['lobby','done','empty','paused'].includes(v.phase)){
  if(me.late)v.late=true
  else v.next=turnsAway(me)
 }
 if(r.stage===0&&r.lastMark&&(v.phase==='play'||v.phase==='summary'&&r.reason==='deck'))v.canUndo=true
 if(v.stage!=null&&v.stage!==2&&v.stage<8&&v.phase!=='done'){
  const ledger=v.stage<2?r:r.extra.g
  const base=v.stage<2?r.scores:ledger.base
  if(ledger.sum&&base)v.scores=base.map((n,t)=>n+Math.round(ledger.sum[t]/(v.stage===7?1:ledger.rounds)))
 }
 if(v.phase!=='summary'||v.stage==null||v.stage===9)return v
 const i=v.stage,g=i<3?r:r.extra.g
 if(i===2){
  v.recap=r.game.a.list.map((solution,j)=>({side:v.side,question:'Palabra '+(j+1),solution}))
 }else if(i===1&&r.duel){
  v.recap=turnReview(r)
 }else if((i<3?r.step:g.turn)%2){
  v.recap=[...(i===3?[]:g.firstReview||[]),...turnReview(r)]
 }else{
  delete v.solution
  if(v.log)v.log=[]
 }
 if(v.recap&&!v.tie){
  // Round scores and their actual contribution after cumulative rounding.
  const second=i===2?null:r.side
  const points=i===2?v.wins.map((n,t)=>t===v.winner?Math.round(n*100/v.rounds)-Math.round((n-1)*100/v.rounds):0)
   :i===1&&r.duel?r.duel.slice():i===3?v.points:[0,1].map(t=>t===second?v.score:g.firstScore)
  if(points.every(Number.isFinite)){
   const winner=i===2?v.winner:points[0]===points[1]?null:Number(points[1]>points[0])
   const credit=i<=1||i>=3&&i<=6?points.map((p,t)=>Math.round(g.sum[t]/g.rounds)-Math.round((g.sum[t]-p)/g.rounds)):points
   v.roundResult={winner,points,credit}
  }
 }
 return v
}
function projectView(host,key,code){
 const r=room,p=r.players.find(p=>p.key===key)
 if(!host&&!p&&code!==r.code)return {phase:'entry'}
 const v={host,lead:leads(host,key),mode,practice:!!r.practice,code:r.code,rev:r.rev,phase:r.phase,me:p?.name,names:r.names,scores:r.scores}
 if(r.phase==='empty')return {...v,stage:r.stage,storage:r.storage}
 if(r.paused)return {...v,phase:'paused',stage:r.stage}
 if(mode===-1)v.program=r.program
 if(host&&r.phase==='lobby')v.ips=addresses()
 if(!host&&!p)return {...v,open:r.stage!==8}
 v.players=r.players.map(({name,id,team,portrait,gone})=>({name,id,team,...(portrait?{photo:portrait.id}:{}),...(gone?{gone}:{})}))
 if(r.phase==='done')return Object.assign(v,{winner:r.winner,decider:r.decider,spy:r.spyResult,breakdown:r.breakdown,honours:honours(r),metrics:r.stage===7?r.extra.g.metrics:undefined})
 if(r.phase==='lobby')return v
 if(r.stage>=3)return r.extra.project(v,p)
 if(r.stage===2){
  const a=r.game.a
  v.mark=a.lastMark
  Object.assign(v,r.game.snapshot(),{stage:2,reps:a.reps.map(x=>x.name),active:a.reps[a.side].name,mine:p===a.reps[a.side]})
  if(r.phase==='bid'&&a.reps.includes(p))v.list=a.list
  if(r.phase==='play'&&v.mine)v.word=a.list[a.queue[0]]
  return v
 }
 if(r.stage===1)Object.assign(v,{opens:true,solving:!!r.solving,reps:r.teams.map(t=>t[Math.floor(r.step/2)%t.length].name)})
 Object.assign(v,{seconds:r.stage===0?90:r.solving?40:30,mark:r.lastMark,stage:r.stage,active:r.active.name,mine:p===r.active,side:r.side,score:r.score,round:1+Math.floor(r.step/2),rounds:r.rounds})
 if(r.phase==='play'){
  v.ms=Math.max(0,r.end-Date.now());v.left=Math.ceil(v.ms/1000)
  if(!r.stage&&v.mine)v.word=r.deck[10*(r.step%2)+r.count]
  if(r.stage)Object.assign(v,{afterLetter:!!r.afterLetter,duel:r.duel?.slice(),topic:r.panel[0],mask:[...r.panel[1]].map(c=>c===' '||r.used.includes(norm(c))?c:'_').join(''),used:r.used,value:r.value,message:r.message})
 }
 if(r.phase==='summary')Object.assign(v,{reason:r.reason,ms:r.ms})
 if(r.phase==='summary'&&r.stage)v.solution=r.panel[1]
 return v
}

return {action,expire,view,room}
}
if(typeof module!=='undefined'){module.exports=createEngine;createEngine.resume=resumeRoom}
