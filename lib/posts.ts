export interface Post {
  slug:        string;
  cat:         string;
  title:       string;
  excerpt:     string;
  date:        string;
  readingTime: string;
  content:     string; // HTML simple
  image_url?:  string;
}

// Algunos registros de blog_posts en Supabase guardan el sufijo de marca ya
// incrustado en el título. app/layout.tsx aplica un title template ('%s | Quantum
// Holistic') a todo metadata.title, así que usar ese título tal cual duplica el
// sufijo tanto en <title> como en el <h1> visible.
export function cleanPostTitle(title: string): string {
  return title.replace(/\s*\|\s*Quantum Holistic\s*$/i, '').trim();
}

export const POSTS: Post[] = [
  {
    slug:        '2027-01-02-romero-arbusto-florece-invierno-cuida-cocina',
    cat:         'Herbología',
    title:       'Romero: el arbusto que florece en invierno y cuida la cocina',
    excerpt:     'En enero, cuando la huerta descansa, el romero sigue verde y a menudo en flor. Una ramita basta: aroma, química y cocina de temporada, sin humo.',
    date:        '2 ene 2027',
    readingTime: '4 min',
    image_url:   'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/Rosmarinus_officinalis133095382.jpg/960px-Rosmarinus_officinalis133095382.jpg',
    content: `
<p>Hay plantas de temporada. Y hay plantas que sostienen todas las temporadas. El romero (<em>Salvia rosmarinus</em>, antes <em>Rosmarinus officinalis</em>) es de las segundas: arbusto perenne mediterráneo, de hojas estrechas como agujas, que en pleno invierno sigue verde en el Garraf y en buena parte de la costa, y no pocas veces se llena de flores azuladas o lilas cuando casi nada más florece.</p>
<p>Cuidar también es esto. Mirar lo que ya está cerca, en el borde del camino, en el jardín o en una maceta al sol. Y usar poco, porque con el romero poco es mucho.</p>

<h2>Lo que hay dentro, sin humo</h2>
<p>El perfume del romero no es un misterio: es química. Sus hojas guardan aceites esenciales con 1,8-cineol, alcanfor y alfa-pineno, entre otros compuestos volátiles. Son los que se liberan al frotar una ramita entre los dedos y los que perfuman un aceite o un asado.</p>
<p>También hay compuestos fenólicos como el ácido rosmarínico, y diterpenos como el ácido carnósico y el carnosol, concentrados en la hoja. Nombrarlos no convierte una ramita en medicina, y aquí no prometemos nada: sirve para entender por qué una cantidad pequeña ya se nota en el plato, y por qué el extracto concentrado no es lo mismo que el condimento.</p>
<p>El conductor importa. Muchos de esos compuestos aromáticos se disuelven mejor en grasa que en agua. Por eso el romero funciona tan bien en aceite de oliva virgen extra: el aceite recoge el aroma y lo reparte por todo el bocado. Producto, refuerzo y conductor, en una sola ramita.</p>

<h2>En la cocina de enero</h2>
<p>Prueba sencilla, de temporada: patatas o calabaza al horno con aceite de oliva, sal y una ramita de romero entera, retirada antes de servir. O unas alubias blancas cocidas con laurel y, al final, un hilo de aceite en el que ha reposado romero unos minutos fuera del fuego, sin freírlo.</p>
<p>Si lo picas, que sea muy fino y en poca cantidad: la hoja es dura y su sabor domina. En rama perfuma; picado en exceso, manda. También acompaña bien a la alcachofa, al calçot asado y a los guisos de legumbre de estos días, siempre como fondo, nunca como protagonista gritón.</p>
<p>En la mirada ayurvédica, los sabores amargo y picante tienen su lugar dentro de una comida completa, en su medida. Lo contamos como legado cultural y culinario, sin promesas médicas ni diagnósticos.</p>

<h2>Reconocerlo y recogerlo bien</h2>
<p>El romero verdadero tiene hojas lineares, verde oscuro y brillantes por el haz, blanquecinas por el envés, con el borde enrollado. Al frotarlas, el aroma es claro, resinoso e inconfundible. Si una planta parecida no huele así, no la uses en cocina.</p>
<p>Recoge solo de plantas que conozcas, lejos de carreteras y de tratamientos que desconozcas. Corta puntas tiernas, sin desnudar el arbusto, y deja las flores para las abejas cuando las haya: en invierno, una flor abierta es un recurso escaso.</p>

<h2>Precauciones</h2>
<p>Usado como condimento, en pequeña cantidad, el romero forma parte de la cocina tradicional mediterránea. Aun así: si tienes alergia a plantas de la familia de las lamiáceas —como la salvia, la menta o el tomillo—, ten precaución y consulta antes.</p>
<p>Y una distinción importante: la ramita en la olla no es lo mismo que el aceite esencial ni que los extractos concentrados en cápsulas. No ingieras aceite esencial de romero. Si estás embarazada, das el pecho, tomas medicación o tienes epilepsia, consulta con tu médico o farmacéutico antes de usar extractos, suplementos o aceite esencial, también aplicado sobre la piel en cantidad.</p>
<p>En exceso, el romero puede resultar indigesto y su sabor se vuelve amargo y medicinal: la medida es parte del cuidado. Si notas alguna reacción, suspende su uso y busca consejo profesional.</p>
<p><em>Este artículo es divulgativo. No sustituye el consejo de un profesional sanitario.</em></p>

<p><small>Fotografía: THOR, «Flowering Rosemary», romero en flor, <a href="https://commons.wikimedia.org/wiki/File:Rosmarinus_officinalis133095382.jpg">Wikimedia Commons</a>, licencia <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>.</small></p>

<h2>Seguir cuidando, juntos</h2>
<p>Si quieres recibir las próximas piezas y formar parte de la comunidad que estamos cuidando, apúntate a la lista de espera por correo.</p>
<p><a href="mailto:hola@quantum-holistic.com?subject=Quantum%20Pro">Apúntate a Quantum Pro</a></p>
    `.trim(),
  },

  {
    slug:        '2027-01-01-calcot-enero-huerta-fuego-mesa-compartida',
    cat:         'Herbología',
    title:       'Calçot: enero en la huerta, fuego breve y mesa compartida',
    excerpt:     'Empieza el año y la huerta cercana ya tiene su gesto: un tallo blanco y dulce que se asa, se pela con los dedos y se comparte. Cuidar también es comer en temporada.',
    date:        '1 ene 2027',
    readingTime: '4 min',
    image_url:   'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Cal%C3%A7ots_04.jpg/960px-Cal%C3%A7ots_04.jpg',
    content: `
<p>El año empieza y, en Cataluña, la huerta ya marca el calendario. Enero es tiempo de calçot: el brote tierno de la cebolla blanca (<em>Allium cepa</em>), cultivado de una forma muy concreta.</p>
<p>La cebolla se replanta y, a medida que crece, se va cubriendo de tierra. En catalán, <em>calçar</em>. De ahí su nombre. Bajo la tierra, el tallo se alarga blanco, tierno y dulce, sin formar un bulbo grande. La tradición se cuenta desde Valls, en el Alt Camp, y la temporada va del invierno a la primavera, con su momento fuerte entre enero y marzo.</p>

<h2>Lo que hay dentro, sin humo</h2>
<p>El calçot es, sobre todo, agua y fibra, con azúcares propios que al asarse se vuelven dulces. Como otras plantas del género <em>Allium</em>, guarda fructanos —fibras fermentables, entre ellas inulina— y compuestos azufrados, los que dan su aroma característico al cortarlo.</p>
<p>También hay flavonoides como la quercetina, más concentrados en las capas externas. Y aquí va la parte honesta: en la calçotada esas capas son las que se queman y se retiran. Lo que comemos es el corazón tierno. No hace falta exagerar el plato para cuidarlo. Su valor está en otro sitio: verdura de temporada, de cerca, cocinada al momento y comida en compañía.</p>
<p>La salsa que lo acompaña, la salvitxada, pariente del romesco, lleva frutos secos, tomate, pimiento seco, ajo y aceite de oliva. Esa grasa no es un detalle menor: ayuda a absorber los compuestos liposolubles de la comida y convierte un tallo ligero en un bocado completo. Producto, refuerzo y conductor, en la misma mesa.</p>

<h2>El fuego, con medida</h2>
<p>El gesto tradicional es asarlo sobre llama viva, a menudo de sarmientos, hasta que la capa externa se ennegrece. Después se envuelve un momento para que el vapor termine de ablandar el interior, se pela con los dedos y se moja en la salsa.</p>
<p>Cuidar también es saber qué parte no se come. La capa carbonizada se retira y se desecha; no se mastica lo quemado. En casa, sin brasa, funciona al horno fuerte o a la plancha, girándolo hasta que esté tierno, y terminándolo envuelto unos minutos. No es lo mismo que la fiesta, pero respeta la planta.</p>
<p>Al elegirlos, busca manojos con el tallo blanco firme, sin partes blandas ni olor agrio, y las hojas verdes aún vivas. Guárdalos en la nevera, envueltos en un paño, y úsalos en pocos días.</p>

<h2>Otra forma de llevarlo a la mesa</h2>
<p>Pasada la calçotada, el calçot entra en la cocina diaria: cortado en trozos y salteado con aceite de oliva, en una tortilla, en un arroz de verduras de invierno o en una crema con patata y un hilo de aceite en crudo. La parte verde tierna también se aprovecha, picada como una cebolleta.</p>
<p>En la mirada ayurvédica, el sabor picante tiene su lugar dentro de una comida completa, en su medida. Lo contamos como legado cultural y culinario, sin promesas médicas ni diagnósticos.</p>

<h2>Precauciones</h2>
<p>Como alimento, el calçot forma parte de la cocina tradicional. Aun así: si tienes alergia a la cebolla o a otras plantas del género <em>Allium</em>, ten precaución y consulta antes.</p>
<p>Sus fructanos fermentan en el intestino. En cantidad grande pueden dar gases e hinchazón, y a las personas con intestino irritable o que siguen una pauta baja en FODMAP les puede sentar mal. También puede molestar si tienes reflujo. Empieza con pocos y escucha a tu cuerpo.</p>
<p>La salsa lleva almendras y avellanas: ojo si hay alergia a frutos secos, y avisa siempre a quien se sienta a la mesa. A los niños pequeños, córtales el calçot en trozos y supervisa la comida.</p>
<p>Y una distinción importante: el calçot como verdura no es lo mismo que los extractos concentrados de cebolla en cápsulas. Si estás embarazada, das el pecho o tomas medicación, consulta con tu médico o farmacéutico antes de usar extractos o suplementos. En casa, un aviso claro: la cebolla y sus parientes son tóxicos para perros y gatos. No se los des nunca.</p>
<p>Si notas alguna reacción, suspende su uso y busca consejo profesional.</p>
<p><em>Este artículo es divulgativo. No sustituye el consejo de un profesional sanitario.</em></p>

<p><small>Fotografía: Wamito, «Calçots 04», calçots asados, <a href="https://commons.wikimedia.org/wiki/File:Cal%C3%A7ots_04.jpg">Wikimedia Commons</a>, dominio público.</small></p>

<h2>Seguir cuidando, juntos</h2>
<p>Si quieres recibir las próximas piezas y formar parte de la comunidad que estamos cuidando, apúntate a la lista de espera por correo.</p>
<p><a href="mailto:hola@quantum-holistic.com?subject=Quantum%20Pro">Apúntate a Quantum Pro</a></p>
    `.trim(),
  },

  {
    slug:        '2026-12-31-uva-vitis-vinifera-doce-uvas-ano-que-empieza-cuidando',
    cat:         'Herbología',
    title:       'Uva de mesa: doce uvas, un año que empieza cuidando',
    excerpt:     'Esta noche doce uvas marcan las campanadas. Detrás hay una vid, una bolsa de papel en el Vinalopó y una forma sencilla de cuidar: fruta entera, en su momento.',
    date:        '31 dic 2026',
    readingTime: '4 min',
    image_url:   'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e2/Vitis_vinifera.jpg/960px-Vitis_vinifera.jpg',
    content: `
<p>Esta noche, doce uvas. Una por campanada. Una por mes, dice la tradición.</p>
<p>Detrás de ese gesto hay una planta: la vid (<em>Vitis vinifera</em>), trepadora mediterránea de hoja caduca que en diciembre descansa, sin hojas, mientras su fruta llega a la mesa. Cuidar también es saber eso. Qué planta es. De dónde viene. En qué momento se come.</p>

<h2>Lo que aporta, sin humo</h2>
<p>La uva de mesa es, sobre todo, agua y azúcares naturales —glucosa y fructosa—, con fibra en la piel, potasio y pequeñas cantidades de vitaminas. En la piel, sobre todo en las variedades oscuras, hay también compuestos fenólicos, los que dan color y parte del sabor.</p>
<p>Comerla entera, con su piel bien lavada, conserva esa fibra y obliga a masticar baya a baya. En zumo se pierde buena parte de la fibra y es fácil tomar muchas uvas en un vaso. En pasas, el agua se va y el azúcar se concentra en poco volumen. La misma planta, tres ritmos distintos. Para esta noche, la fruta entera es la que mejor cuida el ritmo.</p>
<p>En Ayurveda la uva se conoce como <em>draksha</em> y tiene su lugar en la mesa dentro de una comida completa, no como picoteo continuo. Lo contamos como legado cultural y culinario, sin promesas médicas ni diagnósticos.</p>

<h2>La uva de diciembre tiene nombre propio</h2>
<p>La uva fresca de finales de diciembre no llega por casualidad. En el valle del Vinalopó, en Alicante, cada racimo de uva de mesa embolsada crece protegido por una bolsa de papel puesta en la propia vid. La bolsa lo defiende de insectos, aves y mal tiempo, y retrasa su maduración.</p>
<p>La variedad que protagoniza estas fechas es la Aledo, blanca, de piel fina y cosecha tardía. Por eso hay uva fresca cuando la vid ya perdió la hoja. Es cocina de temporada de verdad: una técnica agrícola paciente, no un capricho traído de lejos.</p>
<p>Al elegirla, busca racimos firmes, con las bayas bien sujetas al tallo y sin piezas dañadas. Una capa fina y blanquecina sobre la piel, la pruina, es natural: protege la baya. Guárdala en la nevera sin lavar, lávala justo antes de comerla y sácala un rato antes para que no esté helada.</p>

<h2>En la mesa, más allá de medianoche</h2>
<p>Prueba sencilla, de invierno: escarola, uvas blancas partidas por la mitad, nueces y un hilo de aceite de oliva virgen extra, con unas gotas de vinagre suave. Dulce, amargo y crujiente en el mismo bocado. O el clásico de aquí: uvas con queso, sin añadir nada más.</p>
<p>Y esta noche, prepáralas antes de las campanadas: lavadas, contadas y, si quieres, sin pepitas. Que el ritual sea celebrar, no atragantarse.</p>

<h2>Precauciones</h2>
<p>Como alimento, la uva forma parte de la cocina tradicional. Aun así: contiene azúcares naturales, así que si debes cuidar el azúcar de tu dieta, ten en cuenta la cantidad y coméntalo con tu médico, sobre todo con zumo y pasas, que lo concentran.</p>
<p>Las uvas enteras son un riesgo de atragantamiento para niños pequeños: córtalas a lo largo en cuartos y supervisa siempre. Si tienes alergia a la uva, ten precaución; algunas personas sensibles a los sulfitos deben vigilar pasas y vino, donde pueden estar presentes.</p>
<p>La fruta no es lo mismo que el vino ni que los extractos de semilla de uva en cápsulas. Si estás embarazada, das el pecho o tomas medicación, consulta con tu médico o farmacéutico antes de usar extractos o suplementos, y recuerda que el alcohol no es una forma de tomar uva. Y en casa, un aviso claro: las uvas y las pasas son tóxicas para perros y gatos. No se las des nunca.</p>
<p>Si notas alguna reacción, suspende su uso y busca consejo profesional.</p>
<p><em>Este artículo es divulgativo. No sustituye el consejo de un profesional sanitario.</em></p>

<p><small>Fotografía: Bangin, «Vitis vinifera», racimos de uva en la vid, <a href="https://commons.wikimedia.org/wiki/File:Vitis_vinifera.jpg">Wikimedia Commons</a>, licencia <a href="https://creativecommons.org/licenses/by/3.0/">CC BY 3.0</a>.</small></p>

<h2>Seguir cuidando, juntos</h2>
<p>Si quieres recibir las próximas piezas y formar parte de la comunidad que estamos cuidando, apúntate a la lista de espera por correo.</p>
<p><a href="mailto:hola@quantum-holistic.com?subject=Quantum%20Pro">Apúntate a Quantum Pro</a></p>
    `.trim(),
  },

  {
    slug:        '2026-12-30-naranja-dulce-citrus-sinensis-sol-de-invierno',
    cat:         'Herbología',
    title:       'Naranja dulce (Citrus × sinensis): sol de invierno, bocado a bocado',
    excerpt:     'A finales de diciembre el naranjo sigue verde y la fruta se enciende entre las hojas. Cuidarla es elegirla de cerca, comerla entera y sin prisas.',
    date:        '30 dic 2026',
    readingTime: '4 min',
    image_url:   'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e7/Sapindales_-_Citrus_sinensis_-_10.jpg/960px-Sapindales_-_Citrus_sinensis_-_10.jpg',
    content: `
<p>Hay días cortos que piden un color. En el Mediterráneo, a finales de diciembre, ese color cuelga del árbol: la naranja dulce (<em>Citrus × sinensis</em>), fruta de un cítrico de hoja perenne que pasa el invierno verde, con la cosecha madurando entre las hojas.</p>
<p>Cuidar también es esto. Mirar lo que la tierra cercana ya está dando. Y comerlo en su momento, sin convertirlo en promesa.</p>

<h2>Elegirla bien, de proximidad</h2>
<p>Busca naranjas firmes y pesadas para su tamaño, con la piel lisa y un perfume claro al acercarla. El color ayuda, pero no lo dice todo: una naranja puede estar madura y guardar un tono algo verdoso, según la variedad y el frío que haya hecho.</p>
<p>Guárdalas en un lugar fresco y ventilado, o en la nevera si van a esperar varios días. Revísalas de vez en cuando: una pieza dañada estropea a las vecinas.</p>

<h2>Entera, mejor que en zumo</h2>
<p>Prueba sencilla, de temporada: pela la naranja, retira la parte blanca más gruesa si te amarga y cómela gajo a gajo, despacio. O córtala en rodajas finas con un hilo de aceite de oliva virgen extra y unas hojas de menta, como postre de invierno.</p>
<p>Comerla entera conserva su fibra y obliga a masticar. En zumo, en cambio, es fácil tomar varias piezas en un vaso, sin darse cuenta. La pieza entera cuida el ritmo; el zumo lo acelera.</p>
<p>En la tradición ayurvédica el sabor ácido —<em>amla rasa</em>— tiene su lugar en la mesa, en pequeña cantidad y dentro de una comida completa. Lo contamos como legado cultural y culinario, sin promesas médicas ni diagnósticos.</p>

<h2>La piel, solo si sabes de dónde viene</h2>
<p>La ralladura de naranja perfuma un bizcocho, un arroz con leche o una infusión. Úsala solo de fruta apta para ello: lavada, sin ceras ni tratamientos de poscosecha, y rallando únicamente la parte naranja, sin llegar a lo blanco, que amarga.</p>
<p>Si no sabes cómo se ha tratado la piel, no la uses. La fruta se come; la piel se pregunta.</p>

<h2>Precauciones</h2>
<p>Como alimento, la naranja dulce forma parte de la cocina tradicional. Aun así: si tienes alergia a los cítricos o a plantas de la familia de las rutáceas, ten precaución y consulta antes.</p>
<p>Su acidez puede molestar si tienes reflujo o el estómago sensible, y el contacto frecuente con ácidos puede dañar el esmalte dental: mejor con comida que a solas, y enjuagarse con agua después. Si debes cuidar el azúcar de tu dieta, ten en cuenta que el zumo concentra el de varias piezas; coméntalo con tu médico.</p>
<p>Y una distinción importante: la naranja dulce como fruta no es lo mismo que los extractos concentrados de naranja amarga (<em>Citrus × aurantium</em>) ni que el pomelo, que sí pueden interferir con algunos medicamentos. Si estás embarazada, das el pecho o tomas medicación, consulta con tu médico o farmacéutico antes de usar extractos, suplementos o aceite esencial de cítricos, y no ingieras aceite esencial. Si notas alguna reacción, suspende su uso y busca consejo profesional.</p>
<p><em>Este artículo es divulgativo. No sustituye el consejo de un profesional sanitario.</em></p>

<p><small>Fotografía: Emőke Dénes, «Sapindales - Citrus sinensis - 10», naranjo dulce con fruta, Wikimedia Commons, licencia CC BY-SA 4.0.</small></p>

<h2>Seguir cuidando, juntos</h2>
<p>Si quieres recibir las próximas piezas y formar parte de la comunidad que estamos cuidando, apúntate a la lista de espera por correo.</p>
<p><a href="mailto:hola@quantum-holistic.com?subject=Quantum%20Pro">Apúntate a Quantum Pro</a></p>
    `.trim(),
  },

  {
    slug:        '2026-12-29-alcachofa-cynara-scolymus-flor-de-invierno-que-se-cuida',
    cat:         'Herbología',
    title:       'Alcachofa (Cynara scolymus): la flor de invierno que se cuida en la cocina',
    excerpt:     'En el Mediterráneo, la alcachofa llega con el frío. Es una flor que aún no se ha abierto. Cuidarla es elegirla cerrada, cocinarla despacio y comerla sin prisas.',
    date:        '29 dic 2026',
    readingTime: '4 min',
    image_url:   'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6d/Artichoke_J1.jpg/960px-Artichoke_J1.jpg',
    content: `
<p>Hay flores que se miran. Y hay flores que se cocinan antes de abrirse. La alcachofa (<em>Cynara scolymus</em>) es eso: el capullo floral inmaduro de una planta perenne de la familia de las asteráceas, pariente del cardo.</p>
<p>En la costa mediterránea su temporada fuerte va del invierno a la primavera. Por eso, a finales de diciembre, cuidarla también es mirar el mercado de proximidad y elegir lo que la tierra cercana ya está dando.</p>

<h2>Elegirla bien, sin prisa</h2>
<p>Busca alcachofas cerradas, firmes y pesadas para su tamaño. Las brácteas —esas «hojas» que se superponen— deben estar apretadas, sin manchas negras extensas ni puntas muy abiertas. Si se abre demasiado, ya está pensando en florecer, y su corazón se vuelve más fibroso.</p>
<p>Guárdalas en la nevera, sin lavar, y úsalas en pocos días. La alcachofa no pide prisa en la olla. Sí pide atención al comprarla.</p>

<h2>En la cocina de temporada</h2>
<p>Retira las brácteas externas más duras, corta la punta y pela el tallo. Si quieres evitar que se oscurezca al aire, frótala con limón o déjala un momento en agua con limón. Después, vapor suave o un guiso lento con aceite de oliva virgen extra, ajo y perejil.</p>
<p>Prueba sencilla, de proximidad: alcachofas al vapor hasta que una bráctea se suelte con facilidad, servidas templadas con aceite de oliva, limón y sal. O en un arroz de invierno con verduras de temporada. Come despacio, hoja a hoja, hasta llegar al corazón.</p>
<p>En la tradición mediterránea la alcachofa ha acompañado durante siglos este tipo de cocina casera. Lo contamos como legado cultural y culinario, sin promesas médicas ni diagnósticos.</p>

<h2>Alimento no es extracto</h2>
<p>Comer alcachofa como verdura no es lo mismo que tomar extractos, cápsulas o preparados concentrados de hoja. Esos productos no son un alimento más: si los estás valorando, habla antes con un profesional sanitario.</p>
<p>Y una nota de reconocimiento: no recojas plantas silvestres parecidas al cardo si no sabes identificarlas con seguridad. En Quantum, la planta nombrada debe ser la planta que se usa y la que se ve.</p>

<h2>Precauciones</h2>
<p>Como alimento, la alcachofa forma parte de la cocina tradicional. Aun así: si tienes alergia a plantas de la familia de las asteráceas —como la manzanilla o la caléndula—, ten precaución y consulta antes.</p>
<p>Si estás embarazada, das el pecho, tomas medicación o tienes cálculos biliares u obstrucción de las vías biliares, consulta con tu médico o farmacéutico antes de usar preparados concentrados de alcachofa. En exceso puede producir gases o molestias digestivas. Si notas alguna reacción, suspende su uso y busca consejo profesional.</p>
<p><em>Este artículo es divulgativo. No sustituye el consejo de un profesional sanitario.</em></p>

<p><small>Fotografía: Jamain, «Artichoke J1», alcachofa en un huerto familiar, Wikimedia Commons, licencia CC BY-SA 3.0.</small></p>

<h2>Seguir cuidando, juntos</h2>
<p>Si quieres recibir las próximas piezas y formar parte de la comunidad que estamos cuidando, apúntate a la lista de espera por correo.</p>
<p><a href="mailto:hola@quantum-holistic.com?subject=Quantum%20Pro">Apúntate a Quantum Pro</a></p>
    `.trim(),
  },

  {
    slug:        '2026-12-28-laurel-laurus-nobilis-cuidar-la-cocina-de-invierno',
    cat:         'Herbología',
    title:       'Laurel (Laurus nobilis): cuidar la cocina de invierno, hoja a hoja',
    excerpt:     'En diciembre el laurel sigue verde en el jardín mediterráneo. Una hoja basta para cuidar un guiso lento, sin prisas y sin promesas.',
    date:        '28 dic 2026',
    readingTime: '4 min',
    image_url:   'https://upload.wikimedia.org/wikipedia/commons/6/63/Loureiro%2C_Laurus_nobilis.jpg',
    content: `
<p>Hay plantas que anuncian la estación. Y hay plantas que la sostienen en silencio. El laurel (<em>Laurus nobilis</em>) es de las segundas: en pleno invierno, cuando el huerto descansa, sus hojas siguen verdes, duras y aromáticas en los jardines del Mediterráneo.</p>
<p>Cuidar también es esto. Mirar lo que ya está cerca. Usar poco. Usar bien.</p>

<h2>Una hoja, no un puñado</h2>
<p>La hoja de laurel se usa entera en sopas, legumbres y guisos lentos, y se retira antes de servir. Su aroma se libera despacio, con el calor y el tiempo. Por eso acompaña tan bien la cocina de invierno: lentejas, garbanzos, caldos de verduras de temporada, un arroz caldoso con alcachofa.</p>
<p>No hace falta más. Una hoja para una olla familiar. Dos si la olla es grande. El exceso amarga el plato y no aporta nada.</p>

<h2>En la mesa de temporada</h2>
<p>Prueba sencilla, de proximidad: lentejas pardinas cocidas a fuego lento con puerro, zanahoria, apio, una hoja de laurel y un chorro de aceite de oliva virgen extra al final. Retira la hoja antes de servir. Siéntate. Come despacio.</p>
<p>En la tradición mediterránea el laurel ha acompañado durante siglos este tipo de cocina casera. Lo contamos como legado cultural y culinario, sin promesas médicas ni diagnósticos.</p>

<h2>Reconocerlo bien</h2>
<p>El laurel verdadero tiene hojas lanceoladas, coriáceas, de borde a veces ondulado, verde oscuro y lustroso por el haz y más pálido por el envés. Al frotar una hoja, el aroma es claro e inconfundible.</p>
<p>No lo confundas con otras plantas llamadas también «laurel»: el laurel-cerezo (<em>Prunus laurocerasus</em>) es tóxico y la adelfa (<em>Nerium oleander</em>) es extremadamente tóxica. Si no estás seguro de la planta, no la uses en cocina.</p>

<h2>Precauciones</h2>
<p>Usado como condimento, en pequeña cantidad y retirando la hoja, el laurel forma parte de la cocina tradicional. Aun así: no comas la hoja entera, porque es dura y puede dañar al tragarla. Evita el exceso y no ingieras aceite esencial de laurel.</p>
<p>Si estás embarazada, das el pecho, tomas medicación o tienes alergia a plantas de la familia de las lauráceas, consulta antes con tu médico o farmacéutico. Si notas alguna reacción, suspende su uso y busca consejo profesional.</p>
<p><em>Este artículo es divulgativo. No sustituye el consejo de un profesional sanitario.</em></p>

<p><small>Fotografía: Gabriel Collares, «Loureiro, Laurus nobilis», Wikimedia Commons, licencia CC BY 4.0.</small></p>

<h2>Seguir cuidando, juntos</h2>
<p>Si quieres recibir las próximas piezas y formar parte de la comunidad que estamos cuidando, apúntate a la lista de espera por correo.</p>
<p><a href="mailto:hola@quantum-holistic.com?subject=Quantum%20Pro">Apúntate a Quantum Pro</a></p>
    `.trim(),
  },

  {
    slug:        'plantas-depurativas-temporada',
    cat:         'Depuración',
    title:       '5 plantas depurativas de temporada que puedes encontrar en tu mercado local',
    excerpt:     'El hígado habla. A veces pide silencio, a veces pide ortiga. Aprende a escucharlo con lo que la tierra de tu zona ofrece ahora.',
    date:        'Enero 2026',
    readingTime: '5 min',
    content: `
<p>La depuración no empieza en un bote de cápsulas compradas por internet. Empieza en el mercado de tu barrio, en lo que los agricultores de tu zona están cosechando ahora mismo. La sabiduría depurativa ancestral siempre fue hiperlocal: lo que crece en tu tierra, en tu estación, es exactamente lo que tu cuerpo necesita en ese momento.</p>

<h2>Por qué la temporalidad importa más que el exotismo</h2>

<p>Cuando una planta crece en su ciclo natural y en tu misma latitud, su composición química responde a los mismos factores ambientales que afectan a tu organismo: la temperatura, la humedad, la intensidad solar. Eso no es casualidad. Es coevolución.</p>

<p>En cambio, tomar cúrcuma seca procesada de un laboratorio en Mumbai tiene un valor fitoquímico infinitamente menor que usar la ortiga fresca que crece a dos kilómetros de tu casa.</p>

<h2>Las 5 plantas depurativas de temporada (invierno-primavera)</h2>

<h3>1. Ortiga (Urtica dioica)</h3>
<p>La reina de la depuración primaveral. Rica en hierro, clorofila, vitamina C y flavonoides. Estimula el riñón, apoya al hígado y tiene acción antiinflamatoria demostrada. La encuentras fresca en mercados de proximidad de febrero a mayo. Úsala en infusión, en sopas o ligeramente escaldada como espinaca.</p>

<h3>2. Diente de León (Taraxacum officinale)</h3>
<p>Sus hojas amargas son un potente estimulante hepático. Las raíces actúan como prebiótico suave. Perfectas en ensalada con aceite de oliva y limón. Si encuentras las flores, añádelas: tienen propiedades antioxidantes superiores a las hojas.</p>

<h3>3. Hinojo (Foeniculum vulgare)</h3>
<p>Carminativo, antiespamódico y suavemente diurético. El bulbo fresco es ideal crudo o asado. La infusión de sus semillas tostadas ayuda a reducir la retención de líquidos y facilita la digestión de grasas. Muy disponible en mercados del Mediterráneo de octubre a marzo.</p>

<h3>4. Cardo mariano (Silybum marianum)</h3>
<p>La silimarina que contiene es uno de los hepatoprotectores más estudiados en fitoterapia. Protege las células hepáticas del daño oxidativo y estimula la regeneración. Lo encuentras en herbolarios de proximidad. 1-2 semanas de infusión en primavera hacen un trabajo silencioso y profundo.</p>

<h3>5. Bardana (Arctium lappa)</h3>
<p>Menos conocida, pero extraordinaria. Sus raíces tienen acción depurativa de la piel (acné, eczema) y actúan como prebiótico potente gracias a su inulina. En Japón es un alimento de uso cotidiano (gobo). En mercados europeos de agricultura ecológica la encuentras de otoño a principios de primavera.</p>

<h2>Cómo integrarlas en una semana depurativa</h2>

<p>No se trata de hacer un protocolo extremo de 3 días con zumos. Eso agota el sistema más que depurarlo. La clave es la constancia suave: una infusión de ortiga por la mañana, diente de león en la ensalada, hinojo como acompañamiento de la cena. Dos semanas así hacen más que cualquier detox agresivo.</p>

<p>Si quieres explorar más sobre plantas depurativas disponibles en tu zona, consulta con el asistente del <a href="/chat">chat holístico</a>.</p>
    `.trim(),
  },

  {
    slug:        'energia-cognitiva-macrobiotica',
    cat:         'Rendimiento',
    title:       'Cómo optimizar tu energía cognitiva con macrobiótica: guía práctica',
    excerpt:     'La claridad mental no se consigue con cafeína. Se construye con arroz integral, algas y el ritmo correcto de ayuno.',
    date:        'Febrero 2026',
    readingTime: '6 min',
    content: `
<p>El rendimiento cognitivo tiene fundamentos bioquímicos claros: glucosa estable, inflamación baja, microbioma equilibrado y neurotransmisores bien precursados. La macrobiótica, mal entendida como una dieta restrictiva de los 70, es en realidad uno de los sistemas más sofisticados para lograr exactamente eso.</p>

<h2>El problema con la energía cognitiva moderna</h2>

<p>La mayoría de personas que buscan "más energía mental" están montadas en una montaña rusa glucémica: café en ayunas, pico de cortisol, ultraprocesado a mediodía, crash a las 3pm, otro café, insomnio. El sistema nervioso nunca descansa. La inflamación de bajo grado sube. La conexión intestino-cerebro se deteriora.</p>

<p>La macrobiótica no es una solución mágica. Es un sistema de regulación. Y funciona porque ataca los tres frentes a la vez.</p>

<h2>Los tres pilares macrobióticos para el rendimiento mental</h2>

<h3>1. Carbohidratos de índice glucémico bajo y grano entero</h3>
<p>El arroz integral, el mijo, la cebada, el centeno y el trigo sarraceno proporcionan glucosa de liberación lenta. El cerebro gasta el 20% de la glucosa del cuerpo en reposo. Cuando la glucosa es errática, la función ejecutiva —toma de decisiones, foco, memoria de trabajo— se degrada primero.</p>
<p>Práctica: sustituye el pan blanco del desayuno por gachas de avena con semillas de cáñamo y frutos rojos silvestres. El índice glucémico baja a la mitad, la saciedad dura el doble.</p>

<h3>2. Algas marinas como fuente de yodo y minerales trazos</h3>
<p>La wakame, kombu y nori son incomprendidas en Occidente. No son solo un complemento japonés: son una de las pocas fuentes de yodo biodisponible en una dieta continental. El yodo es cofactor esencial de las hormonas tiroideas, que regulan directamente el metabolismo cerebral.</p>
<p>Práctica: un cuadrado de kombu en el caldo de verduras o una cucharada de wakame seca en la sopa. Dos veces por semana es suficiente para mantener niveles óptimos.</p>

<h3>3. Ritmo de ayuno natural sin protocolos extremos</h3>
<p>La macrobiótica tradicional contempla una ventana de alimentación de 12 horas (por ejemplo, 7:00-19:00) como norma estándar, no como biohacking. Esto permite ciclos completos de limpieza autofágica sin el estrés hormonal del ayuno 16:8 practicado incorrectamente.</p>
<p>La autofagia cerebral —el proceso por el que las neuronas eliminan proteínas dañadas— requiere entre 12 y 16 horas de ayuno para activarse. La macrobiótica lo contemplaba intuitivamente décadas antes de que Yoshinori Ohsumi ganara el Nobel por ello.</p>

<h2>Protocolo de 5 días para resetear la energía cognitiva</h2>

<p><strong>Mañana:</strong> Gachas de mijo con miso blanco (probiótico y antiinflamatorio), semillas de sésamo tostado, una ciruela umeboshi si tienes.</p>
<p><strong>Mediodía:</strong> Arroz integral, verduras de hoja verde salteadas en aceite de sésamo, alga nori, proteína vegetal o pescado azul de temporada.</p>
<p><strong>Tarde:</strong> Una infusión de raíz de achicoria o té de arroz tostado (no estimulante).</p>
<p><strong>Noche:</strong> Sopa miso con tofu, verduras raíz (zanahoria, chirivía), legumbre pequeña.</p>

<p>Al quinto día, la mayoría de personas reporta una estabilidad mental que no sentían desde niños. No euforia. Claridad tranquila.</p>

<p>Si quieres un plan macrobiótico adaptado a tu situación específica, tu zona geográfica y tus objetivos cognitivos, <a href="/#pricing">activa Quantum Pro</a> y lo construimos contigo.</p>
    `.trim(),
  },
];

export function getPostBySlug(slug: string): Post | undefined {
  return POSTS.find((p) => p.slug === slug);
}
