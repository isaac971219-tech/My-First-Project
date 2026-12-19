/* Programa Fat Loss · 12 semanas · Isaac Vergara Mejia
   3 sesiones de fuerza de cuerpo completo + 2 de cardio (suave / intervalos desde la semana 5) + caminata larga opcional.
   Imágenes: free-exercise-db (dominio público). */
(function () {
  function T(en, es, de) { return { en: en, es: es, de: de }; }
  function cat(a, b) { if (!a) return b; if (!b) return a; return T(a.en + " " + b.en, a.es + " " + b.es, a.de + " " + b.de); }
  function leg(s) { return T(s + " / leg", s + " / pierna", s + " / Bein"); }
  function side(s) { return T(s + " / side", s + " / lado", s + " / Seite"); }
  function rir(r) {
    return T("RIR " + r + ": stop with " + r + " clean reps in reserve.",
             "RIR " + r + ": para con " + r + " repeticiones limpias en reserva.",
             "RIR " + r + ": hör auf, wenn noch " + r + " saubere Wiederholungen möglich wären.");
  }
  function fin(n, on, off) {
    return T(n + " × " + on + " s hard / " + off + " s easy",
             n + " × " + on + " s fuerte / " + off + " s suave",
             n + " × " + on + " s hart / " + off + " s locker");
  }
  function rw(n, run, walk) {
    return T(n + " × (" + run + " min jog / " + walk + " min walk)",
             n + " × (" + run + " min trote / " + walk + " min caminando)",
             n + " × (" + run + " Min. joggen / " + walk + " Min. gehen)");
  }
  function ri(n, run, walk) {
    return T(n + " × (" + run + " run / " + walk + " walk)",
             n + " × (" + run + " carrera / " + walk + " caminando)",
             n + " × (" + run + " laufen / " + walk + " gehen)");
  }
  function I(ex, sets, rest, note) { var o = { ex: ex, sets: sets }; if (rest) o.rest = rest; if (note) o.note = note; return o; }

  /* ---------- Textos comunes ---------- */
  var LEAD = T("Strength first, conditioning after. Rest 60–90 s between sets.",
               "Primero fuerza, después acondicionamiento. Descansa 60–90 s entre series.",
               "Erst Kraft, dann Kondition. 60–90 s Pause zwischen den Sätzen.");
  var WARM = T("Warm-up 6–8 min: 3 min easy bike or brisk walk, then 10 bodyweight squats, 10 hip hinges, 10 arm circles per direction and 1–2 light sets of the first exercise. Cool-down: 3–5 min easy walking and slow breathing.",
               "Calentamiento 6–8 min: 3 min de bici suave o caminata rápida, luego 10 sentadillas sin peso, 10 bisagras de cadera, 10 círculos de brazos por sentido y 1–2 series ligeras del primer ejercicio. Vuelta a la calma: 3–5 min caminando suave y respiración lenta.",
               "Aufwärmen 6–8 Min.: 3 Min. lockeres Radfahren oder zügiges Gehen, dann 10 Kniebeugen ohne Gewicht, 10 Hüftbeugen, 10 Armkreise pro Richtung und 1–2 leichte Sätze der ersten Übung. Cool-down: 3–5 Min. locker gehen und ruhig atmen.");
  var CWARM = T("Start with 5 min of easy walking and finish with 5 min of easy walking. Stop and rest if you feel chest pain, dizziness or unusual shortness of breath.",
                "Empieza con 5 min caminando suave y termina con 5 min caminando suave. Para y descansa si sientes dolor en el pecho, mareo o una falta de aire fuera de lo normal.",
                "Beginne mit 5 Min. lockerem Gehen und ende mit 5 Min. lockerem Gehen. Hör auf und ruh dich aus bei Brustschmerzen, Schwindel oder ungewöhnlicher Atemnot.");
  var N = {
    goblet: T("Chest up, elbows inside the knees, sit down between your hips.",
              "Pecho arriba, codos por dentro de las rodillas, siéntate entre las caderas.",
              "Brust raus, Ellbogen innerhalb der Knie, setz dich zwischen die Hüften."),
    bss: T("Front foot far enough that the knee tracks over the toes. Control the way down.",
           "Pie delantero lo bastante adelantado para que la rodilla siga la línea de los dedos. Controla la bajada.",
           "Vorderen Fuß so weit vorne, dass das Knie über den Zehen bleibt. Kontrolliert absenken."),
    bw: T("Weeks 1–2: bodyweight only, hold a wall or chair.",
          "Semanas 1–2: sin peso, sujétate a una pared o silla.",
          "Woche 1–2: ohne Gewicht, halte dich an Wand oder Stuhl fest."),
    row: T("Pull the elbow toward the hip without twisting the torso.",
           "Lleva el codo hacia la cadera sin girar el torso.",
           "Zieh den Ellbogen zur Hüfte, ohne den Oberkörper zu verdrehen."),
    fin: T("Hard but repeatable: the last round should look like the first.",
           "Fuerte pero repetible: la última ronda debe parecerse a la primera.",
           "Hart, aber wiederholbar: die letzte Runde sollte aussehen wie die erste.")
  };
  var FINRPE = T("Hard phases at RPE 7–8 of 10, easy phases really easy. Bike or rower, both low impact.",
                 "Fases fuertes a RPE 7–8 sobre 10, fases suaves muy suaves. Bici o remo, ambas sin impacto.",
                 "Harte Phasen bei RPE 7–8 von 10, lockere Phasen wirklich locker. Rad oder Rudergerät, beides gelenkschonend.");
  var PUSHN = T("If you cannot reach the reps on the floor, put your hands on a bench.",
                "Si no llegas a las repeticiones en el suelo, apoya las manos en un banco.",
                "Wenn du die Wiederholungen am Boden nicht schaffst, stütz die Hände auf eine Bank.");
  var FARMN = T("Heaviest weights you can carry with a tall posture.",
                "El mayor peso que puedas llevar con postura erguida.",
                "Das schwerste Gewicht, das du aufrecht tragen kannst.");
  var EASYN = T("RPE 4–5 of 10: you can talk in full sentences. Brisk walk, bike or easy jog; no impact: bike, elliptical or incline walk.",
                "RPE 4–5 sobre 10: puedes hablar con frases completas. Caminar rápido, bici o trote suave; sin impacto: bici, elíptica o caminar en cuesta.",
                "RPE 4–5 von 10: du kannst ganze Sätze sprechen. Zügig gehen, Rad oder locker joggen; gelenkschonend: Rad, Crosstrainer oder Gehen mit Steigung.");
  var JOGOPT = T("Optional: if brisk walking feels easy, add 4–6 × 1 min of very gentle jogging to prepare for the run-walk intervals.",
                 "Opcional: si caminar rápido te resulta fácil, añade 4–6 × 1 min de trote muy suave para preparar los intervalos trote-caminata.",
                 "Optional: wenn zügiges Gehen leicht fällt, baue 4–6 × 1 Min. sehr lockeres Joggen ein, als Vorbereitung auf die Lauf-Geh-Intervalle.");
  var RWN = T("Jog at RPE 6–7 of 10 (short phrases only), walk at RPE 3. Beginner: fast uphill walking instead of jogging. No impact: same times on a bike or elliptical.",
              "Trota a RPE 6–7 sobre 10 (solo frases cortas) y camina a RPE 3. Principiante: caminar rápido en cuesta en lugar de trotar. Sin impacto: los mismos tiempos en bici o elíptica.",
              "Jogge bei RPE 6–7 von 10 (nur kurze Sätze möglich), geh bei RPE 3. Einsteiger: zügig bergauf gehen statt joggen. Gelenkschonend: gleiche Zeiten auf Rad oder Crosstrainer.");
  var RIN = T("Run at RPE 7–8 of 10, walk until your breathing settles. Same pace every round. No impact: same times on a bike, rower or elliptical.",
              "Corre a RPE 7–8 sobre 10 y camina hasta que se calme la respiración. Mismo ritmo en cada ronda. Sin impacto: los mismos tiempos en bici, remo o elíptica.",
              "Lauf bei RPE 7–8 von 10, geh, bis sich die Atmung beruhigt. Gleiches Tempo in jeder Runde. Gelenkschonend: gleiche Zeiten auf Rad, Rudergerät oder Crosstrainer.");
  var SPLIT = T("If 4 minutes is too long, split each run into 2 × 2 min with 30 s walking.",
                "Si 4 minutos es demasiado, divide cada tramo en 2 × 2 min con 30 s caminando.",
                "Wenn 4 Minuten zu lang sind, teile jede Laufphase in 2 × 2 Min. mit 30 s Gehen.");
  var WALKN = T("Relaxed pace, RPE 3–4. Counts toward your steps. Skip it if you feel run down.",
                "Ritmo relajado, RPE 3–4. Cuenta para tus pasos. Sáltatela si te sientes agotado.",
                "Entspanntes Tempo, RPE 3–4. Zählt für deine Schritte. Lass ihn aus, wenn du dich erschöpft fühlst.");

  var TA  = T("Full body A · Squat & row", "Cuerpo completo A · Sentadilla y remo", "Ganzkörper A · Kniebeuge & Rudern");
  var TB  = T("Full body B · Hinge & push", "Cuerpo completo B · Bisagra y empuje", "Ganzkörper B · Hüftbeuge & Drücken");
  var TC  = T("Full body C · Single leg & carry", "Cuerpo completo C · Unilateral y carga", "Ganzkörper C · Einbeinig & Tragen");
  var TE  = T("Easy cardio", "Cardio suave", "Lockeres Cardio");
  var TE2 = T("Easy cardio 2", "Cardio suave 2", "Lockeres Cardio 2");
  var TRW = T("Run-walk intervals", "Intervalos trote-caminata", "Lauf-Geh-Intervalle");
  var TRI = T("Running intervals", "Intervalos de carrera", "Laufintervalle");
  var TW  = T("Optional · Long walk", "Opcional · Caminata larga", "Optional · Langer Spaziergang");

  /* ---------- Parámetros por semana ----------
     s: series de fuerza · r: reps bilaterales · ru: reps unilaterales · pr: reps de flexiones (fase 2–3)
     rir · core: tiempo de plancha · db: reps de core por lado · farm · fin: finalizador [rondas, s fuerte, s suave]
     finB: finalizador también en el día B · easy: min cardio suave · thu: segundo día de cardio · walk: min caminata */
  var C = [
    { s:3, r:"10",    ru:"8",    pr:"",      rir:"3",   core:"20 s", db:"6",  farm:"3 × 30 m", fin:[6,30,60],  finB:true, easy:25, thu:20,                      walk:30 },
    { s:3, r:"10–12", ru:"8–10", pr:"",      rir:"2–3", core:"25 s", db:"8",  farm:"3 × 30 m", fin:[7,30,60],  finB:true, easy:30, thu:25,                      walk:35 },
    { s:3, r:"10–12", ru:"10",  pr:"",      rir:"2",   core:"30 s", db:"10", farm:"3 × 40 m", fin:[8,30,60],  finB:true, easy:35, thu:30,                      walk:40 },
    { s:2, r:"10",    ru:"8",    pr:"",      rir:"4",   core:"20 s", db:"6",  farm:"2 × 30 m", fin:[5,30,60],  finB:true, easy:25, thu:20,                      walk:30 },
    { s:3, r:"8–10",  ru:"8",    pr:"6–8",   rir:"2",   core:"25 s", db:"8",  farm:"3 × 30 m", fin:[6,30,60],  easy:35, thu:rw(6,1,2),                walk:40 },
    { s:4, r:"8–10",  ru:"8–10", pr:"6–10",  rir:"2",   core:"30 s", db:"10", farm:"3 × 40 m", fin:[8,30,60],  easy:40, thu:rw(8,1,2),                walk:45 },
    { s:4, r:"8–10",  ru:"8–10", pr:"8–10",  rir:"1–2", core:"35 s", db:"10", farm:"4 × 40 m", fin:[8,30,45],  easy:45, thu:rw(6,2,2),                walk:50 },
    { s:2, r:"8",     ru:"6",    pr:"6",     rir:"4",   core:"20 s", db:"6",  farm:"2 × 30 m", fin:[5,30,60],  easy:30, thu:rw(5,1,2),                walk:40 },
    { s:3, r:"6–8",   ru:"6–8",  pr:"8–10",  rir:"2",   core:"35 s", db:"10", farm:"3 × 40 m", fin:[8,30,45],  easy:40, thu:ri(6,"2 min","90 s"),     walk:50 },
    { s:4, r:"6–8",   ru:"6–8",  pr:"8–12",  rir:"2",   core:"40 s", db:"12", farm:"4 × 40 m", fin:[10,20,40], easy:45, thu:ri(5,"3 min","90 s"),     walk:55 },
    { s:4, r:"6–8",   ru:"6–8",  pr:"10–12", rir:"1–2", core:"45 s", db:"12", farm:"4 × 40 m", fin:[10,30,45], easy:45, thu:ri(4,"4 min","2 min"),    walk:60 },
    { s:3, r:"6–8",   ru:"6–8",  pr:"8–12",  rir:"2",   core:"30 s", db:"10", farm:"3 × 40 m", fin:[6,30,60],  easy:35, thu:ri(4,"3 min","2 min"),    walk:45 }
  ];

  var NOTES = [
    T("Foundation week 1: learn the movements and choose weights that leave about 3 reps in reserve; write them down. Stop any exercise that causes sharp pain, dizziness or chest discomfort.",
      "Semana 1 de base: aprende los movimientos y elige pesos que dejen unas 3 repeticiones en reserva; anótalos. Detén cualquier ejercicio que te cause dolor agudo, mareo o molestias en el pecho.",
      "Grundlagenwoche 1: lerne die Bewegungen und wähle Gewichte, bei denen etwa 3 Wiederholungen in Reserve bleiben; schreib sie auf. Brich jede Übung ab, die stechende Schmerzen, Schwindel oder Brustbeschwerden verursacht."),
    T("Same exercises. Add 1–2 reps per set, or a little weight if every set felt easy last week.",
      "Mismos ejercicios. Suma 1–2 repeticiones por serie, o un poco de peso si todas las series te resultaron fáciles la semana pasada.",
      "Gleiche Übungen. 1–2 Wiederholungen pro Satz mehr oder etwas mehr Gewicht, wenn letzte Woche alle Sätze leicht waren."),
    T("Double progression: once you reach the top of the rep range in all sets with good form, increase the weight next session.",
      "Doble progresión: cuando llegues al máximo de repeticiones en todas las series con buena técnica, sube el peso en la siguiente sesión.",
      "Doppelte Progression: sobald du in allen Sätzen sauber das obere Ende der Wiederholungen schaffst, erhöhst du in der nächsten Einheit das Gewicht."),
    T("Deload: fewer sets, lighter effort, shorter cardio. Your body absorbs the work. Steps and nutrition stay as usual.",
      "Descarga: menos series, menos esfuerzo y cardio más corto. Tu cuerpo asimila el trabajo. Pasos y alimentación, como siempre.",
      "Entlastung: weniger Sätze, weniger Anstrengung, kürzeres Cardio. Dein Körper verarbeitet das Training. Schritte und Ernährung bleiben wie gewohnt."),
    T("Build phase: heavier weights for 8–10 reps. The second cardio day becomes run-walk intervals: start conservatively. Stop if you feel chest pain, dizziness or sharp joint pain.",
      "Fase de construcción: más peso para 8–10 repeticiones. El segundo día de cardio pasa a intervalos trote-caminata: empieza con prudencia. Para si notas dolor en el pecho, mareo o dolor articular agudo.",
      "Aufbauphase: schwerere Gewichte für 8–10 Wiederholungen. Der zweite Cardiotag wird zu Lauf-Geh-Intervallen: starte vorsichtig. Hör auf bei Brustschmerzen, Schwindel oder stechenden Gelenkschmerzen."),
    T("Four sets on the main exercises and more run intervals. Keep the weights from week 5 if the 4th set drops below the rep range.",
      "Cuatro series en los ejercicios principales y más intervalos de trote. Mantén los pesos de la semana 5 si en la 4.ª serie no llegas al rango.",
      "Vier Sätze bei den Hauptübungen und mehr Laufintervalle. Bleib bei den Gewichten aus Woche 5, wenn du im 4. Satz unter den Wiederholungsbereich fällst."),
    T("Hardest week of the block: last sets at RIR 1–2 and 2-minute jog intervals. Technique still comes before load.",
      "Semana más dura del bloque: últimas series a RIR 1–2 e intervalos de trote de 2 minutos. La técnica sigue yendo antes que la carga.",
      "Härteste Woche des Blocks: letzte Sätze bei RIR 1–2 und 2-Minuten-Joggingintervalle. Technik kommt weiterhin vor Gewicht."),
    T("Deload: half the sets and easy intervals. Use this week for your check-in: weight trend, measurements and energy.",
      "Descarga: la mitad de series e intervalos suaves. Aprovecha esta semana para tu revisión: tendencia del peso, medidas y energía.",
      "Entlastung: halb so viele Sätze und lockere Intervalle. Nutze die Woche für deinen Check-in: Gewichtstrend, Maße und Energie."),
    T("Peak phase: heavier loads for 6–8 reps to hold on to muscle in a deficit. The intervals become 2-minute runs.",
      "Fase de pico: cargas más altas para 6–8 repeticiones y así conservar el músculo en déficit. Los intervalos pasan a tramos de carrera de 2 minutos.",
      "Peak-Phase: schwerere Gewichte für 6–8 Wiederholungen, um im Defizit Muskeln zu halten. Die Intervalle werden zu 2-Minuten-Läufen."),
    T("Four sets again and 3-minute runs. If strength drops noticeably two sessions in a row, mention it at your check-in.",
      "De nuevo cuatro series y tramos de 3 minutos. Si la fuerza baja claramente dos sesiones seguidas, coméntalo en tu revisión.",
      "Wieder vier Sätze und 3-Minuten-Läufe. Wenn die Kraft zwei Einheiten in Folge deutlich nachlässt, sprich es im Check-in an."),
    T("Last hard week: the longest run intervals of the program. Prioritize sleep and protein to recover.",
      "Última semana dura: los intervalos de carrera más largos del programa. Prioriza sueño y proteína para recuperarte.",
      "Letzte harte Woche: die längsten Laufintervalle des Programms. Schlaf und Protein haben Vorrang für die Erholung."),
    T("Consolidate: less volume, same quality. Compare your weights with week 1: same key exercises, heavier loads. Plan the next step with Isaac.",
      "Consolidación: menos volumen, misma calidad. Compara tus pesos con los de la semana 1: mismos ejercicios clave, más carga. Planifica el siguiente paso con Isaac.",
      "Festigen: weniger Umfang, gleiche Qualität. Vergleich deine Gewichte mit Woche 1: gleiche Kernübungen, mehr Last. Plan den nächsten Schritt mit Isaac.")
  ];

  var H = {
    steps1: T("Steps: wear your phone or watch and note your daily average this week. That is your baseline.",
              "Pasos: lleva el teléfono o el reloj y anota tu media diaria esta semana. Esa es tu base.",
              "Schritte: trag Handy oder Uhr und notiere diese Woche deinen Tagesdurchschnitt. Das ist dein Ausgangswert."),
    deficit: T("Calories: aim about 300–500 kcal below maintenance (Isaac sets the number). A moderate pace is about 0.5% of body weight per week (up to 1% if you have a lot to lose). If you are pregnant or breastfeeding, have or have had an eating disorder, have diabetes or take medication, talk to your doctor before starting a calorie deficit.",
               "Calorías: apunta a unas 300–500 kcal por debajo de mantenimiento (Isaac fija la cifra). Un ritmo moderado es alrededor de un 0,5 % del peso por semana (hasta un 1 % si tienes mucho que perder). Si estás embarazada o en lactancia, tienes o has tenido un trastorno de la conducta alimentaria, tienes diabetes o tomas medicación, consulta a tu médico antes de empezar un déficit calórico.",
               "Kalorien: etwa 300–500 kcal unter deinem Erhaltungsbedarf (Isaac legt die Zahl fest). Ein moderates Tempo sind etwa 0,5 % des Körpergewichts pro Woche (bis zu 1 %, wenn du viel abnehmen möchtest). Wenn du schwanger bist oder stillst, eine Essstörung hast oder hattest, Diabetes hast oder Medikamente nimmst, sprich vor einem Kaloriendefizit mit deiner Ärztin oder deinem Arzt."),
    protein: T("Protein: about 1.6–2 g per kg of body weight per day, spread over 3–4 meals. If you have kidney disease, check with your doctor before increasing protein.",
               "Proteína: unos 1,6–2 g por kg de peso corporal al día, repartidos en 3–4 comidas. Si tienes una enfermedad renal, consulta a tu médico antes de aumentar la proteína.",
               "Protein: etwa 1,6–2 g pro kg Körpergewicht pro Tag, verteilt auf 3–4 Mahlzeiten. Bei einer Nierenerkrankung sprich mit deiner Ärztin oder deinem Arzt, bevor du mehr Protein isst."),
    steps2: T("Steps: your baseline + 1,000 per day (around 6,000 if you started lower).",
              "Pasos: tu base + 1.000 al día (unos 6.000 si empezaste por debajo).",
              "Schritte: Ausgangswert + 1.000 pro Tag (etwa 6.000, wenn du darunter lagst)."),
    weigh: T("Weigh yourself 3–4 mornings a week after the bathroom and look at the weekly average, not single days.",
             "Pésate 3–4 mañanas por semana después de ir al baño y fíjate en la media semanal, no en días sueltos.",
             "Wieg dich 3–4 Morgen pro Woche nach dem Toilettengang und achte auf den Wochendurchschnitt, nicht auf einzelne Tage."),
    sleep1: T("Sleep: aim for 7–9 hours with a fixed wake-up time, also at weekends.",
              "Sueño: busca 7–9 horas con una hora fija para despertarte, también el fin de semana.",
              "Schlaf: 7–9 Stunden mit fester Aufstehzeit, auch am Wochenende."),
    steps3: T("Steps: about 7,000 per day. Short walks after meals make it easier.",
              "Pasos: unos 7.000 al día. Los paseos cortos después de comer lo hacen más fácil.",
              "Schritte: etwa 7.000 pro Tag. Kurze Spaziergänge nach dem Essen machen es leichter."),
    plate: T("Plate rule: one or two palms of protein, half the plate vegetables, a fist of carbs.",
             "Regla del plato: una o dos palmas de proteína, medio plato de verduras y un puño de carbohidratos.",
             "Teller-Regel: ein bis zwei Handflächen Protein, halber Teller Gemüse, eine Faust Kohlenhydrate."),
    water1: T("Water: around 30–35 ml per kg per day; a glass with every meal and more on training days.",
              "Agua: unos 30–35 ml por kg al día; un vaso con cada comida y más los días de entreno.",
              "Wasser: etwa 30–35 ml pro kg pro Tag; ein Glas zu jeder Mahlzeit und mehr an Trainingstagen."),
    steps4: T("Steps: keep 7,000 per day; the deload is for training, not for daily movement.",
              "Pasos: mantén 7.000 al día; la descarga es del entrenamiento, no del movimiento diario.",
              "Schritte: bleib bei 7.000 pro Tag; die Entlastung gilt dem Training, nicht der Alltagsbewegung."),
    check1: T("Check-in: weight average, waist and energy. If the average has not moved for 2–3 weeks, adjust with Isaac (about 100–200 kcal less or 1,000 more steps, not both).",
              "Revisión: media de peso, cintura y energía. Si la media no se ha movido en 2–3 semanas, ajusta con Isaac (unas 100–200 kcal menos o 1.000 pasos más, no ambas cosas).",
              "Check-in: Gewichtsdurchschnitt, Taillenumfang und Energie. Wenn sich der Durchschnitt 2–3 Wochen nicht bewegt hat, mit Isaac anpassen (etwa 100–200 kcal weniger oder 1.000 Schritte mehr, nicht beides)."),
    breakfast: T("Protein: include a protein source at breakfast (eggs, Greek yogurt, quark, tofu).",
                 "Proteína: incluye una fuente de proteína en el desayuno (huevos, yogur griego, quark, tofu).",
                 "Protein: nimm eine Proteinquelle ins Frühstück (Eier, griechischer Joghurt, Quark, Tofu)."),
    steps5: T("Steps: about 8,000 per day (or your baseline + 2,000).",
              "Pasos: unos 8.000 al día (o tu base + 2.000).",
              "Schritte: etwa 8.000 pro Tag (oder Ausgangswert + 2.000)."),
    sleep2: T("Sleep: screens off 30–60 minutes before bed; a dark, cool bedroom.",
              "Sueño: pantallas fuera 30–60 minutos antes de dormir; dormitorio oscuro y fresco.",
              "Schlaf: Bildschirme 30–60 Minuten vor dem Schlafen aus; dunkles, kühles Schlafzimmer."),
    fuel: T("Eat a meal with carbs and protein 1–3 hours before the interval session.",
            "Haz una comida con carbohidratos y proteína 1–3 horas antes de la sesión de intervalos.",
            "Iss 1–3 Stunden vor der Intervalleinheit eine Mahlzeit mit Kohlenhydraten und Protein."),
    steps6: T("Steps: keep about 8,000 per day.",
              "Pasos: mantén unos 8.000 al día.",
              "Schritte: bleib bei etwa 8.000 pro Tag."),
    drinks: T("Drinks: swap sugary drinks and most alcohol for water, sparkling water or unsweetened tea.",
              "Bebidas: cambia las bebidas azucaradas y la mayor parte del alcohol por agua, agua con gas o té sin azúcar.",
              "Getränke: ersetze gesüßte Getränke und den Großteil des Alkohols durch Wasser, Sprudel oder ungesüßten Tee."),
    protein5: T("Protein: hit your target at least 5 days this week; keep a quick option ready (quark, yogurt, tuna, legumes).",
                "Proteína: llega a tu objetivo al menos 5 días esta semana; ten a mano una opción rápida (quark, yogur, atún, legumbres).",
                "Protein: erreiche dein Ziel an mindestens 5 Tagen; halte eine schnelle Option bereit (Quark, Joghurt, Thunfisch, Hülsenfrüchte)."),
    steps7: T("Steps: about 9,000 per day. Take the stairs and walk short trips.",
              "Pasos: unos 9.000 al día. Usa las escaleras y haz a pie los trayectos cortos.",
              "Schritte: etwa 9.000 pro Tag. Nimm die Treppe und geh kurze Wege zu Fuß."),
    plan: T("Plan the week: decide main meals and shopping in advance so the deficit does not depend on willpower.",
            "Planifica la semana: decide las comidas principales y la compra con antelación para que el déficit no dependa de la fuerza de voluntad.",
            "Plan die Woche: Hauptmahlzeiten und Einkauf vorher festlegen, damit das Defizit nicht von Willenskraft abhängt."),
    sleep3: T("Sleep: protect at least 7 hours in the hardest week of the block; recovery drives performance.",
              "Sueño: protege al menos 7 horas en la semana más dura del bloque; la recuperación sostiene el rendimiento.",
              "Schlaf: sichere dir mindestens 7 Stunden in der härtesten Woche des Blocks; Erholung trägt die Leistung."),
    steps8: T("Steps: keep about 9,000 per day.",
              "Pasos: mantén unos 9.000 al día.",
              "Schritte: bleib bei etwa 9.000 pro Tag."),
    check2: T("Check-in: weight average, waist, photos and energy. Compare with week 4.",
              "Revisión: media de peso, cintura, fotos y energía. Compara con la semana 4.",
              "Check-in: Gewichtsdurchschnitt, Taille, Fotos und Energie. Vergleich mit Woche 4."),
    dietbreak: T("If energy, mood or sleep are dragging, eating at maintenance this week is a valid option. Agree it with Isaac.",
                 "Si la energía, el ánimo o el sueño van flojos, comer en mantenimiento esta semana es una opción válida. Acuérdalo con Isaac.",
                 "Wenn Energie, Stimmung oder Schlaf leiden, ist Essen auf Erhaltungsniveau diese Woche eine gute Option. Sprich das mit Isaac ab."),
    steps9: T("Steps: about 10,000 per day (or your baseline + 4,000 if that is still a big jump).",
              "Pasos: unos 10.000 al día (o tu base + 4.000 si todavía es un salto grande).",
              "Schritte: etwa 10.000 pro Tag (oder Ausgangswert + 4.000, falls das noch ein großer Sprung ist)."),
    deficit2: T("Calories: back to your moderate deficit. Protein stays high to protect muscle while the loads go up.",
                "Calorías: vuelve a tu déficit moderado. La proteína sigue alta para proteger el músculo mientras sube la carga.",
                "Kalorien: zurück zum moderaten Defizit. Protein bleibt hoch, um die Muskulatur zu schützen, während die Gewichte steigen."),
    veg: T("Vegetables or fruit at every meal: more volume, fiber and fullness for fewer calories.",
           "Verdura o fruta en cada comida: más volumen, fibra y saciedad con menos calorías.",
           "Gemüse oder Obst zu jeder Mahlzeit: mehr Volumen, Ballaststoffe und Sättigung bei weniger Kalorien."),
    steps10: T("Steps: keep about 10,000 per day.",
               "Pasos: mantén unos 10.000 al día.",
               "Schritte: bleib bei etwa 10.000 pro Tag."),
    water2: T("Water: your urine should be pale yellow; drink more on interval days.",
              "Agua: la orina debe ser de color amarillo claro; bebe más los días de intervalos.",
              "Wasser: dein Urin sollte hellgelb sein; an Intervalltagen mehr trinken."),
    sleep4: T("Sleep: keep a consistent bedtime routine; 7–9 hours remain the target.",
              "Sueño: mantén una rutina fija antes de dormir; el objetivo sigue siendo 7–9 horas.",
              "Schlaf: halte eine feste Abendroutine ein; 7–9 Stunden bleiben das Ziel."),
    deficit3: T("Stay in a moderate deficit: no extreme cuts in the last weeks. Very low calories cost muscle and energy.",
                "Mantente en un déficit moderado: nada de recortes extremos en las últimas semanas. Comer muy poco cuesta músculo y energía.",
                "Bleib im moderaten Defizit: keine extremen Kürzungen in den letzten Wochen. Sehr wenige Kalorien kosten Muskeln und Energie."),
    priority: T("Protein and sleep come first this week: hit your protein target every day and plan 8 hours in bed.",
                "Proteína y sueño son tu prioridad esta semana: llega a tu objetivo de proteína cada día y reserva 8 horas en la cama.",
                "Protein und Schlaf haben diese Woche Vorrang: erreiche täglich dein Proteinziel und plane 8 Stunden im Bett ein."),
    steps12: T("Steps: keep 8,000–10,000 per day as a permanent habit.",
               "Pasos: mantén 8.000–10.000 al día como hábito permanente.",
               "Schritte: 8.000–10.000 pro Tag als feste Gewohnheit beibehalten."),
    after: T("After the program, raise calories gradually (about 100–200 kcal per week) toward maintenance and keep protein high.",
             "Después del programa, sube las calorías poco a poco (unas 100–200 kcal por semana) hacia mantenimiento y mantén la proteína alta.",
             "Nach dem Programm die Kalorien schrittweise (etwa 100–200 kcal pro Woche) Richtung Erhaltung erhöhen und Protein hoch halten."),
    final: T("Final check-in: weight trend, measurements, photos and strength compared with week 1. Decide the next block with Isaac.",
             "Revisión final: tendencia de peso, medidas, fotos y fuerza comparada con la semana 1. Decide el siguiente bloque con Isaac.",
             "Abschluss-Check-in: Gewichtstrend, Maße, Fotos und Kraft im Vergleich zu Woche 1. Plan den nächsten Block mit Isaac.")
  };
  var HABITS = [
    [H.steps1, H.deficit, H.protein],
    [H.steps2, H.weigh, H.sleep1],
    [H.steps3, H.plate, H.water1],
    [H.steps4, H.check1, H.breakfast],
    [H.steps5, H.sleep2, H.fuel],
    [H.steps6, H.drinks, H.protein5],
    [H.steps7, H.plan, H.sleep3],
    [H.steps8, H.check2, H.dietbreak],
    [H.steps9, H.deficit2, H.veg],
    [H.steps10, H.water2, H.sleep4],
    [H.steps10, H.deficit3, H.priority],
    [H.steps12, H.after, H.final]
  ];

  /* ---------- Constructores de días ---------- */
  function phaseOf(i) { return i < 4 ? 1 : (i < 8 ? 2 : 3); }
  var R = "60–90 s", RC = "30–45 s";

  function dayA(w, i) {
    var p = phaseOf(i), s = w.s, cs = Math.min(s, 3), n = rir(w.rir), it = [];
    it.push(I("Goblet_Squat", s + " × " + w.r, R, i === 0 ? cat(N.goblet, n) : n));
    var bssN = i === 0 ? cat(N.bss, n) : n;
    if (i < 2) bssN = cat(N.bw, bssN);
    it.push(I("Split_Squat_with_Dumbbells", leg(s + " × " + w.ru), R, bssN));
    it.push(I("One-Arm_Dumbbell_Row", side(s + " × " + w.r), R, i === 0 ? cat(N.row, n) : n));
    if (i > 0) {
      if (p === 2) it.push(I("Side_Bridge", side(cs + " × " + w.core), RC));
      else it.push(I("Plank", cs + " × " + w.core, RC));
    }
    it.push(I("bike_rower_intervals", fin(w.fin[0], w.fin[1], w.fin[2]), null, i === 0 ? cat(N.fin, FINRPE) : FINRPE));
    return { title: TA, note: cat(LEAD, WARM), items: it };
  }
  function dayB(w, i) {
    var p = phaseOf(i), s = w.s, cs = Math.min(s, 3), n = rir(w.rir), it = [];
    it.push(I("Stiff-Legged_Dumbbell_Deadlift", s + " × " + w.r, R, n));
    if (p === 1) it.push(I("Incline_Push-Up", s + " × " + w.r, R, n));
    else it.push(I("Pushups", s + " × " + w.pr, R, cat(n, PUSHN)));
    it.push(I("Wide-Grip_Lat_Pulldown", s + " × " + w.r, R, n));
    if (p < 3) it.push(I("Dead_Bug", side(cs + " × " + w.db), RC));
    else it.push(I("Single_Leg_Glute_Bridge", side(cs + " × " + w.db), RC));
    if (w.finB) it.push(I("bike_rower_intervals", fin(w.fin[0], w.fin[1], w.fin[2]), null, FINRPE));
    return { title: TB, note: cat(LEAD, WARM), items: it };
  }
  function dayC(w, i) {
    var p = phaseOf(i), s = w.s, n = rir(w.rir), it = [];
    if (p === 1) it.push(I("Dumbbell_Step_Ups", leg(s + " × " + w.r), R, n));
    else it.push(I("Dumbbell_Rear_Lunge", leg(s + " × " + w.ru), R, n));
    it.push(I("Dumbbell_Bench_Press", s + " × " + w.r, R, n));
    it.push(I("Bent_Over_Two-Dumbbell_Row", s + " × " + w.r, R, n));
    if (p > 1) it.push(I("Standing_Dumbbell_Press", s + " × " + w.r, R, n));
    it.push(I("Farmers_Walk", w.farm, R, FARMN));
    return { title: TC, note: cat(LEAD, WARM), items: it };
  }
  function dayEasy(w) {
    return { title: TE, note: CWARM, items: [I("easy_cardio", w.easy + " min", null, EASYN)] };
  }
  function dayCardio2(w, i) {
    if (i < 4) return { title: TE2, note: CWARM, items: [I("easy_cardio", w.thu + " min", null, i >= 2 ? cat(EASYN, JOGOPT) : EASYN)] };
    if (i < 8) return { title: TRW, note: CWARM, items: [I("run_walk_intervals", w.thu, null, RWN)] };
    return { title: TRI, note: CWARM, items: [I("running_intervals", w.thu, null, i === 10 ? cat(RIN, SPLIT) : RIN)] };
  }
  function dayWalk(w) {
    return { title: TW, items: [I("long_walk", w.walk + " min", null, WALKN)] };
  }

  var weeks = C.map(function (w, i) {
    return {
      note: NOTES[i],
      habits: HABITS[i],
      days: [dayA(w, i), dayEasy(w), dayB(w, i), dayCardio2(w, i), dayC(w, i), dayWalk(w)]
    };
  });

  /* ---------- Fichas de ejercicios ---------- */
  var CARDIO_M = T("Heart and lungs, legs", "Corazón y pulmones, piernas", "Herz-Kreislauf, Beine");
  var exercises = {
    "Goblet_Squat": {
      img: "Goblet_Squat",
      name: T("Goblet squat", "Sentadilla goblet", "Goblet Squat"),
      muscles: T("Quads, glutes, core", "Cuádriceps, glúteos, core", "Quadrizeps, Gesäß, Rumpf"),
      steps: {
        en: ["Hold one dumbbell or kettlebell vertically against your chest.", "Feet shoulder-width apart, toes turned out slightly.", "Brace your core and sit down between your hips.", "Go as deep as you can with a neutral back, elbows inside the knees.", "Push the floor away and stand up tall."],
        es: ["Sujeta una mancuerna o pesa rusa en vertical contra el pecho.", "Pies a la anchura de los hombros, puntas ligeramente hacia fuera.", "Aprieta el abdomen y siéntate entre las caderas.", "Baja hasta donde mantengas la espalda neutra, codos por dentro de las rodillas.", "Empuja el suelo y sube hasta quedar erguido."],
        de: ["Halte eine Kurzhantel oder Kettlebell senkrecht vor der Brust.", "Füße schulterbreit, Zehen leicht nach außen.", "Spann den Bauch an und setz dich zwischen die Hüften.", "Geh so tief, wie dein Rücken neutral bleibt, Ellbogen innerhalb der Knie.", "Drück den Boden weg und richte dich ganz auf."]
      },
      cues: {
        en: ["Chest up, weight on the whole foot.", "Knees follow the direction of the toes.", "Easier: squat to a box or chair. Harder: heavier weight or a 3-second descent."],
        es: ["Pecho arriba, peso en todo el pie.", "Las rodillas siguen la dirección de las puntas.", "Más fácil: sentadilla a un cajón o silla. Más difícil: más peso o bajada de 3 segundos."],
        de: ["Brust raus, Gewicht auf dem ganzen Fuß.", "Knie zeigen in Richtung der Zehen.", "Leichter: Kniebeuge auf eine Box oder einen Stuhl. Schwerer: mehr Gewicht oder 3 Sekunden absenken."]
      },
      errors: {
        en: ["Heels lifting: widen the stance a little and sit between the hips.", "Knees caving in: push them out over the toes.", "Rounding the back at the bottom: stop a bit higher."],
        es: ["Talones que se levantan: abre un poco la postura y siéntate entre las caderas.", "Rodillas hacia dentro: empújalas hacia fuera, sobre las puntas.", "Espalda redondeada abajo: quédate un poco más arriba."],
        de: ["Fersen heben ab: Stand etwas breiter und zwischen die Hüften setzen.", "Knie fallen nach innen: drück sie nach außen über die Zehen.", "Runder Rücken unten: etwas weniger tief gehen."]
      }
    },
    "Split_Squat_with_Dumbbells": {
      img: "Split_Squat_with_Dumbbells",
      name: T("Bulgarian split squat", "Sentadilla búlgara", "Bulgarische Kniebeuge"),
      muscles: T("Quads, glutes, adductors", "Cuádriceps, glúteos, aductores", "Quadrizeps, Gesäß, Adduktoren"),
      steps: {
        en: ["Stand in front of a bench with a dumbbell in each hand.", "Place the top of your back foot on the bench.", "Step the front foot far enough forward that the knee tracks over the toes.", "Lower straight down until the back knee is close to the floor.", "Push through the whole front foot to come back up."],
        es: ["Colócate delante de un banco con una mancuerna en cada mano.", "Apoya el empeine del pie trasero en el banco.", "Adelanta el pie delantero lo suficiente para que la rodilla siga la línea de los dedos.", "Baja en vertical hasta que la rodilla trasera quede cerca del suelo.", "Empuja con todo el pie delantero para subir."],
        de: ["Stell dich vor eine Bank, in jeder Hand eine Kurzhantel.", "Leg den hinteren Fußrücken auf die Bank.", "Stell den vorderen Fuß so weit nach vorne, dass das Knie über den Zehen bleibt.", "Senk dich senkrecht ab, bis das hintere Knie fast den Boden berührt.", "Drück dich über den ganzen vorderen Fuß wieder hoch."]
      },
      cues: {
        en: ["Control the way down, about 2 seconds.", "A slight forward lean of the torso is fine.", "Easier: no weights, or a split squat without the bench. Harder: heavier dumbbells or a pause at the bottom."],
        es: ["Controla la bajada, unos 2 segundos.", "Una ligera inclinación del torso hacia delante está bien.", "Más fácil: sin peso o zancada estática sin banco. Más difícil: mancuernas más pesadas o pausa abajo."],
        de: ["Kontrolliert absenken, etwa 2 Sekunden.", "Eine leichte Vorlage des Oberkörpers ist in Ordnung.", "Leichter: ohne Gewicht oder Split Squat ohne Bank. Schwerer: schwerere Hanteln oder Pause unten."]
      },
      errors: {
        en: ["Front foot too close, so the heel lifts: move it further forward.", "Pushing off the back leg: the front leg does most of the work.", "Losing balance: hold a wall or rack with one hand."],
        es: ["Pie delantero demasiado cerca y el talón se levanta: adelántalo más.", "Empujar con la pierna de atrás: el trabajo lo hace sobre todo la pierna delantera.", "Perder el equilibrio: apóyate con una mano en una pared o un rack."],
        de: ["Vorderer Fuß zu nah, die Ferse hebt ab: stell ihn weiter nach vorne.", "Mit dem hinteren Bein abdrücken: die Arbeit macht vor allem das vordere Bein.", "Gleichgewicht verlieren: halte dich mit einer Hand an Wand oder Rack fest."]
      }
    },
    "One-Arm_Dumbbell_Row": {
      img: "One-Arm_Dumbbell_Row",
      name: T("One-arm dumbbell row", "Remo con mancuerna a una mano", "Einarmiges Kurzhantelrudern"),
      muscles: T("Lats, mid back, biceps", "Dorsales, espalda media, bíceps", "Latissimus, mittlerer Rücken, Bizeps"),
      steps: {
        en: ["Place one hand and the same-side knee on a bench.", "Hold the dumbbell in the other hand, arm hanging straight down.", "Keep your back flat and your hips square to the floor.", "Pull the elbow toward your hip until the dumbbell reaches your ribs.", "Lower slowly until the arm is straight again."],
        es: ["Apoya una mano y la rodilla del mismo lado en un banco.", "Sujeta la mancuerna con la otra mano, brazo colgando recto.", "Espalda plana y caderas paralelas al suelo.", "Lleva el codo hacia la cadera hasta que la mancuerna llegue a las costillas.", "Baja despacio hasta estirar el brazo."],
        de: ["Stütz eine Hand und das Knie derselben Seite auf eine Bank.", "Halte die Kurzhantel in der anderen Hand, Arm gestreckt nach unten.", "Rücken gerade, Hüfte parallel zum Boden.", "Zieh den Ellbogen zur Hüfte, bis die Hantel die Rippen erreicht.", "Langsam ablassen, bis der Arm wieder gestreckt ist."]
      },
      cues: {
        en: ["Elbow toward the hip, not toward the ceiling.", "Squeeze the shoulder blade back for one second at the top.", "Easier: lighter dumbbell or band row. Harder: heavier dumbbell or a 2-second pause at the top."],
        es: ["Codo hacia la cadera, no hacia el techo.", "Lleva el omóplato atrás y aprieta un segundo arriba.", "Más fácil: mancuerna más ligera o remo con banda. Más difícil: más peso o pausa de 2 segundos arriba."],
        de: ["Ellbogen zur Hüfte, nicht zur Decke.", "Oben das Schulterblatt eine Sekunde nach hinten ziehen.", "Leichter: leichtere Hantel oder Rudern mit Band. Schwerer: schwerere Hantel oder 2 Sekunden Pause oben."]
      },
      errors: {
        en: ["Twisting the torso to swing the weight up: use a lighter dumbbell.", "Shrugging the shoulder to the ear: keep it away from the ear.", "Rounding the back: keep a long spine from head to hips."],
        es: ["Girar el torso para subir el peso: usa una mancuerna más ligera.", "Encoger el hombro hacia la oreja: mantenlo lejos de la oreja.", "Redondear la espalda: columna larga de la cabeza a la cadera."],
        de: ["Oberkörper verdrehen, um das Gewicht hochzuschwingen: nimm eine leichtere Hantel.", "Schulter zum Ohr ziehen: halte sie vom Ohr weg.", "Runder Rücken: lange Wirbelsäule vom Kopf bis zur Hüfte."]
      }
    },
    "bike_rower_intervals": {
      img: "Bicycling_Stationary",
      name: T("Bike or rower intervals", "Intervalos en bici o remo", "Intervalle auf Rad oder Rudergerät"),
      muscles: CARDIO_M,
      steps: {
        en: ["Set up the bike (saddle at hip height) or the rower (feet strapped in).", "Pedal or row easy for 2–3 minutes to warm up.", "Hard phase: raise resistance or pace to RPE 7–8 of 10.", "Easy phase: drop to a very easy pace and breathe.", "Repeat the rounds, then finish with 2–3 minutes easy."],
        es: ["Ajusta la bici (sillín a la altura de la cadera) o el remo (pies bien sujetos).", "Pedalea o rema suave 2–3 minutos para entrar en calor.", "Fase fuerte: sube resistencia o ritmo hasta un RPE 7–8 sobre 10.", "Fase suave: baja a un ritmo muy fácil y respira.", "Repite las rondas y termina con 2–3 minutos suaves."],
        de: ["Stell das Rad ein (Sattel auf Hüfthöhe) oder das Rudergerät (Füße fest angeschnallt).", "2–3 Minuten locker treten oder rudern zum Aufwärmen.", "Harte Phase: Widerstand oder Tempo bis RPE 7–8 von 10 erhöhen.", "Lockere Phase: sehr leichtes Tempo, durchatmen.", "Runden wiederholen, zum Schluss 2–3 Minuten locker."]
      },
      cues: {
        en: ["Hard but repeatable: the last round should look like the first.", "RPE 7–8: you can only say a few words.", "Easier: fewer rounds or longer easy phases. Harder: more rounds. Both machines are low impact."],
        es: ["Fuerte pero repetible: la última ronda debe parecerse a la primera.", "RPE 7–8: solo puedes decir unas pocas palabras.", "Más fácil: menos rondas o fases suaves más largas. Más difícil: más rondas. Ambas máquinas son sin impacto."],
        de: ["Hart, aber wiederholbar: die letzte Runde sollte aussehen wie die erste.", "RPE 7–8: du kannst nur noch wenige Worte sagen.", "Leichter: weniger Runden oder längere lockere Phasen. Schwerer: mehr Runden. Beide Geräte sind gelenkschonend."]
      },
      errors: {
        en: ["Going all-out in the first rounds and fading: start at RPE 7.", "Rowing with the arms only: push with the legs first, then lean back, then pull.", "Skipping the easy phase: recovery is part of the interval."],
        es: ["Darlo todo en las primeras rondas y venirte abajo: empieza en RPE 7.", "Remar solo con los brazos: empuja primero con las piernas, luego inclínate atrás y después tira.", "Saltarte la fase suave: la recuperación es parte del intervalo."],
        de: ["In den ersten Runden alles geben und dann einbrechen: starte bei RPE 7.", "Nur mit den Armen rudern: erst Beine strecken, dann zurücklehnen, dann ziehen.", "Die lockere Phase auslassen: die Erholung gehört zum Intervall."]
      }
    },
    "Stiff-Legged_Dumbbell_Deadlift": {
      img: "Stiff-Legged_Dumbbell_Deadlift",
      name: T("Dumbbell Romanian deadlift", "Peso muerto rumano con mancuernas", "Rumänisches Kreuzheben mit Kurzhanteln"),
      muscles: T("Hamstrings, glutes, lower back", "Isquiotibiales, glúteos, zona lumbar", "Beinbeuger, Gesäß, unterer Rücken"),
      steps: {
        en: ["Stand tall with a dumbbell in each hand in front of your thighs.", "Soften the knees slightly and keep them there.", "Push your hips back and let the dumbbells slide down along your legs.", "Stop when you feel a strong stretch in the hamstrings, back still flat.", "Drive the hips forward to stand up and squeeze the glutes."],
        es: ["De pie, con una mancuerna en cada mano delante de los muslos.", "Flexiona un poco las rodillas y mantenlas así.", "Lleva la cadera atrás y deja que las mancuernas bajen pegadas a las piernas.", "Para cuando notes un estiramiento fuerte en los isquios, con la espalda aún plana.", "Empuja la cadera adelante para subir y aprieta los glúteos."],
        de: ["Steh aufrecht, in jeder Hand eine Kurzhantel vor den Oberschenkeln.", "Beug die Knie leicht und halte sie so.", "Schieb die Hüfte nach hinten und lass die Hanteln eng an den Beinen nach unten gleiten.", "Stopp, wenn du eine deutliche Dehnung hinten im Oberschenkel spürst und der Rücken noch gerade ist.", "Schieb die Hüfte nach vorne, um aufzustehen, und spann das Gesäß an."]
      },
      cues: {
        en: ["Hips back, like closing a car door with your bottom.", "Dumbbells close to the legs the whole time.", "Easier: lighter weights or a shorter range. Harder: heavier weights or the single-leg version."],
        es: ["Cadera atrás, como si cerraras la puerta del coche con el trasero.", "Mancuernas pegadas a las piernas todo el tiempo.", "Más fácil: menos peso o menos recorrido. Más difícil: más peso o versión a una pierna."],
        de: ["Hüfte nach hinten, als würdest du mit dem Po eine Autotür schließen.", "Hanteln die ganze Zeit nah an den Beinen.", "Leichter: weniger Gewicht oder kürzerer Bewegungsweg. Schwerer: mehr Gewicht oder einbeinige Variante."]
      },
      errors: {
        en: ["Rounding the back to reach lower: stop where your back stays flat.", "Turning it into a squat: the knees barely bend, the hips move back.", "Leaning back at the top: just stand tall."],
        es: ["Redondear la espalda para bajar más: para donde la espalda siga plana.", "Convertirlo en sentadilla: las rodillas apenas se doblan, la cadera va atrás.", "Echarte hacia atrás arriba: solo quédate erguido."],
        de: ["Rücken runden, um tiefer zu kommen: stopp dort, wo der Rücken gerade bleibt.", "Eine Kniebeuge daraus machen: die Knie beugen kaum, die Hüfte geht nach hinten.", "Oben nach hinten lehnen: einfach aufrecht stehen."]
      }
    },
    "Incline_Push-Up": {
      img: "Incline_Push-Up",
      name: T("Incline push-up", "Flexión inclinada", "Schräge Liegestütze"),
      muscles: T("Chest, triceps, shoulders, core", "Pecho, tríceps, hombros, core", "Brust, Trizeps, Schultern, Rumpf"),
      steps: {
        en: ["Place your hands on a bench or bar slightly wider than your shoulders.", "Walk your feet back until your body is one straight line.", "Brace your core and glutes.", "Lower your chest to the edge, elbows at about 45 degrees.", "Push away until the arms are straight."],
        es: ["Apoya las manos en un banco o barra, algo más abiertas que los hombros.", "Lleva los pies atrás hasta que el cuerpo forme una línea recta.", "Aprieta abdomen y glúteos.", "Baja el pecho hasta el borde, codos a unos 45 grados.", "Empuja hasta estirar los brazos."],
        de: ["Stütz die Hände etwas breiter als schulterbreit auf eine Bank oder Stange.", "Geh mit den Füßen zurück, bis dein Körper eine gerade Linie bildet.", "Spann Bauch und Gesäß an.", "Senk die Brust zur Kante, Ellbogen etwa 45 Grad vom Körper.", "Drück dich weg, bis die Arme gestreckt sind."]
      },
      cues: {
        en: ["Higher surface = easier, lower surface = harder.", "The body moves as one piece, like a plank.", "Easier: hands on a wall or kitchen counter. Harder: a lower bench or floor push-ups."],
        es: ["Superficie más alta = más fácil; más baja = más difícil.", "El cuerpo se mueve en bloque, como una plancha.", "Más fácil: manos en la pared o en la encimera. Más difícil: banco más bajo o flexiones en el suelo."],
        de: ["Höhere Auflage = leichter, niedrigere = schwerer.", "Der Körper bewegt sich als Einheit, wie beim Unterarmstütz.", "Leichter: Hände an der Wand oder Küchenarbeitsplatte. Schwerer: niedrigere Bank oder Liegestütze am Boden."]
      },
      errors: {
        en: ["Hips sagging: squeeze the glutes and brace the belly.", "Elbows flared to 90 degrees: tuck them to about 45.", "Half reps: bring the chest all the way to the edge."],
        es: ["Cadera que se hunde: aprieta glúteos y abdomen.", "Codos abiertos a 90 grados: acércalos a unos 45.", "Repeticiones a medias: lleva el pecho hasta el borde."],
        de: ["Hüfte hängt durch: Gesäß und Bauch anspannen.", "Ellbogen 90 Grad abgespreizt: auf etwa 45 Grad anlegen.", "Halbe Wiederholungen: Brust ganz bis zur Kante bringen."]
      }
    },
    "Pushups": {
      img: "Pushups",
      name: T("Push-up", "Flexión", "Liegestütz"),
      muscles: T("Chest, triceps, shoulders, core", "Pecho, tríceps, hombros, core", "Brust, Trizeps, Schultern, Rumpf"),
      steps: {
        en: ["Hands on the floor slightly wider than your shoulders.", "Legs straight, body in one line from head to heels.", "Brace your core and glutes.", "Lower until your chest is a fist above the floor, elbows at about 45 degrees.", "Push the floor away until the arms are straight."],
        es: ["Manos en el suelo, algo más abiertas que los hombros.", "Piernas estiradas, cuerpo en línea de la cabeza a los talones.", "Aprieta abdomen y glúteos.", "Baja hasta que el pecho quede a un puño del suelo, codos a unos 45 grados.", "Empuja el suelo hasta estirar los brazos."],
        de: ["Hände etwas breiter als schulterbreit auf dem Boden.", "Beine gestreckt, Körper in einer Linie vom Kopf bis zu den Fersen.", "Bauch und Gesäß anspannen.", "Senk dich ab, bis die Brust eine Faustbreite über dem Boden ist, Ellbogen etwa 45 Grad.", "Drück den Boden weg, bis die Arme gestreckt sind."]
      },
      cues: {
        en: ["Look at the floor slightly ahead of your hands.", "Spread the fingers and grip the floor.", "Easier: incline push-up on a bench. Harder: feet elevated or a 3-second descent."],
        es: ["Mira al suelo un poco por delante de las manos.", "Abre los dedos y agarra el suelo.", "Más fácil: flexión inclinada en un banco. Más difícil: pies elevados o bajada de 3 segundos."],
        de: ["Blick auf den Boden etwas vor den Händen.", "Finger spreizen und den Boden greifen.", "Leichter: schräge Liegestütze an einer Bank. Schwerer: Füße erhöht oder 3 Sekunden absenken."]
      },
      errors: {
        en: ["Hips sagging or piking up: keep the body in one line.", "Head dropping first: chest and head move together.", "Elbows flared out to the sides: tuck them to about 45 degrees."],
        es: ["Cadera que se hunde o se eleva: mantén el cuerpo en línea.", "La cabeza baja primero: pecho y cabeza se mueven juntos.", "Codos muy abiertos: acércalos a unos 45 grados."],
        de: ["Hüfte hängt durch oder geht hoch: Körper in einer Linie halten.", "Der Kopf kommt zuerst nach unten: Brust und Kopf bewegen sich gemeinsam.", "Ellbogen weit abgespreizt: auf etwa 45 Grad anlegen."]
      }
    },
    "Wide-Grip_Lat_Pulldown": {
      img: "Wide-Grip_Lat_Pulldown",
      name: T("Lat pulldown", "Jalón al pecho", "Latzug"),
      muscles: T("Lats, upper back, biceps", "Dorsales, espalda alta, bíceps", "Latissimus, oberer Rücken, Bizeps"),
      steps: {
        en: ["Adjust the knee pad so your thighs are locked in.", "Grip the bar a little wider than your shoulders.", "Lean back slightly and lift the chest.", "Pull the bar to your upper chest, driving the elbows down.", "Let the bar rise under control until your arms are straight."],
        es: ["Ajusta el rodillo para que los muslos queden fijos.", "Agarra la barra un poco más abierta que los hombros.", "Inclínate ligeramente atrás y saca pecho.", "Lleva la barra a la parte alta del pecho bajando los codos.", "Deja subir la barra con control hasta estirar los brazos."],
        de: ["Stell das Kniepolster so ein, dass die Oberschenkel fixiert sind.", "Greif die Stange etwas breiter als schulterbreit.", "Lehn dich leicht zurück und heb die Brust.", "Zieh die Stange zur oberen Brust, Ellbogen nach unten führen.", "Lass die Stange kontrolliert nach oben, bis die Arme gestreckt sind."]
      },
      cues: {
        en: ["Think: elbows to your back pockets.", "Shoulders down, away from the ears, before you pull.", "Easier: lighter weight or a band pulldown at home. Harder: heavier weight or band-assisted pull-ups."],
        es: ["Piensa en llevar los codos a los bolsillos traseros.", "Hombros abajo, lejos de las orejas, antes de tirar.", "Más fácil: menos peso o jalón con banda en casa. Más difícil: más peso o dominadas asistidas con banda."],
        de: ["Denk: Ellbogen in die Gesäßtaschen.", "Schultern vor dem Ziehen nach unten, weg von den Ohren.", "Leichter: weniger Gewicht oder Latzug mit Band zu Hause. Schwerer: mehr Gewicht oder Klimmzüge mit Band."]
      },
      errors: {
        en: ["Pulling behind the neck: always pull to the front of the chest.", "Swinging the torso back: reduce the weight.", "Letting the bar fly up: control the way up for 2 seconds."],
        es: ["Tirar por detrás de la nuca: siempre al frente, hacia el pecho.", "Balancear el torso hacia atrás: baja el peso.", "Dejar que la barra suba de golpe: controla la subida 2 segundos."],
        de: ["Hinter den Nacken ziehen: immer vor die Brust.", "Mit dem Oberkörper Schwung holen: Gewicht reduzieren.", "Stange hochschnellen lassen: 2 Sekunden kontrolliert nach oben."]
      }
    },
    "Dead_Bug": {
      img: "Dead_Bug",
      name: T("Dead bug", "Dead bug (bicho muerto)", "Dead Bug"),
      muscles: T("Deep abs, core", "Abdomen profundo, core", "Tiefe Bauchmuskeln, Rumpf"),
      steps: {
        en: ["Lie on your back, arms pointing to the ceiling.", "Lift your legs with the knees bent at 90 degrees over your hips.", "Press your lower back gently into the floor.", "Slowly extend one arm and the opposite leg toward the floor.", "Return and switch sides, breathing out as you extend."],
        es: ["Túmbate boca arriba con los brazos apuntando al techo.", "Eleva las piernas con las rodillas a 90 grados sobre la cadera.", "Presiona suavemente la zona lumbar contra el suelo.", "Estira despacio un brazo y la pierna contraria hacia el suelo.", "Vuelve y cambia de lado, soltando el aire al estirar."],
        de: ["Leg dich auf den Rücken, Arme zur Decke gestreckt.", "Heb die Beine an, Knie im 90-Grad-Winkel über der Hüfte.", "Drück den unteren Rücken sanft in den Boden.", "Streck langsam einen Arm und das gegenüberliegende Bein Richtung Boden.", "Zurück und Seite wechseln, beim Strecken ausatmen."]
      },
      cues: {
        en: ["The lower back stays in contact with the floor.", "Slow is better: 2–3 seconds per rep.", "Easier: move only the legs. Harder: hold a light dumbbell in your hands."],
        es: ["La zona lumbar no se despega del suelo.", "Lento es mejor: 2–3 segundos por repetición.", "Más fácil: mueve solo las piernas. Más difícil: sujeta una mancuerna ligera."],
        de: ["Der untere Rücken bleibt am Boden.", "Langsam ist besser: 2–3 Sekunden pro Wiederholung.", "Leichter: nur die Beine bewegen. Schwerer: eine leichte Kurzhantel in den Händen halten."]
      },
      errors: {
        en: ["Arching the lower back: make the movement smaller.", "Holding your breath: breathe out on every extension.", "Rushing: control matters more than reps."],
        es: ["Arquear la zona lumbar: haz el movimiento más corto.", "Aguantar la respiración: suelta el aire en cada extensión.", "Ir con prisa: importa más el control que las repeticiones."],
        de: ["Hohlkreuz: mach die Bewegung kleiner.", "Luft anhalten: bei jeder Streckung ausatmen.", "Hetzen: Kontrolle zählt mehr als Wiederholungen."]
      }
    },
    "Dumbbell_Step_Ups": {
      img: "Dumbbell_Step_Ups",
      name: T("Dumbbell step-up", "Subida al cajón con mancuernas", "Step-up mit Kurzhanteln"),
      muscles: T("Quads, glutes", "Cuádriceps, glúteos", "Quadrizeps, Gesäß"),
      steps: {
        en: ["Stand in front of a stable box or bench at knee height or lower.", "Hold a dumbbell in each hand at your sides.", "Place your whole foot on the box.", "Push through that foot to stand up on the box without pushing off the back leg.", "Step down slowly with the other leg and repeat on the same side."],
        es: ["Colócate delante de un cajón o banco estable a la altura de la rodilla o más bajo.", "Sujeta una mancuerna en cada mano a los lados.", "Apoya todo el pie en el cajón.", "Empuja con ese pie para subir sin impulsarte con la pierna de atrás.", "Baja despacio con la otra pierna y repite del mismo lado."],
        de: ["Stell dich vor eine stabile Box oder Bank, höchstens kniehoch.", "Halte seitlich in jeder Hand eine Kurzhantel.", "Setz den ganzen Fuß auf die Box.", "Drück dich über diesen Fuß hoch, ohne mit dem hinteren Bein abzudrücken.", "Steig mit dem anderen Bein langsam ab und wiederhole auf derselben Seite."]
      },
      cues: {
        en: ["The top leg does the work.", "Knee in line with the toes.", "Easier: a lower step or no weights. Harder: a higher box or heavier dumbbells."],
        es: ["La pierna de arriba hace el trabajo.", "Rodilla alineada con las puntas.", "Más fácil: escalón más bajo o sin peso. Más difícil: cajón más alto o mancuernas más pesadas."],
        de: ["Das obere Bein arbeitet.", "Knie in einer Linie mit den Zehen.", "Leichter: niedrigere Stufe oder ohne Gewicht. Schwerer: höhere Box oder schwerere Hanteln."]
      },
      errors: {
        en: ["Pushing off the floor leg: keep it relaxed.", "Box too high: at the start the hip should not be lower than the knee.", "Dropping down fast: lower yourself in 2 seconds."],
        es: ["Impulsarte con la pierna del suelo: mantenla relajada.", "Cajón demasiado alto: al empezar, la cadera no debe quedar por debajo de la rodilla.", "Bajar de golpe: baja en 2 segundos."],
        de: ["Mit dem Standbein abdrücken: halte es locker.", "Box zu hoch: am Anfang sollte die Hüfte nicht tiefer als das Knie sein.", "Schnell heruntersteigen: in 2 Sekunden absteigen."]
      }
    },
    "Dumbbell_Bench_Press": {
      img: "Dumbbell_Bench_Press",
      name: T("Dumbbell bench press", "Press de banca con mancuernas", "Kurzhantel-Bankdrücken"),
      muscles: T("Chest, triceps, front shoulders", "Pecho, tríceps, hombro anterior", "Brust, Trizeps, vordere Schulter"),
      steps: {
        en: ["Sit on the bench with the dumbbells on your thighs, then lie back bringing them to your chest.", "Feet flat on the floor, shoulder blades pulled back and down.", "Press the dumbbells up over your chest until the arms are straight.", "Lower them slowly to the sides of your chest, elbows at about 45 degrees.", "To finish, bring them to your chest and sit up with them on your thighs."],
        es: ["Siéntate en el banco con las mancuernas sobre los muslos y túmbate llevándolas al pecho.", "Pies apoyados en el suelo, omóplatos atrás y abajo.", "Empuja las mancuernas sobre el pecho hasta estirar los brazos.", "Bájalas despacio a los lados del pecho, codos a unos 45 grados.", "Al terminar, llévalas al pecho y siéntate con ellas sobre los muslos."],
        de: ["Setz dich mit den Hanteln auf den Oberschenkeln auf die Bank und leg dich zurück, die Hanteln an der Brust.", "Füße flach am Boden, Schulterblätter nach hinten unten.", "Drück die Hanteln über die Brust, bis die Arme gestreckt sind.", "Senk sie langsam seitlich neben die Brust, Ellbogen etwa 45 Grad.", "Zum Schluss Hanteln zur Brust holen und mit ihnen auf den Oberschenkeln aufsetzen."]
      },
      cues: {
        en: ["Wrists straight, stacked over the elbows.", "2 seconds down under control, press up with intent.", "Easier: floor press or push-ups. Harder: heavier dumbbells or a pause at the bottom."],
        es: ["Muñecas rectas, sobre los codos.", "2 segundos de bajada controlada y empuja con decisión.", "Más fácil: press en el suelo o flexiones. Más difícil: mancuernas más pesadas o pausa abajo."],
        de: ["Handgelenke gerade, über den Ellbogen.", "2 Sekunden kontrolliert ab, entschlossen hochdrücken.", "Leichter: Bodendrücken oder Liegestütze. Schwerer: schwerere Hanteln oder Pause unten."]
      },
      errors: {
        en: ["Elbows flared to 90 degrees: tuck them a little.", "Hips lifting off the bench: keep the glutes down.", "Dropping the dumbbells to the floor from the top: bring them to your chest first."],
        es: ["Codos abiertos a 90 grados: ciérralos un poco.", "Levantar la cadera del banco: glúteos apoyados.", "Soltar las mancuernas al suelo desde arriba: primero llévalas al pecho."],
        de: ["Ellbogen 90 Grad abgespreizt: etwas anlegen.", "Hüfte hebt von der Bank ab: Gesäß bleibt unten.", "Hanteln von oben auf den Boden fallen lassen: erst zur Brust holen."]
      }
    },
    "Bent_Over_Two-Dumbbell_Row": {
      img: "Bent_Over_Two-Dumbbell_Row",
      name: T("Bent-over dumbbell row", "Remo inclinado con mancuernas", "Vorgebeugtes Kurzhantelrudern"),
      muscles: T("Mid back, lats, rear shoulders", "Espalda media, dorsales, hombro posterior", "Mittlerer Rücken, Latissimus, hintere Schulter"),
      steps: {
        en: ["Hold a dumbbell in each hand, feet hip-width apart.", "Soften the knees and hinge forward until the torso is at about 45 degrees.", "Let the arms hang straight, back flat.", "Row both dumbbells toward your lower ribs.", "Lower under control without standing up."],
        es: ["Sujeta una mancuerna en cada mano, pies a la anchura de la cadera.", "Flexiona un poco las rodillas e inclínate hasta que el torso quede a unos 45 grados.", "Brazos colgando rectos, espalda plana.", "Tira de ambas mancuernas hacia las costillas bajas.", "Baja con control sin incorporarte."],
        de: ["Halte in jeder Hand eine Kurzhantel, Füße hüftbreit.", "Knie leicht beugen und nach vorne neigen, bis der Oberkörper etwa 45 Grad hat.", "Arme hängen gestreckt, Rücken gerade.", "Zieh beide Hanteln zu den unteren Rippen.", "Kontrolliert ablassen, ohne dich aufzurichten."]
      },
      cues: {
        en: ["The torso angle stays the same on every rep.", "Squeeze the shoulder blades together at the top.", "Easier: chest-supported row on an incline bench. Harder: heavier dumbbells or a pause at the top."],
        es: ["El ángulo del torso no cambia en ninguna repetición.", "Junta los omóplatos arriba.", "Más fácil: remo con el pecho apoyado en un banco inclinado. Más difícil: más peso o pausa arriba."],
        de: ["Der Oberkörperwinkel bleibt bei jeder Wiederholung gleich.", "Oben die Schulterblätter zusammenziehen.", "Leichter: Rudern mit Brust auf einer Schrägbank. Schwerer: schwerere Hanteln oder Pause oben."]
      },
      errors: {
        en: ["Rounding the lower back: hinge less deep or use the chest-supported version.", "Using momentum from the legs: lighter weight.", "Standing up more with each rep: hold the position."],
        es: ["Redondear la zona lumbar: inclínate menos o usa la versión con el pecho apoyado.", "Usar impulso de las piernas: menos peso.", "Incorporarte un poco más en cada repetición: mantén la posición."],
        de: ["Runder unterer Rücken: weniger tief neigen oder die Variante mit Brustauflage nutzen.", "Schwung aus den Beinen: weniger Gewicht.", "Mit jeder Wiederholung mehr aufrichten: Position halten."]
      }
    },
    "Farmers_Walk": {
      img: "Farmers_Walk",
      name: T("Farmer's walk", "Paseo del granjero", "Farmer's Walk"),
      muscles: T("Grip, core, traps, legs", "Agarre, core, trapecios, piernas", "Griffkraft, Rumpf, Trapez, Beine"),
      steps: {
        en: ["Place two heavy dumbbells or kettlebells beside your feet.", "Squat down with a flat back and pick them up.", "Stand tall, shoulders down and back.", "Walk with short, controlled steps for the set distance.", "Squat down to put the weights back on the floor."],
        es: ["Coloca dos mancuernas o pesas rusas pesadas junto a los pies.", "Agáchate con la espalda plana y levántalas.", "Quédate erguido, hombros abajo y atrás.", "Camina con pasos cortos y controlados la distancia indicada.", "Agáchate para dejar los pesos en el suelo."],
        de: ["Stell zwei schwere Kurzhanteln oder Kettlebells neben deine Füße.", "Geh mit geradem Rücken in die Hocke und heb sie auf.", "Steh aufrecht, Schultern nach unten und hinten.", "Geh mit kurzen, kontrollierten Schritten die vorgegebene Strecke.", "Geh in die Hocke, um die Gewichte abzustellen."]
      },
      cues: {
        en: ["Walk tall, as if a string pulls your head up.", "Grip the handles hard.", "Easier: lighter weights or a shorter distance. Harder: heavier weights or a one-arm carry."],
        es: ["Camina alto, como si un hilo tirara de tu cabeza hacia arriba.", "Aprieta fuerte las asas.", "Más fácil: menos peso o menos distancia. Más difícil: más peso o llevarlo con un solo brazo."],
        de: ["Aufrecht gehen, als würde ein Faden deinen Kopf nach oben ziehen.", "Griffe fest umschließen.", "Leichter: weniger Gewicht oder kürzere Strecke. Schwerer: mehr Gewicht oder einarmig tragen."]
      },
      errors: {
        en: ["Leaning to one side or forward: lighter weights.", "Picking the weights up with a rounded back: squat down to them.", "Long, fast strides: short steps keep you stable."],
        es: ["Inclinarte hacia un lado o hacia delante: menos peso.", "Levantar los pesos con la espalda redondeada: agáchate hasta ellos.", "Zancadas largas y rápidas: los pasos cortos te dan estabilidad."],
        de: ["Zur Seite oder nach vorne lehnen: weniger Gewicht.", "Gewichte mit rundem Rücken aufheben: in die Hocke gehen.", "Lange, schnelle Schritte: kurze Schritte geben Stabilität."]
      }
    },
    "Plank": {
      img: "Plank",
      name: T("Plank", "Plancha", "Unterarmstütz"),
      muscles: T("Abs, core, shoulders", "Abdomen, core, hombros", "Bauch, Rumpf, Schultern"),
      steps: {
        en: ["Place your forearms on the floor, elbows under the shoulders.", "Step your feet back, legs straight.", "Squeeze your glutes and brace your belly.", "Hold one straight line from head to heels.", "Breathe calmly the whole time."],
        es: ["Apoya los antebrazos en el suelo, codos bajo los hombros.", "Lleva los pies atrás con las piernas estiradas.", "Aprieta glúteos y abdomen.", "Mantén una línea recta de la cabeza a los talones.", "Respira tranquilo todo el tiempo."],
        de: ["Unterarme auf den Boden, Ellbogen unter den Schultern.", "Füße nach hinten setzen, Beine gestreckt.", "Gesäß anspannen und den Bauch fest machen.", "Halte eine gerade Linie vom Kopf bis zu den Fersen.", "Die ganze Zeit ruhig atmen."]
      },
      cues: {
        en: ["Push the floor away with your forearms.", "Quality over time: stop when the hips drop.", "Easier: knees on the floor. Harder: lift one foot or add 10 s."],
        es: ["Empuja el suelo con los antebrazos.", "Calidad antes que tiempo: para cuando caiga la cadera.", "Más fácil: rodillas en el suelo. Más difícil: levanta un pie o suma 10 s."],
        de: ["Drück den Boden mit den Unterarmen weg.", "Qualität vor Zeit: aufhören, wenn die Hüfte absinkt.", "Leichter: Knie am Boden. Schwerer: einen Fuß anheben oder 10 s mehr."]
      },
      errors: {
        en: ["Hips sagging: squeeze the glutes harder or shorten the hold.", "Hips too high: lower them into line.", "Holding your breath: keep breathing."],
        es: ["Cadera hundida: aprieta más los glúteos o acorta el tiempo.", "Cadera demasiado alta: bájala hasta la línea.", "Aguantar la respiración: sigue respirando."],
        de: ["Hüfte hängt durch: Gesäß fester anspannen oder kürzer halten.", "Hüfte zu hoch: in die Linie absenken.", "Luft anhalten: weiteratmen."]
      }
    },
    "Side_Bridge": {
      img: "Side_Bridge",
      name: T("Side plank", "Plancha lateral", "Seitstütz"),
      muscles: T("Obliques, core, hips", "Oblicuos, core, cadera", "Seitliche Bauchmuskeln, Rumpf, Hüfte"),
      steps: {
        en: ["Lie on your side, elbow under the shoulder.", "Stack your feet or place the top foot in front.", "Lift your hips until your body is a straight line.", "Hold, keeping the hips forward and up.", "Lower with control and switch sides."],
        es: ["Túmbate de lado con el codo bajo el hombro.", "Pies uno sobre otro o el de arriba por delante.", "Eleva la cadera hasta que el cuerpo forme una línea recta.", "Aguanta con la cadera adelante y arriba.", "Baja con control y cambia de lado."],
        de: ["Leg dich auf die Seite, Ellbogen unter der Schulter.", "Füße übereinander oder den oberen Fuß davor.", "Heb die Hüfte, bis dein Körper eine gerade Linie bildet.", "Halten, Hüfte nach vorne und oben.", "Kontrolliert ablegen und Seite wechseln."]
      },
      cues: {
        en: ["Push the floor away with your elbow.", "Head in line with the spine.", "Easier: bottom knee on the floor. Harder: lift the top leg."],
        es: ["Empuja el suelo con el codo.", "Cabeza alineada con la columna.", "Más fácil: rodilla de abajo en el suelo. Más difícil: eleva la pierna de arriba."],
        de: ["Drück den Boden mit dem Ellbogen weg.", "Kopf in Verlängerung der Wirbelsäule.", "Leichter: unteres Knie am Boden. Schwerer: oberes Bein anheben."]
      },
      errors: {
        en: ["Hips dropping toward the floor: shorten the hold.", "Rolling forward or back: stack shoulders and hips.", "Shoulder sinking toward the ear: push away from the floor."],
        es: ["Cadera que cae al suelo: acorta el tiempo.", "Rotar hacia delante o atrás: hombros y caderas uno sobre otro.", "Hombro hundido hacia la oreja: empuja el suelo."],
        de: ["Hüfte sinkt zum Boden: kürzer halten.", "Nach vorne oder hinten kippen: Schultern und Hüften übereinander.", "Schulter sinkt Richtung Ohr: vom Boden wegdrücken."]
      }
    },
    "Dumbbell_Rear_Lunge": {
      img: "Dumbbell_Rear_Lunge",
      name: T("Dumbbell reverse lunge", "Zancada atrás con mancuernas", "Ausfallschritt rückwärts mit Kurzhanteln"),
      muscles: T("Quads, glutes, adductors", "Cuádriceps, glúteos, aductores", "Quadrizeps, Gesäß, Adduktoren"),
      steps: {
        en: ["Stand tall with a dumbbell in each hand at your sides.", "Take a long step back with one leg.", "Lower until the back knee is close to the floor, front shin roughly vertical.", "Push through the front foot to return to standing.", "Alternate legs or finish all reps on one side."],
        es: ["De pie, con una mancuerna en cada mano a los lados.", "Da un paso largo hacia atrás con una pierna.", "Baja hasta que la rodilla trasera quede cerca del suelo, espinilla delantera casi vertical.", "Empuja con el pie delantero para volver a la posición inicial.", "Alterna piernas o completa todas las repeticiones de un lado."],
        de: ["Steh aufrecht, seitlich in jeder Hand eine Kurzhantel.", "Mach mit einem Bein einen großen Schritt nach hinten.", "Senk dich ab, bis das hintere Knie fast den Boden berührt, vorderes Schienbein ungefähr senkrecht.", "Drück dich über den vorderen Fuß zurück in den Stand.", "Beine abwechseln oder alle Wiederholungen einer Seite am Stück."]
      },
      cues: {
        en: ["Most of the weight stays on the front foot.", "Torso tall, core braced.", "Easier: no weights or hold a support. Harder: heavier dumbbells or step back from a low step."],
        es: ["La mayor parte del peso queda en el pie delantero.", "Torso erguido, abdomen firme.", "Más fácil: sin peso o con un apoyo. Más difícil: más peso o zancada atrás desde un escalón bajo."],
        de: ["Das meiste Gewicht bleibt auf dem vorderen Fuß.", "Oberkörper aufrecht, Bauch fest.", "Leichter: ohne Gewicht oder mit Halt. Schwerer: schwerere Hanteln oder von einer niedrigen Stufe nach hinten."]
      },
      errors: {
        en: ["Stepping back too short, so the front knee shoots forward: take a longer step.", "Knee crashing into the floor: control the descent.", "Feet on one line like a tightrope: keep them hip-width apart."],
        es: ["Paso atrás demasiado corto y la rodilla delantera se va muy adelante: da un paso más largo.", "Golpear el suelo con la rodilla: controla la bajada.", "Pies en la misma línea como en una cuerda floja: sepáralos a la anchura de la cadera."],
        de: ["Zu kurzer Schritt, das vordere Knie schiebt weit nach vorne: größeren Schritt machen.", "Knie knallt auf den Boden: kontrolliert absenken.", "Füße auf einer Linie wie auf einem Seil: hüftbreit lassen."]
      }
    },
    "Standing_Dumbbell_Press": {
      img: "Standing_Dumbbell_Press",
      name: T("Standing dumbbell shoulder press", "Press de hombros de pie con mancuernas", "Schulterdrücken stehend mit Kurzhanteln"),
      muscles: T("Shoulders, triceps, core", "Hombros, tríceps, core", "Schultern, Trizeps, Rumpf"),
      steps: {
        en: ["Stand with feet hip-width apart, dumbbells at shoulder height.", "Palms facing forward or toward each other, elbows slightly in front of the body.", "Brace your core and squeeze your glutes.", "Press the dumbbells overhead until the arms are straight.", "Lower slowly back to shoulder height."],
        es: ["De pie, pies a la anchura de la cadera, mancuernas a la altura de los hombros.", "Palmas al frente o enfrentadas, codos un poco por delante del cuerpo.", "Aprieta abdomen y glúteos.", "Empuja las mancuernas por encima de la cabeza hasta estirar los brazos.", "Baja despacio hasta los hombros."],
        de: ["Steh hüftbreit, Kurzhanteln auf Schulterhöhe.", "Handflächen nach vorne oder zueinander, Ellbogen etwas vor dem Körper.", "Bauch und Gesäß anspannen.", "Drück die Hanteln über den Kopf, bis die Arme gestreckt sind.", "Langsam zurück auf Schulterhöhe."]
      },
      cues: {
        en: ["Ribs down: do not arch the lower back.", "At the top the upper arms are next to the ears.", "Easier: seated press with back support. Harder: heavier dumbbells or one arm at a time."],
        es: ["Costillas abajo: no arquees la zona lumbar.", "Arriba, los brazos quedan junto a las orejas.", "Más fácil: press sentado con respaldo. Más difícil: más peso o a un brazo."],
        de: ["Rippen unten: kein Hohlkreuz.", "Oben sind die Oberarme neben den Ohren.", "Leichter: sitzend mit Rückenlehne. Schwerer: schwerere Hanteln oder einarmig."]
      },
      errors: {
        en: ["Leaning back to push the weight up: lighter dumbbells and tight glutes.", "Bouncing with the legs: this is a strict press.", "Shoulder pain at the top: reduce the range and tell Isaac."],
        es: ["Echarte atrás para subir el peso: mancuernas más ligeras y glúteos apretados.", "Rebotar con las piernas: es un press estricto.", "Dolor de hombro arriba: reduce el recorrido y avísale a Isaac."],
        de: ["Nach hinten lehnen, um das Gewicht hochzubringen: leichtere Hanteln und Gesäß fest.", "Schwung aus den Beinen: das ist ein strenges Drücken.", "Schulterschmerz oben: Bewegungsweg verkürzen und Isaac Bescheid geben."]
      }
    },
    "Single_Leg_Glute_Bridge": {
      img: "Single_Leg_Glute_Bridge",
      name: T("Single-leg glute bridge", "Puente de glúteo a una pierna", "Einbeinige Glute Bridge"),
      muscles: T("Glutes, hamstrings, core", "Glúteos, isquiotibiales, core", "Gesäß, Beinbeuger, Rumpf"),
      steps: {
        en: ["Lie on your back, knees bent, feet flat near your glutes.", "Lift one leg, bent or straight.", "Press through the heel of the foot on the floor and lift your hips.", "Stop when shoulders, hips and knee form a line; squeeze for 1 second.", "Lower slowly and repeat before switching sides."],
        es: ["Túmbate boca arriba, rodillas flexionadas, pies cerca de los glúteos.", "Eleva una pierna, flexionada o estirada.", "Empuja con el talón del pie apoyado y sube la cadera.", "Para cuando hombros, cadera y rodilla formen una línea; aprieta 1 segundo.", "Baja despacio y repite antes de cambiar de lado."],
        de: ["Leg dich auf den Rücken, Knie gebeugt, Füße nah am Gesäß.", "Heb ein Bein an, gebeugt oder gestreckt.", "Drück über die Ferse des Standbeins und heb die Hüfte.", "Stopp, wenn Schultern, Hüfte und Knie eine Linie bilden; 1 Sekunde anspannen.", "Langsam ablassen und wiederholen, dann Seite wechseln."]
      },
      cues: {
        en: ["Hips stay level; do not let one side drop.", "Feel it in the glute, not in the lower back.", "Easier: two-leg bridge. Harder: shoulders on a bench or a dumbbell on the hip."],
        es: ["Cadera nivelada, que no caiga un lado.", "Debes notarlo en el glúteo, no en la zona lumbar.", "Más fácil: puente con las dos piernas. Más difícil: hombros en un banco o mancuerna sobre la cadera."],
        de: ["Hüfte bleibt waagerecht, keine Seite sackt ab.", "Du spürst es im Gesäß, nicht im unteren Rücken.", "Leichter: beidbeinige Bridge. Schwerer: Schultern auf einer Bank oder Hantel auf der Hüfte."]
      },
      errors: {
        en: ["Arching the lower back at the top: stop at a straight line and squeeze the glute.", "Pushing through the toes: press through the heel.", "Cramping hamstring: bring the foot a little closer to your glutes."],
        es: ["Arquear la zona lumbar arriba: para en la línea recta y aprieta el glúteo.", "Empujar con las puntas: empuja con el talón.", "Calambre en el isquio: acerca un poco el pie a los glúteos."],
        de: ["Hohlkreuz oben: an der geraden Linie stoppen und das Gesäß anspannen.", "Über die Zehen drücken: über die Ferse drücken.", "Krampf im Beinbeuger: Fuß etwas näher ans Gesäß."]
      }
    },
    "easy_cardio": {
      img: null,
      name: T("Easy cardio (brisk walk, bike or easy jog)", "Cardio suave (caminar rápido, bici o trote suave)", "Lockeres Cardio (zügiges Gehen, Rad oder lockeres Joggen)"),
      muscles: CARDIO_M,
      steps: {
        en: ["Choose one: brisk walk (ideally with some hills), bike or easy jog.", "Start with 5 minutes very easy.", "Settle into RPE 4–5 of 10: breathing faster, but you can talk in full sentences.", "Keep that pace steady for the prescribed time.", "Finish with 5 minutes easy and a short calf and hip stretch."],
        es: ["Elige una: caminar rápido (mejor con alguna cuesta), bici o trote suave.", "Empieza con 5 minutos muy suaves.", "Asienta el ritmo en RPE 4–5 sobre 10: respiras más rápido, pero puedes hablar con frases completas.", "Mantén ese ritmo constante el tiempo indicado.", "Termina con 5 minutos suaves y un estiramiento corto de gemelos y cadera."],
        de: ["Wähle eins: zügiges Gehen (gern mit Steigungen), Radfahren oder lockeres Joggen.", "Beginne mit 5 Minuten sehr locker.", "Finde dein Tempo bei RPE 4–5 von 10: du atmest schneller, kannst aber ganze Sätze sprechen.", "Halte dieses Tempo gleichmäßig für die vorgegebene Zeit.", "Ende mit 5 Minuten locker und einer kurzen Dehnung für Waden und Hüfte."]
      },
      cues: {
        en: ["Talk test: if you cannot speak in sentences, slow down.", "Consistent and easy beats fast and rare.", "No impact: bike, elliptical or incline treadmill walk. Harder: more hills or a longer session, not a faster pace."],
        es: ["Prueba del habla: si no puedes hablar con frases, baja el ritmo.", "Constante y suave es mejor que rápido y de vez en cuando.", "Sin impacto: bici, elíptica o caminar en cinta inclinada. Más difícil: más cuestas o más tiempo, no más velocidad."],
        de: ["Sprechtest: wenn du keine Sätze mehr sprechen kannst, langsamer werden.", "Regelmäßig und locker schlägt schnell und selten.", "Gelenkschonend: Rad, Crosstrainer oder Gehen auf dem Laufband mit Steigung. Schwerer: mehr Steigung oder länger, nicht schneller."]
      },
      errors: {
        en: ["Turning every session into a hard workout: keep it easy so you recover for the strength days.", "Jogging when walking would hurt less: if your joints complain, walk or bike.", "Poor footwear: use comfortable, cushioned shoes."],
        es: ["Convertir cada sesión en un entreno duro: mantenla suave para recuperarte para los días de fuerza.", "Trotar cuando caminar molestaría menos: si las articulaciones se quejan, camina o pedalea.", "Calzado inadecuado: usa calzado deportivo cómodo y con amortiguación."],
        de: ["Jede Einheit zum harten Training machen: bleib locker, damit du dich für die Krafttage erholst.", "Joggen, obwohl Gehen weniger wehtun würde: wenn die Gelenke meckern, geh oder fahr Rad.", "Ungeeignete Schuhe: trag bequeme Schuhe mit Dämpfung."]
      }
    },
    "run_walk_intervals": {
      img: null,
      name: T("Run-walk intervals", "Intervalos trote-caminata", "Lauf-Geh-Intervalle"),
      muscles: CARDIO_M,
      steps: {
        en: ["Warm up with 5–8 minutes of brisk walking.", "Jog phase: easy-to-moderate jog at RPE 6–7 of 10, short phrases only.", "Walk phase: walk briskly at RPE 3 until your breathing settles.", "Repeat for the prescribed rounds.", "Cool down with 5 minutes of easy walking."],
        es: ["Calienta con 5–8 minutos de caminata rápida.", "Fase de trote: ritmo suave a moderado, RPE 6–7 sobre 10, solo frases cortas.", "Fase de caminata: camina rápido a RPE 3 hasta que se calme la respiración.", "Repite las rondas indicadas.", "Vuelve a la calma con 5 minutos caminando suave."],
        de: ["Wärm dich mit 5–8 Minuten zügigem Gehen auf.", "Joggingphase: lockeres bis mittleres Tempo bei RPE 6–7 von 10, nur kurze Sätze möglich.", "Gehphase: zügig gehen bei RPE 3, bis sich die Atmung beruhigt.", "Wiederhole die vorgegebenen Runden.", "Cool-down mit 5 Minuten lockerem Gehen."]
      },
      cues: {
        en: ["Short, quick steps, landing under your body.", "Jog slowly enough that every round feels the same.", "Easier: fast uphill walking instead of jogging. Harder: one extra round. No impact: same times on a bike or elliptical."],
        es: ["Pasos cortos y rápidos, apoyando bajo el cuerpo.", "Trota lo bastante lento para que todas las rondas se sientan igual.", "Más fácil: caminar rápido en cuesta en lugar de trotar. Más difícil: una ronda más. Sin impacto: los mismos tiempos en bici o elíptica."],
        de: ["Kurze, schnelle Schritte, Landung unter dem Körper.", "Jogge so langsam, dass sich jede Runde gleich anfühlt.", "Leichter: zügig bergauf gehen statt joggen. Schwerer: eine Runde mehr. Gelenkschonend: gleiche Zeiten auf Rad oder Crosstrainer."]
      },
      errors: {
        en: ["Starting too fast: the first round should feel easy.", "Long strides landing on the heel far in front of you: shorten them.", "Ignoring pain: sharp pain in the shins, knees or feet means stop and walk home."],
        es: ["Salir demasiado rápido: la primera ronda debe sentirse fácil.", "Zancadas largas que caen con el talón muy por delante: acórtalas.", "Ignorar el dolor: un dolor agudo en espinillas, rodillas o pies significa parar y volver caminando."],
        de: ["Zu schnell starten: die erste Runde sollte sich leicht anfühlen.", "Lange Schritte mit Fersenlandung weit vor dem Körper: verkürzen.", "Schmerzen ignorieren: stechender Schmerz in Schienbein, Knie oder Fuß heißt aufhören und nach Hause gehen."]
      }
    },
    "running_intervals": {
      img: null,
      name: T("Running intervals", "Intervalos de carrera", "Laufintervalle"),
      muscles: CARDIO_M,
      steps: {
        en: ["Warm up with 5 minutes of brisk walking and 3 minutes of very easy jogging.", "Run phase: steady, comfortably hard pace at RPE 7–8 of 10.", "Recovery: walk until you can breathe through your nose again.", "Repeat the prescribed rounds at the same pace each time.", "Cool down with 5 minutes of walking."],
        es: ["Calienta con 5 minutos de caminata rápida y 3 minutos de trote muy suave.", "Fase de carrera: ritmo constante, exigente pero controlado, RPE 7–8 sobre 10.", "Recuperación: camina hasta que puedas volver a respirar por la nariz.", "Repite las rondas indicadas con el mismo ritmo en cada una.", "Vuelve a la calma con 5 minutos caminando."],
        de: ["Wärm dich mit 5 Minuten zügigem Gehen und 3 Minuten sehr lockerem Joggen auf.", "Laufphase: gleichmäßiges, forderndes, aber kontrolliertes Tempo bei RPE 7–8 von 10.", "Erholung: gehen, bis du wieder durch die Nase atmen kannst.", "Wiederhole die vorgegebenen Runden im gleichen Tempo.", "Cool-down mit 5 Minuten Gehen."]
      },
      cues: {
        en: ["Relaxed shoulders and hands; arms swing forward and back.", "Same pace in the last round as in the first.", "Easier: split each run into two shorter runs with 30 s walking. Harder: one extra round. No impact: same times on a bike, rower or elliptical."],
        es: ["Hombros y manos relajados; los brazos se mueven adelante y atrás.", "El mismo ritmo en la última ronda que en la primera.", "Más fácil: divide cada tramo en dos más cortos con 30 s caminando. Más difícil: una ronda más. Sin impacto: los mismos tiempos en bici, remo o elíptica."],
        de: ["Schultern und Hände locker; die Arme schwingen vor und zurück.", "Gleiches Tempo in der letzten Runde wie in der ersten.", "Leichter: jede Laufphase in zwei kürzere mit 30 s Gehen teilen. Schwerer: eine Runde mehr. Gelenkschonend: gleiche Zeiten auf Rad, Rudergerät oder Crosstrainer."]
      },
      errors: {
        en: ["Sprinting: these are controlled efforts, not all-out.", "Skipping the warm-up: cold muscles and tendons get irritated more easily.", "Running through pain or dizziness: stop, walk and rest."],
        es: ["Esprintar: son esfuerzos controlados, no a tope.", "Saltarte el calentamiento: músculos y tendones fríos se irritan con más facilidad.", "Seguir corriendo con dolor o mareo: para, camina y descansa."],
        de: ["Sprinten: das sind kontrollierte Belastungen, kein Vollgas.", "Aufwärmen auslassen: kalte Muskeln und Sehnen reizen schneller.", "Trotz Schmerzen oder Schwindel weiterlaufen: anhalten, gehen, ausruhen."]
      }
    },
    "long_walk": {
      img: null,
      name: T("Long walk", "Caminata larga", "Langer Spaziergang"),
      muscles: T("Heart and lungs, legs, recovery", "Corazón y pulmones, piernas, recuperación", "Herz-Kreislauf, Beine, Erholung"),
      steps: {
        en: ["Pick a route you enjoy: park, river, forest or city.", "Walk at a relaxed but purposeful pace, RPE 3–4 of 10.", "Keep your posture tall and let the arms swing.", "Split it into two walks if that fits your day better.", "It counts toward your daily step goal."],
        es: ["Elige una ruta que te guste: parque, río, bosque o ciudad.", "Camina a un ritmo relajado pero con intención, RPE 3–4 sobre 10.", "Postura erguida y brazos sueltos.", "Divídela en dos caminatas si te encaja mejor en el día.", "Cuenta para tu objetivo diario de pasos."],
        de: ["Such dir eine Strecke, die dir gefällt: Park, Fluss, Wald oder Stadt.", "Geh in entspanntem, aber zielstrebigem Tempo, RPE 3–4 von 10.", "Aufrechte Haltung, Arme mitschwingen lassen.", "Teil ihn in zwei Spaziergänge auf, wenn das besser in deinen Tag passt.", "Er zählt für dein tägliches Schrittziel."]
      },
      cues: {
        en: ["This is active recovery, not a workout.", "A good moment to put the phone away or call a friend.", "Easier: a shorter or split walk. Harder: a hilly route. Already low impact."],
        es: ["Es recuperación activa, no un entrenamiento.", "Buen momento para dejar el teléfono o llamar a alguien.", "Más fácil: más corta o dividida. Más difícil: una ruta con cuestas. Ya es de bajo impacto."],
        de: ["Das ist aktive Erholung, kein Training.", "Ein guter Moment, das Handy wegzulegen oder jemanden anzurufen.", "Leichter: kürzer oder aufgeteilt. Schwerer: eine hügelige Strecke. Bereits gelenkschonend."]
      },
      errors: {
        en: ["Skipping it because it is not a real workout: steps add up and support fat loss.", "Walking so fast it becomes tiring: keep it relaxed.", "Uncomfortable shoes: wear walking or running shoes."],
        es: ["Saltártela porque no es un entreno de verdad: los pasos suman y ayudan a perder grasa.", "Caminar tan rápido que te canse: mantenlo relajado.", "Calzado incómodo: usa calzado deportivo para caminar o correr."],
        de: ["Ihn auslassen, weil es kein richtiges Training ist: Schritte summieren sich und unterstützen den Fettabbau.", "So schnell gehen, dass es anstrengend wird: bleib entspannt.", "Unbequeme Schuhe: trag Walking- oder Laufschuhe."]
      }
    }
  };

  window.PLAN_DATA = {
    plan: "fat-loss",
    intro: T("Twelve weeks to lose body fat while keeping your muscle: three full-body strength sessions, progressive cardio with run-walk and running intervals, and a daily step goal. Simple weekly habits for calories, protein, sleep and water hold it all together.",
             "Doce semanas para perder grasa sin perder músculo: tres sesiones de fuerza de cuerpo completo, cardio progresivo con intervalos de trote-caminata y de carrera, y un objetivo diario de pasos. Hábitos semanales sencillos de calorías, proteína, sueño y agua lo sostienen todo.",
             "Zwölf Wochen, um Körperfett zu verlieren und deine Muskeln zu halten: drei Ganzkörper-Krafteinheiten, steigendes Cardio mit Lauf-Geh- und Laufintervallen und ein tägliches Schrittziel. Einfache Wochengewohnheiten für Kalorien, Protein, Schlaf und Wasser halten alles zusammen."),
    perWeek: "3 + 2",
    sessionLength: "30–60 min",
    phases: [
      { name: T("Foundation", "Base", "Grundlagen"),
        focus: T("Technique, consistent habits and an aerobic base: full-body strength, easy cardio and short bike or rower finishers. Deload in week 4.",
                 "Técnica, hábitos constantes y base aeróbica: fuerza de cuerpo completo, cardio suave y finalizadores cortos en bici o remo. Descarga en la semana 4.",
                 "Technik, feste Gewohnheiten und aerobe Grundlage: Ganzkörperkraft, lockeres Cardio und kurze Finisher auf Rad oder Rudergerät. Entlastung in Woche 4."),
        weeks: [1, 2, 3, 4] },
      { name: T("Build", "Construcción", "Aufbau"),
        focus: T("More load and volume; run-walk intervals start on the second cardio day. Deload in week 8.",
                 "Más carga y volumen; empiezan los intervalos trote-caminata en el segundo día de cardio. Descarga en la semana 8.",
                 "Mehr Gewicht und Umfang; am zweiten Cardiotag starten Lauf-Geh-Intervalle. Entlastung in Woche 8."),
        weeks: [5, 6, 7, 8] },
      { name: T("Peak and consolidate", "Pico y consolidación", "Peak & Festigen"),
        focus: T("Heavier strength work to keep muscle, longer running intervals, 10,000 steps and a plan for maintenance.",
                 "Fuerza más pesada para conservar músculo, intervalos de carrera más largos, 10.000 pasos y un plan para mantener.",
                 "Schwereres Krafttraining zum Muskelerhalt, längere Laufintervalle, 10.000 Schritte und ein Plan fürs Halten."),
        weeks: [9, 10, 11, 12] }
    ],
    weeks: weeks,
    exercises: exercises
  };
})();
