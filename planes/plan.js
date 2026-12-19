/* plan.js: script compartido de las páginas de plan (planes/*.html).
   Idiomas (misma clave localStorage 'isaac-lang' que la landing), reservas,
   videos (play/pausa según viewport + parallax en .video-card) y animaciones data-reveal.
   El texto en inglés vive en el HTML; aquí solo van las traducciones ES y DE. */

var I18N = {
  es: {
    "nav.about": "Sobre mí",
    "nav.services": "Servicios",
    "nav.plans": "Planes",
    "nav.book": "Agendar llamada",
    "cta.book": "Agenda tu llamada de 30 min",
    "cta.preview": "Ver la vista previa",
    "inc.eyebrow": "Vista previa del plan",
    "inc.title": "Qué incluye",
    "w1.eyebrow": "Muestra · Semana 1",
    "w1.foot": "Una muestra para que veas cómo funciona el plan. Tu plan real se ajusta a tu nivel, tu horario y tu material después de la llamada.",
    "lock.eyebrow": "Solo para miembros",
    "lock.tag": "Bloqueado",
    "lock.title": "Acceso completo para miembros",
    "lock.p": "Agenda tu llamada de 30 min para recibir tu plan personalizado",
    "lock.btn": "Agenda tu llamada",
    "lk.c1.t": "Semanas 2–12",
    "lk.c1.p": "Bloques de entrenamiento progresivos con cambios de carga, volumen y ejercicios cada semana, ajustados a tus revisiones.",
    "lk.c1.l1": "Semanas 2–4 · Base",
    "lk.c1.l2": "Semanas 5–8 · Progresión",
    "lk.c1.l3": "Semanas 9–12 · Pico y consolidación",
    "lk.c2.t": "Guía de nutrición completa",
    "lk.c2.p": "Objetivos de calorías y proteína, estructura de comidas, listas de la compra y recetas sencillas para tu objetivo.",
    "lk.c3.t": "Biblioteca de videos",
    "lk.c3.p": "Demostraciones de técnica de cada ejercicio de tu plan, con los errores más comunes y cómo corregirlos.",
    "lk.c4.t": "Revisiones semanales",
    "lk.c4.p": "Una revisión del progreso cada semana y ajustes de tu plan según tus datos, tu energía y tu horario.",
    "book.eyebrow": "Reserva",
    "book.title": "Agenda tu llamada de 30 min",
    "book.lead": "Una videollamada de 30 minutos: vemos dónde estás hoy, tu horario y tu objetivo, y construimos tu plan juntos.",
    "book.fallback": "Abrir el calendario en una pestaña nueva",
    "book.hint": "¿No carga el calendario? Usa el botón de arriba.",
    "other.eyebrow": "Otros planes",
    "footer.health": "Aviso de salud: este plan no sustituye el consejo médico. Si tienes lesiones o alguna condición médica, consulta a un médico o a un profesional cualificado antes de empezar.",
    "footer.copy": "© 2026 Isaac Vergara Mejia · Hecho en Hamburgo",
    "pl1.tag": "Bajar de peso",
    "pl1.title": "Fat Loss",
    "pl1.p": "Pierde grasa sin perder músculo. Resultados sostenibles, sin dietas extremas.",
    "pl1.f1": "Plan de nutrición con control de calorías",
    "pl1.f2": "Fuerza + cardio combinados",
    "pl1.f3": "Seguimiento semanal del progreso",
    "pl1.inc1": "Programa de 12 semanas: 3 sesiones de fuerza + 2 de cardio con carrera e intervalos (30–60 min)",
    "pl1.inc2": "Objetivos de calorías y proteína ajustados a tu cuerpo y tu objetivo",
    "pl1.inc3": "Finalizadores cortos de cardio y un objetivo diario de pasos",
    "pl1.inc4": "Revisión semanal: tendencia de peso, medidas y energía",
    "pl1.inc5": "Ajustes del plan cuando el progreso se estanca",
    "pl1.w1": "Día 1 · Cuerpo completo",
    "pl1.w1lead": "Primero fuerza, después cardio. Descansa 60–90 s entre series.",
    "pl1.ex1.n": "Sentadilla goblet",
    "pl1.ex1.s": "3 × 10",
    "pl1.ex1.t": "Pecho arriba, codos por dentro de las rodillas, baja entre las caderas.",
    "pl1.ex2.n": "Sentadilla búlgara",
    "pl1.ex2.s": "3 × 8 / pierna",
    "pl1.ex2.t": "Pie delantero lo bastante adelantado para que la rodilla siga la línea de los dedos. Controla la bajada.",
    "pl1.ex3.n": "Remo con mancuerna a una mano",
    "pl1.ex3.s": "3 × 10 / lado",
    "pl1.ex3.t": "Lleva el codo hacia la cadera sin girar el tronco.",
    "pl1.ex4.n": "Intervalos en bici o remo",
    "pl1.ex4.s": "6 × 30 s fuerte / 60 s suave",
    "pl1.ex4.t": "Intenso pero repetible: la última ronda debe parecerse a la primera.",
    "pl2.tag": "Subir de peso y ganar músculo",
    "pl2.title": "Mass",
    "pl2.p": "Para quienes les cuesta ganar peso y quieren volumen de calidad, no solo kilos.",
    "pl2.f1": "Programa de hipertrofia",
    "pl2.f2": "Estructura de comidas alta en calorías",
    "pl2.f3": "Medidas corporales cada mes",
    "pl2.inc1": "Programa de hipertrofia de 12 semanas, 4 sesiones por semana (60–75 min)",
    "pl2.inc2": "Rutina torso/pierna con sobrecarga progresiva registrada serie a serie",
    "pl2.inc3": "Estructura de comidas alta en calorías con platos sencillos y densos",
    "pl2.inc4": "Medidas corporales y fotos de progreso cada mes",
    "pl2.inc5": "Revisión semanal y ajuste de cargas",
    "pl2.w1": "Día 1 · Tren superior",
    "pl2.w1lead": "Deja 2–3 repeticiones en reserva en cada serie. Descansa 90–120 s.",
    "pl2.ex1.n": "Press inclinado con mancuernas",
    "pl2.ex1.s": "4 × 8–10",
    "pl2.ex1.t": "Escápulas atrás, baja las mancuernas en 2–3 segundos.",
    "pl2.ex2.n": "Jalón al pecho",
    "pl2.ex2.s": "4 × 10–12",
    "pl2.ex2.t": "Tira con los codos y haz una pausa breve en el pecho.",
    "pl2.ex3.n": "Remo sentado en polea",
    "pl2.ex3.s": "3 × 10–12",
    "pl2.ex3.t": "Pecho alto, junta las escápulas al final del movimiento.",
    "pl2.ex4.n": "Curl con mancuernas",
    "pl2.ex4.s": "3 × 12",
    "pl2.ex4.t": "Sin balanceo: los codos se quedan pegados al cuerpo.",
    "pl3.tag": "Fuerza",
    "pl3.title": "Get Strong",
    "pl3.p": "Gana fuerza real en los ejercicios básicos y nótalo en todo lo que haces.",
    "pl3.f1": "Progresión en sentadilla, press banca, peso muerto y dominadas",
    "pl3.f2": "Corrección de técnica",
    "pl3.f3": "Programa periodizado",
    "pl3.inc1": "Programa periodizado de 12 semanas, 4 sesiones por semana (60–75 min)",
    "pl3.inc2": "Progresión en sentadilla, press banca, peso muerto y dominadas",
    "pl3.inc3": "Corrección de técnica mediante revisión de videos",
    "pl3.inc4": "Cargas iniciales según tu nivel actual, no una plantilla",
    "pl3.inc5": "Semana de descarga y semana de test planificadas",
    "pl3.w1": "Día 1 · Sentadilla y tirón",
    "pl3.w1lead": "Primero la técnica: cada serie principal con un peso que podrías mover 2–3 veces más. Descansa 2–3 min.",
    "pl3.ex1.n": "Sentadilla trasera",
    "pl3.ex1.s": "4 × 5",
    "pl3.ex1.t": "Tensa el core antes de bajar, rodillas en la línea de los dedos, profundidad que puedas controlar.",
    "pl3.ex2.n": "Dominada (o asistida)",
    "pl3.ex2.s": "4 × 4–6",
    "pl3.ex2.t": "Empieza colgado con brazos estirados, pecho hacia la barra y bajada controlada.",
    "pl3.ex3.n": "Peso muerto rumano",
    "pl3.ex3.s": "3 × 8",
    "pl3.ex3.t": "Cadera atrás, barra pegada a las piernas, espalda neutra.",
    "pl3.ex4.n": "Plancha",
    "pl3.ex4.s": "3 × 30–45 s",
    "pl3.ex4.t": "Aprieta glúteos y abdomen. Para la serie cuando la cadera empiece a caer.",
    "pl4.tag": "Estar rayado",
    "pl4.title": "Shred",
    "pl4.p": "Saca la definición: abdominales marcados y un físico definido.",
    "pl4.f1": "Nutrición de definición y macros",
    "pl4.f2": "Entrenamiento que preserva el músculo",
    "pl4.f3": "Revisión con fotos cada dos semanas",
    "pl4.inc1": "Programa de definición de 12 semanas, 4 sesiones por semana (50–60 min)",
    "pl4.inc2": "Macros de definición revisados cada dos semanas",
    "pl4.inc3": "Entrenamiento pesado para mantener el músculo durante el déficit",
    "pl4.inc4": "Revisión con fotos cada dos semanas",
    "pl4.inc5": "Objetivo diario de pasos y cardio opcional",
    "pl4.w1": "Día 1 · Tren inferior",
    "pl4.w1lead": "Mantén los pesos altos: el objetivo es conservar el músculo mientras baja la grasa.",
    "pl4.ex1.n": "Peso muerto con barra hexagonal",
    "pl4.ex1.s": "4 × 6",
    "pl4.ex1.t": "Empuja el suelo y termina erguido sin echarte hacia atrás.",
    "pl4.ex2.n": "Zancada caminando",
    "pl4.ex2.s": "3 × 10 / pierna",
    "pl4.ex2.t": "Paso largo, rodilla trasera cerca del suelo, tronco erguido.",
    "pl4.ex3.n": "Curl femoral tumbado",
    "pl4.ex3.s": "3 × 12",
    "pl4.ex3.t": "Baja despacio y mantén la cadera apoyada en el banco.",
    "pl4.ex4.n": "Elevación de rodillas colgado",
    "pl4.ex4.s": "3 × 12",
    "pl4.ex4.t": "Enrolla la pelvis hacia arriba y evita el balanceo.",
    "pl5.tag": "Moverte mejor",
    "pl5.title": "Funcional",
    "pl5.p": "Movilidad, core y fuerza para el día a día. Muévete libre y sin dolor.",
    "pl5.f1": "Trabajo de movilidad y core",
    "pl5.f2": "Entrenamiento funcional de cuerpo completo",
    "pl5.f3": "Enfoque en prevenir lesiones",
    "pl5.inc1": "Programa de 12 semanas, 4 sesiones por semana (2 de fuerza, 1 de carrera suave, 1 de intervalos · 40–50 min)",
    "pl5.inc2": "Una rutina diaria de movilidad de 10 minutos",
    "pl5.inc3": "Trabajo de core y estabilidad en cada sesión",
    "pl5.inc4": "Fuerza de cuerpo completo basada en movimientos del día a día",
    "pl5.inc5": "Evaluación de tu movimiento en la primera llamada",
    "pl5.w1": "Rutina diaria de movilidad",
    "pl5.w1lead": "10 minutos, sin material. Lento y controlado: muévete solo en un rango que te resulte cómodo.",
    "pl5.ex1.n": "Gato-vaca",
    "pl5.ex1.s": "2 × 8",
    "pl5.ex1.t": "Mueve la columna vértebra a vértebra y suelta el aire al redondear la espalda.",
    "pl5.ex2.n": "Cambio de cadera 90/90",
    "pl5.ex2.s": "2 × 6 / lado",
    "pl5.ex2.t": "Siéntate erguido y gira desde la cadera, no desde la zona lumbar.",
    "pl5.ex3.n": "Estiramiento \"world's greatest\"",
    "pl5.ex3.s": "2 × 5 / lado",
    "pl5.ex3.t": "Zancada, lleva el codo hacia el pie delantero y luego gira el brazo hacia el techo.",
    "pl5.ex4.n": "Dead bug",
    "pl5.ex4.s": "2 × 8 / lado",
    "pl5.ex4.t": "Zona lumbar pegada al suelo, suelta el aire al extender brazo y pierna.",
    "pl5.alt": "Mujer haciendo un ejercicio con kettlebell a una mano en un gimnasio oscuro",
    "pl6.tag": "Comer mejor",
    "pl6.title": "Fit Nutrition",
    "pl6.p": "Mejora tu dieta y tus hábitos: la base de cualquier resultado.",
    "pl6.f1": "Guía de alimentación personalizada",
    "pl6.f2": "Recetas fáciles y listas de la compra",
    "pl6.f3": "Coaching de hábitos y seguimiento",
    "pl6.inc1": "12 semanas de coaching nutricional con un plan construido alrededor de tu rutina",
    "pl6.inc2": "Guía diaria de calorías y proteína, sin alimentos prohibidos",
    "pl6.inc3": "Recetas sencillas y listas de la compra semanales",
    "pl6.inc4": "Un hábito nuevo cada semana",
    "pl6.inc5": "Revisión semanal de hábitos, energía y progreso",
    "pl6.w1": "Día de comidas de ejemplo",
    "pl6.w1lead": "Un ejemplo para orientarte. Las porciones se ajustan a tu cuerpo y tu objetivo después de la llamada.",
    "pl6.ex1.n": "Desayuno",
    "pl6.ex1.s": "Yogur griego, avena, frutos rojos, frutos secos",
    "pl6.ex1.t": "Tomar proteína desde temprano te ayuda a sentirte saciado más tiempo.",
    "pl6.ex2.n": "Comida",
    "pl6.ex2.s": "Pollo o tofu, arroz, verduras asadas",
    "pl6.ex2.t": "Medio plato de verduras, una palma de proteína y un puño de carbohidratos.",
    "pl6.ex3.n": "Merienda",
    "pl6.ex3.s": "Fruta y un puñado de frutos secos, o un batido de proteína",
    "pl6.ex3.t": "Planéala con antelación para no picar lo primero que encuentres.",
    "pl6.ex4.n": "Cena",
    "pl6.ex4.s": "Salmón o lentejas, patatas, ensalada con aceite de oliva",
    "pl6.ex4.t": "Incluye una fuente de proteína en cada comida principal.",
    "pl6.alt": "Bol de ensalada de verduras frescas"
  },
  de: {
    "nav.about": "Über mich",
    "nav.services": "Leistungen",
    "nav.plans": "Pläne",
    "nav.book": "Gespräch buchen",
    "cta.book": "Buche dein 30-Min-Gespräch",
    "cta.preview": "Vorschau ansehen",
    "inc.eyebrow": "Plan-Vorschau",
    "inc.title": "Was enthalten ist",
    "w1.eyebrow": "Beispiel · Woche 1",
    "w1.foot": "Ein Beispiel, damit du siehst, wie der Plan funktioniert. Dein echter Plan wird nach dem Gespräch an dein Niveau, deinen Zeitplan und deine Ausrüstung angepasst.",
    "lock.eyebrow": "Nur für Mitglieder",
    "lock.tag": "Gesperrt",
    "lock.title": "Voller Zugang für Mitglieder",
    "lock.p": "Buche dein 30-Min-Gespräch und erhalte deinen persönlichen Plan",
    "lock.btn": "Gespräch buchen",
    "lk.c1.t": "Wochen 2–12",
    "lk.c1.p": "Progressive Trainingsblöcke mit wöchentlichen Anpassungen von Last, Volumen und Übungen, abgestimmt auf deine Check-ins.",
    "lk.c1.l1": "Wochen 2–4 · Grundlage",
    "lk.c1.l2": "Wochen 5–8 · Aufbau",
    "lk.c1.l3": "Wochen 9–12 · Höhepunkt und Festigung",
    "lk.c2.t": "Kompletter Ernährungsleitfaden",
    "lk.c2.p": "Kalorien- und Proteinziele, Mahlzeitenstruktur, Einkaufslisten und einfache Rezepte für dein Ziel.",
    "lk.c3.t": "Videobibliothek",
    "lk.c3.p": "Technik-Demos zu jeder Übung in deinem Plan, mit den häufigsten Fehlern und wie du sie korrigierst.",
    "lk.c4.t": "Wöchentliche Check-ins",
    "lk.c4.p": "Jede Woche ein Fortschritts-Review und Anpassungen deines Plans anhand deiner Daten, Energie und deines Zeitplans.",
    "book.eyebrow": "Termin",
    "book.title": "Buche dein 30-Min-Gespräch",
    "book.lead": "Ein 30-minütiges Videogespräch: Wir schauen, wo du heute stehst, wie dein Zeitplan aussieht und was dein Ziel ist, und erstellen deinen Plan gemeinsam.",
    "book.fallback": "Kalender in neuem Tab öffnen",
    "book.hint": "Kalender lädt nicht? Nutze den Button oben.",
    "other.eyebrow": "Weitere Pläne",
    "footer.health": "Gesundheitshinweis: Dieser Plan ersetzt keine ärztliche Beratung. Wenn du Verletzungen oder gesundheitliche Beschwerden hast, sprich vor dem Start mit einer Ärztin, einem Arzt oder einer qualifizierten Fachperson.",
    "footer.copy": "© 2026 Isaac Vergara Mejia · Made in Hamburg",
    "pl1.tag": "Abnehmen",
    "pl1.title": "Fat Loss",
    "pl1.p": "Körperfett verlieren, ohne Muskeln abzubauen. Nachhaltig, ohne Crash-Diäten.",
    "pl1.f1": "Kalorienbewusster Ernährungsplan",
    "pl1.f2": "Mix aus Kraft und Kondition",
    "pl1.f3": "Wöchentliches Fortschritts-Tracking",
    "pl1.inc1": "12-Wochen-Programm: 3 Krafteinheiten + 2 Cardio-Einheiten mit Laufen und Intervallen (30–60 Min.)",
    "pl1.inc2": "Kalorien- und Proteinziele passend zu deinem Körper und Ziel",
    "pl1.inc3": "Kurze Konditions-Finisher und ein tägliches Schrittziel",
    "pl1.inc4": "Wöchentlicher Check-in: Gewichtstrend, Maße und Energie",
    "pl1.inc5": "Anpassungen, wenn der Fortschritt stagniert",
    "pl1.w1": "Tag 1 · Ganzkörper",
    "pl1.w1lead": "Erst Kraft, dann Kondition. 60–90 Sek. Pause zwischen den Sätzen.",
    "pl1.ex1.n": "Goblet Squat",
    "pl1.ex1.s": "3 × 10",
    "pl1.ex1.t": "Brust raus, Ellbogen innerhalb der Knie, zwischen die Hüften setzen.",
    "pl1.ex2.n": "Bulgarische Kniebeuge",
    "pl1.ex2.s": "3 × 8 / Bein",
    "pl1.ex2.t": "Vorderen Fuß so weit vorne, dass das Knie über den Zehen läuft. Kontrolliert absenken.",
    "pl1.ex3.n": "Einarmiges Kurzhantelrudern",
    "pl1.ex3.s": "3 × 10 / Seite",
    "pl1.ex3.t": "Ellbogen Richtung Hüfte ziehen, ohne den Oberkörper zu drehen.",
    "pl1.ex4.n": "Intervalle auf Rad oder Rudergerät",
    "pl1.ex4.s": "6 × 30 Sek. hart / 60 Sek. locker",
    "pl1.ex4.t": "Hart, aber wiederholbar: Die letzte Runde sollte wie die erste aussehen.",
    "pl2.tag": "Zunehmen & Muskeln aufbauen",
    "pl2.title": "Mass",
    "pl2.p": "Für Hardgainer, die hochwertige Masse aufbauen wollen, nicht nur Gewicht.",
    "pl2.f1": "Hypertrophie-Trainingsprogramm",
    "pl2.f2": "Kalorienreiche Mahlzeitenstruktur",
    "pl2.f3": "Monatliche Körpermessungen",
    "pl2.inc1": "12-Wochen-Hypertrophieprogramm, 4 Einheiten pro Woche (60–75 Min.)",
    "pl2.inc2": "Ober-/Unterkörper-Split mit progressiver Überlastung, Satz für Satz dokumentiert",
    "pl2.inc3": "Kalorienreiche Mahlzeitenstruktur mit einfachen, energiedichten Gerichten",
    "pl2.inc4": "Monatliche Körpermaße und Fortschrittsfotos",
    "pl2.inc5": "Wöchentlicher Check-in und Anpassung der Gewichte",
    "pl2.w1": "Tag 1 · Oberkörper",
    "pl2.w1lead": "Lass in jedem Satz 2–3 Wiederholungen in Reserve. 90–120 Sek. Pause.",
    "pl2.ex1.n": "Schrägbankdrücken mit Kurzhanteln",
    "pl2.ex1.s": "4 × 8–10",
    "pl2.ex1.t": "Schulterblätter zurück, Hanteln in 2–3 Sekunden absenken.",
    "pl2.ex2.n": "Latziehen",
    "pl2.ex2.s": "4 × 10–12",
    "pl2.ex2.t": "Mit den Ellbogen ziehen, kurz an der Brust halten.",
    "pl2.ex3.n": "Rudern am Kabelzug sitzend",
    "pl2.ex3.s": "3 × 10–12",
    "pl2.ex3.t": "Brust aufrecht, Schulterblätter am Ende zusammenziehen.",
    "pl2.ex4.n": "Kurzhantel-Curls",
    "pl2.ex4.s": "3 × 12",
    "pl2.ex4.t": "Kein Schwung: Die Ellbogen bleiben am Körper.",
    "pl3.tag": "Kraft",
    "pl3.title": "Get Strong",
    "pl3.p": "Echte Kraft bei den Grundübungen aufbauen und sie in allem spüren.",
    "pl3.f1": "Progression bei Kniebeuge, Bankdrücken, Kreuzheben & Klimmzügen",
    "pl3.f2": "Technik-Coaching",
    "pl3.f3": "Periodisiertes Programm",
    "pl3.inc1": "Periodisiertes 12-Wochen-Programm, 4 Einheiten pro Woche (60–75 Min.)",
    "pl3.inc2": "Progression bei Kniebeuge, Bankdrücken, Kreuzheben und Klimmzügen",
    "pl3.inc3": "Technik-Coaching per Videoanalyse",
    "pl3.inc4": "Startgewichte nach deinem aktuellen Niveau, keine Vorlage",
    "pl3.inc5": "Geplante Deload- und Testwoche",
    "pl3.w1": "Tag 1 · Kniebeuge & Zug",
    "pl3.w1lead": "Technik zuerst: Jeder Hauptsatz mit einem Gewicht, das du noch 2–3 Mal mehr schaffen würdest. 2–3 Min. Pause.",
    "pl3.ex1.n": "Kniebeuge",
    "pl3.ex1.s": "4 × 5",
    "pl3.ex1.t": "Vor dem Absenken Rumpf anspannen, Knie folgen den Zehen, nur so tief wie kontrollierbar.",
    "pl3.ex2.n": "Klimmzug (oder unterstützt)",
    "pl3.ex2.s": "4 × 4–6",
    "pl3.ex2.t": "Aus dem toten Hang starten, Brust zur Stange, kontrolliert ablassen.",
    "pl3.ex3.n": "Rumänisches Kreuzheben",
    "pl3.ex3.s": "3 × 8",
    "pl3.ex3.t": "Hüfte nach hinten, Stange nah an den Beinen, neutraler Rücken.",
    "pl3.ex4.n": "Unterarmstütz",
    "pl3.ex4.s": "3 × 30–45 Sek.",
    "pl3.ex4.t": "Gesäß und Bauch anspannen. Satz beenden, sobald die Hüfte absackt.",
    "pl4.tag": "Definition",
    "pl4.title": "Shred",
    "pl4.p": "Definition herausarbeiten: sichtbare Bauchmuskeln und eine klare Linie.",
    "pl4.f1": "Diät-Ernährung & Makros",
    "pl4.f2": "Muskelerhaltendes Training",
    "pl4.f3": "Foto-Check-ins alle zwei Wochen",
    "pl4.inc1": "12-Wochen-Definitionsprogramm, 4 Einheiten pro Woche (50–60 Min.)",
    "pl4.inc2": "Diät-Makros, alle zwei Wochen überprüft",
    "pl4.inc3": "Schweres Training, um im Defizit die Muskeln zu halten",
    "pl4.inc4": "Foto-Check-ins alle zwei Wochen",
    "pl4.inc5": "Tägliches Schrittziel und optionale Kondition",
    "pl4.w1": "Tag 1 · Unterkörper",
    "pl4.w1lead": "Bleib bei schweren Gewichten: Ziel ist, die Muskeln zu halten, während das Fett geht.",
    "pl4.ex1.n": "Kreuzheben mit Trap-Bar",
    "pl4.ex1.s": "4 × 6",
    "pl4.ex1.t": "Den Boden wegdrücken, aufrecht stehen, ohne nach hinten zu lehnen.",
    "pl4.ex2.n": "Ausfallschritte im Gehen",
    "pl4.ex2.s": "3 × 10 / Bein",
    "pl4.ex2.t": "Langer Schritt, hinteres Knie nah am Boden, Oberkörper aufrecht.",
    "pl4.ex3.n": "Beinbeuger liegend",
    "pl4.ex3.s": "3 × 12",
    "pl4.ex3.t": "Langsam absenken, Hüfte bleibt auf dem Polster.",
    "pl4.ex4.n": "Knieheben im Hang",
    "pl4.ex4.s": "3 × 12",
    "pl4.ex4.t": "Becken nach oben einrollen, kein Schwung.",
    "pl5.tag": "Besser bewegen",
    "pl5.title": "Functional",
    "pl5.p": "Mobilität, Core und Alltagskraft. Frei und schmerzfrei bewegen.",
    "pl5.f1": "Mobilitäts- & Core-Training",
    "pl5.f2": "Funktionelles Ganzkörpertraining",
    "pl5.f3": "Fokus auf Verletzungsprävention",
    "pl5.inc1": "12-Wochen-Programm, 4 Einheiten pro Woche (2× Kraft, 1× lockerer Lauf, 1× Intervalle · 40–50 Min.)",
    "pl5.inc2": "Eine tägliche 10-Minuten-Mobilitätsroutine",
    "pl5.inc3": "Core- und Stabilitätstraining in jeder Einheit",
    "pl5.inc4": "Ganzkörperkraft auf Basis alltäglicher Bewegungsmuster",
    "pl5.inc5": "Bewegungsanalyse im ersten Gespräch",
    "pl5.w1": "Tägliche Mobilitätsroutine",
    "pl5.w1lead": "10 Minuten, ohne Equipment. Langsam und kontrolliert: Beweg dich nur in einem Bereich, der sich angenehm anfühlt.",
    "pl5.ex1.n": "Katze-Kuh",
    "pl5.ex1.s": "2 × 8",
    "pl5.ex1.t": "Wirbel für Wirbel bewegen, beim Rundmachen ausatmen.",
    "pl5.ex2.n": "90/90-Hüftwechsel",
    "pl5.ex2.s": "2 × 6 / Seite",
    "pl5.ex2.t": "Aufrecht sitzen, aus der Hüfte drehen, nicht aus dem unteren Rücken.",
    "pl5.ex3.n": "World's Greatest Stretch",
    "pl5.ex3.s": "2 × 5 / Seite",
    "pl5.ex3.t": "Ausfallschritt, Ellbogen Richtung vorderer Fuß, dann den Arm zur Decke drehen.",
    "pl5.ex4.n": "Dead Bug",
    "pl5.ex4.s": "2 × 8 / Seite",
    "pl5.ex4.t": "Unteren Rücken in den Boden drücken, beim Strecken von Arm und Bein ausatmen.",
    "pl5.alt": "Frau bei einer einarmigen Kettlebell-Übung in einem dunklen Gym",
    "pl6.tag": "Besser essen",
    "pl6.title": "Fit Nutrition",
    "pl6.p": "Ernährung und Gewohnheiten verbessern: die Basis jedes Ergebnisses.",
    "pl6.f1": "Individuelle Ernährungsberatung",
    "pl6.f2": "Einfache Rezepte & Einkaufslisten",
    "pl6.f3": "Gewohnheits-Coaching & Begleitung",
    "pl6.inc1": "12 Wochen Ernährungscoaching mit einem Plan, der zu deinem Alltag passt",
    "pl6.inc2": "Täglicher Kalorien- und Proteinleitfaden, ohne verbotene Lebensmittel",
    "pl6.inc3": "Einfache Rezepte und wöchentliche Einkaufslisten",
    "pl6.inc4": "Eine neue Gewohnheit pro Woche",
    "pl6.inc5": "Wöchentlicher Check-in zu Gewohnheiten, Energie und Fortschritt",
    "pl6.w1": "Beispieltag mit Mahlzeiten",
    "pl6.w1lead": "Ein Beispiel zur Orientierung. Die Portionen werden nach dem Gespräch an deinen Körper und dein Ziel angepasst.",
    "pl6.ex1.n": "Frühstück",
    "pl6.ex1.s": "Griechischer Joghurt, Haferflocken, Beeren, Nüsse",
    "pl6.ex1.t": "Protein am Morgen hilft dir, länger satt zu bleiben.",
    "pl6.ex2.n": "Mittagessen",
    "pl6.ex2.s": "Hähnchen oder Tofu, Reis, Ofengemüse",
    "pl6.ex2.t": "Halber Teller Gemüse, eine Handfläche Protein, eine Faust Kohlenhydrate.",
    "pl6.ex3.n": "Snack",
    "pl6.ex3.s": "Obst und eine Handvoll Nüsse oder ein Proteinshake",
    "pl6.ex3.t": "Plane ihn vorher, damit du nicht zum Nächstbesten greifst.",
    "pl6.ex4.n": "Abendessen",
    "pl6.ex4.s": "Lachs oder Linsen, Kartoffeln, Salat mit Olivenöl",
    "pl6.ex4.t": "Plane in jede Hauptmahlzeit eine Proteinquelle ein.",
    "pl6.alt": "Schale mit frischem Gemüsesalat"
  }
};

// Mismo enlace de reserva que la landing (llamada de 30 min en Calendly).
var MEETING_URL = 'https://calendly.com/isaac971219/30min';
var MEETING_EMAIL = 'isaac971219@gmail.com';

(function(){
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---- Reservas: botones con data-meet abren Calendly en otra pestaña ----
  document.querySelectorAll('[data-meet]').forEach(function(a){
    var plan = a.getAttribute('data-meet');
    if (MEETING_URL) {
      a.href = MEETING_URL; a.target = '_blank'; a.rel = 'noopener noreferrer';
    } else {
      a.href = 'mailto:' + MEETING_EMAIL + '?subject=' + encodeURIComponent('30-min call' + (plan ? ' - ' + plan : ''));
    }
  });

  // ---- Idiomas ----
  var nodes = [].slice.call(document.querySelectorAll('[data-i18n]'));
  nodes.forEach(function(nd){
    if (nd.dataset.i18nEn !== undefined) return;
    var attr = nd.getAttribute('data-i18n-attr');
    nd.dataset.i18nEn = attr ? (nd.getAttribute(attr) || '') : (nd.hasAttribute('data-i18n-html') ? nd.innerHTML : nd.textContent);
  });
  var btns = [].slice.call(document.querySelectorAll('[data-lang]'));
  function apply(lang){
    var d = I18N[lang];
    nodes.forEach(function(nd){
      var v = d ? d[nd.dataset.i18n] : undefined;
      var txt = v !== undefined ? v : nd.dataset.i18nEn;
      var attr = nd.getAttribute('data-i18n-attr');
      if (attr) nd.setAttribute(attr, txt);
      else if (nd.hasAttribute('data-i18n-html')) nd.innerHTML = txt;
      else nd.textContent = txt;
    });
    document.documentElement.setAttribute('lang', lang);
    btns.forEach(function(b){
      var on = b.dataset.lang === lang;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    try { localStorage.setItem('isaac-lang', lang); } catch(e) {}
  }
  btns.forEach(function(b){ b.addEventListener('click', function(){ apply(b.dataset.lang); }); });
  var start = 'en';
  try { start = localStorage.getItem('isaac-lang') || 'en'; } catch(e) {}
  if (!I18N[start] && start !== 'en') start = 'en';
  apply(start);

  // ---- Videos: si fallan se oculta el video y queda el poster ----
  var videos = [].slice.call(document.querySelectorAll('.video-card video'));
  videos.forEach(function(v){
    function kill(){ v.style.display = 'none'; }
    function check(){ if (v.readyState === 0 && v.networkState === 3) kill(); }
    var s = v.querySelector('source'); if (s) s.addEventListener('error', kill);
    v.addEventListener('error', kill);
    v.addEventListener('loadeddata', function(){ v.style.display = ''; });
    setTimeout(check, 1200); setTimeout(check, 3500);
    if (reduce) { v.removeAttribute('autoplay'); try { v.pause(); } catch(e) {} }
  });

  if (reduce) return; // sin autoplay, parallax ni animaciones

  // Reproducir solo cuando el video está en pantalla
  if ('IntersectionObserver' in window && videos.length) {
    var vio = new IntersectionObserver(function(es){
      es.forEach(function(e){
        var v = e.target;
        if (e.isIntersecting) { var p = v.play(); if (p && p.catch) p.catch(function(){}); }
        else v.pause();
      });
    }, { threshold: 0.15 });
    videos.forEach(function(v){ vio.observe(v); });
  }

  // Parallax suave solo dentro de .video-card (el medio sobresale 8% arriba y abajo)
  var cards = [].slice.call(document.querySelectorAll('.video-card'));
  var ticking = false;
  function parallax(){
    ticking = false;
    var vh = window.innerHeight || 1;
    cards.forEach(function(c){
      var m = c.querySelector('video, img'); if (!m) return;
      var r = c.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) return;
      var prog = ((r.top + r.height / 2) - vh / 2) / vh; // -1..1 aprox.
      var shift = Math.max(-1, Math.min(1, prog)) * r.height * 0.06;
      m.style.transform = 'translate3d(0,' + shift.toFixed(1) + 'px,0)';
    });
  }
  if (cards.length) {
    window.addEventListener('scroll', function(){ if (!ticking) { ticking = true; requestAnimationFrame(parallax); } }, { passive: true });
    window.addEventListener('resize', parallax);
    parallax();
  }

  // ---- Animaciones al hacer scroll (mismo patrón que la landing) ----
  var rv = [].slice.call(document.querySelectorAll('[data-reveal]'));
  if (!rv.length) return;
  function show(nd, i){ nd.dataset.revealed = '1'; nd.style.transitionDelay = ((i || 0) % 3) * 90 + 'ms'; nd.style.opacity = '1'; nd.style.transform = 'none'; }
  function inView(nd){ var r = nd.getBoundingClientRect(); return r.top < (window.innerHeight || 0) && r.bottom > 0; }
  rv.forEach(function(nd){
    if (nd.dataset.revealed) return;
    if (inView(nd)) { nd.dataset.revealed = '1'; return; }
    nd.style.opacity = '0';
    nd.style.transform = 'translateY(26px)';
    nd.style.transition = 'opacity .7s cubic-bezier(.22,.61,.36,1), transform .7s cubic-bezier(.22,.61,.36,1), border-color .25s ease';
  });
  if (!('IntersectionObserver' in window)) { rv.forEach(show); return; }
  var io = new IntersectionObserver(function(es){
    es.forEach(function(e){ if (!e.isIntersecting || e.target.dataset.revealed) return; show(e.target, rv.indexOf(e.target)); io.unobserve(e.target); });
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
  rv.forEach(function(nd){ io.observe(nd); });
  requestAnimationFrame(function(){ rv.forEach(function(nd, i){ if (!nd.dataset.revealed && inView(nd)) show(nd, i); }); });
  setTimeout(function(){ rv.forEach(function(nd, i){ if (getComputedStyle(nd).opacity !== '0') return; if (!inView(nd)) return; nd.style.transition = 'none'; show(nd, i); }); }, 2000);
})();
