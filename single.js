(()=>{
// Cada fila contiene un tema de Mímica. Una tarjeta por tema y equipo.
const mimeGroups=[
 // Movimiento
 'Escalar|Correr|Andar|Saltar|Gatear|Arrastrarse|Rodar|Cojear|Agacharse|Estirarse|Subir escaleras|Bajar escaleras|A la pata coja|Caminar de puntillas|Dar una voltereta|Dar una patada|Dar un puñetazo|Hacer el pino|Dar una vuelta|Tropezar|Resbalar|Caerse|Levantarse|Sentarse|Tumbarse|Arrodillarse|Esconderse|Huir|Perseguir|Empujar|Tirar de una cuerda|Levantar peso|Cargar un saco|Arrastrar una maleta|Coger en brazos|Llevar a caballito|Lanzar|Atrapar|Esquivar|Agitar|Girar|Aplastar|Apretar|Romper|Doblar|Estirar una goma|Enrollar|Enroscar|Desatar|Pisar|Patalear|Marchar|Desfilar|Deslizarse|Balancearse|Tambalearse|Andar de rodillas|Cruzar la calle|Andar hacia atrás|Bailar|Nadar|Volar|Flotar|Bucear|Remar|Pedalear|Cavar|Golpear|Acariciar|Rascarse|Frotarse las manos|Abrazarse|Darse la mano|Chocar los cinco|Hacer una reverencia|Aplaudir|Señalar|Saludar|Despedirse|Agacharse para pasar|Saltar una valla|Hacer equilibrio|Colgarse de una barra|Saltar un charco|Cuerda floja|Hacer la rueda|Abrirse de piernas|Dar codazos|Andar de lado|Girar la cabeza|Encoger los hombros|Cruzar los brazos|Cruzar las piernas|Ponerse firme|Saltar hacia atrás|Hacer una zancada|Hacer una sentadilla|Tirarse de cabeza|Arrastrar una silla|Hacer la ola|Pisar un chicle|Empujar un carrito|Trepar por una cuerda|Pasar por debajo|Caminar sobre brasas|Rebotar|Subir una cuesta|Agarrarse a una barandilla|Arrastrar los pies|Girar sobre uno mismo|Caminar con tacones|Perder el equilibrio'.split('|'),
 // Gestos y sensaciones
 'Reír|Llorar|Bostezar|Estornudar|Toser|Roncar|Dormir|Despertarse|Suspirar|Temblar|Tener frío|Tener calor|Tener hambre|Tener sed|Tener sueño|Estar cansado|Estar mareado|Estar enfermo|Estar enfadado|Estar triste|Tener miedo|Estar contento|Estar sorprendido|Estar aburrido|Tener vergüenza|Estar nervioso|Estar enamorado|Sentir asco|Estar confundido|Estar preocupado|Pensar|Recordar|Olvidarse|Soñar|Pesadilla|Meditar|Rezar|Pedir perdón|Dar las gracias|Suplicar|Guiñar un ojo|Parpadear|Sacar la lengua|Fruncir el ceño|Levantar una ceja|Poner morritos|Sonreír|Hacer una mueca|Inflar los mofletes|Bizquear|Taparse los ojos|Taparse los oídos|Taparse la nariz|Taparse la boca|Mirar de reojo|Mirar al cielo|Escuchar|Oler|Probar|Espiar|Asentir|Decir que no|Pedir silencio|Pedir ayuda|Mirar la hora|Pedir la cuenta|Pedir que vengan|Mandar un beso|Hacer un corazón|Tener hipo|Aguantar la respiración|Soplar|Silbar|Gritar|Susurrar|Cantar|Hablar por teléfono|Contar con los dedos|Dolor de cabeza|Dolor de muelas|Dolor de barriga|Dolor de espalda|Dolor de garganta|Dolor de oído|Calambre|Picor|Fiebre|Náuseas|Quemarse|Pincharse|Darse un golpe|Torcerse el tobillo|Hacerse cosquillas|Desmayarse|Sudar|Estar empapado|Comer algo picante|Probar algo ácido|Morderse las uñas|Secarse una lágrima|Enviar un mensaje|Cruzar los dedos|Quedarse sin voz|Tener un tic|Contener la risa|Quedarse pasmado|Hacerse el dormido|Disimular|Presumir|Tener celos|Estar orgulloso|Perder la paciencia'.split('|'),
 // Animales
 'Perro|Gato|Ratón|Conejo|Hámster|Tortuga|Pez|Loro|Vaca|Caballo|Burro|Cerdo|Oveja|Cabra|Gallina|Gallo|Pollito|Pato|Ganso|Pavo|Toro|Pavo real|Paloma|Cisne|Flamenco|Avestruz|Pingüino|Águila|Búho|Cigüeña|Pelícano|Buitre|Pájaro carpintero|Colibrí|Gaviota|Murciélago|Pájaro|León|Tigre|Elefante|Jirafa|Mono|Gorila|Cebra|Rinoceronte|Hipopótamo|Cocodrilo|Canguro|Koala|Panda|Oso|Lobo|Zorro|Ardilla|Erizo|Ciervo|Jabalí|Perezoso|Camello|Llama|Castor|Topo|Mapache|Mofeta|Oso hormiguero|Hiena|Guepardo|Serpiente|Lagarto|Camaleón|Rana|Caracol|Gusano|Araña|Escorpión|Ciempiés|Oruga|Mariposa|Abeja|Mosquito|Mosca|Hormiga|Saltamontes|Cucaracha|Pulga|Grillo|Luciérnaga|Tiburón|Delfín|Ballena|Pulpo|Cangrejo|Medusa|Foca|Morsa|Caballito de mar|Estrella de mar|Pez globo|Dinosaurio|Mamut|Unicornio|Dragón|Nutria|Suricata|Armadillo|Puercoespín|Tucán|Piraña|Mantis religiosa|Libélula|Orangután|Langosta'.split('|'),
 // Deportes y juegos
 'Fútbol|Baloncesto|Tenis|Pádel|Bádminton|Ping pong|Béisbol|Balonmano|Voleibol|Rugby|Golf|Bolos|Billar|Dardos|Petanca|Hockey|Waterpolo|Fútbol americano|Tiro con arco|Esgrima|Boxeo|Karate|Judo|Lucha libre|Sumo|Kickboxing|Lucha de brazos|Saltar a la comba|Hacer flexiones|Hacer abdominales|Esquiar|Patinar|Surf|Snowboard|Piragüismo|Vela|Esquí acuático|Pescar|Buceo con bombona|Salto de trampolín|Montar a caballo|Motociclismo|Fórmula uno|Monopatín|Paracaidismo|Puenting|Gimnasia rítmica|Yoga|Salto de altura|Salto de longitud|Salto con pértiga|Lanzar una jabalina|Lanzar un disco|Carrera de relevos|Carrera de vallas|Maratón|Hacer dominadas|Cinta de correr|Hula hoop|Marcar un gol|Parar un penalti|Sacar tarjeta roja|Dar un cabezazo|Sacar de banda|Botar un balón|Encestar|Hacer un mate|Sacar en tenis|Lanzar un frisbi|Levantar una copa|Recibir una medalla|Cruzar la meta|Calentar|Animar a un equipo|Entrenar|Lanzar un penalti|Portero|Pedir tiempo muerto|Escondite|Pilla pilla|Rayuela|Gallinita ciega|Cama elástica|Jugar a las canicas|Volar una cometa|Montar en columpio|Jugar al yoyó|Lanzar una peonza|Ajedrez|Dominó|Jugar a las cartas|Tirar los dados|Hacer un puzle|Jugar a videojuegos|Piedra papel o tijera|Carrera de sacos|Guerra de almohadas|Hacer malabares|Jugar con un globo|Castillo de arena|Soplar pompas|Montar en patinete|Curling|Natación sincronizada|Lanzar un martillo|Parapente|Juego de la silla|Futbolín|Tres en raya|Críquet|Paintball|Barra de equilibrio'.split('|'),
 // En casa
 'Barrer|Fregar el suelo|Pasar la aspiradora|Quitar el polvo|Limpiar cristales|Fregar los platos|Secar los platos|Poner la mesa|Recoger la mesa|Sacar la basura|Hacer la cama|Ahuecar la almohada|Doblar ropa|Tender la ropa|Planchar|Lavar a mano|Poner la lavadora|Escurrir un trapo|Sacudir una alfombra|Colgar una percha|Regar las plantas|Cortar el césped|Podar|Plantar una semilla|Arrancar malas hierbas|Recoger hojas|Cortar flores|Coger fruta|Usar una manguera|Cambiar una maceta|Abrir una puerta|Cerrar con llave|Llamar al timbre|Llamar a la puerta|Abrir una ventana|Correr las cortinas|Encender la luz|Cambiar una bombilla|Enchufar|Cambiar las pilas|Pintar una pared|Clavar un clavo|Serrar madera|Taladrar|Atornillar|Lijar|Medir|Colgar un cuadro|Poner un enchufe|Ducharse|Lavarse las manos|Lavarse los dientes|Peinarse|Afeitarse|Cortarse las uñas|Pintarse las uñas|Maquillarse|Secarse el pelo|Ponerse colonia|Vestirse|Quitarse los zapatos|Atarse los cordones|Abrocharse la camisa|Subir la cremallera|Ponerse un cinturón|Ponerse los calcetines|Anudarse la corbata|Ponerse un sombrero|Ponerse guantes|Cambiar un pañal|Acunar a un bebé|Dar el biberón|Empujar un cochecito|Bañar al perro|Pasear al perro|Alimentar al gato|Alimentar a los peces|Ver la tele|Cambiar de canal|Jugar con el móvil|Leer el periódico|Hacer la maleta|Buscar las llaves|Poner el despertador|Apagar la alarma|Echar la siesta|Coser|Tejer|Enhebrar una aguja|Recortar|Pegar|Envolver un regalo|Hacer un lazo|Encender una vela|Desatascar el váter|Despertar a alguien|Hacer una coleta|Limpiarse los oídos|Sonarse la nariz|Limpiar los zapatos|Colgar un abrigo|Limpiar un espejo|Matar una mosca|Cambiar las sábanas|Montar un mueble|Hacer una mudanza|Arreglar un grifo|Fregar una sartén|Subir una persiana|Depilarse|Ponerse lentillas|Buscar el mando'.split('|'),
 // Comida y cocina
 'Comer|Beber|Masticar|Tragar|Lamer|Morder|Sorber|Escupir|Saborear|Mojar pan|Cortar|Pelar|Rallar|Batir|Amasar|Remover|Exprimir|Triturar|Machacar|Espolvorear|Freír|Cocinar|Hornear|Hervir|Hacer una tortilla|Cascar un huevo|Echar sal|Servir sopa|Colar la pasta|Untar mantequilla|Abrir una lata|Descorchar una botella|Abrir un bote|Llenar un vaso|Brindar|Hacer café|Servir té|Echar hielo|Llevar una bandeja|Soplar la sopa|Pelar un plátano|Cortar una cebolla|Comer espaguetis|Comer con palillos|Comer una mazorca|Comer una sandía|Comer pipas|Cascar nueces|Comer palomitas|Masticar chicle|Helado|Piruleta|Caramelo|Algodón de azúcar|Churros|Dónut|Galleta|Chocolate|Tarta|Magdalena|Hamburguesa|Perrito caliente|Pizza|Bocadillo|Pollo asado|Costillas|Barbacoa|Patatas fritas|Brocheta|Manzana|Naranja|Limón|Piña|Coco|Uvas|Cerezas|Fresa|Pera|Zanahoria|Pepino|Tomate|Lechuga|Champiñón|Ajo|Calabaza|Guindilla|Aceituna|Patata|Tenedor|Cuchara|Cuchillo|Plato|Vaso|Taza|Sartén|Olla|Rodillo|Delantal|Soplar las velas|Decorar una tarta|Beber con pajita|Hacer una ensalada|Flambear|Tirar una caña|Lanzar una crepe|Pelar gambas|Cortar jamón|Chuparse los dedos|Abrir un coco|Moler pimienta|Beber en porrón|Comer un taco'.split('|'),
 // Oficios
 'Médico|Enfermero|Dentista|Cirujano|Veterinario|Farmacéutico|Fisioterapeuta|Óptico|Socorrista|Masajista|Bombero|Policía|Guardia de tráfico|Soldado|Detective|Espía|Ladrón|Guardaespaldas|Vigilante|Cazador|Profesor|Alumno|Director de orquesta|Cantante|Bailarina|Actor|Director de cine|Payaso|Mago|Mimo|Trapecista|Domador|Hombre bala|Forzudo|Titiritero|Estatua viviente|Modelo|Cocinero|Camarero|Panadero|Pastelero|Pizzero|Carnicero|Pescadero|Heladero|Cajero|Repartidor|Peluquero|Barbero|Maquillador|Fotógrafo|Pintor|Escultor|Dibujante|Sastre|Zapatero|Tatuador|Albañil|Carpintero|Fontanero|Electricista|Mecánico|Leñador|Minero|Herrero|Cerrajero|Cristalero|Jardinero|Agricultor|Pastor|Apicultor|Vaquero|Torero|Pescador|Marinero|Piloto|Azafata|Astronauta|Taxista|Camionero|Maquinista|Cartero|Barrendero|Basurero|Conductor de autobús|Árbitro|Entrenador|Futbolista|Jinete|Ciclista|Boxeador|Periodista|Presentador del tiempo|Juez|Cura|DJ|Locutor de radio|Cámara de televisión|Bibliotecario|Científico|Arqueólogo|Acróbata|Relojero|Alfarero|Florista|Político|Abogado|Programador|Influencer|Limpiabotas|Controlador aéreo|Comadrona'.split('|'),
 // Objetos
 'Paraguas|Bastón|Gafas|Prismáticos|Lupa|Telescopio|Microscopio|Espejo|Linterna|Reloj|Teléfono|Cámara de fotos|Auriculares|Micrófono|Ordenador|Teclado|Impresora|Mando a distancia|Ventilador|Secador|Plancha|Lavadora|Aspiradora|Nevera|Microondas|Horno|Tostadora|Batidora|Silla|Sofá|Mesa|Cama|Litera|Hamaca|Mecedora|Armario|Cepillo de dientes|Pasta de dientes|Jabón|Champú|Peine|Toalla|Papel higiénico|Bañera|Esponja|Perfume|Martillo|Serrucho|Destornillador|Taladro|Hacha|Pala|Pico|Carretilla|Escoba|Fregona|Mochila|Cartera|Maleta|Llave|Candado|Tijeras|Bolígrafo|Libro|Abanico|Sombrero|Gorra|Bufanda|Corbata|Guante|Calcetín|Bota|Zapato de tacón|Cinturón|Pajarita|Anillo|Pendiente|Collar|Pulsera|Corona|Casco|Máscara|Parche en el ojo|Peluca|Chupete|Espada|Escudo|Arco y flecha|Varita mágica|Pelota|Muñeca|Peluche|Marioneta|Pistola de agua|Despertador|Campana|Silbato|Extintor|Globo|Muletas|Silla de ruedas|Lazo|Grapadora|Cinta métrica|Termómetro|Jeringuilla|Calculadora|Sacacorchos|Cafetera|Brújula|Globo terráqueo|Hucha'.split('|'),
 // Viajes y aventuras
 'Conducir|Aparcar|Abrocharse el cinturón|Cambiar de marcha|Frenar|Tocar el claxon|Echar gasolina|Cambiar una rueda|Lavar el coche|Hacer autostop|Bicicleta|Moto|Coche|Camión|Tractor|Autobús|Ambulancia|Coche de carreras|Grúa|Excavadora|Avión|Helicóptero|Cohete|Tren|Barco|Submarino|Velero|Lancha|Globo aerostático|Trineo|Despegar|Aterrizar|Sacar un billete|Arrancar un motor|Pedir un taxi|Hacer una foto|Hacerse un selfi|Mirar un mapa|Acampar|Encender una hoguera|Cortar leña|Saco de dormir|Hacer senderismo|Cruzar un puente|Explorar una cueva|Mirar las estrellas|Tomar el sol|Ponerse crema|Abrir una sombrilla|Inflar una colchoneta|Ponerse unas aletas|Bañarse en el mar|Saltar olas|Recoger conchas|Enterrarse en la arena|Sacudirse la arena|Muñeco de nieve|Bola de nieve|Ángel de nieve|Patinar sobre hielo|Limpiar la nieve|Abrigarse|Caminar contra el viento|Montaña rusa|Noria|Tiovivo|Coches de choque|Tobogán|Parque acuático|Túnel de lavado|Ascensor|Escalera mecánica|Puerta giratoria|Pirata|Buscar un tesoro|Abrir un cofre|Echar el ancla|Hacer un nudo|Lanzar un salvavidas|Mirar por un catalejo|Izar una bandera|Tornado|Terremoto|Volcán|Lluvia|Viento|Tormenta|Rayo|Arcoíris|Ola|Sol|Nieve|Luna|Estrella fugaz|Cascada|Montaña|Árbol|Flor|Arena movediza|Huellas|Semáforo|Cruzar un río|Teleférico|Perder el tren|Pasar la aduana|Facturar la maleta|Rafting|Montar en camello|Montar en góndola|Eclipse|Avalancha|Perderse en el bosque'.split('|'),
 // Fiesta y espectáculo
 'Tocar la guitarra|Tocar el piano|Tocar la flauta|Tocar el violín|Tocar la batería|Tocar la trompeta|Tocar el acordeón|Tocar el arpa|Tocar el tambor|Tocar los platillos|Tocar las maracas|Tocar las castañuelas|Tocar la pandereta|Tocar el triángulo|Tocar la armónica|Tocar el saxofón|Tocar la gaita|Tocar el trombón|Tocar el xilófono|Dirigir una orquesta|Ballet|Bailar flamenco|Tango|Vals|Salsa|Baile del robot|Baile del vientre|Breakdance|Claqué|Conga|Karaoke|Concierto|Ópera|Rock|Rap|Discoteca|Baile en pareja|Firmar un autógrafo|Cumpleaños|Boda|Bautizo|Graduación|Navidad|Nochevieja|Halloween|Carnaval|Fiesta de disfraces|Desfile de moda|Abrir un regalo|Inflar un globo|Lanzar confeti|Romper una piñata|Comer las uvas|Árbol de Navidad|Lanzar el ramo|Pedir matrimonio|Cortar la tarta|Rey|Reina|Princesa|Caballero|Bruja|Hada|Gigante|Duende|Sirena|Genio de la lámpara|Fantasma|Vampiro|Zombi|Momia|Hombre lobo|Monstruo|Esqueleto|Extraterrestre|Robot|Superhéroe|Ninja|Samurái|Vikingo|Gladiador|Faraón|Ángel|Diablo|Papá Noel|Cupido|Bebé|Hacer magia|Chistera|Lanzar un hechizo|Montar en escoba|Espiar por una cerradura|Abrir una caja fuerte|Escapar de una cárcel|Ponerse una capa|Desenvainar una espada|Encender una bengala|Fuegos artificiales|Ponerse un disfraz|Rodar una película|Subir el telón|Tocar una campana|Frankenstein|King Kong|Spiderman|Tarzán|Reyes Magos|Tocar el ukelele|Bailar sevillanas|Reguetón|Echar las cartas|Truco de cartas'.split('|')
]
const words=mimeGroups.flat()
const panels=[
['En la cocina','UNA PIZZA SIN QUESO'],['Viajes','BILLETE DE IDA Y VUELTA'],['Deporte','GOL EN EL ÚLTIMO MINUTO'],['En casa','EL MANDO DEL TELEVISOR'],['Naturaleza','LLUVIA DE ESTRELLAS'],['Música','CONCIERTO AL AIRE LIBRE'],['Ciudad','EL ÚLTIMO AUTOBÚS'],['De vacaciones','CASTILLO DE ARENA'],['Animales','UN GATO EN EL TEJADO'],['Tecnología','BATERÍA BAJA'],['En el cine','PALOMITAS CON SAL'],['En la mesa','TORTILLA DE PATATAS'],['Tiempo libre','TARDE DE DOMINGO'],['En el estadio','TANDA DE PENALTIS'],['De paseo','LA PLAZA MAYOR'],['En el campo','CAMINO DE MONTAÑA'],['En el mar','BARCO DE VELA'],['De fiesta','BAILE DE DISFRACES'],['Astronomía','ECLIPSE DE LUNA'],['En el taller','RUEDA DE REPUESTO'],['En el jardín','MARIPOSA DE COLORES'],['Invierno','MUÑECO DE NIEVE'],['En el colegio','LÁPICES DE COLORES'],['En el mercado','ZUMO DE NARANJA']]
panels.push(...`En la playa|UNA SOMBRILLA DE RAYAS
En el aeropuerto|EL EQUIPAJE DE MANO
En la biblioteca|SILENCIO POR FAVOR
En el circo|LA CUERDA FLOJA
En el teatro|SE LEVANTA EL TELÓN
En la piscina|SALTO DE CABEZA
Fiestas|LA NOCHE DE SAN JUAN
En el desierto|UN OASIS ENTRE DUNAS
En la montaña|LA CIMA DEL MUNDO
En el zoo|EL REY DE LA SELVA
En la radio|LA CANCIÓN DEL VERANO
Misterio|HUELLAS EN LA NIEVE
En la granja|EL CANTO DEL GALLO
En el museo|UN CUADRO SIN FIRMA
En el desayuno|CAFÉ CON TOSTADAS
En la carretera|CURVA A LA DERECHA
En el parque|COLUMPIOS DE MADERA
En el puerto|BARCOS DE PESCA
En la mochila|LA LIBRETA DE DIBUJO
En el salón|EL SOFÁ DE CUERO
En el bosque|UN SENDERO ESCONDIDO
En la fiesta|UNA TARTA DE CUMPLEAÑOS
En la estación|TREN DE ALTA VELOCIDAD
En el colegio mayor|UNA HABITACIÓN DOBLE`.split('\n').map(x=>x.split('|')))

for(const p of [["Astronomía","LLUVIA DE ESTRELLAS"],["Astronomía","UN ECLIPSE DE LUNA"],["Teatro","SE LEVANTA EL TELÓN"],["Teatro","ENSAYO GENERAL"],["Videojuegos","PARTIDA GUARDADA"],["Videojuegos","EL JEFE FINAL"],["Mitología","EL TALÓN DE AQUILES"],["Mitología","LA CAJA DE PANDORA"],["Costura","ENHEBRAR LA AGUJA"],["Costura","UN BOTÓN SUELTO"],["Fotografía","UN ÁLBUM DE RECUERDOS"],["Fotografía","A CONTRALUZ"],["En el huerto","TOMATES DE TEMPORADA"],["En el huerto","RIEGO POR GOTEO"],["Misterio","HUELLAS EN LA NIEVE"],["Misterio","EL SOSPECHOSO PRINCIPAL"],["En la montaña","EL REFUGIO DE MADERA"],["En la montaña","LA CIMA DEL MUNDO"],["En el circo","LA CUERDA FLOJA"],["En el circo","EL HOMBRE BALA"],["Fiestas","LAS DOCE UVAS"],["Fiestas","UN BAILE DE MÁSCARAS"],["En el puerto","LEVANTAR EL ANCLA"],["En el puerto","VIENTO EN POPA"],["En el taller","LA RUEDA DE REPUESTO"],["En el taller","CAMBIO DE ACEITE"],["Baile","UN PASO DE SALSA"],["Baile","ZAPATOS DE CLAQUÉ"],["En la radio","EN RIGUROSO DIRECTO"],["En la radio","SUBE EL VOLUMEN"],["Ciencia ficción","VIAJE EN EL TIEMPO"],["Ciencia ficción","UNA NAVE ESPACIAL"],["En el museo","UNA OBRA MAESTRA"],["En el museo","LA SALA DE ESCULTURAS"],["En el laboratorio","UN TUBO DE ENSAYO"],["En el laboratorio","BAJO EL MICROSCOPIO"],["En la feria","UNA VUELTA EN LA NORIA"],["En la feria","ALGODÓN DE AZÚCAR"],["En el gimnasio","SALTAR A LA COMBA"],["En el gimnasio","UNA SERIE DE PESAS"]])if(!panels.some(x=>x[1]===p[1]))panels.push(p)
panels.push(['Arqueología','EL SECRETO DEL SARCÓFAGO'])
for(const [theme,starts,ends] of [
 ['Sucesos','UN TESORO|UNA MALETA|UN MENSAJE|UN MAPA|UNA HUELLA|UN DIAMANTE|UNA LLAVE|UNA FOTO','EN EL DESVÁN|EN EL JARDÍN|BAJO LA CAMA|EN EL ASCENSOR|EN LA PLAYA|EN EL TREN|EN EL SÓTANO|ENTRE LAS ROCAS'],
 ['Escapadas','UN FIN DE SEMANA|TRES DÍAS|UNA AVENTURA|UNA CENA|UNA EXCURSIÓN|UNA BODA|UNA NOCHE|UN CONCIERTO','EN PARÍS|EN ROMA|EN LA SIERRA|EN MÁLAGA|EN UN CASTILLO|EN EL DESIERTO|EN UN BARCO|EN UNA ISLA'],
 ['Menú del día','ARROZ|PASTA|PIZZA|ENSALADA|TORTILLA|LASAÑA|POLLO|CREPES','CON CHAMPIÑONES|CON QUESO|CON TOMATE|CON ESPINACAS|CON PIMIENTOS|CON JAMÓN|CON VERDURAS|CON SALMÓN'],
 ['Cartelera imaginaria','EL ÚLTIMO VIAJE|LA VENGANZA|EL REGRESO|EL DIARIO|LA LEYENDA|EL SECRETO|LA SOMBRA|EL DESTINO','DEL PIRATA|DE LA REINA|DEL DRAGÓN|DEL DETECTIVE|DEL MAGO|DE LA ESFINGE|DEL CAPITÁN|DE LA BRUJA']
])for(const a of starts.split('|'))for(const b of ends.split('|'))panels.push([theme,a+' '+b])
panels.push(...[["En un concierto","EL GUITARRISTA SALUDA AL PÚBLICO"],["En un concierto","EL GUITARRISTA PIERDE EL COMPÁS"],["En un concierto","EL GUITARRISTA SALE A ESCENA"],["En un concierto","EL GUITARRISTA ENSAYA A SOLAS"],["En un concierto","EL GUITARRISTA SE OLVIDA DEL BIS"],["En un concierto","EL GUITARRISTA ROMPE EL SILENCIO"],["En un concierto","LA CANTANTE SALUDA AL PÚBLICO"],["En un concierto","LA CANTANTE PIERDE EL COMPÁS"],["En un concierto","LA CANTANTE SALE A ESCENA"],["En un concierto","LA CANTANTE ENSAYA A SOLAS"],["En un concierto","LA CANTANTE SE OLVIDA DEL BIS"],["En un concierto","LA CANTANTE ROMPE EL SILENCIO"],["En un concierto","EL BATERÍA SALUDA AL PÚBLICO"],["En un concierto","EL BATERÍA PIERDE EL COMPÁS"],["En un concierto","EL BATERÍA SALE A ESCENA"],["En un concierto","EL BATERÍA ENSAYA A SOLAS"],["En un concierto","EL BATERÍA SE OLVIDA DEL BIS"],["En un concierto","EL BATERÍA ROMPE EL SILENCIO"],["En un concierto","EL PIANISTA SALUDA AL PÚBLICO"],["En un concierto","EL PIANISTA PIERDE EL COMPÁS"],["En un concierto","EL PIANISTA SALE A ESCENA"],["En un concierto","EL PIANISTA ENSAYA A SOLAS"],["En un concierto","EL PIANISTA SE OLVIDA DEL BIS"],["En un concierto","EL PIANISTA ROMPE EL SILENCIO"],["En un concierto","LA SOLISTA SALUDA AL PÚBLICO"],["En un concierto","LA SOLISTA PIERDE EL COMPÁS"],["En un concierto","LA SOLISTA SALE A ESCENA"],["En un concierto","LA SOLISTA ENSAYA A SOLAS"],["En un concierto","LA SOLISTA SE OLVIDA DEL BIS"],["En un concierto","LA SOLISTA ROMPE EL SILENCIO"],["En un concierto","EL VIOLINISTA SALUDA AL PÚBLICO"],["En un concierto","EL VIOLINISTA PIERDE EL COMPÁS"],["En un concierto","EL VIOLINISTA SALE A ESCENA"],["En un concierto","EL VIOLINISTA ENSAYA A SOLAS"],["En un concierto","EL VIOLINISTA SE OLVIDA DEL BIS"],["En un concierto","EL VIOLINISTA ROMPE EL SILENCIO"],["En la empresa","LA DIRECTORA PIDE VACACIONES"],["En la empresa","LA DIRECTORA CONVOCA UNA REUNIÓN"],["En la empresa","LA DIRECTORA MANDA UN CORREO"],["En la empresa","LA DIRECTORA PIERDE LAS LLAVES"],["En la empresa","LA DIRECTORA SE TOMA UN CAFÉ"],["En la empresa","LA DIRECTORA LLEGA TARDE"],["En la empresa","EL SECRETARIO PIDE VACACIONES"],["En la empresa","EL SECRETARIO CONVOCA UNA REUNIÓN"],["En la empresa","EL SECRETARIO MANDA UN CORREO"],["En la empresa","EL SECRETARIO PIERDE LAS LLAVES"],["En la empresa","EL SECRETARIO SE TOMA UN CAFÉ"],["En la empresa","EL SECRETARIO LLEGA TARDE"],["En la empresa","EL JEFE PIDE VACACIONES"],["En la empresa","EL JEFE CONVOCA UNA REUNIÓN"],["En la empresa","EL JEFE MANDA UN CORREO"],["En la empresa","EL JEFE PIERDE LAS LLAVES"],["En la empresa","EL JEFE SE TOMA UN CAFÉ"],["En la empresa","EL JEFE LLEGA TARDE"],["En la empresa","LA BECARIA PIDE VACACIONES"],["En la empresa","LA BECARIA CONVOCA UNA REUNIÓN"],["En la empresa","LA BECARIA MANDA UN CORREO"],["En la empresa","LA BECARIA PIERDE LAS LLAVES"],["En la empresa","LA BECARIA SE TOMA UN CAFÉ"],["En la empresa","LA BECARIA LLEGA TARDE"],["En la empresa","LA CONTABLE PIDE VACACIONES"],["En la empresa","LA CONTABLE CONVOCA UNA REUNIÓN"],["En la empresa","LA CONTABLE MANDA UN CORREO"],["En la empresa","LA CONTABLE PIERDE LAS LLAVES"],["En la empresa","LA CONTABLE SE TOMA UN CAFÉ"],["En la empresa","LA CONTABLE LLEGA TARDE"],["En la empresa","EL COMERCIAL PIDE VACACIONES"],["En la empresa","EL COMERCIAL CONVOCA UNA REUNIÓN"],["En la empresa","EL COMERCIAL MANDA UN CORREO"],["En la empresa","EL COMERCIAL PIERDE LAS LLAVES"],["En la empresa","EL COMERCIAL SE TOMA UN CAFÉ"],["En la empresa","EL COMERCIAL LLEGA TARDE"],["En el colegio","EL PROFESOR BORRA LA PIZARRA"],["En el colegio","EL PROFESOR ABRE EL LIBRO"],["En el colegio","EL PROFESOR CIERRA LA VENTANA"],["En el colegio","EL PROFESOR SALE AL PATIO"],["En el colegio","EL PROFESOR ENTRA EN CLASE"],["En el colegio","EL PROFESOR ESCRIBE UNA NOTA"],["En el colegio","LA DELEGADA BORRA LA PIZARRA"],["En el colegio","LA DELEGADA ABRE EL LIBRO"],["En el colegio","LA DELEGADA CIERRA LA VENTANA"],["En el colegio","LA DELEGADA SALE AL PATIO"],["En el colegio","LA DELEGADA ENTRA EN CLASE"],["En el colegio","LA DELEGADA ESCRIBE UNA NOTA"],["En el colegio","EL ALUMNO BORRA LA PIZARRA"],["En el colegio","EL ALUMNO ABRE EL LIBRO"],["En el colegio","EL ALUMNO CIERRA LA VENTANA"],["En el colegio","EL ALUMNO SALE AL PATIO"],["En el colegio","EL ALUMNO ENTRA EN CLASE"],["En el colegio","EL ALUMNO ESCRIBE UNA NOTA"],["En el colegio","LA TUTORA BORRA LA PIZARRA"],["En el colegio","LA TUTORA ABRE EL LIBRO"],["En el colegio","LA TUTORA CIERRA LA VENTANA"],["En el colegio","LA TUTORA SALE AL PATIO"],["En el colegio","LA TUTORA ENTRA EN CLASE"],["En el colegio","LA TUTORA ESCRIBE UNA NOTA"],["En el colegio","LA DIRECTORA BORRA LA PIZARRA"],["En el colegio","LA DIRECTORA ABRE EL LIBRO"],["En el colegio","LA DIRECTORA CIERRA LA VENTANA"],["En el colegio","LA DIRECTORA SALE AL PATIO"],["En el colegio","LA DIRECTORA ENTRA EN CLASE"],["En el colegio","LA DIRECTORA ESCRIBE UNA NOTA"],["En el colegio","EL ESTUDIANTE BORRA LA PIZARRA"],["En el colegio","EL ESTUDIANTE ABRE EL LIBRO"],["En el colegio","EL ESTUDIANTE CIERRA LA VENTANA"],["En el colegio","EL ESTUDIANTE SALE AL PATIO"],["En el colegio","EL ESTUDIANTE ENTRA EN CLASE"],["En el colegio","EL ESTUDIANTE ESCRIBE UNA NOTA"],["Animales","UN GATO BAJO LA LLUVIA"],["Animales","UN GATO EN LA COCINA"],["Animales","UN GATO EN EL JARDÍN"],["Animales","UN GATO ENTRE LAS FLORES"],["Animales","UN GATO JUNTO A LA PUERTA"],["Animales","UN GATO EN EL PATIO"],["Animales","UN PERRO BAJO LA LLUVIA"],["Animales","UN PERRO EN LA COCINA"],["Animales","UN PERRO EN EL JARDÍN"],["Animales","UN PERRO ENTRE LAS FLORES"],["Animales","UN PERRO JUNTO A LA PUERTA"],["Animales","UN PERRO EN EL PATIO"],["Animales","UN RATÓN BAJO LA LLUVIA"],["Animales","UN RATÓN EN LA COCINA"],["Animales","UN RATÓN EN EL JARDÍN"],["Animales","UN RATÓN ENTRE LAS FLORES"],["Animales","UN RATÓN JUNTO A LA PUERTA"],["Animales","UN RATÓN EN EL PATIO"],["Animales","UN CONEJO BAJO LA LLUVIA"],["Animales","UN CONEJO EN LA COCINA"],["Animales","UN CONEJO EN EL JARDÍN"],["Animales","UN CONEJO ENTRE LAS FLORES"],["Animales","UN CONEJO JUNTO A LA PUERTA"],["Animales","UN CONEJO EN EL PATIO"],["Animales","UN ERIZO BAJO LA LLUVIA"],["Animales","UN ERIZO EN LA COCINA"],["Animales","UN ERIZO EN EL JARDÍN"],["Animales","UN ERIZO ENTRE LAS FLORES"],["Animales","UN ERIZO JUNTO A LA PUERTA"],["Animales","UN ERIZO EN EL PATIO"],["Animales","UN PATO BAJO LA LLUVIA"],["Animales","UN PATO EN LA COCINA"],["Animales","UN PATO EN EL JARDÍN"],["Animales","UN PATO ENTRE LAS FLORES"],["Animales","UN PATO JUNTO A LA PUERTA"],["Animales","UN PATO EN EL PATIO"],["En el campo","RECOGER TOMATES AL AMANECER"],["En el campo","RECOGER TOMATES ANTES DE COMER"],["En el campo","RECOGER TOMATES POR LA MAÑANA"],["En el campo","RECOGER TOMATES AL ATARDECER"],["En el campo","RECOGER TOMATES EN PRIMAVERA"],["En el campo","RECOGER TOMATES CADA TEMPORADA"],["En el campo","REGAR EL HUERTO AL AMANECER"],["En el campo","REGAR EL HUERTO ANTES DE COMER"],["En el campo","REGAR EL HUERTO POR LA MAÑANA"],["En el campo","REGAR EL HUERTO AL ATARDECER"],["En el campo","REGAR EL HUERTO EN PRIMAVERA"],["En el campo","REGAR EL HUERTO CADA TEMPORADA"],["En el campo","PODAR LOS ÁRBOLES AL AMANECER"],["En el campo","PODAR LOS ÁRBOLES ANTES DE COMER"],["En el campo","PODAR LOS ÁRBOLES POR LA MAÑANA"],["En el campo","PODAR LOS ÁRBOLES AL ATARDECER"],["En el campo","PODAR LOS ÁRBOLES EN PRIMAVERA"],["En el campo","PODAR LOS ÁRBOLES CADA TEMPORADA"],["En el campo","PLANTAR LECHUGAS AL AMANECER"],["En el campo","PLANTAR LECHUGAS ANTES DE COMER"],["En el campo","PLANTAR LECHUGAS POR LA MAÑANA"],["En el campo","PLANTAR LECHUGAS AL ATARDECER"],["En el campo","PLANTAR LECHUGAS EN PRIMAVERA"],["En el campo","PLANTAR LECHUGAS CADA TEMPORADA"],["En el campo","COGER CIRUELAS AL AMANECER"],["En el campo","COGER CIRUELAS ANTES DE COMER"],["En el campo","COGER CIRUELAS POR LA MAÑANA"],["En el campo","COGER CIRUELAS AL ATARDECER"],["En el campo","COGER CIRUELAS EN PRIMAVERA"],["En el campo","COGER CIRUELAS CADA TEMPORADA"],["En el campo","SEMBRAR TRIGO AL AMANECER"],["En el campo","SEMBRAR TRIGO ANTES DE COMER"],["En el campo","SEMBRAR TRIGO POR LA MAÑANA"],["En el campo","SEMBRAR TRIGO AL ATARDECER"],["En el campo","SEMBRAR TRIGO EN PRIMAVERA"],["En el campo","SEMBRAR TRIGO CADA TEMPORADA"],["En el restaurante","UNA MESA PARA DOS"],["En el restaurante","UNA MESA PARA COMPARTIR"],["En el restaurante","UNA MESA PARA EL DOMINGO"],["En el restaurante","UNA MESA PARA TODA LA FAMILIA"],["En el restaurante","UNA MESA CON VISTAS AL MAR"],["En el restaurante","UNA MESA PARA ESTA NOCHE"],["En el restaurante","UNA COMIDA PARA DOS"],["En el restaurante","UNA COMIDA PARA COMPARTIR"],["En el restaurante","UNA COMIDA PARA EL DOMINGO"],["En el restaurante","UNA COMIDA PARA TODA LA FAMILIA"],["En el restaurante","UNA COMIDA CON VISTAS AL MAR"],["En el restaurante","UNA COMIDA PARA ESTA NOCHE"],["En el restaurante","UN MENÚ PARA DOS"],["En el restaurante","UN MENÚ PARA COMPARTIR"],["En el restaurante","UN MENÚ PARA EL DOMINGO"],["En el restaurante","UN MENÚ PARA TODA LA FAMILIA"],["En el restaurante","UN MENÚ CON VISTAS AL MAR"],["En el restaurante","UN MENÚ PARA ESTA NOCHE"],["En el restaurante","UNA PAELLA PARA DOS"],["En el restaurante","UNA PAELLA PARA COMPARTIR"],["En el restaurante","UNA PAELLA PARA EL DOMINGO"],["En el restaurante","UNA PAELLA PARA TODA LA FAMILIA"],["En el restaurante","UNA PAELLA CON VISTAS AL MAR"],["En el restaurante","UNA PAELLA PARA ESTA NOCHE"],["En el restaurante","UNA CENA PARA DOS"],["En el restaurante","UNA CENA PARA COMPARTIR"],["En el restaurante","UNA CENA PARA EL DOMINGO"],["En el restaurante","UNA CENA PARA TODA LA FAMILIA"],["En el restaurante","UNA CENA CON VISTAS AL MAR"],["En el restaurante","UNA CENA PARA ESTA NOCHE"],["En el restaurante","UNA MARISCADA PARA DOS"],["En el restaurante","UNA MARISCADA PARA COMPARTIR"],["En el restaurante","UNA MARISCADA PARA EL DOMINGO"],["En el restaurante","UNA MARISCADA PARA TODA LA FAMILIA"],["En el restaurante","UNA MARISCADA CON VISTAS AL MAR"],["En el restaurante","UNA MARISCADA PARA ESTA NOCHE"],["Mundo mágico","UNA BRUJA EN EL BOSQUE"],["Mundo mágico","UNA BRUJA EN LA TORRE"],["Mundo mágico","UNA BRUJA BAJO UN HECHIZO"],["Mundo mágico","UNA BRUJA EN EL CASTILLO"],["Mundo mágico","UNA BRUJA CON UNA VARITA"],["Mundo mágico","UNA BRUJA DE OTRO REINO"],["Mundo mágico","UN DUENDE EN EL BOSQUE"],["Mundo mágico","UN DUENDE EN LA TORRE"],["Mundo mágico","UN DUENDE BAJO UN HECHIZO"],["Mundo mágico","UN DUENDE EN EL CASTILLO"],["Mundo mágico","UN DUENDE CON UNA VARITA"],["Mundo mágico","UN DUENDE DE OTRO REINO"],["Mundo mágico","UN MAGO EN EL BOSQUE"],["Mundo mágico","UN MAGO EN LA TORRE"],["Mundo mágico","UN MAGO BAJO UN HECHIZO"],["Mundo mágico","UN MAGO EN EL CASTILLO"],["Mundo mágico","UN MAGO CON UNA VARITA"],["Mundo mágico","UN MAGO DE OTRO REINO"],["Mundo mágico","UN PRÍNCIPE EN EL BOSQUE"],["Mundo mágico","UN PRÍNCIPE EN LA TORRE"],["Mundo mágico","UN PRÍNCIPE BAJO UN HECHIZO"],["Mundo mágico","UN PRÍNCIPE EN EL CASTILLO"],["Mundo mágico","UN PRÍNCIPE CON UNA VARITA"],["Mundo mágico","UN PRÍNCIPE DE OTRO REINO"],["Mundo mágico","UNA REINA EN EL BOSQUE"],["Mundo mágico","UNA REINA EN LA TORRE"],["Mundo mágico","UNA REINA BAJO UN HECHIZO"],["Mundo mágico","UNA REINA EN EL CASTILLO"],["Mundo mágico","UNA REINA CON UNA VARITA"],["Mundo mágico","UNA REINA DE OTRO REINO"],["Mundo mágico","UN GIGANTE EN EL BOSQUE"],["Mundo mágico","UN GIGANTE EN LA TORRE"],["Mundo mágico","UN GIGANTE BAJO UN HECHIZO"],["Mundo mágico","UN GIGANTE EN EL CASTILLO"],["Mundo mágico","UN GIGANTE CON UNA VARITA"],["Mundo mágico","UN GIGANTE DE OTRO REINO"],["Bajo el agua","UN TIBURÓN CERCA DEL MUELLE"],["Bajo el agua","UN TIBURÓN BAJO EL BARCO"],["Bajo el agua","UN TIBURÓN EN EL OCÉANO"],["Bajo el agua","UN TIBURÓN ENTRE LAS ALGAS"],["Bajo el agua","UN TIBURÓN JUNTO AL ARRECIFE"],["Bajo el agua","UN TIBURÓN EN ALTA MAR"],["Bajo el agua","UNA BALLENA CERCA DEL MUELLE"],["Bajo el agua","UNA BALLENA BAJO EL BARCO"],["Bajo el agua","UNA BALLENA EN EL OCÉANO"],["Bajo el agua","UNA BALLENA ENTRE LAS ALGAS"],["Bajo el agua","UNA BALLENA JUNTO AL ARRECIFE"],["Bajo el agua","UNA BALLENA EN ALTA MAR"],["Bajo el agua","UN DELFÍN CERCA DEL MUELLE"],["Bajo el agua","UN DELFÍN BAJO EL BARCO"],["Bajo el agua","UN DELFÍN EN EL OCÉANO"],["Bajo el agua","UN DELFÍN ENTRE LAS ALGAS"],["Bajo el agua","UN DELFÍN JUNTO AL ARRECIFE"],["Bajo el agua","UN DELFÍN EN ALTA MAR"],["Bajo el agua","UNA TORTUGA CERCA DEL MUELLE"],["Bajo el agua","UNA TORTUGA BAJO EL BARCO"],["Bajo el agua","UNA TORTUGA EN EL OCÉANO"],["Bajo el agua","UNA TORTUGA ENTRE LAS ALGAS"],["Bajo el agua","UNA TORTUGA JUNTO AL ARRECIFE"],["Bajo el agua","UNA TORTUGA EN ALTA MAR"],["Bajo el agua","UNA RAYA CERCA DEL MUELLE"],["Bajo el agua","UNA RAYA BAJO EL BARCO"],["Bajo el agua","UNA RAYA EN EL OCÉANO"],["Bajo el agua","UNA RAYA ENTRE LAS ALGAS"],["Bajo el agua","UNA RAYA JUNTO AL ARRECIFE"],["Bajo el agua","UNA RAYA EN ALTA MAR"],["Bajo el agua","UN PULPO CERCA DEL MUELLE"],["Bajo el agua","UN PULPO BAJO EL BARCO"],["Bajo el agua","UN PULPO EN EL OCÉANO"],["Bajo el agua","UN PULPO ENTRE LAS ALGAS"],["Bajo el agua","UN PULPO JUNTO AL ARRECIFE"],["Bajo el agua","UN PULPO EN ALTA MAR"],["De compras","UNA CAMISA DE LUNARES"],["De compras","UNA CAMISA DE RAYAS"],["De compras","UNA CAMISA DE SEDA"],["De compras","UNA CAMISA DE ALGODÓN"],["De compras","UNA CAMISA DE COLOR VERDE"],["De compras","UNA CAMISA CON BOLSILLOS"],["De compras","UN VESTIDO DE LUNARES"],["De compras","UN VESTIDO DE RAYAS"],["De compras","UN VESTIDO DE SEDA"],["De compras","UN VESTIDO DE ALGODÓN"],["De compras","UN VESTIDO DE COLOR VERDE"],["De compras","UN VESTIDO CON BOLSILLOS"],["De compras","UNA FALDA DE LUNARES"],["De compras","UNA FALDA DE RAYAS"],["De compras","UNA FALDA DE SEDA"],["De compras","UNA FALDA DE ALGODÓN"],["De compras","UNA FALDA DE COLOR VERDE"],["De compras","UNA FALDA CON BOLSILLOS"],["De compras","UN PANTALÓN DE LUNARES"],["De compras","UN PANTALÓN DE RAYAS"],["De compras","UN PANTALÓN DE SEDA"],["De compras","UN PANTALÓN DE ALGODÓN"],["De compras","UN PANTALÓN DE COLOR VERDE"],["De compras","UN PANTALÓN CON BOLSILLOS"],["De compras","UNA CHAQUETA DE LUNARES"],["De compras","UNA CHAQUETA DE RAYAS"],["De compras","UNA CHAQUETA DE SEDA"],["De compras","UNA CHAQUETA DE ALGODÓN"],["De compras","UNA CHAQUETA DE COLOR VERDE"],["De compras","UNA CHAQUETA CON BOLSILLOS"],["De compras","UNA BLUSA DE LUNARES"],["De compras","UNA BLUSA DE RAYAS"],["De compras","UNA BLUSA DE SEDA"],["De compras","UNA BLUSA DE ALGODÓN"],["De compras","UNA BLUSA DE COLOR VERDE"],["De compras","UNA BLUSA CON BOLSILLOS"],["Postres","UNA TARTA DE CHOCOLATE"],["Postres","UNA TARTA DE VAINILLA"],["Postres","UNA TARTA DE FRESA"],["Postres","UNA TARTA DE COCO"],["Postres","UNA TARTA DE LIMÓN"],["Postres","UNA TARTA DE CAFÉ"],["Postres","UN HELADO DE CHOCOLATE"],["Postres","UN HELADO DE VAINILLA"],["Postres","UN HELADO DE FRESA"],["Postres","UN HELADO DE COCO"],["Postres","UN HELADO DE LIMÓN"],["Postres","UN HELADO DE CAFÉ"],["Postres","UN BIZCOCHO DE CHOCOLATE"],["Postres","UN BIZCOCHO DE VAINILLA"],["Postres","UN BIZCOCHO DE FRESA"],["Postres","UN BIZCOCHO DE COCO"],["Postres","UN BIZCOCHO DE LIMÓN"],["Postres","UN BIZCOCHO DE CAFÉ"],["Postres","UNA MOUSSE DE CHOCOLATE"],["Postres","UNA MOUSSE DE VAINILLA"],["Postres","UNA MOUSSE DE FRESA"],["Postres","UNA MOUSSE DE COCO"],["Postres","UNA MOUSSE DE LIMÓN"],["Postres","UNA MOUSSE DE CAFÉ"],["Postres","UNA CREMA DE CHOCOLATE"],["Postres","UNA CREMA DE VAINILLA"],["Postres","UNA CREMA DE FRESA"],["Postres","UNA CREMA DE COCO"],["Postres","UNA CREMA DE LIMÓN"],["Postres","UNA CREMA DE CAFÉ"],["Postres","UN BATIDO DE CHOCOLATE"],["Postres","UN BATIDO DE VAINILLA"],["Postres","UN BATIDO DE FRESA"],["Postres","UN BATIDO DE COCO"],["Postres","UN BATIDO DE LIMÓN"],["Postres","UN BATIDO DE CAFÉ"],["En la playa","UNA SOMBRILLA JUNTO AL MAR"],["En la playa","UNA SOMBRILLA SOBRE LA ARENA"],["En la playa","UNA SOMBRILLA BAJO EL SOL"],["En la playa","UNA SOMBRILLA A LA SOMBRA"],["En la playa","UNA SOMBRILLA DE MUCHOS COLORES"],["En la playa","UNA SOMBRILLA AL LADO DEL BAR"],["En la playa","UNA HAMACA JUNTO AL MAR"],["En la playa","UNA HAMACA SOBRE LA ARENA"],["En la playa","UNA HAMACA BAJO EL SOL"],["En la playa","UNA HAMACA A LA SOMBRA"],["En la playa","UNA HAMACA DE MUCHOS COLORES"],["En la playa","UNA HAMACA AL LADO DEL BAR"],["En la playa","UNA TOALLA JUNTO AL MAR"],["En la playa","UNA TOALLA SOBRE LA ARENA"],["En la playa","UNA TOALLA BAJO EL SOL"],["En la playa","UNA TOALLA A LA SOMBRA"],["En la playa","UNA TOALLA DE MUCHOS COLORES"],["En la playa","UNA TOALLA AL LADO DEL BAR"],["En la playa","UNA PELOTA JUNTO AL MAR"],["En la playa","UNA PELOTA SOBRE LA ARENA"],["En la playa","UNA PELOTA BAJO EL SOL"],["En la playa","UNA PELOTA A LA SOMBRA"],["En la playa","UNA PELOTA DE MUCHOS COLORES"],["En la playa","UNA PELOTA AL LADO DEL BAR"],["En la playa","UNA TABLA JUNTO AL MAR"],["En la playa","UNA TABLA SOBRE LA ARENA"],["En la playa","UNA TABLA BAJO EL SOL"],["En la playa","UNA TABLA A LA SOMBRA"],["En la playa","UNA TABLA DE MUCHOS COLORES"],["En la playa","UNA TABLA AL LADO DEL BAR"],["En la playa","UNA MOCHILA JUNTO AL MAR"],["En la playa","UNA MOCHILA SOBRE LA ARENA"],["En la playa","UNA MOCHILA BAJO EL SOL"],["En la playa","UNA MOCHILA A LA SOMBRA"],["En la playa","UNA MOCHILA DE MUCHOS COLORES"],["En la playa","UNA MOCHILA AL LADO DEL BAR"],["Deporte","ENTRENAR CADA MAÑANA"],["Deporte","ENTRENAR AL MEDIODÍA"],["Deporte","ENTRENAR CON AMIGOS"],["Deporte","ENTRENAR ANTES DE CENAR"],["Deporte","ENTRENAR LOS SÁBADOS"],["Deporte","ENTRENAR EN VACACIONES"],["Deporte","CORRER CADA MAÑANA"],["Deporte","CORRER AL MEDIODÍA"],["Deporte","CORRER CON AMIGOS"],["Deporte","CORRER ANTES DE CENAR"],["Deporte","CORRER LOS SÁBADOS"],["Deporte","CORRER EN VACACIONES"],["Deporte","NADAR CADA MAÑANA"],["Deporte","NADAR AL MEDIODÍA"],["Deporte","NADAR CON AMIGOS"],["Deporte","NADAR ANTES DE CENAR"],["Deporte","NADAR LOS SÁBADOS"],["Deporte","NADAR EN VACACIONES"],["Deporte","HACER YOGA CADA MAÑANA"],["Deporte","HACER YOGA AL MEDIODÍA"],["Deporte","HACER YOGA CON AMIGOS"],["Deporte","HACER YOGA ANTES DE CENAR"],["Deporte","HACER YOGA LOS SÁBADOS"],["Deporte","HACER YOGA EN VACACIONES"],["Deporte","MONTAR EN BICI CADA MAÑANA"],["Deporte","MONTAR EN BICI AL MEDIODÍA"],["Deporte","MONTAR EN BICI CON AMIGOS"],["Deporte","MONTAR EN BICI ANTES DE CENAR"],["Deporte","MONTAR EN BICI LOS SÁBADOS"],["Deporte","MONTAR EN BICI EN VACACIONES"],["Deporte","SALTAR A LA COMBA CADA MAÑANA"],["Deporte","SALTAR A LA COMBA AL MEDIODÍA"],["Deporte","SALTAR A LA COMBA CON AMIGOS"],["Deporte","SALTAR A LA COMBA ANTES DE CENAR"],["Deporte","SALTAR A LA COMBA LOS SÁBADOS"],["Deporte","SALTAR A LA COMBA EN VACACIONES"],["Música","UNA CANCIÓN PARA RECORDAR"],["Música","UNA CANCIÓN DE OTRA ÉPOCA"],["Música","UNA CANCIÓN A DOS VOCES"],["Música","UNA CANCIÓN PARA BAILAR"],["Música","UNA CANCIÓN DE DESPEDIDA"],["Música","UNA CANCIÓN AL PIANO"],["Música","UNA BALADA PARA RECORDAR"],["Música","UNA BALADA DE OTRA ÉPOCA"],["Música","UNA BALADA A DOS VOCES"],["Música","UNA BALADA PARA BAILAR"],["Música","UNA BALADA DE DESPEDIDA"],["Música","UNA BALADA AL PIANO"],["Música","UNA MELODÍA PARA RECORDAR"],["Música","UNA MELODÍA DE OTRA ÉPOCA"],["Música","UNA MELODÍA A DOS VOCES"],["Música","UNA MELODÍA PARA BAILAR"],["Música","UNA MELODÍA DE DESPEDIDA"],["Música","UNA MELODÍA AL PIANO"],["Música","UN VALS PARA RECORDAR"],["Música","UN VALS DE OTRA ÉPOCA"],["Música","UN VALS A DOS VOCES"],["Música","UN VALS PARA BAILAR"],["Música","UN VALS DE DESPEDIDA"],["Música","UN VALS AL PIANO"],["Música","UNA COPLA PARA RECORDAR"],["Música","UNA COPLA DE OTRA ÉPOCA"],["Música","UNA COPLA A DOS VOCES"],["Música","UNA COPLA PARA BAILAR"],["Música","UNA COPLA DE DESPEDIDA"],["Música","UNA COPLA AL PIANO"],["Música","UN TANGO PARA RECORDAR"],["Música","UN TANGO DE OTRA ÉPOCA"],["Música","UN TANGO A DOS VOCES"],["Música","UN TANGO PARA BAILAR"],["Música","UN TANGO DE DESPEDIDA"],["Música","UN TANGO AL PIANO"],["En la carretera","UN TAXI SIN GASOLINA"],["En la carretera","UN TAXI EN EL ARCÉN"],["En la carretera","UN TAXI EN LA AUTOPISTA"],["En la carretera","UN TAXI EN LA ROTONDA"],["En la carretera","UN TAXI BAJO LA NIEBLA"],["En la carretera","UN TAXI EN DOBLE FILA"],["En la carretera","UN CAMIÓN SIN GASOLINA"],["En la carretera","UN CAMIÓN EN EL ARCÉN"],["En la carretera","UN CAMIÓN EN LA AUTOPISTA"],["En la carretera","UN CAMIÓN EN LA ROTONDA"],["En la carretera","UN CAMIÓN BAJO LA NIEBLA"],["En la carretera","UN CAMIÓN EN DOBLE FILA"],["En la carretera","UN AUTOBÚS SIN GASOLINA"],["En la carretera","UN AUTOBÚS EN EL ARCÉN"],["En la carretera","UN AUTOBÚS EN LA AUTOPISTA"],["En la carretera","UN AUTOBÚS EN LA ROTONDA"],["En la carretera","UN AUTOBÚS BAJO LA NIEBLA"],["En la carretera","UN AUTOBÚS EN DOBLE FILA"],["En la carretera","UN COCHE SIN GASOLINA"],["En la carretera","UN COCHE EN EL ARCÉN"],["En la carretera","UN COCHE EN LA AUTOPISTA"],["En la carretera","UN COCHE EN LA ROTONDA"],["En la carretera","UN COCHE BAJO LA NIEBLA"],["En la carretera","UN COCHE EN DOBLE FILA"],["En la carretera","UNA MOTO SIN GASOLINA"],["En la carretera","UNA MOTO EN EL ARCÉN"],["En la carretera","UNA MOTO EN LA AUTOPISTA"],["En la carretera","UNA MOTO EN LA ROTONDA"],["En la carretera","UNA MOTO BAJO LA NIEBLA"],["En la carretera","UNA MOTO EN DOBLE FILA"],["En la carretera","UNA FURGONETA SIN GASOLINA"],["En la carretera","UNA FURGONETA EN EL ARCÉN"],["En la carretera","UNA FURGONETA EN LA AUTOPISTA"],["En la carretera","UNA FURGONETA EN LA ROTONDA"],["En la carretera","UNA FURGONETA BAJO LA NIEBLA"],["En la carretera","UNA FURGONETA EN DOBLE FILA"],["Arte","UN RETRATO EN BLANCO Y NEGRO"],["Arte","UN RETRATO DE COLORES"],["Arte","UN RETRATO DE UN GRAN ARTISTA"],["Arte","UN RETRATO EN EL MUSEO"],["Arte","UN RETRATO EN UNA GALERÍA"],["Arte","UN RETRATO AL ATARDECER"],["Arte","UN PAISAJE EN BLANCO Y NEGRO"],["Arte","UN PAISAJE DE COLORES"],["Arte","UN PAISAJE DE UN GRAN ARTISTA"],["Arte","UN PAISAJE EN EL MUSEO"],["Arte","UN PAISAJE EN UNA GALERÍA"],["Arte","UN PAISAJE AL ATARDECER"],["Arte","UN BODEGÓN EN BLANCO Y NEGRO"],["Arte","UN BODEGÓN DE COLORES"],["Arte","UN BODEGÓN DE UN GRAN ARTISTA"],["Arte","UN BODEGÓN EN EL MUSEO"],["Arte","UN BODEGÓN EN UNA GALERÍA"],["Arte","UN BODEGÓN AL ATARDECER"],["Arte","UN CUADRO EN BLANCO Y NEGRO"],["Arte","UN CUADRO DE COLORES"],["Arte","UN CUADRO DE UN GRAN ARTISTA"],["Arte","UN CUADRO EN EL MUSEO"],["Arte","UN CUADRO EN UNA GALERÍA"],["Arte","UN CUADRO AL ATARDECER"],["Arte","UN DIBUJO EN BLANCO Y NEGRO"],["Arte","UN DIBUJO DE COLORES"],["Arte","UN DIBUJO DE UN GRAN ARTISTA"],["Arte","UN DIBUJO EN EL MUSEO"],["Arte","UN DIBUJO EN UNA GALERÍA"],["Arte","UN DIBUJO AL ATARDECER"],["Arte","UN MURAL EN BLANCO Y NEGRO"],["Arte","UN MURAL DE COLORES"],["Arte","UN MURAL DE UN GRAN ARTISTA"],["Arte","UN MURAL EN EL MUSEO"],["Arte","UN MURAL EN UNA GALERÍA"],["Arte","UN MURAL AL ATARDECER"],["Una aventura","CRUZAR EL RÍO SIN AYUDA"],["Una aventura","CRUZAR EL RÍO ANTES DEL ALBA"],["Una aventura","CRUZAR EL RÍO AL CAER LA NOCHE"],["Una aventura","CRUZAR EL RÍO EN EQUIPO"],["Una aventura","CRUZAR EL RÍO BAJO LA LLUVIA"],["Una aventura","CRUZAR EL RÍO EN PLENO INVIERNO"],["Una aventura","ESCALAR LA CIMA SIN AYUDA"],["Una aventura","ESCALAR LA CIMA ANTES DEL ALBA"],["Una aventura","ESCALAR LA CIMA AL CAER LA NOCHE"],["Una aventura","ESCALAR LA CIMA EN EQUIPO"],["Una aventura","ESCALAR LA CIMA BAJO LA LLUVIA"],["Una aventura","ESCALAR LA CIMA EN PLENO INVIERNO"],["Una aventura","ENCONTRAR EL MAPA SIN AYUDA"],["Una aventura","ENCONTRAR EL MAPA ANTES DEL ALBA"],["Una aventura","ENCONTRAR EL MAPA AL CAER LA NOCHE"],["Una aventura","ENCONTRAR EL MAPA EN EQUIPO"],["Una aventura","ENCONTRAR EL MAPA BAJO LA LLUVIA"],["Una aventura","ENCONTRAR EL MAPA EN PLENO INVIERNO"],["Una aventura","LLEGAR AL REFUGIO SIN AYUDA"],["Una aventura","LLEGAR AL REFUGIO ANTES DEL ALBA"],["Una aventura","LLEGAR AL REFUGIO AL CAER LA NOCHE"],["Una aventura","LLEGAR AL REFUGIO EN EQUIPO"],["Una aventura","LLEGAR AL REFUGIO BAJO LA LLUVIA"],["Una aventura","LLEGAR AL REFUGIO EN PLENO INVIERNO"],["Una aventura","EXPLORAR LA CUEVA SIN AYUDA"],["Una aventura","EXPLORAR LA CUEVA ANTES DEL ALBA"],["Una aventura","EXPLORAR LA CUEVA AL CAER LA NOCHE"],["Una aventura","EXPLORAR LA CUEVA EN EQUIPO"],["Una aventura","EXPLORAR LA CUEVA BAJO LA LLUVIA"],["Una aventura","EXPLORAR LA CUEVA EN PLENO INVIERNO"],["Una aventura","SEGUIR LAS HUELLAS SIN AYUDA"],["Una aventura","SEGUIR LAS HUELLAS ANTES DEL ALBA"],["Una aventura","SEGUIR LAS HUELLAS AL CAER LA NOCHE"],["Una aventura","SEGUIR LAS HUELLAS EN EQUIPO"],["Una aventura","SEGUIR LAS HUELLAS BAJO LA LLUVIA"],["Una aventura","SEGUIR LAS HUELLAS EN PLENO INVIERNO"],["En casa","LAVAR LA ROPA CON MÚSICA"],["En casa","LAVAR LA ROPA ANTES DE SALIR"],["En casa","LAVAR LA ROPA EN CINCO MINUTOS"],["En casa","LAVAR LA ROPA LOS DOMINGOS"],["En casa","LAVAR LA ROPA POR LA TARDE"],["En casa","LAVAR LA ROPA EN SILENCIO"],["En casa","ORDENAR EL SALÓN CON MÚSICA"],["En casa","ORDENAR EL SALÓN ANTES DE SALIR"],["En casa","ORDENAR EL SALÓN EN CINCO MINUTOS"],["En casa","ORDENAR EL SALÓN LOS DOMINGOS"],["En casa","ORDENAR EL SALÓN POR LA TARDE"],["En casa","ORDENAR EL SALÓN EN SILENCIO"],["En casa","HACER LA CAMA CON MÚSICA"],["En casa","HACER LA CAMA ANTES DE SALIR"],["En casa","HACER LA CAMA EN CINCO MINUTOS"],["En casa","HACER LA CAMA LOS DOMINGOS"],["En casa","HACER LA CAMA POR LA TARDE"],["En casa","HACER LA CAMA EN SILENCIO"],["En casa","LIMPIAR EL BAÑO CON MÚSICA"],["En casa","LIMPIAR EL BAÑO ANTES DE SALIR"],["En casa","LIMPIAR EL BAÑO EN CINCO MINUTOS"],["En casa","LIMPIAR EL BAÑO LOS DOMINGOS"],["En casa","LIMPIAR EL BAÑO POR LA TARDE"],["En casa","LIMPIAR EL BAÑO EN SILENCIO"],["En casa","BARRER EL SUELO CON MÚSICA"],["En casa","BARRER EL SUELO ANTES DE SALIR"],["En casa","BARRER EL SUELO EN CINCO MINUTOS"],["En casa","BARRER EL SUELO LOS DOMINGOS"],["En casa","BARRER EL SUELO POR LA TARDE"],["En casa","BARRER EL SUELO EN SILENCIO"],["En casa","REGAR LAS PLANTAS CON MÚSICA"],["En casa","REGAR LAS PLANTAS ANTES DE SALIR"],["En casa","REGAR LAS PLANTAS EN CINCO MINUTOS"],["En casa","REGAR LAS PLANTAS LOS DOMINGOS"],["En casa","REGAR LAS PLANTAS POR LA TARDE"],["En casa","REGAR LAS PLANTAS EN SILENCIO"],["Astronomía","UNA ESTRELLA EN EL TELESCOPIO"],["Astronomía","UNA ESTRELLA A LO LEJOS"],["Astronomía","UNA ESTRELLA EN EL CIELO"],["Astronomía","UNA ESTRELLA EN UNA FOTOGRAFÍA"],["Astronomía","UNA ESTRELLA EN EL ESPACIO"],["Astronomía","UNA ESTRELLA EN LA OSCURIDAD"],["Astronomía","UN PLANETA EN EL TELESCOPIO"],["Astronomía","UN PLANETA A LO LEJOS"],["Astronomía","UN PLANETA EN EL CIELO"],["Astronomía","UN PLANETA EN UNA FOTOGRAFÍA"],["Astronomía","UN PLANETA EN EL ESPACIO"],["Astronomía","UN PLANETA EN LA OSCURIDAD"],["Astronomía","UNA NEBULOSA EN EL TELESCOPIO"],["Astronomía","UNA NEBULOSA A LO LEJOS"],["Astronomía","UNA NEBULOSA EN EL CIELO"],["Astronomía","UNA NEBULOSA EN UNA FOTOGRAFÍA"],["Astronomía","UNA NEBULOSA EN EL ESPACIO"],["Astronomía","UNA NEBULOSA EN LA OSCURIDAD"],["Astronomía","UNA GALAXIA EN EL TELESCOPIO"],["Astronomía","UNA GALAXIA A LO LEJOS"],["Astronomía","UNA GALAXIA EN EL CIELO"],["Astronomía","UNA GALAXIA EN UNA FOTOGRAFÍA"],["Astronomía","UNA GALAXIA EN EL ESPACIO"],["Astronomía","UNA GALAXIA EN LA OSCURIDAD"],["Astronomía","UN COMETA EN EL TELESCOPIO"],["Astronomía","UN COMETA A LO LEJOS"],["Astronomía","UN COMETA EN EL CIELO"],["Astronomía","UN COMETA EN UNA FOTOGRAFÍA"],["Astronomía","UN COMETA EN EL ESPACIO"],["Astronomía","UN COMETA EN LA OSCURIDAD"],["Astronomía","UN ASTEROIDE EN EL TELESCOPIO"],["Astronomía","UN ASTEROIDE A LO LEJOS"],["Astronomía","UN ASTEROIDE EN EL CIELO"],["Astronomía","UN ASTEROIDE EN UNA FOTOGRAFÍA"],["Astronomía","UN ASTEROIDE EN EL ESPACIO"],["Astronomía","UN ASTEROIDE EN LA OSCURIDAD"],["Fin de semana","UN PASEO EN EL PARQUE"],["Fin de semana","UN PASEO EN EL CAMPO"],["Fin de semana","UN PASEO AL AIRE LIBRE"],["Fin de semana","UN PASEO CON LOS AMIGOS"],["Fin de semana","UN PASEO JUNTO AL LAGO"],["Fin de semana","UN PASEO EN EL PUEBLO"],["Fin de semana","UN PICNIC EN EL PARQUE"],["Fin de semana","UN PICNIC EN EL CAMPO"],["Fin de semana","UN PICNIC AL AIRE LIBRE"],["Fin de semana","UN PICNIC CON LOS AMIGOS"],["Fin de semana","UN PICNIC JUNTO AL LAGO"],["Fin de semana","UN PICNIC EN EL PUEBLO"],["Fin de semana","UNA MERIENDA EN EL PARQUE"],["Fin de semana","UNA MERIENDA EN EL CAMPO"],["Fin de semana","UNA MERIENDA AL AIRE LIBRE"],["Fin de semana","UNA MERIENDA CON LOS AMIGOS"],["Fin de semana","UNA MERIENDA JUNTO AL LAGO"],["Fin de semana","UNA MERIENDA EN EL PUEBLO"],["Fin de semana","UNA CITA EN EL PARQUE"],["Fin de semana","UNA CITA EN EL CAMPO"],["Fin de semana","UNA CITA AL AIRE LIBRE"],["Fin de semana","UNA CITA CON LOS AMIGOS"],["Fin de semana","UNA CITA JUNTO AL LAGO"],["Fin de semana","UNA CITA EN EL PUEBLO"],["Fin de semana","UNA REUNIÓN EN EL PARQUE"],["Fin de semana","UNA REUNIÓN EN EL CAMPO"],["Fin de semana","UNA REUNIÓN AL AIRE LIBRE"],["Fin de semana","UNA REUNIÓN CON LOS AMIGOS"],["Fin de semana","UNA REUNIÓN JUNTO AL LAGO"],["Fin de semana","UNA REUNIÓN EN EL PUEBLO"],["Fin de semana","UNA FIESTA EN EL PARQUE"],["Fin de semana","UNA FIESTA EN EL CAMPO"]])
// Refranes, frases y títulos conocidos. Cada fila empieza por el tema.
for(const line of `Refranes|MÁS VALE TARDE QUE NUNCA|A QUIEN MADRUGA DIOS LE AYUDA|NO ES ORO TODO LO QUE RELUCE|AGUA QUE NO HAS DE BEBER|DE TAL PALO TAL ASTILLA|EN BOCA CERRADA NO ENTRAN MOSCAS|A PALABRAS NECIAS OÍDOS SORDOS|QUIEN MUCHO ABARCA POCO APRIETA|CRÍA CUERVOS Y TE SACARÁN LOS OJOS|AL PAN PAN Y AL VINO VINO|LA CURIOSIDAD MATÓ AL GATO|NO HAY MAL QUE POR BIEN NO VENGA|A LO HECHO PECHO|DE NOCHE TODOS LOS GATOS SON PARDOS|DIOS LOS CRÍA Y ELLOS SE JUNTAN|QUIEN RÍE EL ÚLTIMO RÍE MEJOR|CUANDO EL RÍO SUENA AGUA LLEVA|LA AVARICIA ROMPE EL SACO|NUNCA LLUEVE A GUSTO DE TODOS|OBRAS SON AMORES|DONDE HUBO FUEGO QUEDAN CENIZAS|MUCHO RUIDO Y POCAS NUECES|POR LA BOCA MUERE EL PEZ|DEL DICHO AL HECHO HAY UN TRECHO|UN CLAVO SACA OTRO CLAVO|HAZ BIEN Y NO MIRES A QUIÉN|CADA OVEJA CON SU PAREJA|EL QUE CALLA OTORGA|QUIEN BIEN TE QUIERE TE HARÁ LLORAR|A REY MUERTO REY PUESTO|TODOS LOS CAMINOS LLEVAN A ROMA|EL HÁBITO NO HACE AL MONJE|ZAPATERO A TUS ZAPATOS|LAS PAREDES OYEN|ROMA NO SE HIZO EN UN DÍA|GATO ESCALDADO DEL AGUA FRÍA HUYE|CONTIGO PAN Y CEBOLLA|QUIEN TIENE BOCA SE EQUIVOCA
Frases hechas|ESTAR COMO UNA CABRA|TENER MALA PATA|IRSE POR LOS CERROS DE ÚBEDA|PONERSE LAS PILAS|ECHAR LEÑA AL FUEGO|SER PAN COMIDO|DAR GATO POR LIEBRE|NO TENER PELOS EN LA LENGUA|TOMAR EL PELO|QUEDARSE DE PIEDRA|VERLO TODO DE COLOR DE ROSA|CRUZARSE DE BRAZOS|MATAR DOS PÁJAROS DE UN TIRO|ESTAR ENTRE LA ESPADA Y LA PARED|COGER EL TORO POR LOS CUERNOS|DORMIR COMO UN TRONCO|TENER LA MOSCA DETRÁS DE LA OREJA|SACAR LAS CASTAÑAS DEL FUEGO|PEDIR PERAS AL OLMO|HACER LA VISTA GORDA|ESTAR EN BABIA|SALIR EL TIRO POR LA CULATA|LLEVARSE EL GATO AL AGUA|TIRAR LA TOALLA|HACER UNA MONTAÑA DE UN GRANO|ROMPER EL HIELO|SER LA GUINDA DEL PASTEL|CAERSE DEL GUINDO|SUDAR LA GOTA GORDA|NO DAR PIE CON BOLA|PONER LOS PUNTOS SOBRE LAS ÍES|SER UÑA Y CARNE|A OTRO PERRO CON ESE HUESO|METER LA PATA HASTA EL FONDO|TIRAR LA CASA POR LA VENTANA
Película|LO QUE EL VIENTO SE LLEVÓ|LA VIDA ES BELLA|EL CLUB DE LOS POETAS MUERTOS|LA GUERRA DE LAS GALAXIAS|EL SEÑOR DE LOS ANILLOS|EL SILENCIO DE LOS CORDEROS|CON FALDAS Y A LO LOCO|CANTANDO BAJO LA LLUVIA|OCHO APELLIDOS VASCOS|DESAYUNO CON DIAMANTES|EL LABERINTO DEL FAUNO|CADENA PERPETUA|LA LISTA DE SCHINDLER|MISIÓN IMPOSIBLE|EL DIARIO DE NOA|SONRISAS Y LÁGRIMAS|LA CIUDAD DE LAS ESTRELLAS|REGRESO AL FUTURO|ALGUIEN VOLÓ SOBRE EL NIDO DEL CUCO|EL GRAN DICTADOR|LA VENTANA INDISCRETA|ATRÁPAME SI PUEDES|EL SEXTO SENTIDO|TODO SOBRE MI MADRE
Libros y obras|DON QUIJOTE DE LA MANCHA|CIEN AÑOS DE SOLEDAD|LA ISLA DEL TESORO|ORGULLO Y PREJUICIO|EL NOMBRE DE LA ROSA|LOS PILARES DE LA TIERRA|VIAJE AL CENTRO DE LA TIERRA|LA CELESTINA|LA SOMBRA DEL VIENTO|BODAS DE SANGRE|LA VIDA ES SUEÑO|ROMEO Y JULIETA|LOS TRES MOSQUETEROS|EL AMOR EN LOS TIEMPOS DEL CÓLERA|CRIMEN Y CASTIGO|EL RETRATO DE DORIAN GRAY|LA CASA DE LOS ESPÍRITUS|ASESINATO EN EL ORIENT EXPRESS|EL LAZARILLO DE TORMES|EL PERRO DEL HORTELANO
Cuentos|CAPERUCITA Y EL LOBO|LOS TRES CERDITOS|EL GATO CON BOTAS|LA BELLA DURMIENTE|EL FLAUTISTA DE HAMELÍN|ALÍ BABÁ Y LOS CUARENTA LADRONES|LA GALLINA DE LOS HUEVOS DE ORO|LA CIGARRA Y LA HORMIGA|LA LIEBRE Y LA TORTUGA|EL TRAJE NUEVO DEL EMPERADOR|LA LECHERA Y SU CÁNTARO|EL SOLDADITO DE PLOMO|LA PRINCESA Y EL GUISANTE|LA RATITA PRESUMIDA
Lugares del mundo|LA SAGRADA FAMILIA|LA TORRE EIFFEL|LA ESTATUA DE LA LIBERTAD|LA GRAN MURALLA CHINA|LA TORRE DE PISA|EL COLISEO ROMANO|LA ALHAMBRA DE GRANADA|LA PUERTA DEL SOL|EL CAMINO DE SANTIAGO|EL ACUEDUCTO DE SEGOVIA|LAS CATARATAS DEL NIÁGARA|EL CANAL DE PANAMÁ|EL PICO DEL TEIDE|LA SELVA AMAZÓNICA|EL DESIERTO DEL SÁHARA|LA PLAZA DE CIBELES|EL MONTE EVEREST|EL MUSEO DEL PRADO|LAS PIRÁMIDES DE EGIPTO|LA MEZQUITA DE CÓRDOBA|EL PEÑÓN DE GIBRALTAR|LA ISLA DE PASCUA|EL LAGO TITICACA|LOS CANALES DE VENECIA
Personajes|CRISTÓBAL COLÓN|LEONARDO DA VINCI|MIGUEL DE CERVANTES|ISABEL LA CATÓLICA|ALBERT EINSTEIN|MARIE CURIE|NAPOLEÓN BONAPARTE|FEDERICO GARCÍA LORCA|SHERLOCK HOLMES|JULIO CÉSAR|CHARLES CHAPLIN|JUANA DE ARCO|ALEJANDRO MAGNO|ROBIN HOOD|PABLO PICASSO|FRIDA KAHLO|WOLFGANG AMADEUS MOZART|GABRIEL GARCÍA MÁRQUEZ|MARCO POLO|AGATHA CHRISTIE
Platos típicos|PAELLA VALENCIANA|GAZPACHO ANDALUZ|FABADA ASTURIANA|PULPO A LA GALLEGA|COCIDO MADRILEÑO|CALLOS A LA MADRILEÑA|HUEVOS ROTOS CON JAMÓN|PATATAS BRAVAS|CROQUETAS DE JAMÓN|ARROZ CON LECHE|CHURROS CON CHOCOLATE|TARTA DE SANTIAGO|PAN CON TOMATE|CREMA CATALANA|ENSALADA CÉSAR|ESPAGUETIS A LA CARBONARA|POLLO AL AJILLO|CALAMARES A LA ROMANA|MIGAS EXTREMEÑAS|BACALAO AL PILPIL
Historia y ciencia|LA REVOLUCIÓN FRANCESA|EL IMPERIO ROMANO|LA LLEGADA A LA LUNA|LA CAÍDA DEL MURO DE BERLÍN|EL CABALLO DE TROYA|LA FIEBRE DEL ORO|LA TEORÍA DE LA RELATIVIDAD|EL SISTEMA SOLAR|LA TABLA PERIÓDICA|LA LEY DE LA GRAVEDAD|EL EFECTO INVERNADERO|LA SELECCIÓN NATURAL|LA VELOCIDAD DE LA LUZ|LOS JUEGOS OLÍMPICOS|LA PIEDRA ROSETTA|LA MÁQUINA DE VAPOR
Canciones|PAQUITO EL CHOCOLATERO|CUMPLEAÑOS FELIZ|LA CHICA YEYE|NOCHE DE PAZ|EL TAMBORILERO|CAMPANA SOBRE CAMPANA|LOS PECES EN EL RÍO|ASTURIAS PATRIA QUERIDA|Y VIVA ESPAÑA|COLOR ESPERANZA|BÉSAME MUCHO|EN EL MUELLE DE SAN BLAS|HIJO DE LA LUNA|AQUÍ NO HAY PLAYA|LA CAMISA NEGRA|LA VIDA ES UN CARNAVAL`.split('\n')){const [theme,...list]=line.split('|');for(const text of list)panels.push([theme,text])}

;
/* Barajas compartidas por las salas de un servidor o por el navegador local.
   Solo se guardan índices, nunca nombres ni respuestas de los jugadores. */
function makeLibrary(history={},save=()=>{},strict=false){
 function draw(list,key,avoid){
  const n=list.length
  let d=history[key]
  if(!d||d.n!==n||!Array.isArray(d.left)||!Array.isArray(d.recent))d=history[key]={n,left:[],recent:[]}
  if(!d.left.length)d.left=Array.from(list,(_,i)=>i)
  const choices=d.left.filter(i=>!d.recent.includes(i))
  const pool=choices.length?choices:d.left
  const allowed=avoid===undefined?pool:pool.filter(i=>list[i]!==avoid)
  const from=allowed.length?allowed:pool
  const i=from[Math.floor(Math.random()*from.length)]
  d.left.splice(d.left.indexOf(i),1)
  d.recent.push(i)
  if(d.recent.length>Math.floor(n/2))d.recent.shift()
  save(history)
  return list[i]
 }
 // Estimates for one object. Dimensions in cm, density in g/cm³.
 const objects=[
  ['🍽️','Mesa de comedor',110,10,75,75,(w,d,h)=>w*d*2.5+4*6*6*(h-2.5)+2*(w+d-24)*8*2],
  ['🚪','Armario de dos puertas',60,5,50,170,(w,d,h)=>1.6*(2*d*h+4*w*d+w*h)+.3*w*h+800],
  ['📚','Estantería abierta de cinco baldas',55,5,30,160,(w,d,h)=>1.8*(2*d*h+5*w*d)],
  ['🛏️','Mesilla con un cajón',35,3,36,48,(w,d,h)=>1.6*(2*d*h+3*w*d+w*16)+.45*w*h],
  ['☕','Mesa baja de salón',65,7,48,42,(w,d,h)=>w*d*2+4*5*5*h],
  ['🪑','Banco sin respaldo',75,8,36,45,(w,d,h)=>w*d*3+2*d*h*3],
  ['🖥️','Escritorio con patas cuadradas',90,8,60,74,(w,d,h)=>w*d*2.4+4*5*5*h],
  ['🪴','Jardinera vacía',45,6,30,30,(w,d,h)=>2*(w*d+2*(w+d-4)*h)],
  ['📦','Baúl vacío con tapa',55,6,40,45,(w,d,h)=>2*1.6*(w*d+w*h+d*h)],
  ['📺','Mueble de televisión abierto',90,10,42,45,(w,d,h)=>1.8*(3*w*d+3*h*d)],
  ['🧸','Caja de juguetes vacía',32,4,36,35,(w,d,h)=>1.2*(w*d+2*(w+d)*h)],
 ]
 const woods=[['pino',.50],['roble',.73],['abeto',.44],['haya',.70],['nogal',.64]]
 // Hollow, solid and filled objects. Each model has its own mass estimate.
 const other=[
  ['🐟','Acuario vacío de vidrio',35,5,24,32,(w,d,h)=>(w*d+2*h*(w+d))*.5*2.5],
  ['🏀','Pelota maciza de caucho',5,1,0,0,w=>Math.PI*w**3/6*1.1],
  ['🪞','Espejo sin marco',30,5,0.5,80,(w,d,h)=>w*d*h*2.5],
  ['🪴','Maceta cilíndrica de barro vacía',12,2,0,20,(w,d,h)=>Math.PI*(w*w/4+(w-1)*(h-1))*1.85],
  ['🧊','Bloque de hielo',12,3,18,14,(w,d,h)=>w*d*h*.917],
  ['🕯️','Vela cilíndrica de cera',4,1,0,12,(w,d,h)=>Math.PI*w*w/4*h*.91],
  ['🧳','Maleta rígida vacía con ruedas',32,2,22,50,(w,d,h)=>600+(w*d+w*h+d*h)*.48],
  ['📚','Libro de tapa dura',14,1,3,22,(w,d,h)=>w*d*h*.78],
  ['🧱','Baldosa de mármol',22,4,2,30,(w,d,h)=>w*d*h*2.7],
  ['🧘','Esterilla de yoga de caucho',54,2,.4,165,(w,d,h)=>w*d*h*.52],
  ['🧵','Alfombra de lana',70,10,0,110,(w,d,h)=>w*h*.24],
  ['🍉','Sandía redonda',15,1,0,0,w=>Math.PI*w**3/6*.96],
  ['🧀','Queso de bola entero',8,1,0,0,w=>Math.PI*w**3/6*1.07],
  ['⚫','Bola maciza de acero',2,1,0,0,w=>Math.PI*w**3/6*7.85],
  ['🥫','Lata de tomate llena',6,1,0,11,(w,d,h)=>Math.PI*(w*w/4*h*1.03+(w*h+w*w/2)*.16)],
  ['🧻','Rollo de papel de cocina',10,1,0,22,(w,d,h)=>Math.PI*w*w/4*h*.2],
  ['🪵','Tronco de roble seco',8,2,0,30,(w,d,h)=>Math.PI*w*w/4*h*.73],
  ['🏋️','Disco macizo de hierro',16,2,0,3,(w,d,h)=>Math.PI*w*w/4*h*7.2],
  ['🧼','Pastilla de jabón',5,1,3,8,(w,d,h)=>w*d*h*1.05],
  ['🧱','Ladrillo macizo de barro',18,1,5,11,(w,d,h)=>w*d*h*1.9],
  ['🍫','Tableta de chocolate',7,1,1,15,(w,d,h)=>w*d*h*1.3]
 ]
 function item(i,n){
  if(i>=11){
   const [icon,family,start,step,depth,height,volume]=other[i-11]
   const w=start+Math.floor(n/5)*step,h=height+(n%5)*Math.max(1,Math.round(height/10))
   const d=i===13||i===20?depth+n%5*.1:depth
   const size=!height?(w+(n%5)*.2).toLocaleString('es-ES')+' cm de diámetro':
    !depth&&i!==21?w+' cm de diámetro y '+h+' cm de alto':
    w+' × '+h+(d?' × '+Number(d.toFixed(1)).toLocaleString('es-ES'):'')+' cm'
   const g=volume(height?w:w+n%5*.2,d,h)
   return {icon,family,title:family+' · '+size,grams:Math.max(1,Math.round(g))}
  }
  const [icon,family,start,step,d,h,volume]=objects[i]
  const [wood,density]=woods[n%5],w=start+step*Math.floor(n/5)
  return {icon,family,title:family+' de '+wood+' · '+w+' cm de ancho, '+d+' de fondo y '+h+' de alto',grams:Math.round(volume(w,d,h)*density/10)*10}
 }
 function weight(){
  const i=draw(Array.from({length:objects.length+other.length},(_,j)=>j),'objectFamilies')
  return item(i,draw(Array.from({length:50},(_,j)=>j),'objectModel'+i))
 }
 if(!strict)return {draw,weight}
 const archive=history.archive??={}
 const sets=new Map()
 const normalize=x=>String(x).toLowerCase().normalize('NFC').replace(/[áéíóúü]/g,c=>'aeiouu'['áéíóúü'.indexOf(c)]).replace(/[¿?¡!.,\s\uFE0F]/g,'')
 function exhausted(){throw Object.assign(Error('Contenido agotado'),{empty:true})}
 function used(key){
  if(!sets.has(key))sets.set(key,new Set(archive[key]??=[]))
  return sets.get(key)
 }
 function reserve(key,value){
  if(used(key).has(value))return false
  used(key).add(value);archive[key].push(value);save(history);return true
 }
 function ids(key,x){
  if(key==='panelPair')return x.map(p=>normalize(p[1]))
  return [normalize(Array.isArray(x)?x[0]:x)]
 }
 function bucket(key){
  if(key.startsWith('rebus-'))return 'rebus'
  if(/^(questions|ladder-bank-)/.test(key))return 'trivia'
  return key
 }
 function available(list,key){
  const k=bucket(key),set=used(k)
  const old=history[key]
  if(key!=='mime'&&old?.n&&old.n<=list.length&&!old.imported&&!(key==='panelPair'&&old.n!==list.length)){
   old.imported=true
   for(let i=0;i<old.n;i++)if(!old.left.includes(i)||old.recent.includes(i))
    for(const id of ids(key,list[i]))reserve(k,id)
  }
  return list.filter(x=>ids(key,x).every(id=>!set.has(id)))
 }
 function unique(list,key,avoid){
  if(!/^(mime$|panelPair$|bidWords$|clueBag$|rebus-|questions\d|ladder-bank-|math\d|extra-)/.test(key))return draw(list,key,avoid)
  const left=available(list,key)
  if(!left.length)exhausted()
  const item=left[Math.floor(Math.random()*left.length)]
  for(const id of ids(key,item))reserve(bucket(key),id)
  return item
 }
 function newWeight(){
  for(let i=0;i<128;i++){
   const w=weight()
   if(w.family!==history.lastWeight&&reserve('weights',w.title)){
    history.lastWeight=w.family;save(history);return w
   }
  }
  for(let i=0;i<objects.length+other.length;i++)for(let n=0;n<50;n++){
   const w=item(i,n)
   if(reserve('weights',w.title)){history.lastWeight=w.family;save(history);return w}
  }
  exhausted()
 }
 return {draw:unique,weight:newWeight,reserve,available,exhausted,strict:true}
}
if(typeof module!=='undefined')module.exports=makeLibrary

;
function auction(teams,rounds,coin,base,draw,saved){
 const bag='Brújula|Tornillo|Pirámide|Cascada|Orquesta|Faro|Túnel|Abanico|Caracol|Tormenta|Cangrejo|Pincel|Balcón|Corbata|Maleta|Desierto|Cámara|Bicicleta|Glaciar|Puente|Escalera|Mariposa|Tortuga|Colmena|Biblioteca|Auriculares|Planeta|Semáforo|Sombrero|Elefante|Nube|Campana|Castillo|Ajedrez|Sirena|Ascensor|Baloncesto|Catedral|Mochila|Hoguera|Piano|Jirafa|Guitarra|Reloj|Espejo|Volcán|Búho|Candado|Tijeras|Pescador|Teclado|Cuchara|Delfín|Astronauta|Naranja|Arcoíris|Galleta|Tractor|Murciélago|Laberinto|Tren|Diamante|Estrella|Lámpara|Bufanda|Dragón|Helicóptero|Bosque|Avión|Tobogán|Hospital|Payaso|Montaña|Paraguas|Ventilador|Pulpo|Palmera|Zanahoria|Teatro|Trompeta|Cuerda|Aguja|Barco|Hielo|Médico|Patines|Isla|Caballo|Playa|Cartera|Panadero|Cinturón|Cohete|Helado|Castor|Balón|Grúa|Ladrillo|Cocodrilo|Centeno|Astronomía|Cosecha|Almendra|Turbina|Cepillo|Papelera|Alfombra|Cabaña|Jabón|Espada|Llave|Rana|Biciclista|Manzana|Oficina|Raqueta|Zorro|Calcetín|Bañera|Sombrilla|Café|Flauta|Hacha|Grapadora|Collar|Violín|Chocolate|Rosa|Dado|Techo|Horno|Vaso|Concierto|Pirata|Anillo|Gafas|Comida|Puerta|Piragua|Disfraz|Cebra|Corona|Lince|Balancín|Póster|Cuaderno|Cactus|Avestruz|Película|Fresa|Espacio|Garaje|Cenicero|Pluma|Canasta|Nido|Fuego|Sartén|Agua|Salero|Tenedor|Peluche|Soldado|Militar|Pozo|Langosta|Rueda|Palacio|Conejo|Conejera|Terremoto|Canoa|Torre|Jarrón|Fútbol|Guante|Mosquito|Almohada|Flecha|Aire|Botella|Gato|Miel|Moto|Mascota|Marinero|Foca|Dentista|Vestido|Tractorista|Roca|Muelle'.split('|')
 for(const w of 'Satélite Constelación Meteorito Órbita Telescopio Galaxia Eclipse Cráter Astrónomo Cohete Venus Asteroide Pirata Corsario Galeón Grumete Catalejo Tesoro Ancla Timón Babor Náufrago Sirena Calavera Esfinge Momia Faraón Coliseo Jeroglífico Gladiador Legionario Acueducto Emperador Arena Ánfora Ruinas Escenario Telón Camerino Aplauso Guion Marioneta Monólogo Tramoya Disfraz Coreografía Butaca Comedia Contraseña Teclado Píxel Pantalla Antivirus Selfi Mensaje Dron Consola Mando Avatar Algoritmo Bordado Cremallera Dedal Costurero Ovillo Aguja Madeja Alfiler Botón Patrón Hilo Ganchillo Detective Testigo Sospechoso Coartada Prueba Huella Misterio Ladrón Espía Lupa Escondite Candado Centauro Minotauro Unicornio Dragón Hada Duende Ogro Hechizo Poción Bruja Varita Gnomo'.split(' '))if(!bag.includes(w))bag.push(w)
 for(const w of 'Noruega Finlandia Irlanda Polonia Suecia Dinamarca Chequia Austria Croacia Hungría Bulgaria Grecia Rumanía Albania Letonia Estonia Lituania Eslovaquia Eslovenia Islandia Extremadura Andalucía Galicia Cataluña Aragón Canarias Asturias Cantabria Navarra Sodio Potasio Oro Plata Cobre Hierro Mercurio Plomo Estaño Wolframio Calcio Magnesio Silicio Flúor Neón Helio Aluminio Zinc Manganeso Cobalto Platino Litio Titanio Cromo Níquel Paladio Yodo Azufre Fósforo Uranio Judo Golf Rugby Béisbol Ajedrez Ciclismo Automovilismo Baloncesto Fútbol Bádminton Boxeo Esgrima Balonmano Jordania Camboya México Perú Japón Portugal Mali Uzbekistán Grecia Egipto Alemania Francia España Italia Canadá Bolivia Chile Australia Croacia Velázquez Goya Botticelli Rafael Vermeer Rembrandt Delacroix Sevilla Córdoba Madrid Bilbao Valencia Segovia Barcelona Zaragoza León Badajoz Mérida Salamanca Alicante Santander Barómetro Higrómetro Anemómetro Pluviómetro Termómetro Amperímetro Voltímetro Ohmímetro Sonómetro Luxómetro Densímetro Tacómetro Cronómetro Transportador Podómetro Paraguas Almohada Ventana Manta Estante Techo Alfombra Cajón Espejo Hervidor Cuchara Tenedor Cuchillo Escoba Toalla Botón Guante Bufanda Calcetín Cinturón Bolsillo Maleta Cartera Collar Pendiente'.split(' '))if(!bag.includes(w))bag.push(w)
 bag.push(...["Tigre","Gorila","Águila","Pato","Canario","Grillo","Iguana","Ballena","Merluza","Gamba","Ratón","Cerdo","Beagle","Roble","Manzano","Albahaca","Canela","Calabacín","Lenteja","Pistacho","Espagueti","Natillas","Turrón","Barra","Limonada","Manchego","Croquetas","Mayonesa","Plato","Lavadora","Sofá","Sábana","Ducha","Cocina","Fachada","Martillo","Clavo","Cemento","Camisa","Sandalia","Bolso","Seda","Secador","Pintalabios","Matemáticas","Círculo","Punto","Libro","Portada","Ordenador","Batería","Objetivo","Director","Tambor","Salsa","Rock","Lienzo","Rojo","Portería","Tenis","Velocidad","Natación","Mancuerna","Columpio","Muñeca","Rey","Cabeza","Ojo","Corazón","Fémur","Cirujano","Avenida","Panadería","Coche","Volante","Aeropuerto","Sol","Lluvia","Cumpleaños","Leopardo","Chimpancé","Buitre","Cisne","Jilguero","Hormiga","Orca","Salmón","Langostino","Rata","Oveja","Dálmata","Abeto","Peral","Margarita","Orégano","Pimienta","Pera","Berenjena","Garbanzo","Anacardo","Macarrón","Flan","Polvorón","Baguette","Batido","Parmesano","Aceitunas","Alioli","Olla","Secadora","Sillón","Salón","Taladro","Hormigón","Abrigo","Pantalón","Bota","Pulsera","Algodón","Rulo","Rímel","Lápiz","Lengua","Cuadrado","Coma","Novela","Lomo","Cargador","Flash","Actor","Terror","Viola","Clarinete","Tamboril","Tango","Pop","Verde","Aro","Pádel","Relevo","Waterpolo","Pesa","Mapa","Rayuela","Reina","Cuello","Nariz","Hígado","Tibia","Enfermera","Pediatra","Albañil","Calle","Carnicería","Autobús","Freno","Terminal","Yate","Luna","Nieve","Valle","Rubí","Cofre","Pista","Aniversario","Puma","Orangután","Halcón","Ganso","Ruiseñor","Mosca","Lagarto","Atún","Cigala","Hámster","Cabra","Galgo","Abedul","Ciruelo","Tulipán","Perejil","Comino","Uva","Pimiento","Alubia","Ravioli","Tarta","Mantecado","Bollo","Refresco","Mozzarella","Calamares","Kétchup","Cazuela","Copa","Lavavajillas","Silla","Edredón","Lavabo","Dormitorio","Alicates","Tuerca","Chaqueta","Zapatilla","Lana","Tinte","Colorete","Bolígrafo","Historia","Triángulo","Tilde","Cuento","Página","Funda","Partida","Carrete","Actriz","Suspense","Palco","Violonchelo","Oboe","Bombo","Vals","Rap","Pintura","Azul","Penalti","Tablero","Valla","Surf","Banco","Karate","Ruta","Gallinita","Dama","Hombro","Boca","Cerebro","Peroné","Paciente","Cardiólogo","Carpintero","Plaza","Pescadería","Embrague","Proa","Lancha","Viento","Llanura","Esmeralda","Boda","Jaguar","Lémur","Azor","Pelícano","Mirlo","Escarabajo","Salamanquesa","Morsa","Bacalao","Ardilla","Vaca","Labrador","Pino","Cerezo","Clavel","Tomillo","Cúrcuma","Cereza","Guisante","Nuez","Lasaña","Mazapán","Hogaza","Granizado","Cheddar","Patatas","Pesto","Cazo","Jarra","Microondas","Mesa","Grifo","Comedor","Portal","Destornillador","Arandela","Yeso","Anorak","Falda","Chancla","Lino","Laca","Sombra","Rotulador","Geografía","Rombo","Diccionario","Capítulo","Nivel","Extra","Drama","Platea","Contrabajo","Saxofón","Platillos","Merengue","Jazz","Paleta","Amarillo","Córner","Triple","Squash","Pértiga","Vela","Taekwondo","Tienda","Concha","Arenero","Pilla","Alfil","Brazo","Oreja","Pulmón","Radio","Camilla","Enfermero","Mecánico","Rotonda","Frutería","Camión","Acelerador","Equipaje","Popa","Velero","Niebla","Colina","Zafiro","Parche","Carnaval","Macaco","Gavilán","Cormorán","Petirrojo","Avispa","Sardina","Centollo","Cobaya","Gallina","Caniche","Haya","Melocotonero","Amapola","Romero","Jengibre","Plátano","Alcachofa","Haba","Avellana","Tallarín","Bizcocho","Torrija","Panecillo","Zumo","Brie","Tortilla","Bechamel","Taza","Taburete","Colcha","Inodoro","Pasillo","Tejado","Serrucho","Taco","Gabardina","Blusa","Mocasín","Broche","Terciopelo","Flequillo","Base","Goma","Biología","Rectángulo","Paréntesis","Enciclopedia","Índice","Disco","Llamada","Jefe","Trípode","Acción","Entrada","Bachata","Blues","Caballete","Árbitro","Mate","Saque","Jabalina","Remo","Saco","Ola","Comba","Robot","Pañuelo","Codo","Ceja","Estómago","Cúbito","Quirófano","Fisioterapeuta","Electricista","Acera","Farmacia","Marcha","Cometa","Granizo","Cordillera","Cuarzo","Trol","Loro","Navidad","Babuino","Garza","Alondra","Cigarra","Caimán","Manatí","Anchoa","Mejillón","Chinchilla","Chihuahua","Cedro","Limonero","Orquídea","Eneldo","Piña","Tomate","Soja","Castaña","Canelón","Mousse","Churro","Chapata","Horchata","Gouda","Empanadillas","Boloñesa","Cuenco","Frigorífico","Escritorio","Bidé","Terraza","Chimenea","Sierra","Bisagra","Azulejo","Impermeable","Camiseta","Alpargata","Gorra","Medalla","Nailon","Coleta","Delineador","Sacapuntas","Física","Trapecio","Comillas","Atlas","Prólogo","Memoria","Misión","Enfoque","Plano","Aventura","Público","Arpa","Trombón","Xilófono","Flamenco","Soul","Boceto","Morado","Tarjeta","Rebote","Revés","Piragüismo","Cinta","Lucha","Cantimplora","Bañador","Pelota","Chapas","Pestaña","Riñón","Húmero","Consulta","Farmacéutico","Cocinero","Supermercado","Motor","Billete","Estribor","Balsa","Trueno","Río","Amatista","Garfio","Nochevieja","Guepardo","Tití","Lechuza","Cigüeña","Verderón","Libélula","Serpiente","Narval","Trucha","Almeja","Marmota","Burro","Mastín","Ciprés","Naranjo","Lirio","Hierbabuena","Pimentón","Pepino","Trigo","Piñón","Tortellini","Gelatina","Ensaimada","Levadura","Roquefort","Jamón","Carbonara","Tetera","Aspiradora","Armario","Cojín","Patio","Lima","Baldosa","Guantes","Vaqueros","Zueco","Gargantilla","Poliéster","Trenza","Corrector","Regla","Química","Óvalo","Diéresis","Revista","Epílogo","Impresora","Contacto","Recompensa","Zoom","Escena","Fantasía","Laúd","Tuba","Maracas","Sevillanas","Reggae","Acuarela","Blanco","Portero","Asistencia","Volea","Buceo","Aikido","Bikini","Peonza","Trompo","Carreras","Peón","Mano","Párpado","Intestino","Clavícula","Urgencias","Psicólogo","Camarero","Paso","Librería","Furgoneta","Depósito","Pasaporte","Mástil","Crucero","Relámpago","Lago","Turquesa","Gigante","Sable","Interrogatorio","Regalo","Pantera","Bonobo","Milano","Ibis","Zorzal","Mariquita","Lagartija","Beluga","Dorada","Berberecho","Capibara","Pavo","Bóxer","Encina","Olivo","Violeta","Menta","Azafrán","Sandía","Puerro","Maíz","Macadamia","Ñoqui","Tiramisú","Pestiño","Harina","Leche","Feta","Ensaladilla","Vinagreta","Tabla","Fuente","Plancha","Estantería","Albornoz","Desagüe","Persiana","Brocha","Cadena","Mármol","Gorro","Traje","Botín","Cuero","Moño","Esmalte","Compás","Música","Esfera","Exclamación","Periódico","Ilustración","Escáner","Alarma","Personaje","Retrato","Doblaje","Animación","Ukelele","Trompa","Castañuelas","Pasodoble","Metal","Óleo","Negro","Delantero","Tapón","Red","Peso","Esquí","Polea","Kendo","Linterna","Flotador","Yoyo","Sillas","Dedo","Mejilla","Páncreas","Costilla","Vacuna","Radiólogo","Conductor","Farola","Papelería","Taxi","Despegue","Cubierta","Fragata","Rayo","Topacio","Mago","Bandera","Secreto","Gibón","Cernícalo","Albatros","Pinzón","Cobra","Cachalote","Lubina","Vieira","Puercoespín","Gallo","Bulldog","Alcornoque","Almendro","Azucena","Cilantro","Vainilla","Melón","Lechuga","Cebada","Fusilli","Buñuelo","Masa","Cacao","Emmental","Barbacoa","Espátula","Sopera","Cafetera","Vitrina","Mampara","Desván","Rodillo","Granito","Chaleco","Tacón","Sortija","Costura","Satén","Gomina","Escuadra","Dibujo","Cubo","Interrogación","Cómic","Título","Monitor","Calendario","Paisaje","Vestuario","Western","Función","Banjo","Armónica","Pandereta","Jota","Punk","Carboncillo","Gris","Defensa","Salto","Windsurf","Colchoneta","Kickboxing","Fogata","Hamaca","Patín","Sonajero","Jaque","Pecho","Frente","Bazo","Cráneo","Jeringuilla","Veterinario","Herrero","Floristería","Neumático","Aterrizaje","Camarote","Selva","Ópalo","Enigma","Confeti","Ocelote","Mandril","Cóndor","Frailecillo","Gorrión","Termita","Pitón","Marsopa","Besugo","Navaja","Lirón","Teckel","Arce","Nogal","Jazmín","Salvia","Mostaza","Ciruela","Espinaca","Avena","Penne","Pudin","Rosquilla","Corteza","Té","Cabrales","Albóndigas","Guacamole","Bandeja","Licuadora","Aparador","Esponja","Sótano","Timbre","Metro","Remache","Pizarra","Jersey","Americana","Náutico","Brazalete","Dobladillo","Fieltro","Mecha","Polvos","Cartabón","Filosofía","Cono","Asterisco","Manual","Contraportada","Procesador","Aplicación","Filtro","Decorado","Musical","Ensayo","Mandolina","Gaita","Timbal","Rumba","Tecno","Témpera","Gol","Escolta","Maratón","Rafting","Sentadilla","Sumo","Refugio","Carrusel","Enroque","Espalda","Barbilla","Vejiga","Pelvis","Vendaje","Dermatólogo","Peluquero","Parque","Zapatería","Remolque","Llanta","Turbulencia","Puerto","Universo","Huracán","Pradera","Ágata","Serpentina","Pulga","Víbora","Lenguado","Percebes","Toro","Dóberman","Fresno","Higuera","Geranio","Estragón","Anís","Kiwi","Acelga","Sorbete","Roscón","Miga","Mascarpone","Pinchos","Escurridor","Azucarero","Exprimidor","Cómoda","Recibidor","Antena","Madera","Sudadera","Bermudas","Zapato","Visera","Colgante","Ojal","Licra","Peluca","Carpeta","Tecnología","Cilindro","Corchete","Biografía","Dedicatoria","Webcam","Notificación","Plataforma","Encuadre","Montaje","Romance","Sitar","Fagot","Gong","Samba","Country","Marrón","Regate","Alero","Sprint","Kayak","Flexión","Cumbre","Crema","Plastilina","Cintura","Labio","Piel","Vértebra","Oculista","Pintor","Ferretería","Motocicleta","Capó","Cabina","Submarino","Tornado","Jade","Cañón","Abeja","Anaconda","Caballa","Bogavante","Mula","Podenco","Olmo","Granado","Gardenia","Laurel","Cardamomo","Mango","Calabaza","Arroz","Gofre","Sobao","Tostada","Infusión","Ricotta","Torreznos","Batidor","Aceitera","Freidora","Mesilla","Champú","Despensa","Azotea","Cincel","Cable","Acero","Pasamontañas","Mono","Tirantes","Diadema","Tela","Franela","Estuche","Literatura","Apóstrofo","Margen","Altavoz","Vibración","Puntuación","Negativo","Estreno","Ópera","Bajo","Acordeón","Mambo","Góspel","Mural","Remate","Pívot","Dominada","Sendero","Globo","Empate","Cadera","Diente","Rótula","Estetoscopio","Matrona","Zapatero","Kiosco","Pastelería","Ciclomotor","Maletero","Ala","Ferri","Brisa","Pirita","Capitán","Robo","Máscara","Boa","Boquerón","Camarón","Ternero","Husky","Sauce","Avellano","Dalia","Lavanda","Melocotón","Rábano","Mijo","Crepe","Magdalena","Gaseosa","Mejillones","Vinagrera","Cama","Trastero","Rellano","Maza","Enchufe","Vidrio","Chándal","Pajarita","Remiendo","Pana","Horquilla","Tiza","Economía","Prisma","Poema","Párrafo","Portátil","Selfie","Récord","Revelado","Reparto","Ballet","Bolero","Reguetón","Grafiti","Estadio","Bote","Meta","Abdominal","Pala","Diana","Rodilla","Esternón","Radiografía","Relojero","Buzón","Joyería","Limusina","Retrovisor","Azafata","Nebulosa","Helada","Bahía","Fiesta","Cucaracha","Rodaballo","Ostra","Cordero","Carlino","Castaño","Membrillero","Narciso","Manzanilla","Cebolla","Espelta","Brownie","Mollete","Mosto","Boquerones","Embudo","Botellín","Tostadora","Litera","Peine","Buhardilla","Suelo","Formón","Interruptor","Grava","Top","Boina","Puntada","Cachemira","Inglés","Hexágono","Fábula","Tableta","Cobertura","Pausa","Imagen","Productora","Magia","Claqué","Granate","Grada","Dorsal","Zancada","Arnés","Canica","Tobillo","Bigote","Receta","Minero","Juguetería","Descapotable","Escala","Cabo","Pesquero","Sequía","Golfo","Príncipe","Abordaje","Código","Baile","Polilla","Rape","Eucalipto","Mandarino","Girasol","Mandarina","Ajo","Cuajada","Croissant","Tapadera","Radiador","Cabecero","Dentífrico","Cerradura","Cal","Imperdible","Rizador","Pegamento","Latín","Pentágono","Catálogo","Router","Multijugador","Corto","Circo","Tinta","Beige","Banquillo","Podio","Estiramiento","Mosquetón","Orilla","Pierna","Barba","Agricultor","Museo","Matrícula","Destino","Transatlántico","Humedad","Princesa","Motín","Brindis","Mantis","Bonito","Álamo","Hortensia","Limón","Brócoli","Abrebotellas","Calefactor","Pared","Tenazas","Pestillo","Arcilla","Encaje","Folio","Octógono","Servidor","Silencio","Inventario","Diafragma","Documental","Barniz","Coral","Entrenador","Piolet","Chiringuito","Pie","Mandíbula","Muleta","Ganadero","Quiosco","Aduana","Península","Caballero","Saltamontes","Mero","Tejo","Peonía","Pomelo","Coliflor","Pinzas","Perchero","Columna","Cúter","Diámetro","Archivo","Acróbata","Magenta","Talón","Mascarilla","Estación","Mercería","Asiento","Invitación","Luciérnaga","Corvina","Secuoya","Camelia","Frambuesa","Espárrago","Balanza","Tocador","Viga","Calculadora","Malabarista","Lila","Muslo","Bocina","Rocío","Escudo","Albaricoque","Remolacha","Tabique","Vértice","Trapecista","Escarlata","Prórroga","Palma","Juez","Parabrisas","Granada","Apio","Ángulo","Añil","Ombligo","Abogado","Monumento","Intermitente","Océano","Aguacate","Nabo","Navegador","Periodista","Coco","Patata","Enlace","Maestro","Dátil","Boniato","Buscador","Mora","Correo","Higo","Papaya","Guayaba","Arándano"])
 bag.push(...'Trampolín|Espejismo|Mayordomo|Karaoke|Fantasma|Vampiro|Croqueta|Gazpacho|Siesta|Verbena|Botijo|Mantón|Peineta|Fregona|Futbolín|Chupete|Lotería|Aguinaldo|Villancico|Zambomba|Belén|Peregrino|Ermita|Molinillo|Porrón|Abanderado|Trabalenguas|Adivinanza|Chiste|Refrán|Rumor|Promesa|Apuesta|Coincidencia|Sorpresa|Venganza|Paciencia|Vergüenza|Nostalgia|Envidia|Pereza|Curiosidad|Bostezo|Estornudo|Hipo|Cosquillas|Ronquido|Pesadilla|Insomnio|Resaca|Agujetas|Bronceado|Tatuaje|Peluquín|Lunar|Arruga|Hoyuelo|Zancadilla|Codazo|Carcajada|Susurro|Atasco|Peaje|Multa|Copiloto|Autostop|Gasolinera|Aparcamiento|Jet lag|Turbulencias|Souvenir|Mudanza|Hipoteca|Propina|Rebajas|Chollo|Factura|Nómina|Huelga|Jubilación|Entrevista|Becario|Ascenso|Reunión|Vacaciones|Puente aéreo|Wifi|Emoticono|Meme|Videollamada|Podcast|Hashtag|Pantallazo|Batería externa|Influencer|Suscriptor|Tráiler|Palomitas|Secuela|Superhéroe|Villano|Doble de riesgo|Alfombra roja|Autógrafo|Paparazzi|Presentador|Telenovela|Concursante|Pulsador|Jurado|Comodín|Trofeo|Fuera de juego|Mascota olímpica|Marcador|Antorcha|Hinchada|Calentamiento|Gominola|Piruleta|Algodón de azúcar|Palillo|Servilletero|Bufé|Aperitivo|Sobremesa|Digestión|Dieta|Tupperware|Abrelatas|Avalancha|Charco|Escarcha|Marea|Arrecife|Espuma|Pantano|Camuflaje|Telaraña|Madriguera|Vendimia|Tirachinas|Sonámbulo|Ventrílocuo|Hipnosis|Acertijo|Horóscopo|Talismán|Conjuro|Bola de cristal|Alienígena|Holograma|Dinastía|Trinchera|Espionaje|Antifaz|Disparate|Berrinche|Serenata|Amuleto|Boomerang|Marcapáginas|Despedida|Luna de miel|Suegra|Gemelos|Padrino|Bisabuelo|Tartamudeo'.split('|'))
 const a=saved||{coin,wins:[0,0],round:0,rounds,base}
 let pool=[]
 const seconds=()=>a.bid>6?120:90
 function deal(){
  a.round++
  a.reps=teams.map(t=>t[(a.round-1)%t.length])
  a.list=draw?Array.from({length:12},()=>draw(bag,'bidWords')):[]
  while(a.list.length<12){
   if(!pool.length)pool=bag.slice()
   a.list.push(pool.splice(Math.floor(Math.random()*pool.length),1)[0])
  }
  Object.assign(a,{undo:null,side:(coin+a.round-1)%2,bid:0,hits:0,misses:0,queue:a.list.map((_,i)=>i),shown:0,lastMark:null,phase:'bid',winner:undefined,reason:'',end:0})
 }
 function end(reason){
  a.phase='summary';a.reason=reason
  a.winner=reason==='target'?a.side:1-a.side
  a.wins[a.winner]++
 }
 function act(op,n){
  if(a.phase==='play'&&Date.now()>=a.end){end('timeout');return}
  if(a.phase==='bid'){
   if(op==='pass'&&a.bid){a.side=1-a.side;a.phase='ready';return}
   if(op!=='bid'||!Number.isInteger(n)||n<=a.bid||n>12)throw Error('Debes subir la apuesta.')
   a.bid=n
   if(n===12)a.phase='ready'
   else a.side=1-a.side
  }else if(op==='void'&&['ready','play'].includes(a.phase))end('void')
  else if(a.phase==='ready'&&op==='go'){a.phase='play';a.end=Date.now()+seconds()*1000}
  else if(a.phase==='play'&&['hit','skip','defer'].includes(op)){
   // Foto previa para poder deshacer esta pulsación.
   const undo={queue:[...a.queue],hits:a.hits,misses:a.misses,shown:a.shown,lastMark:a.lastMark}
   a.lastMark=op;const current=a.queue.shift()
   a.shown++
   if(op==='defer')a.queue.push(current)
   else if(op==='hit')a.hits++
   else a.misses++
   if(a.hits===a.bid)end('target')
   else if(a.misses>12-a.bid)end('limit')
   // Si la pulsación cerró la ronda, guarda el tiempo que quedaba.
   if(a.phase==='summary')undo.left=a.end-Date.now()
   a.undo=undo
  }else if(op==='undo'&&canUndo()){
   const {left,...before}=a.undo
   if(a.phase==='summary'){a.wins[a.winner]--;a.winner=undefined;a.reason='';a.phase='play';a.end=Date.now()+left}
   Object.assign(a,before);a.undo=null
  }else if(op==='next'&&a.phase==='summary'){
   if(a.round===rounds)a.phase='done'
   else deal()
  }else throw Error('Acción fuera de turno')
 }
 function canUndo(){
  return !!a.undo&&(a.phase==='play'||a.phase==='summary'&&a.undo.left!==undefined&&['target','limit'].includes(a.reason))
 }
 function snapshot(){
  return {seconds:seconds(),phase:a.phase,round:a.round,rounds,side:a.side,bid:a.bid,hits:a.hits,misses:a.misses,wordIndex:a.queue[0],review:a.shown>=12,pending:a.queue.length-Math.max(0,12-a.shown),wins:[...a.wins],canUndo:canUndo(),winner:a.winner,reason:a.reason,ms:Math.max(0,a.end-Date.now()),scores:a.wins.map((n,i)=>base[i]+Math.round(n*100/rounds))}
 }
 if(!saved)deal()
 return {a,act,snapshot}
}
if(typeof module!=='undefined')module.exports=auction

;
// Un bloque por tema y cinco filas de dificultad creciente.
// Cada pareja contiene pista y respuesta. Los distractores salen de la misma fila.
function ladderBank(){
 const bank=Array.from({length:5},()=>[])
 function group(topic,text){
  const rows=text.trim().split('\n')
  if(rows.length!==5)throw Error(topic)
  rows.forEach((row,i)=>{
   const items=row.split('|').map(v=>v.split('='))
   if(items.length!==10||new Set(items.map(x=>x[1])).size!==10||items.some(x=>x.length!==2))throw Error(topic+i)
   bank[i].push({topic,items})
  })
 }
 group('Fauna',`
Tiene trompa y grandes colmillos=Elefante|Lleva una concha en espiral y deja baba=Caracol|Tiene el cuello más largo entre los mamíferos=Jirafa|Animal de granja que muge y da leche=Vaca|Roedor de cola tupida que almacena nueces=Ardilla|Felino con melena en el macho adulto=León|Ave que grazna y nada en el estanque=Pato|Ladra y mueve la cola=Perro|Pequeño mamífero que maúlla=Gato|Salta y lleva a su cría en una bolsa=Canguro
Mamífero que puede volar de forma sostenida=Murciélago|Pasa de renacuajo a adulta=Rana|Tiene ocho brazos con ventosas=Pulpo|Ave antártica incapaz de volar=Pingüino|Insecto que sale de una crisálida con alas de colores=Mariposa|Construye presas con ramas=Castor|Marsupial que se alimenta de eucalipto=Koala|Reptil que puede perder la cola para escapar=Lagartija|Ave de cuello largo que suele ser rosa=Flamenco|Felino terrestre más veloz=Guepardo
Mamífero con pico de pato que pone huevos=Ornitorrinco|Ave viva de mayor tamaño=Avestruz|Pez con silueta de caballo cuyo macho incuba los huevos=Caballito de mar|Mamífero con un largo colmillo en espiral=Narval|Ave que puede volar hacia atrás de forma sostenida=Colibrí|Único cánido de esta lista=Lobo|Insecto que produce seda en su fase de oruga=Gusano de seda|Animal emblemático de los bosques de bambú=Panda gigante|Lagarto que caza con una larga lengua proyectable=Camaleón|El animal más grande conocido=Ballena azul
Mayor roedor vivo=Capibara|Reptil de gran tamaño propio de las islas de Komodo=Varano|Pariente de la jirafa con rayas en las patas=Okapi|Anfibio mexicano con branquias externas en la edad adulta=Ajolote|Primate de Madagascar con cola anillada=Lémur|Molusco cefalópodo con concha externa en espiral=Nautilo|Mamífero cubierto de escamas de queratina=Pangolín|Ave que suele poner huevos en nidos ajenos=Cuco|Gran simio de pelo rojizo de Borneo=Orangután|Pez cartilaginoso de cabeza aplanada en forma de T=Tiburón martillo
Ave neozelandesa nocturna de pico largo sin vuelo=Kiwi|Anfibio con cola y manchas amarillas típico de bosques húmedos europeos=Salamandra común|Mamífero acuático herbívoro apodado vaca marina=Manatí|Ave rapaz que rompe huesos dejándolos caer=Quebrantahuesos|Primate africano con cara azul y roja en el macho=Mandril|Felino ibérico de orejas con pinceles=Lince ibérico|Mamífero africano también llamado cerdo hormiguero=Oricteropo|Ave corredora australiana del género Dromaius=Emú|Gran molusco bivalvo que produce nácar en esta lista=Ostra|Marsupial australiano de excrementos cúbicos=Wombat`)
 group('Geografía',`
País europeo con forma de bota=Italia|País donde se encuentra la torre Eiffel=Francia|País de las pirámides de Guiza=Egipto|País sudamericano donde está Río de Janeiro=Brasil|País de la Gran Muralla=China|País de la Estatua de la Libertad de Nueva York=Estados Unidos|País al oeste de España en la península ibérica=Portugal|País de la ópera de Sídney=Australia|País de los mariachis y el tequila=México|País donde se encuentra la ciudad de Barcelona=España
Ciudad de la Sagrada Familia=Barcelona|Ciudad del Museo del Prado=Madrid|Ciudad de la Giralda=Sevilla|Ciudad del Guggenheim diseñado por Frank Gehry en España=Bilbao|Ciudad española famosa por su acueducto romano junto al Azoguejo=Segovia|Ciudad de la mezquita-catedral junto al Guadalquivir=Córdoba|Ciudad donde termina el Camino Francés de Santiago=Santiago de Compostela|Ciudad de las Artes y las Ciencias=Valencia|Ciudad donde está el teatro romano de la capital extremeña=Mérida|Ciudad del puente romano sobre el Tormes y la Casa de las Conchas=Salamanca
Río que cruza París=Sena|Río de Roma=Tíber|Río que cruza Zaragoza=Ebro|Río que pasa por Sevilla=Guadalquivir|Río que desemboca junto a Lisboa=Tajo|Río que atraviesa El Cairo=Nilo|Río que cruza Oporto=Duero|Río de Nueva Orleans=Misisipi|Río que pasa por Colonia en Alemania=Rin|Río que atraviesa Florencia=Arno
País de la ciudad de Bergen=Noruega|País de la ciudad de Cracovia=Polonia|País donde está Zúrich=Suiza|País de la ciudad de Innsbruck=Austria|País donde se sitúa Gante=Bélgica|País donde está Eindhoven=Países Bajos|País donde se encuentra Malmö=Suecia|País de la ciudad de Brno=Chequia|País de la ciudad de Odesa=Ucrania|País donde está Tesalónica=Grecia
Capital de Nepal=Katmandú|Capital de Senegal=Dakar|Capital de Vietnam=Hanói|Capital de Kenia=Nairobi|Capital de Georgia, en el Cáucaso=Tiflis|Capital de Letonia=Riga|Capital de Lituania=Vilna|Capital de Albania=Tirana|Capital de Eslovaquia=Bratislava|Capital de Armenia=Ereván`)
 group('Lengua',`
Antónimo de alto=Bajo|Antónimo de encender=Apagar|Antónimo de lleno=Vacío|Antónimo de entrar=Salir|Antónimo de ancho=Estrecho|Sabor característico del café solo sin azúcar=Amargo|Antónimo de cerca=Lejos|Antónimo de antes=Después|Antónimo de fuerte=Débil|Antónimo de húmedo=Seco
Sinónimo de veloz=Rápido|Sinónimo de alegre=Contento|Sinónimo de diminuto=Pequeño|Sinónimo de sencillo=Fácil|Sinónimo de comenzar=Empezar|Sinónimo de finalizar=Terminar|Sinónimo de hermoso=Bello|Sinónimo de enfadado=Molesto|Sinónimo de obsequio=Regalo|Sinónimo de sendero=Camino
Colectivo de ovejas=Rebaño|Colectivo de abejas que se desplazan juntas=Enjambre|Conjunto de barcos=Flota|Grupo de lobos=Manada|Conjunto de islas=Archipiélago|Conjunto de músicos que tocan bajo una batuta=Orquesta|Grupo de peces que nadan juntos=Banco|Conjunto de dientes de una persona=Dentadura|Conjunto de árboles en un terreno=Arboleda|Grupo de aves en vuelo=Bandada
Palabra acentuada en la última sílaba=Aguda|Palabra acentuada en la penúltima sílaba=Llana|Palabra acentuada en la antepenúltima sílaba=Esdrújula|Dos vocales en una misma sílaba=Diptongo|Dos vocales contiguas en sílabas distintas=Hiato|Tres vocales en una misma sílaba=Triptongo|Palabra que sustituye a un nombre=Pronombre|Palabra que expresa una acción y se conjuga=Verbo|Palabra que califica al sustantivo=Adjetivo|Parte invariable que puede modificar a un verbo=Adverbio
Exageración deliberada=Hipérbole|Imitación verbal de un sonido=Onomatopeya|Repetición de sonidos en una frase=Aliteración|Contradicción aparente entre dos términos juntos=Oxímoron|Atribución de cualidades humanas a objetos=Personificación|Contraposición de ideas opuestas=Antítesis|Identificación figurada sin usar «como»=Metáfora|Alteración del orden habitual de una oración=Hipérbaton|Repetición de palabras al principio de varios versos=Anáfora|Omisión de un elemento que se sobreentiende=Elipsis`)
 group('Deportes',`
Se disputa en un campo con once jugadores por equipo y porterías=Fútbol|Se juega con raqueta en Wimbledon=Tenis|Consiste en recorrer largos en una piscina=Natación|Se recorre el Tour de Francia en dos ruedas=Ciclismo|Se practica en un ring con guantes=Boxeo|Se intenta meter una bola en un hoyo con un palo=Golf|Se cabalgan olas sobre una tabla=Surf|Se lanzan flechas a una diana=Tiro con arco|Se derriban diez piezas con una bola=Bolos|Se juega con un balón naranja y dos aros=Baloncesto
Se juega por sets con remates sobre una red y seis jugadores por lado=Voleibol|Se usa un volante en vez de pelota=Bádminton|Se juega con disco y patines sobre hielo=Hockey sobre hielo|Se disputa en piscina con porterías=Waterpolo|Se emplean florete y sable=Esgrima|Combina natación, ciclismo y carrera=Triatlón|Arte marcial creado por Jigoro Kano que incluye proyecciones sobre tatami=Judo|Se salta con una vara flexible=Pértiga|Se juega en una pista con paredes y pala perforada=Pádel|Se busca un ensayo con balón ovalado=Rugby
Saque directo de tenis que el rival no llega a tocar=Ace|En golf, un golpe por debajo del par=Birdie|En baloncesto, encestar desde más allá del arco=Triple|En fútbol, tres goles de un mismo jugador en un partido=Hat-trick|En boxeo, victoria por fuera de combate=KO|En ajedrez, ataque al rey sin escapatoria=Jaque mate|En ciclismo, grupo principal de corredores=Pelotón|En atletismo, objeto que se entrega en relevos=Testigo|En fútbol, saque desde la esquina=Córner|En tenis, golpe previo al bote de la pelota=Volea
País de origen del sumo=Japón|País de origen del taekwondo moderno en la península coreana=Corea del Sur|País donde nació la capoeira=Brasil|País donde se originaron los Juegos Olímpicos antiguos=Grecia|País anfitrión del Mundial de fútbol masculino de 1982=España|País de origen del Tour de ciclismo que acaba habitualmente en París=Francia|País donde se disputa el Giro ciclista=Italia|País donde se celebra el torneo de tenis de Melbourne=Australia|País del circuito de Silverstone=Reino Unido|País donde se disputa el torneo de tenis de Indian Wells=Estados Unidos
Disciplina que combina esquí de fondo y tiro=Biatlón|Prueba de diez disciplinas de atletismo=Decatlón|Prueba atlética combinada de siete disciplinas=Heptatlón|Disciplina con dos barras a distinta altura=Barras asimétricas|Estilo de natación con patada de delfín y brazos simultáneos=Mariposa|Deporte que usa piedras y escobas sobre hielo=Curling|Deporte de combate con espada de bambú=Kendo|Juego ecuestre por equipos con mazos=Polo|Modalidad de gimnasia con cinta y mazas=Rítmica|Deporte de pala en una pista cerrada con pared frontal y pelota de goma pequeña=Squash`)
 group('Cocina',`
Cítrico que comparte nombre con un color entre el rojo y el amarillo=Naranja|Ingrediente principal de las palomitas=Maíz|Ingrediente de una tortilla francesa clásica=Huevo|Fruto del que se obtiene el aceite de oliva=Aceituna|Cereal con el que se hace el pan blanco tradicional=Trigo|Ingrediente principal del guacamole=Aguacate|De sus semillas se hace el chocolate=Cacao|Fruta amarilla y ácida de la limonada=Limón|Hortaliza naranja que comen los conejos=Zanahoria|Tubérculo que se corta en bastones para freír=Patata
Plato valenciano de arroz cocinado en recipiente ancho=Paella|Sopa fría andaluza de tomate, pepino y pimiento=Gazpacho|Dulce navideño de almendra y miel=Turrón|Rebanada empapada en leche y huevo que se fríe en Semana Santa=Torrija|Guiso asturiano de fabes=Fabada|Crema cordobesa de tomate y pan con huevo y jamón=Salmorejo|Masa frita alargada típica del desayuno español=Churro|Preparación de huevo, leche y caramelo al baño maría=Flan|Embutido rojo con pimentón=Chorizo|Sopa madrileña de fideos seguida de garbanzos y carnes=Cocido
País de origen del risotto=Italia|País de origen del sushi=Japón|País de origen del taco al pastor=México|País sudamericano célebre por la feijoada con frijoles negros=Brasil|País europeo famoso por los cruasanes y el queso brie=Francia|País donde nació la ensalada Waldorf=Estados Unidos|País del que procede el pad thai=Tailandia|País de origen del bacalao a Brás=Portugal|País de origen de la ensalada de tomate, pepino, aceitunas y feta conocida como horiatiki=Grecia|País asociado a la fondue de queso de los Alpes en esta lista=Suiza
Especia de los estigmas de una flor que da color al arroz=Azafrán|Especia obtenida de la corteza de un árbol=Canela|Hierba característica del pesto genovés=Albahaca|Semilla molida usada para preparar tahini=Sésamo|Legumbre tradicional del hummus=Garbanzo|Cereal para hacer malta cervecera tradicional=Cebada|Hierba de hojas alargadas que da nombre a una salsa para cordero inglesa de sabor mentolado=Menta|Especia hecha con pimientos secos molidos=Pimentón|Botón floral seco que se pincha en cebollas para aromatizar caldos=Clavo de olor|Raíz picante usada en el gari japonés=Jengibre
Cocer brevemente en agua hirviendo y enfriar=Escaldar|Cocer un alimento en su propio jugo dentro de un envoltorio=En papillote|Pasar por harina, huevo y pan rallado=Empanar|Recuperar los jugos pegados a una sartén con líquido=Desglasar|Mezclar dos líquidos inmiscibles en pequeñas gotas=Emulsionar|Dorar la superficie con calor superior=Gratinar|Concentrar una salsa por evaporación=Reducir|Cortar verduras en tiras finas=Juliana|Pasar una harina por un cedazo=Tamizar|Cocer un huevo sin cáscara en agua sin que hierva a borbotones=Escalfar`)
 group('Ciencia',`
Estado del agua en un cubito congelado=Sólido|Estado del agua en un vaso a temperatura ambiente=Líquido|Estado del vapor de agua=Gaseoso|Fuerza que atrae los objetos hacia la Tierra=Gravedad|Lo que oímos cuando vibra una cuerda=Sonido|Energía visible que permite ver=Luz|Aparato que mide la temperatura=Termómetro|Instrumento para medir el paso de las horas=Reloj|Instrumento con aguja imantada para orientarse=Brújula|Objeto que atrae hierro sin tocarlo=Imán
Paso de sólido a líquido=Fusión|Paso de líquido a gas en la superficie=Evaporación|Paso de vapor a líquido=Condensación|Paso de líquido a sólido=Solidificación|Paso directo de sólido a gas=Sublimación|Proceso por el que una planta usa luz para producir azúcares=Fotosíntesis|Devolución de la luz por un espejo=Reflexión|Cambio de dirección de la luz al pasar del aire al agua=Refracción|Giro de un planeta sobre su eje=Rotación|Movimiento de la Tierra alrededor del Sol=Traslación
Partícula con carga negativa del átomo=Electrón|Partícula del núcleo atómico con carga positiva=Protón|Partícula sin carga del núcleo atómico=Neutrón|Unidad básica de los seres vivos=Célula|Molécula que almacena la información genética celular=ADN|Pigmento verde de las plantas=Clorofila|Gas que absorben las plantas para fijar carbono=Dióxido de carbono|Molécula formada por tres átomos de oxígeno=Ozono|Unidad de frecuencia del sistema internacional=Hercio|Unidad de fuerza del sistema internacional=Newton
Elemento químico de símbolo Pb=Plomo|Elemento químico de símbolo Fe=Hierro|Elemento químico de símbolo Sn=Estaño|Elemento químico de símbolo Hg=Mercurio|Elemento químico de símbolo Ag=Plata|Elemento químico de símbolo Cl=Cloro|Elemento químico de símbolo Mg=Magnesio|Elemento químico de símbolo Si=Silicio|Elemento químico de símbolo He=Helio|Elemento químico de símbolo Zn=Zinc
Unidad del sistema internacional para la presión=Pascal|Unidad del sistema internacional para el trabajo mecánico=Julio|Unidad del sistema internacional para la potencia=Vatio|Unidad del sistema internacional para la capacidad eléctrica=Faradio|Unidad del sistema internacional para la carga eléctrica=Culombio|Unidad del sistema internacional para la intensidad luminosa=Candela|Unidad del sistema internacional para la cantidad de sustancia=Mol|Unidad del sistema internacional para el flujo magnético=Weber|Unidad del sistema internacional para la temperatura termodinámica=Kelvin|Unidad del sistema internacional para la actividad radiactiva=Becquerel`)
 group('Música',`
Instrumento de seis cuerdas que se toca en el flamenco=Guitarra|Tiene teclas blancas y negras y martillos internos=Piano|Se apoya bajo la barbilla y usa arco=Violín|Se golpea con baquetas y tiene dos parches en su forma clásica=Tambor|Se toca soplando y tapando agujeros con los dedos en su versión dulce=Flauta|Instrumento de metal con tres pistones habitual en el mariachi=Trompeta|Tiene fuelle y botones o teclas=Acordeón|Tiene cuerdas verticales y marco triangular=Arpa|Se agitan de dos en dos y contienen semillas en su versión tradicional=Maracas|Se toca con una varilla y tiene tres lados=Triángulo
Grupo británico de Liverpool formado por John, Paul, George y Ringo=The Beatles|Grupo de Freddie Mercury=Queen|Grupo sueco que cantó Waterloo=ABBA|Banda de Mick Jagger=The Rolling Stones|Dúo francés de música electrónica con cascos de robot=Daft Punk|Banda irlandesa liderada por Bono=U2|Grupo español de Ana Torroja y los hermanos Cano=Mecano|Banda británica de Chris Martin=Coldplay|Grupo estadounidense liderado por Kurt Cobain=Nirvana|Banda australiana que grabó Back in Black=AC/DC
Símbolo que eleva una nota un semitono=Sostenido|Símbolo que baja una nota un semitono=Bemol|Signo que cancela una alteración=Becuadro|Conjunto de cinco líneas musicales=Pentagrama|Signo que indica una pausa en música=Silencio|Unidad de pulsos delimitada por barras en una partitura=Compás|Velocidad de ejecución de una pieza=Tempo|Aumento gradual del volumen=Crescendo|Distancia musical de ocho grados=Octava|Conjunto de notas que suenan a la vez formando una unidad armónica=Acorde
Compositor de La flauta mágica=Mozart|Compositor del ballet El lago de los cisnes=Chaikovski|Compositor de la ópera Carmen=Bizet|Compositor de La traviata=Verdi|Compositor del Bolero estrenado en 1928=Ravel|Compositor de la suite El carnaval de los animales=Saint-Saëns|Compositor de la ópera El barbero de Sevilla estrenada en 1816=Rossini|Compositor de los Conciertos de Brandeburgo=Bach|Compositor de El amor brujo=Manuel de Falla|Compositor de la ópera Turandot=Puccini
Instrumento de doble lengüeta que suele dar el la para afinar la orquesta=Oboe|Instrumento grave de doble lengüeta y tubo plegado=Fagot|Instrumento de lengüeta simple con tubo cilíndrico habitual en orquesta=Clarinete|Instrumento de metal con vara deslizante=Trombón|Instrumento de viento metal de registro más grave entre estas opciones=Tuba|Instrumento de cuerda frotada entre el violín y el violonchelo por registro=Viola|Instrumento de cuerda frotada más grave de la orquesta habitual=Contrabajo|Instrumento de teclado que pulsa cuerdas con plectros=Clavecín|Instrumento de percusión de láminas de madera con resonadores de tubo tradicional de Guatemala=Marimba|Instrumento de teclado con tubos que suele encontrarse en iglesias=Órgano`)
 group('Historia',`
Pueblo antiguo que construyó las pirámides de Guiza=Egipcios|Pueblo de la Antigüedad que construyó el Coliseo=Romanos|Pueblo escandinavo de navegantes en barcos largos=Vikingos|Civilización de los Andes que construyó Machu Picchu=Incas|Pueblo que fundó Tenochtitlan=Mexicas|Pueblo antiguo de Atenas y Esparta=Griegos|Pueblo de la Antigüedad que fundó Cartago=Fenicios|Pueblo mesoamericano de la ciudad de Tikal=Mayas|Pueblo de Gengis Kan=Mongoles|Pueblo antiguo de la ciudad de Babilonia=Babilonios
Navegante que llegó al Caribe en 1492=Cristóbal Colón|Emperador francés derrotado en Waterloo=Napoleón Bonaparte|Reina del antiguo Egipto aliada de Marco Antonio=Cleopatra|Primer presidente de Estados Unidos=George Washington|Reina de Castilla casada con Fernando de Aragón=Isabel I|Emperador romano que da nombre al mes de agosto=Augusto|Primer humano en pisar la Luna=Neil Armstrong|Militar cartaginés que cruzó los Alpes con elefantes=Aníbal|Líder de la independencia india asociado a la no violencia=Mahatma Gandhi|Primer ser humano en viajar al espacio=Yuri Gagarin
Año de inicio de la Revolución francesa=1789|Año de inicio de la Primera Guerra Mundial=1914|Año del final de la Segunda Guerra Mundial=1945|Año de la Constitución española vigente aprobada tras el franquismo=1978|Año de la declaración de independencia de Estados Unidos=1776|Año del hundimiento del Titanic=1912|Año de los Juegos Olímpicos de Barcelona=1992|Año del golpe que dio inicio a la Guerra Civil española=1936|Año de la batalla de Waterloo=1815|Año de la llegada de Colón a América=1492
Primera mujer que recibió un Nobel=Marie Curie|Primera mujer en viajar al espacio=Valentina Tereshkova|Aviadora que cruzó sola el Atlántico en 1932=Amelia Earhart|Reina inglesa hija de Enrique VIII y Ana Bolena=Isabel I de Inglaterra|Enfermera británica conocida como la dama de la lámpara=Florence Nightingale|Matemática vinculada a la máquina analítica de Babbage=Ada Lovelace|Activista española que defendió el voto femenino en las Cortes de 1931=Clara Campoamor|Joven francesa asociada al sitio de Orleans=Juana de Arco|Emperatriz rusa apodada la Grande=Catalina II|Activista que se negó a ceder su asiento en Montgomery=Rosa Parks
Ciudad romana sepultada por el Vesubio en el año 79 entre estas opciones=Pompeya|Ciudad donde se firmó el tratado de 1919 que impuso las condiciones de paz a Alemania=Versalles|Ciudad japonesa atacada con la primera bomba atómica en guerra=Hiroshima|Ciudad sede de la conferencia de 1945 en Crimea=Yalta|Capital del Imperio bizantino=Constantinopla|Ciudad donde fue asesinado el archiduque Francisco Fernando=Sarajevo|Ciudad alemana asociada a los juicios contra los dirigentes nazis=Núremberg|Ciudad sede del Congreso europeo de 1814 y 1815=Viena|Capital del Imperio inca=Cuzco|Ciudad andaluza donde se promulgó la Constitución de 1812=Cádiz`)
 group('Arte y literatura',`
Personaje de cuento cuya nariz crece al mentir=Pinocho|Personaje que pierde un zapato de cristal=Cenicienta|Niña que lleva comida a su abuela y se topa con el lobo=Caperucita Roja|Niña que sigue a un conejo blanco hasta una madriguera=Alicia|Niño de Nunca Jamás que no quiere crecer=Peter Pan|Joven de cuento que vive con siete enanitos=Blancanieves|Personaje de cuento que trepa por una planta gigante de habichuelas=Juan|Personaje de cuento que deja caer su larga trenza desde una torre=Rapunzel|Niño de la selva criado por lobos=Mowgli|Niña que prueba la sopa de tres osos=Ricitos de Oro
Escudero de don Quijote=Sancho Panza|Detective que vive en Baker Street=Sherlock Holmes|Marinero que naufraga en una isla y conoce a Viernes=Robinson Crusoe|Acompañante de aventuras de Tom Sawyer que da título a otra novela=Huckleberry Finn|Capitán del submarino Nautilus=Nemo|Vampiro de la novela de Bram Stoker=Drácula|Niño huérfano de Dickens que pide otra ración de comida=Oliver Twist|Joven enamorada de Romeo=Julieta|Hidalgo que confunde molinos con gigantes=Don Quijote|Joven que visita asteroides y cuida una rosa=El principito
Autor de Veinte mil leguas de viaje submarino=Julio Verne|Autora de Harry Potter=J. K. Rowling|Autor de El hobbit=J. R. R. Tolkien|Autora de Orgullo y prejuicio=Jane Austen|Autor de La isla del tesoro=Robert Louis Stevenson|Autora de Frankenstein=Mary Shelley|Autor de Los miserables=Victor Hugo|Autor de El retrato de Dorian Gray=Oscar Wilde|Autora de Asesinato en el Orient Express=Agatha Christie|Autor de La casa de Bernarda Alba=Federico García Lorca
Autor de El grito=Edvard Munch|Pintor de La joven de la perla=Vermeer|Autor de El nacimiento de Venus conservado en los Uffizi=Botticelli|Pintor de la serie Nenúfares=Claude Monet|Pintora mexicana de Las dos Fridas=Frida Kahlo|Autor del fresco La creación de Adán de la Capilla Sixtina=Miguel Ángel|Pintor de La ronda de noche=Rembrandt|Autor de Los fusilamientos del 3 de mayo=Goya|Autor de El beso de fondo dorado de la Galería Belvedere=Gustav Klimt|Autor del fresco La escuela de Atenas=Rafael
Autor de Pedro Páramo=Juan Rulfo|Autora de Nada, premio Nadal de 1944=Carmen Laforet|Autor de La colmena=Camilo José Cela|Autor de La ciudad y los perros=Mario Vargas Llosa|Autora de La casa de los espíritus=Isabel Allende|Autor de Ficciones=Jorge Luis Borges|Autor de Niebla=Miguel de Unamuno|Autor de Luces de bohemia=Valle-Inclán|Autor de El camino, protagonizada por Daniel el Mochuelo=Miguel Delibes|Autora de Los pazos de Ulloa=Emilia Pardo Bazán`)
 group('Tecnología',`
Dispositivo que mueve el cursor al deslizarlo por la mesa=Ratón|Dispositivo con letras y barra espaciadora=Teclado|Dispositivo que saca documentos en papel=Impresora|Pantalla de sobremesa que muestra la imagen del ordenador=Monitor|Aparato que recoge tu voz=Micrófono|Periféricos que se colocan en los oídos para escuchar sonido=Auriculares|Dispositivo que convierte una hoja de papel en imagen digital=Escáner|Cámara del ordenador para videollamadas=Webcam|Mando de videojuegos con palancas y botones=Gamepad|Aparato que muestra una presentación sobre una pared=Proyector
Tecla que permite escribir letras capitales mientras se mantiene pulsada=Mayús|Tecla que suele confirmar una acción=Intro|Tecla que suele cancelar o cerrar un menú=Esc|Tecla que borra el carácter a la izquierda del cursor=Retroceso|Tecla que borra el carácter a la derecha del cursor=Supr|Tecla que avanza al siguiente campo de un formulario=Tabulador|Tecla que lleva al principio de una línea=Inicio|Tecla que lleva al extremo derecho de una línea de texto=Fin|Tecla que suele actualizar una web en Windows=F5|Tecla que alterna la pantalla completa en muchos navegadores de Windows=F11
Formato habitual de fotos con compresión con pérdida=JPEG|Formato de imagen que admite transparencia y se usa para capturas sin pérdida=PNG|Formato vectorial basado en XML=SVG|Formato de documentos portátiles creado por Adobe=PDF|Extensión de archivo de texto sin formato=TXT|Formato de audio comprimido de la familia MPEG Layer III=MP3|Formato de archivo comprimido que puede agrupar carpetas=ZIP|Formato de hoja de cálculo de Excel moderno=XLSX|Formato de texto tabular separado por comas=CSV|Formato de vídeo contenedor MPEG-4 Parte 14=MP4
Lenguaje de marcado que estructura una página web=HTML|Lenguaje de estilos para páginas web=CSS|Lenguaje habitual de programación que ejecutan los navegadores de forma nativa=JavaScript|Lenguaje de consultas de bases de datos relacionales=SQL|Sistema de control de versiones creado por Linus Torvalds=Git|Lenguaje de servidor con el que está desarrollado WordPress=PHP|Lenguaje creado por Guido van Rossum=Python|Formato de intercambio de datos con objetos y arrays inspirado en JavaScript=JSON|Lenguaje de marcado extensible con etiquetas personalizables=XML|Lenguaje de programación cuyo nombre coincide con una isla de Indonesia=Java
Siglas de la unidad central de procesamiento=CPU|Siglas de la unidad de procesamiento gráfico=GPU|Siglas de memoria de acceso aleatorio=RAM|Siglas de una unidad de estado sólido=SSD|Siglas de la interfaz de programación de aplicaciones=API|Siglas del modelo de objetos del documento de una web=DOM|Siglas del sistema de nombres de dominio=DNS|Siglas en inglés de la interfaz gráfica de usuario=GUI|Siglas del sistema de posicionamiento global=GPS|Siglas del bus serie universal=USB`)
 group('Oficios',`
Corta y peina el cabello=Peluquero|Amasa y hornea barras y hogazas=Panadero|Cuida la salud de las mascotas=Veterinario|Apaga incendios y realiza rescates=Bombero|Atiende a los comensales en un restaurante=Camarero|Conduce un taxi=Taxista|Reparte cartas a domicilio=Cartero|Enseña a los alumnos en clase=Profesor|Cuida y poda las plantas de un parque=Jardinero|Repara zapatos y botas=Zapatero
Arregla fugas en las tuberías=Fontanero|Trabaja la madera para hacer muebles=Carpintero|Instala enchufes y cableado=Electricista|Levanta muros con ladrillos=Albañil|Diseña edificios y firma sus planos=Arquitecto|Repara cerraduras=Cerrajero|Ajusta el motor de un coche=Mecánico|Confecciona trajes a medida=Sastre|Cultiva la tierra para obtener cosechas=Agricultor|Trabaja el hierro en una fragua=Herrero
Prepara y sirve cafés de especialidad=Barista|Elabora vasijas de barro en un torno=Alfarero|Cuida colmenas para obtener miel=Apicultor|Trabaja la piedra para construir muros=Cantero|Fabrica barriles de madera=Tonelero|Acompaña a turistas y explica los monumentos=Guía|Organiza y presta libros en una biblioteca=Bibliotecario|Elabora mapas=Cartógrafo|Estudia restos materiales de sociedades antiguas=Arqueólogo|Se ocupa del cuidado de los pies=Podólogo
Asesora sobre vinos en un restaurante=Sumiller|Dirige técnicamente la elaboración del vino=Enólogo|Cultiva la vid=Viticultor|Trabaja metales preciosos para crear adornos=Orfebre|Repara la cubierta de libros deteriorados=Encuadernador|Fabrica y repara instrumentos de cuerda=Lutier|Diseña los movimientos de una danza=Coreógrafo|Crea el vestuario de una obra teatral=Figurinista|Presta su voz a personajes en otro idioma=Actor de doblaje|Construye muebles finos de madera=Ebanista
Estudia la distribución de las poblaciones humanas=Demógrafo|Estudia las monedas y medallas=Numismático|Investiga el origen de las palabras=Etimólogo|Estudia las aves=Ornitólogo|Investiga los insectos=Entomólogo|Estudia los hongos=Micólogo|Analiza la escritura de documentos antiguos=Paleógrafo|Estudia los fósiles=Paleontólogo|Mide el terreno para elaborar planos detallados=Topógrafo|Evalúa riesgos mediante cálculos estadísticos en seguros=Actuario`)
 group('Viajes y transportes',`
Lugar donde despegan los aviones=Aeropuerto|Lugar donde atracan los barcos=Puerto|Alojamiento que ofrece habitaciones y recepción=Hotel|Equipaje con asa que suele llevar ruedas=Maleta|Documento de viaje que puede llevar visados=Pasaporte|Vehículo de dos ruedas que se mueve con pedales=Bicicleta|Transporte urbano que circula bajo tierra en túneles=Metro|Vehículo que vuela gracias a un gran rotor superior=Helicóptero|Embarcación que avanza con el viento en sus velas=Velero|Zona de la estación junto a la vía donde esperas el tren=Andén
Parte del coche donde se guarda el equipaje=Maletero|Sirve para indicar un giro con una luz parpadeante=Intermitente|Espejo para ver lo que queda detrás del vehículo=Retrovisor|Cristal delantero que protege del viento=Parabrisas|Mide la velocidad de un vehículo=Velocímetro|Mide la distancia acumulada por un coche=Cuentakilómetros|Pedal que desacopla el motor de la caja de cambios=Embrague|Dispositivo inflable que amortigua un choque=Airbag|Pieza circular que gira el conductor para dirigir el coche=Volante|Mecanismo que permite detener el vehículo al pisar un pedal=Freno
Extremo delantero de un barco=Proa|Extremo trasero de un barco=Popa|Lado izquierdo de un barco mirando hacia delante=Babor|Lado derecho de un barco mirando hacia delante=Estribor|Pieza que se echa al fondo para evitar la deriva=Ancla|Palo vertical que sostiene las velas=Mástil|Cuerpo principal de una embarcación=Casco|Superficie exterior por la que se camina en un barco=Cubierta|Habitación para dormir en un barco=Camarote|Pieza sumergida que dirige el rumbo del barco=Timón
Ciudad andaluza donde se visita la Alhambra=Granada|Ciudad que alberga la Sagrada Familia=Barcelona|Ciudad italiana famosa por su torre inclinada=Pisa|Destino turco donde se encuentra Santa Sofía=Estambul|Ciudad del Reino Unido donde está el palacio de Buckingham=Londres|Ciudad brasileña con el Cristo Redentor en el Corcovado=Río de Janeiro|Ciudad española donde se encuentra la plaza del Obradoiro=Santiago de Compostela|Capital europea donde se visita el Atomium=Bruselas|Ciudad australiana con una ópera que recuerda a unas velas=Sídney|Ciudad marroquí famosa por la plaza de Yamaa el Fna=Marrakech
Instrumento que mide la altura de vuelo=Altímetro|Instrumento que indica la velocidad vertical de una aeronave=Variómetro|Instrumento que muestra la inclinación respecto al horizonte=Horizonte artificial|Cuerpo central de un avión que alberga la cabina=Fuselaje|Distancia entre las puntas de las alas=Envergadura|Superficie móvil del ala que controla el alabeo=Alerón|Movimiento del avión alrededor de su eje vertical=Guiñada|Movimiento de subir o bajar el morro de un avión=Cabeceo|Conjunto de ruedas y soportes que permite rodar por la pista=Tren de aterrizaje|Parte posterior del avión que agrupa sus superficies de cola=Empenaje`)
 group('Adivinanzas',`
Oro parece, plata no es=Plátano|Blanca por dentro, verde por fuera. Si quieres que te lo diga, espera=Pera|Tengo agujas y no sé coser, tengo números y no sé leer=Reloj|Vuelo de noche, duermo de día y nunca verás plumas en ala mía=Murciélago|Tiene dientes y no come, tiene cabeza y no es hombre=Ajo|Soy ave de grandes ojos, cara seria y gran saber, y salgo al campo de noche=Búho|Una señora muy aseñorada que siempre va en coche y siempre va mojada=Lengua|Te la digo y no me entiendes, te la repito y no me comprendes=Tela|Agua pasa por mi casa, cate de mi corazón=Aguacate|Redonda como un queso, sale de noche y nadie le da un beso=Luna
Cuanto más le quitas, más grande es=Agujero|Cuanto más hay, menos se ve=Oscuridad|Va de pueblo en pueblo sin moverse del suelo=Camino|Si dices mi nombre, desaparezco=Silencio|Vuela sin alas, silba sin boca y no se deja ver=Viento|Cuando baja la lluvia, yo subo=Paraguas|Tengo hojas y no soy árbol, tengo lomo y no soy caballo=Libro|Cuanto más seca, más mojada está=Toalla|Es tuyo, pero los demás lo usan más que tú=Nombre|Siempre va pegada a ti y se marcha si apagas la luz=Sombra
Dos hermanas diligentes que caminan al compás, con el pico por delante y los ojos por detrás=Tijeras|Cuanto más lava, más sucia va=Agua|Tiene ciudades sin casas, ríos sin peces y bosques sin árboles=Mapa|Una casita con dos ventanitas. Si la miras, te pones bizco=Nariz|Tiene cuello y no tiene cabeza=Botella|Tiene agua y no la bebe, tiene carne y no la come=Coco|Lana sube, lana baja=Navaja|Treinta caballitos blancos en una colina roja que muerden y están quietos=Dientes|En alto vive, en alto mora, en alto teje la tejedora=Araña|Ave tengo yo por nombre y es llana mi condición=Avellana
Cuando lo compran es negro, cuando lo usan es rojo y cuando lo tiran es gris=Carbón|Lo tiene el pobre, le falta al rico y, si lo comes, mueres=Nada|Tiene boca y no habla, tiene lecho y no duerme=Río|Quien lo hace lo vende, quien lo compra no lo usa y quien lo usa no lo ve=Ataúd|Contesta en todos los idiomas sin haber estudiado ninguno=Eco|Sube al piso de arriba y baja al de abajo sin moverse del sitio=Escalera|Pesa menos que una pluma y nadie la aguanta diez horas seguidas=Respiración|Si lo tienes, quieres compartirlo. Si lo compartes, ya no lo tienes=Secreto|Da la vuelta al mundo sin salir de su esquina=Sello|Se puede romper sin tocarla, solo con no cumplirla=Promesa
Camina a cuatro patas por la mañana, a dos al mediodía y a tres al anochecer=Ser humano|Aparece una vez en un minuto, dos en un momento y ninguna en un siglo=Letra M|Somos doce hermanos, yo el segundo nací y soy el más pequeño=Febrero|Si le das de comer, vive. Si le das de beber, muere=Fuego|Derriba murallas, borra recuerdos y nadie lo detiene=Tiempo|Es redonda, flota en el aire y deja de existir si la tocas=Burbuja|Nace del fuego y sube al cielo sin escalera=Humo|Un árbol con doce ramas, cada rama con unos treinta nidos=Año|Cinco hermanos muy unidos, uno gordo y cuatro finos=Dedos|Por mucho que camines hacia él, siempre está igual de lejos=Horizonte
`)
 group('Cine y series',`
Película con la princesa Elsa=Frozen|Película con Woody y Buzz Lightyear=Toy Story|Película con el ogro que vive en una ciénaga=Shrek|Película con Simba y Mufasa=El rey león|Película en la que Marlin cruza el océano por su hijo=Buscando a Nemo|Película con Rayo McQueen=Cars|Película con una rata cocinera en París=Ratatouille|Película con un robot que limpia la Tierra=WALL-E|Película con una casa que vuela atada a globos=Up|Película con Miguel en la Tierra de los Muertos=Coco
Serie con Walter White=Breaking Bad|Serie de atracadores con mono rojo y careta de Dalí=La casa de papel|Serie con Rachel, Ross y Monica=Friends|Serie con Homer y Bart=Los Simpson|Serie con Sheldon Cooper=The Big Bang Theory|Serie con Eleven y el Mundo del Revés=Stranger Things|Serie con el Trono de Hierro=Juego de tronos|Serie de la familia Alcántara=Cuéntame cómo pasó|Serie de la comunidad de Desengaño 21=Aquí no hay quien viva|Serie coreana con un concurso mortal de juegos infantiles=El juego del calamar
Director de Titanic=James Cameron|Director de Tiburón=Steven Spielberg|Director de Pulp Fiction=Quentin Tarantino|Director de Psicosis=Alfred Hitchcock|Director de Volver=Pedro Almodóvar|Director de Origen, con Leonardo DiCaprio=Christopher Nolan|Director de Los otros=Alejandro Amenábar|Director de El laberinto del fauno=Guillermo del Toro|Director de Eduardo Manostijeras=Tim Burton|Directora de Barbie=Greta Gerwig
Protagonista de Forrest Gump=Tom Hanks|Joker en El caballero oscuro=Heath Ledger|Intérprete de Neo en Matrix=Keanu Reeves|Intérprete del capitán Jack Sparrow=Johnny Depp|Intérprete de Hermione Granger en el cine=Emma Watson|Oscar por No es país para viejos=Javier Bardem|Intérprete de Iron Man en Los Vengadores=Robert Downey Jr.|Protagonista de Gladiator, del año 2000=Russell Crowe|Vito Corleone en la primera El padrino=Marlon Brando|Protagonista de Pretty Woman junto a Richard Gere=Julia Roberts
Primera película que ganó el Oscar principal=Alas|Película surcoreana que ganó el Oscar principal en 2020=Parásitos|Película con el café de Rick=Casablanca|Película en la que se susurra «Rosebud»=Ciudadano Kane|Película de Fellini con un baño en la Fontana di Trevi=La dolce vita|Película de Kubrick ambientada en el hotel Overlook=El resplandor|Película de replicantes en Los Ángeles de 2019=Blade Runner|Película de Garci con el primer Oscar para una cinta española=Volver a empezar|Película muda de Fritz Lang con una mujer robot=Metrópolis|Película de Berlanga sobre un enterrador que hereda un oficio terrible=El verdugo
`)
 group('Cuerpo humano',`
Late sin descanso dentro del pecho=Corazón|Órgano con el que pensamos=Cerebro|Órgano que usamos para ver=Ojo|Parte de la cara con la que olemos=Nariz|Articulación que dobla la pierna=Rodilla|Articulación que dobla el brazo por la mitad=Codo|Une la cabeza con el tronco=Cuello|Une la mano con el antebrazo=Muñeca|Dedo más grueso de la mano=Pulgar|Une el pie con la pierna=Tobillo
Órganos con los que respiramos=Pulmones|Órganos que filtran la sangre y producen orina=Riñones|Órgano donde actúan los jugos gástricos=Estómago|Órgano que fabrica la bilis=Hígado|Órgano más extenso del cuerpo=Piel|Huesos que protegen el corazón y los pulmones=Costillas|Conducto que lleva el aire de la laringe a los bronquios=Tráquea|Depósito donde se almacena la orina=Vejiga|Tubo que lleva la comida al estómago=Esófago|Tramo que absorbe la mayor parte de los nutrientes=Intestino delgado
Hueso más largo del cuerpo=Fémur|Hueso móvil de la cara que permite masticar=Mandíbula|Hueso de la frente=Frontal|Hueso triangular de la parte alta de la espalda=Omóplato|Hueso que une el esternón con el hombro=Clavícula|Hueso situado delante de la rodilla=Rótula|Hueso entre el hombro y el codo=Húmero|Hueso principal de la espinilla=Tibia|Hueso delgado paralelo a la tibia=Peroné|Hueso plano en el centro del pecho=Esternón
Células que transportan el oxígeno=Glóbulos rojos|Fragmentos celulares que ayudan a coagular la sangre=Plaquetas|Células que transmiten los impulsos nerviosos=Neuronas|Células que combaten las infecciones=Glóbulos blancos|Capa transparente delante del iris=Córnea|Capa del ojo sensible a la luz=Retina|Músculo principal de la respiración=Diafragma|Unen los músculos a los huesos=Tendones|Unen unos huesos con otros en las articulaciones=Ligamentos|Pigmento que da color a la piel=Melanina
Hueso más pequeño del cuerpo=Estribo|Arteria más grande del cuerpo=Aorta|Órgano que produce la insulina=Páncreas|Glándula del cuello que regula el metabolismo=Tiroides|Músculo más largo del cuerpo, que cruza el muslo=Sartorio|Hueso del cuello que no se articula con ningún otro=Hioides|Parte del encéfalo que coordina el equilibrio=Cerebelo|Estructura del oído interno con forma de caracol=Cóclea|Glándula que segrega melatonina=Glándula pineal|Une los gemelos con el talón=Tendón de Aquiles
`)
 group('Espacio y planeta Tierra',`
Estrella alrededor de la que gira la Tierra=Sol|Astro que vemos llena, nueva o creciente=Luna|Planeta que recorre el robot Perseverance=Marte|Planeta con los anillos más llamativos=Saturno|Planeta más grande del sistema solar=Júpiter|Planeta en el que vivimos=Tierra|Cuerpo helado que muestra una cola al acercarse al Sol=Cometa|Vehículo que lleva astronautas al espacio=Cohete|Instrumento para observar los astros de cerca=Telescopio|Grupo de estrellas que forma un dibujo en el cielo=Constelación
Galaxia en la que está el sistema solar=Vía Láctea|Planeta más pequeño del sistema solar=Mercurio|Planeta con la superficie más caliente=Venus|Planeta más lejano del Sol=Neptuno|Planeta que gira casi tumbado=Urano|Planeta enano que fue el noveno planeta hasta 2006=Plutón|Astronauta del «gran salto para la humanidad»=Neil Armstrong|Cosmonauta que dio la primera vuelta a la Tierra en 1961=Yuri Gagarin|Perra que orbitó la Tierra en 1957=Laika|Misión del primer alunizaje con tripulación=Apolo 11
Capa de gases que rodea la Tierra=Atmósfera|Capa sólida más externa de la Tierra=Corteza|Capa terrestre entre la corteza y el núcleo=Manto|Parte central de la Tierra=Núcleo|Roca fundida que sigue bajo la superficie=Magma|Roca fundida que ya ha salido del volcán=Lava|Punto de la superficie situado sobre el foco de un terremoto=Epicentro|Ola gigante causada por un terremoto submarino=Tsunami|Línea imaginaria que separa los hemisferios norte y sur=Ecuador|Línea imaginaria de referencia que pasa por Greenwich=Meridiano cero
Luna más grande de Júpiter=Ganímedes|Luna más grande de Saturno=Titán|Luna de Júpiter con gran actividad volcánica=Ío|Luna de Júpiter con nombre de continente=Europa|Luna más grande de Plutón=Caronte|Luna más grande de Neptuno=Tritón|Mayor de las dos lunas de Marte=Fobos|Menor de las dos lunas de Marte=Deimos|Luna de Saturno que expulsa chorros de hielo desde su polo sur=Encélado|Luna más grande de Urano=Titania
Estrella más cercana al Sol=Próxima Centauri|Estrella más brillante del cielo nocturno=Sirio|Supergigante roja en el hombro de Orión=Betelgeuse|Estrella que señala el norte=Estrella Polar|Gran galaxia espiral que se acerca a la nuestra=Andrómeda|Galaxia del primer agujero negro fotografiado=M87|Volcán más alto del sistema solar=Monte Olimpo|Frontera de un agujero negro de la que no escapa la luz=Horizonte de sucesos|Planeta enano del cinturón de asteroides=Ceres|Primer satélite artificial=Sputnik 1
`)
 // Tablas de un mismo tipo: los distractores salen de la propia tabla, así no se descartan a ojo.
 function tables(level,text){
  for(const line of text.trim().split('\n')){
   const [prompt,...pairs]=line.trim().split('|')
   const items=pairs.map(pair=>{const [key,answer]=pair.split('=');if(!key||!answer)throw Error(pair);return [prompt.replace('@',key).replace(/ de el /g,' del ').replace(/ a el /g,' al '),answer]})
   if(new Set(items.map(x=>x[1])).size<4)throw Error(prompt)
   bank[level].push({topic:prompt,items})
  }
 }
 tables(1,`
¿Cuál es la capital de @?|Egipto=El Cairo|Turquía=Ankara|Suiza=Berna|Marruecos=Rabat|India=Nueva Delhi|Tailandia=Bangkok|Corea del Sur=Seúl|Irán=Teherán|Irak=Bagdad|Argelia=Argel|Nigeria=Abuya|Etiopía=Adís Abeba|Filipinas=Manila|Arabia Saudí=Riad|Emiratos Árabes Unidos=Abu Dabi|Angola=Luanda|Libia=Trípoli|Sudán=Jartum|Ghana=Acra|Tanzania=Dodoma|Malasia=Kuala Lumpur|Camboya=Nom Pen|Ucrania=Kiev|Serbia=Belgrado|Países Bajos=Ámsterdam|Chipre=Nicosia|República Dominicana=Santo Domingo|Japón=Tokio|China=Pekín|Rusia=Moscú
¿A qué grupo animal pertenece @?|la ballena=Mamíferos|el tiburón=Peces|la salamandra=Anfibios|la tortuga=Reptiles|el pingüino=Aves|el pulpo=Moluscos|la araña=Arácnidos|el cangrejo=Crustáceos|la estrella de mar=Equinodermos|la medusa=Cnidarios|la lombriz de tierra=Anélidos|la mariposa=Insectos|el ciempiés=Miriápodos|la esponja de mar=Poríferos|el escorpión=Arácnidos|el percebe=Crustáceos|el calamar=Moluscos|el coral=Cnidarios|el tritón=Anfibios|el caimán=Reptiles|el caballito de mar=Peces|el ornitorrinco=Mamíferos|la sanguijuela=Anélidos|el erizo de mar=Equinodermos|la garrapata=Arácnidos|la mantarraya=Peces|el ajolote=Anfibios|la orca=Mamíferos|la víbora=Reptiles|el avestruz=Aves
¿En qué deporte destacó o destaca @?|Messi=Fútbol|Michael Jordan=Baloncesto|Roger Federer=Tenis|Michael Phelps=Natación|Valentino Rossi=Motociclismo|Lewis Hamilton=Automovilismo|Eddy Merckx=Ciclismo|Nadia Comaneci=Gimnasia|Carl Lewis=Atletismo|Severiano Ballesteros=Golf|Mike Tyson=Boxeo|Garry Kasparov=Ajedrez|Phil Taylor=Dardos|Ronnie O'Sullivan=Billar|Kelly Slater=Surf|Teddy Riner=Judo|Ona Carbonell=Natación artística|Alexia Putellas=Fútbol|Ricky Rubio=Baloncesto|Arantxa Sánchez Vicario=Tenis|Perico Delgado=Ciclismo|Toni Bou=Trial|Kilian Jornet=Carreras de montaña|Saúl Craviotto=Piragüismo|Javier Gómez Noya=Triatlón|Adriana Cerezo=Taekwondo|Alberto Ginés=Escalada|Tom Brady=Fútbol americano|Babe Ruth=Béisbol|Wayne Gretzky=Hockey sobre hielo|Jonah Lomu=Rugby|Sébastien Loeb=Rallies|Magnus Carlsen=Ajedrez|Ian Thorpe=Natación|Alberto Tomba=Esquí alpino|Katarina Witt=Patinaje artístico|Jesse Owens=Atletismo|Björn Borg=Tenis|Ayrton Senna=Automovilismo|Ángel Nieto=Motociclismo|Manel Estiarte=Waterpolo|Theresa Zabell=Vela|Fermín Cacho=Atletismo|Shaquille O'Neal=Baloncesto|Zinedine Zidane=Fútbol
¿Cuántos jugadores por equipo hay en juego en @?|el fútbol=11|el balonmano=7|el voleibol=6|el rugby de quince=15|el rugby league=13|el fútbol sala=5|el polo=4|el vóley playa=2|el waterpolo=7|el hockey sobre hierba=11|el hockey sobre hielo=6|la defensa del béisbol=9|el curling=4|el netball=7|el rugby a siete=7|el críquet=11|el baloncesto 3x3=3
¿Qué dios griego estaba asociado con @?|el mar=Poseidón|la guerra brutal=Ares|el amor y la belleza=Afrodita|la sabiduría=Atenea|la caza=Artemisa|el inframundo=Hades|el vino=Dioniso|los mensajes de los dioses=Hermes|la forja=Hefesto|el rayo=Zeus|el matrimonio=Hera|las cosechas=Deméter|la música y la poesía=Apolo|el hogar=Hestia|la aurora=Eos|la victoria=Niké|el sueño=Hipnos|el deseo, con arco y flechas=Eros
¿Qué superhéroe o superheroína es @?|Bruce Wayne=Batman|Peter Parker=Spider-Man|Clark Kent=Superman|Diana Prince=Wonder Woman|Tony Stark=Iron Man|Steve Rogers=Capitán América|Bruce Banner=Hulk|Barry Allen=Flash|Matt Murdock=Daredevil|Natasha Romanoff=Viuda Negra|Logan=Lobezno|Arthur Curry=Aquaman|Oliver Queen=Flecha Verde|Hal Jordan=Linterna Verde|T'Challa=Pantera Negra|Wade Wilson=Deadpool|Scott Lang=Ant-Man|Stephen Strange=Doctor Extraño|Selina Kyle=Catwoman
¿En qué película o serie aparece @?|Cartman=South Park|el robot Bender=Futurama|Pumba=El rey león|el cangrejo Sebastián=La sirenita|el oso Baloo=El libro de la selva|el dragón Mushu=Mulán|la pez Dory=Buscando a Nemo|Sulley=Monstruos, S. A.|la rata Remy=Ratatouille|Edna Moda=Los increíbles|el candelabro Lumière=La bella y la bestia|la ardilla Scrat=La edad de hielo|Maui=Vaiana|Mirabel=Encanto|la emoción Alegría=Del revés|Chandler Bing=Friends|Tyrion=Juego de tronos|Once=Stranger Things|Don Draper=Mad Men|Antonio Recio=La que se avecina|Emilio, el portero=Aquí no hay quien viva|Chanquete=Verano azul|Michael Scott=The Office|Barney Stinson=Cómo conocí a vuestra madre|Meredith Grey=Anatomía de Grey|Jesse Pinkman=Breaking Bad|el doctor Emmett Brown=Regreso al futuro|el burro parlanchín amigo de un ogro=Shrek|el hada Campanilla=Peter Pan|Cruella de Vil=101 dálmatas|Úrsula, la bruja del mar=La sirenita|el grillo Pepito=Pinocho|Carl Fredricksen=Up
¿Qué actor o actriz interpretó a @?|Rocky Balboa=Sylvester Stallone|Indiana Jones=Harrison Ford|el primer Terminator=Arnold Schwarzenegger|James Bond en Casino Royale de 2006=Daniel Craig|Harry Potter en el cine=Daniel Radcliffe|Katniss Everdeen=Jennifer Lawrence|Lobezno=Hugh Jackman|el anciano Vito Corleone=Marlon Brando|Máximo en Gladiator=Russell Crowe|Hannibal Lecter en El silencio de los corderos=Anthony Hopkins|Holly en Desayuno con diamantes=Audrey Hepburn|Ethan Hunt=Tom Cruise|Frodo=Elijah Wood|Gandalf=Ian McKellen|John McClane en La jungla de cristal=Bruce Willis|Marty McFly=Michael J. Fox|la teniente Ripley=Sigourney Weaver|Raimunda en Volver=Penélope Cruz|Anton Chigurh=Javier Bardem|Señora Doubtfire=Robin Williams|el Zorro en 1998=Antonio Banderas|Rose en Titanic=Kate Winslet|Amélie=Audrey Tautou|Torrente=Santiago Segura|Alatriste=Viggo Mortensen
¿Qué artista canta «@»?|Thriller=Michael Jackson|Like a Virgin=Madonna|Imagine=John Lennon|Shape of You=Ed Sheeran|Rolling in the Deep=Adele|Rehab=Amy Winehouse|Purple Rain=Prince|Heroes=David Bowie|Rocket Man=Elton John|My Way=Frank Sinatra|Born in the U.S.A.=Bruce Springsteen|Toxic=Britney Spears|Poker Face=Lady Gaga|Umbrella=Rihanna|Halo=Beyoncé|Despacito=Luis Fonsi|La camisa negra=Juanes|Corazón partío=Alejandro Sanz|Mediterráneo=Joan Manuel Serrat|19 días y 500 noches=Joaquín Sabina|Libre=Nino Bravo|Gwendolyne=Julio Iglesias|Como yo te amo=Raphael|Antes muerta que sencilla=María Isabel|Con altura=Rosalía|Tusa=Karol G|Livin' la vida loca=Ricky Martin|Colgando en tus manos=Carlos Baute|Bailando=Enrique Iglesias|Waka Waka=Shakira|Believe=Cher|Uptown Funk=Bruno Mars|Blinding Lights=The Weeknd|Bad Guy=Billie Eilish|Respect=Aretha Franklin
¿En qué película suena «@»?|Hakuna Matata=El rey león|My Heart Will Go On=Titanic|Moon River=Desayuno con diamantes|Over the Rainbow=El mago de Oz|Eye of the Tiger=Rocky III|Bajo el mar=La sirenita|Recuérdame=Coco|City of Stars=La La Land|Shallow=Ha nacido una estrella|Unchained Melody=Ghost|As Time Goes By=Casablanca|Un mundo ideal=Aladdín|The Time of My Life=Dirty Dancing|Gangsta's Paradise=Mentes peligrosas|Lose Yourself=8 millas|Mrs. Robinson=El graduado|Stayin' Alive=Fiebre del sábado noche|Take My Breath Away=Top Gun|Hay un amigo en mí=Toy Story|Suéltalo=Frozen
¿De qué país es la marca @?|Toyota=Japón|Samsung=Corea del Sur|IKEA=Suecia|Nokia=Finlandia|Lego=Dinamarca|Nestlé=Suiza|Adidas=Alemania|Ferrari=Italia|Zara=España|Michelin=Francia|Philips=Países Bajos|Skoda=Chequia|Huawei=China|Tata=India|Embraer=Brasil|Burberry=Reino Unido|Bimbo=México|Dacia=Rumanía|Fiat=Italia|Renault=Francia|Siemens=Alemania|Sony=Japón|Kia=Corea del Sur|Spotify=Suecia|Heineken=Países Bajos|Guinness=Irlanda|Lindt=Suiza|Volvo=Suecia|Ray-Ban, en su origen=Estados Unidos
¿En qué saga o videojuego es protagonista @?|Link=The Legend of Zelda|Lara Croft=Tomb Raider|Kratos=God of War|el Jefe Maestro=Halo|Solid Snake=Metal Gear|Geralt de Rivia=The Witcher|Nathan Drake=Uncharted|Samus Aran=Metroid|Cloud Strife=Final Fantasy|Gordon Freeman=Half-Life|Ezio Auditore=Assassin's Creed|Marcus Fenix=Gears of War|Arthur Morgan=Red Dead Redemption|Joel y Ellie=The Last of Us|Ryu=Street Fighter|Aloy=Horizon|Steve=Minecraft|Leon S. Kennedy=Resident Evil|Tommy Vercetti=Grand Theft Auto|Sub-Zero=Mortal Kombat|el erizo azul de Sega=Sonic
¿En qué ciudad está @?|el Coliseo=Roma|el Big Ben=Londres|la Puerta de Brandeburgo=Berlín|el Cristo Redentor del Corcovado=Río de Janeiro|la estatua de la Sirenita=Copenhague|el Manneken Pis=Bruselas|la Estatua de la Libertad=Nueva York|la catedral de San Basilio=Moscú|el puente de Carlos=Praga|la Fontana di Trevi=Roma|el puente de Rialto=Venecia|la Puerta de Alcalá=Madrid|las Torres de Serranos=Valencia|la Torre del Oro=Sevilla|el monte Tibidabo=Barcelona|el palacio de la Aljafería=Zaragoza|el Burj Khalifa=Dubái|el puente Golden Gate=San Francisco|la catedral de Santa María del Fiore=Florencia|la Puerta del Sol con el oso y el madroño=Madrid|el Bastión de los Pescadores=Budapest|el monasterio de los Jerónimos=Lisboa|el palacio de Schönbrunn=Viena
¿Cuál es el ingrediente principal del @?|hummus=Garbanzos|mazapán=Almendra|tofu=Soja|sake=Arroz|tequila=Agave|ron=Caña de azúcar|hidromiel=Miel|tzatziki=Yogur|baba ganush=Berenjena|chucrut=Col|cuscús=Sémola de trigo|salmorejo=Tomate|pisco=Uva|borsch=Remolacha|guiso llamado dal=Lentejas|puré llamado aligot=Patata
¿Cómo se llama el ser mitológico @?|con cuerpo de león y cabeza humana que plantea enigmas=Esfinge|mitad humano y mitad caballo=Centauro|con cabeza de toro encerrado en un laberinto=Minotauro|con serpientes por cabello=Gorgona|que renace de sus cenizas=Fénix|que es un caballo alado=Pegaso|de tres cabezas que guarda el Hades=Cerbero|cuyas cabezas vuelven a crecer=Hidra|mitad águila y mitad león=Grifo|gigante con un solo ojo=Cíclope|mitad mujer y mitad pez=Sirena|mitad hombre y mitad cabra=Sátiro|con partes de león, cabra y serpiente que escupe fuego=Quimera|de barro animado de la tradición judía=Gólem|reptil que mata con la mirada=Basilisco
¿En qué localidad o ciudad se celebran @?|las Fallas=Valencia|los Sanfermines=Pamplona|la Tomatina=Buñol|la Feria de Abril=Sevilla|las chirigotas del carnaval más famoso de España=Cádiz|la fiesta de los Patios=Córdoba|los Moros y Cristianos de San Jorge=Alcoy|la llegada del Descenso del Sella=Ribadesella|las Hogueras de San Juan más famosas=Alicante|las representaciones del Misteri=Elche|la romería del Rocío=Almonte|el Oktoberfest=Múnich|el carnaval de las máscaras italianas=Venecia|el festival de cine de la Concha de Oro=San Sebastián|el festival de cine de la Espiga de Oro=Valladolid|el festival de cine fantástico de octubre=Sitges|el Festival de Teatro Clásico en un corral de comedias=Almagro|las fiestas de Aste Nagusia con Marijaia=Bilbao
¿Qué artista recibe el apodo de @?|el Rey del Pop=Michael Jackson|el Rey del Rock=Elvis Presley|la Reina del Pop=Madonna|la Reina del Soul=Aretha Franklin|la Faraona=Lola Flores|la Voz=Frank Sinatra|The Boss=Bruce Springsteen|el Príncipe de las Tinieblas=Ozzy Osbourne|Slowhand=Eric Clapton|el Sol de México=Luis Miguel|la Reina de la Salsa=Celia Cruz|la Más Grande=Rocío Jurado|el Divo de Juárez=Juan Gabriel|Satchmo=Louis Armstrong|Lady Day=Billie Holiday|el Duque Blanco=David Bowie|el Flaco de Úbeda=Joaquín Sabina
¿Cuántos lados o caras tiene @?|un heptágono=7|un octógono=8|un decágono=10|un dodecágono=12|un pentágono=5|un eneágono=9|un endecágono=11|un icoságono=20|un tetraedro=4|un cubo=6|un octaedro=8|un icosaedro=20
¿Qué significa en francés «@»?|chien=Perro|maison=Casa|pomme=Manzana|fenêtre=Ventana|fromage=Queso|oiseau=Pájaro|chaussure=Zapato|lait=Leche|école=Escuela|voiture=Coche|rue=Calle|arbre=Árbol|neige=Nieve|pluie=Lluvia|clé=Llave|poisson=Pescado|jambon=Jamón|chapeau=Sombrero|assiette=Plato
¿Qué animal es el personaje de ficción @?|Baloo=Oso|Bagheera=Pantera|Dumbo=Elefante|Bambi=Ciervo|Nemo=Pez payaso|Dory=Pez cirujano|Simba=León|Timón=Suricata|Pumba=Facóquero|Remy, el cocinero=Rata|Scooby-Doo=Perro|Garfield=Gato|Piglet=Cerdo|Ígor, amigo de Winnie=Burro|Tigger=Tigre|Abu, de Aladdín=Mono|Iago, de Aladdín=Loro|Sebastián, de La sirenita=Cangrejo|Rafiki=Mandril|Zazú=Cálao|Kaa=Serpiente|Perry, el agente P=Ornitorrinco|Sid, de La edad de hielo=Perezoso|Manny, de La edad de hielo=Mamut|Po, el guerrero del dragón=Panda|Judy Hopps=Conejo|Nick Wilde=Zorro|Sonic=Erizo
¿En qué deporte se disputa @?|la Copa Davis=Tenis|la Ryder Cup=Golf|la Super Bowl=Fútbol americano|la Stanley Cup=Hockey sobre hielo|las Series Mundiales=Béisbol|el torneo de las Seis Naciones=Rugby|la Copa Libertadores=Fútbol|el torneo de Wimbledon=Tenis|las 24 Horas de Le Mans=Automovilismo|el TT de la isla de Man=Motociclismo|la Euroliga=Baloncesto|la Copa Thomas=Bádminton|la carrera Vasaloppet=Esquí de fondo|la regata entre Oxford y Cambridge=Remo|el Masters de Augusta=Golf|el Giro de Italia=Ciclismo|la America's Cup=Vela|el Ironman de Hawái=Triatlón|la Asobal=Balonmano
`)
 tables(2,`
¿Cuál es la moneda oficial de @?|Japón=Yen|el Reino Unido=Libra esterlina|India=Rupia|China=Yuan|Rusia=Rublo|México=Peso|Brasil=Real|Sudáfrica=Rand|Polonia=Esloti|Suecia=Corona|Turquía=Lira|Marruecos=Dírham|Israel=Séquel|Corea del Sur=Won|Tailandia=Baht|Vietnam=Dong|Hungría=Forinto|Rumanía=Leu|Argelia=Dinar|Perú=Sol|Venezuela=Bolívar|Guatemala=Quetzal|Honduras=Lempira|Nicaragua=Córdoba|Paraguay=Guaraní|Costa Rica=Colón|Ucrania=Grivna|Etiopía=Birr|Nigeria=Naira|Ghana=Cedi|Mongolia=Tugrik|Malasia=Ringgit|Angola=Kwanza|Zambia=Kwacha|Suiza=Franco
¿Cómo se llama la cría @?|del caballo=Potro|de la vaca=Ternero|de la oveja=Cordero|de la cabra=Cabrito|del cerdo=Lechón|del ciervo=Cervatillo|del conejo=Gazapo|del águila=Aguilucho|de la cigüeña=Cigoñino|de la paloma=Pichón|del jabalí=Jabato|del lobo=Lobezno|del oso=Osezno|de la ballena=Ballenato|de la liebre=Lebrato|de la víbora=Viborezno|de la perdiz=Perdigón|del asno=Pollino|del ganso=Ansarón|del pato=Anadón|del corzo=Corcino|del salmón=Esguín|de la anguila=Angula
¿Qué verbo nombra la voz @?|del caballo=Relinchar|del burro=Rebuznar|de la vaca=Mugir|de la oveja=Balar|del cerdo=Gruñir|del lobo=Aullar|del león=Rugir|de la paloma=Arrullar|del cuervo=Graznar|del elefante=Barritar|de la rana=Croar|de la gallina=Cacarear|del búho=Ulular|del ciervo=Bramar|del gato=Maullar|de la serpiente=Silbar|del pavo=Gluglutear|de la cigüeña=Crotorar|del pato=Parpar|de la golondrina=Trisar|de la abeja=Zumbar|de la grulla=Gruir
¿Quién inventó o descubrió @?|la imprenta europea de tipos móviles=Gutenberg|el pararrayos=Benjamin Franklin|la dinamita=Alfred Nobel|la bombilla comercial de filamento en Estados Unidos=Thomas Edison|el teléfono que se patentó en 1876=Alexander Graham Bell|la pila eléctrica=Alessandro Volta|el condensador separado de la máquina de vapor=James Watt|el autogiro=Juan de la Cierva|el submarino torpedero eléctrico español=Isaac Peral|la fregona moderna=Manuel Jalón|el Chupa Chups=Enric Bernat|la World Wide Web=Tim Berners-Lee|la penicilina=Alexander Fleming|la vacuna contra la viruela=Edward Jenner|la pasteurización=Louis Pasteur|el sistema de lectura táctil para ciegos=Louis Braille|el cinematógrafo presentado en París en 1895=Hermanos Lumière|el código de puntos y rayas=Samuel Morse|el cubo mágico de colores=Ernő Rubik|el videojuego Tetris=Alexéi Pázhitnov|el termómetro de mercurio=Daniel Fahrenheit|la tabla periódica de los elementos=Dmitri Mendeléyev|el freno de seguridad del ascensor=Elisha Otis|el avión del primer vuelo a motor de 1903=Hermanos Wright|el velcro=George de Mestral|el bolígrafo moderno=László Bíró|el revólver de tambor giratorio famoso=Samuel Colt|la vulcanización del caucho=Charles Goodyear|la primera vacuna inyectable contra la polio=Jonas Salk|los rayos X=Wilhelm Röntgen|la fibra kevlar=Stephanie Kwolek
¿Qué río pasa por @?|Berlín=Spree|Viena=Danubio|Praga=Moldava|Varsovia=Vístula|Turín=Po|Burdeos=Garona|Nantes=Loira|Hamburgo=Elba|Moscú=Moscova|San Petersburgo=Nevá|Bagdad=Tigris|Montreal=San Lorenzo|Dublín=Liffey|Toledo=Tajo|Valladolid=Pisuerga|Salamanca=Tormes|Murcia=Segura|Lleida=Segre|Córdoba=Guadalquivir|Bilbao=Nervión|Logroño=Ebro|Burgos=Arlanzón|Ourense=Miño|Zamora=Duero|Pamplona=Arga|Nueva York, por su costado oeste=Hudson|Washington=Potomac|Seúl=Han|Bangkok=Chao Phraya|Fráncfort=Meno|Ginebra=Ródano|Shanghái=Huangpu
¿Quién escribió la obra «@»?|Hamlet=William Shakespeare|Don Juan Tenorio=José Zorrilla|Fuenteovejuna=Lope de Vega|La Celestina=Fernando de Rojas|La divina comedia=Dante Alighieri|El Decamerón=Boccaccio|Madame Bovary=Gustave Flaubert|El conde de Montecristo=Alejandro Dumas|Drácula=Bram Stoker|Moby Dick=Herman Melville|Guerra y paz=León Tolstói|La metamorfosis=Franz Kafka|El principito=Antoine de Saint-Exupéry|1984=George Orwell|Un mundo feliz=Aldous Huxley|Fahrenheit 451=Ray Bradbury|El viejo y el mar=Ernest Hemingway|El gran Gatsby=Francis Scott Fitzgerald|Matar a un ruiseñor=Harper Lee|Lolita=Vladimir Nabokov|Ulises=James Joyce|En busca del tiempo perdido=Marcel Proust|La montaña mágica=Thomas Mann|Fausto=Goethe|La Eneida=Virgilio|Oliver Twist=Charles Dickens|Las aventuras de Tom Sawyer=Mark Twain|Robinson Crusoe=Daniel Defoe|Los viajes de Gulliver=Jonathan Swift|Alicia en el país de las maravillas=Lewis Carroll|El señor de los anillos=J. R. R. Tolkien|Las crónicas de Narnia=C. S. Lewis|La peste=Albert Camus|Cumbres borrascosas=Emily Brontë|Jane Eyre=Charlotte Brontë|Rimas y leyendas=Gustavo Adolfo Bécquer|La vida del Buscón=Francisco de Quevedo|La Galatea=Miguel de Cervantes|Entre visillos=Carmen Martín Gaite|Tiempo de silencio=Luis Martín-Santos|El Jarama=Rafael Sánchez Ferlosio|La plaza del Diamante=Mercè Rodoreda|Tirant lo Blanc=Joanot Martorell|Cien años de soledad=Gabriel García Márquez|Bodas de sangre=Federico García Lorca|El amor en los tiempos del cólera=Gabriel García Márquez
¿Quién pintó o creó «@»?|Guernica=Pablo Picasso|Las señoritas de Avignon=Pablo Picasso|La maja desnuda=Goya|Saturno devorando a su hijo=Goya|La rendición de Breda=Velázquez|La Venus del espejo=Velázquez|El caballero de la mano en el pecho=El Greco|La última cena de Milán=Leonardo da Vinci|La Gioconda=Leonardo da Vinci|La lechera=Vermeer|Los girasoles=Van Gogh|El almuerzo sobre la hierba=Édouard Manet|Baile en el Moulin de la Galette=Renoir|La clase de danza=Edgar Degas|Las tres gracias del Museo del Prado=Rubens|La vocación de san Mateo=Caravaggio|El matrimonio Arnolfini=Jan van Eyck|El caminante sobre el mar de nubes=Caspar David Friedrich|La gran ola de Kanagawa=Hokusai|La danza, con cinco figuras en rojo=Henri Matisse|Paseo a orillas del mar=Joaquín Sorolla|Los amantes de rostros cubiertos=René Magritte|Noctámbulos=Edward Hopper|La balsa de la Medusa=Géricault|El ángelus=Jean-François Millet|Los jugadores de cartas=Paul Cézanne|Tarde de domingo en la isla de la Grande Jatte=Georges Seurat|Gótico americano=Grant Wood|Las hilanderas=Velázquez|La primavera de los Uffizi=Botticelli|Latas de sopa Campbell=Andy Warhol|Composición en rojo, azul y amarillo=Piet Mondrian
¿Quién dirigió «@»?|El padrino=Francis Ford Coppola|La lista de Schindler=Steven Spielberg|2001: una odisea del espacio=Stanley Kubrick|Mar adentro=Alejandro Amenábar|Los santos inocentes=Mario Camus|Bienvenido, Míster Marshall=Luis García Berlanga|Viridiana=Luis Buñuel|La caza=Carlos Saura|El espíritu de la colmena=Víctor Erice|Belle Époque=Fernando Trueba|El día de la bestia=Álex de la Iglesia|La vida es bella=Roberto Benigni|Cinema Paradiso=Giuseppe Tornatore|La dolce vita=Federico Fellini|Amélie=Jean-Pierre Jeunet|Gladiator=Ridley Scott|Roma, de 2018=Alfonso Cuarón|El renacido=Alejandro González Iñárritu|Parásitos=Bong Joon-ho|El viaje de Chihiro=Hayao Miyazaki|Taxi Driver=Martin Scorsese|Casablanca=Michael Curtiz|Ciudadano Kane=Orson Welles|Tiempos modernos=Charles Chaplin|El apartamento=Billy Wilder|Annie Hall=Woody Allen|La La Land=Damien Chazelle|Lo imposible=J. A. Bayona|Celda 211=Daniel Monzón|Campeones=Javier Fesser|La isla mínima=Alberto Rodríguez|As bestas=Rodrigo Sorogoyen|Los siete samuráis=Akira Kurosawa|El séptimo sello=Ingmar Bergman|Metrópolis=Fritz Lang|Centauros del desierto=John Ford|Mad Max: furia en la carretera=George Miller|Avatar=James Cameron|Te doy mis ojos=Icíar Bollaín|La vida secreta de las palabras=Isabel Coixet
¿Qué grupo grabó «@»?|Bohemian Rhapsody=Queen|Hotel California=Eagles|Stairway to Heaven=Led Zeppelin|Smoke on the Water=Deep Purple|Dancing Queen=ABBA|Wonderwall=Oasis|Smells Like Teen Spirit=Nirvana|Every Breath You Take=The Police|With or Without You=U2|Satisfaction=The Rolling Stones|Another Brick in the Wall=Pink Floyd|Yellow=Coldplay|Numb=Linkin Park|Zombie=The Cranberries|Sultans of Swing=Dire Straits|Enter Sandman=Metallica|Africa=Toto|Take On Me=a-ha|Highway to Hell=AC/DC|Sweet Child O' Mine=Guns N' Roses|Livin' on a Prayer=Bon Jovi|Last Christmas=Wham!|Insurrección=El Último de la Fila|Cien gaviotas=Duncan Dhu|La chica de ayer=Nacha Pop|Entre dos tierras=Héroes del Silencio|Rosas=La Oreja de Van Gogh|Sin ti no soy nada=Amaral|Hijo de la luna=Mecano|Devuélveme a mi chica=Hombres G|Salir=Extremoduro|Molinos de viento=Mägo de Oz|Californication=Red Hot Chili Peppers
¿A qué país pertenece la isla de @?|Sicilia=Italia|Creta=Grecia|Córcega=Francia|Cerdeña=Italia|Groenlandia=Dinamarca|Tasmania=Australia|Hokkaido=Japón|Zanzíbar=Tanzania|Madeira=Portugal|Santorini=Grecia|Rodas=Grecia|Capri=Italia|Gotland=Suecia|Jeju=Corea del Sur|Bali=Indonesia|Phuket=Tailandia|Cozumel=México|Margarita, en el Caribe=Venezuela|Reunión=Francia|Guam=Estados Unidos|Chiloé=Chile|Sumatra=Indonesia|Socotora=Yemen|Lampedusa=Italia|Hainan=China|Skye=Reino Unido|Hvar=Croacia|Djerba=Túnez|Boracay=Filipinas|Langkawi=Malasia
¿En qué ciudad está el aeropuerto @?|de Heathrow=Londres|Charles de Gaulle=París|John F. Kennedy=Nueva York|Adolfo Suárez Barajas=Madrid|de El Prat=Barcelona|de Fiumicino=Roma|de Schiphol=Ámsterdam|de Ezeiza=Buenos Aires|de Changi=Singapur|de Galeão=Río de Janeiro|de Malpensa=Milán|de Son Sant Joan=Palma|de Loiu=Bilbao|de Lavacolla=Santiago de Compostela|de Manises=Valencia|Marco Polo=Venecia|Indira Gandhi=Nueva Delhi|Kingsford Smith=Sídney|Pearson=Toronto|de O'Hare=Chicago|de Sheremétievo=Moscú|de Arlanda=Estocolmo|de Kastrup=Copenhague|de Gardermoen=Oslo|de Zaventem=Bruselas|Humberto Delgado=Lisboa|de Narita=Tokio
¿Qué significa en italiano «@»?|burro=Mantequilla|gamba=Pierna|salire=Subir|topo=Ratón|guardare=Mirar|aceto=Vinagre|prosciutto=Jamón|ragazzo=Chico|formaggio=Queso|finestra=Ventana|tavolo=Mesa|sedia=Silla|bicchiere=Vaso|coniglio=Conejo|farfalla=Mariposa|tovaglia=Mantel|camicia=Camisa|forchetta=Tenedor|cucchiaio=Cuchara|ombrello=Paraguas
¿Cómo se llama el miedo irracional a @?|las arañas=Aracnofobia|las alturas=Acrofobia|los espacios cerrados=Claustrofobia|los espacios abiertos=Agorafobia|el agua=Hidrofobia|lo extranjero=Xenofobia|la oscuridad=Nictofobia|volar en avión=Aerofobia|los perros=Cinofobia|los gatos=Ailurofobia|la sangre=Hematofobia|los gérmenes=Misofobia|hablar en público=Glosofobia|los truenos=Brontofobia|las serpientes=Ofidiofobia|los payasos=Coulrofobia|los insectos=Entomofobia|la muerte=Tanatofobia|el fuego=Pirofobia|las multitudes=Enoclofobia|ir al médico=Iatrofobia|ir al dentista=Odontofobia|el número trece=Triscaidecafobia|quedarse sin móvil=Nomofobia
¿Qué especialidad médica se ocupa de @?|la piel=Dermatología|el corazón=Cardiología|las enfermedades del riñón=Nefrología|los ojos=Oftalmología|el oído, la nariz y la garganta=Otorrinolaringología|la salud de los niños=Pediatría|la salud de los ancianos=Geriatría|las enfermedades de la sangre=Hematología|las hormonas=Endocrinología|los pulmones=Neumología|el aparato digestivo=Gastroenterología|los tumores=Oncología|el sistema nervioso=Neurología|las vías urinarias=Urología|el aparato reproductor femenino=Ginecología|las enfermedades de las articulaciones autoinmunes=Reumatología|las alergias=Alergología|las fracturas=Traumatología|la anestesia=Anestesiología
¿De qué país fue gobernante @?|Nelson Mandela=Sudáfrica|Winston Churchill=Reino Unido|Charles de Gaulle=Francia|Abraham Lincoln=Estados Unidos|Angela Merkel=Alemania|Julius Nyerere=Tanzania|Mao Zedong=China|Fidel Castro=Cuba|Indira Gandhi=India|Golda Meir=Israel|António Salazar=Portugal|Juan Domingo Perón=Argentina|Salvador Allende=Chile|Benito Juárez=México|Mustafa Kemal Atatürk=Turquía|Gamal Abdel Nasser=Egipto|el mariscal Tito=Yugoslavia|Olof Palme=Suecia|Lula da Silva=Brasil|Jacinda Ardern=Nueva Zelanda|Justin Trudeau=Canadá|Kwame Nkrumah=Ghana|Sukarno=Indonesia|Patrice Lumumba=Congo|Ho Chi Minh=Vietnam|Lech Wałęsa=Polonia
¿Qué autor o autores crearon @?|a Mafalda=Quino|a Tintín=Hergé|a Astérix=Goscinny y Uderzo|a Mortadelo y Filemón=Francisco Ibáñez|a Zipi y Zape=Josep Escobar|a Snoopy=Charles Schulz|a Spider-Man=Stan Lee y Steve Ditko|a Superman=Siegel y Shuster|a Batman=Bob Kane y Bill Finger|al Capitán Trueno=Víctor Mora y Ambrós|a Garfield=Jim Davis|a Calvin y Hobbes=Bill Watterson|a Corto Maltés=Hugo Pratt|a Lucky Luke=Morris|a Popeye=E. C. Segar|Dragon Ball=Akira Toriyama|Naruto=Masashi Kishimoto|One Piece=Eiichiro Oda|a Doraemon=Fujiko F. Fujio|el cómic Sandman=Neil Gaiman|el cómic Maus=Art Spiegelman|el cómic Persépolis=Marjane Satrapi|a Superlópez=Jan
¿En qué ciudad está el museo @?|del Louvre=París|de los Uffizi=Florencia|del Hermitage=San Petersburgo|Rijksmuseum=Ámsterdam|MoMA=Nueva York|de Pérgamo=Berlín|Thyssen-Bornemisza=Madrid|teatro dedicado a Dalí=Figueres|Mauritshuis=La Haya|Belvedere=Viena|de la Acrópolis=Atenas|MACBA=Barcelona|Sorolla=Madrid|Gulbenkian=Lisboa|Tate Modern=Londres|Getty Center=Los Ángeles|dedicado a Edvard Munch=Oslo|de la Casa Azul de Frida Kahlo=Ciudad de México|Nacional de Arte Romano=Mérida|Chillida Leku=Hernani|de Orsay=París|que se llama National Gallery=Londres
¿En qué parte del cuerpo está @?|el húmero=Brazo|el radio=Antebrazo|el cúbito=Antebrazo|la tibia=Pierna|el peroné=Pierna|la rótula=Rodilla|el astrágalo=Tobillo|el calcáneo=Talón|la clavícula=Hombro|el esternón=Pecho|el hueso atlas=Cuello|el hueso parietal=Cráneo|el hueso occipital=Cráneo|el hueso yunque=Oído|el vómer=Nariz|el hueso semilunar=Muñeca|el ilion=Cadera|el isquion=Cadera|el cuboides=Pie|el fémur=Muslo|el coxis=Base de la columna
¿Qué ciencia o disciplina estudia @?|los fósiles=Paleontología|las cuevas=Espeleología|los mapas, para elaborarlos=Cartografía|las banderas=Vexilología|los sellos=Filatelia|los terremotos=Sismología|los hongos=Micología|los peces=Ictiología|los reptiles y anfibios=Herpetología|los árboles=Dendrología|las rocas=Petrología|los volcanes=Vulcanología|los nombres propios=Onomástica|los escudos de armas=Heráldica|los venenos=Toxicología|las algas=Ficología|las plantas=Botánica|el comportamiento animal=Etología|los suelos=Edafología|las aguas continentales=Hidrología|los insectos de forma científica=Entomología|las escrituras antiguas=Paleografía|los restos materiales de culturas pasadas=Arqueología
¿Qué significa la locución latina «@»?|carpe diem=Aprovecha el momento|in situ=En el mismo lugar|ad hoc=Para este fin|a priori=Antes de comprobarlo|grosso modo=A grandes rasgos|ipso facto=Inmediatamente|sine qua non=Sin la cual no|vox populi=De dominio público|in fraganti=En el mismo momento del delito|motu proprio=Por iniciativa propia|de facto=De hecho|statu quo=Estado actual de las cosas|alter ego=Otro yo|in extremis=En el último momento|mea culpa=Por mi culpa|ex aequo=Con igual mérito|honoris causa=Por razón de honor|quid pro quo=Una cosa por otra|tabula rasa=Tabla en blanco|veni, vidi, vici=Llegué, vi y vencí|alea iacta est=La suerte está echada|memento mori=Recuerda que morirás|persona non grata=Persona no bienvenida|sui generis=Muy peculiar
¿De qué comunidad autónoma es típico @?|el cachopo=Asturias|el pulpo á feira=Galicia|el marmitako=País Vasco|la escalivada=Cataluña|el plato de papas arrugadas=Canarias|la sobrasada=Islas Baleares|el cocido montañés=Cantabria|el zarangollo=Región de Murcia|el ternasco=Aragón|el botillo=Castilla y León|la torta del Casar=Extremadura|la fideuá=Comunidad Valenciana|la chistorra=Navarra|el hornazo=Castilla y León|las filloas=Galicia|la ensaimada=Islas Baleares|los sobaos pasiegos=Cantabria|el gofio=Canarias|los paparajotes=Región de Murcia|los calçots=Cataluña|la porrusalda=País Vasco|el morteruelo=Castilla-La Mancha|la fabada=Asturias|la horchata de chufa=Comunidad Valenciana
¿Qué se celebra internacionalmente o en España el @?|8 de marzo=Día de la Mujer|23 de abril=Día del Libro|5 de junio=Día del Medio Ambiente|22 de abril=Día de la Tierra|22 de marzo=Día del Agua|14 de marzo=Día del número pi|9 de mayo=Día de Europa|6 de diciembre=Día de la Constitución|28 de febrero=Día de Andalucía|4 de octubre=Día de los Animales|1 de diciembre=Día de la lucha contra el sida|4 de febrero=Día contra el Cáncer|18 de mayo=Día de los Museos|29 de abril=Día de la Danza|27 de marzo=Día del Teatro|21 de junio=Día de la Música|17 de mayo=Día de Internet|7 de abril=Día de la Salud|27 de septiembre=Día del Turismo|10 de diciembre=Día de los Derechos Humanos|21 de septiembre=Día de la Paz|13 de febrero=Día de la Radio
¿Qué héroe o personaje de la mitología griega @?|mató a Medusa=Perseo|venció al Minotauro=Teseo|realizó doce trabajos=Heracles|lideró a los argonautas=Jasón|solo era vulnerable en el talón=Aquiles|ideó el caballo de Troya=Odiseo|voló demasiado cerca del sol=Ícaro|abrió la caja de los males=Pandora|se enamoró de su propio reflejo=Narciso|convertía en oro lo que tocaba=Midas|robó el fuego para la humanidad=Prometeo|fue condenado a sostener el cielo=Atlas|fue condenado a empujar una roca cuesta arriba=Sísifo|bajó al inframundo a buscar a Eurídice=Orfeo|resolvió el enigma de la Esfinge=Edipo
¿En qué país está la ciudad de @?|Alejandría=Egipto|Medellín=Colombia|Guayaquil=Ecuador|Maracaibo=Venezuela|Arequipa=Perú|Valparaíso=Chile|Rosario=Argentina|Cebú=Filipinas|Esmirna=Turquía|Isfahán=Irán|Basora=Irak|Lahore=Pakistán|Mandalay=Myanmar|Chiang Mai=Tailandia|Da Nang=Vietnam|Surabaya=Indonesia|Busan=Corea del Sur|Osaka=Japón|Shenzhen=China|Bombay=India|Orán=Argelia|Sfax=Túnez|Mombasa=Kenia|Kumasi=Ghana|Lagos=Nigeria|Durban=Sudáfrica|Gdansk=Polonia|Debrecen=Hungría|Cluj-Napoca=Rumanía|Plovdiv=Bulgaria|Salónica=Grecia|Split=Croacia|Graz=Austria|Utrecht=Países Bajos|Aarhus=Dinamarca|Gotemburgo=Suecia|Tampere=Finlandia|Cork=Irlanda|Basilea=Suiza|Leipzig=Alemania|Nápoles=Italia|Glasgow=Reino Unido|Vancouver=Canadá|Monterrey=México|Cienfuegos=Cuba|Auckland=Nueva Zelanda|Adelaida=Australia
¿Qué empresa lanzó @?|Windows=Microsoft|Photoshop=Adobe|el lector Kindle=Amazon|el Walkman=Sony|la Game Boy=Nintendo|el navegador Chrome=Google|el navegador Firefox=Mozilla|el lenguaje Java=Sun Microsystems|el lenguaje Swift=Apple|el portátil ThinkPad original=IBM|la PlayStation=Sony|la consola Xbox=Microsoft|la consola Mega Drive=Sega|el videojuego Pac-Man=Namco|los móviles Galaxy=Samsung|el asistente Alexa=Amazon|la hoja de cálculo Excel=Microsoft|el reproductor iPod=Apple|la consola Switch=Nintendo|la consola VCS 2600=Atari
¿Quién escribió la novela o el libro «@»?|La familia de Pascual Duarte=Camilo José Cela|La ciudad de los prodigios=Eduardo Mendoza|Corazón tan blanco=Javier Marías|Soldados de Salamina=Javier Cercas|Patria=Fernando Aramburu|La catedral del mar=Ildefonso Falcones|Réquiem por un campesino español=Ramón J. Sender|El túnel=Ernesto Sábato|La tregua=Mario Benedetti|Aura=Carlos Fuentes|El reino de este mundo=Alejo Carpentier|Doña Bárbara=Rómulo Gallegos|Bestiario=Julio Cortázar|El Aleph=Jorge Luis Borges|Veinte poemas de amor y una canción desesperada=Pablo Neruda|Marianela=Benito Pérez Galdós|Sonata de otoño=Ramón del Valle-Inclán|Cañas y barro=Vicente Blasco Ibáñez|Poeta en Nueva York=Federico García Lorca|Marinero en tierra=Rafael Alberti|Donde habite el olvido=Luis Cernuda|La voz a ti debida=Pedro Salinas|Cántico=Jorge Guillén|Hijos de la ira=Dámaso Alonso|Las edades de Lulú=Almudena Grandes|El capitán Alatriste=Arturo Pérez-Reverte|Sin noticias de Gurb=Eduardo Mendoza|Ensayo sobre la ceguera=José Saramago|Siddhartha=Hermann Hesse|El extranjero=Albert Camus|La náusea=Jean-Paul Sartre|El proceso=Franz Kafka|La muerte en Venecia=Thomas Mann|El gatopardo=Giuseppe Tomasi di Lampedusa|El amante=Marguerite Duras|Beloved=Toni Morrison|Por quién doblan las campanas=Ernest Hemingway|Las uvas de la ira=John Steinbeck|El ruido y la furia=William Faulkner|La señora Dalloway=Virginia Woolf|El guardián entre el centeno=J. D. Salinger|En el camino=Jack Kerouac|El perfume=Patrick Süskind|El alquimista=Paulo Coelho|Los pilares de la Tierra=Ken Follett|La insoportable levedad del ser=Milan Kundera|El cuento de la criada=Margaret Atwood|La sombra del ciprés es alargada=Miguel Delibes
`)
 tables(3,`
¿En qué año @?|el ser humano pisó la Luna por primera vez=1969|cayó el Muro de Berlín=1989|se disolvió la Unión Soviética=1991|comenzó la Guerra Civil española=1936|terminó la Segunda Guerra Mundial=1945|se aprobó en referéndum la Constitución española actual=1978|entró España en la Comunidad Europea=1986|se hundió el Titanic=1912|triunfó la Revolución rusa de octubre=1917|cayeron las Torres Gemelas=2001|empezaron a circular los billetes de euro=2002|murió Francisco Franco=1975|fue el intento de golpe del 23-F=1981|se celebró la Expo de Sevilla=1992|se proclamó la Segunda República española=1931|se reunificó Alemania=1990|se independizó la India=1947|se lanzó el satélite Sputnik=1957|fue asesinado John F. Kennedy=1963|se terminó la Primera Guerra Mundial=1918|voló Yuri Gagarin al espacio=1961|se produjo la revuelta de mayo en París=1968|fue la Revolución de los Claveles=1974|se clonó a la oveja Dolly=1996|se firmó el Tratado de Roma=1957
¿Qué científico o científica destaca por @?|la ley de la gravitación universal=Isaac Newton|la teoría de la relatividad=Albert Einstein|la evolución por selección natural=Charles Darwin|las leyes de la herencia con guisantes=Gregor Mendel|el principio de flotación de los cuerpos=Arquímedes|las leyes de las órbitas elípticas=Johannes Kepler|proponer el modelo heliocéntrico en el siglo XVI=Nicolás Copérnico|el principio de incertidumbre=Werner Heisenberg|las ecuaciones del electromagnetismo=James Clerk Maxwell|demostrar que las neuronas son células independientes=Santiago Ramón y Cajal|fundar el psicoanálisis=Sigmund Freud|el reflejo condicionado con perros=Iván Pávlov|la paradoja del gato en una caja=Erwin Schrödinger|descubrir el electrón=J. J. Thomson|descubrir el núcleo atómico=Ernest Rutherford|descubrir el neutrón=James Chadwick|describir la circulación mayor de la sangre=William Harvey|la conservación de la masa en química=Antoine Lavoisier|descubrir la radiactividad en las sales de uranio=Henri Becquerel|estudiar chimpancés en Gombe=Jane Goodall|la foto 51 del ADN=Rosalind Franklin|la radiación que emiten los agujeros negros=Stephen Hawking
¿Cómo se llama a los habitantes de @?|Huelva=Onubenses|Cádiz=Gaditanos|Jaén=Jiennenses|Cuenca=Conquenses|Ávila=Abulenses|Salamanca=Salmantinos|Badajoz=Pacenses|Lugo=Lucenses|Teruel=Turolenses|Huesca=Oscenses|Alcalá de Henares=Complutenses|Cabra, en Córdoba=Egabrenses|Calatayud=Bilbilitanos|Elche=Ilicitanos|Écija=Astigitanos|Guadix=Accitanos|Sigüenza=Seguntinos|San Sebastián=Donostiarras|Buenos Aires=Porteños|Río de Janeiro=Cariocas|São Paulo, el estado=Paulistas|Jerusalén=Jerosolimitanos|Mónaco=Monegascos|Madagascar=Malgaches|Moscú=Moscovitas|Plasencia=Placentinos
¿Cuál es el símbolo químico del @?|antimonio=Sb|arsénico=As|bario=Ba|bismuto=Bi|boro=B|bromo=Br|cadmio=Cd|cesio=Cs|cloro=Cl|kriptón=Kr|estroncio=Sr|galio=Ga|germanio=Ge|iridio=Ir|molibdeno=Mo|neodimio=Nd|osmio=Os|radio=Ra|radón=Rn|rubidio=Rb|selenio=Se|tántalo=Ta|tecnecio=Tc|torio=Th|vanadio=V|xenón=Xe|argón=Ar|berilio=Be|escandio=Sc|polonio=Po
¿Cuál es la fórmula química de @?|la sal común=NaCl|el dióxido de carbono=CO₂|el amoniaco=NH₃|el metano=CH₄|el ácido sulfúrico=H₂SO₄|el ozono=O₃|la glucosa=C₆H₁₂O₆|el ácido clorhídrico=HCl|el agua oxigenada=H₂O₂|el etanol=C₂H₅OH|el propano=C₃H₈|el butano=C₄H₁₀|el ácido nítrico=HNO₃|la sosa cáustica=NaOH|la cal viva=CaO|el carbonato cálcico=CaCO₃|el monóxido de carbono=CO|el bicarbonato sódico=NaHCO₃|el óxido de hierro rojo=Fe₂O₃|el dióxido de azufre=SO₂
¿Qué magnitud se mide en @?|hercios=Frecuencia|julios=Energía|vatios=Potencia|newtons=Fuerza|culombios=Carga eléctrica|faradios=Capacidad eléctrica|teslas=Densidad de campo magnético|kelvin=Temperatura|candelas=Intensidad luminosa|moles=Cantidad de sustancia|becquereles=Actividad radiactiva|sieverts=Dosis de radiación|henrios=Inductancia|lúmenes=Flujo luminoso|hectáreas=Superficie|quilates métricos=Masa de gemas|nudos=Velocidad|dioptrías=Potencia de una lente|radianes=Ángulo
¿Qué filósofo está asociado a @?|la frase «Pienso, luego existo»=Descartes|la frase «Solo sé que no sé nada»=Sócrates|el imperativo categórico=Immanuel Kant|el superhombre=Friedrich Nietzsche|la alegoría de la caverna=Platón|la obra «Leviatán»=Thomas Hobbes|la obra «El contrato social»=Jean-Jacques Rousseau|la lucha de clases=Karl Marx|el motor inmóvil=Aristóteles|la obra «El ser y la nada»=Jean-Paul Sartre|la frase «Yo soy yo y mi circunstancia»=Ortega y Gasset|la obra «El príncipe»=Maquiavelo|la obra «El mundo como voluntad y representación»=Arthur Schopenhauer|la obra «Ser y tiempo»=Martin Heidegger|la mente como tabla rasa en el empirismo inglés=John Locke|la obra «El utilitarismo»=John Stuart Mill|el «Tractatus logico-philosophicus»=Ludwig Wittgenstein|la obra «Elogio de la locura»=Erasmo de Róterdam|las «Confesiones» del siglo IV=Agustín de Hipona|la «Suma teológica»=Tomás de Aquino|la obra «Utopía»=Tomás Moro|la obra «El segundo sexo»=Simone de Beauvoir
¿En qué obra aparece @?|Dulcinea=Don Quijote de la Mancha|Julián Sorel=Rojo y negro|Jean Valjean=Los miserables|el capitán Ahab=Moby Dick|Raskólnikov=Crimen y castigo|Gregorio Samsa=La metamorfosis|Ana Ozores=La Regenta|Max Estrella=Luces de bohemia|Segismundo=La vida es sueño|Melibea=La Celestina|Holden Caulfield=El guardián entre el centeno|el coronel Aureliano Buendía=Cien años de soledad|Atticus Finch=Matar a un ruiseñor|Elizabeth Bennet=Orgullo y prejuicio|Heathcliff=Cumbres borrascosas|Phileas Fogg=La vuelta al mundo en ochenta días|el capitán Nemo=Veinte mil leguas de viaje submarino|d'Artagnan=Los tres mosqueteros|Edmundo Dantés=El conde de Montecristo|Daniel Sempere=La sombra del viento|Yocasta=Edipo rey|Héctor de Troya=La Ilíada|Mefistófeles=Fausto|Long John Silver=La isla del tesoro|Winston Smith=1984|Emma, la esposa del médico Charles=Madame Bovary|el joven Werther, con Lotte=Las penas del joven Werther|Andrés Hurtado=El árbol de la ciencia
¿Qué personaje histórico recibió el sobrenombre de @?|el Gran Capitán=Gonzalo Fernández de Córdoba|el Rey Sol=Luis XIV|la Doncella de Orleans=Juana de Arco|el Sabio, rey de Castilla=Alfonso X|el Conquistador, rey de Aragón=Jaime I|el Prudente=Felipe II|el Cid Campeador=Rodrigo Díaz de Vivar|el Canciller de Hierro=Otto von Bismarck|Barbarroja, emperador germánico=Federico I|el Hechizado=Carlos II|el Deseado=Fernando VII|Pepe Botella=José Bonaparte|la Reina Virgen=Isabel I de Inglaterra|Corazón de León=Ricardo I|el Terrible, zar de Rusia=Iván IV|el Doliente=Enrique III de Castilla|el Impotente=Enrique IV de Castilla|el Emplazado=Fernando IV|el Craso, rey de León=Sancho I|el Casto, rey de Asturias=Alfonso II|el Rey Planeta=Felipe IV|el Ceremonioso=Pedro IV de Aragón|el Humano=Martín I de Aragón|el Africano, general romano=Escipión
¿Quién compuso la obra «@»?|Sinfonía del Nuevo Mundo=Antonín Dvořák|Marcha Radetzky=Johann Strauss padre|Canon en re mayor=Pachelbel|El Moldava=Bedřich Smetana|Rhapsody in Blue=George Gershwin|Cuadros de una exposición=Músorgski|Sheherezade=Rimski-Kórsakov|la marcha nupcial de El sueño de una noche de verano=Mendelssohn|Gymnopédies=Erik Satie|Finlandia=Jean Sibelius|Peer Gynt=Edvard Grieg|Sueño de amor=Franz Liszt|Danzas húngaras=Johannes Brahms|Las bodas de Fígaro=Mozart|El anillo del nibelungo=Richard Wagner|Aida=Giuseppe Verdi|Tosca=Giacomo Puccini|Norma=Vincenzo Bellini|El elixir de amor=Gaetano Donizetti|La bella durmiente=Chaikovski|Carmina Burana=Carl Orff|Pedro y el lobo=Serguéi Prokófiev|Los planetas=Gustav Holst|la suite para piano Iberia=Isaac Albéniz|Goyescas=Enrique Granados|Noches en los jardines de España=Manuel de Falla|El aprendiz de brujo=Paul Dukas|Conciertos de Brandeburgo=Johann Sebastian Bach|Música acuática=Händel
¿Qué instrumento hizo célebre a @?|Paco de Lucía=Guitarra|Louis Armstrong=Trompeta|Charlie Parker=Saxofón|Ravi Shankar=Sitar|Ringo Starr=Batería|Pau Casals=Violonchelo|Niccolò Paganini=Violín|Arthur Rubinstein=Piano|Astor Piazzolla=Bandoneón|Carlos Núñez=Gaita|Jaco Pastorius=Bajo eléctrico|Nicanor Zabaleta=Arpa|Jean-Pierre Rampal=Flauta travesera|Benny Goodman=Clarinete|Andrés Segovia=Guitarra|Yehudi Menuhin=Violín|Toots Thielemans=Armónica|Tito Puente=Timbales|Yo-Yo Ma=Violonchelo|Glenn Miller=Trombón
¿Qué selección ganó el Mundial masculino de fútbol de @?|1930=Uruguay|1934=Italia|1938=Italia|1950=Uruguay|1954=Alemania|1958=Brasil|1962=Brasil|1966=Inglaterra|1970=Brasil|1974=Alemania|1978=Argentina|1982=Italia|1986=Argentina|1990=Alemania|1994=Brasil|1998=Francia|2002=Brasil|2006=Italia|2010=España|2014=Alemania|2018=Francia|2022=Argentina
¿Qué ciudad fue sede de los Juegos Olímpicos de verano de @?|1896=Atenas|1904=San Luis|1908=Londres|1912=Estocolmo|1920=Amberes|1928=Ámsterdam|1932=Los Ángeles|1936=Berlín|1952=Helsinki|1956=Melbourne|1960=Roma|1964=Tokio|1968=Ciudad de México|1972=Múnich|1976=Montreal|1980=Moscú|1988=Seúl|1992=Barcelona|1996=Atlanta|2000=Sídney|2008=Pekín|2012=Londres|2016=Río de Janeiro|2024=París
¿En qué cordillera o sierra está @?|el Everest=Himalaya|el Aconcagua=Andes|el Mont Blanc=Alpes|el Aneto=Pirineos|el Mulhacén=Sierra Nevada|el Elbrus=Cáucaso|el Toubkal=Atlas|el Cervino=Alpes|el pico Almanzor=Sierra de Gredos|Peñalara=Sierra de Guadarrama|el Moncayo=Sistema Ibérico|el Naranjo de Bulnes=Picos de Europa|el Chimborazo=Andes|el K2=Karakórum|el Denali=Cordillera de Alaska|el Annapurna=Himalaya|el Monte Perdido=Pirineos|el Teleno=Montes de León
¿En qué país está el volcán @?|Etna=Italia|Vesubio=Italia|Popocatépetl=México|Cotopaxi=Ecuador|Krakatoa=Indonesia|Hekla=Islandia|Santa Helena=Estados Unidos|Pinatubo=Filipinas|Mayón=Filipinas|Arenal=Costa Rica|Villarrica=Chile|Misti=Perú|Nyiragongo=República Democrática del Congo|Kilauea=Estados Unidos|Sakurajima=Japón|Santorini, hoy sumergido en parte=Grecia|Masaya=Nicaragua|Pacaya=Guatemala
¿De qué país era originario @?|Pablo Neruda=Chile|Octavio Paz=México|Rubén Darío=Nicaragua|José Martí=Cuba|Mario Benedetti=Uruguay|Augusto Roa Bastos=Paraguay|Miguel Ángel Asturias=Guatemala|Rómulo Gallegos=Venezuela|Fernando Pessoa=Portugal|Henrik Ibsen=Noruega|Hans Christian Andersen=Dinamarca|August Strindberg=Suecia|Molière=Francia|Yukio Mishima=Japón|Rabindranath Tagore=India|Naguib Mahfuz=Egipto|Paulo Coelho=Brasil|Jean Sibelius=Finlandia|Béla Bartók=Hungría|René Magritte=Bélgica|Piet Mondrian=Países Bajos|Gustav Klimt=Austria|Fernando Botero=Colombia|Oswaldo Guayasamín=Ecuador|César Vallejo=Perú|Julia de Burgos=Puerto Rico|Seamus Heaney=Irlanda|Orhan Pamuk=Turquía|Wisława Szymborska=Polonia|Milan Kundera, por nacimiento=Chequia
¿Cuál es el nombre romano de @?|Zeus=Júpiter|Poseidón=Neptuno|Ares=Marte|Afrodita=Venus|Hermes=Mercurio|Atenea=Minerva|Artemisa=Diana|Hades=Plutón|Dioniso=Baco|Hefesto=Vulcano|Hera=Juno|Deméter=Ceres|Cronos=Saturno|Eros=Cupido|Hestia=Vesta|Perséfone=Proserpina|Eos=Aurora|Niké=Victoria|Odiseo=Ulises
¿Qué significa la palabra «@»?|efímero=Que dura poco|ubérrimo=Muy fértil|pusilánime=Falto de valor|inocuo=Que no hace daño|prolijo=Demasiado extenso|lacónico=Breve y conciso|perenne=Que no muere o dura siempre|acérrimo=Muy firme y tenaz|ínclito=Ilustre y famoso|melifluo=Dulce y suave al hablar|ignoto=Desconocido|vetusto=Muy antiguo|diáfano=Transparente o despejado|procaz=Desvergonzado|beodo=Borracho|famélico=Muy hambriento|locuaz=Que habla mucho|inefable=Que no se puede expresar con palabras|ecléctico=Que mezcla estilos distintos|taciturno=Callado y melancólico|somero=Superficial|magnánimo=Generoso y noble|ubicuo=Que está en todas partes|hilarante=Que provoca risa|onírico=Relativo a los sueños|lúdico=Relativo al juego|bucólico=Relativo a la vida campestre|exiguo=Muy escaso|arcano=Secreto y misterioso|petulante=Presumido
¿Qué significa en alemán «@»?|Hund=Perro|Katze=Gato|Haus=Casa|Buch=Libro|Baum=Árbol|Apfel=Manzana|Tisch=Mesa|Stuhl=Silla|Brot=Pan|Käse=Queso|Wasser=Agua|Fenster=Ventana|Schule=Escuela|Blume=Flor|Schlüssel=Llave|Regen=Lluvia|Vogel=Pájaro|Stadt=Ciudad|Zug=Tren
¿En qué provincia está @?|Aracena=Huelva|Benidorm=Alicante|Sitges=Barcelona|Nerja=Málaga|Almagro=Ciudad Real|Albarracín=Teruel|Olite=Navarra|Pedraza=Segovia|Morella=Castellón|Sanlúcar de Barrameda=Cádiz|Baeza=Jaén|Mojácar=Almería|Trujillo=Cáceres|Astorga=León|Medina del Campo=Valladolid|Tarifa=Cádiz|Lorca=Murcia|Requena=Valencia|Ribadeo=Lugo|Combarro=Pontevedra|Sigüenza=Guadalajara|El Burgo de Osma=Soria|Arévalo=Ávila|Béjar=Salamanca|Toro=Zamora|Jaca=Huesca|Olot=Girona|Tàrrega=Lleida|Montblanc=Tarragona|Laguardia=Álava|Getaria=Guipúzcoa|Bermeo=Vizcaya|Tordesillas=Valladolid|Lerma=Burgos|Aguilar de Campoo=Palencia|Tarancón=Cuenca|Hellín=Albacete|Don Benito=Badajoz|Carballo=A Coruña|Verín=Ourense|Lucena=Córdoba|Loja, en Andalucía=Granada|Osuna=Sevilla
¿Qué potencia representa el prefijo @?|deca=Diez|hecto=Cien|kilo=Mil|mega=Un millón|giga=Mil millones|tera=Un billón|peta=Mil billones|deci=Una décima|centi=Una centésima|mili=Una milésima|micro=Una millonésima|nano=Una milmillonésima|pico=Una billonésima
¿Quién esculpió o creó @?|El pensador=Auguste Rodin|el Discóbolo=Mirón|El rapto de Proserpina=Bernini|el David de mármol de Florencia=Miguel Ángel|el Peine del viento=Eduardo Chillida|El hombre que camina=Alberto Giacometti|la Piedad del Vaticano=Miguel Ángel|el Éxtasis de santa Teresa=Bernini|Los burgueses de Calais=Auguste Rodin|Psique reanimada por el beso del Amor=Antonio Canova|el David de bronce con sombrero=Donatello|la gran araña Maman=Louise Bourgeois|el perro de flores Puppy de Bilbao=Jeff Koons|Perseo con la cabeza de Medusa=Benvenuto Cellini|el Doríforo=Policleto|la Venus Victrix de Paulina Bonaparte=Antonio Canova
¿En qué ciudad tiene su sede principal @?|la ONU=Nueva York|la UNESCO=París|la FAO=Roma|la Organización Mundial de la Salud=Ginebra|el Banco Central Europeo=Fráncfort|la Corte Internacional de Justicia=La Haya|la OPEP=Viena|la OTAN=Bruselas|el Fondo Monetario Internacional=Washington|la Organización Marítima Internacional=Londres|la organización de la ONU para el Turismo=Madrid|Interpol=Lyon|la sede oficial del Parlamento Europeo=Estrasburgo|el Tribunal de Justicia de la Unión Europea=Luxemburgo|la FIFA=Zúrich|el Comité Olímpico Internacional=Lausana|el programa de la ONU para el Medio Ambiente=Nairobi|la Liga Árabe=El Cairo|la Unión Africana=Adís Abeba
¿Qué árbol o planta leñosa produce @?|el corcho=Alcornoque|el dátil=Palmera datilera|la bellota dulce de la dehesa=Encina|la nuez=Nogal|el látex del caucho natural=Hevea|la hoja que comen los gusanos de seda=Morera|el grano del que sale el chocolate=Cacaotero|el higo=Higuera|la fruta erizada del otoño que se asa=Castaño|la nuez moscada=Mirística|la aceituna=Olivo
`)
 tables(4,`
¿Qué ciudad es la capital de @?|Burkina Faso=Uagadugú|Eritrea=Asmara|Ruanda=Kigali|Burundi=Gitega|Malaui=Lilongüe|Botsuana=Gaborone|Namibia=Windhoek|Zambia=Lusaka|Zimbabue=Harare|Mozambique=Maputo|Madagascar=Antananarivo|Somalia=Mogadiscio|Uganda=Kampala|Camerún=Yaundé|Gabón=Libreville|Togo=Lomé|Benín=Porto Novo|Níger=Niamey|Chad=Yamena|Mali=Bamako|Mauritania=Nuakchot|Liberia=Monrovia|Sierra Leona=Freetown|Guinea=Conakri|Guyana=Georgetown|Belice=Belmopán|Papúa Nueva Guinea=Port Moresby|Fiyi=Suva|Samoa=Apia|Tonga=Nukualofa|Brunéi=Bandar Seri Begawan|Laos=Vientián|Myanmar=Naipyidó|Bangladés=Daca|Pakistán=Islamabad|Afganistán=Kabul|Tayikistán=Dusambé|Turkmenistán=Asjabad|Uzbekistán=Taskent|Kirguistán=Biskek|Azerbaiyán=Bakú|Moldavia=Chisináu|Montenegro=Podgorica|Macedonia del Norte=Skopie|Bosnia y Herzegovina=Sarajevo|Bielorrusia=Minsk|Malta=La Valeta|Catar=Doha|Baréin=Manama|Omán=Mascate|Yemen=Saná|Jordania=Amán|Líbano=Beirut|Siria=Damasco|Bután=Timbu|Maldivas=Malé
¿Cuál es la capital del estado estadounidense de @?|California=Sacramento|Texas=Austin|Florida=Tallahassee|Nueva York=Albany|Illinois=Springfield|Massachusetts=Boston|Washington=Olympia|Nevada=Carson City|Arizona=Phoenix|Colorado=Denver|Georgia=Atlanta|Míchigan=Lansing|Pensilvania=Harrisburg|Ohio=Columbus|Oregón=Salem|Luisiana=Baton Rouge|Alaska=Juneau|Hawái=Honolulu|Virginia=Richmond|Tennessee=Nashville|Misuri=Jefferson City|Minnesota=Saint Paul|Wisconsin=Madison|Utah=Salt Lake City|Indiana=Indianápolis|Nueva Jersey=Trenton|Kentucky=Frankfort|Alabama=Montgomery|Maryland=Annapolis|Montana=Helena
¿Qué número atómico tiene el @?|hidrógeno=1|helio=2|litio=3|carbono=6|nitrógeno=7|oxígeno=8|neón=10|sodio=11|magnesio=12|aluminio=13|silicio=14|fósforo=15|azufre=16|cloro=17|potasio=19|calcio=20|hierro=26|cobre=29|zinc=30|plata=47|estaño=50|oro=79|mercurio=80|plomo=82|uranio=92
¿De qué planeta o planeta enano es satélite @?|Fobos=Marte|Deimos=Marte|Europa=Júpiter|Ío=Júpiter|Calisto=Júpiter|Encélado=Saturno|Rea=Saturno|Jápeto=Saturno|Mimas=Saturno|Titania=Urano|Oberón=Urano|Miranda=Urano|Ariel=Urano|Nereida=Neptuno|Caronte=Plutón|Amaltea=Júpiter|Hiperión=Saturno|Dione=Saturno|Umbriel=Urano|Proteo=Neptuno|Hidra, descubierta en 2005=Plutón
¿En qué constelación está la estrella @?|Sirio=Can Mayor|Betelgeuse=Orión|Rigel=Orión|Vega=Lira|Antares=Escorpio|Aldebarán=Tauro|Polar=Osa Menor|Deneb=Cisne|Altair=Águila|Régulo=Leo|Espiga=Virgo|Arturo=Boyero|Pólux=Géminis|Capella=Auriga|Canopus=Quilla|Proción=Can Menor|Fomalhaut=Pez Austral
¿A qué animal corresponde el nombre científico @?|Canis lupus=Lobo|Felis catus=Gato|Panthera leo=León|Equus caballus=Caballo|Panthera tigris=Tigre|Ursus maritimus=Oso polar|Loxodonta africana=Elefante africano|Vulpes vulpes=Zorro rojo|Bos taurus=Vaca|Sus scrofa=Jabalí|Lynx pardinus=Lince ibérico|Giraffa camelopardalis=Jirafa|Balaenoptera musculus=Ballena azul|Ailuropoda melanoleuca=Panda gigante|Pan troglodytes=Chimpancé|Apis mellifera=Abeja europea|Oryctolagus cuniculus=Conejo|Aquila adalberti=Águila imperial ibérica|Delphinus delphis=Delfín común|Ursus arctos=Oso pardo|Capra pyrenaica=Cabra montés|Panthera onca=Jaguar
¿En qué obra de Shakespeare aparece @?|Ofelia=Hamlet|Desdémona=Otelo|Cordelia=El rey Lear|Banquo=Macbeth|el prestamista Shylock=El mercader de Venecia|el duende Puck=El sueño de una noche de verano|Próspero=La tempestad|Mercucio=Romeo y Julieta|Petruchio=La fierecilla domada|Bruto, el conspirador=Julio César|Yago=Otelo|Polonio=Hamlet|Malvolio=Noche de Reyes|Beatriz y Benedicto=Mucho ruido y pocas nueces|Rosalinda en el bosque de Arden=Como gustéis|Hermione y Leontes=Cuento de invierno
¿A qué ópera pertenece «@»?|Nessun dorma=Turandot|La donna è mobile=Rigoletto|el aria de la habanera=Carmen|el brindis Libiamo=La traviata|el aria de la Reina de la Noche=La flauta mágica|Largo al factotum=El barbero de Sevilla|Un bel dì vedremo=Madama Butterfly|Che gelida manina=La bohème|E lucevan le stelle=Tosca|el coro Va, pensiero=Nabucco|O mio babbino caro=Gianni Schicchi|Casta diva=Norma|Una furtiva lagrima=El elixir de amor|Voi che sapete=Las bodas de Fígaro|La marcha triunfal de Radamés=Aida
¿Qué arquitecto o arquitecta diseñó @?|la Casa Milà=Antoni Gaudí|el Guggenheim de Bilbao=Frank Gehry|la Ópera de Sídney=Jørn Utzon|la Casa de la Cascada=Frank Lloyd Wright|la Villa Savoye=Le Corbusier|la pirámide de cristal del Louvre=Ieoh Ming Pei|el puente del Alamillo de Sevilla=Santiago Calatrava|el Palau de la Música Catalana=Domènech i Montaner|la catedral de Brasilia=Oscar Niemeyer|la cúpula de la catedral de Florencia=Brunelleschi|la mayor parte de El Escorial=Juan de Herrera|la torre Agbar de Barcelona=Jean Nouvel|el Kursaal de San Sebastián=Rafael Moneo|el Pabellón alemán de Barcelona de 1929=Mies van der Rohe|el edificio de la Bauhaus en Dessau=Walter Gropius|el Centro Heydar Aliyev de Bakú=Zaha Hadid|la nueva cúpula del Reichstag=Norman Foster
¿En qué localidad o ciudad nació @?|Cervantes=Alcalá de Henares|Picasso=Málaga|Salvador Dalí=Figueres|Goya=Fuendetodos|García Lorca=Fuente Vaqueros|Mozart=Salzburgo|Beethoven=Bonn|William Shakespeare=Stratford-upon-Avon|Napoleón=Ajaccio|Albert Einstein=Ulm|Chopin=Żelazowa Wola|Johann Sebastian Bach=Eisenach|Sigmund Freud=Příbor|Immanuel Kant=Königsberg|Karl Marx=Tréveris|Charles Darwin=Shrewsbury|Galileo=Pisa|Elvis Presley=Tupelo|Rembrandt=Leiden|Miguel Hernández=Orihuela|Juan Ramón Jiménez=Moguer|Rafael Alberti=El Puerto de Santa María|Rafa Nadal=Manacor|Miguel Induráin=Villava|Severiano Ballesteros=Pedreña|Pedro Almodóvar=Calzada de Calatrava|Messi=Rosario|Shakira=Barranquilla|Miguel Delibes=Valladolid|Isaac Newton=Woolsthorpe
¿En qué año @?|cayó Constantinopla en manos otomanas=1453|se depuso al último emperador romano de Occidente=476|fue la batalla de las Navas de Tolosa=1212|fue la batalla de Lepanto=1571|zarpó contra Inglaterra la Armada Invencible=1588|se promulgó la Constitución de Cádiz=1812|fue la batalla de Waterloo=1815|declararon su independencia los Estados Unidos=1776|fue la batalla de Trafalgar=1805|fue la batalla de Hastings=1066|se firmó la Carta Magna inglesa=1215|cruzaron los musulmanes el estrecho para conquistar Hispania=711|publicó Lutero sus 95 tesis=1517|completó Elcano la primera vuelta al mundo=1522|se firmó la Paz de Westfalia=1648|se publicó la primera parte del Quijote=1605|coronaron emperador a Carlomagno=800|se casaron los Reyes Católicos=1469|se firmó el Tratado de Tordesillas=1494|fue el desastre colonial español=1898|se firmó el Tratado de Utrecht=1713|fue la revolución conocida como La Gloriosa=1868
¿Qué escritor o escritora creó a @?|Hércules Poirot=Agatha Christie|el comisario Maigret=Georges Simenon|Pepe Carvalho=Manuel Vázquez Montalbán|Philip Marlowe=Raymond Chandler|Sam Spade=Dashiell Hammett|el detective Auguste Dupin=Edgar Allan Poe|el padre Brown=G. K. Chesterton|el inspector Kurt Wallander=Henning Mankell|el comisario Montalbano=Andrea Camilleri|Mikael Blomkvist=Stieg Larsson|la inspectora Petra Delicado=Alicia Giménez Bartlett|el sargento Bevilacqua=Lorenzo Silva|la inspectora Amaia Salazar=Dolores Redondo|Robert Langdon=Dan Brown|Sherlock Holmes=Arthur Conan Doyle|el comisario Brunetti=Donna Leon
¿Qué significa en portugués «@»?|borracha=Goma de borrar|polvo=Pulpo|salsa=Perejil|rato=Ratón|cachorro=Perro|janela=Ventana|talher=Cubierto|escritório=Despacho|oficina=Taller|sobremesa=Postre|esquisito=Raro|presunto=Jamón|cueca=Calzoncillos|pelado=Desnudo|alcatifa=Alfombra|logo=Luego
¿Qué dios o diosa egipcios se asocian con @?|el sol del mediodía=Ra|la momificación=Anubis|el reino de los muertos como soberano=Osiris|la magia y la maternidad=Isis|el halcón protector del faraón=Horus|el desierto y el caos=Seth|la escritura y la sabiduría=Tot|la cabeza de gata=Bastet|el cocodrilo=Sobek|la vaca y la alegría=Hathor|la verdad y la justicia=Maat|la creación como patrón de los artesanos de Menfis=Ptah
¿Qué enfermedad o problema causa la falta grave de @?|vitamina C=Escorbuto|vitamina D en la infancia=Raquitismo|vitamina B1=Beriberi|vitamina B3=Pelagra|vitamina A=Ceguera nocturna|vitamina K=Fallos de coagulación|yodo=Bocio|vitamina B12=Anemia perniciosa
¿Qué país muestra en su bandera @?|una hoja de arce=Canadá|un cedro=Líbano|un dragón blanco=Bután|un fusil AK-47=Mozambique|una rueda azul de 24 radios=India|un águila devorando una serpiente=México|el templo de Angkor Wat=Camboya|un escudo masái con lanzas=Kenia|un loro=Dominica|un león con una espada=Sri Lanka|un globo estrellado con un lema sobre el orden=Brasil|dos pendones triangulares superpuestos=Nepal|un escudo distinto en cada cara=Paraguay|una estrella azul de seis puntas=Israel
¿Qué metal se obtiene principalmente de @?|la bauxita=Aluminio|la hematites=Hierro|la galena=Plomo|el cinabrio=Mercurio|la blenda=Zinc|la calcopirita=Cobre|la casiterita=Estaño|la pechblenda=Uranio|la pirolusita=Manganeso|la scheelita=Wolframio
¿Qué órgano o glándula produce principalmente @?|la adrenalina=Glándulas suprarrenales|la tiroxina=Tiroides|la hormona del crecimiento=Hipófisis|la testosterona=Testículos|la progesterona fuera del embarazo=Ovarios|la eritropoyetina=Riñones
¿Qué indica en música el término @?|allegro=Rápido y animado|adagio=Lento|presto=Muy rápido|andante=A paso tranquilo|forte=Con volumen fuerte|piano=Con volumen suave|crescendo=Aumentar el volumen|staccato=Notas cortas y separadas|legato=Notas ligadas sin cortes|da capo=Volver al principio|fermata=Alargar la nota a voluntad|pizzicato=Pellizcar las cuerdas|ritardando=Frenar poco a poco|accelerando=Ir cada vez más deprisa|glissando=Deslizarse entre dos notas
¿Qué parte de la célula @?|produce la mayor parte de la energía=Mitocondria|guarda la mayor parte del ADN=Núcleo|fabrica proteínas=Ribosoma|realiza la fotosíntesis=Cloroplasto|digiere residuos=Lisosoma|empaqueta y distribuye proteínas=Aparato de Golgi|almacena agua en las plantas=Vacuola|da rigidez externa a las células vegetales=Pared celular|organiza el huso en las células animales=Centrosoma
¿Qué país actual se llamaba antiguamente @?|Siam=Tailandia|Ceilán=Sri Lanka|Persia=Irán|Birmania=Myanmar|Abisinia=Etiopía|Rodesia del Sur=Zimbabue|Alto Volta=Burkina Faso|Zaire=República Democrática del Congo|Dahomey=Benín|Formosa=Taiwán|Kampuchea=Camboya|Tanganica, antes de unirse a Zanzíbar=Tanzania|Bechuanalandia=Botsuana|Nyasalandia=Malaui|Suazilandia=Esuatini|Nuevas Hébridas=Vanuatu|Honduras Británica=Belice|Costa de Oro=Ghana|África del Sudoeste=Namibia
¿Qué ciudad actual se llamó @?|Bizancio=Estambul|Lutecia=París|Londinium=Londres|Caesaraugusta=Zaragoza|Hispalis=Sevilla|Barcino=Barcelona|Gades=Cádiz|Olisipo=Lisboa|Vindobona=Viena|Pompaelo=Pamplona|Ilerda=Lleida|Iliberis=Granada|Aquae Sulis=Bath|Eboracum=York|Lugdunum=Lyon|Massilia=Marsella|Parténope=Nápoles|Edo=Tokio|Cristianía=Oslo|Leningrado=San Petersburgo|Stalingrado=Volgogrado|Saigón=Ciudad Ho Chi Minh
¿Cuál es o era el nombre real de @?|Azorín=José Martínez Ruiz|Fernán Caballero=Cecilia Böhl de Faber|George Sand=Aurore Dupin|George Eliot=Mary Ann Evans|Mark Twain=Samuel Clemens|Lewis Carroll=Charles Dodgson|Pablo Neruda=Neftalí Reyes|Gabriela Mistral=Lucila Godoy|Molière=Jean-Baptiste Poquelin|Stendhal=Henri Beyle|Voltaire=François-Marie Arouet|George Orwell=Eric Blair|Tirso de Molina=Gabriel Téllez|Stan Lee=Stanley Lieber|Marilyn Monroe=Norma Jeane Mortenson|Freddie Mercury=Farrokh Bulsara|Elton John=Reginald Dwight|Bob Dylan=Robert Zimmerman|Lady Gaga=Stefani Germanotta|Pelé=Edson Arantes do Nascimento|Cantinflas=Mario Moreno|Camarón de la Isla=José Monge|Clarín=Leopoldo Alas
`)
 return bank
}
if(typeof module!=='undefined')module.exports=ladderBank

;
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

;

let localHistory={},snapshot='',blocked=false,temporary=false
try{
 try{snapshot=localStorage.jaleooHistory||'{}'}catch{temporary=true;snapshot='{}'}
 localHistory=JSON.parse(snapshot)
 if(!localHistory||typeof localHistory!=='object'||Array.isArray(localHistory))throw Error()
}catch{blocked=true;localHistory={}}
const offlineLibrary=makeLibrary(localHistory,data=>{
 try{
  if(temporary)return
  if(blocked||(localStorage.jaleooHistory||'{}')!==snapshot)throw Error()
  const next=JSON.stringify(data)
  try{localStorage.jaleooHistory=next}catch{temporary=true;return}
  snapshot=next
 }catch{throw Object.assign(Error('Historial no disponible'),{storage:true})}
},true)
offlineEngine.temporary=()=>temporary
// Preguntas sin historial, para la partida de muestra.
offlineEngine.blank=()=>makeLibrary({},()=>{},true)
function offlineEngine(mode,program,library=offlineLibrary){
 return createEngine('local',mode,{program,words,panels,mimeGroups,auction,library,addresses:()=>[],randomUUID:()=>String(Math.random()),randomInt:(a,b)=>b===undefined?Math.floor(Math.random()*a):a+Math.floor(Math.random()*(b-a))})
}
window.offlineEngine=offlineEngine
})()