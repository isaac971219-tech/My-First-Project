/* Fit Nutrition: programa de 12 semanas para el área de miembros.
   La nutrición es el centro: cada semana tiene un tema (note) y 2–3 hábitos medibles.
   Entrenamiento de apoyo: 2 sesiones de cuerpo completo (30–40 min) + 1 caminata progresiva.
   Imágenes: free-exercise-db (dominio público). Formato: ver ESQUEMA.md. */
(function () {
  function L(en, es, de) { return { en: en, es: es, de: de }; }

  /* ---------- Fases ---------- */
  var phases = [
    { name: L("Foundation", "Base", "Grundlagen"),
      focus: L("Meal structure, protein, vegetables and water. Learn the basic movements with light weights.",
               "Estructura de comidas, proteína, verduras y agua. Aprende los movimientos básicos con poco peso.",
               "Mahlzeitenstruktur, Protein, Gemüse und Wasser. Lerne die Grundübungen mit leichten Gewichten."),
      weeks: [1, 2, 3, 4] },
    { name: L("Build", "Construcción", "Aufbau"),
      focus: L("Shopping, meal prep, eating out and cravings. A bit more volume and a dumbbell for squats.",
               "Compras, meal prep, comer fuera y antojos. Un poco más de volumen y mancuerna en la sentadilla.",
               "Einkauf, Meal Prep, Auswärtsessen und Heißhunger. Etwas mehr Volumen und eine Kurzhantel für Kniebeugen."),
      weeks: [5, 6, 7, 8] },
    { name: L("Consolidate", "Consolidación", "Festigen"),
      focus: L("Alcohol, labels, sleep and maintenance. Slightly heavier weights and a plan for after the program.",
               "Alcohol, etiquetas, sueño y mantenimiento. Pesos algo mayores y un plan para después del programa.",
               "Alkohol, Etiketten, Schlaf und Erhaltung. Etwas schwerere Gewichte und ein Plan für die Zeit danach."),
      weeks: [9, 10, 11, 12] }
  ];

  /* ---------- Temas semanales (note) y hábitos ---------- */
  var THEMES = [
    /* 1. Estructura de comidas */
    { note: L(
        "Theme: meal structure. Aim for 3 main meals (plus 1 planned snack if you need it) at roughly regular times. Build lunch and dinner with the plate method: half the plate vegetables, as in Harvard's Healthy Eating Plate; hand portions are a practical guide: a palm of protein, a fist of carbs and a thumb of fat. Sample day: breakfast Greek yogurt, oats, berries and nuts; lunch chicken or tofu, rice and roasted vegetables; snack fruit and a handful of nuts or a protein shake; dinner salmon or lentils, potatoes and salad with olive oil. Portions and your calorie and protein range are set with Isaac in your check-in, and no foods are banned. Health note: if you have diabetes, kidney disease, an eating disorder (now or in the past), are pregnant or breastfeeding, or take medication, talk to your doctor or a registered dietitian before changing your diet.",
        "Tema: estructura de comidas. Busca hacer 3 comidas principales (más 1 snack planificado si lo necesitas) a horas más o menos regulares. Arma el almuerzo y la cena con el método del plato: mitad verduras, como en el Plato Saludable de Harvard; las porciones con la mano son una guía práctica: una palma de proteína, un puño de carbohidratos y un pulgar de grasa. Día de ejemplo: desayuno yogur griego, avena, frutos rojos y nueces; almuerzo pollo o tofu, arroz y verduras asadas; snack fruta y un puñado de frutos secos o un batido de proteína; cena salmón o lentejas, papas y ensalada con aceite de oliva. Las porciones y tu rango de calorías y proteína se definen con Isaac en tu revisión, y no hay alimentos prohibidos. Aviso de salud: si tienes diabetes, enfermedad renal, un trastorno de la conducta alimentaria (actual o pasado), estás embarazada o en lactancia, o tomas medicación, consulta a tu médico o a un nutricionista antes de cambiar tu alimentación.",
        "Thema: Mahlzeitenstruktur. Ziel sind 3 Hauptmahlzeiten (plus 1 geplanter Snack, wenn du ihn brauchst) zu ungefähr festen Zeiten. Stell Mittag- und Abendessen nach der Tellermethode zusammen: die Hälfte Gemüse wie beim Healthy Eating Plate von Harvard; Handportionen sind eine praktische Orientierung: eine Handfläche Protein, eine Faust Kohlenhydrate und ein Daumen Fett. Beispieltag: Frühstück griechischer Joghurt, Haferflocken, Beeren und Nüsse; Mittagessen Hähnchen oder Tofu, Reis und Ofengemüse; Snack Obst und eine Handvoll Nüsse oder ein Proteinshake; Abendessen Lachs oder Linsen, Kartoffeln und Salat mit Olivenöl. Portionen sowie dein Kalorien- und Proteinbereich werden im Check-in mit Isaac festgelegt, und kein Lebensmittel ist verboten. Gesundheitshinweis: Wenn du Diabetes, eine Nierenerkrankung oder eine Essstörung (aktuell oder früher) hast, schwanger bist oder stillst oder Medikamente nimmst, sprich vor einer Ernährungsumstellung mit deiner Ärztin, deinem Arzt oder einer Ernährungsfachkraft."),
      habits: [
        L("Eat 3 main meals at roughly the same times on at least 5 of 7 days.",
          "Haz 3 comidas principales a horas parecidas al menos 5 de 7 días.",
          "Iss an mindestens 5 von 7 Tagen 3 Hauptmahlzeiten zu ungefähr gleichen Zeiten."),
        L("Build at least 1 meal a day with the plate method (half vegetables, palm of protein, fist of carbs).",
          "Arma al menos 1 comida al día con el método del plato (mitad verduras, palma de proteína, puño de carbohidratos).",
          "Stell mindestens 1 Mahlzeit pro Tag nach der Tellermethode zusammen (halb Gemüse, Handfläche Protein, Faust Kohlenhydrate)."),
        L("Write down what you eat on 3 days: no counting, just notes for your check-in.",
          "Anota lo que comes durante 3 días: sin contar nada, solo notas para tu revisión.",
          "Schreib an 3 Tagen auf, was du isst: ohne Zählen, nur Notizen für deinen Check-in.")
      ] },

    /* 2. Proteína en cada comida */
    { note: L(
        "Theme: protein in every meal. For active adults, the International Society of Sports Nutrition suggests about 1.4–2.0 g of protein per kg of body weight per day, spread over meals with roughly 20–40 g each (Jäger et al., ISSN position stand, 2017). In practice: 1–2 palms of protein per main meal. Easy, affordable sources: eggs, Greek yogurt or skyr, quark, cottage cheese, chicken, canned tuna, tofu, lentils, beans and chickpeas. A protein shake is optional and only a practical help, never a must. Isaac confirms your personal range in the check-in. If you have kidney disease, ask your doctor before eating more protein. Quick idea: overnight oats with skyr, oats, milk and frozen berries.",
        "Tema: proteína en cada comida. Para adultos activos, la International Society of Sports Nutrition sugiere alrededor de 1,4–2,0 g de proteína por kg de peso corporal al día, repartidos en comidas de unos 20–40 g cada una (Jäger et al., postura de la ISSN, 2017). En la práctica: 1–2 palmas de proteína por comida principal. Fuentes fáciles y económicas: huevos, yogur griego o skyr, quark, queso cottage, pollo, atún en lata, tofu, lentejas, frijoles y garbanzos. El batido de proteína es opcional y solo una ayuda práctica, nunca una obligación. Isaac confirma tu rango personal en la revisión. Si tienes enfermedad renal, consulta a tu médico antes de aumentar la proteína. Idea rápida: avena remojada (overnight oats) con skyr, avena, leche y frutos rojos congelados.",
        "Thema: Protein in jeder Mahlzeit. Für aktive Erwachsene empfiehlt die International Society of Sports Nutrition etwa 1,4–2,0 g Protein pro kg Körpergewicht und Tag, verteilt auf Mahlzeiten mit jeweils etwa 20–40 g (Jäger et al., ISSN Position Stand, 2017). In der Praxis: 1–2 Handflächen Protein pro Hauptmahlzeit. Einfache, günstige Quellen: Eier, griechischer Joghurt oder Skyr, Magerquark, Hüttenkäse, Hähnchen, Thunfisch aus der Dose, Tofu, Linsen, Bohnen und Kichererbsen. Ein Proteinshake ist optional und nur eine praktische Hilfe, kein Muss. Isaac bestätigt deinen persönlichen Bereich im Check-in. Bei einer Nierenerkrankung frag deine Ärztin oder deinen Arzt, bevor du mehr Protein isst. Schnelle Idee: Overnight Oats mit Skyr, Haferflocken, Milch und TK-Beeren."),
      habits: [
        L("Include a protein source in every main meal on 5 of 7 days.",
          "Incluye una fuente de proteína en cada comida principal 5 de 7 días.",
          "Hab an 5 von 7 Tagen in jeder Hauptmahlzeit eine Proteinquelle."),
        L("Eat a breakfast with at least 1 palm of protein on 4 days (e.g. eggs, skyr, quark).",
          "Desayuna con al menos 1 palma de proteína 4 días (p. ej. huevos, skyr, quark).",
          "Iss an 4 Tagen ein Frühstück mit mindestens 1 Handfläche Protein (z. B. Eier, Skyr, Quark).")
      ] },

    /* 3. Verduras y fibra */
    { note: L(
        "Theme: vegetables and fibre. The WHO recommends at least 400 g of fruit and vegetables a day (about 5 portions) and at least 25 g of fibre a day for adults (WHO; EFSA, 2010). Fibre supports fullness and digestion. Frozen vegetables, canned legumes and whole grains count and are cheap. Increase fibre step by step and drink enough water with it. Quick idea: tray bake with chickpeas, peppers, onion, courgette, spices and olive oil, about 25 minutes at 200 °C.",
        "Tema: verduras y fibra. La OMS recomienda al menos 400 g de frutas y verduras al día (unas 5 porciones) y al menos 25 g de fibra al día para adultos (OMS; EFSA, 2010). La fibra ayuda a la saciedad y a la digestión. Las verduras congeladas, las legumbres en lata y los cereales integrales cuentan y son económicos. Aumenta la fibra poco a poco y bebe suficiente agua. Idea rápida: bandeja al horno con garbanzos, pimiento, cebolla, calabacín, especias y aceite de oliva, unos 25 minutos a 200 °C.",
        "Thema: Gemüse und Ballaststoffe. Die WHO empfiehlt mindestens 400 g Obst und Gemüse pro Tag (etwa 5 Portionen) und für Erwachsene mindestens 25 g Ballaststoffe pro Tag (WHO; EFSA, 2010). Ballaststoffe unterstützen Sättigung und Verdauung. TK-Gemüse, Hülsenfrüchte aus der Dose und Vollkornprodukte zählen mit und sind günstig. Steigere Ballaststoffe schrittweise und trink genug dazu. Schnelle Idee: Ofenblech mit Kichererbsen, Paprika, Zwiebel, Zucchini, Gewürzen und Olivenöl, etwa 25 Minuten bei 200 °C."),
      habits: [
        L("Eat 5 portions of fruit and vegetables (1 portion is about a handful) on 5 of 7 days.",
          "Come 5 porciones de frutas y verduras (1 porción es más o menos un puñado) 5 de 7 días.",
          "Iss an 5 von 7 Tagen 5 Portionen Obst und Gemüse (1 Portion ist etwa eine Handvoll)."),
        L("Have a meal with legumes (lentils, beans, chickpeas) at least 2 times this week.",
          "Haz una comida con legumbres (lentejas, frijoles, garbanzos) al menos 2 veces esta semana.",
          "Iss diese Woche mindestens 2-mal eine Mahlzeit mit Hülsenfrüchten (Linsen, Bohnen, Kichererbsen)."),
        L("Swap one refined grain for a whole grain option (oats, whole grain bread, brown rice).",
          "Cambia un cereal refinado por una opción integral (avena, pan integral, arroz integral).",
          "Tausche ein Weißmehlprodukt gegen eine Vollkornvariante (Haferflocken, Vollkornbrot, Naturreis).")
      ] },

    /* 4. Hidratación */
    { note: L(
        "Theme: hydration. EFSA sets an adequate total water intake of about 2.0 L a day for women and 2.5 L for men, from drinks and food together (EFSA, 2010); you need more in heat and when you exercise. Water, sparkling water and unsweetened tea are the base. The WHO recommends keeping free sugars below 10% of daily energy (WHO, 2015), so sugary drinks are the easiest place to start. Pale yellow urine is a simple practical check. Training is lighter this week to consolidate the first month.",
        "Tema: hidratación. La EFSA establece una ingesta adecuada de agua total de unos 2,0 L al día para mujeres y 2,5 L para hombres, sumando bebidas y alimentos (EFSA, 2010); con calor y ejercicio necesitas más. El agua, el agua con gas y el té sin azúcar son la base. La OMS recomienda mantener los azúcares libres por debajo del 10 % de la energía diaria (OMS, 2015), así que las bebidas azucaradas son el lugar más fácil para empezar. Una orina amarillo claro es un control práctico sencillo. Esta semana el entrenamiento es más ligero para consolidar el primer mes.",
        "Thema: Trinken. Die EFSA nennt als angemessene Gesamtwasserzufuhr etwa 2,0 L pro Tag für Frauen und 2,5 L für Männer, aus Getränken und Lebensmitteln zusammen (EFSA, 2010); bei Hitze und Sport brauchst du mehr. Wasser, Sprudel und ungesüßter Tee sind die Basis. Die WHO empfiehlt, freie Zucker unter 10 % der täglichen Energie zu halten (WHO, 2015), daher sind gesüßte Getränke der einfachste Ansatzpunkt. Hellgelber Urin ist ein einfacher praktischer Check. Das Training ist diese Woche leichter, um den ersten Monat zu festigen."),
      habits: [
        L("Keep a water bottle with you and refill it at least 2 times a day.",
          "Lleva una botella de agua contigo y rellénala al menos 2 veces al día.",
          "Hab eine Wasserflasche dabei und füll sie mindestens 2-mal am Tag auf."),
        L("Replace 1 sugary drink a day with water, sparkling water or unsweetened tea.",
          "Cambia 1 bebida azucarada al día por agua, agua con gas o té sin azúcar.",
          "Ersetze täglich 1 gesüßtes Getränk durch Wasser, Sprudel oder ungesüßten Tee."),
        L("Drink a glass of water with every main meal.",
          "Bebe un vaso de agua con cada comida principal.",
          "Trink zu jeder Hauptmahlzeit ein Glas Wasser.")
      ] },

    /* 5. Lista de la compra */
    { note: L(
        "Theme: the shopping list. What you buy is what you end up eating. Plan 3–4 dinners first, then write the list by sections: protein (eggs, skyr, chicken, tofu, canned fish, legumes), vegetables and fruit (fresh and frozen), carbs (oats, rice, potatoes, whole grain bread, pasta), fats (olive oil, nuts, seeds) and a few extras you enjoy. Shop after a meal, not hungry. Discount stores, seasonal produce and frozen vegetables keep it affordable. Strength sessions now use a dumbbell for the squat.",
        "Tema: la lista de la compra. Lo que compras es lo que terminas comiendo. Planifica primero 3–4 cenas y luego escribe la lista por secciones: proteína (huevos, skyr, pollo, tofu, pescado en lata, legumbres), verduras y frutas (frescas y congeladas), carbohidratos (avena, arroz, papas, pan integral, pasta), grasas (aceite de oliva, frutos secos, semillas) y algunos extras que disfrutes. Compra después de comer, no con hambre. Los supermercados de descuento, los productos de temporada y las verduras congeladas lo hacen económico. Las sesiones de fuerza ahora usan una mancuerna en la sentadilla.",
        "Thema: die Einkaufsliste. Was du kaufst, isst du am Ende auch. Plane zuerst 3–4 Abendessen und schreib dann die Liste nach Bereichen: Protein (Eier, Skyr, Hähnchen, Tofu, Fisch aus der Dose, Hülsenfrüchte), Gemüse und Obst (frisch und TK), Kohlenhydrate (Haferflocken, Reis, Kartoffeln, Vollkornbrot, Nudeln), Fette (Olivenöl, Nüsse, Samen) und ein paar Extras, die du magst. Geh nach dem Essen einkaufen, nicht hungrig. Discounter, Saisonware und TK-Gemüse halten die Kosten niedrig. Im Krafttraining nimmst du jetzt eine Kurzhantel für die Kniebeuge."),
      habits: [
        L("Plan 3 dinners and write the shopping list before you go.",
          "Planifica 3 cenas y escribe la lista de la compra antes de ir.",
          "Plane 3 Abendessen und schreib die Einkaufsliste, bevor du losgehst."),
        L("Keep 5 staples at home all week: eggs or skyr, canned legumes, frozen vegetables, oats, rice or potatoes.",
          "Ten 5 básicos en casa toda la semana: huevos o skyr, legumbres en lata, verduras congeladas, avena, arroz o papas.",
          "Hab die ganze Woche 5 Basics zu Hause: Eier oder Skyr, Hülsenfrüchte aus der Dose, TK-Gemüse, Haferflocken, Reis oder Kartoffeln.")
      ] },

    /* 6. Meal prep */
    { note: L(
        "Theme: meal prep. 60–90 minutes once or twice a week saves many daily decisions. Cook 1–2 proteins (e.g. chicken thighs in the oven, a pot of lentils), 1–2 carbs (rice, potatoes) and a tray of roasted vegetables, then combine them into different meals with sauces and spices. Cooked leftovers keep about 3–4 days in the fridge; freeze the rest (USDA food safety guidance). Quick idea: lentil bolognese with whole grain pasta, which freezes well in portions.",
        "Tema: meal prep. Dedicar 60–90 minutos una o dos veces por semana te ahorra muchas decisiones diarias. Cocina 1–2 proteínas (p. ej. muslos de pollo al horno, una olla de lentejas), 1–2 carbohidratos (arroz, papas) y una bandeja de verduras asadas, y combínalos en comidas distintas con salsas y especias. Las sobras cocinadas duran unos 3–4 días en el refrigerador; congela el resto (guía de seguridad alimentaria del USDA). Idea rápida: boloñesa de lentejas con pasta integral, que se congela bien en porciones.",
        "Thema: Meal Prep. 60–90 Minuten ein- bis zweimal pro Woche ersparen dir viele tägliche Entscheidungen. Koch 1–2 Proteine (z. B. Hähnchenschenkel aus dem Ofen, einen Topf Linsen), 1–2 Kohlenhydrate (Reis, Kartoffeln) und ein Blech Ofengemüse und kombinier sie mit Soßen und Gewürzen zu verschiedenen Mahlzeiten. Gekochte Reste halten im Kühlschrank etwa 3–4 Tage; den Rest einfrieren (Lebensmittelsicherheits-Empfehlung des USDA). Schnelle Idee: Linsen-Bolognese mit Vollkornnudeln, lässt sich gut portionsweise einfrieren."),
      habits: [
        L("Do one prep session this week: 1 protein, 1 carb and 1 tray of vegetables.",
          "Haz una sesión de meal prep esta semana: 1 proteína, 1 carbohidrato y 1 bandeja de verduras.",
          "Mach diese Woche eine Meal-Prep-Session: 1 Protein, 1 Kohlenhydratquelle und 1 Blech Gemüse."),
        L("Eat a prepared lunch or dinner on at least 3 days.",
          "Come un almuerzo o una cena ya preparados al menos 3 días.",
          "Iss an mindestens 3 Tagen ein vorbereitetes Mittag- oder Abendessen.")
      ] },

    /* 7. Comer fuera */
    { note: L(
        "Theme: eating out and social events. There is no need to avoid restaurants. Use the same plate logic: choose a dish built around protein, add vegetables or a salad, and pick the one extra you really enjoy (bread, dessert or a drink) instead of all of them. Check the menu in advance, eat slowly and stop when you are comfortably full. One meal does not ruin your progress: the next meal is simply normal again. Push-ups now move to the floor (keep the incline if you need it).",
        "Tema: comer fuera y eventos sociales. No hace falta evitar los restaurantes. Usa la misma lógica del plato: elige un plato con base de proteína, añade verduras o ensalada y escoge el extra que más disfrutes (pan, postre o una bebida) en lugar de todos. Revisa la carta con antelación, come despacio y para cuando estés satisfecho sin sentirte lleno. Una comida no arruina tu progreso: la siguiente simplemente vuelve a ser normal. Las flexiones pasan al suelo (mantén la versión inclinada si la necesitas).",
        "Thema: Auswärtsessen und soziale Anlässe. Du musst Restaurants nicht meiden. Nutze dieselbe Tellerlogik: Wähl ein Gericht mit Protein als Basis, ergänze Gemüse oder Salat und nimm das eine Extra, das du wirklich genießt (Brot, Dessert oder ein Getränk), statt alles. Schau dir die Karte vorher an, iss langsam und hör auf, wenn du angenehm satt bist. Eine Mahlzeit ruiniert keinen Fortschritt: Die nächste ist einfach wieder normal. Liegestütze gehen jetzt auf den Boden (bleib bei der erhöhten Variante, wenn du sie brauchst)."),
      habits: [
        L("Before eating out, check the menu and decide what you will order at least once this week.",
          "Antes de comer fuera, revisa la carta y decide qué vas a pedir al menos una vez esta semana.",
          "Schau dir vor dem Auswärtsessen mindestens einmal diese Woche die Karte an und entscheide vorher, was du bestellst."),
        L("At restaurant or takeaway meals, make sure there is a protein and a vegetable on the plate.",
          "En comidas de restaurante o para llevar, asegúrate de que haya una proteína y una verdura en el plato.",
          "Achte bei Restaurant- oder Take-away-Essen darauf, dass Protein und Gemüse auf dem Teller sind.")
      ] },

    /* 8. Picoteo y antojos */
    { note: L(
        "Theme: snacking and cravings. Cravings are normal and no food is forbidden. What helps: regular meals with enough protein and fibre, planned snacks (fruit with yogurt, nuts, hummus with vegetables, bread with cottage cheese) and not keeping large amounts of tempting foods in sight. Before a snack, ask yourself: am I hungry, or bored, tired or stressed? If you want something sweet, put a portion on a plate and enjoy it sitting down. Training is lighter this week.",
        "Tema: picoteo y antojos. Los antojos son normales y ningún alimento está prohibido. Lo que ayuda: comidas regulares con suficiente proteína y fibra, snacks planificados (fruta con yogur, frutos secos, hummus con verduras, pan con queso cottage) y no tener grandes cantidades de alimentos tentadores a la vista. Antes de picar, pregúntate: ¿tengo hambre o estoy aburrido, cansado o estresado? Si te apetece algo dulce, sírvete una porción en un plato y disfrútala sentado. Esta semana el entrenamiento es más ligero.",
        "Thema: Snacks und Heißhunger. Heißhunger ist normal und kein Lebensmittel ist verboten. Was hilft: regelmäßige Mahlzeiten mit genug Protein und Ballaststoffen, geplante Snacks (Obst mit Joghurt, Nüsse, Hummus mit Gemüse, Brot mit Hüttenkäse) und keine großen Mengen verlockender Lebensmittel in Sichtweite. Frag dich vor dem Snack: Habe ich Hunger, oder bin ich gelangweilt, müde oder gestresst? Wenn du Lust auf Süßes hast, nimm eine Portion auf einen Teller und genieß sie im Sitzen. Das Training ist diese Woche leichter."),
      habits: [
        L("Plan your snack for the day (what and when) on 5 days.",
          "Planifica tu snack del día (qué y cuándo) 5 días.",
          "Plane an 5 Tagen deinen Snack für den Tag (was und wann)."),
        L("Eat at least 1 meal a day without screens and take 15–20 minutes for it.",
          "Haz al menos 1 comida al día sin pantallas y tómate 15–20 minutos para ella.",
          "Iss mindestens 1 Mahlzeit am Tag ohne Bildschirm und nimm dir 15–20 Minuten Zeit dafür.")
      ] },

    /* 9. Alcohol */
    { note: L(
        "Theme: alcohol. According to the WHO, no level of alcohol consumption is safe for health, so less is better (WHO, 2023). Alcohol also provides energy (about 7 kcal per gram) and often affects sleep and food choices. You set your own goal; practical steps: plan alcohol-free days, alternate every drink with a glass of water, choose smaller sizes or alcohol-free options. If cutting down feels hard, talk to your doctor. Training moves to slightly heavier weights.",
        "Tema: alcohol. Según la OMS, no existe un nivel de consumo de alcohol seguro para la salud, así que menos es mejor (OMS, 2023). El alcohol además aporta energía (unas 7 kcal por gramo) y suele afectar al sueño y a las elecciones de comida. Tú decides tu objetivo; pasos prácticos: planifica días sin alcohol, alterna cada bebida con un vaso de agua, elige tamaños más pequeños u opciones sin alcohol. Si reducirlo te cuesta, habla con tu médico. El entrenamiento pasa a pesos algo mayores.",
        "Thema: Alkohol. Laut WHO gibt es keine Alkoholmenge, die für die Gesundheit unbedenklich ist, also gilt: weniger ist besser (WHO, 2023). Alkohol liefert außerdem Energie (etwa 7 kcal pro Gramm) und beeinflusst oft Schlaf und Essensentscheidungen. Du legst dein eigenes Ziel fest; praktische Schritte: alkoholfreie Tage planen, jedes Getränk mit einem Glas Wasser abwechseln, kleinere Größen oder alkoholfreie Varianten wählen. Wenn dir das Reduzieren schwerfällt, sprich mit deiner Ärztin oder deinem Arzt. Im Training geht es jetzt mit etwas schwereren Gewichten weiter."),
      habits: [
        L("Choose your alcohol-free days for this week in advance and keep them.",
          "Elige con antelación tus días sin alcohol de esta semana y cúmplelos.",
          "Leg deine alkoholfreien Tage für diese Woche vorher fest und halte sie ein."),
        L("When you drink alcohol, alternate every drink with a glass of water.",
          "Cuando bebas alcohol, alterna cada bebida con un vaso de agua.",
          "Wenn du Alkohol trinkst, wechsle jedes Getränk mit einem Glas Wasser ab.")
      ] },

    /* 10. Etiquetas */
    { note: L(
        "Theme: food labels. In the EU, packaged foods show energy, fat, saturated fat, carbohydrates, sugars, protein and salt per 100 g, and ingredients are listed by weight from most to least (EU Regulation 1169/2011). Use the per 100 g column to compare similar products, read the first 3 ingredients and check sugar and salt (WHO: less than 5 g of salt a day). Nutri-Score helps compare products within the same category. Claims like light, fitness or protein do not automatically mean a better choice.",
        "Tema: etiquetas de alimentos. En la UE, los alimentos envasados indican energía, grasas, grasas saturadas, hidratos de carbono, azúcares, proteínas y sal por 100 g, y los ingredientes aparecen ordenados por peso de mayor a menor (Reglamento UE 1169/2011). Usa la columna por 100 g para comparar productos parecidos, lee los 3 primeros ingredientes y revisa azúcar y sal (OMS: menos de 5 g de sal al día). El Nutri-Score ayuda a comparar productos de la misma categoría. Reclamos como light, fitness o proteína no significan automáticamente una mejor opción.",
        "Thema: Lebensmitteletiketten. In der EU stehen auf verpackten Lebensmitteln Energie, Fett, gesättigte Fettsäuren, Kohlenhydrate, Zucker, Eiweiß und Salz pro 100 g, und die Zutaten sind nach Gewicht absteigend sortiert (EU-Verordnung 1169/2011). Nutz die Spalte pro 100 g, um ähnliche Produkte zu vergleichen, lies die ersten 3 Zutaten und prüf Zucker und Salz (WHO: weniger als 5 g Salz pro Tag). Der Nutri-Score hilft beim Vergleich innerhalb derselben Produktgruppe. Aufdrucke wie light, fitness oder protein bedeuten nicht automatisch die bessere Wahl."),
      habits: [
        L("Compare the labels of 3 products you buy often with an alternative.",
          "Compara la etiqueta de 3 productos que compras a menudo con una alternativa.",
          "Vergleiche die Etiketten von 3 Produkten, die du oft kaufst, mit einer Alternative."),
        L("Make 1 swap based on the label (e.g. plain yogurt instead of sweetened yogurt).",
          "Haz 1 cambio basado en la etiqueta (p. ej. yogur natural en lugar de yogur azucarado).",
          "Mach 1 Tausch auf Basis des Etiketts (z. B. Naturjoghurt statt gesüßtem Joghurt).")
      ] },

    /* 11. Sueño, estrés y apetito */
    { note: L(
        "Theme: sleep, stress and appetite. Adults should aim for 7 or more hours of sleep per night (AASM and Sleep Research Society consensus, 2015). Short sleep is linked to more hunger and cravings the next day. A regular bedtime, less caffeine from the early afternoon and a dinner that is not too late or too heavy all help. For stress, a 10-minute walk or a breathing break is a better first tool than the snack drawer.",
        "Tema: sueño, estrés y apetito. Los adultos deberían dormir 7 horas o más por noche (consenso de la AASM y la Sleep Research Society, 2015). Dormir poco se asocia con más hambre y antojos al día siguiente. Ayudan una hora fija para acostarte, menos cafeína desde primera hora de la tarde y una cena no demasiado tarde ni pesada. Para el estrés, una caminata de 10 minutos o una pausa para respirar es mejor primera herramienta que el cajón de los snacks.",
        "Thema: Schlaf, Stress und Appetit. Erwachsene sollten 7 oder mehr Stunden pro Nacht schlafen (Konsens von AASM und Sleep Research Society, 2015). Wenig Schlaf hängt mit mehr Hunger und Heißhunger am nächsten Tag zusammen. Hilfreich sind eine feste Schlafenszeit, weniger Koffein ab dem frühen Nachmittag und ein Abendessen, das nicht zu spät und nicht zu schwer ist. Bei Stress ist ein 10-minütiger Spaziergang oder eine Atempause das bessere erste Werkzeug als die Snackschublade."),
      habits: [
        L("Go to bed at about the same time (within 30 minutes) on 5 nights.",
          "Acuéstate a una hora parecida (con un margen de 30 minutos) 5 noches.",
          "Geh an 5 Abenden ungefähr zur gleichen Zeit ins Bett (plus/minus 30 Minuten)."),
        L("No caffeine after 14:00 on at least 5 days.",
          "Nada de cafeína después de las 14:00 al menos 5 días.",
          "An mindestens 5 Tagen kein Koffein nach 14 Uhr."),
        L("Put screens away 30 minutes before sleep on 3 nights.",
          "Deja las pantallas 30 minutos antes de dormir 3 noches.",
          "Leg an 3 Abenden 30 Minuten vor dem Schlafen alle Bildschirme weg.")
      ] },

    /* 12. Mantenimiento */
    { note: L(
        "Theme: maintenance and your next step. Look back at weeks 1–11: which habits feel automatic and which still need work? Keep the 3–5 that make the biggest difference for you and aim for consistency, not perfection. A simple rule: most meals follow the plate method, with room for foods you enjoy. Plan your minimum version for difficult weeks (travel, holidays, stress). Review everything with Isaac in your final check-in and decide your next goal together.",
        "Tema: mantenimiento y tu siguiente paso. Mira atrás a las semanas 1–11: ¿qué hábitos ya te salen solos y cuáles necesitan más trabajo? Quédate con los 3–5 que más diferencia te hacen y busca constancia, no perfección. Una regla sencilla: la mayoría de las comidas siguen el método del plato, con espacio para alimentos que disfrutas. Planifica tu versión mínima para semanas difíciles (viajes, vacaciones, estrés). Revisa todo con Isaac en tu revisión final y decidan juntos tu próximo objetivo.",
        "Thema: Erhaltung und dein nächster Schritt. Schau auf die Wochen 1–11 zurück: Welche Gewohnheiten laufen schon automatisch, welche brauchen noch Arbeit? Behalte die 3–5, die für dich den größten Unterschied machen, und setz auf Beständigkeit statt Perfektion. Eine einfache Regel: Die meisten Mahlzeiten folgen der Tellermethode, mit Platz für Lebensmittel, die du genießt. Plane deine Minimalversion für schwierige Wochen (Reisen, Urlaub, Stress). Geh im letzten Check-in alles mit Isaac durch und leg gemeinsam mit ihm dein nächstes Ziel fest."),
      habits: [
        L("Write down the 3–5 habits you will keep after the program.",
          "Escribe los 3–5 hábitos que vas a mantener después del programa.",
          "Schreib die 3–5 Gewohnheiten auf, die du nach dem Programm beibehältst."),
        L("Define your minimum plan for busy weeks (e.g. protein in every meal plus a 20-minute walk).",
          "Define tu plan mínimo para semanas ocupadas (p. ej. proteína en cada comida más una caminata de 20 minutos).",
          "Leg deinen Minimalplan für volle Wochen fest (z. B. Protein in jeder Mahlzeit plus 20 Minuten Gehen)."),
        L("Book your final check-in with Isaac to review your progress and set the next goal.",
          "Agenda tu revisión final con Isaac para repasar tu progreso y fijar el siguiente objetivo.",
          "Buch deinen letzten Check-in mit Isaac, um deinen Fortschritt durchzugehen und das nächste Ziel festzulegen.")
      ] }
  ];

  /* ---------- Progresión del entrenamiento ---------- */
  var SETS  = [2, 2, 3, 2, 3, 3, 3, 2, 3, 3, 3, 3];
  var REPS  = ["10", "10", "10", "10", "10", "10", "12", "12", "8–10", "8–10", "10–12", "10"];
  var PLANK = [20, 25, 30, 20, 30, 35, 40, 30, 40, 45, 45, 40];               /* segundos */
  var DEADBUG = [6, 6, 8, 6, 8, 8];                                          /* por lado, semanas 1–6 */
  var SIDE  = { 6: 20, 7: 20, 8: 25, 9: 25, 10: 30, 11: 25 };                /* segundos por lado, semanas 7–12 */
  var LUNGE = [6, 6, 8, 6, 8, 8, 10, 8, 8, 8, 10, 8];                        /* por pierna */
  var SLBRIDGE = { 8: 8, 9: 8, 10: 10, 11: 10 };                             /* por pierna, semanas 9–12 */
  var WALK  = [20, 25, 30, 25, 30, 35, 40, 30, 35, 40, 40, 35];              /* minutos */

  function sr(i) { return SETS[i] + " × " + REPS[i]; }
  function perLeg(i, n) { return L(SETS[i] + " × " + n + " per leg", SETS[i] + " × " + n + " por pierna", SETS[i] + " × " + n + " pro Bein"); }
  function perSide(i, n) { return L(SETS[i] + " × " + n + " per side", SETS[i] + " × " + n + " por lado", SETS[i] + " × " + n + " pro Seite"); }
  function perSideSec(i, n) { return L(SETS[i] + " × " + n + " s per side", SETS[i] + " × " + n + " s por lado", SETS[i] + " × " + n + " s pro Seite"); }
  var REST = "60–90 s";
  var REST_CORE = "45 s";
  var NEW = L("New this week: start light and focus on technique.",
              "Nuevo esta semana: empieza con poco peso y céntrate en la técnica.",
              "Neu diese Woche: starte leicht und konzentrier dich auf die Technik.");

  function intensity(i) {
    if (i === 3 || i === 7) return L("Lighter week: fewer sets, same weights. Leave about 3 reps in reserve.",
                                     "Semana más ligera: menos series, mismos pesos. Deja unas 3 repeticiones en reserva.",
                                     "Leichtere Woche: weniger Sätze, gleiche Gewichte. Lass etwa 3 Wiederholungen im Tank.");
    if (i <= 2) return L("Effort: leave about 3 reps in reserve. Learn the technique and choose light dumbbells.",
                         "Esfuerzo: deja unas 3 repeticiones en reserva. Aprende la técnica y elige mancuernas ligeras.",
                         "Intensität: Lass etwa 3 Wiederholungen im Tank. Lerne die Technik und nimm leichte Kurzhanteln.");
    if (i <= 6) return L("Effort: leave about 2 reps in reserve. When all sets feel easy, go up a little in weight.",
                         "Esfuerzo: deja unas 2 repeticiones en reserva. Cuando todas las series te resulten fáciles, sube un poco el peso.",
                         "Intensität: Lass etwa 2 Wiederholungen im Tank. Wenn sich alle Sätze leicht anfühlen, steigere das Gewicht etwas.");
    if (i <= 10) return L("Effort: leave 1–2 reps in reserve, always with clean technique.",
                          "Esfuerzo: deja 1–2 repeticiones en reserva, siempre con técnica limpia.",
                          "Intensität: Lass 1–2 Wiederholungen im Tank, immer mit sauberer Technik.");
    return L("Consolidate: same weights as last week, focus on clean, controlled reps.",
             "Consolidar: mismos pesos que la semana pasada, céntrate en repeticiones limpias y controladas.",
             "Festigen: gleiche Gewichte wie letzte Woche, Fokus auf saubere, kontrollierte Wiederholungen.");
  }

  var WARMUP = L("Warm-up 5 min: march on the spot, arm circles, 10 bodyweight squats, 10 hip hinges. Total session about 30–40 min.",
                 "Calentamiento 5 min: marcha en el sitio, círculos de brazos, 10 sentadillas sin peso, 10 bisagras de cadera. Sesión total de unos 30–40 min.",
                 "Aufwärmen 5 Min.: Marschieren auf der Stelle, Armkreisen, 10 Kniebeugen ohne Gewicht, 10 Hüftbeugen. Einheit insgesamt etwa 30–40 Min.");

  function dayNote(i) {
    var w = WARMUP, s = intensity(i);
    return L(w.en + " " + s.en, w.es + " " + s.es, w.de + " " + s.de);
  }

  function walkNote(i) {
    if (i === 3 || i === 7) return L("Lighter week: a relaxed but steady pace.",
                                     "Semana más ligera: ritmo cómodo pero constante.",
                                     "Leichtere Woche: entspanntes, aber gleichmäßiges Tempo.");
    if (i <= 2) return L("Pace where you can talk but not sing. You can split it into 2 shorter walks.",
                         "Ritmo en el que puedes hablar pero no cantar. Puedes dividirlo en 2 caminatas más cortas.",
                         "Tempo, bei dem du sprechen, aber nicht singen kannst. Du kannst es auf 2 kürzere Runden aufteilen.");
    if (i <= 6) return L("Brisk pace. Choose a route with a gentle slope or some stairs if you can.",
                         "Paso ligero. Si puedes, elige una ruta con una pendiente suave o algunas escaleras.",
                         "Zügiges Tempo. Wenn möglich, wähl eine Strecke mit leichter Steigung oder ein paar Treppen.");
    return L("Brisk pace with 5 × 1 min faster stretches and 2 min at normal pace in between.",
             "Paso ligero con 5 × 1 min más rápidos y 2 min a ritmo normal entre ellos.",
             "Zügiges Tempo mit 5 × 1 Min. schneller und je 2 Min. normalem Tempo dazwischen.");
  }

  var TITLE_A = L("Full body A", "Cuerpo completo A", "Ganzkörper A");
  var TITLE_B = L("Brisk walk", "Caminata a paso ligero", "Zügiges Gehen");
  var TITLE_C = L("Full body B", "Cuerpo completo B", "Ganzkörper B");

  function item(ex, sets, rest, note) {
    var o = { ex: ex, sets: sets };
    if (rest) o.rest = rest;
    if (note) o.note = note;
    return o;
  }

  function buildWeek(i) {
    /* Día A */
    var a = [];
    if (i < 4) a.push(item("Bodyweight_Squat", sr(i), REST));
    else a.push(item("Goblet_Squat", sr(i), REST, i === 4 ? NEW : null));
    if (i < 6) a.push(item("Incline_Push-Up", sr(i), REST));
    else a.push(item("Pushups", sr(i), REST, i === 6 ? L("New: floor push-ups. Put your knees down or go back to the incline if you cannot keep a straight line.",
                                                          "Nuevo: flexiones en el suelo. Apoya las rodillas o vuelve a la versión inclinada si no puedes mantener la línea recta.",
                                                          "Neu: Liegestütze am Boden. Setz die Knie ab oder geh zurück zur erhöhten Variante, wenn du keine gerade Linie halten kannst.") : null));
    a.push(item("One-Arm_Dumbbell_Row", perSide(i, REPS[i]), REST));
    if (i < 8) a.push(item("Butt_Lift_Bridge", sr(i), REST));
    else a.push(item("Single_Leg_Glute_Bridge", perLeg(i, SLBRIDGE[i]), REST, i === 8 ? NEW : null));
    a.push(item("Plank", SETS[i] + " × " + PLANK[i] + " s", REST_CORE));

    /* Día B: caminata */
    var b = [item("brisk_walk",
                  L(WALK[i] + " min brisk walk", WALK[i] + " min de caminata a paso ligero", WALK[i] + " Min. zügiges Gehen"),
                  null, walkNote(i))];

    /* Día C */
    var c = [];
    c.push(item("Stiff-Legged_Dumbbell_Deadlift", sr(i), REST));
    c.push(item("Seated_Dumbbell_Press", sr(i), REST));
    if (i < 8) c.push(item("Bodyweight_Walking_Lunge", perLeg(i, LUNGE[i]), REST));
    else c.push(item("Dumbbell_Lunges", perLeg(i, LUNGE[i]), REST, i === 8 ? NEW : null));
    c.push(item("Bent_Over_Two-Dumbbell_Row", sr(i), REST));
    if (i < 6) c.push(item("Dead_Bug", perSide(i, DEADBUG[i]), REST_CORE));
    else c.push(item("Side_Bridge", perSideSec(i, SIDE[i]), REST_CORE, i === 6 ? L("New: knees on the floor is a fine start.",
                                                                                 "Nuevo: empezar con las rodillas apoyadas está bien.",
                                                                                 "Neu: Mit abgelegten Knien zu starten ist völlig in Ordnung.") : null));

    return {
      note: THEMES[i].note,
      habits: THEMES[i].habits,
      days: [
        { title: TITLE_A, note: dayNote(i), items: a },
        { title: TITLE_B, note: L("Any day between the two strength sessions. Comfortable shoes; outdoors or on a treadmill.",
                                  "Cualquier día entre las dos sesiones de fuerza. Calzado cómodo; al aire libre o en cinta.",
                                  "An einem beliebigen Tag zwischen den zwei Krafteinheiten. Bequeme Schuhe; draußen oder auf dem Laufband."),
          items: b },
        { title: TITLE_C, note: dayNote(i), items: c }
      ]
    };
  }

  var weeks = [];
  for (var i = 0; i < 12; i++) weeks.push(buildWeek(i));

  /* ---------- Ejercicios ---------- */
  var exercises = {
    "Bodyweight_Squat": {
      img: "Bodyweight_Squat",
      name: L("Bodyweight squat", "Sentadilla con peso corporal", "Kniebeuge mit Körpergewicht"),
      muscles: L("Quads, glutes, core", "Cuádriceps, glúteos, core", "Vordere Oberschenkel, Gesäß, Rumpf"),
      steps: {
        en: ["Stand with your feet about shoulder-width apart, toes slightly turned out.", "Brace your core and keep your chest up.", "Push your hips back and bend your knees to sit down.", "Go as low as you can with a neutral back, ideally thighs parallel to the floor.", "Push through the whole foot to stand back up."],
        es: ["Ponte de pie con los pies a la anchura de los hombros y las puntas un poco hacia fuera.", "Activa el core y mantén el pecho arriba.", "Lleva la cadera hacia atrás y flexiona las rodillas para bajar.", "Baja todo lo que puedas con la espalda neutra, idealmente con los muslos paralelos al suelo.", "Empuja con todo el pie para volver a subir."],
        de: ["Stell dich etwa schulterbreit hin, die Fußspitzen leicht nach außen.", "Spann den Rumpf an und halt die Brust aufrecht.", "Schieb die Hüfte nach hinten und beug die Knie, um dich abzusenken.", "Geh so tief, wie es mit neutralem Rücken geht, ideal bis die Oberschenkel parallel zum Boden sind.", "Drück dich über den ganzen Fuß wieder nach oben."]
      },
      cues: {
        en: ["Knees follow the direction of your toes.", "Weight on the whole foot, heels down."],
        es: ["Las rodillas siguen la dirección de las puntas de los pies.", "Peso en todo el pie, talones apoyados."],
        de: ["Die Knie zeigen in Richtung der Fußspitzen.", "Gewicht auf dem ganzen Fuß, Fersen bleiben unten."]
      },
      errors: {
        en: ["Knees caving in: actively push them out over your toes.", "Heels lifting: reduce the depth and sit back more.", "Rounding the lower back: only go as deep as you can stay neutral."],
        es: ["Rodillas hacia dentro: empújalas activamente hacia fuera, sobre las puntas.", "Talones que se levantan: reduce la profundidad y lleva más la cadera atrás.", "Espalda baja redondeada: baja solo hasta donde la mantengas neutra."],
        de: ["Knie fallen nach innen: Drück sie aktiv nach außen über die Zehen.", "Fersen heben ab: Geh weniger tief und schieb die Hüfte mehr nach hinten.", "Unterer Rücken rundet sich: Geh nur so tief, wie er neutral bleibt."]
      }
    },
    "Goblet_Squat": {
      img: "Goblet_Squat",
      name: L("Goblet squat (dumbbell)", "Sentadilla goblet (con mancuerna)", "Goblet Squat (Kurzhantel)"),
      muscles: L("Quads, glutes, core, upper back", "Cuádriceps, glúteos, core, espalda alta", "Vordere Oberschenkel, Gesäß, Rumpf, oberer Rücken"),
      steps: {
        en: ["Hold one dumbbell (or kettlebell) vertically against your chest with both hands.", "Stand with feet slightly wider than shoulder-width, toes slightly out.", "Brace your core and keep your elbows pointing down.", "Sit down between your heels, keeping your chest tall.", "Pause briefly at the bottom, then drive up through the whole foot."],
        es: ["Sujeta una mancuerna (o kettlebell) en vertical pegada al pecho con ambas manos.", "Separa los pies un poco más que la anchura de los hombros, con las puntas algo hacia fuera.", "Activa el core y mantén los codos apuntando hacia abajo.", "Baja sentándote entre los talones con el pecho erguido.", "Haz una breve pausa abajo y sube empujando con todo el pie."],
        de: ["Halt eine Kurzhantel (oder Kettlebell) senkrecht mit beiden Händen vor der Brust.", "Stell die Füße etwas breiter als schulterbreit, Fußspitzen leicht nach außen.", "Spann den Rumpf an, die Ellbogen zeigen nach unten.", "Setz dich zwischen deine Fersen ab und halt die Brust aufrecht.", "Kurz unten pausieren, dann über den ganzen Fuß nach oben drücken."]
      },
      cues: {
        en: ["Dumbbell stays glued to your chest.", "Elbows move inside the knees at the bottom."],
        es: ["La mancuerna se queda pegada al pecho.", "Abajo, los codos quedan por dentro de las rodillas."],
        de: ["Die Hantel bleibt an der Brust.", "Unten bewegen sich die Ellbogen innerhalb der Knie."]
      },
      errors: {
        en: ["Dumbbell drifting away from the body: pull it in tight.", "Leaning far forward: keep the chest up and squat less deep.", "Knees caving in: push them out over the toes."],
        es: ["La mancuerna se separa del cuerpo: pégala bien al pecho.", "Inclinarse mucho hacia delante: pecho arriba y baja un poco menos.", "Rodillas hacia dentro: empújalas hacia fuera sobre las puntas."],
        de: ["Hantel entfernt sich vom Körper: Zieh sie eng an die Brust.", "Starke Vorlage: Brust hoch und weniger tief gehen.", "Knie fallen nach innen: Drück sie nach außen über die Zehen."]
      }
    },
    "Incline_Push-Up": {
      img: "Incline_Push-Up",
      name: L("Incline push-up", "Flexión inclinada", "Erhöhter Liegestütz"),
      muscles: L("Chest, shoulders, triceps, core", "Pecho, hombros, tríceps, core", "Brust, Schultern, Trizeps, Rumpf"),
      steps: {
        en: ["Place your hands slightly wider than your shoulders on a bench, table or kitchen counter.", "Walk your feet back until your body forms a straight line.", "Brace your core and squeeze your glutes.", "Lower your chest towards the edge with elbows at about 45 degrees.", "Push away until your arms are straight."],
        es: ["Apoya las manos algo más abiertas que los hombros sobre un banco, una mesa o la encimera.", "Lleva los pies hacia atrás hasta que el cuerpo forme una línea recta.", "Activa el core y aprieta los glúteos.", "Baja el pecho hacia el borde con los codos a unos 45 grados.", "Empuja hasta estirar los brazos."],
        de: ["Stütz die Hände etwas breiter als schulterbreit auf eine Bank, einen Tisch oder die Küchenarbeitsplatte.", "Geh mit den Füßen zurück, bis dein Körper eine gerade Linie bildet.", "Spann Rumpf und Gesäß an.", "Senk die Brust zur Kante, Ellbogen etwa im 45-Grad-Winkel.", "Drück dich weg, bis die Arme gestreckt sind."]
      },
      cues: {
        en: ["Body moves as one straight plank.", "The higher the surface, the easier it is."],
        es: ["El cuerpo se mueve como una tabla recta.", "Cuanto más alta la superficie, más fácil."],
        de: ["Der Körper bewegt sich wie ein gerades Brett.", "Je höher die Fläche, desto leichter."]
      },
      errors: {
        en: ["Hips sagging: tighten glutes and abs.", "Elbows flaring straight out: tuck them to about 45 degrees.", "Half reps: lower until your chest is close to the edge."],
        es: ["Cadera que se hunde: aprieta glúteos y abdomen.", "Codos muy abiertos: acércalos a unos 45 grados.", "Repeticiones a medias: baja hasta que el pecho quede cerca del borde."],
        de: ["Hüfte hängt durch: Gesäß und Bauch anspannen.", "Ellbogen weit nach außen: auf etwa 45 Grad anlegen.", "Halbe Wiederholungen: Geh runter, bis die Brust nah an der Kante ist."]
      }
    },
    "Pushups": {
      img: "Pushups",
      name: L("Push-up", "Flexión de brazos", "Liegestütz"),
      muscles: L("Chest, shoulders, triceps, core", "Pecho, hombros, tríceps, core", "Brust, Schultern, Trizeps, Rumpf"),
      steps: {
        en: ["Start in a high plank with hands slightly wider than your shoulders.", "Brace your core and squeeze your glutes so your body is straight.", "Lower your chest towards the floor with elbows at about 45 degrees.", "Stop just above the floor.", "Push the floor away until your arms are straight."],
        es: ["Empieza en plancha alta con las manos algo más abiertas que los hombros.", "Activa el core y aprieta los glúteos para que el cuerpo quede recto.", "Baja el pecho hacia el suelo con los codos a unos 45 grados.", "Detente justo antes de tocar el suelo.", "Empuja el suelo hasta estirar los brazos."],
        de: ["Starte im hohen Stütz, Hände etwas breiter als schulterbreit.", "Spann Rumpf und Gesäß an, damit dein Körper gerade ist.", "Senk die Brust Richtung Boden, Ellbogen etwa im 45-Grad-Winkel.", "Stopp knapp über dem Boden.", "Drück den Boden weg, bis die Arme gestreckt sind."]
      },
      cues: {
        en: ["Chest and hips move together.", "Knees on the floor is a valid option."],
        es: ["Pecho y cadera se mueven a la vez.", "Apoyar las rodillas es una opción válida."],
        de: ["Brust und Hüfte bewegen sich gemeinsam.", "Knie am Boden ist eine gute Option."]
      },
      errors: {
        en: ["Hips sagging or piking: keep a straight line from head to heels.", "Head dropping: look at the floor slightly ahead of your hands.", "Elbows flaring: keep them at about 45 degrees."],
        es: ["Cadera hundida o muy alta: mantén una línea recta de la cabeza a los talones.", "Cabeza caída: mira al suelo un poco por delante de las manos.", "Codos muy abiertos: mantenlos a unos 45 grados."],
        de: ["Hüfte hängt durch oder ragt hoch: gerade Linie von Kopf bis Ferse halten.", "Kopf hängt: Blick auf den Boden knapp vor den Händen.", "Ellbogen weit nach außen: auf etwa 45 Grad halten."]
      }
    },
    "One-Arm_Dumbbell_Row": {
      img: "One-Arm_Dumbbell_Row",
      name: L("One-arm dumbbell row", "Remo a una mano con mancuerna", "Einarmiges Kurzhantelrudern"),
      muscles: L("Upper back, lats, biceps", "Espalda alta, dorsales, bíceps", "Oberer Rücken, Latissimus, Bizeps"),
      steps: {
        en: ["Place one hand and the same-side knee on a bench, or one hand on a sturdy chair.", "Hold the dumbbell in the other hand, arm hanging straight down.", "Keep your back flat and your neck in line with your spine.", "Pull the dumbbell towards your hip, elbow close to your body.", "Lower it slowly until your arm is straight again."],
        es: ["Apoya una mano y la rodilla del mismo lado en un banco, o una mano en una silla firme.", "Sujeta la mancuerna con la otra mano, con el brazo colgando recto.", "Mantén la espalda plana y el cuello alineado con la columna.", "Tira de la mancuerna hacia la cadera con el codo pegado al cuerpo.", "Bájala despacio hasta estirar de nuevo el brazo."],
        de: ["Stütz eine Hand und das Knie derselben Seite auf eine Bank oder eine Hand auf einen stabilen Stuhl.", "Halt die Kurzhantel in der anderen Hand, der Arm hängt gerade nach unten.", "Halt den Rücken gerade und den Nacken in Verlängerung der Wirbelsäule.", "Zieh die Hantel Richtung Hüfte, der Ellbogen bleibt nah am Körper.", "Senk sie langsam ab, bis der Arm wieder gestreckt ist."]
      },
      cues: {
        en: ["Think of pulling your elbow to your back pocket.", "Shoulders stay level."],
        es: ["Piensa en llevar el codo hacia el bolsillo trasero.", "Los hombros se mantienen nivelados."],
        de: ["Stell dir vor, du ziehst den Ellbogen zur Gesäßtasche.", "Die Schultern bleiben auf einer Höhe."]
      },
      errors: {
        en: ["Twisting the torso to lift: use a lighter weight.", "Rounded back: brace and keep your chest open.", "Jerking the weight: pull and lower under control."],
        es: ["Girar el tronco para subir: usa menos peso.", "Espalda redondeada: activa el core y abre el pecho.", "Tirones: sube y baja con control."],
        de: ["Oberkörper dreht mit: leichteres Gewicht nehmen.", "Runder Rücken: Rumpf anspannen, Brust offen halten.", "Ruckartiges Ziehen: kontrolliert hoch und runter."]
      }
    },
    "Butt_Lift_Bridge": {
      img: "Butt_Lift_Bridge",
      name: L("Glute bridge", "Puente de glúteos", "Glute Bridge (Beckenheben)"),
      muscles: L("Glutes, hamstrings, core", "Glúteos, isquiotibiales, core", "Gesäß, hintere Oberschenkel, Rumpf"),
      steps: {
        en: ["Lie on your back with knees bent and feet flat, hip-width apart.", "Place your arms by your sides, palms down.", "Brace your core and press through your heels.", "Lift your hips until your body forms a line from shoulders to knees.", "Squeeze your glutes for 1 second, then lower slowly."],
        es: ["Túmbate boca arriba con las rodillas flexionadas y los pies apoyados a la anchura de la cadera.", "Coloca los brazos a los lados, con las palmas hacia abajo.", "Activa el core y empuja con los talones.", "Sube la cadera hasta formar una línea de los hombros a las rodillas.", "Aprieta los glúteos 1 segundo y baja despacio."],
        de: ["Leg dich auf den Rücken, Knie gebeugt, Füße hüftbreit flach am Boden.", "Arme neben dem Körper, Handflächen nach unten.", "Spann den Rumpf an und drück über die Fersen.", "Heb die Hüfte, bis Schultern, Hüfte und Knie eine Linie bilden.", "Gesäß 1 Sekunde anspannen, dann langsam absenken."]
      },
      cues: {
        en: ["Push through the heels.", "Ribs down, do not arch your lower back."],
        es: ["Empuja con los talones.", "Costillas abajo, no arquees la zona lumbar."],
        de: ["Über die Fersen drücken.", "Rippen unten, kein Hohlkreuz."]
      },
      errors: {
        en: ["Arching the lower back at the top: stop when hips are in line and squeeze the glutes.", "Feet too far away: bring them closer so the shins are nearly vertical.", "Knees falling in: keep them hip-width apart."],
        es: ["Arquear la espalda baja arriba: para cuando la cadera esté alineada y aprieta glúteos.", "Pies demasiado lejos: acércalos para que las espinillas queden casi verticales.", "Rodillas hacia dentro: mantenlas a la anchura de la cadera."],
        de: ["Hohlkreuz oben: Stopp, wenn die Hüfte in Linie ist, und Gesäß anspannen.", "Füße zu weit weg: näher heranholen, Schienbeine fast senkrecht.", "Knie fallen nach innen: hüftbreit halten."]
      }
    },
    "Single_Leg_Glute_Bridge": {
      img: "Single_Leg_Glute_Bridge",
      name: L("Single-leg glute bridge", "Puente de glúteos a una pierna", "Einbeinige Glute Bridge"),
      muscles: L("Glutes, hamstrings, core", "Glúteos, isquiotibiales, core", "Gesäß, hintere Oberschenkel, Rumpf"),
      steps: {
        en: ["Lie on your back, knees bent, feet flat on the floor.", "Lift one foot and straighten that leg, or hold the knee bent in the air.", "Press through the heel of the foot on the floor.", "Lift your hips until they are level and in line with your shoulders and knee.", "Lower slowly and repeat, then switch sides."],
        es: ["Túmbate boca arriba con las rodillas flexionadas y los pies apoyados.", "Levanta un pie y estira esa pierna, o mantén la rodilla flexionada en el aire.", "Empuja con el talón del pie que está en el suelo.", "Sube la cadera hasta que quede nivelada y alineada con hombros y rodilla.", "Baja despacio, repite y cambia de lado."],
        de: ["Leg dich auf den Rücken, Knie gebeugt, Füße flach am Boden.", "Heb einen Fuß an und streck das Bein oder halt das Knie gebeugt in der Luft.", "Drück über die Ferse des Standbeins.", "Heb die Hüfte, bis sie waagerecht und in Linie mit Schultern und Knie ist.", "Langsam absenken, wiederholen, dann Seite wechseln."]
      },
      cues: {
        en: ["Keep both hips at the same height.", "Slow on the way down."],
        es: ["Mantén ambas caderas a la misma altura.", "Baja despacio."],
        de: ["Beide Hüftseiten auf gleicher Höhe halten.", "Langsam nach unten."]
      },
      errors: {
        en: ["Hip dropping on one side: lift less high and brace your core.", "Pushing with the toes: shift the pressure to the heel.", "Arching the back: ribs down and squeeze the glute."],
        es: ["Una cadera se cae: sube menos y activa el core.", "Empujar con la punta: lleva la presión al talón.", "Arquear la espalda: costillas abajo y aprieta el glúteo."],
        de: ["Eine Hüftseite sackt ab: weniger hoch und Rumpf anspannen.", "Druck über die Zehen: Druck auf die Ferse verlagern.", "Hohlkreuz: Rippen unten und Gesäß anspannen."]
      }
    },
    "Plank": {
      img: "Plank",
      name: L("Forearm plank", "Plancha sobre antebrazos", "Unterarmstütz (Plank)"),
      muscles: L("Abs, deep core, shoulders", "Abdomen, core profundo, hombros", "Bauch, tiefe Rumpfmuskulatur, Schultern"),
      steps: {
        en: ["Place your forearms on the floor, elbows under your shoulders.", "Step your feet back so your body is straight from head to heels.", "Squeeze your glutes and tighten your abs.", "Breathe calmly and hold the position.", "Lower your knees to finish."],
        es: ["Apoya los antebrazos en el suelo con los codos bajo los hombros.", "Lleva los pies hacia atrás para que el cuerpo quede recto de la cabeza a los talones.", "Aprieta los glúteos y el abdomen.", "Respira con calma y mantén la posición.", "Apoya las rodillas para terminar."],
        de: ["Stütz die Unterarme auf, Ellbogen unter den Schultern.", "Geh mit den Füßen zurück, sodass dein Körper von Kopf bis Ferse gerade ist.", "Spann Gesäß und Bauch an.", "Atme ruhig weiter und halte die Position.", "Zum Beenden die Knie ablegen."]
      },
      cues: {
        en: ["Push the floor away with your forearms.", "Keep breathing, do not hold your breath."],
        es: ["Empuja el suelo con los antebrazos.", "Sigue respirando, no aguantes la respiración."],
        de: ["Drück den Boden mit den Unterarmen weg.", "Weiteratmen, nicht die Luft anhalten."]
      },
      errors: {
        en: ["Hips sagging: squeeze glutes and abs or shorten the hold.", "Hips too high: lower them into a straight line.", "Holding with bad form: knees down is better than a sagging plank."],
        es: ["Cadera hundida: aprieta glúteos y abdomen o acorta el tiempo.", "Cadera muy alta: bájala hasta formar una línea recta.", "Aguantar con mala técnica: mejor apoyar rodillas que hundir la cadera."],
        de: ["Hüfte hängt durch: Gesäß und Bauch anspannen oder kürzer halten.", "Hüfte zu hoch: in eine gerade Linie absenken.", "Halten mit schlechter Form: lieber Knie ablegen als durchhängen."]
      }
    },
    "Stiff-Legged_Dumbbell_Deadlift": {
      img: "Stiff-Legged_Dumbbell_Deadlift",
      name: L("Dumbbell Romanian deadlift", "Peso muerto rumano con mancuernas", "Rumänisches Kreuzheben mit Kurzhanteln"),
      muscles: L("Hamstrings, glutes, lower back", "Isquiotibiales, glúteos, zona lumbar", "Hintere Oberschenkel, Gesäß, unterer Rücken"),
      steps: {
        en: ["Stand hip-width apart holding a dumbbell in each hand in front of your thighs.", "Soften your knees slightly and keep them in that position.", "Push your hips back and let the dumbbells slide down close to your legs.", "Keep your back flat; stop when you feel a stretch in the back of your thighs.", "Drive your hips forward to stand up tall."],
        es: ["Ponte de pie con los pies a la anchura de la cadera y una mancuerna en cada mano delante de los muslos.", "Flexiona un poco las rodillas y mantenlas así.", "Lleva la cadera hacia atrás y deja que las mancuernas bajen cerca de las piernas.", "Mantén la espalda plana; detente cuando notes estiramiento detrás de los muslos.", "Empuja la cadera hacia delante para volver a ponerte erguido."],
        de: ["Stell dich hüftbreit hin, je eine Kurzhantel vor den Oberschenkeln.", "Beug die Knie leicht und halt sie so.", "Schieb die Hüfte nach hinten und lass die Hanteln nah an den Beinen nach unten gleiten.", "Halt den Rücken gerade; stopp, wenn du eine Dehnung hinten in den Oberschenkeln spürst.", "Schieb die Hüfte nach vorn und richte dich auf."]
      },
      cues: {
        en: ["Hips move back, not down.", "Dumbbells stay close to your legs."],
        es: ["La cadera va hacia atrás, no hacia abajo.", "Las mancuernas se mantienen cerca de las piernas."],
        de: ["Die Hüfte geht nach hinten, nicht nach unten.", "Die Hanteln bleiben nah an den Beinen."]
      },
      errors: {
        en: ["Rounding the back: shorten the range and brace.", "Turning it into a squat: keep the knee bend small.", "Leaning back at the top: finish tall with glutes squeezed."],
        es: ["Redondear la espalda: acorta el recorrido y activa el core.", "Convertirlo en sentadilla: flexiona poco las rodillas.", "Echarse hacia atrás arriba: termina erguido apretando glúteos."],
        de: ["Runder Rücken: Bewegungsweg verkürzen und Rumpf anspannen.", "Wird zur Kniebeuge: Knie nur leicht beugen.", "Oben nach hinten lehnen: aufrecht enden, Gesäß anspannen."]
      }
    },
    "Seated_Dumbbell_Press": {
      img: "Seated_Dumbbell_Press",
      name: L("Seated dumbbell shoulder press", "Press de hombros sentado con mancuernas", "Schulterdrücken im Sitzen mit Kurzhanteln"),
      muscles: L("Shoulders, triceps, upper back", "Hombros, tríceps, espalda alta", "Schultern, Trizeps, oberer Rücken"),
      steps: {
        en: ["Sit on a bench or chair with back support, feet flat on the floor.", "Hold the dumbbells at shoulder height, palms facing forward or towards each other.", "Brace your core and keep your back against the support.", "Press the dumbbells up until your arms are almost straight.", "Lower them slowly back to shoulder height."],
        es: ["Siéntate en un banco o silla con respaldo y los pies apoyados en el suelo.", "Sujeta las mancuernas a la altura de los hombros, con las palmas hacia delante o enfrentadas.", "Activa el core y mantén la espalda apoyada.", "Empuja las mancuernas hacia arriba hasta casi estirar los brazos.", "Bájalas despacio hasta la altura de los hombros."],
        de: ["Setz dich auf eine Bank oder einen Stuhl mit Lehne, Füße flach am Boden.", "Halt die Hanteln auf Schulterhöhe, Handflächen nach vorn oder zueinander.", "Spann den Rumpf an und halt den Rücken an der Lehne.", "Drück die Hanteln nach oben, bis die Arme fast gestreckt sind.", "Senk sie langsam zurück auf Schulterhöhe."]
      },
      cues: {
        en: ["Wrists stay above the elbows.", "Ribs down, no big arch."],
        es: ["Las muñecas quedan encima de los codos.", "Costillas abajo, sin arquear mucho."],
        de: ["Handgelenke über den Ellbogen.", "Rippen unten, kein starkes Hohlkreuz."]
      },
      errors: {
        en: ["Arching the lower back: lighter weight and brace your abs.", "Dumbbells drifting forward: press them up in a straight line.", "Shrugging the shoulders: keep them away from your ears."],
        es: ["Arquear la zona lumbar: menos peso y activa el abdomen.", "Mancuernas que se van hacia delante: súbelas en línea recta.", "Encoger los hombros: mantenlos lejos de las orejas."],
        de: ["Hohlkreuz: leichteres Gewicht und Bauch anspannen.", "Hanteln wandern nach vorn: in gerader Linie nach oben drücken.", "Schultern hochziehen: weg von den Ohren halten."]
      }
    },
    "Bodyweight_Walking_Lunge": {
      img: "Bodyweight_Walking_Lunge",
      name: L("Bodyweight walking lunge", "Zancada caminando sin peso", "Ausfallschritte gehend ohne Gewicht"),
      muscles: L("Quads, glutes, balance", "Cuádriceps, glúteos, equilibrio", "Vordere Oberschenkel, Gesäß, Gleichgewicht"),
      steps: {
        en: ["Stand tall with your hands on your hips.", "Take a long step forward.", "Lower your back knee towards the floor until both knees are bent at about 90 degrees.", "Push through the front heel and bring the back leg forward into the next step.", "If space is limited, step back to the start and alternate legs on the spot."],
        es: ["Ponte erguido con las manos en la cadera.", "Da un paso largo hacia delante.", "Baja la rodilla de atrás hacia el suelo hasta que ambas rodillas formen unos 90 grados.", "Empuja con el talón de delante y lleva la pierna de atrás al siguiente paso.", "Si tienes poco espacio, vuelve al inicio y alterna piernas en el sitio."],
        de: ["Stell dich aufrecht hin, Hände an der Hüfte.", "Mach einen großen Schritt nach vorn.", "Senk das hintere Knie Richtung Boden, bis beide Knie etwa 90 Grad gebeugt sind.", "Drück dich über die vordere Ferse ab und bring das hintere Bein in den nächsten Schritt.", "Bei wenig Platz zurück in den Stand und die Beine auf der Stelle abwechseln."]
      },
      cues: {
        en: ["Upper body stays upright.", "Front knee tracks over the middle of the foot."],
        es: ["El tronco se mantiene erguido.", "La rodilla de delante va sobre el centro del pie."],
        de: ["Oberkörper bleibt aufrecht.", "Vorderes Knie zeigt über die Fußmitte."]
      },
      errors: {
        en: ["Step too short: lengthen it so the front heel stays down.", "Front knee caving in: keep it in line with the toes.", "Losing balance: slow down or hold a wall for support."],
        es: ["Paso demasiado corto: alárgalo para que el talón de delante quede apoyado.", "Rodilla de delante hacia dentro: alinéala con la punta del pie.", "Perder el equilibrio: ve más despacio o apóyate en una pared."],
        de: ["Schritt zu kurz: verlängern, damit die vordere Ferse unten bleibt.", "Vorderes Knie knickt nach innen: in Linie mit den Zehen halten.", "Gleichgewicht weg: langsamer werden oder an der Wand festhalten."]
      }
    },
    "Dumbbell_Lunges": {
      img: "Dumbbell_Lunges",
      name: L("Dumbbell lunge", "Zancada con mancuernas", "Ausfallschritt mit Kurzhanteln"),
      muscles: L("Quads, glutes, hamstrings, balance", "Cuádriceps, glúteos, isquiotibiales, equilibrio", "Vordere Oberschenkel, Gesäß, hintere Oberschenkel, Gleichgewicht"),
      steps: {
        en: ["Stand tall with a light dumbbell in each hand at your sides.", "Take a long step forward with one leg.", "Lower until your back knee is just above the floor.", "Push through the front heel to return to the start.", "Alternate legs or finish all reps on one side first."],
        es: ["Ponte erguido con una mancuerna ligera en cada mano a los lados.", "Da un paso largo hacia delante con una pierna.", "Baja hasta que la rodilla de atrás quede justo por encima del suelo.", "Empuja con el talón de delante para volver al inicio.", "Alterna piernas o haz primero todas las repeticiones de un lado."],
        de: ["Stell dich aufrecht hin, je eine leichte Kurzhantel seitlich in der Hand.", "Mach mit einem Bein einen großen Schritt nach vorn.", "Senk dich ab, bis das hintere Knie knapp über dem Boden ist.", "Drück dich über die vordere Ferse zurück in den Stand.", "Beine abwechseln oder erst alle Wiederholungen auf einer Seite machen."]
      },
      cues: {
        en: ["Shoulders back, arms relaxed.", "Control the way down."],
        es: ["Hombros atrás, brazos relajados.", "Controla la bajada."],
        de: ["Schultern zurück, Arme locker.", "Kontrolliert nach unten."]
      },
      errors: {
        en: ["Banging the back knee on the floor: stop just above it.", "Leaning forward: keep the chest up and use lighter dumbbells.", "Pushing off the toes: drive through the front heel."],
        es: ["Golpear el suelo con la rodilla: detente justo antes.", "Inclinarse hacia delante: pecho arriba y mancuernas más ligeras.", "Empujar con la punta: impúlsate con el talón de delante."],
        de: ["Hinteres Knie schlägt auf: knapp darüber stoppen.", "Vorlage: Brust hoch und leichtere Hanteln nehmen.", "Abdrücken über die Zehen: über die vordere Ferse drücken."]
      }
    },
    "Bent_Over_Two-Dumbbell_Row": {
      img: "Bent_Over_Two-Dumbbell_Row",
      name: L("Bent-over dumbbell row", "Remo inclinado con dos mancuernas", "Vorgebeugtes Rudern mit zwei Kurzhanteln"),
      muscles: L("Upper back, lats, rear shoulders, biceps", "Espalda alta, dorsales, hombro posterior, bíceps", "Oberer Rücken, Latissimus, hintere Schultern, Bizeps"),
      steps: {
        en: ["Hold a dumbbell in each hand and stand hip-width apart.", "Soften your knees and hinge forward to about 45 degrees with a flat back.", "Let the dumbbells hang below your shoulders.", "Pull both dumbbells towards your lower ribs, squeezing your shoulder blades.", "Lower slowly without changing your torso angle."],
        es: ["Sujeta una mancuerna en cada mano con los pies a la anchura de la cadera.", "Flexiona un poco las rodillas e inclínate a unos 45 grados con la espalda plana.", "Deja que las mancuernas cuelguen bajo los hombros.", "Tira de ambas hacia las costillas bajas, juntando las escápulas.", "Baja despacio sin cambiar el ángulo del tronco."],
        de: ["Halt je eine Kurzhantel und stell dich hüftbreit hin.", "Beug die Knie leicht und neig dich mit geradem Rücken auf etwa 45 Grad nach vorn.", "Lass die Hanteln unter den Schultern hängen.", "Zieh beide Hanteln zu den unteren Rippen und zieh die Schulterblätter zusammen.", "Langsam absenken, ohne den Oberkörperwinkel zu ändern."]
      },
      cues: {
        en: ["Neck long, look at the floor in front of you.", "Lead with the elbows."],
        es: ["Cuello largo, mira al suelo delante de ti.", "Guía el movimiento con los codos."],
        de: ["Nacken lang, Blick auf den Boden vor dir.", "Die Ellbogen führen die Bewegung."]
      },
      errors: {
        en: ["Rounded back: hinge less and brace your core.", "Standing up during the pull: keep the torso still.", "Shrugging: pull the shoulders down and back."],
        es: ["Espalda redondeada: inclínate menos y activa el core.", "Incorporarse al tirar: mantén el tronco quieto.", "Encoger los hombros: llévalos abajo y atrás."],
        de: ["Runder Rücken: weniger vorbeugen und Rumpf anspannen.", "Aufrichten beim Ziehen: Oberkörper ruhig halten.", "Schultern hochziehen: Schultern nach unten und hinten."]
      }
    },
    "Dead_Bug": {
      img: "Dead_Bug",
      name: L("Dead bug", "Dead bug (bicho muerto)", "Dead Bug"),
      muscles: L("Deep core, abs, hip flexors", "Core profundo, abdomen, flexores de cadera", "Tiefe Rumpfmuskulatur, Bauch, Hüftbeuger"),
      steps: {
        en: ["Lie on your back with arms pointing to the ceiling.", "Lift your legs with knees bent at 90 degrees over your hips.", "Press your lower back gently into the floor.", "Slowly extend one arm overhead and the opposite leg forward.", "Return to the start and switch sides."],
        es: ["Túmbate boca arriba con los brazos apuntando al techo.", "Levanta las piernas con las rodillas a 90 grados sobre la cadera.", "Presiona suavemente la zona lumbar contra el suelo.", "Estira despacio un brazo por encima de la cabeza y la pierna contraria hacia delante.", "Vuelve al inicio y cambia de lado."],
        de: ["Leg dich auf den Rücken, Arme zeigen zur Decke.", "Heb die Beine, Knie 90 Grad gebeugt über der Hüfte.", "Drück den unteren Rücken sanft in den Boden.", "Streck langsam einen Arm über den Kopf und das gegenüberliegende Bein nach vorn.", "Zurück zur Ausgangsposition und Seite wechseln."]
      },
      cues: {
        en: ["Lower back stays in contact with the floor.", "Move slowly and breathe out as you extend."],
        es: ["La zona lumbar no se despega del suelo.", "Muévete despacio y exhala al estirar."],
        de: ["Der untere Rücken bleibt am Boden.", "Langsam bewegen und beim Strecken ausatmen."]
      },
      errors: {
        en: ["Lower back lifting: extend the leg less far.", "Moving too fast: take 2–3 seconds per extension.", "Holding your breath: exhale during each extension."],
        es: ["La zona lumbar se despega: estira menos la pierna.", "Ir demasiado rápido: tarda 2–3 segundos en cada extensión.", "Aguantar la respiración: exhala en cada extensión."],
        de: ["Unterer Rücken hebt ab: Bein weniger weit strecken.", "Zu schnell: 2–3 Sekunden pro Streckung.", "Luft anhalten: bei jeder Streckung ausatmen."]
      }
    },
    "Side_Bridge": {
      img: "Side_Bridge",
      name: L("Side plank", "Plancha lateral", "Seitstütz"),
      muscles: L("Obliques, deep core, glutes, shoulders", "Oblicuos, core profundo, glúteos, hombros", "Seitliche Bauchmuskeln, tiefe Rumpfmuskulatur, Gesäß, Schultern"),
      steps: {
        en: ["Lie on your side with your elbow directly under your shoulder.", "Stack your feet, or bend your knees for an easier version.", "Lift your hips so your body forms a straight line.", "Hold while breathing calmly.", "Lower slowly and switch sides."],
        es: ["Túmbate de lado con el codo justo debajo del hombro.", "Junta los pies uno sobre otro, o flexiona las rodillas para una versión más fácil.", "Sube la cadera hasta que el cuerpo forme una línea recta.", "Mantén la posición respirando con calma.", "Baja despacio y cambia de lado."],
        de: ["Leg dich auf die Seite, Ellbogen direkt unter der Schulter.", "Leg die Füße übereinander oder beug die Knie für die leichtere Variante.", "Heb die Hüfte, bis dein Körper eine gerade Linie bildet.", "Halte die Position und atme ruhig.", "Langsam absenken und Seite wechseln."]
      },
      cues: {
        en: ["Push the floor away with your forearm.", "Hips forward, not bent back."],
        es: ["Empuja el suelo con el antebrazo.", "Cadera hacia delante, no hacia atrás."],
        de: ["Drück den Boden mit dem Unterarm weg.", "Hüfte nach vorn, nicht nach hinten geknickt."]
      },
      errors: {
        en: ["Hips sagging: lift them or switch to the knee version.", "Shoulder sinking: actively push away from the floor.", "Rolling forward: keep hips and shoulders stacked."],
        es: ["Cadera caída: súbela o pasa a la versión con rodillas.", "Hombro hundido: empuja activamente el suelo.", "Rotar hacia delante: mantén cadera y hombros alineados uno sobre otro."],
        de: ["Hüfte sackt ab: anheben oder zur Knievariante wechseln.", "Schulter sinkt ein: aktiv vom Boden wegdrücken.", "Nach vorn kippen: Hüfte und Schultern übereinander halten."]
      }
    },
    "brisk_walk": {
      img: null,
      name: L("Brisk walk", "Caminata a paso ligero", "Zügiges Gehen"),
      muscles: L("Heart and lungs, legs, general health", "Corazón y pulmones, piernas, salud general", "Herz und Lunge, Beine, allgemeine Gesundheit"),
      steps: {
        en: ["Start with 3–5 minutes at an easy pace.", "Speed up to a brisk pace: breathing faster, but you can still talk.", "Stand tall, look ahead and swing your arms naturally.", "Take short, quick steps rather than long strides.", "Finish with 3 minutes easy walking."],
        es: ["Empieza con 3–5 minutos a ritmo suave.", "Acelera a paso ligero: respiras más rápido, pero aún puedes hablar.", "Mantente erguido, mira al frente y balancea los brazos de forma natural.", "Da pasos cortos y rápidos en lugar de zancadas largas.", "Termina con 3 minutos caminando suave."],
        de: ["Starte mit 3–5 Minuten in lockerem Tempo.", "Steigere auf zügiges Tempo: Du atmest schneller, kannst aber noch sprechen.", "Geh aufrecht, schau nach vorn und lass die Arme natürlich mitschwingen.", "Mach kurze, schnelle Schritte statt langer Schritte.", "Zum Schluss 3 Minuten locker gehen."]
      },
      cues: {
        en: ["Talk test: you can talk, but not sing (WHO counts this as moderate activity).", "Every minute adds up towards the WHO goal of 150–300 minutes of moderate activity per week."],
        es: ["Prueba del habla: puedes hablar, pero no cantar (la OMS lo considera actividad moderada).", "Cada minuto suma hacia la meta de la OMS de 150–300 minutos de actividad moderada por semana."],
        de: ["Sprechtest: Du kannst sprechen, aber nicht singen (laut WHO moderate Aktivität).", "Jede Minute zählt für das WHO-Ziel von 150–300 Minuten moderater Aktivität pro Woche."]
      },
      errors: {
        en: ["Walking too slowly: pick up the pace until breathing is clearly faster.", "Overstriding: shorter, quicker steps protect knees and shins.", "Unsuitable shoes: wear comfortable shoes with cushioning."],
        es: ["Caminar demasiado lento: acelera hasta que la respiración sea claramente más rápida.", "Zancadas demasiado largas: pasos más cortos y rápidos cuidan rodillas y espinillas.", "Calzado inadecuado: usa zapatillas cómodas con amortiguación."],
        de: ["Zu langsam: Tempo erhöhen, bis die Atmung deutlich schneller ist.", "Zu lange Schritte: Kürzere, schnellere Schritte schonen Knie und Schienbeine.", "Ungeeignete Schuhe: bequeme Schuhe mit Dämpfung tragen."]
      }
    }
  };

  window.PLAN_DATA = {
    plan: "fit-nutrition",
    intro: L(
      "12 weeks to fix your eating habits step by step: one nutrition topic and a few measurable habits each week, with no foods banned, plus three short sessions to support it. Your calorie and protein range is set and adjusted with Isaac in your check-ins.",
      "12 semanas para mejorar tu alimentación paso a paso: un tema de nutrición y unos pocos hábitos medibles cada semana, sin alimentos prohibidos, más tres sesiones cortas de apoyo. Tu rango de calorías y proteína se define y ajusta con Isaac en tus revisiones.",
      "12 Wochen, um deine Ernährung Schritt für Schritt zu verbessern: jede Woche ein Ernährungsthema und ein paar messbare Gewohnheiten, ohne verbotene Lebensmittel, dazu drei kurze Einheiten zur Unterstützung. Deinen Kalorien- und Proteinbereich legst du in den Check-ins mit Isaac fest und passt ihn an."),
    perWeek: "3",
    sessionLength: "30–40 min",
    phases: phases,
    weeks: weeks,
    exercises: exercises
  };
})();
