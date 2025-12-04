/*
 * Archivo: js/exercises.js
 * Contiene todos los datos de los ejercicios de la Parte 1 (Multiple-Choice Cloze)
 * para el examen B2 First (FCE).
 * Para añadir un nuevo ejercicio, define una nueva constante (ej: EXERCISE_F)
 * y añádela al array ALL_EXERCISES al final de este archivo.
 */

const EXERCISE_A = {
  "title": "A holiday to remember (Camping Trip)",
  "text_preview": "When my parents suggested going on a camping trip, I wasn’t very (1) ____ on the idea. But when we arrived at the campsite, I quickly (2) ____ my mind...",
  "reading_text": "<h2>A holiday to remember</h2><p>When my parents suggested going on a camping trip, I wasn’t very (1) ____ on the idea. I imagined spending a week in the middle of nowhere, without internet or hot showers. But when we arrived at the campsite, I quickly (2) ____ my mind. The place was beautiful: tall trees, a clear river, and a small shop that sold everything we could possibly (3) ____. On the first evening, we sat around a fire, cooking sausages and telling stories. I realised it was actually quite (4) ____ to be away from technology for a while. The next day, we decided to explore the nearby forest. It was amazing to see so many different birds and (5) ____ insects in their natural habitat. We also went swimming in the river, which was surprisingly (6) ____ despite the early morning chill. During the evenings, we played board games and sang songs together, which made the experience even more (7) ____. On the last day, I felt sad to leave because the trip had been unexpectedly (8) ____ and had created memories we would always treasure.</p>",
  "questions": [
    { "id": "r1_q1", "text": "When my parents suggested going on a camping trip, I wasn’t very (1) ____ on the idea.", "options": ["excited", "keen", "happy", "worried"], "answer": 1, "explanation": "'Keen on' means interested or enthusiastic. The text says he wasn’t very interested at first." },
    { "id": "r1_q2", "text": "But when we arrived at the campsite, I quickly (2) ____ my mind.", "options": ["changed", "made", "switched", "altered"], "answer": 0, "explanation": "'Changed my mind' is the common idiomatic expression." },
    { "id": "r1_q3", "text": "…a small shop that sold everything we could possibly (3) ____.", "options": ["wish", "need", "want", "desire"], "answer": 1, "explanation": "'Need' is the most natural word in this context." },
    { "id": "r1_q4", "text": "I realised it was actually quite (4) ____ to be away from technology for a while.", "options": ["refreshing", "boring", "surprising", "challenging"], "answer": 0, "explanation": "'Refreshing' fits the context of enjoying time away from technology." },
    { "id": "r1_q5", "text": "It was amazing to see so many different birds and (5) ____ insects in their natural habitat.", "options": ["interesting", "colourful", "rare", "tiny"], "answer": 2, "explanation": "The text highlights the variety and rarity of the insects, so 'rare' is correct." },
    { "id": "r1_q6", "text": "We also went swimming in the river, which was surprisingly (6) ____ despite the early morning chill.", "options": ["warm", "cold", "refreshing", "comfortable"], "answer": 2, "explanation": "'Refreshing' is correct because it conveys a pleasantly cold feeling." },
    { "id": "r1_q7", "text": "During the evenings, we played board games and sang songs together, which made the experience even more (7) ____.", "options": ["enjoyable", "exciting", "boring", "difficult"], "answer": 0, "explanation": "'Enjoyable' fits the positive feeling described in the text." },
    { "id": "r1_q8", "text": "On the last day, I felt sad to leave because the trip had been unexpectedly (8) ____ and had created memories we would always treasure.", "options": ["fun", "challenging", "stressful", "relaxing"], "answer": 0, "explanation": "'Fun' is correct; the trip was enjoyable and memorable." }
  ]
};

const EXERCISE_B = {
  "title": "The Appeal of Travel",
  "text_preview": "Travel has long (0) ____ a special place in human society. For many, the urge to (1) ____ away from home is an essential part of life...",
  "reading_text": "<h2>The Appeal of Travel</h2><p>Travel has long (0) taken a special place in human society. For many, the urge to (1) ____ away from home is an essential part of life. Whether for business or (2) ____, travel offers unique experiences that are difficult to (3) ____ in one's immediate environment. One of the greatest (4) ____ of travel is the opportunity to learn about different cultures. By (5) ____ yourself in a new place, you gain a deeper (6) ____ of how others live. Furthermore, the challenges often (7) ____ during a trip can lead to significant personal growth. It is this combination of discovery, education, and self-improvement that makes travel so (8) ____ to people all over the world.</p>",
  "questions": [
    { "id": "r2_q1", "text": "For many, the urge to (1) ____ away from home is an essential part of life.", "options": ["move", "leave", "go", "wander"], "answer": 2, "explanation": "'Go away' is the most natural phrasal verb here (ir, viajar fuera)."},
    { "id": "r2_q2", "text": "Whether for business or (2) ____, travel offers unique experiences...", "options": ["amusement", "pleasure", "relaxation", "leisure"], "answer": 3, "explanation": "The word 'leisure' (ocio) fits the structure 'for business or leisure'."},
    { "id": "r2_q3", "text": "unique experiences that are difficult to (3) ____ in one's immediate environment.", "options": ["find", "achieve", "gain", "obtain"], "answer": 0, "explanation": "The context refers to the difficulty of 'finding' these experiences locally."},
    { "id": "r2_q4", "text": "One of the greatest (4) ____ of travel is the opportunity to learn about different cultures.", "options": ["points", "advantages", "qualities", "reasons"], "answer": 1, "explanation": "'Advantages' is the best fit, meaning 'beneficios' o 'puntos fuertes'."},
    { "id": "r2_q5", "text": "By (5) ____ yourself in a new place, you gain a deeper understanding of how others live.", "options": ["surrounding", "setting", "installing", "immersing"], "answer": 3, "explanation": "'Immersing yourself' is the correct verb (sumergirse) for culture."},
    { "id": "r2_q6", "text": "you gain a deeper (6) ____ of how others live.", "options": ["comprehension", "awareness", "understanding", "perception"], "answer": 2, "explanation": "While others fit, 'deeper understanding' is the most common collocation in this context."},
    { "id": "r2_q7", "text": "Furthermore, the challenges often (7) ____ during a trip can lead to significant personal growth.", "options": ["faced", "dealt", "met", "handled"], "answer": 0, "explanation": "'Faced' (enfrentados) es el correct verb to collocate with 'challenges'."},
    { "id": "r2_q8", "text": "It is this combination... that makes travel so (8) ____ to people all over the world.", "options": ["attractive", "fetching", "engaging", "tempting"], "answer": 0, "explanation": "'Attractive' (atractivo) es el best choice to describe por qué la gente lo desea."}
  ]
};

const EXERCISE_C = {
  "title": "The Mystery of the Mona Lisa",
  "text_preview": "The Mona Lisa, painted by Leonardo da Vinci, remains one of the world's most famous and (1) ____ works of art...",
  "reading_text": "<h2>The Mystery of the Mona Lisa</h2><p>The *Mona Lisa*, painted by Leonardo da Vinci, remains one of the world's most famous and (1) ____ works of art. Its fame is partly due to the subtle expression on the subject’s face. Many art critics have (2) ____ that her smile changes depending on the angle from which it is (3) ____. The painting’s popularity also (4) ____ back to 1911, when it was (5) ____ from the Louvre Museum. The theft made international headlines and led to a worldwide (6) ____ for the artwork. After it was recovered two years later, the *Mona Lisa* was much more famous than before the crime. Today, the painting is kept (7) ____ a special layer of bulletproof glass, a necessary (8) ____ given its priceless value and high profile.</p>",
  "questions": [
    { "id": "r3_q1", "text": "The Mona Lisa remains one of the world's most famous and (1) ____ works of art.", "options": ["valuable", "cherished", "appreciated", "desired"], "answer": 0, "explanation": "'Valuable' (valioso) es la opción que mejor describe una obra de arte mundialmente conocida."},
    { "id": "r3_q2", "text": "Many art critics have (2) ____ that her smile changes depending on the angle.", "options": ["claimed", "spoken", "advised", "informed"], "answer": 0, "explanation": "'Claimed' (afirmado) es el verbo correcto para introducir una opinión o creencia sobre un hecho."},
    { "id": "r3_q3", "text": "her smile changes depending on the angle from which it is (3) ____.", "options": ["watched", "looked", "viewed", "examined"], "answer": 2, "explanation": "'Viewed' (visto/observado) es el verbo más apropiado para referirse a la observación de una obra de arte."},
    { "id": "r3_q4", "text": "The painting’s popularity also (4) ____ back to 1911...", "options": ["goes", "comes", "turns", "dates"], "answer": 3, "explanation": "'Dates back to' (data de) es el *phrasal verb* correcto para referirse a una fecha de origen."},
    { "id": "r3_q5", "text": "...when it was (5) ____ from the Louvre Museum.", "options": ["robbed", "stolen", "removed", "seized"], "answer": 1, "explanation": "'Stolen' (robado) se usa para objetos; 'robbed' se usa para lugares o personas."},
    { "id": "r3_q6", "text": "The theft... led to a worldwide (6) ____ for the artwork.", "options": ["hunt", "search", "seeking", "pursuit"], "answer": 1, "explanation": "'Search' (búsqueda) es el sustantivo correcto en este contexto."},
    { "id": "r3_q7", "text": "Today, the painting is kept (7) ____ a special layer of bulletproof glass...", "options": ["behind", "under", "through", "between"], "answer": 0, "explanation": "'Behind' (detrás de) es la preposición correcta para indicar que el objeto está protegido por algo."},
    { "id": "r3_q8", "text": "...a necessary (8) ____ given its priceless value.", "options": ["caution", "protection", "prevention", "security"], "answer": 3, "explanation": "'Security' (seguridad) es el término general para las medidas tomadas para proteger algo de valor."}
  ]
};

const EXERCISE_D = {
  "title": "Learning to Cook at Home",
  "text_preview": "Learning how to cook is a truly (1) ____ skill that can benefit you throughout your life...",
  "reading_text": "<h2>Learning to Cook at Home</h2><p>Learning how to cook is a truly (1) ____ skill that can benefit you throughout your life. It’s a rewarding hobby that allows you to (2) ____ money and eat healthier food. Many people are initially (3) ____ off by the complexity of some recipes, believing that cooking requires a great (4) ____ of effort. However, with the abundance of simple recipes and video tutorials available online, mastering the (5) ____ is easier than ever. The key to (6) ____ a confident home cook is to start with basic dishes and gradually (7) ____ up to more complex meals. Even making small changes, (8) ____ as preparing your own lunch instead of buying a ready-made sandwich, can make a huge difference.</p>",
  "questions": [
    { "id": "r4_q1", "text": "Learning how to cook is a truly (1) ____ skill...", "options": ["useful", "advantageous", "profitable", "worthwhile"], "answer": 3, "explanation": "'Worthwhile' (que vale la pena) se usa para describir actividades que son útiles y satisfactorias."},
    { "id": "r4_q2", "text": "It’s a rewarding hobby that allows you to (2) ____ money...", "options": ["spare", "save", "deposit", "keep"], "answer": 1, "explanation": "'Save money' (ahorrar dinero) es la colocación estándar."},
    { "id": "r4_q3", "text": "Many people are initially (3) ____ off by the complexity of some recipes...", "options": ["moved", "put", "taken", "scared"], "answer": 1, "explanation": "'Put off' (desanimar) es el *phrasal verb* correcto, junto con la preposición 'by'."},
    { "id": "r4_q4", "text": "cooking requires a great (4) ____ of effort.", "options": ["amount", "deal", "number", "quantity"], "answer": 1, "explanation": "'A great deal of' (una gran cantidad de) es la colocación fija. 'Amount' es posible, pero 'deal' es más natural con 'effort'."},
    { "id": "r4_q5", "text": "...mastering the (5) ____ is easier than ever.", "options": ["basics", "foundations", "essentials", "grounds"], "answer": 0, "explanation": "'The basics' (los fundamentos o lo básico) es la opción más idiomática para referirse al aprendizaje inicial de una habilidad."},
    { "id": "r4_q6", "text": "The key to (6) ____ a confident home cook is to start with basic dishes...", "options": ["developing", "becoming", "growing", "reaching"], "answer": 1, "explanation": "'Becoming' (llegar a ser) es el verbo más apropiado para describir la transición a ser un cocinero confiado."},
    { "id": "r4_q7", "text": "...and gradually (7) ____ up to more complex meals.", "options": ["build", "move", "work", "go"], "answer": 2, "explanation": "'Work up to' (ascender o avanzar gradualmente hacia) es el *phrasal verb* correcto."},
    { "id": "r4_q8", "text": "Even making small changes, (8) ____ as preparing your own lunch...", "options": ["like", "such", "for", "even"], "answer": 1, "explanation": "'Such as' (tal como/como por ejemplo) se usa para introducir ejemplos."}
  ]
};

const EXERCISE_E = {
  "title": "The Challenge of Deep Sea Diving",
  "text_preview": "Deep sea diving is a truly (1) ____ sport that pushes the boundaries of human endurance...",
  "reading_text": "<h2>The Challenge of Deep Sea Diving</h2><p>Deep sea diving is a truly (1) ____ sport that pushes the boundaries of human endurance. Divers must be extremely fit, as the pressure underwater can (2) ____ a serious risk to their health. To explore the deepest (3) ____ of the ocean, specialised equipment is required. This equipment not only (4) ____ divers to breathe but also regulates their body temperature and protects them from the intense pressure. For many, the reward is the chance to (5) ____ wildlife that very few people have ever seen. However, the sport does not (6) ____ without significant dangers, and safety procedures must be strictly (7) ____ to. Every dive requires detailed planning, which includes checking weather (8) ____ and ensuring all gear is working perfectly.</p>",
  "questions": [
    { "id": "r5_q1", "text": "Deep sea diving is a truly (1) ____ sport that pushes the boundaries...", "options": ["demanding", "required", "requesting", "asking"], "answer": 0, "explanation": "'Demanding' (exigente) es el adjetivo que mejor describe un deporte que requiere gran esfuerzo físico o mental."},
    { "id": "r5_q2", "text": "the pressure underwater can (2) ____ a serious risk to their health.", "options": ["make", "cause", "pose", "present"], "answer": 2, "explanation": "'Pose a risk' (plantear/suponer un riesgo) es la colocación correcta."},
    { "id": "r5_q3", "text": "To explore the deepest (3) ____ of the ocean, specialised equipment is required.", "options": ["areas", "parts", "regions", "zones"], "answer": 1, "explanation": "'Parts' (partes) es el sustantivo más general y apropiado en este contexto."},
    { "id": "r5_q4", "text": "This equipment not only (4) ____ divers to breathe but also regulates their body temperature...", "options": ["lets", "enables", "permits", "allows"], "answer": 1, "explanation": "'Enables' (habilita/permite) es la mejor opción para describir cómo el equipo hace algo posible. 'Allows' es posible pero 'enables' implica capacidad técnica."},
    { "id": "r5_q5", "text": "the reward is the chance to (5) ____ wildlife that very few people have ever seen.", "options": ["discover", "observe", "notice", "view"], "answer": 1, "explanation": "'Observe' (observar) es el verbo correcto para ver la vida salvaje con detenimiento."},
    { "id": "r5_q6", "text": "However, the sport does not (6) ____ without significant dangers...", "options": ["come", "go", "appear", "happen"], "answer": 0, "explanation": "La frase 'it does not come without...' (no viene sin...) es la estructura correcta en inglés."},
    { "id": "r5_q7", "text": "...and safety procedures must be strictly (7) ____ to.", "options": ["kept", "followed", "obeyed", "held"], "answer": 1, "explanation": "'Followed to' no es idiomático. 'Followed' (seguido) es el verbo para procedimientos. La colocación correcta es 'strictly followed' (seguido estrictamente)."},
    { "id": "r5_q8", "text": "...which includes checking weather (8) ____ and ensuring all gear is working perfectly.", "options": ["outlooks", "forecasts", "predictions", "views"], "answer": 1, "explanation": "'Forecasts' (pronósticos) es el término correcto para el clima."}
  ]
};
const EXERCISE_F = {
  "title": "The History of Tea",
  "text_preview": "Tea is one of the world's most popular beverages, with a history that (1) ____ back thousands of years...",
  "reading_text": "<h2>The History of Tea</h2><p>Tea is one of the world's most popular beverages, with a history that (1) ____ back thousands of years. It is widely (2) ____ that tea was first discovered in ancient China by Emperor Shen Nung, around 2737 BC. The story (3) ____ that a leaf from a wild tea tree fell into his boiling water, and he noticed the pleasant smell and taste. For centuries, tea was (4) ____ only in China, where it was initially used for medicinal (5) ____. It wasn't (6) ____ the 17th century that European traders started bringing tea back to their home countries. Initially, its high (7) ____ made it exclusive to the rich. However, as trade expanded and prices eventually fell, tea quickly (8) ____ an essential part of daily life across Britain and many other nations.</p>",
  "questions": [
    { "id": "r6_q1", "text": "with a history that (1) ____ back thousands of years.", "options": ["comes", "turns", "dates", "moves"], "answer": 2, "explanation": "'Dates back to' (data de) es el *phrasal verb* correcto para referirse al origen temporal."},
    { "id": "r6_q2", "text": "It is widely (2) ____ that tea was first discovered...", "options": ["believed", "thought", "claimed", "accepted"], "answer": 0, "explanation": "La estructura impersonal correcta es 'It is believed that...' (Se cree que...)."},
    { "id": "r6_q3", "text": "The story (3) ____ that a leaf from a wild tea tree fell...", "options": ["tells", "mentions", "states", "relates"], "answer": 3, "explanation": "'Relates' (relata/cuenta) es el verbo más formal y adecuado para introducir el contenido de una historia."},
    { "id": "r6_q4", "text": "For centuries, tea was (4) ____ only in China...", "options": ["produced", "grown", "planted", "farmed"], "answer": 1, "explanation": "'Grown' (cultivado) es el término que se usa para las plantas de té o café."},
    { "id": "r6_q5", "text": "...it was initially used for medicinal (5) ____.", "options": ["reasons", "uses", "purposes", "ideas"], "answer": 2, "explanation": "La colocación fija es 'medicinal purposes' (fines medicinales)."},
    { "id": "r6_q6", "text": "It wasn't (6) ____ the 17th century that European traders started bringing tea...", "options": ["since", "after", "until", "before"], "answer": 2, "explanation": "La estructura idiomática es 'It wasn't until...' (No fue hasta que...)."},
    { "id": "r6_q7", "text": "Initially, its high (7) ____ made it exclusive to the rich.", "options": ["expense", "value", "cost", "charge"], "answer": 2, "explanation": "'Cost' (coste/precio) es el sustantivo que mejor se ajusta a 'high' para indicar que era caro. 'Expense' es posible, pero menos común aquí."},
    { "id": "r6_q8", "text": "tea quickly (8) ____ an essential part of daily life...", "options": ["turned", "became", "grew", "reached"], "answer": 1, "explanation": "'Became' (llegó a ser) es el verbo más natural para describir el cambio de estado o rol."}
  ]
};

// ====================================================================
// La lista principal. ¡Añade aquí cualquier nuevo ejercicio que crees!
// ====================================================================
const ALL_EXERCISES = [EXERCISE_A, EXERCISE_B, EXERCISE_C, EXERCISE_D, EXERCISE_E, EXERCISE_F];