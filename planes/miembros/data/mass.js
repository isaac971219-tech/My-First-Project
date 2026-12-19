/* Mass – 12-week hypertrophy program (upper/lower, 4 days + optional 5th day).
   Images: free-exercise-db (public domain). Draft pending review by Isaac. */
(function () {
  function T(en, es, de) { return { en: en, es: es, de: de }; }
  function mapSets(s, f) { if (typeof s === "string") return f(s); return { en: f(s.en), es: f(s.es), de: f(s.de) }; }
  function addSet(s) { return mapSets(s, function (x) { return x.replace(/^(\d+)/, function (m) { return String(parseInt(m, 10) + 1); }); }); }
  function halfSet(s) { return mapSets(s, function (x) { return x.replace(/^(\d+)/, function (m) { return String(Math.max(2, Math.ceil(parseInt(m, 10) / 2))); }); }); }
  function PL(s) { return T(s + " per leg", s + " por pierna", s + " pro Bein"); }
  function PA(s) { return T(s + " per arm", s + " por brazo", s + " pro Arm"); }

  var R90 = "90–120 s", R2 = "2–3 min", R60 = "60–90 s";

  /* ---------- Short coaching cue per exercise (shown in each item note, followed by the RIR target) ---------- */
  var N = {
    "Incline_Dumbbell_Press": T("Shoulder blades pulled back, lower the weights for 2–3 seconds.", "Escápulas atrás, baja las mancuernas en 2–3 segundos.", "Schulterblätter zurück, Hanteln in 2–3 Sekunden absenken."),
    "Wide-Grip_Lat_Pulldown": T("Lead with the elbows and pause briefly at the chest.", "Tira con los codos y haz una pausa breve en el pecho.", "Mit den Ellbogen ziehen, kurz an der Brust halten."),
    "Seated_Cable_Rows": T("Tall chest, squeeze the shoulder blades together at the end.", "Pecho alto, junta las escápulas al final del movimiento.", "Brust aufrecht, Schulterblätter am Ende zusammenziehen."),
    "Dumbbell_Bicep_Curl": T("No swinging: elbows stay at your sides.", "Sin balanceo: los codos se quedan pegados al cuerpo.", "Kein Schwung: Die Ellbogen bleiben am Körper."),
    "Side_Lateral_Raise": T("Lead with the elbows, stop at shoulder height.", "Sube guiando con los codos hasta la altura de los hombros.", "Mit den Ellbogen führen, bis Schulterhöhe heben."),
    "Triceps_Pushdown": T("Elbows pinned to your sides, straighten the arms fully.", "Codos pegados al cuerpo, extiende los brazos por completo.", "Ellbogen am Körper, Arme ganz strecken."),
    "Barbell_Squat": T("Brace before every rep; go as deep as you can with a neutral back.", "Activa el core antes de cada repetición; baja hasta donde controles con la espalda neutra.", "Vor jeder Wiederholung Rumpf anspannen; so tief, wie du es mit neutralem Rücken schaffst."),
    "Leg_Press": T("Lower until just before your hips lift off the pad; do not lock the knees.", "Baja hasta justo antes de que la cadera se despegue; no bloquees las rodillas.", "Absenken, bis kurz bevor das Becken abhebt; Knie nicht durchstrecken."),
    "Lying_Leg_Curls": T("Hips pressed into the pad, lower for 3 seconds.", "Cadera pegada al banco, baja en 3 segundos.", "Hüfte aufs Polster drücken, in 3 Sekunden absenken."),
    "Leg_Extensions": T("Pause for 1 second at the top.", "Pausa de 1 segundo arriba.", "Oben 1 Sekunde halten."),
    "Standing_Calf_Raises": T("Full stretch at the bottom, pause 1–2 s.", "Estira del todo abajo y haz una pausa de 1–2 s.", "Unten voll dehnen, 1–2 Sek. halten."),
    "Plank": T("Squeeze glutes and abs, breathe steadily.", "Aprieta glúteos y abdomen, respira con calma.", "Gesäß und Bauch anspannen, ruhig atmen."),
    "Barbell_Bench_Press_-_Medium_Grip": T("Safety bars set, feet planted, bar to the lower chest.", "Barras de seguridad puestas, pies firmes, barra a la parte baja del pecho.", "Sicherheitsablagen eingestellt, Füße fest, Stange zur unteren Brust."),
    "One-Arm_Dumbbell_Row": T("Pull the elbow toward your hip, no twisting.", "Lleva el codo hacia la cadera, sin girar el tronco.", "Ellbogen Richtung Hüfte ziehen, nicht verdrehen."),
    "Seated_Dumbbell_Press": T("Ribs down, press up and slightly in.", "Costillas abajo, empuja hacia arriba y un poco hacia dentro.", "Rippen unten, nach oben und leicht nach innen drücken."),
    "Close-Grip_Front_Lat_Pulldown": T("Lean back slightly and pull the handle to your upper chest.", "Inclínate un poco atrás y lleva el agarre a la parte alta del pecho.", "Leicht zurücklehnen, Griff zur oberen Brust ziehen."),
    "Face_Pull": T("Pull toward your face, thumbs pointing back at the end.", "Tira hacia la cara; al final los pulgares apuntan hacia atrás.", "Zum Gesicht ziehen, am Ende zeigen die Daumen nach hinten."),
    "Hammer_Curls": T("Neutral grip, elbows still.", "Agarre neutro, codos quietos.", "Neutraler Griff, Ellbogen ruhig."),
    "Cable_Rope_Overhead_Triceps_Extension": T("Elbows point forward, deep stretch behind the head.", "Codos hacia delante, estira bien detrás de la cabeza.", "Ellbogen nach vorn, hinter dem Kopf tief dehnen."),
    "Romanian_Deadlift": T("Push the hips back, bar close to the legs, neutral back.", "Lleva la cadera atrás, barra pegada a las piernas, espalda neutra.", "Hüfte nach hinten, Stange nah an den Beinen, Rücken neutral."),
    "Split_Squat_with_Dumbbells": T("Torso tall, front knee tracks over the toes.", "Tronco erguido, la rodilla delantera sigue la línea del pie.", "Oberkörper aufrecht, vorderes Knie in Richtung Zehen."),
    "Seated_Leg_Curl": T("Lean slightly forward for a deeper hamstring stretch.", "Inclínate un poco hacia delante para estirar más los isquios.", "Leicht nach vorn lehnen für mehr Dehnung der Beinbeuger."),
    "Barbell_Hip_Thrust": T("Chin tucked, pause 1 s at the top with ribs down.", "Barbilla recogida, pausa de 1 s arriba con las costillas abajo.", "Kinn eingezogen, oben 1 Sek. halten, Rippen unten."),
    "Seated_Calf_Raise": T("Slow, full range, pause at the bottom.", "Lento, recorrido completo, pausa abajo.", "Langsam, volle Bewegung, unten kurz halten."),
    "Cable_Crunch": T("Curl the spine; do not just bend at the hips.", "Enrolla la columna; no te limites a flexionar la cadera.", "Wirbelsäule einrollen, nicht nur in der Hüfte beugen."),
    "Cable_Crossover": T("Soft elbows, hands meet in front of the chest.", "Codos algo flexionados, las manos se juntan frente al pecho.", "Ellbogen leicht gebeugt, Hände treffen sich vor der Brust."),
    "EZ-Bar_Curl": T("Elbows fixed, lower for 2–3 s.", "Codos fijos, baja en 2–3 s.", "Ellbogen fixiert, in 2–3 Sek. absenken."),
    "T-Bar_Row_with_Handle": T("Hinge to about 45° and pull to the lower chest.", "Inclina el tronco unos 45° y tira hacia la parte baja del pecho.", "Oberkörper ca. 45° vorbeugen, zur unteren Brust ziehen."),
    "Incline_Dumbbell_Curl": T("Arms hang behind you, full stretch at the bottom.", "Brazos colgando por detrás, estiramiento completo abajo.", "Arme hängen hinter dem Körper, unten voll dehnen."),
    "Hack_Squat": T("Feet mid-platform, controlled depth, knees follow the toes.", "Pies en el centro de la plataforma, baja con control, rodillas en línea con los pies.", "Füße mittig, kontrolliert tief, Knie in Zehenrichtung."),
    "Cable_Seated_Lateral_Raise": T("Constant tension, raise out to the side to shoulder height.", "Tensión constante, sube hacia el lado hasta la altura del hombro.", "Konstante Spannung, seitlich bis Schulterhöhe heben."),
    "Reverse_Machine_Flyes": T("Long arms, move from the shoulders, not the lower back.", "Brazos largos, mueve desde los hombros, no desde la zona lumbar.", "Lange Arme, Bewegung aus den Schultern, nicht aus dem unteren Rücken."),
    "Preacher_Curl": T("Control the stretch at the bottom, never drop into it.", "Controla el estiramiento abajo, nunca te dejes caer.", "Dehnung unten kontrollieren, nie hineinfallen lassen."),
    "Lying_Triceps_Press": T("Elbows point to the ceiling, lower the bar behind your forehead.", "Codos hacia el techo, baja la barra por detrás de la frente.", "Ellbogen zur Decke, Stange hinter die Stirn absenken.")
  };

  /* ---------- Day templates per phase: [exercise, sets, rest, type] type c=compound, i=isolation, n=no RIR ---------- */
  var DAYS = {
    UA: { title: T("Upper body A", "Tren superior A", "Oberkörper A"),
          note: T("Warm-up 8–10 min: 5 min easy cardio, arm circles and band pull-aparts, then 2 ramp-up sets of the first exercise (about 50% and 75% of your working weight).",
                  "Calentamiento 8–10 min: 5 min de cardio suave, círculos de brazos y aperturas con banda, y 2 series de aproximación del primer ejercicio (aprox. 50% y 75% del peso de trabajo).",
                  "Aufwärmen 8–10 Min.: 5 Min. lockeres Cardio, Armkreisen und Band Pull-Aparts, dann 2 Aufwärmsätze der ersten Übung (ca. 50% und 75% des Arbeitsgewichts).") },
    LA: { title: T("Lower body A · Squat", "Tren inferior A · Sentadilla", "Unterkörper A · Kniebeuge"),
          note: T("Warm-up 8–10 min: 5 min bike, bodyweight squats, hip and ankle mobility, then 2–3 ramp-up sets of squats.",
                  "Calentamiento 8–10 min: 5 min de bici, sentadillas sin peso, movilidad de cadera y tobillo, y 2–3 series de aproximación de sentadilla.",
                  "Aufwärmen 8–10 Min.: 5 Min. Rad, Kniebeugen ohne Gewicht, Hüft- und Sprunggelenksmobilität, dann 2–3 Aufwärmsätze Kniebeugen.") },
    UB: { title: T("Upper body B · Bench & row", "Tren superior B · Press banca y remo", "Oberkörper B · Bankdrücken & Rudern"),
          note: T("Warm-up 8–10 min: 5 min easy cardio, shoulder mobility and band pull-aparts, then 2–3 ramp-up sets of bench press. Always set the safety bars.",
                  "Calentamiento 8–10 min: 5 min de cardio suave, movilidad de hombros y aperturas con banda, y 2–3 series de aproximación de press banca. Pon siempre las barras de seguridad.",
                  "Aufwärmen 8–10 Min.: 5 Min. lockeres Cardio, Schultermobilität und Band Pull-Aparts, dann 2–3 Aufwärmsätze Bankdrücken. Immer die Sicherheitsablagen einstellen.") },
    LB: { title: T("Lower body B · Romanian deadlift", "Tren inferior B · Peso muerto rumano", "Unterkörper B · Rumänisches Kreuzheben"),
          note: T("Warm-up 8–10 min: 5 min bike, hip hinges with a stick, glute bridges, then 2–3 ramp-up sets of Romanian deadlifts.",
                  "Calentamiento 8–10 min: 5 min de bici, bisagras de cadera con un palo, puentes de glúteo y 2–3 series de aproximación de peso muerto rumano.",
                  "Aufwärmen 8–10 Min.: 5 Min. Rad, Hüftbeugen mit Stab, Glute Bridges, dann 2–3 Aufwärmsätze Rumänisches Kreuzheben.") },
    E:  { title: T("Arms & shoulders (optional)", "Brazos y hombros (opcional)", "Arme & Schultern (optional)"),
          note: T("Optional 5th day (35–45 min): only if you slept well and your previous sessions went well. Skip it if you feel run down. Warm-up 5 min plus 1 light set per exercise.",
                  "5.º día opcional (35–45 min): solo si dormiste bien y las sesiones anteriores fueron bien. Sáltalo si te notas agotado. Calienta 5 min y haz 1 serie ligera por ejercicio.",
                  "Optionaler 5. Tag (35–45 Min.): nur wenn du gut geschlafen hast und die letzten Einheiten gut liefen. Lass ihn aus, wenn du dich erschöpft fühlst. 5 Min. aufwärmen plus 1 leichter Satz pro Übung.") }
  };

  var E_DAY = [
    ["Cable_Seated_Lateral_Raise", "3 × 12–15", R60, "i"],
    ["Reverse_Machine_Flyes", "3 × 12–15", R60, "i"],
    ["Preacher_Curl", "3 × 10–12", R60, "i"],
    ["Lying_Triceps_Press", "3 × 8–12", R90, "i"],
    ["Hammer_Curls", "2 × 10–12", R60, "i"]
  ];

  var TPL = {
    foundation: {
      UA: [
        ["Incline_Dumbbell_Press", "4 × 8–10", R90, "c"],
        ["Wide-Grip_Lat_Pulldown", "4 × 10–12", R90, "c"],
        ["Seated_Cable_Rows", "3 × 10–12", R90, "c"],
        ["Dumbbell_Bicep_Curl", "3 × 12", R90, "i"],
        ["Side_Lateral_Raise", "3 × 12–15", R90, "i"],
        ["Triceps_Pushdown", "3 × 10–12", R90, "i"]
      ],
      LA: [
        ["Barbell_Squat", "3 × 8–10", R2, "c"],
        ["Leg_Press", "3 × 10–12", R2, "c"],
        ["Lying_Leg_Curls", "3 × 10–12", R90, "i"],
        ["Leg_Extensions", "2 × 12–15", R60, "i"],
        ["Standing_Calf_Raises", "3 × 10–12", R60, "i"],
        ["Plank", "3 × 30–45 s", R60, "n"]
      ],
      UB: [
        ["Barbell_Bench_Press_-_Medium_Grip", "3 × 8–10", R2, "c"],
        ["One-Arm_Dumbbell_Row", PA("3 × 8–10"), R90, "c"],
        ["Seated_Dumbbell_Press", "3 × 8–10", R90, "c"],
        ["Close-Grip_Front_Lat_Pulldown", "3 × 10–12", R90, "c"],
        ["Face_Pull", "2 × 12–15", R60, "i"],
        ["Hammer_Curls", "2 × 10–12", R60, "i"],
        ["Cable_Rope_Overhead_Triceps_Extension", "2 × 10–12", R60, "i"]
      ],
      LB: [
        ["Romanian_Deadlift", "3 × 8–10", R2, "c"],
        ["Split_Squat_with_Dumbbells", PL("3 × 10–12"), R90, "c"],
        ["Seated_Leg_Curl", "3 × 10–12", R90, "i"],
        ["Barbell_Hip_Thrust", "3 × 10–12", R90, "c"],
        ["Seated_Calf_Raise", "3 × 12–15", R60, "i"],
        ["Cable_Crunch", "3 × 12–15", R60, "i"]
      ]
    },
    build: {
      UA: [
        ["Incline_Dumbbell_Press", "4 × 8–10", R90, "c"],
        ["Wide-Grip_Lat_Pulldown", "4 × 8–12", R90, "c"],
        ["Seated_Cable_Rows", "4 × 10–12", R90, "c"],
        ["Cable_Crossover", "3 × 12–15", R60, "i"],
        ["Side_Lateral_Raise", "4 × 12–15", R60, "i"],
        ["EZ-Bar_Curl", "3 × 8–12", R60, "i"],
        ["Triceps_Pushdown", "3 × 10–12", R60, "i"]
      ],
      LA: [
        ["Barbell_Squat", "4 × 8–10", R2, "c"],
        ["Leg_Press", "4 × 10–12", R2, "c"],
        ["Lying_Leg_Curls", "4 × 10–12", R90, "i"],
        ["Leg_Extensions", "3 × 12–15", R60, "i"],
        ["Standing_Calf_Raises", "4 × 10–12", R60, "i"],
        ["Plank", "3 × 40–60 s", R60, "n"]
      ],
      UB: [
        ["Barbell_Bench_Press_-_Medium_Grip", "4 × 8–10", R2, "c"],
        ["T-Bar_Row_with_Handle", "4 × 8–10", R2, "c"],
        ["Seated_Dumbbell_Press", "3 × 8–10", R90, "c"],
        ["Close-Grip_Front_Lat_Pulldown", "3 × 10–12", R90, "c"],
        ["Face_Pull", "3 × 12–15", R60, "i"],
        ["Incline_Dumbbell_Curl", "3 × 10–12", R60, "i"],
        ["Cable_Rope_Overhead_Triceps_Extension", "3 × 10–12", R60, "i"]
      ],
      LB: [
        ["Romanian_Deadlift", "4 × 8–10", R2, "c"],
        ["Hack_Squat", "3 × 8–12", R2, "c"],
        ["Seated_Leg_Curl", "4 × 10–12", R90, "i"],
        ["Barbell_Hip_Thrust", "3 × 8–12", R90, "c"],
        ["Seated_Calf_Raise", "4 × 12–15", R60, "i"],
        ["Cable_Crunch", "3 × 12–15", R60, "i"]
      ],
      E: E_DAY
    },
    peak: {
      UA: [
        ["Incline_Dumbbell_Press", "4 × 6–8", R2, "c"],
        ["Wide-Grip_Lat_Pulldown", "4 × 8–10", R90, "c"],
        ["Seated_Cable_Rows", "4 × 8–10", R90, "c"],
        ["Cable_Crossover", "3 × 12–15", R60, "i"],
        ["Side_Lateral_Raise", "4 × 12–15", R60, "i"],
        ["EZ-Bar_Curl", "3 × 8–10", R60, "i"],
        ["Triceps_Pushdown", "3 × 10–12", R60, "i"]
      ],
      LA: [
        ["Barbell_Squat", "4 × 6–8", R2, "c"],
        ["Leg_Press", "4 × 8–10", R2, "c"],
        ["Lying_Leg_Curls", "4 × 8–10", R90, "i"],
        ["Leg_Extensions", "3 × 12–15", R60, "i"],
        ["Standing_Calf_Raises", "4 × 8–12", R60, "i"],
        ["Plank", "3 × 45–60 s", R60, "n"]
      ],
      UB: [
        ["Barbell_Bench_Press_-_Medium_Grip", "4 × 6–8", R2, "c"],
        ["T-Bar_Row_with_Handle", "4 × 6–8", R2, "c"],
        ["Seated_Dumbbell_Press", "4 × 8–10", R90, "c"],
        ["Close-Grip_Front_Lat_Pulldown", "3 × 10–12", R90, "c"],
        ["Face_Pull", "3 × 12–15", R60, "i"],
        ["Incline_Dumbbell_Curl", "3 × 10–12", R60, "i"],
        ["Cable_Rope_Overhead_Triceps_Extension", "3 × 10–12", R60, "i"]
      ],
      LB: [
        ["Romanian_Deadlift", "4 × 6–8", R2, "c"],
        ["Split_Squat_with_Dumbbells", PL("3 × 8–10"), R90, "c"],
        ["Seated_Leg_Curl", "4 × 10–12", R90, "i"],
        ["Barbell_Hip_Thrust", "4 × 8–10", R90, "c"],
        ["Seated_Calf_Raise", "4 × 12–15", R60, "i"],
        ["Cable_Crunch", "3 × 12–15", R60, "i"]
      ],
      E: E_DAY
    }
  };

  /* ---------- Weekly parameters ---------- */
  // rir: [compound, isolation]; plus: +1 set on the first two exercises of each 4 main days; deload: half the sets, RIR 3–4, no optional day
  var WK = [
    { ph: "foundation", rir: ["2–3", "2–3"] },
    { ph: "foundation", rir: ["2", "2"] },
    { ph: "foundation", rir: ["1–2", "1"], plus: true },
    { ph: "foundation", rir: ["1", "0–1"], plus: true },
    { ph: "build", rir: ["2", "1–2"] },
    { ph: "build", rir: ["1–2", "1"] },
    { ph: "build", rir: ["1", "0–1"], plus: true },
    { ph: "build", deload: true },
    { ph: "peak", rir: ["2", "1"] },
    { ph: "peak", rir: ["1–2", "0–1"] },
    { ph: "peak", rir: ["1", "0–1"], plus: true },
    { ph: "peak", deload: true }
  ];

  var NOTES = [
    T("Week 1: learn the movements and find your working weights. Leave 2–3 reps in reserve on every set (RIR 2–3) and write down the weight and reps of each set. Stop a set straight away if you feel sharp pain, dizziness or chest pain.",
      "Semana 1: aprende los movimientos y encuentra tus pesos de trabajo. Deja 2–3 repeticiones en reserva en cada serie (RIR 2–3) y apunta el peso y las repeticiones de cada serie. Para la serie de inmediato si sientes dolor agudo, mareo o dolor en el pecho.",
      "Woche 1: Lerne die Bewegungen und finde deine Arbeitsgewichte. Lass in jedem Satz 2–3 Wiederholungen in Reserve (RIR 2–3) und notiere Gewicht und Wiederholungen jedes Satzes. Brich einen Satz sofort ab bei stechendem Schmerz, Schwindel oder Brustschmerzen."),
    T("Same exercises, now with double progression: when you reach the top of the rep range on all sets at the target RIR, add the smallest possible load next session (2.5 kg on a barbell, the next dumbbell). Until then, add reps.",
      "Mismos ejercicios, ahora con doble progresión: cuando llegues al tope del rango de repeticiones en todas las series con el RIR indicado, sube la carga mínima en la siguiente sesión (2,5 kg en barra, la siguiente mancuerna). Mientras tanto, suma repeticiones.",
      "Gleiche Übungen, jetzt mit doppelter Progression: Wenn du in allen Sätzen das obere Ende des Wiederholungsbereichs mit dem Ziel-RIR schaffst, erhöhe beim nächsten Mal minimal (2,5 kg an der Langhantel, nächste Kurzhantel). Bis dahin Wiederholungen steigern."),
    T("Volume goes up: one extra set on the first two exercises of each day. Keep compounds at RIR 1–2 and the technique identical from the first to the last set.",
      "Sube el volumen: una serie extra en los dos primeros ejercicios de cada día. Mantén los ejercicios compuestos en RIR 1–2 y la técnica igual de la primera a la última serie.",
      "Das Volumen steigt: ein zusätzlicher Satz bei den ersten zwei Übungen jedes Tages. Grundübungen bei RIR 1–2, Technik vom ersten bis zum letzten Satz gleich."),
    T("Last week of the foundation: compounds at RIR 1, isolation exercises close to failure (RIR 0–1). At the end of the week take your monthly measurements and progress photos.",
      "Última semana de la base: compuestos en RIR 1 y ejercicios de aislamiento cerca del fallo (RIR 0–1). Al final de la semana toma tus medidas mensuales y fotos de progreso.",
      "Letzte Woche der Grundlage: Grundübungen bei RIR 1, Isolationsübungen nah am Muskelversagen (RIR 0–1). Am Ende der Woche monatliche Maße und Fortschrittsfotos."),
    T("Build phase: more sets and some new exercises. Start the compounds at RIR 2 while you find the new loads. The optional 5th day for arms and shoulders starts now, only if you recover well.",
      "Fase de progresión: más series y algunos ejercicios nuevos. Empieza los compuestos en RIR 2 mientras encuentras las nuevas cargas. Desde ahora tienes un 5.º día opcional de brazos y hombros, solo si te recuperas bien.",
      "Aufbauphase: mehr Sätze und einige neue Übungen. Starte die Grundübungen bei RIR 2, bis du die neuen Gewichte kennst. Ab jetzt gibt es einen optionalen 5. Tag für Arme und Schultern, nur bei guter Erholung."),
    T("Keep adding reps or load wherever you can. If a lift stalls for two sessions in a row, keep the load and aim for one more rep instead of forcing extra weight.",
      "Sigue sumando repeticiones o carga donde puedas. Si un ejercicio se estanca dos sesiones seguidas, mantén la carga y busca una repetición más en lugar de forzar más peso.",
      "Steigere weiter Wiederholungen oder Gewicht, wo es geht. Stagniert eine Übung zwei Einheiten in Folge, behalte das Gewicht und ziele auf eine Wiederholung mehr, statt mehr Gewicht zu erzwingen."),
    T("Highest volume of the block: one extra set on the first two exercises of each day. Food and sleep matter most this week.",
      "Semana de más volumen del bloque: una serie extra en los dos primeros ejercicios de cada día. Esta semana la comida y el sueño son lo más importante.",
      "Höchstes Volumen des Blocks: ein zusätzlicher Satz bei den ersten zwei Übungen jedes Tages. Essen und Schlaf sind diese Woche am wichtigsten."),
    T("Deload: same exercises with about half the sets, RIR 3–4 and the same or slightly lighter loads (around 10% less). No optional day. Keep eating in a surplus. Take measurements and photos at the end of the week.",
      "Descarga: mismos ejercicios con más o menos la mitad de series, RIR 3–4 y la misma carga o algo menos (un 10% menos aprox.). Sin día opcional. Sigue comiendo en superávit. Toma medidas y fotos al final de la semana.",
      "Deload: gleiche Übungen mit etwa halb so vielen Sätzen, RIR 3–4 und gleichem oder etwas leichterem Gewicht (ca. 10% weniger). Kein optionaler Tag. Weiter im Kalorienüberschuss essen. Am Ende der Woche Maße und Fotos."),
    T("Peak phase: heavier compounds in the 6–8 rep range, isolation work stays at 8–15. Start the compounds at RIR 2 with the new, heavier loads.",
      "Fase pico: compuestos más pesados en el rango de 6–8 repeticiones; el aislamiento se queda en 8–15. Empieza los compuestos en RIR 2 con las nuevas cargas, más pesadas.",
      "Höhepunkt-Phase: schwerere Grundübungen im Bereich 6–8 Wiederholungen, Isolationsübungen bleiben bei 8–15. Starte die Grundübungen mit den neuen, schwereren Gewichten bei RIR 2."),
    T("Push the double progression. On isolation exercises the last set may go to RIR 0; never on squats, bench press or Romanian deadlifts.",
      "Aprieta la doble progresión. En los ejercicios de aislamiento la última serie puede llegar a RIR 0; nunca en sentadilla, press banca ni peso muerto rumano.",
      "Treib die doppelte Progression voran. Bei Isolationsübungen darf der letzte Satz bis RIR 0 gehen; niemals bei Kniebeugen, Bankdrücken oder Rumänischem Kreuzheben."),
    T("Hardest week of the program: one extra set on the first two exercises of each day. If your joints ache or performance drops for several sessions, drop that extra set.",
      "La semana más dura del programa: una serie extra en los dos primeros ejercicios de cada día. Si te duelen las articulaciones o tu rendimiento baja varias sesiones seguidas, quita esa serie extra.",
      "Härteste Woche des Programms: ein zusätzlicher Satz bei den ersten zwei Übungen jedes Tages. Wenn die Gelenke schmerzen oder die Leistung mehrere Einheiten lang sinkt, lass diesen Extrasatz weg."),
    T("Consolidation deload: half the sets at RIR 3–4, no optional day. Take your final measurements and photos, compare them with week 1 and plan the next block with Isaac at your check-in.",
      "Descarga de consolidación: la mitad de series en RIR 3–4, sin día opcional. Toma tus medidas y fotos finales, compáralas con la semana 1 y planifica el siguiente bloque con Isaac en tu revisión.",
      "Festigungs-Deload: halbe Sätze bei RIR 3–4, kein optionaler Tag. Mach deine finalen Maße und Fotos, vergleiche sie mit Woche 1 und plane den nächsten Block mit Isaac beim Check-in.")
  ];

  /* ---------- Weekly habits ---------- */
  var H = {
    surplus: T("Eat in a moderate surplus: about 300–500 kcal per day above your maintenance (your check-in target).",
               "Come en un superávit moderado: unas 300–500 kcal al día por encima de tu mantenimiento (el objetivo de tu revisión).",
               "Iss im moderaten Überschuss: etwa 300–500 kcal pro Tag über deinem Erhaltungsbedarf (dein Ziel aus dem Check-in)."),
    protein: T("Protein every day: 1.6–2.2 g per kg of body weight, spread over 3–5 meals. If you have kidney disease, check with your doctor before increasing protein.",
               "Proteína todos los días: 1,6–2,2 g por kg de peso corporal, repartidos en 3–5 comidas. Si tienes una enfermedad renal, consulta a tu médico antes de aumentar la proteína.",
               "Täglich Protein: 1,6–2,2 g pro kg Körpergewicht, verteilt auf 3–5 Mahlzeiten. Bei einer Nierenerkrankung sprich mit deiner Ärztin oder deinem Arzt, bevor du mehr Protein isst."),
    sleep: T("Sleep 7–9 hours a night: same bedtime, screens off 30 minutes before.",
             "Duerme 7–9 horas cada noche: misma hora de acostarte y pantallas fuera 30 minutos antes.",
             "Schlafe 7–9 Stunden pro Nacht: feste Schlafenszeit, Bildschirme 30 Minuten vorher aus."),
    weigh: T("Weigh yourself 3–4 mornings a week (after the toilet, before eating) and note the weekly average. Aim for +0.25–0.5% of body weight per week.",
             "Pésate 3–4 mañanas por semana (después del baño, antes de comer) y apunta la media semanal. Objetivo: +0,25–0,5% del peso corporal por semana.",
             "Wiege dich 3–4 Mal pro Woche morgens (nach der Toilette, vor dem Essen) und notiere den Wochendurchschnitt. Ziel: +0,25–0,5% des Körpergewichts pro Woche."),
    measure0: T("Starting point: measure waist, chest, arm and thigh, and take front, side and back photos in the same light.",
                "Punto de partida: mide cintura, pecho, brazo y muslo, y hazte fotos de frente, de lado y de espaldas con la misma luz.",
                "Ausgangspunkt: Taille, Brust, Arm und Oberschenkel messen und Fotos von vorn, seitlich und hinten im gleichen Licht machen."),
    measure: T("Monthly check: repeat measurements and photos under the same conditions as week 1.",
               "Control mensual: repite medidas y fotos en las mismas condiciones que en la semana 1.",
               "Monatlicher Check: Maße und Fotos unter denselben Bedingungen wie in Woche 1 wiederholen."),
    dense: T("Add one calorie-dense snack a day: nuts, whole milk, oats, peanut butter or dried fruit.",
             "Añade un snack denso en calorías al día: frutos secos, leche entera, avena, mantequilla de maní o fruta deshidratada.",
             "Ergänze täglich einen kalorienreichen Snack: Nüsse, Vollmilch, Haferflocken, Erdnussbutter oder Trockenobst."),
    up: T("If your weekly average has not gone up for 2 weeks, add about 150–200 kcal per day.",
          "Si tu media semanal no ha subido en 2 semanas, añade unas 150–200 kcal al día.",
          "Wenn dein Wochendurchschnitt 2 Wochen lang nicht gestiegen ist, füge etwa 150–200 kcal pro Tag hinzu."),
    down: T("If you gain more than about 0.5% of body weight per week for 2 weeks, cut about 150 kcal per day to keep the gain lean.",
            "Si subes más de un 0,5% de tu peso por semana durante 2 semanas, quita unas 150 kcal al día para que la ganancia sea de calidad.",
            "Wenn du 2 Wochen lang mehr als etwa 0,5% Körpergewicht pro Woche zunimmst, reduziere um etwa 150 kcal pro Tag, damit die Zunahme sauber bleibt."),
    preworkout: T("Eat a meal with carbs and protein 1–3 hours before training and another within a few hours after.",
                  "Haz una comida con carbohidratos y proteína 1–3 horas antes de entrenar y otra en las horas siguientes.",
                  "Iss 1–3 Stunden vor dem Training eine Mahlzeit mit Kohlenhydraten und Protein und eine weitere in den Stunden danach."),
    shake: T("Struggling to eat enough? Drink part of your calories: a shake with milk, oats, banana and peanut butter.",
             "¿Te cuesta comer suficiente? Bebe parte de las calorías: un batido de leche, avena, banana y mantequilla de maní.",
             "Fällt dir das Essen schwer? Trink einen Teil der Kalorien: ein Shake aus Milch, Haferflocken, Banane und Erdnussbutter."),
    deloadfood: T("Deload week: keep your calories and protein the same; recovery is when you grow.",
                  "Semana de descarga: mantén las mismas calorías y proteína; creces mientras te recuperas.",
                  "Deload-Woche: Kalorien und Protein gleich lassen; gewachsen wird in der Erholung."),
    review: T("Compare your weekly averages from weeks 1–12 and bring them to your check-in with Isaac.",
              "Compara tus medias semanales de las semanas 1–12 y llévalas a tu revisión con Isaac.",
              "Vergleiche deine Wochendurchschnitte aus Woche 1–12 und bring sie zum Check-in mit Isaac mit.")
  };
  var HABITS = [
    [H.surplus, H.protein, H.measure0],
    [H.weigh, H.sleep],
    [H.dense, H.protein],
    [H.up, H.measure],
    [H.surplus, H.preworkout],
    [H.sleep, H.weigh],
    [H.shake, H.sleep],
    [H.deloadfood, H.measure],
    [H.protein, H.down],
    [H.sleep, H.preworkout],
    [H.surplus, H.sleep],
    [H.measure, H.review]
  ];

  function itemNote(ex, type, rir) {
    var c = N[ex];
    if (type === "n" || !rir) return c;
    return { en: c.en + " · RIR " + rir, es: c.es + " · RIR " + rir, de: c.de + " · RIR " + rir };
  }

  function buildDay(key, rows, w) {
    var items = rows.map(function (r, idx) {
      var sets = r[1];
      if (w.deload) sets = halfSet(sets);
      else if (w.plus && idx < 2 && key !== "E") sets = addSet(sets);
      var rir = w.deload ? "3–4" : (r[3] === "c" ? w.rir[0] : w.rir[1]);
      return { ex: r[0], sets: sets, rest: r[2], note: itemNote(r[0], r[3], rir) };
    });
    return { title: DAYS[key].title, note: DAYS[key].note, items: items };
  }

  var weeks = WK.map(function (w, i) {
    var t = TPL[w.ph], keys = ["UA", "LA", "UB", "LB"];
    if (t.E && !w.deload) keys.push("E");
    return {
      note: NOTES[i],
      habits: HABITS[i],
      days: keys.map(function (k) { return buildDay(k, t[k], w); })
    };
  });

  /* ---------- Exercise library ---------- */
  function X(img, name, muscles, steps, cues, errors) {
    return { img: img, name: name, muscles: muscles, steps: steps, cues: cues, errors: errors };
  }

  var exercises = {
    "Incline_Dumbbell_Press": X("Incline_Dumbbell_Press",
      T("Incline dumbbell press", "Press inclinado con mancuernas", "Schrägbankdrücken mit Kurzhanteln"),
      T("Upper chest, front delts, triceps", "Pecho superior, deltoides anterior, tríceps", "Obere Brust, vordere Schulter, Trizeps"),
      T(["Set the bench to 30–45° and sit with a dumbbell on each thigh.", "Bring the dumbbells up with your knees as you lie back; plant your feet.", "Pull your shoulder blades back and down, wrists stacked over elbows.", "Lower for 2–3 s until the dumbbells are level with your chest.", "Press up and slightly in without clanking the weights."],
        ["Ajusta el banco a 30–45° y siéntate con una mancuerna sobre cada muslo.", "Súbelas con ayuda de las rodillas al tumbarte y apoya bien los pies.", "Lleva las escápulas atrás y abajo, muñecas encima de los codos.", "Baja en 2–3 s hasta que las mancuernas queden a la altura del pecho.", "Empuja hacia arriba y un poco hacia dentro sin chocar las mancuernas."],
        ["Bank auf 30–45° stellen, mit je einer Kurzhantel auf den Oberschenkeln setzen.", "Hanteln beim Zurücklegen mit den Knien hochbringen, Füße fest aufstellen.", "Schulterblätter nach hinten unten ziehen, Handgelenke über den Ellbogen.", "In 2–3 Sek. absenken, bis die Hanteln auf Brusthöhe sind.", "Nach oben und leicht nach innen drücken, ohne die Hanteln zusammenzuschlagen."]),
      T(["Chest up, shoulder blades pinned", "Elbows about 45° from your torso"], ["Pecho arriba, escápulas fijas", "Codos a unos 45° del tronco"], ["Brust raus, Schulterblätter fixiert", "Ellbogen etwa 45° vom Oberkörper"]),
      T(["Bench too steep: it turns into a shoulder press. Keep it at 30–45°.", "Bouncing at the bottom: control the last few centimetres."], ["Banco demasiado vertical: se convierte en press de hombro. Mantenlo en 30–45°.", "Rebotar abajo: controla los últimos centímetros."], ["Bank zu steil: Es wird zum Schulterdrücken. Bei 30–45° bleiben.", "Unten abfedern: die letzten Zentimeter kontrollieren."])),

    "Wide-Grip_Lat_Pulldown": X("Wide-Grip_Lat_Pulldown",
      T("Lat pulldown", "Jalón al pecho", "Latzug"),
      T("Lats, upper back, biceps", "Dorsales, espalda alta, bíceps", "Latissimus, oberer Rücken, Bizeps"),
      T(["Adjust the knee pad so your thighs are locked in.", "Grip the bar a little wider than shoulder width.", "Sit tall with a slight lean back and the chest up.", "Pull the bar to the upper chest, leading with the elbows.", "Pause briefly and let the bar rise under control until the arms are straight."],
        ["Ajusta el rodillo para que los muslos queden bien sujetos.", "Agarra la barra un poco más abierta que el ancho de hombros.", "Siéntate erguido, con una ligera inclinación atrás y el pecho arriba.", "Tira de la barra hacia la parte alta del pecho guiando con los codos.", "Haz una pausa breve y deja subir la barra con control hasta estirar los brazos."],
        ["Knierolle so einstellen, dass die Oberschenkel fest fixiert sind.", "Stange etwas weiter als schulterbreit greifen.", "Aufrecht sitzen, leicht zurückgelehnt, Brust raus.", "Stange zur oberen Brust ziehen, die Ellbogen führen.", "Kurz halten und die Stange kontrolliert hochlassen, bis die Arme gestreckt sind."]),
      T(["Elbows drive down toward your back pockets", "Shoulders away from the ears"], ["Codos hacia los bolsillos traseros", "Hombros lejos de las orejas"], ["Ellbogen Richtung Gesäßtaschen", "Schultern weg von den Ohren"]),
      T(["Leaning far back and swinging: reduce the load and stay almost upright.", "Pulling behind the neck: always pull to the front of the chest."], ["Echarse muy atrás y balancearse: baja el peso y mantente casi vertical.", "Tirar por detrás de la nuca: tira siempre hacia el pecho."], ["Weit zurücklehnen und schwingen: Gewicht reduzieren, fast aufrecht bleiben.", "Hinter den Nacken ziehen: immer vor die Brust ziehen."])),

    "Seated_Cable_Rows": X("Seated_Cable_Rows",
      T("Seated cable row", "Remo sentado en polea", "Rudern am Kabelzug sitzend"),
      T("Mid back, lats, rear delts, biceps", "Espalda media, dorsales, deltoides posterior, bíceps", "Mittlerer Rücken, Latissimus, hintere Schulter, Bizeps"),
      T(["Sit with feet on the platform and knees slightly bent.", "Grab the handle and sit tall with straight arms.", "Pull the handle to your lower ribs, elbows close to the body.", "Squeeze the shoulder blades together for a moment.", "Return slowly, letting the shoulders move forward without rounding the back."],
        ["Siéntate con los pies en la plataforma y las rodillas algo flexionadas.", "Agarra el maneral y siéntate erguido con los brazos estirados.", "Tira hacia las costillas bajas con los codos cerca del cuerpo.", "Junta las escápulas un momento.", "Vuelve despacio, dejando que los hombros vayan adelante sin redondear la espalda."],
        ["Mit den Füßen auf der Plattform sitzen, Knie leicht gebeugt.", "Griff fassen und mit gestreckten Armen aufrecht sitzen.", "Griff zu den unteren Rippen ziehen, Ellbogen nah am Körper.", "Schulterblätter kurz zusammenziehen.", "Langsam zurück, Schultern nach vorn lassen, ohne den Rücken zu runden."]),
      T(["Chest tall the whole set", "Torso stays still"], ["Pecho alto toda la serie", "El tronco no se mueve"], ["Brust den ganzen Satz aufrecht", "Oberkörper bleibt ruhig"]),
      T(["Rocking the torso back and forth: lower the weight.", "Shrugging the shoulders up: keep them down and back."], ["Balancear el tronco adelante y atrás: baja el peso.", "Subir los hombros hacia las orejas: mantenlos abajo y atrás."], ["Mit dem Oberkörper schaukeln: Gewicht reduzieren.", "Schultern hochziehen: unten und hinten halten."])),

    "Dumbbell_Bicep_Curl": X("Dumbbell_Bicep_Curl",
      T("Dumbbell curl", "Curl con mancuernas", "Kurzhantel-Curls"),
      T("Biceps, forearms", "Bíceps, antebrazos", "Bizeps, Unterarme"),
      T(["Stand tall with a dumbbell in each hand, palms facing forward.", "Pin your elbows to your sides.", "Curl the dumbbells up without moving the elbows forward.", "Squeeze at the top for a moment.", "Lower for 2–3 s until the arms are straight."],
        ["De pie, una mancuerna en cada mano con las palmas hacia delante.", "Pega los codos al cuerpo.", "Sube las mancuernas sin adelantar los codos.", "Aprieta un momento arriba.", "Baja en 2–3 s hasta estirar los brazos."],
        ["Aufrecht stehen, je eine Kurzhantel in der Hand, Handflächen nach vorn.", "Ellbogen an den Körper legen.", "Hanteln hochcurlen, ohne die Ellbogen nach vorn zu bewegen.", "Oben kurz anspannen.", "In 2–3 Sek. absenken, bis die Arme gestreckt sind."]),
      T(["Elbows glued to your sides", "Slow on the way down"], ["Codos pegados al cuerpo", "Lento al bajar"], ["Ellbogen am Körper", "Langsam absenken"]),
      T(["Swinging with the hips: lighten the dumbbells.", "Half reps: straighten the arms fully at the bottom."], ["Balancearse con la cadera: usa mancuernas más ligeras.", "Medias repeticiones: estira del todo los brazos abajo."], ["Schwung aus der Hüfte: leichtere Hanteln nehmen.", "Halbe Wiederholungen: Arme unten ganz strecken."])),

    "Side_Lateral_Raise": X("Side_Lateral_Raise",
      T("Lateral raise", "Elevaciones laterales", "Seitheben"),
      T("Side delts", "Deltoides lateral", "Seitliche Schulter"),
      T(["Stand with a light dumbbell in each hand at your sides.", "Bend the elbows slightly and lean forward a little.", "Raise the arms out to the side, leading with the elbows.", "Stop at shoulder height.", "Lower slowly over 2–3 s."],
        ["De pie con una mancuerna ligera en cada mano a los lados.", "Flexiona un poco los codos e inclínate ligeramente hacia delante.", "Eleva los brazos hacia los lados guiando con los codos.", "Para a la altura de los hombros.", "Baja despacio en 2–3 s."],
        ["Stehen, je eine leichte Kurzhantel seitlich in der Hand.", "Ellbogen leicht beugen, Oberkörper etwas nach vorn neigen.", "Arme seitlich heben, die Ellbogen führen.", "Auf Schulterhöhe stoppen.", "In 2–3 Sek. langsam absenken."]),
      T(["Think 'push the dumbbells out', not up", "Shoulders down, neck relaxed"], ["Piensa en llevar las mancuernas hacia fuera, no hacia arriba", "Hombros abajo, cuello relajado"], ["Hanteln nach außen schieben, nicht nach oben", "Schultern unten, Nacken locker"]),
      T(["Too heavy, with swinging and shrugging: use lighter dumbbells.", "Raising above shoulder height: stop at shoulder level."], ["Demasiado peso, con balanceo y encogiendo hombros: usa mancuernas más ligeras.", "Subir por encima de los hombros: para a esa altura."], ["Zu schwer, mit Schwung und Schulterzucken: leichtere Hanteln nehmen.", "Über Schulterhöhe heben: auf Schulterhöhe stoppen."])),

    "Triceps_Pushdown": X("Triceps_Pushdown",
      T("Triceps pushdown", "Extensión de tríceps en polea", "Trizepsdrücken am Kabelzug"),
      T("Triceps", "Tríceps", "Trizeps"),
      T(["Attach a bar or rope to the high pulley and grab it.", "Stand close, slight forward lean, elbows at your sides.", "Push down until the arms are fully straight.", "Squeeze the triceps for a moment.", "Let the handle rise to about chest height without moving the elbows."],
        ["Coloca una barra o cuerda en la polea alta y agárrala.", "Ponte cerca, con una ligera inclinación y los codos pegados.", "Empuja hacia abajo hasta estirar los brazos del todo.", "Aprieta el tríceps un momento.", "Deja subir el agarre hasta la altura del pecho sin mover los codos."],
        ["Stange oder Seil am oberen Kabelzug befestigen und greifen.", "Nah stehen, leicht vorgeneigt, Ellbogen am Körper.", "Nach unten drücken, bis die Arme ganz gestreckt sind.", "Trizeps kurz anspannen.", "Griff bis etwa Brusthöhe hochkommen lassen, ohne die Ellbogen zu bewegen."]),
      T(["Elbows are hinges, they do not move", "Full lockout every rep"], ["Los codos son una bisagra: no se mueven", "Extensión completa en cada repetición"], ["Ellbogen sind ein Scharnier und bleiben stehen", "Jede Wiederholung ganz strecken"]),
      T(["Elbows drifting forward: lower the weight and keep them pinned.", "Leaning over the bar to push with body weight: stand taller."], ["Los codos se van hacia delante: baja el peso y mantenlos pegados.", "Echarse sobre la barra para empujar con el cuerpo: ponte más erguido."], ["Ellbogen wandern nach vorn: Gewicht reduzieren, am Körper halten.", "Sich über die Stange lehnen und mit Körpergewicht drücken: aufrechter stehen."])),

    "Barbell_Squat": X("Barbell_Squat",
      T("Barbell back squat", "Sentadilla con barra", "Kniebeuge mit Langhantel"),
      T("Quads, glutes, adductors, core", "Cuádriceps, glúteos, aductores, core", "Quadrizeps, Gesäß, Adduktoren, Rumpf"),
      T(["Set the bar at chest height in the rack and the safety bars just below your lowest squat depth.", "Place the bar on your upper back, step back and set your feet about shoulder width apart.", "Breathe in and brace your core.", "Sit down and back, knees following the toes, as deep as you can with a neutral back.", "Drive up through the whole foot and breathe out at the top."],
        ["Coloca la barra a la altura del pecho en el rack y las barras de seguridad justo por debajo del punto más bajo de tu sentadilla.", "Apoya la barra en la parte alta de la espalda, da dos pasos atrás y separa los pies al ancho de hombros.", "Toma aire y activa el core.", "Baja llevando la cadera atrás, rodillas en la línea de los pies, tan profundo como puedas con la espalda neutra.", "Sube empujando con todo el pie y suelta el aire arriba."],
        ["Stange auf Brusthöhe ins Rack legen, Sicherheitsablagen knapp unter deiner tiefsten Position.", "Stange auf den oberen Rücken legen, zurücktreten, Füße etwa schulterbreit.", "Einatmen und Rumpf anspannen.", "Nach unten und hinten setzen, Knie in Zehenrichtung, so tief wie mit neutralem Rücken möglich.", "Über den ganzen Fuß hochdrücken und oben ausatmen."]),
      T(["Brace like someone is about to poke your belly", "Knees out over the toes"], ["Tensa el abdomen como si fueran a darte un golpe", "Rodillas hacia fuera, sobre los pies"], ["Bauch anspannen, als würde dich gleich jemand anstupsen", "Knie nach außen über die Zehen"]),
      T(["Knees collapsing inward: lower the load and push the knees out.", "Lower back rounding at the bottom: squat only as deep as you can keep it neutral."], ["Rodillas hacia dentro: baja la carga y empuja las rodillas hacia fuera.", "La zona lumbar se redondea abajo: baja solo hasta donde la mantengas neutra."], ["Knie fallen nach innen: Gewicht reduzieren, Knie nach außen drücken.", "Unterer Rücken rundet sich unten: nur so tief gehen, wie er neutral bleibt."])),

    "Leg_Press": X("Leg_Press",
      T("Leg press", "Prensa de piernas", "Beinpresse"),
      T("Quads, glutes", "Cuádriceps, glúteos", "Quadrizeps, Gesäß"),
      T(["Sit with your back and hips flat against the pad.", "Place your feet shoulder width apart in the middle of the platform.", "Release the safety handles.", "Lower the platform under control until just before your hips lift off.", "Press back up without locking the knees."],
        ["Siéntate con la espalda y la cadera bien apoyadas en el respaldo.", "Coloca los pies al ancho de hombros en el centro de la plataforma.", "Quita los seguros.", "Baja la plataforma con control hasta justo antes de que la cadera se despegue.", "Empuja de nuevo sin bloquear las rodillas."],
        ["Mit Rücken und Hüfte flach am Polster sitzen.", "Füße schulterbreit in die Mitte der Plattform stellen.", "Sicherungen lösen.", "Plattform kontrolliert absenken, bis kurz bevor die Hüfte abhebt.", "Wieder hochdrücken, ohne die Knie durchzustrecken."]),
      T(["Hips stay on the seat", "Push through the whole foot"], ["La cadera no se despega del asiento", "Empuja con todo el pie"], ["Hüfte bleibt auf dem Sitz", "Über den ganzen Fuß drücken"]),
      T(["Going so deep the hips roll up: shorten the range.", "Snapping the knees straight at the top: keep a slight bend."], ["Bajar tanto que la cadera se levanta: acorta el recorrido.", "Bloquear las rodillas de golpe arriba: deja una ligera flexión."], ["So tief gehen, dass die Hüfte abrollt: Bewegung verkürzen.", "Knie oben ruckartig durchstrecken: leicht gebeugt lassen."])),

    "Lying_Leg_Curls": X("Lying_Leg_Curls",
      T("Lying leg curl", "Curl femoral tumbado", "Beinbeuger liegend"),
      T("Hamstrings, calves", "Isquiotibiales, gemelos", "Beinbeuger, Waden"),
      T(["Lie face down with the pad just above your heels.", "Line up your knees with the machine's pivot point.", "Hold the handles and press your hips into the bench.", "Curl your heels toward your glutes.", "Lower for about 3 s until the legs are almost straight."],
        ["Túmbate boca abajo con el rodillo justo por encima de los talones.", "Alinea las rodillas con el eje de la máquina.", "Agarra las asas y pega la cadera al banco.", "Lleva los talones hacia los glúteos.", "Baja en unos 3 s hasta casi estirar las piernas."],
        ["Bäuchlings hinlegen, Polster knapp über den Fersen.", "Knie auf die Drehachse der Maschine ausrichten.", "Griffe halten, Hüfte auf die Bank drücken.", "Fersen Richtung Gesäß ziehen.", "In etwa 3 Sek. absenken, bis die Beine fast gestreckt sind."]),
      T(["Hips down the whole time", "Slow lowering"], ["Cadera abajo todo el tiempo", "Baja despacio"], ["Hüfte die ganze Zeit unten", "Langsam absenken"]),
      T(["Hips lifting off the bench: reduce the weight.", "Letting the weight drop: control every lowering phase."], ["La cadera se levanta del banco: baja el peso.", "Dejar caer el peso: controla cada bajada."], ["Hüfte hebt von der Bank ab: Gewicht reduzieren.", "Gewicht fallen lassen: jedes Absenken kontrollieren."])),

    "Leg_Extensions": X("Leg_Extensions",
      T("Leg extension", "Extensión de cuádriceps", "Beinstrecker"),
      T("Quads", "Cuádriceps", "Quadrizeps"),
      T(["Adjust the backrest so your knees line up with the pivot point.", "Place the pad on the front of your lower shins.", "Hold the handles and sit tall.", "Straighten the legs and pause for 1 s at the top.", "Lower under control."],
        ["Ajusta el respaldo para que las rodillas queden alineadas con el eje.", "Coloca el rodillo sobre la parte baja de las espinillas.", "Agarra las asas y siéntate erguido.", "Estira las piernas y haz una pausa de 1 s arriba.", "Baja con control."],
        ["Rückenlehne so einstellen, dass die Knie auf der Drehachse liegen.", "Polster vorne auf die unteren Schienbeine legen.", "Griffe halten, aufrecht sitzen.", "Beine strecken und oben 1 Sek. halten.", "Kontrolliert absenken."]),
      T(["Squeeze the quads at the top", "Hips stay on the seat"], ["Aprieta los cuádriceps arriba", "La cadera no se levanta"], ["Oben Quadrizeps anspannen", "Hüfte bleibt auf dem Sitz"]),
      T(["Kicking the weight up with momentum: slow down and pause.", "Knees not aligned with the pivot: adjust the seat before the first set."], ["Lanzar el peso con impulso: ve más lento y haz la pausa.", "Rodillas no alineadas con el eje: ajusta el asiento antes de la primera serie."], ["Gewicht mit Schwung hochkicken: langsamer werden und halten.", "Knie nicht auf der Drehachse: Sitz vor dem ersten Satz einstellen."])),

    "Standing_Calf_Raises": X("Standing_Calf_Raises",
      T("Standing calf raise", "Elevación de talones de pie", "Wadenheben stehend"),
      T("Calves", "Gemelos", "Waden"),
      T(["Stand on the machine with the balls of your feet on the edge.", "Place your shoulders under the pads and stand tall.", "Lower your heels as far as you can and hold the stretch for 1–2 s.", "Rise as high as possible onto your toes.", "Lower slowly and repeat."],
        ["Súbete a la máquina con la parte delantera de los pies en el borde.", "Coloca los hombros bajo las almohadillas y ponte erguido.", "Baja los talones todo lo que puedas y mantén el estiramiento 1–2 s.", "Sube lo más alto posible sobre las puntas.", "Baja despacio y repite."],
        ["Mit den Fußballen auf die Kante der Maschine stellen.", "Schultern unter die Polster, aufrecht stehen.", "Fersen so weit wie möglich absenken und 1–2 Sek. in der Dehnung halten.", "So hoch wie möglich auf die Zehen drücken.", "Langsam absenken und wiederholen."]),
      T(["Pause at the bottom, no bouncing", "Knees soft but still"], ["Pausa abajo, sin rebotes", "Rodillas algo flexionadas pero quietas"], ["Unten halten, nicht federn", "Knie locker, aber ruhig"]),
      T(["Bouncing through short reps: use the full range and pause.", "Bending the knees to help: keep the legs almost straight."], ["Rebotar con repeticiones cortas: usa todo el recorrido y haz la pausa.", "Flexionar las rodillas para ayudarte: mantén las piernas casi rectas."], ["Kurz federnde Wiederholungen: volle Bewegung und Pause.", "Mit den Knien mithelfen: Beine fast gestreckt halten."])),

    "Plank": X("Plank",
      T("Plank", "Plancha", "Unterarmstütz"),
      T("Core, abs, shoulders", "Core, abdomen, hombros", "Rumpf, Bauch, Schultern"),
      T(["Place your forearms on the floor, elbows under the shoulders.", "Step your feet back so your body forms a straight line.", "Squeeze your glutes and pull your belly button in.", "Hold the position while breathing steadily.", "Rest on your knees if your hips start to sag."],
        ["Apoya los antebrazos en el suelo con los codos debajo de los hombros.", "Lleva los pies atrás hasta que el cuerpo forme una línea recta.", "Aprieta los glúteos y mete el ombligo.", "Mantén la posición respirando con calma.", "Apoya las rodillas si la cadera empieza a caer."],
        ["Unterarme auf den Boden, Ellbogen unter den Schultern.", "Füße nach hinten setzen, bis der Körper eine gerade Linie bildet.", "Gesäß anspannen, Bauchnabel einziehen.", "Position halten und ruhig atmen.", "Auf die Knie gehen, wenn die Hüfte durchhängt."]),
      T(["Straight line from head to heels", "Keep breathing"], ["Línea recta de la cabeza a los talones", "No dejes de respirar"], ["Gerade Linie von Kopf bis Ferse", "Weiteratmen"]),
      T(["Hips sagging: shorten the hold or support yourself on your knees.", "Hips too high: lower them until your body is straight."], ["Cadera caída: acorta el tiempo o apóyate en las rodillas.", "Cadera demasiado alta: bájala hasta quedar recto."], ["Hüfte hängt durch: kürzer halten oder auf den Knien stützen.", "Hüfte zu hoch: absenken, bis der Körper gerade ist."])),

    "Barbell_Bench_Press_-_Medium_Grip": X("Barbell_Bench_Press_-_Medium_Grip",
      T("Barbell bench press", "Press banca con barra", "Bankdrücken mit Langhantel"),
      T("Chest, front delts, triceps", "Pecho, deltoides anterior, tríceps", "Brust, vordere Schulter, Trizeps"),
      T(["Set the safety bars just below chest height, or train with a spotter.", "Lie with your eyes under the bar and grip it slightly wider than shoulder width.", "Pull your shoulder blades together and plant your feet.", "Unrack and lower the bar under control to your lower chest.", "Press up and slightly back over your shoulders."],
        ["Coloca las barras de seguridad justo por debajo de la altura del pecho, o entrena con alguien que te asista.", "Túmbate con los ojos bajo la barra y agárrala algo más abierta que los hombros.", "Junta las escápulas y apoya bien los pies.", "Saca la barra y bájala con control a la parte baja del pecho.", "Empuja hacia arriba y un poco hacia atrás, sobre los hombros."],
        ["Sicherheitsablagen knapp unter Brusthöhe einstellen oder mit Partner trainieren.", "Mit den Augen unter der Stange hinlegen, etwas weiter als schulterbreit greifen.", "Schulterblätter zusammenziehen, Füße fest aufstellen.", "Ausheben und die Stange kontrolliert zur unteren Brust senken.", "Nach oben und leicht nach hinten über die Schultern drücken."]),
      T(["Shoulder blades stay squeezed", "Touch, do not bounce"], ["Las escápulas siguen juntas", "Toca el pecho sin rebotar"], ["Schulterblätter bleiben zusammen", "Brust berühren, nicht abfedern"]),
      T(["Elbows flared at 90°: tuck them to about 45–70°.", "Hips lifting off the bench: keep the glutes down and lower the load."], ["Codos abiertos a 90°: ciérralos a unos 45–70°.", "La cadera se levanta del banco: glúteos abajo y menos carga."], ["Ellbogen 90° abgespreizt: auf etwa 45–70° anlegen.", "Hüfte hebt von der Bank ab: Gesäß unten lassen, Gewicht reduzieren."])),

    "One-Arm_Dumbbell_Row": X("One-Arm_Dumbbell_Row",
      T("One-arm dumbbell row", "Remo a una mano con mancuerna", "Einarmiges Kurzhantelrudern"),
      T("Lats, mid back, rear delts, biceps", "Dorsales, espalda media, deltoides posterior, bíceps", "Latissimus, mittlerer Rücken, hintere Schulter, Bizeps"),
      T(["Place one knee and hand on a flat bench, back flat.", "Hold the dumbbell with the other arm hanging straight down.", "Pull the elbow toward your hip.", "Pause with the dumbbell beside your ribs.", "Lower slowly until the arm is straight, then switch sides after the set."],
        ["Apoya una rodilla y una mano en un banco plano, con la espalda recta.", "Sujeta la mancuerna con el otro brazo estirado hacia abajo.", "Lleva el codo hacia la cadera.", "Haz una pausa con la mancuerna junto a las costillas.", "Baja despacio hasta estirar el brazo y cambia de lado al acabar la serie."],
        ["Ein Knie und eine Hand auf eine Flachbank, Rücken gerade.", "Kurzhantel mit dem anderen, gestreckten Arm halten.", "Ellbogen Richtung Hüfte ziehen.", "Mit der Hantel neben den Rippen kurz halten.", "Langsam absenken, bis der Arm gestreckt ist; nach dem Satz Seite wechseln."]),
      T(["Elbow to the hip", "Hips and shoulders stay square"], ["Codo hacia la cadera", "Cadera y hombros paralelos al suelo"], ["Ellbogen zur Hüfte", "Hüfte und Schultern bleiben parallel"]),
      T(["Twisting the torso to lift: use a lighter dumbbell.", "Pulling toward the shoulder with the biceps: aim for the hip."], ["Girar el tronco para subir: usa una mancuerna más ligera.", "Tirar hacia el hombro con el bíceps: apunta a la cadera."], ["Oberkörper zum Heben verdrehen: leichtere Hantel nehmen.", "Mit dem Bizeps zur Schulter ziehen: Richtung Hüfte zielen."])),

    "Seated_Dumbbell_Press": X("Seated_Dumbbell_Press",
      T("Seated dumbbell shoulder press", "Press de hombros sentado con mancuernas", "Schulterdrücken sitzend mit Kurzhanteln"),
      T("Front and side delts, triceps", "Deltoides anterior y lateral, tríceps", "Vordere und seitliche Schulter, Trizeps"),
      T(["Set a bench upright (around 80–90°) and sit with your back against it.", "Bring the dumbbells to shoulder height, palms facing forward.", "Keep the ribs down and the core tight.", "Press up and slightly in until the arms are almost straight.", "Lower under control to shoulder height."],
        ["Pon el banco casi vertical (unos 80–90°) y siéntate con la espalda apoyada.", "Lleva las mancuernas a la altura de los hombros con las palmas hacia delante.", "Mantén las costillas abajo y el core firme.", "Empuja hacia arriba y un poco hacia dentro hasta casi estirar los brazos.", "Baja con control hasta la altura de los hombros."],
        ["Bank fast senkrecht stellen (ca. 80–90°), Rücken anlehnen.", "Hanteln auf Schulterhöhe, Handflächen nach vorn.", "Rippen unten, Rumpf fest.", "Nach oben und leicht nach innen drücken, bis die Arme fast gestreckt sind.", "Kontrolliert auf Schulterhöhe absenken."]),
      T(["Ribs down, no big arch", "Forearms vertical"], ["Costillas abajo, sin arquear mucho", "Antebrazos verticales"], ["Rippen unten, kein starkes Hohlkreuz", "Unterarme senkrecht"]),
      T(["Arching the lower back: lower the weight and brace.", "Cutting the range short: lower to shoulder height each rep."], ["Arquear la zona lumbar: baja el peso y activa el core.", "Recorrido corto: baja hasta la altura de los hombros en cada repetición."], ["Hohlkreuz machen: Gewicht reduzieren, Rumpf anspannen.", "Zu kurze Bewegung: jede Wiederholung bis Schulterhöhe absenken."])),

    "Close-Grip_Front_Lat_Pulldown": X("Close-Grip_Front_Lat_Pulldown",
      T("Close-grip lat pulldown", "Jalón al pecho con agarre estrecho", "Latzug mit engem Griff"),
      T("Lats, lower traps, biceps", "Dorsales, trapecio inferior, bíceps", "Latissimus, unterer Trapez, Bizeps"),
      T(["Attach a close-grip or V handle and lock your thighs under the pad.", "Sit tall with straight arms and a slight lean back.", "Pull the handle to your upper chest, elbows close to the body.", "Pause for a moment with the chest up.", "Return slowly until the arms are straight and you feel the stretch."],
        ["Coloca un agarre estrecho o en V y sujeta los muslos bajo el rodillo.", "Siéntate erguido con los brazos estirados y una ligera inclinación atrás.", "Tira hacia la parte alta del pecho con los codos cerca del cuerpo.", "Haz una pausa breve con el pecho arriba.", "Vuelve despacio hasta estirar los brazos y notar el estiramiento."],
        ["Engen Griff oder V-Griff einhängen, Oberschenkel unter der Rolle fixieren.", "Aufrecht mit gestreckten Armen sitzen, leicht zurückgelehnt.", "Griff zur oberen Brust ziehen, Ellbogen nah am Körper.", "Mit aufgerichteter Brust kurz halten.", "Langsam zurück, bis die Arme gestreckt sind und du die Dehnung spürst."]),
      T(["Chest meets the handle", "Full stretch at the top"], ["El pecho va al encuentro del agarre", "Estiramiento completo arriba"], ["Brust kommt dem Griff entgegen", "Oben volle Dehnung"]),
      T(["Rounding forward at the bottom: keep the chest up.", "Yanking with the body: control the weight both ways."], ["Encorvarse al final: mantén el pecho arriba.", "Tirar con todo el cuerpo: controla el peso en ambas fases."], ["Unten rund nach vorn: Brust oben halten.", "Mit dem ganzen Körper reißen: Gewicht in beide Richtungen kontrollieren."])),

    "Face_Pull": X("Face_Pull",
      T("Face pull", "Face pull (tirón a la cara)", "Face Pull"),
      T("Rear delts, upper back, rotator cuff", "Deltoides posterior, espalda alta, manguito rotador", "Hintere Schulter, oberer Rücken, Rotatorenmanschette"),
      T(["Set a rope at upper-chest to face height.", "Grip the rope with thumbs pointing back and step back.", "Pull the rope toward your face, elbows high.", "At the end, rotate so your hands are beside your ears.", "Return slowly to straight arms."],
        ["Coloca la cuerda a la altura del pecho alto o de la cara.", "Agarra la cuerda con los pulgares hacia atrás y da un paso atrás.", "Tira de la cuerda hacia la cara con los codos altos.", "Al final, rota para que las manos queden junto a las orejas.", "Vuelve despacio hasta estirar los brazos."],
        ["Seil auf Höhe der oberen Brust bis Gesicht einstellen.", "Seil mit Daumen nach hinten greifen und zurücktreten.", "Seil zum Gesicht ziehen, Ellbogen hoch.", "Am Ende so rotieren, dass die Hände neben den Ohren sind.", "Langsam zurück zu gestreckten Armen."]),
      T(["Elbows high", "Pull the rope apart"], ["Codos altos", "Separa los extremos de la cuerda"], ["Ellbogen hoch", "Seil auseinanderziehen"]),
      T(["Too heavy, leaning back: this is a light, controlled exercise.", "Elbows dropping: keep them at shoulder height."], ["Demasiado peso, echándote atrás: es un ejercicio ligero y controlado.", "Los codos caen: mantenlos a la altura de los hombros."], ["Zu schwer, nach hinten lehnen: Das ist eine leichte, kontrollierte Übung.", "Ellbogen sinken ab: auf Schulterhöhe halten."])),

    "Hammer_Curls": X("Hammer_Curls",
      T("Hammer curl", "Curl martillo", "Hammercurls"),
      T("Biceps, brachialis, forearms", "Bíceps, braquial, antebrazos", "Bizeps, Brachialis, Unterarme"),
      T(["Stand with a dumbbell in each hand, palms facing each other.", "Keep the elbows at your sides.", "Curl the dumbbells up while keeping the thumbs on top.", "Squeeze briefly at the top.", "Lower under control until the arms are straight."],
        ["De pie con una mancuerna en cada mano, palmas enfrentadas.", "Mantén los codos pegados al cuerpo.", "Sube las mancuernas con los pulgares hacia arriba.", "Aprieta un momento arriba.", "Baja con control hasta estirar los brazos."],
        ["Stehen, je eine Kurzhantel, Handflächen zueinander.", "Ellbogen am Körper halten.", "Hanteln hochcurlen, Daumen bleiben oben.", "Oben kurz anspannen.", "Kontrolliert absenken, bis die Arme gestreckt sind."]),
      T(["Thumbs up the whole time", "No swinging"], ["Pulgares arriba todo el tiempo", "Sin balanceo"], ["Daumen immer oben", "Kein Schwung"]),
      T(["Swinging the body: lighten the dumbbells.", "Elbows moving forward: keep them pinned."], ["Balancear el cuerpo: usa menos peso.", "Los codos se adelantan: mantenlos pegados."], ["Körper schwingen: leichtere Hanteln.", "Ellbogen wandern nach vorn: am Körper halten."])),

    "Cable_Rope_Overhead_Triceps_Extension": X("Cable_Rope_Overhead_Triceps_Extension",
      T("Overhead cable triceps extension", "Extensión de tríceps sobre la cabeza en polea", "Trizepsstrecken über Kopf am Kabelzug"),
      T("Triceps (long head)", "Tríceps (cabeza larga)", "Trizeps (langer Kopf)"),
      T(["Attach a rope to a low or mid pulley and grab it.", "Turn away from the machine and bring the rope behind your head.", "Stagger your stance, lean slightly forward, elbows pointing forward.", "Straighten the arms overhead.", "Lower slowly behind your head for a deep stretch."],
        ["Coloca una cuerda en la polea baja o media y agárrala.", "Date la vuelta y lleva la cuerda detrás de la cabeza.", "Un pie adelantado, ligera inclinación hacia delante, codos apuntando al frente.", "Estira los brazos por encima de la cabeza.", "Baja despacio detrás de la cabeza para un estiramiento profundo."],
        ["Seil am unteren oder mittleren Kabelzug befestigen und greifen.", "Von der Maschine wegdrehen, Seil hinter den Kopf bringen.", "Schrittstellung, leicht vorgeneigt, Ellbogen zeigen nach vorn.", "Arme über dem Kopf strecken.", "Langsam hinter den Kopf absenken, tief dehnen."]),
      T(["Elbows stay in place", "Feel the stretch"], ["Los codos no se mueven", "Nota el estiramiento"], ["Ellbogen bleiben an Ort und Stelle", "Dehnung spüren"]),
      T(["Elbows flaring wide: keep them about shoulder width.", "Arching the lower back: brace your core and stagger your feet."], ["Codos muy abiertos: mantenlos al ancho de hombros.", "Arquear la zona lumbar: activa el core y adelanta un pie."], ["Ellbogen weit abgespreizt: etwa schulterbreit halten.", "Hohlkreuz: Rumpf anspannen, Schrittstellung."])),

    "Romanian_Deadlift": X("Romanian_Deadlift",
      T("Romanian deadlift", "Peso muerto rumano", "Rumänisches Kreuzheben"),
      T("Hamstrings, glutes, lower back", "Isquiotibiales, glúteos, zona lumbar", "Beinbeuger, Gesäß, unterer Rücken"),
      T(["Stand tall with the bar in your hands, feet hip width apart.", "Unlock the knees slightly and brace your core.", "Push your hips back, sliding the bar down along your thighs.", "Stop when you feel a strong hamstring stretch, usually just below the knees, with a neutral back.", "Drive the hips forward to stand up, squeezing the glutes."],
        ["De pie con la barra en las manos y los pies al ancho de cadera.", "Desbloquea un poco las rodillas y activa el core.", "Lleva la cadera atrás deslizando la barra por los muslos.", "Para cuando notes un buen estiramiento de isquios, normalmente justo bajo las rodillas, con la espalda neutra.", "Empuja la cadera adelante para subir y aprieta los glúteos."],
        ["Aufrecht mit der Stange in den Händen, Füße hüftbreit.", "Knie leicht entriegeln, Rumpf anspannen.", "Hüfte nach hinten schieben, Stange an den Oberschenkeln entlang gleiten lassen.", "Stoppen, wenn du eine starke Dehnung der Beinbeuger spürst, meist knapp unter den Knien, Rücken neutral.", "Hüfte nach vorn drücken, aufrichten, Gesäß anspannen."]),
      T(["Hips back, not down", "Bar touches the legs the whole time"], ["Cadera atrás, no abajo", "La barra roza las piernas todo el tiempo"], ["Hüfte nach hinten, nicht nach unten", "Stange berührt die ganze Zeit die Beine"]),
      T(["Rounding the back to reach lower: stop where your back stays neutral.", "Bending the knees into a squat: keep the knee angle almost fixed."], ["Redondear la espalda para bajar más: para donde la espalda siga neutra.", "Flexionar las rodillas como en una sentadilla: mantén el ángulo de rodilla casi fijo."], ["Rücken runden, um tiefer zu kommen: dort stoppen, wo er neutral bleibt.", "Knie beugen wie bei der Kniebeuge: Kniewinkel fast gleich halten."])),

    "Split_Squat_with_Dumbbells": X("Split_Squat_with_Dumbbells",
      T("Dumbbell split squat", "Sentadilla split con mancuernas", "Split Squat mit Kurzhanteln"),
      T("Quads, glutes, adductors", "Cuádriceps, glúteos, aductores", "Quadrizeps, Gesäß, Adduktoren"),
      T(["Hold a dumbbell in each hand and take a long step forward.", "Keep the back heel up and the feet hip width apart.", "Lower the back knee straight down toward the floor.", "Keep the torso tall and the front knee in line with the toes.", "Push through the front foot to rise; do all reps, then switch legs."],
        ["Sujeta una mancuerna en cada mano y da un paso largo hacia delante.", "Talón trasero levantado y pies al ancho de cadera.", "Baja la rodilla de atrás en vertical hacia el suelo.", "Tronco erguido y rodilla delantera en línea con el pie.", "Empuja con el pie delantero para subir; haz todas las repeticiones y cambia de pierna."],
        ["Je eine Kurzhantel in der Hand, großer Schritt nach vorn.", "Hintere Ferse oben, Füße hüftbreit.", "Hinteres Knie senkrecht Richtung Boden absenken.", "Oberkörper aufrecht, vorderes Knie in Zehenrichtung.", "Über den vorderen Fuß hochdrücken; alle Wiederholungen, dann Bein wechseln."]),
      T(["Straight down, straight up", "Weight on the front foot"], ["Baja y sube en vertical", "El peso en el pie delantero"], ["Senkrecht runter, senkrecht hoch", "Gewicht auf dem vorderen Fuß"]),
      T(["Feet on a tightrope and losing balance: keep them hip width apart.", "Front knee caving in: push it out over the toes."], ["Pies en línea y perder el equilibrio: sepáralos al ancho de cadera.", "Rodilla delantera hacia dentro: empújala hacia fuera sobre el pie."], ["Füße auf einer Linie und Gleichgewicht verlieren: hüftbreit stellen.", "Vorderes Knie knickt ein: über die Zehen nach außen drücken."])),

    "Seated_Leg_Curl": X("Seated_Leg_Curl",
      T("Seated leg curl", "Curl femoral sentado", "Beinbeuger sitzend"),
      T("Hamstrings", "Isquiotibiales", "Beinbeuger"),
      T(["Adjust the seat so your knees line up with the pivot point.", "Place the lower pad just above your heels and lock the thigh pad.", "Lean slightly forward and hold the handles.", "Curl your heels down and back as far as you can.", "Return slowly until the legs are almost straight."],
        ["Ajusta el asiento para alinear las rodillas con el eje.", "Pon el rodillo inferior justo por encima de los talones y fija el de los muslos.", "Inclínate un poco hacia delante y agarra las asas.", "Lleva los talones hacia abajo y atrás todo lo que puedas.", "Vuelve despacio hasta casi estirar las piernas."],
        ["Sitz so einstellen, dass die Knie auf der Drehachse liegen.", "Unteres Polster knapp über die Fersen, Oberschenkelpolster fixieren.", "Leicht nach vorn lehnen, Griffe halten.", "Fersen so weit wie möglich nach unten hinten ziehen.", "Langsam zurück, bis die Beine fast gestreckt sind."]),
      T(["Lean forward for more stretch", "Control the return"], ["Inclínate para estirar más", "Controla la vuelta"], ["Nach vorn lehnen für mehr Dehnung", "Rückweg kontrollieren"]),
      T(["Thigh pad too loose and lifting off: tighten it before you start.", "Short, fast reps: use the full range slowly."], ["Rodillo de muslos flojo y te levantas: ajústalo antes de empezar.", "Repeticiones cortas y rápidas: recorrido completo y lento."], ["Oberschenkelpolster zu locker, du hebst ab: vorher festziehen.", "Kurze, schnelle Wiederholungen: volle Bewegung, langsam."])),

    "Barbell_Hip_Thrust": X("Barbell_Hip_Thrust",
      T("Barbell hip thrust", "Hip thrust con barra", "Hip Thrust mit Langhantel"),
      T("Glutes, hamstrings", "Glúteos, isquiotibiales", "Gesäß, Beinbeuger"),
      T(["Sit on the floor with your upper back against a bench and the padded bar over your hips.", "Plant your feet hip width apart so the shins are vertical at the top.", "Tuck your chin and brace your core.", "Drive the hips up until the body is straight from shoulders to knees.", "Pause for 1 s and lower under control."],
        ["Siéntate en el suelo con la espalda alta apoyada en un banco y la barra acolchada sobre la cadera.", "Apoya los pies al ancho de cadera para que las espinillas queden verticales arriba.", "Recoge la barbilla y activa el core.", "Sube la cadera hasta que el cuerpo forme una línea de hombros a rodillas.", "Haz una pausa de 1 s y baja con control."],
        ["Auf den Boden setzen, oberer Rücken an einer Bank, gepolsterte Stange über der Hüfte.", "Füße hüftbreit so aufstellen, dass die Schienbeine oben senkrecht sind.", "Kinn einziehen, Rumpf anspannen.", "Hüfte hochdrücken, bis der Körper von Schultern bis Knien gerade ist.", "1 Sek. halten und kontrolliert absenken."]),
      T(["Ribs down, squeeze the glutes", "Look forward, not up"], ["Costillas abajo, aprieta los glúteos", "Mira al frente, no al techo"], ["Rippen unten, Gesäß anspannen", "Nach vorn schauen, nicht nach oben"]),
      T(["Arching the lower back at the top: stop when the hips are level and tuck the ribs.", "Feet too far away: the hamstrings take over; bring them closer."], ["Arquear la zona lumbar arriba: para cuando la cadera esté alineada y baja las costillas.", "Pies demasiado lejos: trabajan más los isquios; acércalos."], ["Hohlkreuz oben: stoppen, wenn die Hüfte auf Linie ist, Rippen runter.", "Füße zu weit weg: Die Beinbeuger übernehmen; näher heranstellen."])),

    "Seated_Calf_Raise": X("Seated_Calf_Raise",
      T("Seated calf raise", "Elevación de talones sentado", "Wadenheben sitzend"),
      T("Calves (soleus)", "Gemelos (sóleo)", "Waden (Schollenmuskel)"),
      T(["Sit at the machine with the balls of your feet on the platform.", "Place the pad snugly on your lower thighs.", "Release the safety lever.", "Lower your heels as far as possible and pause.", "Rise as high as you can and squeeze."],
        ["Siéntate en la máquina con la parte delantera de los pies en la plataforma.", "Ajusta el rodillo sobre la parte baja de los muslos.", "Suelta la palanca de seguridad.", "Baja los talones todo lo posible y haz una pausa.", "Sube lo más alto que puedas y aprieta."],
        ["An die Maschine setzen, Fußballen auf der Plattform.", "Polster eng auf die unteren Oberschenkel legen.", "Sicherungshebel lösen.", "Fersen so tief wie möglich absenken und halten.", "So hoch wie möglich drücken und anspannen."]),
      T(["Full range every rep", "Pause at the bottom"], ["Recorrido completo en cada repetición", "Pausa abajo"], ["Volle Bewegung bei jeder Wiederholung", "Unten halten"]),
      T(["Bouncing at the bottom: pause for a second.", "Too much weight and tiny reps: lighten it."], ["Rebotar abajo: haz una pausa de un segundo.", "Demasiado peso y repeticiones mínimas: quita carga."], ["Unten federn: eine Sekunde halten.", "Zu viel Gewicht und Mini-Wiederholungen: leichter machen."])),

    "Cable_Crunch": X("Cable_Crunch",
      T("Cable crunch", "Crunch en polea", "Kabel-Crunch"),
      T("Abs", "Abdominales", "Bauchmuskeln"),
      T(["Attach a rope to the high pulley and kneel facing the machine.", "Hold the rope beside your head.", "Keep your hips still above your knees.", "Curl your spine down, bringing the elbows toward your thighs.", "Return slowly until the abs are stretched."],
        ["Coloca una cuerda en la polea alta y arrodíllate de cara a la máquina.", "Sujeta la cuerda junto a la cabeza.", "Mantén la cadera quieta encima de las rodillas.", "Enrolla la columna hacia abajo llevando los codos hacia los muslos.", "Vuelve despacio hasta estirar el abdomen."],
        ["Seil am oberen Kabelzug befestigen, mit Blick zur Maschine knien.", "Seil neben dem Kopf halten.", "Hüfte ruhig über den Knien halten.", "Wirbelsäule nach unten einrollen, Ellbogen Richtung Oberschenkel.", "Langsam zurück, bis der Bauch gedehnt ist."]),
      T(["Ribs toward the pelvis", "Hips stay still"], ["Costillas hacia la pelvis", "La cadera no se mueve"], ["Rippen Richtung Becken", "Hüfte bleibt ruhig"]),
      T(["Sitting back onto the heels: the movement should come from the spine.", "Pulling with the arms: hands stay fixed next to the head."], ["Sentarse sobre los talones: el movimiento sale de la columna.", "Tirar con los brazos: las manos se quedan fijas junto a la cabeza."], ["Auf die Fersen setzen: Die Bewegung kommt aus der Wirbelsäule.", "Mit den Armen ziehen: Hände bleiben neben dem Kopf."])),

    "Cable_Crossover": X("Cable_Crossover",
      T("Cable crossover", "Cruce de poleas", "Kabelzug-Crossover"),
      T("Chest, front delts", "Pecho, deltoides anterior", "Brust, vordere Schulter"),
      T(["Set both pulleys at shoulder height or higher and grab one handle in each hand.", "Step forward into a staggered stance, chest up.", "Keep a soft bend in the elbows.", "Bring your hands together in front of your chest in a wide arc.", "Open back slowly until you feel a stretch in the chest."],
        ["Coloca las dos poleas a la altura del hombro o más arriba y agarra un maneral en cada mano.", "Da un paso al frente con un pie adelantado y el pecho alto.", "Mantén los codos ligeramente flexionados.", "Junta las manos frente al pecho describiendo un arco amplio.", "Abre despacio hasta notar el estiramiento en el pecho."],
        ["Beide Kabelzüge auf Schulterhöhe oder höher, je einen Griff in die Hand.", "Schritt nach vorn in Schrittstellung, Brust raus.", "Ellbogen leicht gebeugt halten.", "Hände in einem weiten Bogen vor der Brust zusammenführen.", "Langsam öffnen, bis du die Dehnung in der Brust spürst."]),
      T(["Hug a big tree", "Elbow angle stays the same"], ["Abraza un árbol grande", "El ángulo del codo no cambia"], ["Einen großen Baum umarmen", "Ellbogenwinkel bleibt gleich"]),
      T(["Turning it into a press by bending the elbows: lighten the load.", "Shoulders rolling forward: keep the chest up and the shoulder blades back."], ["Convertirlo en un press doblando los codos: baja el peso.", "Hombros hacia delante: pecho arriba y escápulas atrás."], ["Durch Beugen der Ellbogen ein Drücken daraus machen: Gewicht reduzieren.", "Schultern rollen nach vorn: Brust raus, Schulterblätter zurück."])),

    "EZ-Bar_Curl": X("EZ-Bar_Curl",
      T("EZ-bar curl", "Curl con barra Z", "SZ-Curls"),
      T("Biceps, forearms", "Bíceps, antebrazos", "Bizeps, Unterarme"),
      T(["Hold the EZ bar on the angled grips, shoulder width apart.", "Stand tall with the elbows at your sides.", "Curl the bar up toward your shoulders.", "Squeeze the biceps at the top.", "Lower for 2–3 s to straight arms."],
        ["Agarra la barra Z por la zona angulada, al ancho de hombros.", "De pie, erguido, con los codos pegados al cuerpo.", "Sube la barra hacia los hombros.", "Aprieta el bíceps arriba.", "Baja en 2–3 s hasta estirar los brazos."],
        ["SZ-Stange an den gewinkelten Griffen schulterbreit fassen.", "Aufrecht stehen, Ellbogen am Körper.", "Stange Richtung Schultern curlen.", "Oben Bizeps anspannen.", "In 2–3 Sek. bis zu gestreckten Armen absenken."]),
      T(["Elbows still", "Control the lowering"], ["Codos quietos", "Controla la bajada"], ["Ellbogen ruhig", "Absenken kontrollieren"]),
      T(["Leaning back to lift the bar: reduce the weight.", "Elbows drifting forward at the top: stop just before they move."], ["Echarse atrás para subir la barra: baja el peso.", "Los codos se adelantan arriba: para justo antes de que se muevan."], ["Nach hinten lehnen, um die Stange hochzubringen: Gewicht reduzieren.", "Ellbogen wandern oben nach vorn: kurz davor stoppen."])),

    "T-Bar_Row_with_Handle": X("T-Bar_Row_with_Handle",
      T("T-bar row", "Remo en T", "T-Bar-Rudern"),
      T("Mid back, lats, rear delts", "Espalda media, dorsales, deltoides posterior", "Mittlerer Rücken, Latissimus, hintere Schulter"),
      T(["Stand over the bar with a V-handle under the plates.", "Hinge at the hips to about 45°, knees soft, back neutral.", "Brace your core and let the arms hang straight.", "Pull the handle to your lower chest, squeezing the shoulder blades.", "Lower under control without rounding the back."],
        ["Colócate sobre la barra con un agarre en V bajo los discos.", "Inclina el tronco desde la cadera unos 45°, rodillas algo flexionadas, espalda neutra.", "Activa el core y deja los brazos estirados.", "Tira hacia la parte baja del pecho juntando las escápulas.", "Baja con control sin redondear la espalda."],
        ["Über die Stange stellen, V-Griff unter den Scheiben.", "Aus der Hüfte ca. 45° vorbeugen, Knie locker, Rücken neutral.", "Rumpf anspannen, Arme hängen gestreckt.", "Griff zur unteren Brust ziehen, Schulterblätter zusammen.", "Kontrolliert absenken, ohne den Rücken zu runden."]),
      T(["Chest proud, back flat", "Torso angle stays fixed"], ["Pecho fuera, espalda plana", "El ángulo del tronco no cambia"], ["Brust raus, Rücken flach", "Oberkörperwinkel bleibt gleich"]),
      T(["Standing up more and more to move the weight: lower the load.", "Rounding the lower back: brace harder and reduce the weight."], ["Incorporarte cada vez más para mover el peso: baja la carga.", "Redondear la zona lumbar: activa más el core y quita peso."], ["Sich immer mehr aufrichten, um das Gewicht zu bewegen: Gewicht reduzieren.", "Unteren Rücken runden: stärker anspannen und leichter machen."])),

    "Incline_Dumbbell_Curl": X("Incline_Dumbbell_Curl",
      T("Incline dumbbell curl", "Curl inclinado con mancuernas", "Schrägbank-Curls mit Kurzhanteln"),
      T("Biceps (long head)", "Bíceps (cabeza larga)", "Bizeps (langer Kopf)"),
      T(["Set a bench to about 45–60° and sit back with a dumbbell in each hand.", "Let the arms hang straight down behind your torso.", "Curl the dumbbells up without moving the upper arms forward.", "Squeeze at the top.", "Lower slowly to a full stretch."],
        ["Ajusta el banco a unos 45–60° y siéntate apoyado con una mancuerna en cada mano.", "Deja los brazos colgando por detrás del tronco.", "Sube las mancuernas sin adelantar los brazos.", "Aprieta arriba.", "Baja despacio hasta el estiramiento completo."],
        ["Bank auf etwa 45–60° stellen, anlehnen, je eine Kurzhantel in der Hand.", "Arme hinter dem Oberkörper gerade hängen lassen.", "Hanteln hochcurlen, ohne die Oberarme nach vorn zu bewegen.", "Oben anspannen.", "Langsam bis zur vollen Dehnung absenken."]),
      T(["Upper arms stay vertical", "Slow stretch at the bottom"], ["Los brazos se quedan verticales", "Estiramiento lento abajo"], ["Oberarme bleiben senkrecht", "Langsame Dehnung unten"]),
      T(["Lifting the shoulders off the bench: lighten the dumbbells.", "Not straightening the arms fully: you lose the best part of the exercise."], ["Despegar los hombros del banco: usa mancuernas más ligeras.", "No estirar del todo los brazos: pierdes la mejor parte del ejercicio."], ["Schultern von der Bank heben: leichtere Hanteln.", "Arme nicht ganz strecken: Du verlierst den besten Teil der Übung."])),

    "Hack_Squat": X("Hack_Squat",
      T("Hack squat (machine)", "Sentadilla hack en máquina", "Hackenschmidt-Kniebeuge (Maschine)"),
      T("Quads, glutes", "Cuádriceps, glúteos", "Quadrizeps, Gesäß"),
      T(["Step in with your back flat against the pad and shoulders under the pads.", "Place your feet shoulder width apart in the middle of the platform.", "Release the safety handles.", "Lower under control as deep as you can with heels down and hips on the pad.", "Push back up without locking the knees, then reset the safeties after the set."],
        ["Entra con la espalda apoyada en el respaldo y los hombros bajo las almohadillas.", "Coloca los pies al ancho de hombros en el centro de la plataforma.", "Quita los seguros.", "Baja con control tan profundo como puedas con los talones apoyados y la cadera en el respaldo.", "Sube sin bloquear las rodillas y vuelve a poner los seguros al terminar."],
        ["Einsteigen, Rücken flach am Polster, Schultern unter den Polstern.", "Füße schulterbreit in die Mitte der Plattform stellen.", "Sicherungen lösen.", "Kontrolliert so tief wie möglich absenken, Fersen unten, Hüfte am Polster.", "Hochdrücken ohne Knie durchzustrecken; nach dem Satz Sicherungen wieder einlegen."]),
      T(["Heels stay down", "Smooth tempo, no bounce"], ["Talones apoyados", "Ritmo fluido, sin rebote"], ["Fersen bleiben unten", "Gleichmäßiges Tempo, kein Federn"]),
      T(["Heels lifting: move the feet slightly higher on the platform.", "Hips rolling off the pad at the bottom: reduce the depth."], ["Se levantan los talones: sube un poco los pies en la plataforma.", "La cadera se despega abajo: reduce la profundidad."], ["Fersen heben ab: Füße etwas höher auf die Plattform.", "Hüfte löst sich unten vom Polster: weniger tief gehen."])),

    "Cable_Seated_Lateral_Raise": X("Cable_Seated_Lateral_Raise",
      T("Cable lateral raise", "Elevación lateral en polea", "Seitheben am Kabelzug"),
      T("Side delts", "Deltoides lateral", "Seitliche Schulter"),
      T(["Set the pulley at the lowest position and sit or stand side-on to the machine.", "Grab the handle with the far hand, cable crossing in front of your body.", "Keep a slight bend in the elbow.", "Raise the arm out to the side up to shoulder height.", "Lower slowly, keeping tension on the cable; finish all reps, then switch sides."],
        ["Pon la polea en la posición más baja y colócate de lado a la máquina, sentado o de pie.", "Agarra el maneral con la mano más alejada, con el cable cruzando por delante.", "Mantén el codo ligeramente flexionado.", "Eleva el brazo hacia el lado hasta la altura del hombro.", "Baja despacio sin perder la tensión; termina las repeticiones y cambia de lado."],
        ["Kabelzug ganz unten einstellen, seitlich zur Maschine sitzen oder stehen.", "Griff mit der entfernten Hand fassen, Kabel kreuzt vor dem Körper.", "Ellbogen leicht gebeugt halten.", "Arm seitlich bis Schulterhöhe heben.", "Langsam absenken, Spannung halten; alle Wiederholungen, dann Seite wechseln."]),
      T(["Lead with the elbow", "Never let the weight stack rest"], ["Guía con el codo", "No dejes que las placas se apoyen"], ["Mit dem Ellbogen führen", "Gewichtsblock nie ablegen"]),
      T(["Leaning away from the machine to cheat: stay upright.", "Shrugging the shoulder: keep it down and relaxed."], ["Inclinarte lejos de la máquina para hacer trampa: mantente erguido.", "Encoger el hombro: mantenlo abajo y relajado."], ["Von der Maschine weglehnen und schummeln: aufrecht bleiben.", "Schulter hochziehen: unten und locker halten."])),

    "Reverse_Machine_Flyes": X("Reverse_Machine_Flyes",
      T("Reverse machine fly", "Aperturas inversas en máquina", "Reverse Butterfly an der Maschine"),
      T("Rear delts, upper back", "Deltoides posterior, espalda alta", "Hintere Schulter, oberer Rücken"),
      T(["Sit facing the pad with the handles at shoulder height.", "Grab the handles with long arms and a slight bend in the elbows.", "Keep your chest against the pad.", "Open the arms out wide until they are in line with your body.", "Return slowly without letting the weights touch."],
        ["Siéntate de cara al respaldo con los agarres a la altura de los hombros.", "Agarra los manerales con los brazos largos y los codos algo flexionados.", "Mantén el pecho apoyado en el respaldo.", "Abre los brazos hasta que queden alineados con el cuerpo.", "Vuelve despacio sin que las placas se toquen."],
        ["Mit Blick zum Polster sitzen, Griffe auf Schulterhöhe.", "Griffe mit langen Armen und leicht gebeugten Ellbogen fassen.", "Brust am Polster lassen.", "Arme weit öffnen, bis sie in Linie mit dem Körper sind.", "Langsam zurück, ohne die Gewichte abzulegen."]),
      T(["Push the hands out wide", "Chest stays on the pad"], ["Empuja las manos hacia fuera", "El pecho no se despega"], ["Hände weit nach außen schieben", "Brust bleibt am Polster"]),
      T(["Squeezing the shoulder blades hard with heavy weight: the target is the rear delts, keep it light.", "Leaning back from the pad: lower the load."], ["Juntar mucho las escápulas con mucho peso: el objetivo es el deltoides posterior, usa poco peso.", "Separarte del respaldo: baja la carga."], ["Mit viel Gewicht die Schulterblätter stark zusammenziehen: Ziel ist die hintere Schulter, leicht bleiben.", "Vom Polster wegrücken: Gewicht reduzieren."])),

    "Preacher_Curl": X("Preacher_Curl",
      T("Preacher curl", "Curl en banco Scott", "Scott-Curls"),
      T("Biceps", "Bíceps", "Bizeps"),
      T(["Adjust the seat so your armpits rest on top of the pad.", "Hold the EZ bar or barbell with a shoulder-width underhand grip.", "Curl the bar up while keeping the upper arms on the pad.", "Squeeze at the top without lifting the elbows.", "Lower slowly until the arms are almost straight."],
        ["Ajusta el asiento para que las axilas queden sobre el borde del banco.", "Agarra la barra Z o recta con las palmas hacia arriba, al ancho de hombros.", "Sube la barra manteniendo los brazos apoyados en el banco.", "Aprieta arriba sin levantar los codos.", "Baja despacio hasta casi estirar los brazos."],
        ["Sitz so einstellen, dass die Achseln oben auf dem Polster liegen.", "SZ- oder Langhantel im Untergriff schulterbreit fassen.", "Stange hochcurlen, Oberarme bleiben auf dem Polster.", "Oben anspannen, ohne die Ellbogen zu heben.", "Langsam absenken, bis die Arme fast gestreckt sind."]),
      T(["Upper arms glued to the pad", "Slow at the bottom"], ["Brazos pegados al banco", "Lento en la parte baja"], ["Oberarme am Polster", "Unten langsam"]),
      T(["Dropping fast into the bottom: this stresses the elbow; always control the stretch.", "Lifting the hips or shoulders off the seat: reduce the weight."], ["Dejarse caer rápido abajo: sobrecarga el codo; controla siempre el estiramiento.", "Levantar la cadera o los hombros del asiento: baja el peso."], ["Schnell nach unten fallen lassen: belastet den Ellbogen; Dehnung immer kontrollieren.", "Hüfte oder Schultern vom Sitz heben: Gewicht reduzieren."])),

    "Lying_Triceps_Press": X("Lying_Triceps_Press",
      T("EZ-bar skull crusher", "Press francés con barra Z", "French Press mit SZ-Stange"),
      T("Triceps", "Tríceps", "Trizeps"),
      T(["Lie on a flat bench holding the EZ bar above your chest with straight arms.", "Tilt the arms slightly back toward your head.", "Bend only at the elbows and lower the bar behind your forehead.", "Keep the elbows pointing at the ceiling and about shoulder width apart.", "Straighten the arms back to the start."],
        ["Túmbate en un banco plano con la barra Z sobre el pecho y los brazos estirados.", "Inclina un poco los brazos hacia la cabeza.", "Flexiona solo los codos y baja la barra por detrás de la frente.", "Mantén los codos hacia el techo y al ancho de hombros.", "Estira los brazos hasta volver al inicio."],
        ["Auf eine Flachbank legen, SZ-Stange mit gestreckten Armen über der Brust.", "Arme leicht Richtung Kopf neigen.", "Nur in den Ellbogen beugen und die Stange hinter die Stirn absenken.", "Ellbogen zur Decke, etwa schulterbreit.", "Arme wieder strecken bis zur Ausgangsposition."]),
      T(["Elbows still, forearms move", "Controlled lowering"], ["Codos quietos, se mueven los antebrazos", "Bajada controlada"], ["Ellbogen ruhig, Unterarme bewegen sich", "Kontrolliertes Absenken"]),
      T(["Elbows flaring out: keep them narrow and lower the load.", "Turning it into a press with the shoulders: move only at the elbow."], ["Abrir los codos: mantenlos cerrados y baja el peso.", "Convertirlo en un press con los hombros: mueve solo el codo."], ["Ellbogen spreizen sich ab: eng halten und Gewicht reduzieren.", "Mit den Schultern mitdrücken: nur im Ellbogen bewegen."]))
  };

  window.PLAN_DATA = {
    plan: "mass",
    intro: T("A 12-week upper/lower hypertrophy program to gain quality muscle, not just weight: 4 sessions a week (plus an optional arms and shoulders day), progressive volume and double progression, combined with a moderate calorie surplus.",
             "Un programa de hipertrofia de 12 semanas en torso/pierna para ganar músculo de calidad, no solo kilos: 4 sesiones por semana (más un día opcional de brazos y hombros), volumen progresivo y doble progresión, junto a un superávit calórico moderado.",
             "Ein 12-wöchiges Ober-/Unterkörper-Hypertrophieprogramm für hochwertige Muskelmasse statt nur Gewicht: 4 Einheiten pro Woche (plus optionaler Arm- und Schultertag), steigendes Volumen und doppelte Progression, kombiniert mit einem moderaten Kalorienüberschuss."),
    perWeek: "4 (+1)",
    sessionLength: "60–75 min",
    phases: [
      { name: T("Foundation", "Base", "Grundlage"),
        focus: T("Technique, working weights and a gradual increase in volume and effort, from RIR 2–3 down to RIR 1.", "Técnica, pesos de trabajo y aumento gradual del volumen y del esfuerzo, de RIR 2–3 a RIR 1.", "Technik, Arbeitsgewichte und schrittweise mehr Volumen und Intensität, von RIR 2–3 bis RIR 1."),
        weeks: [1, 2, 3, 4] },
      { name: T("Build", "Progresión", "Aufbau"),
        focus: T("More sets, new variations and an optional 5th day; deload in week 8.", "Más series, nuevas variantes y un 5.º día opcional; descarga en la semana 8.", "Mehr Sätze, neue Varianten und ein optionaler 5. Tag; Deload in Woche 8."),
        weeks: [5, 6, 7, 8] },
      { name: T("Peak", "Pico", "Höhepunkt"),
        focus: T("Heavier compounds (6–8 reps) and the highest volume of the program.", "Compuestos más pesados (6–8 repeticiones) y el mayor volumen del programa.", "Schwerere Grundübungen (6–8 Wiederholungen) und das höchste Volumen des Programms."),
        weeks: [9, 10, 11] },
      { name: T("Consolidate", "Consolidación", "Festigung"),
        focus: T("Deload, final measurements and planning the next block.", "Descarga, medidas finales y planificación del siguiente bloque.", "Deload, finale Maße und Planung des nächsten Blocks."),
        weeks: [12] }
    ],
    weeks: weeks,
    exercises: exercises
  };
})();
