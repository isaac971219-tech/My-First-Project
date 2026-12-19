/* Functional – programa de 12 semanas (área de miembros).
   4 días/semana: Fuerza A · Carrera suave zona 2 · Fuerza B · Intervalos (carrera o bici).
   Movilidad diaria de 10 min (cadera, tobillo, columna torácica) = calentamiento de los días de fuerza.
   Imágenes: free-exercise-db (dominio público). img:null = tarjeta sin foto. */
(function () {
  function T(en, es, de) { return { en: en, es: es, de: de }; }
  function side(s) { return T(s + " / side", s + " / lado", s + " / Seite"); }
  function cat(a, b) { return T(a.en + " " + b.en, a.es + " " + b.es, a.de + " " + b.de); }

  /* ---------- Textos cortos reutilizados ---------- */
  var N = {
    cat: T("Move one vertebra at a time and breathe out as you round your back.",
           "Mueve la columna vértebra a vértebra y suelta el aire al redondear la espalda.",
           "Wirbel für Wirbel bewegen, beim Rundmachen ausatmen."),
    hip: T("Sit tall and rotate from the hips, not from the lower back.",
           "Siéntate erguido y gira desde la cadera, no desde la zona lumbar.",
           "Aufrecht sitzen, aus der Hüfte drehen, nicht aus dem unteren Rücken."),
    wgs: T("Lunge, bring the elbow toward the front foot, then rotate the arm up to the ceiling.",
           "Zancada, lleva el codo hacia el pie delantero y luego gira el brazo hacia el techo.",
           "Ausfallschritt, Ellbogen Richtung vorderer Fuß, dann den Arm zur Decke drehen."),
    bug: T("Lower back pressed into the floor, breathe out as you extend arm and leg.",
           "Zona lumbar pegada al suelo, suelta el aire al extender brazo y pierna.",
           "Unteren Rücken in den Boden drücken, beim Strecken von Arm und Bein ausatmen."),
    ankle: T("Heel stays down, knee travels toward the wall over the toes.",
             "El talón no se levanta; la rodilla avanza hacia la pared por encima de los dedos.",
             "Ferse bleibt unten, das Knie wandert über die Zehen Richtung Wand."),
    book: T("Follow the hand with your eyes; knees stay together on the floor.",
            "Sigue la mano con la mirada; las rodillas siguen juntas en el suelo.",
            "Folge der Hand mit dem Blick; die Knie bleiben zusammen am Boden."),
    push: T("Easier: hands on a bench. Harder: feet elevated.",
            "Más fácil: manos en un banco. Más difícil: pies elevados.",
            "Leichter: Hände auf einer Bank. Schwerer: Füße erhöht."),
    bwBulg: T("Bodyweight only this week; hold a wall or chair for balance.",
              "Esta semana sin peso; sujétate a una pared o silla para el equilibrio.",
              "Diese Woche ohne Gewicht; halte dich für die Balance an Wand oder Stuhl fest."),
    carry: T("Heavy, but posture stays perfect. Rest about 60 s between walks.",
             "Pesado, pero con la postura perfecta. Descansa unos 60 s entre recorridos.",
             "Schwer, aber mit perfekter Haltung. Etwa 60 s Pause zwischen den Strecken."),
    swing: T("Explosive hips, crisp reps. End the set as soon as technique fades.",
             "Cadera explosiva, repeticiones limpias. Corta la serie en cuanto la técnica empeore.",
             "Explosive Hüfte, saubere Wiederholungen. Beende den Satz, sobald die Technik nachlässt."),
    pallof: T("Hold 2 s with arms extended. Use a band or cable.",
              "Sostén 2 s con los brazos estirados. Con banda o polea.",
              "2 s mit gestreckten Armen halten. Mit Band oder Kabelzug."),
    plank: T("Easier: knees bent. Harder: lift the top leg.",
             "Más fácil: rodillas flexionadas. Más difícil: eleva la pierna de arriba.",
             "Leichter: Knie gebeugt. Schwerer: oberes Bein anheben."),
    drills: T("Do them after the first 10 easy minutes, before the fast blocks.",
              "Hazlos tras los primeros 10 min suaves, antes de los bloques rápidos.",
              "Nach den ersten 10 lockeren Minuten, vor den schnellen Abschnitten."),
    stretch: T("Gentle, never painful. Breathe slowly.",
               "Suave, nunca doloroso. Respira despacio.",
               "Sanft, nie schmerzhaft. Langsam atmen.")
  };

  var DAYNOTE = {
    str: T("Warm-up = the 10-min mobility routine (first exercises). Then pair the strength exercises (1+2, 3+4) to finish in 40–50 min. Stop the exercise if you feel sharp or joint pain.",
           "Calentamiento = la rutina de movilidad de 10 min (primeros ejercicios). Después, combina los ejercicios de fuerza por parejas (1+2, 3+4) para terminar en 40–50 min. Para el ejercicio si sientes dolor agudo o en una articulación.",
           "Aufwärmen = die 10-Min.-Mobilitätsroutine (erste Übungen). Danach die Kraftübungen paarweise kombinieren (1+2, 3+4), um in 40–50 Min. fertig zu sein. Brich die Übung ab, wenn du stechende oder Gelenkschmerzen spürst."),
    z2: T("Ideally the day after strength A. 5 min brisk walk + leg swings first. Zone 2 = RPE 3–4/10: you can speak in full sentences. Later at home: the 10-min mobility routine.",
          "Idealmente el día después de la fuerza A. Primero 5 min de caminata rápida y balanceos de pierna. Zona 2 = RPE 3–4/10: puedes hablar con frases completas. Más tarde, en casa: la rutina de movilidad de 10 min.",
          "Am besten am Tag nach Kraft A. Zuerst 5 Min. zügig gehen und Beinpendeln. Zone 2 = RPE 3–4/10: Du kannst in ganzen Sätzen sprechen. Später zu Hause: die 10-Min.-Mobilitätsroutine."),
    int: T("Leave at least one day between this session and strength B. Stop at once and get help if you feel chest pain, dizziness or unusual shortness of breath. Later at home: the 10-min mobility routine.",
           "Deja al menos un día entre esta sesión y la fuerza B. Para de inmediato y pide ayuda si sientes dolor en el pecho, mareo o una falta de aire inusual. Más tarde, en casa: la rutina de movilidad de 10 min.",
           "Lass mindestens einen Tag zwischen dieser Einheit und Kraft B. Hör sofort auf und hol Hilfe, wenn du Brustschmerzen, Schwindel oder ungewöhnliche Atemnot spürst. Später zu Hause: die 10-Min.-Mobilitätsroutine.")
  };

  var TITLE = {
    A: T("Functional strength A: squat, push, hip hinge", "Fuerza funcional A: sentadilla, empuje, bisagra", "Funktionelle Kraft A: Kniebeuge, Drücken, Hip Hinge"),
    B: T("Functional strength B: single leg, pull, carry", "Fuerza funcional B: unilateral, tirón, acarreo", "Funktionelle Kraft B: einbeinig, Ziehen, Tragen"),
    Z: T("Easy run (zone 2)", "Carrera suave (zona 2)", "Lockerer Lauf (Zone 2)"),
    I: T("Intervals (run or bike)", "Intervalos (carrera o bici)", "Intervalle (Laufen oder Rad)")
  };

  /* ---------- Helpers de cardio ---------- */
  function rw(total, n, run, walk) {
    return T(total + " min: " + n + " × (" + run + " min jog + " + walk + " min walk)",
             total + " min: " + n + " × (" + run + " min trotando + " + walk + " min caminando)",
             total + " Min.: " + n + " × (" + run + " Min. Joggen + " + walk + " Min. Gehen)");
  }
  function cont(m) { return T(m + " min continuous", m + " min continuos", m + " Min. am Stück"); }
  function ints(n, on, off, bike) {
    var f = bike ? ["hard", "fuerte", "hart"] : ["fast", "rápido", "schnell"];
    return T("10 min easy + " + n + " × (" + on + " " + f[0] + " / " + off + " easy) + 5 min easy",
             "10 min suave + " + n + " × (" + on + " " + f[1] + " / " + off + " suave) + 5 min suave",
             "10 Min. locker + " + n + " × (" + on + " " + f[2] + " / " + off + " locker) + 5 Min. locker");
  }

  var Z2N = {
    p1: T("RPE 3–4: the walk breaks are planned, not a failure. Jog slowly enough to talk.",
          "RPE 3–4: las pausas caminando son parte del plan, no un fracaso. Trota tan lento que puedas hablar.",
          "RPE 3–4: Die Gehpausen sind geplant, kein Versagen. Jogge so langsam, dass du sprechen kannst."),
    p2: T("RPE 3–4, continuous. If you cannot keep it easy, add 1-min walk breaks.",
          "RPE 3–4, sin parar. Si no logras que sea suave, añade pausas de 1 min caminando.",
          "RPE 3–4, am Stück. Wenn es nicht locker bleibt, baue 1-Min.-Gehpausen ein."),
    p3: T("RPE 3–4 the whole way. Longer, not faster.",
          "RPE 3–4 todo el tiempo. Más largo, no más rápido.",
          "RPE 3–4 die ganze Zeit. Länger, nicht schneller."),
    w12: T("Easy and relaxed, to arrive fresh for the test on day 4.",
           "Suave y relajado, para llegar fresco al test del día 4.",
           "Locker und entspannt, damit du frisch zum Test an Tag 4 kommst.")
  };
  var INTN = {
    p1: T("RPE 7/10: fast but controlled, you could still say a few words. Walk or jog very easily in the recoveries. New to running? Do these intervals on a bike or as fast uphill walking until you can jog 20 min easily.",
          "RPE 7/10: rápido pero controlado, aún podrías decir algunas palabras. En las recuperaciones camina o trota muy suave. ¿Empiezas a correr? Haz estos intervalos en bici o caminando rápido en cuesta hasta que puedas trotar 20 min con facilidad.",
          "RPE 7/10: schnell, aber kontrolliert, ein paar Worte gehen noch. In den Pausen gehen oder sehr locker joggen. Neu im Laufen? Mach diese Intervalle auf dem Rad oder als zügiges Bergaufgehen, bis du 20 Min. locker joggen kannst."),
    p2: T("RPE 7–8/10: a hard pace you could hold for about 20–30 min. Same pace on every rep.",
          "RPE 7–8/10: un ritmo duro que podrías mantener unos 20–30 min. Mismo ritmo en todas las repeticiones.",
          "RPE 7–8/10: ein hartes Tempo, das du etwa 20–30 Min. halten könntest. Gleiches Tempo bei jeder Wiederholung."),
    p3: T("RPE 8/10: hard, only 2–3 words possible. If your pace drops a lot, end the session there.",
          "RPE 8/10: duro, solo puedes decir 2–3 palabras. Si el ritmo cae mucho, termina la sesión ahí.",
          "RPE 8/10: hart, nur 2–3 Worte möglich. Wenn das Tempo stark abfällt, beende die Einheit dort."),
    bike: T("Deload on the bike, RPE 7: high cadence, moderate resistance. No impact so your legs recover.",
            "Descarga en bici, RPE 7: cadencia alta, resistencia moderada. Sin impacto para que las piernas se recuperen.",
            "Entlastung auf dem Rad, RPE 7: hohe Trittfrequenz, mittlerer Widerstand. Ohne Stoßbelastung, damit sich die Beine erholen."),
    test: T("Test: even pace, hard but controlled (RPE 7–8). Write down your time: it is your reference for the next block.",
            "Test: ritmo constante, duro pero controlado (RPE 7–8). Apunta tu tiempo: es tu referencia para el siguiente bloque.",
            "Test: gleichmäßiges Tempo, hart, aber kontrolliert (RPE 7–8). Notiere deine Zeit: Sie ist deine Referenz für den nächsten Block.")
  };

  /* ---------- Parámetros semana a semana ---------- */
  var WK = [
    { // 1
      s: "2 × 10", carry: "2 × 20 m", pallof: "2 × 8", plank: "2 × 20 s", swing: null,
      rir: T("RIR 3–4: stop with 3–4 good reps left. Learn the movement.", "RIR 3–4: para con 3–4 repeticiones buenas en reserva. Aprende el movimiento.", "RIR 3–4: Hör mit 3–4 sauberen Wiederholungen in Reserve auf. Lerne die Bewegung."),
      z2: rw(25, 5, 3, 2), z2n: Z2N.p1, iex: "run_intervals", int: ints(6, "30 s", "90 s"), intn: INTN.p1,
      note: T("Week 1: learn the movements with light loads and get used to run-walking. The 10-min mobility routine is your warm-up on strength days and your homework on the other days.",
              "Semana 1: aprende los movimientos con cargas ligeras y acostúmbrate a alternar trote y caminata. La rutina de movilidad de 10 min es tu calentamiento en los días de fuerza y tu tarea en casa los demás días.",
              "Woche 1: Lerne die Bewegungen mit leichten Gewichten und gewöhn dich an den Wechsel aus Joggen und Gehen. Die 10-Min.-Mobilitätsroutine ist dein Aufwärmen an Krafttagen und deine Hausaufgabe an den anderen Tagen.")
    },
    { // 2
      s: "3 × 10", carry: "3 × 20 m", pallof: "2 × 10", plank: "2 × 25 s", swing: null,
      rir: T("RIR 3: same load as week 1 if technique is not yet solid.", "RIR 3: mismo peso que la semana 1 si la técnica aún no es sólida.", "RIR 3: gleiches Gewicht wie in Woche 1, wenn die Technik noch nicht sitzt."),
      z2: rw(30, 5, 4, 2), z2n: Z2N.p1, iex: "run_intervals", int: ints(8, "30 s", "90 s"), intn: INTN.p1,
      note: T("A third set on the main exercises and ankle mobility joins the routine. Longer jogging blocks.",
              "Se añade una tercera serie en los ejercicios principales y la movilidad de tobillo entra en la rutina. Bloques de trote más largos.",
              "Ein dritter Satz bei den Hauptübungen, und die Sprunggelenkmobilisation kommt in die Routine. Längere Jogging-Abschnitte.")
    },
    { // 3
      s: "3 × 12", carry: "3 × 30 m", pallof: "3 × 10", plank: "3 × 25 s", swing: null,
      rir: T("RIR 2–3: add 1–2 kg if every rep felt solid last week.", "RIR 2–3: sube 1–2 kg si todas las repeticiones salieron sólidas la semana pasada.", "RIR 2–3: 1–2 kg mehr, wenn sich letzte Woche jede Wiederholung sicher angefühlt hat."),
      z2: rw(28, 4, 6, 1), z2n: Z2N.p1, iex: "run_intervals", int: ints(6, "1 min", "2 min"), intn: INTN.p1,
      note: T("Slightly heavier loads, 6-min jogging blocks and 1-min intervals. This is the hardest week of the foundation phase.",
              "Cargas algo más pesadas, bloques de trote de 6 min e intervalos de 1 min. Es la semana más dura de la fase de base.",
              "Etwas schwerere Gewichte, 6-Min.-Jogging-Abschnitte und 1-Min.-Intervalle. Die härteste Woche der Grundlagenphase.")
    },
    { // 4 descarga
      s: "2 × 10", carry: "2 × 20 m", pallof: "2 × 8", plank: "2 × 20 s", swing: null,
      rir: T("RIR 4 (deload): about 20% lighter, easy reps.", "RIR 4 (descarga): alrededor de un 20% menos de peso, repeticiones fáciles.", "RIR 4 (Entlastung): etwa 20 % weniger Gewicht, leichte Wiederholungen."),
      z2: rw(25, 5, 4, 1), z2n: Z2N.p1, iex: "bike_intervals", int: ints(6, "30 s", "90 s", true), intn: INTN.bike,
      note: T("Deload: fewer sets, lighter loads and intervals on the bike. Your body absorbs the last three weeks of work.",
              "Descarga: menos series, menos peso e intervalos en bici. Tu cuerpo asimila el trabajo de las tres semanas anteriores.",
              "Entlastung: weniger Sätze, weniger Gewicht und Intervalle auf dem Rad. Dein Körper verarbeitet die Arbeit der letzten drei Wochen.")
    },
    { // 5
      s: "3 × 10", carry: "3 × 30 m", pallof: "3 × 10", plank: "3 × 30 s", swing: "4 × 10",
      rir: T("RIR 2: last two reps are challenging but clean.", "RIR 2: las dos últimas repeticiones cuestan, pero salen limpias.", "RIR 2: Die letzten zwei Wiederholungen sind fordernd, aber sauber."),
      z2: rw(30, 3, 9, 1), z2n: Z2N.p1, iex: "run_intervals", int: ints(5, "2 min", "2 min"), intn: INTN.p2,
      note: T("Build phase: kettlebell swing, single-leg deadlift and suitcase carry come in. Jogging blocks grow to 9 min.",
              "Fase de desarrollo: entran el swing con kettlebell, el peso muerto a una pierna y el paseo de maleta. Los bloques de trote suben a 9 min.",
              "Aufbauphase: Kettlebell Swing, einbeiniges Kreuzheben und Suitcase Carry kommen dazu. Die Jogging-Abschnitte wachsen auf 9 Min.")
    },
    { // 6
      s: "4 × 8", carry: "4 × 30 m", pallof: "3 × 10", plank: "3 × 30 s", swing: "5 × 10",
      rir: T("RIR 2: go a bit heavier than week 5.", "RIR 2: un poco más de peso que en la semana 5.", "RIR 2: etwas schwerer als in Woche 5."),
      z2: rw(32, 2, 15, 1), z2n: Z2N.p1, iex: "run_intervals", int: ints(6, "2 min", "2 min"), intn: INTN.p2,
      note: T("Four sets of 8 with more load. Two 15-min jogging blocks with a single walk break: the last step before running continuously.",
              "Cuatro series de 8 con más peso. Dos bloques de trote de 15 min con una sola pausa caminando: el último paso antes de correr sin parar.",
              "Vier Sätze à 8 mit mehr Gewicht. Zwei 15-Min.-Jogging-Abschnitte mit nur einer Gehpause: der letzte Schritt vor dem Laufen am Stück.")
    },
    { // 7
      s: "4 × 10", carry: "4 × 40 m", pallof: "3 × 12", plank: "3 × 35 s", swing: "5 × 12",
      rir: T("RIR 1–2: hard last reps, technique stays perfect.", "RIR 1–2: últimas repeticiones duras, la técnica sigue perfecta.", "RIR 1–2: harte letzte Wiederholungen, die Technik bleibt perfekt."),
      z2: cont(30), z2n: Z2N.p2, iex: "run_intervals", int: ints(4, "3 min", "2 min"), intn: INTN.p2,
      note: T("Hardest week of the build phase: the most volume so far, your first 30-min continuous run and 3-min intervals.",
              "La semana más dura de la fase de desarrollo: el mayor volumen hasta ahora, tu primera carrera continua de 30 min e intervalos de 3 min.",
              "Härteste Woche der Aufbauphase: der bisher größte Umfang, dein erster Lauf über 30 Min. am Stück und 3-Min.-Intervalle.")
    },
    { // 8 descarga
      s: "2 × 8", carry: "2 × 30 m", pallof: "2 × 10", plank: "2 × 30 s", swing: "3 × 10",
      rir: T("RIR 4 (deload): about 20% lighter, easy reps.", "RIR 4 (descarga): alrededor de un 20% menos de peso, repeticiones fáciles.", "RIR 4 (Entlastung): etwa 20 % weniger Gewicht, leichte Wiederholungen."),
      z2: cont(25), z2n: Z2N.p2, iex: "bike_intervals", int: ints(8, "30 s", "90 s", true), intn: INTN.bike,
      note: T("Deload: half the volume, shorter run and bike intervals. Sleep well and walk a lot.",
              "Descarga: la mitad del volumen, carrera más corta e intervalos en bici. Duerme bien y camina mucho.",
              "Entlastung: halber Umfang, kürzerer Lauf und Rad-Intervalle. Schlaf gut und geh viel spazieren.")
    },
    { // 9
      s: "4 × 8", carry: "4 × 40 m", pallof: "3 × 12", plank: "3 × 40 s", swing: "6 × 10",
      rir: T("RIR 2: heavier than week 6 for the same reps.", "RIR 2: más peso que en la semana 6 para las mismas repeticiones.", "RIR 2: mehr Gewicht als in Woche 6 bei gleichen Wiederholungen."),
      z2: cont(35), z2n: Z2N.p3, iex: "run_intervals", int: ints(8, "1 min", "90 s"), intn: INTN.p3,
      note: T("Peak phase: heavier loads and short, hard intervals. Recovery between reps matters: take it fully.",
              "Fase de pico: cargas más pesadas e intervalos cortos y duros. La recuperación entre repeticiones importa: hazla completa.",
              "Höhepunktphase: schwerere Gewichte und kurze, harte Intervalle. Die Erholung zwischen den Wiederholungen zählt: nimm sie dir ganz.")
    },
    { // 10
      s: "4 × 6–8", carry: "5 × 40 m", pallof: "3 × 12", plank: "3 × 40 s", swing: "6 × 12",
      rir: T("RIR 1–2: heavy, every rep under control.", "RIR 1–2: pesado, cada repetición bajo control.", "RIR 1–2: schwer, jede Wiederholung unter Kontrolle."),
      z2: cont(40), z2n: Z2N.p3, iex: "run_intervals", int: ints(5, "3 min", "2 min"), intn: INTN.p3,
      note: T("The easy run reaches 40 min. Stay in zone 2 even if it feels slow: that is what builds endurance.",
              "La carrera suave llega a 40 min. Quédate en zona 2 aunque te parezca lento: eso es lo que construye resistencia.",
              "Der lockere Lauf erreicht 40 Min. Bleib in Zone 2, auch wenn es sich langsam anfühlt: genau das baut Ausdauer auf.")
    },
    { // 11
      s: "4 × 6", carry: "5 × 40 m", pallof: "3 × 12", plank: "3 × 45 s", swing: "8 × 10",
      rir: T("RIR 1–2: heaviest week of the program.", "RIR 1–2: la semana más pesada del programa.", "RIR 1–2: schwerste Woche des Programms."),
      z2: cont(45), z2n: Z2N.p3, iex: "run_intervals", int: ints(10, "1 min", "1 min"), intn: INTN.p3,
      note: T("Top week: the highest load and longest run of the program. If you feel worn out or sleep badly, repeat week 10 instead.",
              "Semana tope: la mayor carga y la carrera más larga del programa. Si te notas agotado o duermes mal, repite la semana 10.",
              "Spitzenwoche: höchste Belastung und längster Lauf des Programms. Wenn du erschöpft bist oder schlecht schläfst, wiederhole stattdessen Woche 10.")
    },
    { // 12 consolidación y test
      s: "3 × 6", carry: "3 × 40 m", pallof: "2 × 10", plank: "2 × 40 s", swing: "5 × 10",
      rir: T("RIR 2: same loads as week 11, fewer sets. Write your loads down.", "RIR 2: mismo peso que la semana 11, menos series. Apunta tus cargas.", "RIR 2: gleiche Gewichte wie in Woche 11, weniger Sätze. Notiere deine Gewichte."),
      z2: cont(30), z2n: Z2N.w12, iex: "run_intervals",
      int: T("10 min easy + 2 km steady (or 12 min if your route is not measured) + 5 min easy",
             "10 min suave + 2 km a ritmo constante (o 12 min si tu recorrido no está medido) + 5 min suave",
             "10 Min. locker + 2 km gleichmäßig (oder 12 Min., wenn deine Strecke nicht vermessen ist) + 5 Min. locker"),
      intn: INTN.test,
      note: T("Consolidate and test: less volume so you arrive fresh, and a 2 km test on day 4. Compare loads and times with week 1 and plan your next block in your check-in.",
              "Consolidar y testear: menos volumen para llegar fresco y un test de 2 km el día 4. Compara cargas y tiempos con la semana 1 y planifica el siguiente bloque en tu check-in.",
              "Festigen und testen: weniger Umfang, damit du frisch bist, und ein 2-km-Test an Tag 4. Vergleiche Gewichte und Zeiten mit Woche 1 und plane deinen nächsten Block im Check-in.")
    }
  ];

  /* ---------- Hábitos ---------- */
  function habits(w) {
    var steps = w <= 2 ? ["7,000", "7.000", "7.000"] : w <= 4 ? ["8,000", "8.000", "8.000"] : w <= 8 ? ["9,000", "9.000", "9.000"] : ["10,000", "10.000", "10.000"];
    var h = [T("Steps: an average of " + steps[0] + " per day (walks and runs count).",
               "Pasos: una media de " + steps[1] + " al día (los paseos y las carreras cuentan).",
               "Schritte: im Schnitt " + steps[2] + " pro Tag (Spaziergänge und Läufe zählen).")];
    if (w <= 4) {
      h.push(T("Mobility at home: the 10-min routine on at least 3 days without strength training.",
               "Movilidad en casa: la rutina de 10 min al menos 3 días sin entrenamiento de fuerza.",
               "Mobilität zu Hause: die 10-Min.-Routine an mindestens 3 Tagen ohne Krafttraining."));
    } else {
      h.push(T("Mobility at home: the 10-min routine on every day without strength training (run days and rest days).",
               "Movilidad en casa: la rutina de 10 min todos los días sin fuerza (días de carrera y de descanso).",
               "Mobilität zu Hause: die 10-Min.-Routine an jedem Tag ohne Krafttraining (Lauf- und Ruhetage)."));
    }
    if (w % 2 === 1) {
      h.push(T("Sleep: 7–9 hours, with fixed bed and wake-up times (±30 min).",
               "Sueño: 7–9 horas, con horarios fijos para acostarte y levantarte (±30 min).",
               "Schlaf: 7–9 Stunden, mit festen Zeiten zum Schlafengehen und Aufstehen (±30 Min.)."));
    } else {
      h.push(T("Hydration: keep a water bottle with you, drink regularly through the day and add a glass or two around runs. Pale yellow urine is a good sign.",
               "Hidratación: lleva una botella de agua contigo, bebe de forma regular durante el día y añade uno o dos vasos alrededor de las carreras. Una orina amarillo claro es buena señal.",
               "Trinken: Hab eine Wasserflasche dabei, trink regelmäßig über den Tag und ein bis zwei Gläser mehr rund um die Läufe. Hellgelber Urin ist ein gutes Zeichen."));
    }
    return h;
  }

  /* ---------- Bloques de sesión ---------- */
  function mobility(w) {
    var it = [];
    if (w <= 4) it.push({ ex: "cat_cow", sets: "2 × 8", note: N.cat });
    else it.push({ ex: "open_book", sets: side("2 × 6"), note: N.book });
    it.push({ ex: "hip_90_90", sets: side("2 × 6"), note: N.hip });
    it.push({ ex: "Worlds_Greatest_Stretch", sets: side("2 × 5"), note: N.wgs });
    if (w >= 2) it.push({ ex: "ankle_rocks", sets: side("2 × 10"), note: N.ankle });
    it.push({ ex: "Dead_Bug", sets: side(w <= 4 ? "2 × 8" : (w <= 8 ? "3 × 8" : "3 × 10")), note: N.bug });
    return it;
  }
  function stretches(withHamstrings) {
    var it = [{ ex: "calf_stretch", sets: side("2 × 30 s"), note: N.stretch }];
    if (withHamstrings) it.push({ ex: "Runners_Stretch", sets: side("2 × 30 s"), note: N.stretch });
    it.push({ ex: "Kneeling_Hip_Flexor", sets: side("2 × 30 s"), note: N.stretch });
    return it;
  }

  var weeks = [];
  for (var i = 0; i < 12; i++) {
    var w = i + 1, p = WK[i], phase = w <= 4 ? 1 : (w <= 8 ? 2 : 3);

    var a = mobility(w);
    a.push({ ex: "Goblet_Squat", sets: p.s, rest: "60–90 s", note: p.rir });
    a.push({ ex: "Pushups", sets: p.s, rest: "60–90 s", note: cat(p.rir, N.push) });
    if (phase === 1) a.push({ ex: "db_rdl", sets: p.s, rest: "60–90 s", note: p.rir });
    else a.push({ ex: "kb_swing", sets: p.swing, rest: "45–60 s", note: N.swing });
    a.push({ ex: "Dumbbell_Rear_Lunge", sets: side(p.s), rest: "60 s", note: p.rir });
    a.push({ ex: "Pallof_Press", sets: side(p.pallof), rest: "45 s", note: N.pallof });
    a.push({ ex: "Farmers_Walk", sets: p.carry, rest: "60 s", note: N.carry });

    var b = mobility(w);
    b.push({ ex: "bulgarian_split_squat", sets: side(p.s), rest: "60–90 s", note: w <= 2 ? cat(p.rir, N.bwBulg) : p.rir });
    b.push({ ex: "One-Arm_Dumbbell_Row", sets: side(p.s), rest: "60 s", note: p.rir });
    if (phase === 1) b.push({ ex: "Single_Leg_Glute_Bridge", sets: side(p.s), rest: "45 s", note: p.rir });
    else b.push({ ex: "Kettlebell_One-Legged_Deadlift", sets: side(p.s), rest: "60 s", note: p.rir });
    b.push({ ex: "one_arm_press", sets: side(p.s), rest: "60 s", note: p.rir });
    b.push({ ex: "Side_Bridge", sets: side(p.plank), rest: "30 s", note: N.plank });
    if (phase > 1) b.push({ ex: "suitcase_carry", sets: side(p.carry), rest: "60 s", note: N.carry });

    var z = [{ ex: "zone2_run", sets: p.z2, note: p.z2n }].concat(stretches(true));

    var iv = [];
    if (w >= 5 && p.iex === "run_intervals") {
      iv.push({ ex: "run_drills", sets: T("2 × 20 m A-skip + 3 × 20 m strides", "2 × 20 m skipping A + 3 × 20 m progresivos", "2 × 20 m A-Skipping + 3 × 20 m Steigerungen"), rest: T("walk back", "vuelta caminando", "zurückgehen"), note: N.drills });
    }
    iv.push({ ex: p.iex, sets: p.int, note: p.intn });
    iv = iv.concat(stretches(false));

    weeks.push({
      note: p.note,
      habits: habits(w),
      days: [
        { title: TITLE.A, note: DAYNOTE.str, items: a },
        { title: TITLE.Z, note: DAYNOTE.z2, items: z },
        { title: TITLE.B, note: DAYNOTE.str, items: b },
        { title: TITLE.I, note: DAYNOTE.int, items: iv }
      ]
    });
  }

  /* ---------- Fichas de ejercicios ---------- */
  function X(img, name, muscles, steps, cues, errors) {
    return { img: img, name: name, muscles: muscles, steps: steps, cues: cues, errors: errors };
  }

  var exercises = {
    "cat_cow": X("Cat_Stretch",
      T("Cat-cow", "Gato-vaca", "Katze-Kuh"),
      T("Spine mobility, core", "Movilidad de columna, core", "Wirbelsäulenmobilität, Rumpf"),
      T(["Start on all fours: hands under shoulders, knees under hips.", "Breathe in and let your belly sink while you lift chest and tailbone.", "Breathe out and round your back from the tailbone up to the head.", "Move one vertebra at a time, slowly.", "Repeat for the set without rushing."],
        ["Colócate en cuatro apoyos: manos bajo los hombros, rodillas bajo la cadera.", "Inhala y deja caer el abdomen mientras elevas el pecho y el coxis.", "Exhala y redondea la espalda desde el coxis hasta la cabeza.", "Mueve una vértebra cada vez, despacio.", "Repite sin prisa hasta completar la serie."],
        ["Geh in den Vierfüßlerstand: Hände unter den Schultern, Knie unter den Hüften.", "Atme ein, lass den Bauch sinken und hebe Brust und Steißbein.", "Atme aus und runde den Rücken vom Steißbein bis zum Kopf.", "Bewege einen Wirbel nach dem anderen, langsam.", "Wiederhole ohne Eile, bis der Satz fertig ist."]),
      T(["Breathe out as you round your back.", "Arms stay straight: the movement comes from the spine."],
        ["Exhala al redondear la espalda.", "Brazos estirados: el movimiento sale de la columna."],
        ["Beim Runden ausatmen.", "Arme bleiben gestreckt: Die Bewegung kommt aus der Wirbelsäule."]),
      T(["Moving only the neck: start the wave at the pelvis.", "Going too fast: take 2–3 seconds each way."],
        ["Mover solo el cuello: empieza la ola desde la pelvis.", "Ir demasiado rápido: tarda 2–3 segundos en cada sentido."],
        ["Nur den Nacken bewegen: Starte die Welle am Becken.", "Zu schnell: Nimm dir 2–3 Sekunden pro Richtung."])),

    "hip_90_90": X(null,
      T("90/90 hip switch", "Cambio de cadera 90/90", "90/90-Hüftwechsel"),
      T("Hip rotators, glutes", "Rotadores de cadera, glúteos", "Hüftrotatoren, Gesäß"),
      T(["Sit on the floor, knees bent at about 90°, feet wider than your hips.", "Let both knees fall to one side: front and back leg each form a 90° angle.", "Sit tall; put your hands behind you for support if needed.", "Lift the knees and rotate them to the other side.", "Pause for one breath in each position."],
        ["Siéntate en el suelo con las rodillas flexionadas a unos 90° y los pies más abiertos que la cadera.", "Deja caer ambas rodillas hacia un lado: la pierna delantera y la trasera forman 90°.", "Mantén el tronco erguido; apóyate con las manos detrás si lo necesitas.", "Eleva las rodillas y gíralas hacia el otro lado.", "Haz una pausa de una respiración en cada posición."],
        ["Setz dich auf den Boden, Knie etwa 90° gebeugt, Füße weiter als hüftbreit.", "Lass beide Knie zu einer Seite fallen: vorderes und hinteres Bein bilden je 90°.", "Sitz aufrecht; stütz dich bei Bedarf mit den Händen hinter dir ab.", "Hebe die Knie an und drehe sie zur anderen Seite.", "Halte in jeder Position einen Atemzug lang."]),
      T(["Sit tall and rotate from the hips, not the lower back.", "Only go as far as is comfortable."],
        ["Erguido: gira desde la cadera, no desde la zona lumbar.", "Llega solo hasta donde sea cómodo."],
        ["Aufrecht sitzen und aus der Hüfte drehen, nicht aus dem unteren Rücken.", "Nur so weit, wie es angenehm ist."]),
      T(["Slumping: keep your hands behind you until your hips open up.", "Forcing the knees down: range comes with time."],
        ["Encorvarte: apóyate con las manos detrás hasta ganar movilidad.", "Forzar las rodillas al suelo: el rango llega con el tiempo."],
        ["Zusammensacken: Stütz dich mit den Händen ab, bis die Hüfte beweglicher wird.", "Knie zum Boden drücken: Beweglichkeit kommt mit der Zeit."])),

    "Worlds_Greatest_Stretch": X("Worlds_Greatest_Stretch",
      T("World's greatest stretch", "Estiramiento \"world's greatest\"", "World's Greatest Stretch"),
      T("Hips, hamstrings, thoracic spine", "Cadera, isquiotibiales, columna torácica", "Hüfte, hintere Oberschenkel, Brustwirbelsäule"),
      T(["Step into a long lunge with the right foot forward; the left knee can rest on the floor.", "Place the left hand on the floor next to the right foot.", "Bring the right elbow down toward the inside of the right foot.", "Rotate the right arm up to the ceiling and follow it with your eyes.", "Return the hand to the floor; switch sides after the reps."],
        ["Da un paso largo en zancada con el pie derecho delante; la rodilla izquierda puede apoyarse.", "Apoya la mano izquierda en el suelo junto al pie derecho.", "Lleva el codo derecho hacia el interior del pie derecho.", "Gira el brazo derecho hacia el techo y síguelo con la mirada.", "Vuelve a apoyar la mano; cambia de lado al terminar las repeticiones."],
        ["Mach einen langen Ausfallschritt mit dem rechten Fuß vorn; das linke Knie darf am Boden sein.", "Setz die linke Hand neben dem rechten Fuß auf den Boden.", "Führe den rechten Ellbogen Richtung Innenseite des rechten Fußes.", "Dreh den rechten Arm zur Decke und schau ihm nach.", "Hand zurück auf den Boden; nach den Wiederholungen Seite wechseln."]),
      T(["Squeeze the glute of the back leg.", "Breathe out as you rotate."],
        ["Aprieta el glúteo de la pierna trasera.", "Exhala al girar."],
        ["Spann den Po des hinteren Beins an.", "Beim Drehen ausatmen."]),
      T(["Stance too short: step far enough that the front knee stays over the ankle.", "Rotating only the arm: turn the whole chest toward the ceiling."],
        ["Zancada corta: alarga el paso para que la rodilla delantera quede sobre el tobillo.", "Girar solo el brazo: abre todo el pecho hacia el techo."],
        ["Zu kurzer Schritt: weit genug, damit das vordere Knie über dem Knöchel bleibt.", "Nur den Arm drehen: Öffne die ganze Brust zur Decke."])),

    "Dead_Bug": X("Dead_Bug",
      T("Dead bug", "Dead bug", "Dead Bug"),
      T("Deep core, hip flexors", "Core profundo, flexores de cadera", "Tiefe Rumpfmuskulatur, Hüftbeuger"),
      T(["Lie on your back, arms pointing to the ceiling, hips and knees at 90°.", "Press your lower back gently into the floor.", "Breathe out and slowly extend the right arm back and the left leg forward.", "Stop just before your lower back lifts.", "Return and repeat with the other side."],
        ["Acuéstate boca arriba, brazos hacia el techo, cadera y rodillas a 90°.", "Presiona suavemente la zona lumbar contra el suelo.", "Exhala y extiende despacio el brazo derecho hacia atrás y la pierna izquierda hacia delante.", "Detente justo antes de que la zona lumbar se despegue.", "Vuelve y repite con el otro lado."],
        ["Leg dich auf den Rücken, Arme zur Decke, Hüfte und Knie 90° gebeugt.", "Drück den unteren Rücken sanft in den Boden.", "Atme aus und streck langsam den rechten Arm nach hinten und das linke Bein nach vorn.", "Stopp, kurz bevor der untere Rücken abhebt.", "Zurück und mit der anderen Seite wiederholen."]),
      T(["Lower back stays on the floor.", "Slow: 3 seconds out, 3 seconds back."],
        ["La zona lumbar no se despega.", "Lento: 3 segundos para estirar, 3 para volver."],
        ["Der untere Rücken bleibt am Boden.", "Langsam: 3 Sekunden raus, 3 Sekunden zurück."]),
      T(["Arching the back: shorten the range or keep the knee bent.", "Holding your breath: breathe out on every extension."],
        ["Arquear la espalda: reduce el recorrido o mantén la rodilla flexionada.", "Aguantar la respiración: exhala en cada extensión."],
        ["Hohlkreuz: Bewegung verkürzen oder Knie gebeugt lassen.", "Luft anhalten: Bei jeder Streckung ausatmen."])),

    "ankle_rocks": X(null,
      T("Knee-to-wall ankle rocks", "Movilidad de tobillo rodilla a la pared", "Knie-zur-Wand-Sprunggelenkmobilisation"),
      T("Ankle mobility, calves", "Movilidad de tobillo, gemelos", "Sprunggelenkmobilität, Waden"),
      T(["Half-kneel or stand in a split stance facing a wall, front foot about a hand's width from it.", "Keep the whole front heel on the floor.", "Drive the front knee forward over the toes toward the wall.", "Hold 1–2 seconds, then come back.", "If the knee touches easily, move the foot a little further back."],
        ["Colócate frente a una pared con una rodilla en el suelo o de pie en paso; pie delantero a un palmo de la pared.", "Mantén todo el talón delantero en el suelo.", "Lleva la rodilla delantera hacia la pared, por encima de los dedos del pie.", "Sostén 1–2 segundos y vuelve.", "Si la rodilla toca con facilidad, aleja un poco el pie."],
        ["Stell dich im Halbknien oder in Schrittstellung vor eine Wand, vorderer Fuß etwa eine Handbreit entfernt.", "Die ganze vordere Ferse bleibt am Boden.", "Schieb das vordere Knie über die Zehen Richtung Wand.", "1–2 Sekunden halten, dann zurück.", "Berührt das Knie die Wand leicht, setz den Fuß etwas weiter zurück."]),
      T(["Heel down the whole time.", "Knee tracks over the second and third toe."],
        ["Talón apoyado todo el tiempo.", "La rodilla va en línea con el segundo y tercer dedo."],
        ["Ferse bleibt immer unten.", "Knie zeigt über den zweiten und dritten Zeh."]),
      T(["Heel lifting: move the foot closer to the wall.", "Knee collapsing inward: aim it toward the little toes."],
        ["Levantar el talón: acerca el pie a la pared.", "Rodilla hacia dentro: dirígela más hacia los dedos pequeños."],
        ["Ferse hebt ab: Fuß näher an die Wand.", "Knie fällt nach innen: Richte es eher Richtung kleine Zehen."])),

    "open_book": X(null,
      T("Open book (thoracic rotation)", "Libro abierto (rotación torácica)", "Open Book (Brustwirbelrotation)"),
      T("Thoracic spine, chest", "Columna torácica, pecho", "Brustwirbelsäule, Brust"),
      T(["Lie on your side, hips and knees bent at 90°, arms straight in front of you.", "Rest your head on a cushion and keep the knees stacked.", "Breathe in and open the top arm in an arc toward the other side.", "Follow the hand with your eyes and let the chest rotate.", "Breathe out, hold a moment, and close the book slowly."],
        ["Acuéstate de lado, cadera y rodillas a 90°, brazos estirados al frente.", "Apoya la cabeza en un cojín y mantén una rodilla sobre la otra.", "Inhala y abre el brazo de arriba en un arco hacia el otro lado.", "Sigue la mano con la mirada y deja que el pecho gire.", "Exhala, sostén un momento y cierra el libro despacio."],
        ["Leg dich auf die Seite, Hüfte und Knie 90° gebeugt, Arme gestreckt vor dir.", "Kopf auf ein Kissen; die Knie bleiben übereinander.", "Atme ein und öffne den oberen Arm im Bogen zur anderen Seite.", "Folge der Hand mit dem Blick und lass die Brust mitdrehen.", "Atme aus, halte kurz und schließ das Buch langsam."]),
      T(["Knees stay together on the floor.", "Rotate from the upper back, not the lower back."],
        ["Las rodillas siguen juntas en el suelo.", "Gira desde la parte alta de la espalda, no desde la lumbar."],
        ["Knie bleiben zusammen am Boden.", "Dreh aus dem oberen Rücken, nicht aus dem unteren."]),
      T(["Knees lifting off: hold them down with the bottom hand.", "Forcing the arm to the floor: stop where the stretch feels good."],
        ["Despegar las rodillas: sujétalas con la mano de abajo.", "Forzar el brazo hasta el suelo: para donde el estiramiento sea agradable."],
        ["Knie heben ab: Halte sie mit der unteren Hand fest.", "Arm zum Boden zwingen: Stopp dort, wo die Dehnung angenehm ist."])),

    "Goblet_Squat": X("Goblet_Squat",
      T("Goblet squat", "Sentadilla goblet", "Goblet Squat"),
      T("Quads, glutes, core", "Cuádriceps, glúteos, core", "Quadrizeps, Gesäß, Rumpf"),
      T(["Hold a dumbbell or kettlebell vertically against your chest.", "Feet about shoulder-width, toes slightly turned out.", "Breathe in, brace, and sit down between your heels.", "Go as deep as you can with a neutral back and heels down.", "Push the floor away and stand up tall, breathing out at the top."],
        ["Sujeta una mancuerna o kettlebell en vertical contra el pecho.", "Pies a la anchura de los hombros, puntas ligeramente hacia fuera.", "Inhala, aprieta el abdomen y siéntate entre los talones.", "Baja tanto como puedas con la espalda neutra y los talones apoyados.", "Empuja el suelo y sube erguido; exhala arriba."],
        ["Halte eine Kurzhantel oder Kettlebell senkrecht vor der Brust.", "Füße etwa schulterbreit, Zehen leicht nach außen.", "Einatmen, Rumpf anspannen und zwischen die Fersen setzen.", "So tief, wie es mit neutralem Rücken und Fersen am Boden geht.", "Boden wegdrücken und aufrecht hochkommen; oben ausatmen."]),
      T(["Knees follow the toes.", "Elbows inside the knees at the bottom.", "Easier: squat to a box. Harder: 3-second descent."],
        ["Las rodillas siguen la dirección de los pies.", "Codos por dentro de las rodillas abajo.", "Más fácil: sentadilla a un cajón. Más difícil: bajada de 3 segundos."],
        ["Knie folgen den Zehen.", "Ellbogen unten innerhalb der Knie.", "Leichter: Kniebeuge auf eine Box. Schwerer: 3 Sekunden absenken."]),
      T(["Heels lifting: work on the ankle drill and put small plates under your heels for now.", "Knees caving in: push them outward and lighten the weight."],
        ["Levantar los talones: trabaja la movilidad de tobillo y, de momento, pon discos finos bajo los talones.", "Rodillas hacia dentro: empújalas hacia fuera y baja el peso."],
        ["Fersen heben ab: Arbeite an der Sprunggelenkübung und leg vorerst kleine Scheiben unter die Fersen.", "Knie fallen nach innen: Drück sie nach außen und nimm weniger Gewicht."])),

    "Pushups": X("Pushups",
      T("Push-up", "Flexión de brazos", "Liegestütz"),
      T("Chest, shoulders, triceps, core", "Pecho, hombros, tríceps, core", "Brust, Schultern, Trizeps, Rumpf"),
      T(["Hands slightly wider than your shoulders, body in a straight line from head to heels.", "Brace your core and squeeze your glutes.", "Lower your chest toward the floor, elbows at about 45° from the body.", "Stop when your chest is just above the floor.", "Push back up to straight arms."],
        ["Manos algo más abiertas que los hombros, cuerpo en línea recta de la cabeza a los talones.", "Aprieta el abdomen y los glúteos.", "Baja el pecho hacia el suelo con los codos a unos 45° del cuerpo.", "Detente cuando el pecho quede justo por encima del suelo.", "Empuja hasta estirar los brazos."],
        ["Hände etwas weiter als schulterbreit, Körper in einer Linie von Kopf bis Ferse.", "Rumpf und Po anspannen.", "Brust Richtung Boden senken, Ellbogen etwa 45° vom Körper.", "Stopp, wenn die Brust knapp über dem Boden ist.", "Zurück in die gestreckten Arme drücken."]),
      T(["The body moves as one block.", "Easier: hands on a bench or wall. Harder: feet elevated or a slow 3-second descent."],
        ["El cuerpo se mueve como un bloque.", "Más fácil: manos en un banco o en la pared. Más difícil: pies elevados o bajada lenta de 3 segundos."],
        ["Der Körper bewegt sich als ein Block.", "Leichter: Hände auf Bank oder Wand. Schwerer: Füße erhöht oder 3 Sekunden langsam absenken."]),
      T(["Hips sagging: squeeze the glutes or raise the hands.", "Elbows flared out to 90°: tuck them closer to the body."],
        ["Cadera hundida: aprieta los glúteos o eleva las manos.", "Codos abiertos a 90°: acércalos más al cuerpo."],
        ["Hüfte hängt durch: Po anspannen oder Hände erhöhen.", "Ellbogen 90° abgespreizt: näher an den Körper."])),

    "db_rdl": X("Stiff-Legged_Dumbbell_Deadlift",
      T("Dumbbell Romanian deadlift", "Peso muerto rumano con mancuernas", "Rumänisches Kreuzheben mit Kurzhanteln"),
      T("Hamstrings, glutes, lower back", "Isquiotibiales, glúteos, zona lumbar", "Hintere Oberschenkel, Gesäß, unterer Rücken"),
      T(["Stand hip-width with a dumbbell in each hand in front of your thighs.", "Soften the knees slightly and keep them there.", "Push your hips back and slide the weights down along your legs.", "Stop when you feel a strong stretch in the hamstrings, back still flat.", "Drive the hips forward to stand up and squeeze the glutes."],
        ["De pie, pies a la anchura de la cadera, una mancuerna en cada mano delante de los muslos.", "Flexiona ligeramente las rodillas y mantenlas así.", "Lleva la cadera hacia atrás y desliza las mancuernas pegadas a las piernas.", "Detente al notar un estiramiento fuerte en los isquios, con la espalda recta.", "Empuja la cadera hacia delante para subir y aprieta los glúteos."],
        ["Hüftbreit stehen, in jeder Hand eine Kurzhantel vor den Oberschenkeln.", "Knie leicht beugen und so halten.", "Hüfte nach hinten schieben, Hanteln eng an den Beinen nach unten führen.", "Stopp, wenn du hinten eine deutliche Dehnung spürst und der Rücken noch gerade ist.", "Hüfte nach vorn schieben, aufrichten und Po anspannen."]),
      T(["Hips go back, not down.", "Weights stay close to the legs."],
        ["La cadera va hacia atrás, no hacia abajo.", "Las mancuernas van pegadas a las piernas."],
        ["Hüfte geht nach hinten, nicht nach unten.", "Hanteln bleiben nah an den Beinen."]),
      T(["Rounding the back: stop higher, the range will improve.", "Turning it into a squat: keep the shins almost vertical."],
        ["Redondear la espalda: para antes, el rango mejorará.", "Convertirlo en sentadilla: mantén las tibias casi verticales."],
        ["Runder Rücken: früher stoppen, die Beweglichkeit kommt.", "Daraus eine Kniebeuge machen: Schienbeine fast senkrecht halten."])),

    "kb_swing": X("One-Arm_Kettlebell_Swings",
      T("Kettlebell swing", "Swing con kettlebell", "Kettlebell Swing"),
      T("Glutes, hamstrings, core, grip", "Glúteos, isquiotibiales, core, agarre", "Gesäß, hintere Oberschenkel, Rumpf, Griff"),
      T(["Stand a bit wider than hip-width with the kettlebell about 30 cm in front of you.", "Hinge, grab the handle with both hands (one hand is an option in phase 3) and tilt it toward you.", "Hike it back between your legs.", "Snap the hips forward so the bell floats up to chest height.", "Let it fall back into the hinge and repeat; park it on the floor in front of you at the end."],
        ["De pie, pies algo más abiertos que la cadera, kettlebell a unos 30 cm delante.", "Haz la bisagra, agarra el asa con las dos manos (con una mano es una opción en la fase 3) e inclínala hacia ti.", "Llévala hacia atrás entre las piernas.", "Extiende la cadera de forma explosiva para que la pesa suba hasta la altura del pecho.", "Déjala caer de nuevo a la bisagra y repite; al final, apóyala en el suelo delante de ti."],
        ["Etwas weiter als hüftbreit stehen, Kettlebell etwa 30 cm vor dir.", "Hip Hinge, Griff mit beiden Händen fassen (einhändig ist in Phase 3 eine Option) und zu dir kippen.", "Zwischen den Beinen nach hinten schwingen.", "Hüfte explosiv nach vorn strecken, sodass die Kugel bis auf Brusthöhe schwebt.", "Zurück in den Hip Hinge fallen lassen und wiederholen; am Ende vor dir abstellen."]),
      T(["It is a hip hinge, not a squat and not an arm raise.", "Stand tall at the top: glutes and abs tight.", "No kettlebell yet? Do dumbbell Romanian deadlifts instead."],
        ["Es una bisagra de cadera, no una sentadilla ni un tirón de brazos.", "Arriba, erguido: glúteos y abdomen apretados.", "¿Aún sin kettlebell? Haz peso muerto rumano con mancuernas."],
        ["Es ist ein Hip Hinge, keine Kniebeuge und kein Armheben.", "Oben aufrecht: Po und Bauch fest.", "Noch keine Kettlebell? Mach stattdessen rumänisches Kreuzheben mit Kurzhanteln."]),
      T(["Lifting with the arms: the arms are ropes, the hips do the work.", "Leaning back at the top: finish in a straight line from head to heels."],
        ["Subir la pesa con los brazos: los brazos son cuerdas, la cadera hace el trabajo.", "Echarte hacia atrás arriba: termina en línea recta de la cabeza a los talones."],
        ["Mit den Armen heben: Die Arme sind Seile, die Hüfte arbeitet.", "Oben nach hinten lehnen: Ende in einer Linie von Kopf bis Ferse."])),

    "Dumbbell_Rear_Lunge": X("Dumbbell_Rear_Lunge",
      T("Dumbbell reverse lunge", "Zancada atrás con mancuernas", "Ausfallschritt rückwärts mit Kurzhanteln"),
      T("Quads, glutes, balance", "Cuádriceps, glúteos, equilibrio", "Quadrizeps, Gesäß, Gleichgewicht"),
      T(["Stand tall with a dumbbell in each hand at your sides (bodyweight is fine to start).", "Take a long step back and lower the back knee toward the floor.", "Front shin stays nearly vertical, torso upright.", "Push through the front heel to return to standing.", "Finish the reps on one side, then switch."],
        ["De pie, erguido, una mancuerna en cada mano a los lados (al principio puedes hacerlo sin peso).", "Da un paso largo hacia atrás y baja la rodilla trasera hacia el suelo.", "La tibia delantera queda casi vertical y el tronco erguido.", "Empuja con el talón delantero para volver arriba.", "Termina las repeticiones de un lado y cambia."],
        ["Aufrecht stehen, in jeder Hand eine Kurzhantel seitlich (anfangs geht es auch ohne Gewicht).", "Mach einen langen Schritt zurück und senk das hintere Knie Richtung Boden.", "Das vordere Schienbein bleibt fast senkrecht, Oberkörper aufrecht.", "Über die vordere Ferse zurück in den Stand drücken.", "Alle Wiederholungen auf einer Seite, dann wechseln."]),
      T(["Most of the weight on the front leg.", "The knee lightly touches or hovers above the floor."],
        ["La mayor parte del peso en la pierna delantera.", "La rodilla roza o queda justo encima del suelo."],
        ["Das meiste Gewicht auf dem vorderen Bein.", "Das Knie berührt den Boden leicht oder schwebt knapp darüber."]),
      T(["Walking on a tightrope: keep the feet hip-width apart.", "Pushing off the back foot: drive through the front heel."],
        ["Pisar como en una cuerda floja: separa los pies a la anchura de la cadera.", "Impulsarte con el pie trasero: empuja con el talón delantero."],
        ["Wie auf einem Seil gehen: Füße hüftbreit auseinander.", "Mit dem hinteren Fuß abdrücken: über die vordere Ferse drücken."])),

    "Pallof_Press": X("Pallof_Press",
      T("Pallof press", "Press Pallof", "Pallof Press"),
      T("Core (anti-rotation), obliques", "Core (antirrotación), oblicuos", "Rumpf (Anti-Rotation), schräge Bauchmuskeln"),
      T(["Attach a band or cable at chest height and stand side-on to it.", "Hold the handle with both hands at your chest, feet hip-width, knees soft.", "Brace and press the hands straight out in front of you.", "Hold 2 seconds without letting the band twist you.", "Bring the hands back to the chest; after the reps, switch sides."],
        ["Fija una banda o polea a la altura del pecho y colócate de lado.", "Sujeta el agarre con las dos manos junto al pecho; pies a la anchura de la cadera, rodillas suaves.", "Aprieta el abdomen y empuja las manos rectas al frente.", "Sostén 2 segundos sin dejar que la banda te gire.", "Vuelve las manos al pecho; al terminar las repeticiones, cambia de lado."],
        ["Band oder Kabelzug auf Brusthöhe befestigen und seitlich dazu stehen.", "Griff mit beiden Händen an der Brust, Füße hüftbreit, Knie locker.", "Rumpf anspannen und die Hände gerade nach vorn drücken.", "2 Sekunden halten, ohne dass dich das Band verdreht.", "Hände zurück zur Brust; nach den Wiederholungen Seite wechseln."]),
      T(["Hips and shoulders stay square to the front.", "Further from the anchor = harder; kneeling = easier."],
        ["Cadera y hombros miran al frente todo el tiempo.", "Más lejos del anclaje = más difícil; de rodillas = más fácil."],
        ["Hüfte und Schultern bleiben nach vorn ausgerichtet.", "Weiter weg vom Ankerpunkt = schwerer; im Knien = leichter."]),
      T(["Rotating toward the anchor: step closer or use a lighter band.", "Shrugging the shoulders: keep them down, away from the ears."],
        ["Girar hacia el anclaje: acércate o usa una banda más suave.", "Encoger los hombros: mantenlos abajo, lejos de las orejas."],
        ["Zum Ankerpunkt drehen: näher rangehen oder leichteres Band.", "Schultern hochziehen: tief und weg von den Ohren halten."])),

    "Farmers_Walk": X("Farmers_Walk",
      T("Farmer carry", "Paseo del granjero (farmer carry)", "Farmer's Walk"),
      T("Grip, traps, core, whole body", "Agarre, trapecios, core, todo el cuerpo", "Griff, Nacken, Rumpf, ganzer Körper"),
      T(["Pick up two heavy dumbbells or kettlebells with a flat back, as in a deadlift.", "Stand tall: shoulders down, chest proud, abs braced.", "Walk with short, controlled steps, looking ahead.", "Keep breathing and do not let the weights swing.", "Set them down with a hip hinge, not a rounded back."],
        ["Levanta dos mancuernas o kettlebells pesadas con la espalda recta, como en un peso muerto.", "Ponte erguido: hombros abajo, pecho abierto, abdomen firme.", "Camina con pasos cortos y controlados, mirando al frente.", "Sigue respirando y no dejes que las pesas se balanceen.", "Déjalas en el suelo con una bisagra de cadera, sin redondear la espalda."],
        ["Heb zwei schwere Kurzhanteln oder Kettlebells mit geradem Rücken auf, wie beim Kreuzheben.", "Steh aufrecht: Schultern tief, Brust raus, Bauch fest.", "Geh mit kurzen, kontrollierten Schritten und schau nach vorn.", "Weiteratmen und die Gewichte nicht schwingen lassen.", "Mit einem Hip Hinge abstellen, nicht mit rundem Rücken."]),
      T(["Walk tall, as if a string pulls your head up.", "Heavy, but you could hold it a little longer."],
        ["Camina alto, como si un hilo tirara de tu cabeza hacia arriba.", "Pesado, pero podrías aguantar un poco más."],
        ["Groß gehen, als zöge ein Faden deinen Kopf nach oben.", "Schwer, aber du könntest noch etwas länger halten."]),
      T(["Leaning to one side or forward: use a lighter load.", "Shoulders creeping up: pull them down before each walk."],
        ["Inclinarte hacia un lado o hacia delante: usa menos peso.", "Hombros que suben: llévalos abajo antes de cada recorrido."],
        ["Zur Seite oder nach vorn lehnen: weniger Gewicht.", "Schultern wandern hoch: vor jeder Strecke nach unten ziehen."])),

    "bulgarian_split_squat": X("Split_Squat_with_Dumbbells",
      T("Bulgarian split squat (dumbbells)", "Sentadilla búlgara con mancuernas", "Bulgarische Kniebeuge mit Kurzhanteln"),
      T("Quads, glutes, hip stability", "Cuádriceps, glúteos, estabilidad de cadera", "Quadrizeps, Gesäß, Hüftstabilität"),
      T(["Stand about two steps in front of a bench and rest the top of your back foot on it.", "Hold a dumbbell in each hand (bodyweight in weeks 1–2, holding a support if needed).", "Lower straight down until the back knee is close to the floor.", "Keep the front foot flat and the torso slightly leaning forward.", "Push through the front foot to stand up; finish the reps, then switch legs."],
        ["Colócate a unos dos pasos delante de un banco y apoya el empeine del pie trasero en él.", "Sujeta una mancuerna en cada mano (sin peso en las semanas 1–2, con un apoyo si lo necesitas).", "Baja en vertical hasta que la rodilla trasera esté cerca del suelo.", "Pie delantero bien apoyado y tronco ligeramente inclinado hacia delante.", "Empuja con el pie delantero para subir; termina las repeticiones y cambia de pierna."],
        ["Stell dich etwa zwei Schritte vor eine Bank und leg den Spann des hinteren Fußes darauf.", "In jeder Hand eine Kurzhantel (in Woche 1–2 ohne Gewicht, bei Bedarf mit Halt).", "Senk dich gerade nach unten, bis das hintere Knie nah am Boden ist.", "Vorderer Fuß flach, Oberkörper leicht nach vorn geneigt.", "Über den vorderen Fuß hochdrücken; alle Wiederholungen, dann Bein wechseln."]),
      T(["The front leg does the work; the back leg is only support.", "Knee tracks over the middle of the foot.", "Easier: back foot on the floor (split squat)."],
        ["La pierna delantera trabaja; la trasera solo apoya.", "La rodilla va alineada con el centro del pie.", "Más fácil: pie trasero en el suelo (sentadilla split)."],
        ["Das vordere Bein arbeitet, das hintere stützt nur.", "Knie zeigt über die Fußmitte.", "Leichter: hinterer Fuß am Boden (Split Squat)."]),
      T(["Foot too close to the bench, so the front heel lifts: step further away.", "Losing balance: widen your stance sideways or hold onto something."],
        ["Pie demasiado cerca del banco, de modo que el talón delantero se levanta: aléjate más.", "Perder el equilibrio: separa más los pies a lo ancho o sujétate a algo."],
        ["Fuß zu nah an der Bank, sodass die vordere Ferse abhebt: weiter weg stellen.", "Gleichgewicht verlieren: Füße seitlich weiter auseinander oder festhalten."])),

    "One-Arm_Dumbbell_Row": X("One-Arm_Dumbbell_Row",
      T("One-arm dumbbell row", "Remo a una mano con mancuerna", "Einarmiges Kurzhantelrudern"),
      T("Lats, mid back, biceps", "Dorsales, espalda media, bíceps", "Latissimus, mittlerer Rücken, Bizeps"),
      T(["Place one hand and knee on a bench, the other foot on the floor.", "Hold the dumbbell in the free hand, arm long, back flat.", "Pull the elbow back toward your hip.", "Squeeze the shoulder blade at the top for a moment.", "Lower slowly to a full stretch."],
        ["Apoya una mano y una rodilla en un banco y el otro pie en el suelo.", "Sujeta la mancuerna con la mano libre, brazo estirado, espalda recta.", "Tira del codo hacia atrás, en dirección a la cadera.", "Junta la escápula arriba un instante.", "Baja despacio hasta estirar del todo."],
        ["Eine Hand und ein Knie auf die Bank, der andere Fuß am Boden.", "Hantel in der freien Hand, Arm lang, Rücken gerade.", "Ellbogen Richtung Hüfte nach hinten ziehen.", "Schulterblatt oben kurz zusammenziehen.", "Langsam bis zur vollen Dehnung absenken."]),
      T(["Pull with the elbow, not the hand.", "The torso stays still, no twisting."],
        ["Tira con el codo, no con la mano.", "El tronco no se mueve ni gira."],
        ["Mit dem Ellbogen ziehen, nicht mit der Hand.", "Oberkörper bleibt ruhig, kein Verdrehen."]),
      T(["Twisting the torso to lift heavier: lower the weight.", "Pulling toward the shoulder: aim for your hip pocket."],
        ["Girar el tronco para subir más peso: baja la carga.", "Tirar hacia el hombro: apunta al bolsillo del pantalón."],
        ["Oberkörper aufdrehen, um mehr zu heben: weniger Gewicht.", "Zur Schulter ziehen: Ziel auf die Hosentasche."])),

    "Single_Leg_Glute_Bridge": X("Single_Leg_Glute_Bridge",
      T("Single-leg glute bridge", "Puente de glúteo a una pierna", "Einbeinige Glute Bridge"),
      T("Glutes, hamstrings, pelvic stability", "Glúteos, isquiotibiales, estabilidad pélvica", "Gesäß, hintere Oberschenkel, Beckenstabilität"),
      T(["Lie on your back, knees bent, feet flat near your hips.", "Lift one leg, knee toward your chest or leg pointing up.", "Push through the heel of the working leg and lift the hips.", "Pause at the top with hips level and glute squeezed.", "Lower slowly; finish the reps, then switch."],
        ["Acuéstate boca arriba con las rodillas flexionadas y los pies cerca de la cadera.", "Eleva una pierna, con la rodilla hacia el pecho o la pierna estirada hacia arriba.", "Empuja con el talón de la pierna de apoyo y eleva la cadera.", "Pausa arriba con la cadera nivelada y el glúteo apretado.", "Baja despacio; termina las repeticiones y cambia de lado."],
        ["Leg dich auf den Rücken, Knie gebeugt, Füße nah am Po.", "Ein Bein anheben, Knie zur Brust oder Bein gestreckt nach oben.", "Über die Ferse des Standbeins drücken und die Hüfte heben.", "Oben kurz halten, Becken gerade, Po angespannt.", "Langsam absenken; alle Wiederholungen, dann Seite wechseln."]),
      T(["Hips stay level, like a tray of water.", "Push through the heel.", "Easier: both feet on the floor."],
        ["La cadera queda nivelada, como una bandeja con agua.", "Empuja con el talón.", "Más fácil: con los dos pies en el suelo."],
        ["Das Becken bleibt gerade, wie ein Tablett mit Wasser.", "Über die Ferse drücken.", "Leichter: mit beiden Füßen am Boden."]),
      T(["Arching the lower back: lift only until hips and thighs are in line.", "Hip dropping on one side: shorten the range and squeeze harder."],
        ["Arquear la zona lumbar: sube solo hasta alinear cadera y muslo.", "Cadera que cae hacia un lado: reduce el recorrido y aprieta más."],
        ["Hohlkreuz: nur so hoch, bis Hüfte und Oberschenkel in einer Linie sind.", "Becken kippt zur Seite: Bewegung verkürzen und fester anspannen."])),

    "Kettlebell_One-Legged_Deadlift": X("Kettlebell_One-Legged_Deadlift",
      T("Single-leg kettlebell deadlift", "Peso muerto a una pierna con kettlebell", "Einbeiniges Kreuzheben mit Kettlebell"),
      T("Hamstrings, glutes, balance, foot stability", "Isquiotibiales, glúteos, equilibrio, estabilidad del pie", "Hintere Oberschenkel, Gesäß, Gleichgewicht, Fußstabilität"),
      T(["Stand on one leg, knee soft, kettlebell in the opposite hand.", "Hinge forward at the hip while the free leg reaches straight back.", "Keep the hips square to the floor and the back flat.", "Lower until the torso is almost parallel or you feel a strong stretch.", "Drive the standing hip forward to come up; finish the reps, then switch."],
        ["De pie sobre una pierna, rodilla suave, kettlebell en la mano contraria.", "Inclínate desde la cadera mientras la pierna libre se estira hacia atrás.", "Cadera paralela al suelo y espalda recta.", "Baja hasta que el tronco esté casi paralelo o notes un estiramiento fuerte.", "Empuja la cadera de apoyo hacia delante para subir; termina y cambia de lado."],
        ["Auf einem Bein stehen, Knie locker, Kettlebell in der gegenüberliegenden Hand.", "Aus der Hüfte nach vorn neigen, das freie Bein streckt sich nach hinten.", "Hüfte parallel zum Boden, Rücken gerade.", "Senken, bis der Oberkörper fast waagrecht ist oder du eine deutliche Dehnung spürst.", "Standhüfte nach vorn schieben und aufrichten; alle Wiederholungen, dann wechseln."]),
      T(["The body moves like a seesaw: head and back foot in one line.", "Easier: keep the back toes on the floor as a kickstand."],
        ["El cuerpo se mueve como un balancín: cabeza y pie trasero en línea.", "Más fácil: deja la punta del pie trasero en el suelo como apoyo."],
        ["Der Körper bewegt sich wie eine Wippe: Kopf und hinterer Fuß in einer Linie.", "Leichter: hintere Zehen als Stütze am Boden lassen."]),
      T(["Hip opening to the side: point the back toes down at the floor.", "Rounding the back to reach lower: stop while your back is still flat."],
        ["Abrir la cadera hacia un lado: la punta del pie trasero mira al suelo.", "Redondear la espalda para bajar más: para mientras la espalda siga recta."],
        ["Hüfte dreht nach außen auf: Hintere Zehenspitze zeigt zum Boden.", "Rücken runden, um tiefer zu kommen: Stopp, solange der Rücken gerade ist."])),

    "one_arm_press": X("Standing_Palm-In_One-Arm_Dumbbell_Press",
      T("Standing one-arm dumbbell press", "Press de hombro de pie a una mano", "Einarmiges Kurzhantel-Schulterdrücken im Stand"),
      T("Shoulders, triceps, core (anti-side bend)", "Hombros, tríceps, core (anti-inclinación lateral)", "Schultern, Trizeps, Rumpf (gegen Seitneigung)"),
      T(["Stand hip-width with one dumbbell at shoulder height, palm facing in.", "Squeeze glutes and abs; the free hand can rest on your belly.", "Press the dumbbell straight up until the arm is extended next to your ear.", "Lower under control back to the shoulder.", "Finish the reps on one side, then switch."],
        ["De pie, pies a la anchura de la cadera, mancuerna a la altura del hombro con la palma hacia dentro.", "Aprieta glúteos y abdomen; la mano libre puede ir sobre el abdomen.", "Empuja la mancuerna hacia arriba hasta estirar el brazo junto a la oreja.", "Baja controlando hasta el hombro.", "Termina las repeticiones de un lado y cambia."],
        ["Hüftbreit stehen, eine Hantel auf Schulterhöhe, Handfläche nach innen.", "Po und Bauch anspannen; die freie Hand kann auf dem Bauch liegen.", "Hantel gerade nach oben drücken, bis der Arm neben dem Ohr gestreckt ist.", "Kontrolliert zurück zur Schulter.", "Alle Wiederholungen auf einer Seite, dann wechseln."]),
      T(["Do not lean away from the weight.", "Ribs down, no arching.", "Easier: press half-kneeling."],
        ["No te inclines hacia el lado contrario a la pesa.", "Costillas abajo, sin arquear la espalda.", "Más fácil: hazlo con una rodilla en el suelo."],
        ["Nicht von der Hantel weglehnen.", "Rippen unten, kein Hohlkreuz.", "Leichter: im Halbknien drücken."]),
      T(["Arching the lower back to finish the press: use a lighter weight.", "Shrugging: keep the shoulder away from the ear at the start."],
        ["Arquear la zona lumbar para terminar el press: usa menos peso.", "Encoger el hombro: mantenlo lejos de la oreja al empezar."],
        ["Hohlkreuz, um das Drücken zu beenden: weniger Gewicht.", "Schulter hochziehen: am Anfang weg vom Ohr halten."])),

    "Side_Bridge": X("Side_Bridge",
      T("Side plank", "Plancha lateral", "Seitstütz"),
      T("Obliques, glutes, shoulder stability", "Oblicuos, glúteos, estabilidad de hombro", "Schräge Bauchmuskeln, Gesäß, Schulterstabilität"),
      T(["Lie on your side with the elbow directly under the shoulder.", "Stack the feet, or bend the knees for the easier version.", "Lift the hips until your body forms a straight line.", "Hold while breathing calmly.", "Lower with control and switch sides."],
        ["Acuéstate de lado con el codo justo debajo del hombro.", "Pon un pie sobre otro o flexiona las rodillas para la versión fácil.", "Eleva la cadera hasta formar una línea recta con el cuerpo.", "Mantén la posición respirando con calma.", "Baja con control y cambia de lado."],
        ["Leg dich auf die Seite, Ellbogen direkt unter der Schulter.", "Füße übereinander oder Knie gebeugt für die leichtere Variante.", "Hüfte heben, bis der Körper eine gerade Linie bildet.", "Ruhig atmend halten.", "Kontrolliert absenken und Seite wechseln."]),
      T(["Push the floor away with the forearm.", "Hips forward, not piked back."],
        ["Empuja el suelo con el antebrazo.", "Cadera adelante, no hacia atrás."],
        ["Mit dem Unterarm den Boden wegdrücken.", "Hüfte nach vorn, nicht nach hinten geknickt."]),
      T(["Hips sagging: shorten the hold or bend the knees.", "Shoulder collapsing: push actively away from the floor."],
        ["Cadera que se hunde: acorta el tiempo o flexiona las rodillas.", "Hombro hundido: empuja activamente el suelo."],
        ["Hüfte sackt ab: kürzer halten oder Knie beugen.", "Schulter sinkt ein: aktiv vom Boden wegdrücken."])),

    "suitcase_carry": X(null,
      T("Suitcase carry", "Paseo de maleta (suitcase carry)", "Suitcase Carry (einseitiges Tragen)"),
      T("Core (anti-side bend), obliques, grip", "Core (anti-inclinación lateral), oblicuos, agarre", "Rumpf (gegen Seitneigung), schräge Bauchmuskeln, Griff"),
      T(["Pick up one heavy dumbbell or kettlebell at your side, like a suitcase.", "Stand perfectly upright: shoulders level, abs braced.", "Walk the set distance with short, controlled steps.", "Turn around, switch hands and walk back.", "Set the weight down with a hip hinge."],
        ["Levanta una mancuerna o kettlebell pesada a un lado, como una maleta.", "Ponte totalmente erguido: hombros nivelados, abdomen firme.", "Camina la distancia indicada con pasos cortos y controlados.", "Da la vuelta, cambia de mano y regresa.", "Deja la pesa en el suelo con una bisagra de cadera."],
        ["Heb eine schwere Kurzhantel oder Kettlebell seitlich auf, wie einen Koffer.", "Steh ganz aufrecht: Schultern auf gleicher Höhe, Bauch fest.", "Geh die angegebene Strecke mit kurzen, kontrollierten Schritten.", "Umdrehen, Hand wechseln und zurückgehen.", "Gewicht mit einem Hip Hinge abstellen."]),
      T(["Do not lean toward or away from the weight.", "Free arm relaxed, or slightly out to the side for balance."],
        ["No te inclines hacia la pesa ni hacia el otro lado.", "Brazo libre relajado o un poco separado para el equilibrio."],
        ["Nicht zur Hantel hin oder von ihr weg lehnen.", "Freier Arm locker oder leicht zur Seite für die Balance."]),
      T(["Bending sideways: use a lighter load.", "Fast, long steps: slow down and stay tall."],
        ["Inclinarte lateralmente: usa menos peso.", "Pasos rápidos y largos: ve más despacio y mantente alto."],
        ["Seitlich abknicken: weniger Gewicht.", "Schnelle, lange Schritte: langsamer gehen und groß bleiben."])),

    "zone2_run": X(null,
      T("Easy run (zone 2)", "Carrera suave (zona 2)", "Lockerer Lauf (Zone 2)"),
      T("Heart and lungs, legs", "Corazón y pulmones, piernas", "Herz-Kreislauf, Beine"),
      T(["Warm up with 5 min of brisk walking, leg swings and ankle rocks.", "Start slower than you think: perceived effort (RPE) 3–4 out of 10.", "Talk test: you can speak in full sentences and could breathe through your nose.", "If breathing gets heavy, slow down or walk for a minute: that is part of the plan.", "Finish with 3–5 min of walking and the stretches of the day."],
        ["Calienta con 5 min de caminata rápida, balanceos de pierna y movilidad de tobillo.", "Empieza más lento de lo que crees: esfuerzo percibido (RPE) 3–4 sobre 10.", "Prueba del habla: puedes decir frases completas y podrías respirar por la nariz.", "Si la respiración se acelera, baja el ritmo o camina un minuto: es parte del plan.", "Termina con 3–5 min caminando y los estiramientos del día."],
        ["Wärm dich mit 5 Min. zügigem Gehen, Beinpendeln und Sprunggelenkmobilisation auf.", "Starte langsamer als gedacht: Anstrengung (RPE) 3–4 von 10.", "Sprechtest: Du kannst in ganzen Sätzen sprechen und könntest durch die Nase atmen.", "Wird die Atmung schwer, langsamer laufen oder eine Minute gehen: Das gehört zum Plan.", "Mit 3–5 Min. Gehen und den Dehnübungen des Tages abschließen."]),
      T(["Short, light steps: a quicker cadence beats a long stride.", "Slow is the point: zone 2 builds your aerobic base.", "No impact option: the same time on a bike, cross-trainer or brisk incline walk."],
        ["Pasos cortos y ligeros: mejor más frecuencia que una zancada larga.", "Lento es el objetivo: la zona 2 construye tu base aeróbica.", "Opción sin impacto: el mismo tiempo en bici, elíptica o caminando rápido en cuesta."],
        ["Kurze, leichte Schritte: lieber hohe Frequenz als lange Schritte.", "Langsam ist der Sinn: Zone 2 baut deine Grundlagenausdauer auf.", "Ohne Stoßbelastung: dieselbe Zeit auf dem Rad, Crosstrainer oder zügig bergauf gehen."]),
      T(["Running every easy run too fast: if you cannot talk, slow down.", "Adding time too quickly: follow the plan, about 5 min more per week."],
        ["Hacer cada carrera suave demasiado rápida: si no puedes hablar, frena.", "Subir el tiempo demasiado deprisa: sigue el plan, unos 5 min más por semana."],
        ["Jeden lockeren Lauf zu schnell laufen: Wenn du nicht sprechen kannst, bremsen.", "Zeit zu schnell steigern: Halte dich an den Plan, etwa 5 Min. mehr pro Woche."])),

    "run_intervals": X(null,
      T("Running intervals", "Intervalos de carrera", "Laufintervalle"),
      T("Heart and lungs, legs, speed", "Corazón y pulmones, piernas, velocidad", "Herz-Kreislauf, Beine, Tempo"),
      T(["Warm up 10 min at an easy pace (RPE 3).", "Run each fast block at the RPE given for the week.", "Recover by walking or jogging very easily until your breathing calms.", "Keep the same pace on every rep: the last should feel like the first.", "Cool down 5 min easy, then stretch calves and hip flexors."],
        ["Calienta 10 min a ritmo suave (RPE 3).", "Corre cada bloque rápido al RPE indicado para la semana.", "Recupera caminando o trotando muy suave hasta que la respiración se calme.", "Mantén el mismo ritmo en todas las repeticiones: la última debe sentirse como la primera.", "Vuelta a la calma: 5 min suaves y estira gemelos y flexores de cadera."],
        ["10 Min. locker einlaufen (RPE 3).", "Lauf jeden schnellen Abschnitt mit dem RPE der Woche.", "Erhol dich gehend oder sehr locker joggend, bis sich die Atmung beruhigt.", "Gleiches Tempo bei jeder Wiederholung: Die letzte soll sich wie die erste anfühlen.", "5 Min. locker auslaufen, dann Waden und Hüftbeuger dehnen."]),
      T(["RPE 7: hard but controlled, a few words possible. RPE 8: only 2–3 words. RPE 9: almost no talking.", "No impact option: the same intervals on a bike.", "Flat route or track; avoid steep downhill sections."],
        ["RPE 7: duro pero controlado, puedes decir algunas palabras. RPE 8: solo 2–3 palabras. RPE 9: casi no puedes hablar.", "Opción sin impacto: los mismos intervalos en bici.", "Recorrido llano o pista; evita bajadas pronunciadas."],
        ["RPE 7: hart, aber kontrolliert, ein paar Worte gehen. RPE 8: nur 2–3 Worte. RPE 9: kaum noch sprechen.", "Ohne Stoßbelastung: dieselben Intervalle auf dem Rad.", "Flache Strecke oder Bahn; steile Bergab-Passagen meiden."]),
      T(["Sprinting the first rep and fading on the last: start a little slower.", "Skipping the warm-up: it protects calves and hamstrings."],
        ["Esprintar la primera y hundirte en la última: empieza algo más lento.", "Saltarte el calentamiento: protege gemelos e isquiotibiales."],
        ["Erste Wiederholung sprinten und bei der letzten einbrechen: etwas langsamer starten.", "Aufwärmen auslassen: Es schützt Waden und hintere Oberschenkel."])),

    "bike_intervals": X("Bicycling_Stationary",
      T("Bike intervals", "Intervalos en bici", "Rad-Intervalle"),
      T("Heart and lungs, quads, glutes", "Corazón y pulmones, cuádriceps, glúteos", "Herz-Kreislauf, Quadrizeps, Gesäß"),
      T(["Set the saddle so the knee is slightly bent at the bottom of the pedal stroke.", "Warm up 10 min at easy resistance (RPE 3).", "For each hard block, raise resistance and cadence to the RPE given.", "Recover with very light pedalling.", "Cool down 5 min easy."],
        ["Ajusta el sillín para que la rodilla quede ligeramente flexionada en el punto más bajo del pedaleo.", "Calienta 10 min con resistencia suave (RPE 3).", "En cada bloque fuerte, sube resistencia y cadencia hasta el RPE indicado.", "Recupera pedaleando muy suave.", "Vuelta a la calma: 5 min suaves."],
        ["Sattel so einstellen, dass das Knie unten leicht gebeugt ist.", "10 Min. mit leichtem Widerstand einfahren (RPE 3).", "In jedem harten Abschnitt Widerstand und Trittfrequenz bis zum angegebenen RPE erhöhen.", "Mit sehr leichtem Treten erholen.", "5 Min. locker ausfahren."]),
      T(["Zero impact: ideal for deload weeks or tired joints.", "Stationary bike, spin bike or an outdoor bike on a safe, quiet road."],
        ["Cero impacto: ideal en semanas de descarga o con articulaciones cargadas.", "Bici estática, de spinning o bici al aire libre en una vía segura y tranquila."],
        ["Keine Stoßbelastung: ideal für Entlastungswochen oder müde Gelenke.", "Heimtrainer, Spinningrad oder Fahrrad auf einer sicheren, ruhigen Strecke."]),
      T(["Resistance too low, so you spin fast but it is not hard: add resistance.", "Hips rocking on the saddle: lower the saddle slightly."],
        ["Resistencia demasiado baja, pedaleas rápido pero no cuesta: súbela.", "Cadera que se balancea en el sillín: baja un poco el sillín."],
        ["Zu wenig Widerstand, schnell, aber nicht hart: mehr Widerstand.", "Hüfte wackelt im Sattel: Sattel etwas tiefer stellen."])),

    "run_drills": X(null,
      T("Running drills (A-skips and strides)", "Técnica de carrera (skipping y progresivos)", "Lauf-ABC (Skippings und Steigerungen)"),
      T("Running technique, calves, coordination", "Técnica de carrera, gemelos, coordinación", "Lauftechnik, Waden, Koordination"),
      T(["After 10 min of easy jogging, find 20–30 m of flat ground.", "A-skip: march with a small hop, knee to hip height, opposite arm forward.", "Walk back to the start.", "Stride: accelerate smoothly over 20 m to about 80% of top speed, then ease off.", "Stay relaxed: shoulders down, hands loose."],
        ["Tras 10 min de trote suave, busca 20–30 m de terreno llano.", "Skipping A: marcha con un pequeño salto, rodilla a la altura de la cadera y brazo contrario adelante.", "Vuelve caminando al inicio.", "Progresivo: acelera suavemente en 20 m hasta un 80% de tu velocidad máxima y luego suelta.", "Mantente relajado: hombros abajo, manos sueltas."],
        ["Nach 10 Min. lockerem Joggen 20–30 m flache Strecke suchen.", "A-Skipping: Marschieren mit kleinem Hüpfer, Knie bis Hüfthöhe, Gegenarm nach vorn.", "Zurück zum Start gehen.", "Steigerung: über 20 m locker auf etwa 80 % des Maximaltempos beschleunigen, dann auslaufen.", "Locker bleiben: Schultern tief, Hände entspannt."]),
      T(["Land under your hips on the front of the foot.", "Quality over fatigue: recover fully between reps.", "No impact option: skip the drills and do 3 short accelerations on the bike."],
        ["Aterriza bajo la cadera, con la parte delantera del pie.", "Calidad antes que cansancio: recupera del todo entre repeticiones.", "Opción sin impacto: sáltate la técnica y haz 3 aceleraciones cortas en bici."],
        ["Unter der Hüfte auf dem Vorfuß landen.", "Qualität vor Ermüdung: zwischen den Wiederholungen voll erholen.", "Ohne Stoßbelastung: Lauf-ABC weglassen und 3 kurze Steigerungen auf dem Rad fahren."]),
      T(["Leaning back: stay tall with a slight forward lean.", "Tense shoulders: shake the arms out between reps."],
        ["Echarte hacia atrás: mantente alto con una ligera inclinación hacia delante.", "Hombros tensos: suelta los brazos entre repeticiones."],
        ["Nach hinten lehnen: groß bleiben, leicht nach vorn geneigt.", "Verspannte Schultern: Arme zwischen den Wiederholungen ausschütteln."])),

    "Runners_Stretch": X("Runners_Stretch",
      T("Runner's stretch", "Estiramiento del corredor", "Läuferdehnung"),
      T("Hamstrings, calves", "Isquiotibiales, gemelos", "Hintere Oberschenkel, Waden"),
      T(["From a lunge, place both hands on the floor beside the front foot.", "Shift your hips back and straighten the front leg.", "Pull the front toes slightly toward you.", "Keep the back long and breathe slowly.", "Hold for the time given, then switch."],
        ["Desde una zancada, apoya las dos manos en el suelo junto al pie delantero.", "Lleva la cadera hacia atrás y estira la pierna delantera.", "Lleva un poco la punta del pie delantero hacia ti.", "Espalda larga y respiración lenta.", "Mantén el tiempo indicado y cambia de lado."],
        ["Aus dem Ausfallschritt beide Hände neben den vorderen Fuß setzen.", "Hüfte nach hinten schieben und das vordere Bein strecken.", "Vordere Zehen leicht zu dir ziehen.", "Rücken lang, langsam atmen.", "Angegebene Zeit halten, dann wechseln."]),
      T(["A gentle stretch, never painful.", "Hands on blocks or a step if the floor is too far away."],
        ["Estiramiento suave, nunca doloroso.", "Manos sobre bloques o un escalón si el suelo queda lejos."],
        ["Sanfte Dehnung, nie schmerzhaft.", "Hände auf Blöcke oder eine Stufe, wenn der Boden zu weit weg ist."]),
      T(["Bouncing: hold still and breathe.", "Strongly rounded back: bend the front knee a little."],
        ["Rebotar: quédate quieto y respira.", "Espalda muy redondeada: flexiona un poco la rodilla delantera."],
        ["Wippen: ruhig halten und atmen.", "Stark runder Rücken: vorderes Knie etwas beugen."])),

    "calf_stretch": X("Calf_Stretch_Hands_Against_Wall",
      T("Wall calf stretch", "Estiramiento de gemelo en la pared", "Wadendehnung an der Wand"),
      T("Calves, Achilles tendon", "Gemelos, tendón de Aquiles", "Waden, Achillessehne"),
      T(["Stand facing a wall with your hands on it at shoulder height.", "Step one foot back, heel down, toes pointing forward.", "Lean into the wall, keeping the back leg straight.", "Hold, then bend the back knee slightly to stretch the lower calf.", "Switch sides."],
        ["De pie frente a una pared, con las manos apoyadas a la altura de los hombros.", "Lleva un pie atrás, talón en el suelo y punta hacia delante.", "Inclínate hacia la pared manteniendo estirada la pierna trasera.", "Sostén y luego flexiona un poco la rodilla trasera para estirar la parte baja del gemelo.", "Cambia de lado."],
        ["Vor eine Wand stellen, Hände auf Schulterhöhe abstützen.", "Einen Fuß nach hinten, Ferse unten, Zehen nach vorn.", "In die Wand lehnen, hinteres Bein gestreckt.", "Halten, dann das hintere Knie leicht beugen, um die untere Wade zu dehnen.", "Seite wechseln."]),
      T(["The back heel stays on the floor.", "Breathe slowly into the stretch."],
        ["El talón trasero no se levanta.", "Respira despacio durante el estiramiento."],
        ["Die hintere Ferse bleibt am Boden.", "Langsam in die Dehnung atmen."]),
      T(["Back foot turned out: point the toes straight ahead.", "Heel lifting: step a little closer to the wall."],
        ["Pie trasero girado hacia fuera: apunta los dedos al frente.", "Talón que se levanta: acércate un poco a la pared."],
        ["Hinterer Fuß dreht nach außen: Zehen gerade nach vorn.", "Ferse hebt ab: etwas näher an die Wand."])),

    "Kneeling_Hip_Flexor": X("Kneeling_Hip_Flexor",
      T("Half-kneeling hip flexor stretch", "Estiramiento de flexor de cadera de rodillas", "Hüftbeugerdehnung im Halbknien"),
      T("Hip flexors, quads", "Flexores de cadera, cuádriceps", "Hüftbeuger, Quadrizeps"),
      T(["Kneel on one knee (on a cushion), other foot flat in front.", "Tuck the pelvis under slightly and squeeze the glute of the back leg.", "Shift your weight gently forward until you feel a stretch at the front of the back hip.", "Raise the arm on the kneeling side for a deeper stretch.", "Hold, breathe, switch."],
        ["Apoya una rodilla en el suelo (sobre un cojín) y el otro pie delante.", "Mete ligeramente la pelvis y aprieta el glúteo de la pierna trasera.", "Lleva el peso suavemente hacia delante hasta notar el estiramiento en la parte delantera de la cadera trasera.", "Eleva el brazo del lado de la rodilla apoyada para estirar más.", "Mantén, respira y cambia."],
        ["Knie dich auf ein Knie (mit Kissen), der andere Fuß steht vorn.", "Becken leicht aufrichten und den Po des hinteren Beins anspannen.", "Gewicht sanft nach vorn verlagern, bis du vorn an der hinteren Hüfte eine Dehnung spürst.", "Arm auf der Seite des knienden Beins heben für mehr Dehnung.", "Halten, atmen, wechseln."]),
      T(["The glute squeeze is what makes the stretch work.", "Torso tall, ribs down."],
        ["Apretar el glúteo es lo que hace que funcione.", "Tronco erguido, costillas abajo."],
        ["Die Po-Spannung macht die Dehnung wirksam.", "Oberkörper aufrecht, Rippen unten."]),
      T(["Arching the lower back: tuck the pelvis more and lean less.", "Lunging too far forward: a small shift, more glute."],
        ["Arquear la zona lumbar: mete más la pelvis e inclínate menos.", "Avanzar demasiado: desplazamiento pequeño, más glúteo."],
        ["Hohlkreuz: Becken mehr aufrichten, weniger nach vorn.", "Zu weit nach vorn: kleine Verlagerung, mehr Po-Spannung."]))
  };

  window.PLAN_DATA = {
    plan: "functional",
    intro: T("Twelve weeks to move better and get fit: two functional strength sessions, one easy zone-2 run and one interval session per week, plus a 10-minute daily mobility routine for hips, ankles and thoracic spine. You build up gradually from run-walking to up to 45 minutes of easy running and stronger everyday movement patterns.",
             "Doce semanas para moverte mejor y ponerte en forma: dos sesiones de fuerza funcional, una carrera suave en zona 2 y una sesión de intervalos por semana, más una rutina diaria de movilidad de 10 minutos para cadera, tobillos y columna torácica. Avanzas poco a poco desde alternar trote y caminata hasta 45 minutos de carrera suave y patrones de movimiento cotidianos más fuertes.",
             "Zwölf Wochen, um dich besser zu bewegen und fit zu werden: zwei funktionelle Krafteinheiten, ein lockerer Lauf in Zone 2 und eine Intervalleinheit pro Woche, dazu eine tägliche 10-Minuten-Mobilitätsroutine für Hüfte, Sprunggelenke und Brustwirbelsäule. Du steigerst dich schrittweise vom Wechsel aus Joggen und Gehen bis zu 45 Minuten lockerem Laufen und kräftigeren Alltagsbewegungen."),
    perWeek: "4",
    sessionLength: "40–50 min",
    phases: [
      { name: T("Foundation", "Base", "Grundlage"),
        focus: T("Learn squat, hinge, push, pull and lunge with light loads; run-walk to build an aerobic base; short 30 s–1 min intervals; daily mobility habit. Deload in week 4.",
                 "Aprender sentadilla, bisagra, empuje, tirón y zancada con cargas ligeras; alternar trote y caminata para crear base aeróbica; intervalos cortos de 30 s–1 min; hábito diario de movilidad. Descarga en la semana 4.",
                 "Kniebeuge, Hip Hinge, Drücken, Ziehen und Ausfallschritt mit leichten Gewichten lernen; Joggen und Gehen im Wechsel für die Grundlagenausdauer; kurze Intervalle von 30 s–1 Min.; tägliche Mobilitätsgewohnheit. Entlastung in Woche 4."),
        weeks: [1, 2, 3, 4] },
      { name: T("Build", "Desarrollo", "Aufbau"),
        focus: T("Kettlebell swing, single-leg deadlift and loaded carries; zone-2 runs that progress from run-walk to 30 min continuous; 2–3 min intervals at a hard, steady pace. Deload in week 8.",
                 "Swing con kettlebell, peso muerto a una pierna y acarreos con carga; carreras en zona 2 que pasan de alternar trote y caminata a 30 min continuos; intervalos de 2–3 min a ritmo duro y constante. Descarga en la semana 8.",
                 "Kettlebell Swing, einbeiniges Kreuzheben und Tragen mit Gewicht; Läufe in Zone 2, vom Wechsel aus Joggen und Gehen bis zu 30 Min. am Stück; 2–3-Min.-Intervalle in hartem, gleichmäßigem Tempo. Entlastung in Woche 8."),
        weeks: [5, 6, 7, 8] },
      { name: T("Peak and consolidate", "Pico y consolidación", "Höhepunkt und Festigung"),
        focus: T("Heavier loads with low reps, longer carries, easy runs up to 45 min and short hard intervals. Week 12: less volume and a 2 km test.",
                 "Cargas más pesadas con pocas repeticiones, acarreos más largos, carreras suaves de hasta 45 min e intervalos cortos y duros. Semana 12: menos volumen y un test de 2 km.",
                 "Schwerere Gewichte mit wenigen Wiederholungen, längere Tragestrecken, lockere Läufe bis 45 Min. und kurze, harte Intervalle. Woche 12: weniger Umfang und ein 2-km-Test."),
        weeks: [9, 10, 11, 12] }
    ],
    weeks: weeks,
    exercises: exercises
  };
})();
