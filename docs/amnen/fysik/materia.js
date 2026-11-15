registreraAmne({
  id: "fysik/materia",
  amne: "Fysik",
  titel: "Materia",
  provdatum: "2026-11-20",
  kallor: [
    "Lärarens genomgång (tavlan): fysik, materia, atomer, molekyler, aggregationstillstånd",
    "Lärarens bildspel 2.1",
    "Instuderingsfrågor fysik – Materia (fysikboken s. 18–37, Liber kap. 2)",
    "Allmän kunskap (Lgr22 åk 7–9)"
  ],
  delomraden: [
    // ------------------------------------------------------------------
    {
      id: "atomer",
      titel: "Materia och atomen",
      sammanfattning: "Vad fysik och materia är, och hur en atom är uppbyggd av protoner, neutroner och elektroner.",
      innehall: [
        { typ: "text", text: "**Fysik** handlar om att försöka förklara hur allt runt omkring oss uppför sig – varför is smälter, varför saker flyter och vad allting egentligen är gjort av." },
        { typ: "text", text: "**Materia** är allt som väger något (har massa) och tar plats. Din bänk, vattnet i flaskan och till och med luften du andas är materia. All materia är uppbyggd av **atomer**." },
        { typ: "faktaruta", rubrik: "Atomos = odelbar", text: "Ordet atom kommer från grekiskans **atomos**, som betyder **odelbar**. Grekerna trodde att atomen var den minsta delen av allt. **Men!** Idag vet vi att en atom *inte* är odelbar – den består av ännu mindre partiklar: **protoner**, **neutroner** och **elektroner**." },
        { typ: "bild-svg", svg: '<svg viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="12"><g fill="none" stroke="currentColor" stroke-opacity=".45" stroke-dasharray="4 4"><circle cx="100" cy="100" r="45"/><circle cx="100" cy="100" r="82"/></g><g stroke-width="1.5"><circle cx="93" cy="93" r="9" fill="var(--bad-soft)" stroke="var(--bad)"/><circle cx="107" cy="93" r="9" fill="var(--surface-2)" stroke="currentColor"/><circle cx="93" cy="107" r="9" fill="var(--surface-2)" stroke="currentColor"/><circle cx="107" cy="107" r="9" fill="var(--bad-soft)" stroke="var(--bad)"/></g><g fill="var(--bad)" font-weight="700" text-anchor="middle"><text x="93" y="97">+</text><text x="107" y="111">+</text></g><g fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.5"><circle cx="145" cy="100" r="7"/><circle cx="55" cy="100" r="7"/><circle cx="100" cy="18" r="7"/><circle cx="29" cy="141" r="7"/><circle cx="171" cy="141" r="7"/></g><g fill="var(--accent)" font-weight="700" text-anchor="middle"><text x="145" y="104">−</text><text x="55" y="104">−</text><text x="100" y="22">−</text><text x="29" y="145">−</text><text x="171" y="145">−</text></g><text x="100" y="134" text-anchor="middle" font-size="10" fill="currentColor">atomkärna</text><g stroke-width="1.5"><circle cx="215" cy="40" r="9" fill="var(--bad-soft)" stroke="var(--bad)"/><circle cx="215" cy="70" r="9" fill="var(--surface-2)" stroke="currentColor"/><circle cx="215" cy="100" r="7" fill="var(--accent-soft)" stroke="var(--accent)"/></g><line x1="205" y1="130" x2="225" y2="130" stroke="currentColor" stroke-opacity=".45" stroke-dasharray="4 4"/><g fill="currentColor"><text x="232" y="44"><tspan font-weight="700">Proton</tspan>: +1 (i kärnan)</text><text x="232" y="74"><tspan font-weight="700">Neutron</tspan>: 0 (i kärnan)</text><text x="232" y="104"><tspan font-weight="700">Elektron</tspan>: −1 (runt kärnan)</text><text x="232" y="134">Elektronskal</text></g></svg>', bildtext: "En förenklad bild av en atom. Protoner och neutroner sitter i atomkärnan i mitten. Elektronerna rör sig runt kärnan." },
        { typ: "tabell", rubriker: ["Partikel", "Laddning", "Var finns den?"], rader: [
          ["Proton (p)", "+1 (plus)", "I atomkärnan"],
          ["Neutron (n)", "0 (ingen laddning)", "I atomkärnan"],
          ["Elektron (e⁻)", "−1 (minus)", "Runt atomkärnan"]
        ] },
        { typ: "faktaruta", rubrik: "Minnesknep", text: "**P**roton = **P**lus. **N**eutron = **N**eutral (ingen laddning). Då är det bara elektronen kvar – den är minus." },
        { typ: "text", text: "En atom har lika många protoner som elektroner. Plus och minus tar då ut varandra, så atomen som helhet är **oladdad**. Nästan all massa finns i den lilla kärnan – elektronerna väger nästan ingenting." },
        { typ: "text", text: "**Hur stor är en atom?** Jättejättejätteliten! Om du lägger ungefär **10 miljoner atomer på rad** blir raden bara **1 millimeter** lång. Man kan *inte* se en atom i ett vanligt mikroskop, inte ens i ett riktigt bra. Forskare använder speciella mikroskop för att \"känna\" på atomerna och göra en bild av dem." },
        { typ: "lista", rubrik: "Instuderingsfrågorna – så kan du svara", punkter: [
          "**Rita och berätta hur en atom är uppbyggd.** Rita en kärna med protoner (+1) och neutroner (0), och elektroner (−1) som rör sig runt kärnan. Skriv namn och laddning på varje del.",
          "**Hur stor är en atom?** Extremt liten. Ungefär 10 miljoner atomer på rad blir 1 mm. Den går inte att se i ett vanligt mikroskop."
        ] }
      ],
      nyckelbegrepp: [
        { ord: "Fysik", forklaring: "Vetenskapen där vi försöker förklara hur allt runt omkring oss uppför sig." },
        { ord: "Materia", forklaring: "Allt som har massa (väger något) och tar plats. All materia är uppbyggd av atomer." },
        { ord: "Atom", forklaring: "Den minsta byggstenen i ett ämne. Kommer från grekiskans atomos = odelbar." },
        { ord: "Atomkärna", forklaring: "Mitten av atomen. Där finns protonerna och neutronerna." },
        { ord: "Proton", forklaring: "Partikel i atomkärnan med laddningen +1." },
        { ord: "Neutron", forklaring: "Partikel i atomkärnan utan laddning (0)." },
        { ord: "Elektron", forklaring: "Mycket lätt partikel som rör sig runt kärnan. Laddning −1." }
      ]
    },
    // ------------------------------------------------------------------
    {
      id: "amnen",
      titel: "Molekyler, grundämnen och föreningar",
      sammanfattning: "Atomer sitter ihop i molekyler. Ett grundämne har bara en sorts atomer, en kemisk förening har två eller fler olika sorter.",
      innehall: [
        { typ: "text", text: "Atomer sitter nästan alltid ihop med andra atomer. **Två eller fler atomer som sitter ihop kallas för en molekyl.**" },
        { typ: "bild-svg", svg: '<svg viewBox="0 0 400 160" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="12"><g stroke-width="1.5"><circle cx="44" cy="46" r="13" fill="var(--accent-soft)" stroke="var(--accent)"/><circle cx="96" cy="46" r="13" fill="var(--accent-soft)" stroke="var(--accent)"/><circle cx="70" cy="72" r="24" fill="var(--bad-soft)" stroke="var(--bad)"/><circle cx="186" cy="72" r="22" fill="var(--bad-soft)" stroke="var(--bad)"/><circle cx="214" cy="72" r="22" fill="var(--bad-soft)" stroke="var(--bad)"/><circle cx="290" cy="72" r="20" fill="var(--bad-soft)" stroke="var(--bad)"/><circle cx="370" cy="72" r="20" fill="var(--bad-soft)" stroke="var(--bad)"/><circle cx="330" cy="72" r="22" fill="var(--mid-soft)" stroke="var(--mid)"/></g><g font-weight="700" text-anchor="middle"><text x="44" y="50" fill="var(--accent)">H</text><text x="96" y="50" fill="var(--accent)">H</text><text x="70" y="76" fill="var(--bad)">O</text><text x="186" y="76" fill="var(--bad)">O</text><text x="214" y="76" fill="var(--bad)">O</text><text x="290" y="76" fill="var(--bad)">O</text><text x="370" y="76" fill="var(--bad)">O</text><text x="330" y="76" fill="var(--mid)">C</text></g><g fill="currentColor" text-anchor="middle"><text x="70" y="124" font-weight="700">Vatten H₂O</text><text x="200" y="124" font-weight="700">Syrgas O₂</text><text x="330" y="124" font-weight="700">Koldioxid CO₂</text><g font-size="11" fill-opacity=".75"><text x="70" y="142">kemisk förening</text><text x="200" y="142">grundämne</text><text x="330" y="142">kemisk förening</text></g></g></svg>', bildtext: "Tre molekyler från tavlan. H = väte, O = syre, C = kol." },
        { typ: "faktaruta", rubrik: "Så läser du en formel", text: "Bokstäverna visar vilka atomer det är, och den lilla siffran efter visar hur många. **H₂O** = 2 väteatomer + 1 syreatom. **CO₂** = 1 kolatom + 2 syreatomer. **O₂** = 2 syreatomer." },
        { typ: "text", text: "Det finns över hundra olika sorters atomer – man känner till **118 st**. Alla ämnen kan delas in i två grupper: **grundämnen** och **kemiska föreningar**." },
        { typ: "tabell", rubriker: ["", "Grundämne", "Kemisk förening"], rader: [
          ["Består av", "Endast en sorts atomer", "Två eller flera olika sorters atomer"],
          ["Exempel", "Kol, järn, syre, guld, helium, bly", "Vatten, koldioxid, koksalt (natriumklorid), socker, papper, trä, plast"],
          ["Hur många finns?", "118 kända", "Miljontals – atomerna kan kombineras på väldigt många sätt"]
        ] },
        { typ: "faktaruta", rubrik: "Se upp – vanlig fälla!", text: "Syrgas, **O₂**, är en *molekyl* men ändå ett **grundämne** – båda atomerna är ju syre. Vatten, **H₂O**, är en **kemisk förening** eftersom det finns två *olika* sorters atomer (väte och syre). Det är alltså inte *antalet* atomer som avgör, utan hur många *sorter*." },
        { typ: "text", text: "En kemisk förening har ofta helt andra egenskaper än grundämnena den är gjord av. Väte och syre är gaser – men tillsammans blir de vatten, som är en vätska och kan släcka eld!" },
        { typ: "lista", rubrik: "Några grundämnen och deras kemiska tecken", punkter: [
          "Väte – H", "Syre – O", "Kol – C", "Kväve – N", "Järn – Fe", "Guld – Au", "Helium – He"
        ] },
        { typ: "lista", rubrik: "Instuderingsfrågorna – så kan du svara", punkter: [
          "**Förklara vad en molekyl är.** Två eller fler atomer som sitter ihop, t.ex. en vattenmolekyl H₂O.",
          "**Vad är ett grundämne?** Ett ämne som består av endast en sorts atomer.",
          "**Ge fyra exempel på grundämnen.** T.ex. kol, järn, syre och guld (även helium, bly, uran …).",
          "**Ungefär hur många grundämnen känner man till?** 118 st.",
          "**Vad är typiskt för en kemisk förening jämfört med ett grundämne?** En förening består av två eller flera *olika sorters* atomer, ett grundämne av bara *en* sort.",
          "**Ge fyra exempel på kemiska föreningar.** T.ex. vatten, koldioxid, koksalt (natriumklorid) och socker."
        ] }
      ],
      nyckelbegrepp: [
        { ord: "Molekyl", forklaring: "Två eller fler atomer som sitter ihop." },
        { ord: "Grundämne", forklaring: "Ett ämne som består av endast en sorts atomer. Man känner till 118." },
        { ord: "Kemisk förening", forklaring: "Ett ämne som består av två eller flera olika sorters atomer." },
        { ord: "Kemisk formel", forklaring: "Visar vilka atomer en molekyl består av och hur många, t.ex. H₂O." }
      ]
    },
    // ------------------------------------------------------------------
    {
      id: "former",
      titel: "Fast, flytande och gas",
      sammanfattning: "De tre aggregationstillstånden och vad övergångarna mellan dem heter – med vatten som exempel.",
      innehall: [
        { typ: "text", text: "Beroende på temperaturen kan de flesta ämnen förekomma i tre olika former: **fast**, **flytande** och **gas**. Formerna kallas **aggregationstillstånd**. Vatten finns som is (fast), vatten (flytande) och vattenånga (gas) – men det är hela tiden samma ämne, H₂O." },
        { typ: "bild-svg", svg: '<svg viewBox="0 0 400 190" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="11"><defs><marker id="mpil-form" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L8,4 L0,8z" fill="currentColor"/></marker></defs><g fill="none" stroke="currentColor" stroke-width="1.5"><rect x="10" y="40" width="80" height="80" rx="6"/><rect x="160" y="40" width="80" height="80" rx="6"/><rect x="310" y="40" width="80" height="80" rx="6"/></g><g fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.5"><circle cx="26" cy="72" r="7"/><circle cx="42" cy="72" r="7"/><circle cx="58" cy="72" r="7"/><circle cx="74" cy="72" r="7"/><circle cx="26" cy="88" r="7"/><circle cx="42" cy="88" r="7"/><circle cx="58" cy="88" r="7"/><circle cx="74" cy="88" r="7"/><circle cx="26" cy="104" r="7"/><circle cx="42" cy="104" r="7"/><circle cx="58" cy="104" r="7"/><circle cx="74" cy="104" r="7"/><circle cx="172" cy="108" r="7"/><circle cx="188" cy="104" r="7"/><circle cx="205" cy="110" r="7"/><circle cx="222" cy="106" r="7"/><circle cx="178" cy="91" r="7"/><circle cx="197" cy="89" r="7"/><circle cx="214" cy="92" r="7"/><circle cx="230" cy="90" r="7"/><circle cx="325" cy="55" r="7"/><circle cx="372" cy="62" r="7"/><circle cx="347" cy="84" r="7"/><circle cx="322" cy="104" r="7"/><circle cx="376" cy="108" r="7"/></g><g fill="none" stroke="currentColor" stroke-width="1.5" marker-end="url(#mpil-form)"><path d="M93 70 L156 70"/><path d="M157 96 L94 96"/><path d="M243 70 L306 70"/><path d="M307 96 L244 96"/><path d="M60 172 L340 172" stroke-opacity=".5"/></g><g fill="currentColor" text-anchor="middle"><text x="125" y="63">smälter</text><text x="125" y="112">stelnar</text><text x="275" y="50">avdunstar /</text><text x="275" y="63">förångas</text><text x="275" y="112" font-size="10">kondenserar</text><g font-weight="700" font-size="13"><text x="50" y="140">Fast</text><text x="200" y="140">Flytande</text><text x="350" y="140">Gas</text></g><text x="30" y="176">kallare</text><text x="370" y="176">varmare</text></g></svg>', bildtext: "Aggregationstillstånden och övergångarna mellan dem. Prickarna visar hur partiklarna ligger." },
        { typ: "lista", rubrik: "Hur partiklarna beter sig", punkter: [
          "**Fast:** partiklarna sitter tätt i ordning och vibrerar bara på sin plats. Ämnet behåller sin form.",
          "**Flytande:** partiklarna är nära varandra men kan glida förbi varandra. Vätskan tar formen av kärlet.",
          "**Gas:** partiklarna är långt ifrån varandra och rör sig snabbt åt alla håll. Gasen fyller hela utrymmet."
        ] },
        { typ: "tabell", rubriker: ["Övergång", "Från → till", "Exempel"], rader: [
          ["Smälter", "fast → flytande", "Glassen smälter i solen"],
          ["Stelnar (fryser)", "flytande → fast", "Vattnet i en vattenpöl fryser till is"],
          ["Avdunstar / förångas", "flytande → gas", "Tvätten torkar, vatten kokar bort"],
          ["Kondenserar", "gas → flytande", "Imma på badrumsspegeln efter duschen"]
        ] },
        { typ: "faktaruta", rubrik: "Kom ihåg: vatten vid 0 °C och 100 °C", text: "Vid **0 °C** fryser (stelnar) vatten till is – och is smälter till vatten. Vid **100 °C** kokar vatten och förångas till vattenånga. (Det gäller vid vanligt lufttryck.)" },
        { typ: "text", text: "**Bubblorna när vatten kokar innehåller vattenånga** – inte luft! Vid 100 °C förångas vattnet inne i vätskan, och ångan bildar bubblor som stiger upp. Vattenånga är osynlig. Det vita \"molnet\" ovanför kastrullen är egentligen små vattendroppar, där ångan redan har kondenserat när den kylts av i luften." },
        { typ: "text", text: "**Avdunstning** sker vid ytan och kan hända vid alla temperaturer – därför torkar en vattenpöl även om det bara är 15 °C ute. **Kokning** sker vid 100 °C i hela vätskan." },
        { typ: "lista", rubrik: "Instuderingsfrågorna – så kan du svara", punkter: [
          "**De flesta ämnen kan förekomma i tre former, vilka?** Fast, flytande och gas.",
          "**Vad händer med vatten vid 0 °C respektive 100 °C?** Vid 0 °C fryser vatten till is (och is smälter). Vid 100 °C kokar vattnet och förångas till vattenånga.",
          "**Vad händer med vattenånga när den kyls ner, och vad kallas förändringen?** Den blir flytande vatten igen. Det kallas kondensation (ångan kondenserar).",
          "**Vad innehåller bubblorna när vatten kokar?** Vattenånga.",
          "**Vad kallas övergången från fast form till vätska?** Smältning (ämnet smälter)."
        ] }
      ],
      nyckelbegrepp: [
        { ord: "Aggregationstillstånd", forklaring: "De tre formerna ett ämne kan ha: fast, flytande och gas." },
        { ord: "Smälta", forklaring: "Fast → flytande." },
        { ord: "Stelna", forklaring: "Flytande → fast. För vatten säger man ofta frysa." },
        { ord: "Avdunsta / förångas", forklaring: "Flytande → gas." },
        { ord: "Kondensera", forklaring: "Gas → flytande, t.ex. imma på en kall spegel." }
      ]
    },
    // ------------------------------------------------------------------
    {
      id: "forandringar",
      titel: "Fysikalisk och kemisk förändring",
      sammanfattning: "Vid en fysikalisk förändring är det fortfarande samma ämne. Vid en kemisk förändring bildas nya ämnen.",
      innehall: [
        { typ: "text", text: "**Fysikalisk förändring:** ett ämne går från en form till en annan, till exempel när is smälter. **Det är fortfarande samma ämne.** Vattenmolekylerna är precis likadana – de rör sig bara annorlunda." },
        { typ: "text", text: "**Kemisk förändring:** det sker en **kemisk reaktion** och **nya ämnen bildas**, till exempel när en tändsticka brinner upp. En kemisk förändring är oftast svårare att ändra tillbaka – du kan inte göra om askan till en tändsticka igen." },
        { typ: "tabell", rubriker: ["", "Fysikalisk förändring", "Kemisk förändring"], rader: [
          ["Vad händer?", "Ämnet byter form", "En kemisk reaktion sker"],
          ["Nytt ämne?", "Nej – samma ämne", "Ja – nya ämnen bildas"],
          ["Gå tillbaka?", "Oftast lätt", "Oftast svårt"],
          ["Exempel", "Is smälter, vatten kokar, smör smälter, socker löses i te", "Tändsticka brinner, järn rostar, bröd rostas, en banan ruttnar"]
        ] },
        { typ: "faktaruta", rubrik: "Tänk så här", text: "Fråga dig: **Har det bildats ett nytt ämne?** Ja → kemisk. Nej, bara en ny form → fysikalisk. Tecken på en kemisk förändring kan vara ny färg, ny lukt, att det bildas gas, eller att det blir ljus och värme (som eld)." },
        { typ: "text", text: "**Materia kan inte förstöras.** Atomerna försvinner aldrig – inte ens när något brinner upp. Vid en kemisk reaktion ordnas atomerna bara om och sätts ihop på nya sätt, så att det blir nya ämnen. När ett vedträ brinner blir det bara lite aska kvar. Resten av atomerna har blivit gaser, till exempel koldioxid och vattenånga, som har åkt ut i luften." },
        { typ: "lista", rubrik: "Instuderingsfrågorna – så kan du svara", punkter: [
          "**Vad menas med en fysikalisk förändring?** Ett ämne går från en form till en annan, t.ex. när is smälter. Det är fortfarande samma ämne.",
          "**Vad menas med en kemisk förändring?** Det sker en kemisk reaktion och nya ämnen bildas, t.ex. när en tändsticka brinner upp. Det är oftast svårt att ändra tillbaka.",
          "**Extra: Vad menas med att \"materia inte kan förstöras\"?** Atomerna försvinner aldrig. De kan bara byta form eller ordnas om till nya ämnen."
        ] }
      ],
      nyckelbegrepp: [
        { ord: "Fysikalisk förändring", forklaring: "Ämnet byter form men är fortfarande samma ämne, t.ex. is som smälter." },
        { ord: "Kemisk förändring", forklaring: "En kemisk reaktion där nya ämnen bildas, t.ex. en tändsticka som brinner." },
        { ord: "Kemisk reaktion", forklaring: "När atomer ordnas om så att nya ämnen bildas." }
      ]
    },
    // ------------------------------------------------------------------
    {
      id: "matning",
      titel: "Massa, volym och enheter",
      sammanfattning: "Storhet och enhet, att räkna om mellan gram, kilogram och ton, och mellan liter, dl, cl och dm³.",
      innehall: [
        { typ: "text", text: "En **storhet** är något man kan mäta, till exempel längd, massa, volym, tid och temperatur. En **enhet** är det man mäter *i*, till exempel meter, kilogram, liter och sekunder. Ett mätvärde är alltid ett tal + en enhet: **4 kg**, **33 cl**, **100 °C**." },
        { typ: "tabell", rubriker: ["Storhet", "Enhet", "Förkortning", "Mäts med"], rader: [
          ["Längd", "meter", "m", "linjal, måttband"],
          ["Massa", "kilogram", "kg", "våg"],
          ["Volym", "liter (eller kubikmeter)", "l (m³)", "mätglas, decilitermått"],
          ["Tid", "sekund", "s", "klocka"],
          ["Temperatur", "grader Celsius", "°C", "termometer"]
        ] },
        { typ: "faktaruta", rubrik: "Massa – inte vikt!", text: "I vardagen säger vi \"vikt\", men i fysiken säger man **massa** när man anger hur mycket något väger. Massa mäts i kilogram (kg) eller gram (g)." },
        { typ: "tabell", rubriker: ["Massa", "Är samma sak som"], rader: [
          ["1 kg", "1 000 g"],
          ["1 ton", "1 000 kg = 1 000 000 g"],
          ["1 g", "1 000 mg"]
        ] },
        { typ: "text", text: "**Kilo** betyder tusen. Från kg till g: gånger 1 000 (4 kg = 4 000 g). Från g till kg: dela med 1 000 (200 g = 0,2 kg)." },
        { typ: "bild-svg", svg: '<svg viewBox="0 0 340 170" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="12"><g stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="M40 50 L80 20 L180 20 L140 50Z" fill="var(--accent-soft)"/><path d="M140 50 L180 20 L180 120 L140 150Z" fill="var(--accent-soft)" fill-opacity=".6"/><rect x="40" y="50" width="100" height="100" fill="var(--accent-soft)" fill-opacity=".35"/></g><g fill="currentColor"><text x="90" y="166" text-anchor="middle">10 cm</text><text x="4" y="104">10 cm</text><text x="166" y="148" transform="rotate(-37 166 148)" font-size="11">10 cm</text><text x="200" y="60" font-weight="700">1 dm³ = 1 liter</text><text x="200" y="84">1 liter = 10 dl</text><text x="200" y="104">= 100 cl = 1 000 ml</text><text x="200" y="128">1 cm³ = 1 ml</text></g></svg>', bildtext: "En kub som är 10 cm åt alla håll har volymen 1 kubikdecimeter (dm³). Den rymmer precis 1 liter." },
        { typ: "tabell", rubriker: ["Volym", "Är samma sak som"], rader: [
          ["1 liter (l)", "10 dl = 100 cl = 1 000 ml"],
          ["1 dm³", "1 liter"],
          ["1 cm³", "1 ml"],
          ["1 m³", "1 000 liter"]
        ] },
        { typ: "text", text: "I **köket** mäter man volym med måttsatser, till exempel decilitermått och matskedar. I **labbet** använder man ett **mätglas** (mätcylinder). Läs av mätglaset med ögonen i samma höjd som vätskeytan." },
        { typ: "faktaruta", rubrik: "Räkneexempel: läskburkar", text: "En burk innehåller 33 cl. Tre burkar = 99 cl, och 100 cl = 1 liter. Du behöver alltså **3 burkar** för att få ungefär en liter." },
        { typ: "text", text: "**Hur bestämde man hur lång en meter är?** I slutet av 1700-talet bestämde forskare i Frankrike att en meter skulle vara en **tiomiljondel av avståndet från Nordpolen till ekvatorn**. Sedan gjorde man en metallstav i Paris som var exakt en meter. Idag bestäms metern med hjälp av **ljusets hastighet**, som alltid är densamma. En gemensam enhet är viktig: då menar alla i hela världen samma sak, och man kan jämföra mätningar, bygga saker tillsammans och handla med varandra." },
        { typ: "lista", rubrik: "Instuderingsfrågorna – så kan du svara", punkter: [
          "**Vilket ord använder man i fysiken i stället för \"vikt\"?** Massa.",
          "**Hur många gram är 4 kg?** 4 000 g. **Hur många kg är 200 g?** 0,2 kg. **Hur många kg är ett ton?** 1 000 kg. **Hur många gram är ett ton?** 1 000 000 g.",
          "**Vad använder man oftast för att mäta volym i köket? I labbet?** Måttsatser (t.ex. decilitermått) i köket, mätglas i labbet.",
          "**Läsk 33 cl – hur många burkar blir ungefär en liter?** 3 burkar (99 cl).",
          "**Hur många liter är en kubikdecimeter?** 1 liter.",
          "**Skillnad på storhet och enhet? Ge tre exempel.** En storhet är det man mäter, en enhet är vad man mäter i. Längd – meter, massa – kilogram, volym – liter.",
          "**Extra: Hur kom man fram till längden en meter?** En tiomiljondel av avståndet från Nordpolen till ekvatorn. En gemensam enhet gör att alla mäter likadant."
        ] }
      ],
      nyckelbegrepp: [
        { ord: "Storhet", forklaring: "Något som går att mäta, t.ex. längd, massa, volym, tid." },
        { ord: "Enhet", forklaring: "Det man mäter i, t.ex. meter, kilogram, liter, sekund." },
        { ord: "Massa", forklaring: "Hur mycket något \"väger\". Mäts i kg eller g." },
        { ord: "Volym", forklaring: "Hur mycket plats något tar. Mäts t.ex. i liter, dm³ eller cm³." },
        { ord: "Mätglas", forklaring: "Ett högt glas med skala för att mäta volym, t.ex. i labbet." }
      ]
    },
    // ------------------------------------------------------------------
    {
      id: "densitet",
      titel: "Densitet",
      sammanfattning: "Densitet är hur mycket massa det finns i en viss volym. Räknas ut som massa delat med volym.",
      innehall: [
        { typ: "text", text: "Ta en kloss av järn och en kloss av trä som är exakt lika stora. Järnklossen är mycket tyngre! Det beror på att järn har högre **densitet**. Densitet betyder ungefär **täthet**: hur mycket massa det finns i en viss volym. Det beror på hur tunga partiklarna är och hur tätt de sitter." },
        { typ: "faktaruta", rubrik: "Formeln", text: "**densitet = massa / volym**. Densitet anges ofta i **g/cm³** (gram per kubikcentimeter)." },
        { typ: "bild-svg", svg: '<svg viewBox="0 0 300 175" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="14"><path d="M150 10 L30 150 L270 150Z" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2" stroke-linejoin="round"/><path d="M82 90 L218 90 M150 90 L150 150" stroke="var(--accent)" stroke-width="2"/><g fill="currentColor" text-anchor="middle" font-weight="700"><text x="150" y="74">massa</text><text x="106" y="128">densitet</text><text x="194" y="128">volym</text></g><text x="150" y="170" text-anchor="middle" font-size="11" fill="currentColor">Täck över det du vill räkna ut</text></svg>', bildtext: "Formeltriangeln. Täcker du över densitet ser du massa delat med volym." },
        { typ: "text", text: "**Exempel:** En sten har massan 300 g och volymen 100 cm³. Densitet = 300 / 100 = **3 g/cm³**." },
        { typ: "tabell", rubriker: ["Ämne", "Densitet (g/cm³)"], rader: [
          ["Luft", "0,0013"], ["Kork", "0,2"], ["Trä (gran)", "ca 0,5"], ["Is", "0,92"], ["Vatten", "1,0"],
          ["Aluminium", "2,7"], ["Järn", "7,9"], ["Bly", "11,3"], ["Guld", "19,3"]
        ] },
        { typ: "faktaruta", rubrik: "Flyta eller sjunka?", text: "Vatten har densiteten **1 g/cm³**. Allt som har **lägre** densitet än vatten **flyter**, och allt som har **högre** densitet **sjunker**. Därför flyter is, kork och trä, men en järnspik sjunker." },
        { typ: "text", text: "Ett stort fartyg av stål flyter ändå. Det beror på att fartyget är ihåligt och fullt av luft – hela fartyget (stål + luft) har lägre densitet än vattnet. Densiteten är också samma för en liten och en stor bit av samma ämne: en stor träbit är tyngre, men den är också större." },
        { typ: "lista", rubrik: "Instuderingsfrågorna – så kan du svara", punkter: [
          "**Förklara vad densitet är.** Densitet är hur mycket massa ett ämne har per volym, alltså hur tätt och tungt det är. Järn har hög densitet, kork har låg.",
          "**Hur beräknar man densiteten?** Man delar massan med volymen: densitet = massa / volym."
        ] }
      ],
      nyckelbegrepp: [
        { ord: "Densitet", forklaring: "Hur mycket massa det finns i en viss volym (täthet). Densitet = massa / volym." },
        { ord: "g/cm³", forklaring: "Vanlig enhet för densitet: gram per kubikcentimeter. Vatten har 1 g/cm³." }
      ]
    },
    // ------------------------------------------------------------------
    {
      id: "varme",
      titel: "Värme och temperatur",
      sammanfattning: "Värme är partiklarnas rörelse. Varmare = snabbare partiklar. Kallare än absoluta nollpunkten, −273 °C, kan det inte bli.",
      innehall: [
        { typ: "text", text: "Alla partiklar – atomer och molekyler – rör sig hela tiden. **Värme är egentligen partiklarnas rörelse.** Ju snabbare partiklarna rör sig, desto varmare är ämnet och desto högre är **temperaturen**." },
        { typ: "text", text: "**När temperaturen ökar rör sig partiklarna i alla ämnen snabbare.** De knuffar på varandra och behöver mer plats, så ämnet **utvidgar sig** (blir lite större). När det blir kallare drar ämnet ihop sig. Därför har broar små springor (skarvar), så att de inte spricker när de blir större på sommaren." },
        { typ: "bild-svg", svg: '<svg viewBox="0 0 320 220" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="12"><g stroke="currentColor" stroke-width="2" fill="none"><path d="M70 20 L70 138 M70 152 L70 200"/><path d="M62 134 L78 140 M62 148 L78 154"/></g><g stroke="currentColor" stroke-width="2"><path d="M64 30 H76 M64 70 H76 M64 110 H76"/></g><g stroke="var(--accent)" stroke-width="2"><path d="M64 190 H76"/></g><g fill="currentColor" text-anchor="end" font-weight="700"><text x="58" y="34">100 °C</text><text x="58" y="74">37 °C</text><text x="58" y="114">0 °C</text><text x="58" y="194" fill="var(--accent)">−273 °C</text></g><g fill="currentColor"><text x="86" y="34">Vatten kokar</text><text x="86" y="74">Kroppstemperatur</text><text x="86" y="114">Vatten fryser / is smälter</text><text x="86" y="187" fill="var(--accent)" font-weight="700">Absoluta nollpunkten</text><text x="86" y="203" fill="var(--accent)" font-size="11">= 0 kelvin (0 K)</text></g><g fill="currentColor" fill-opacity=".7" text-anchor="end" font-size="11"><text x="316" y="34">373 K</text><text x="316" y="74">310 K</text><text x="316" y="114">273 K</text><text x="316" y="194">0 K</text></g></svg>', bildtext: "Celsiusskalan (till vänster) och kelvinskalan (till höger). Skalan är bruten – det är långt ner till absoluta nollpunkten!" },
        { typ: "faktaruta", rubrik: "Absoluta nollpunkten", text: "Ju kallare det blir, desto långsammare rör sig partiklarna. Vid **−273 °C** (exakt −273,15 °C) har partiklarna i princip slutat röra sig. Det kallas **absoluta nollpunkten**. **Kallare än så kan det inte bli** – partiklarna kan ju inte röra sig långsammare än att stå stilla. Glöm inte **minustecknet**!" },
        { typ: "text", text: "Celsiusskalan har fått sitt namn efter den svenske forskaren **Anders Celsius** från Uppsala. 0 °C är där vatten fryser och 100 °C där vatten kokar. Forskare använder också **kelvinskalan**, som börjar på absoluta nollpunkten: 0 K = −273 °C, och 0 °C = 273 K." },
        { typ: "text", text: "**Så fungerar en vätsketermometer:** I ett smalt glasrör finns en färgad vätska, oftast sprit (förr kvicksilver). När det blir varmare utvidgar sig vätskan och stiger i röret. När det blir kallare drar den ihop sig och sjunker. Bredvid röret finns en skala som man läser av." },
        { typ: "lista", rubrik: "Instuderingsfrågorna – så kan du svara", punkter: [
          "**Vad är värme egentligen?** Partiklarnas (atomernas och molekylernas) rörelse. Ju snabbare de rör sig, desto varmare.",
          "**Vad händer med alla ämnen när temperaturen ökar?** Partiklarna rör sig snabbare och ämnet utvidgar sig.",
          "**Vad är absoluta nollpunkten? Vilken temperatur?** Den lägsta temperatur som finns, där partiklarna i princip står stilla. **−273 °C** (−273,15 °C).",
          "**Varför kan det inte bli kallare?** Partiklarna har slutat röra sig, och de kan inte röra sig långsammare än stilla.",
          "**Extra: Hur fungerar en vätsketermometer?** Vätskan utvidgar sig när den blir varm och stiger i det smala röret. Man läser av på skalan."
        ] }
      ],
      nyckelbegrepp: [
        { ord: "Värme", forklaring: "Partiklarnas rörelse. Snabbare rörelse = varmare." },
        { ord: "Temperatur", forklaring: "Ett mått på hur snabbt partiklarna rör sig. Mäts i °C med en termometer." },
        { ord: "Utvidgning", forklaring: "Att ett ämne blir större när det värms upp." },
        { ord: "Absoluta nollpunkten", forklaring: "−273 °C (0 K). Partiklarna står i princip stilla. Kallare kan det inte bli." },
        { ord: "Kelvin (K)", forklaring: "Temperaturskala som börjar på absoluta nollpunkten." }
      ]
    },
    // ------------------------------------------------------------------
    {
      id: "ytspanning",
      titel: "Extra: ytspänning och kapillärverkan",
      sammanfattning: "Extrafrågor för den som vill: varför vattenytan är som en hinna och varför vatten kan klättra uppåt i smala rör.",
      innehall: [
        { typ: "faktaruta", rubrik: "Extra", text: "Det här tillhör läraren \"några extra för den som vill\". Det är bra att kunna, men det är inte säkert att det kommer på provet." },
        { typ: "text", text: "**Ytspänning:** Vattenmolekyler drar i varandra. Inne i vattnet dras en molekyl lika mycket åt alla håll. Men vid ytan finns det inga vattenmolekyler ovanför, så molekylerna där dras inåt och åt sidorna. Därför beter sig ytan som en tunn, spänd **hinna**." },
        { typ: "lista", rubrik: "Det här händer på grund av ytspänningen", punkter: [
          "Skräddare (vattenlöpare) kan gå på vattnet i en sjö.",
          "Ett gem kan flyta om man lägger det försiktigt på vattenytan.",
          "Vattendroppar blir runda.",
          "Man kan fylla ett glas lite *över* kanten utan att det rinner över.",
          "Diskmedel gör ytspänningen mindre – då sjunker gemet."
        ] },
        { typ: "text", text: "**Kapillärverkan:** I smala rör, springor och fibrer kan vatten klättra **uppåt**, mot tyngdkraften. Vattnet dras till rörets väggar och drar med sig resten av vattnet. Ju smalare röret är, desto högre klättrar vattnet." },
        { typ: "bild-svg", svg: '<svg viewBox="0 0 300 170" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="11"><rect x="20" y="110" width="260" height="50" fill="var(--accent-soft)" stroke="currentColor" stroke-width="1.5"/><g fill="var(--accent)" fill-opacity=".5"><rect x="61" y="100" width="28" height="50"/><rect x="136" y="70" width="13" height="80"/><rect x="201" y="36" width="5" height="114"/></g><g fill="none" stroke="currentColor" stroke-width="1.5"><path d="M60 22 V150 M90 22 V150 M135 22 V150 M150 22 V150 M200 22 V150 M207 22 V150"/></g><g fill="currentColor" text-anchor="middle"><text x="75" y="16">brett</text><text x="142" y="16">smalare</text><text x="203" y="16">smalast</text></g></svg>', bildtext: "Kapillärverkan: ju smalare röret är, desto högre klättrar vattnet." },
        { typ: "lista", rubrik: "Det här händer på grund av kapillärverkan", punkter: [
          "Växter suger upp vatten från rötterna upp till bladen genom smala rör.",
          "Hushållspapper och tvättsvampar suger upp spill.",
          "En sockerbit suger upp kaffe eller te.",
          "Fukt kan krypa upp från marken i husgrunder och väggar och ge fuktskador.",
          "I ett stearinljus klättrar smält stearin upp i veken."
        ] }
      ],
      nyckelbegrepp: [
        { ord: "Ytspänning", forklaring: "Vattenmolekylerna drar i varandra, så att ytan blir som en tunn spänd hinna." },
        { ord: "Kapillärverkan", forklaring: "Att vätska klättrar uppåt i smala rör, springor och fibrer." }
      ]
    }
  ],

  fragor: [
    // ---------------- Materia och atomen ----------------
    { id: "atom-01", delomrade: "atomer", typ: "flerval", niva: 1, fraga: "Vad betyder det grekiska ordet atomos?",
      alternativ: ["Odelbar", "Liten kula", "Byggsten", "Osynlig"], svar: 0,
      forklaring: "Grekerna trodde att atomen var den minsta delen av allt. Idag vet vi att den går att dela – den består av protoner, neutroner och elektroner." },
    { id: "atom-02", delomrade: "atomer", typ: "para-ihop", niva: 1, fraga: "Para ihop partikeln med dess laddning.",
      par: [["Proton", "+1"], ["Neutron", "0"], ["Elektron", "−1"]],
      forklaring: "Proton = plus, neutron = neutral, elektron = minus." },
    { id: "atom-03", delomrade: "atomer", typ: "flerval", niva: 1, fraga: "Var i atomen finns protonerna och neutronerna?",
      alternativ: ["I atomkärnan", "Runt kärnan", "Utanför atomen", "Utspridda överallt i atomen"], svar: 0,
      forklaring: "Protoner och neutroner sitter tillsammans i atomkärnan i mitten. Elektronerna rör sig runt kärnan." },
    { id: "atom-04", delomrade: "atomer", typ: "santfalskt", niva: 1, fraga: "En atom är odelbar – den går inte att dela i mindre delar.", svar: false,
      forklaring: "Namnet betyder odelbar, men det stämmer inte! En atom består av protoner, neutroner och elektroner." },
    { id: "atom-05", delomrade: "atomer", typ: "fyll-i", niva: 1, fraga: "Partiklarna som rör sig runt atomkärnan heter ___.",
      godkanda_svar: ["elektroner", "elektron", "elektronerna"],
      forklaring: "Elektronerna har laddningen −1 och är mycket lättare än protoner och neutroner." },
    { id: "atom-06", delomrade: "atomer", typ: "flerval", niva: 1, fraga: "Vilken partikel har ingen laddning?",
      alternativ: ["Neutron", "Proton", "Elektron", "Alla har laddning"], svar: 0,
      forklaring: "Neutron låter som neutral – den har laddningen 0." },
    { id: "atom-07", delomrade: "atomer", typ: "santfalskt", niva: 2, fraga: "Med ett riktigt bra mikroskop i skolan kan man se en atom.", svar: false,
      forklaring: "Atomer är alldeles för små för vanliga mikroskop. Forskare behöver speciella mikroskop för att göra bilder av dem." },
    { id: "atom-08", delomrade: "atomer", typ: "flerval", niva: 2, fraga: "Ungefär hur många atomer behöver man lägga på rad för att raden ska bli 1 mm lång?",
      alternativ: ["Ungefär 10 miljoner", "Ungefär 1 000", "Ungefär 100", "Ungefär 10"], svar: 0,
      forklaring: "Atomer är otroligt små – runt 10 miljoner på rad blir bara en millimeter." },
    { id: "atom-09", delomrade: "atomer", typ: "fritext", niva: 3, fraga: "Berätta hur en atom är uppbyggd. Vad heter atomens delar, var finns de och vilken laddning har de?",
      modellsvar: "I mitten finns atomkärnan. Där sitter protonerna, som har laddningen +1, och neutronerna, som har laddningen 0. Runt kärnan rör sig elektronerna, som har laddningen −1.",
      nyckelord: ["kärna|atomkärna", "proton", "neutron", "elektron", "plus|positiv", "minus|negativ"],
      forklaring: "På provet kan du också rita: en kärna med p+ och n, och elektroner e⁻ runt omkring. Skriv laddningen vid varje del." },
    { id: "atom-10", delomrade: "atomer", typ: "flerval", niva: 1, fraga: "Vad är materia?",
      alternativ: ["Allt som väger något (har massa) och tar plats", "Bara fasta saker", "Bara levande saker", "Allt man kan se med ögonen"], svar: 0,
      forklaring: "Allt som har massa är materia – även luft och vatten. Och all materia är uppbyggd av atomer." },
    { id: "atom-11", delomrade: "atomer", typ: "santfalskt", niva: 2, fraga: "Luft är materia.", svar: true,
      forklaring: "Luft har massa och tar plats. Den består av molekyler, mest kväve och syre." },
    { id: "atom-12", delomrade: "atomer", typ: "flerval", niva: 1, fraga: "Vad försöker man göra inom fysiken?",
      alternativ: ["Förklara hur allt runt omkring oss uppför sig", "Studera hur människor levde förr", "Lära sig om växter och djur", "Skriva berättelser"], svar: 0,
      forklaring: "Fysiken försöker förklara saker som varför is smälter eller varför en båt flyter." },
    { id: "atom-13", delomrade: "atomer", typ: "santfalskt", niva: 3, fraga: "En atom har lika många protoner som elektroner, och därför är atomen oladdad som helhet.", svar: true,
      forklaring: "Varje +1 från en proton tar ut ett −1 från en elektron, så plus och minus blir noll tillsammans." },

    // ---------------- Molekyler, grundämnen och föreningar ----------------
    { id: "amn-01", delomrade: "amnen", typ: "flerval", niva: 1, fraga: "Vad är en molekyl?",
      alternativ: ["Två eller fler atomer som sitter ihop", "En del av atomkärnan", "En sorts elektron", "Ett annat ord för grundämne"], svar: 0,
      forklaring: "Atomer sitter nästan alltid ihop. En vattenmolekyl, H₂O, består till exempel av tre atomer." },
    { id: "amn-02", delomrade: "amnen", typ: "fyll-i", niva: 1, fraga: "Man känner till ___ olika grundämnen.",
      godkanda_svar: ["118", "118 st", "hundraarton", "över 100", "över hundra", "ca 118", "ungefär 118"],
      forklaring: "118 st. Ungefär 90 av dem finns i naturen, och resten har forskare tillverkat i laboratorier." },
    { id: "amn-03", delomrade: "amnen", typ: "flerval", niva: 1, fraga: "Vad är ett grundämne?",
      alternativ: ["Ett ämne som består av endast en sorts atomer", "Ett ämne som består av två eller flera olika sorters atomer", "Ett ämne som finns i marken", "Ett ämne som alltid är fast"], svar: 0,
      forklaring: "Guld består bara av guldatomer och syre bara av syreatomer – därför är de grundämnen." },
    { id: "amn-04", delomrade: "amnen", typ: "flerval", niva: 1, fraga: "Vilka av dessa är grundämnen? Välj alla som stämmer.",
      alternativ: ["Järn", "Syre", "Guld", "Vatten", "Koldioxid", "Kol"], svar: [0, 1, 2, 5],
      forklaring: "Vatten (H₂O) och koldioxid (CO₂) innehåller två olika sorters atomer – de är kemiska föreningar." },
    { id: "amn-05", delomrade: "amnen", typ: "flerval", niva: 1, fraga: "Vilka av dessa är kemiska föreningar? Välj alla som stämmer.",
      alternativ: ["Vatten", "Koldioxid", "Koksalt (natriumklorid)", "Helium", "Järn"], svar: [0, 1, 2],
      forklaring: "Koksalt består av natrium och klor, vatten av väte och syre, koldioxid av kol och syre. Helium och järn är grundämnen." },
    { id: "amn-06", delomrade: "amnen", typ: "santfalskt", niva: 2, fraga: "Syrgas (O₂) är en kemisk förening, eftersom molekylen består av två atomer.", svar: false,
      forklaring: "Båda atomerna är syre – bara en sort. Därför är syrgas ett grundämne. Det är antalet *sorter* som räknas, inte antalet atomer." },
    { id: "amn-07", delomrade: "amnen", typ: "para-ihop", niva: 1, fraga: "Para ihop formeln med rätt molekyl.",
      par: [["H₂O", "Vatten"], ["O₂", "Syrgas"], ["CO₂", "Koldioxid"]],
      forklaring: "H = väte, O = syre, C = kol. Siffran visar hur många atomer av sorten det finns." },
    { id: "amn-08", delomrade: "amnen", typ: "fyll-i", niva: 2, fraga: "En koldioxidmolekyl (CO₂) består av en kolatom och ___ syreatomer.",
      godkanda_svar: ["två", "2"],
      forklaring: "Lilla tvåan efter O betyder två syreatomer. C har ingen siffra, och då betyder det en." },
    { id: "amn-09", delomrade: "amnen", typ: "fritext", niva: 2, fraga: "Vad är typiskt för en kemisk förening om man jämför med ett grundämne?",
      modellsvar: "En kemisk förening består av två eller flera olika sorters atomer. Ett grundämne består av bara en sorts atomer.",
      nyckelord: ["olika|flera sorter|två sorter", "en sort|bara en|endast en", "atom"],
      forklaring: "Ordet *sorts* är viktigt. Syrgas har två atomer men bara en sort, så det är ett grundämne." },
    { id: "amn-10", delomrade: "amnen", typ: "fritext", niva: 2, fraga: "Förklara vad en molekyl är och ge ett exempel.",
      modellsvar: "En molekyl är två eller fler atomer som sitter ihop. Ett exempel är en vattenmolekyl, H₂O, som består av två väteatomer och en syreatom.",
      nyckelord: ["två eller fler|två eller flera|flera", "atom", "ihop|sitter", "vatten|syrgas|koldioxid|h2o|o2|co2"],
      forklaring: "Ett bra svar har både en förklaring och ett exempel – det får man ofta poäng för på provet." },
    { id: "amn-11", delomrade: "amnen", typ: "santfalskt", niva: 3, fraga: "En kemisk förening har ofta helt andra egenskaper än grundämnena den består av.", svar: true,
      forklaring: "Väte och syre är gaser, och syre hjälper eld att brinna. Tillsammans blir de vatten – en vätska som släcker eld!" },
    { id: "amn-12", delomrade: "amnen", typ: "flerval", niva: 2, fraga: "Vad består en vattenmolekyl (H₂O) av?",
      alternativ: ["Två väteatomer och en syreatom", "En väteatom och två syreatomer", "Två syreatomer", "Bara väteatomer"], svar: 0,
      forklaring: "H₂ = två väteatomer, O = en syreatom." },

    // ---------------- Fast, flytande och gas ----------------
    { id: "form-01", delomrade: "former", typ: "flerval", niva: 1, fraga: "De flesta ämnen kan förekomma i tre former. Vilka?",
      alternativ: ["Fast, flytande och gas", "Kall, varm och het", "Hård, mjuk och luftig", "Atom, molekyl och grundämne"], svar: 0,
      forklaring: "Vilken form ett ämne har beror på temperaturen." },
    { id: "form-02", delomrade: "former", typ: "fyll-i", niva: 1, fraga: "Ett annat ord för formerna fast, flytande och gas är ___.",
      godkanda_svar: ["aggregationstillstånd", "aggregationstillstånden", "aggregationsformer"],
      forklaring: "Ett långt ord som stod överst på tavlan. Dela upp det: aggregations-tillstånd." },
    { id: "form-03", delomrade: "former", typ: "para-ihop", niva: 1, fraga: "Para ihop övergången med vad som händer.",
      par: [["Smälter", "Fast → flytande"], ["Stelnar", "Flytande → fast"], ["Avdunstar / förångas", "Flytande → gas"], ["Kondenserar", "Gas → flytande"]],
      forklaring: "Titta på pilarna i bilden i lektionen – smälter och stelnar är varandras motsatser, och avdunstar och kondenserar också." },
    { id: "form-04", delomrade: "former", typ: "flerval", niva: 1, fraga: "Vad kallas övergången från fast form till vätska?",
      alternativ: ["Smältning", "Kondensation", "Avdunstning", "Stelning"], svar: 0,
      forklaring: "Is som blir vatten smälter. Åt andra hållet, vatten som blir is, stelnar (fryser)." },
    { id: "form-05", delomrade: "former", typ: "flerval", niva: 1, fraga: "Vad händer med vattenånga när den kyls ner, och vad kallas förändringen?",
      alternativ: ["Den blir flytande – kondensation", "Den blir fast – smältning", "Den blir flytande – avdunstning", "Den försvinner – förångning"], svar: 0,
      forklaring: "Ånga som kyls ner kondenserar till små vattendroppar, till exempel imma på en kall spegel." },
    { id: "form-06", delomrade: "former", typ: "flerval", niva: 2, fraga: "Vad finns i bubblorna när vatten kokar?",
      alternativ: ["Vattenånga", "Luft", "Syrgas", "Ingenting alls"], svar: 0,
      forklaring: "Många tror att det är luft, men det är vattenånga. Vattnet förångas inne i vätskan och ångan stiger upp som bubblor." },
    { id: "form-07", delomrade: "former", typ: "fritext", niva: 2, fraga: "Redogör för vad som händer med vatten vid 0 °C och vid 100 °C.",
      modellsvar: "Vid 0 °C fryser (stelnar) vatten till is, och is smälter till vatten. Vid 100 °C kokar vattnet och förångas till vattenånga, som är en gas.",
      nyckelord: ["fryser|stelnar|smälter", "is", "kokar|förångas", "ånga|gas"],
      forklaring: "Ta med båda temperaturerna och skriv vilken form vattnet byter till. 0 °C: fast ↔ flytande. 100 °C: flytande → gas." },
    { id: "form-08", delomrade: "former", typ: "santfalskt", niva: 2, fraga: "När vatten fryser till is blir det ett nytt ämne.", svar: false,
      forklaring: "Is, vatten och vattenånga är samma ämne, H₂O, i olika former. Det är en fysikalisk förändring." },
    { id: "form-09", delomrade: "former", typ: "flerval", niva: 2, fraga: "Efter en varm dusch blir badrumsspegeln immig. Vad har hänt?",
      alternativ: ["Vattenånga har kondenserat på den kalla spegeln", "Vatten har avdunstat från spegeln", "Is har smält på spegeln", "Vatten har stelnat på spegeln"], svar: 0,
      forklaring: "Ångan från duschen kyls ner när den träffar den kalla spegeln och blir till små vattendroppar." },
    { id: "form-10", delomrade: "former", typ: "ordning", niva: 2, fraga: "En isbit på −10 °C värms långsamt upp till 110 °C. Sätt stegen i rätt ordning.",
      alternativ: ["Fast is", "Isen smälter vid 0 °C", "Flytande vatten", "Vattnet kokar vid 100 °C", "Vattenånga"],
      forklaring: "Fast → smälter → flytande → kokar/förångas → gas. Ju varmare, desto snabbare rör sig partiklarna." },
    { id: "form-11", delomrade: "former", typ: "flerval", niva: 2, fraga: "I vilken form sitter partiklarna tätt i ordning och vibrerar bara på sin plats?",
      alternativ: ["Fast", "Flytande", "Gas", "Lika i alla former"], svar: 0,
      forklaring: "I fast form sitter partiklarna fast i ordning. I flytande form glider de förbi varandra, och i gas rör de sig fritt och snabbt." },
    { id: "form-12", delomrade: "former", typ: "fritext", niva: 3, fraga: "Förklara skillnaden mellan fast, flytande och gas genom att beskriva hur partiklarna rör sig.",
      modellsvar: "I fast form sitter partiklarna tätt i ordning och vibrerar bara på sin plats. I flytande form är de nära varandra men kan glida förbi varandra. I gasform är partiklarna långt ifrån varandra och rör sig snabbt åt alla håll.",
      nyckelord: ["tätt|nära|ordning", "vibrerar|på plats|sin plats", "glida|glider|förbi", "långt|fritt|snabbt"],
      forklaring: "Tänk på en klass: fast = alla sitter på sina platser och skruvar på sig, flytande = alla går omkring i rummet, gas = rast, alla springer åt alla håll." },
    { id: "form-13", delomrade: "former", typ: "santfalskt", niva: 3, fraga: "Vatten kan avdunsta även när det är mycket kallare än 100 °C.", svar: true,
      forklaring: "En vattenpöl torkar ju upp även en sval dag. Avdunstning sker vid ytan vid alla temperaturer – kokning sker vid 100 °C." },

    // ---------------- Fysikalisk och kemisk förändring ----------------
    { id: "for-01", delomrade: "forandringar", typ: "flerval", niva: 1, fraga: "Vad menas med en fysikalisk förändring?",
      alternativ: ["Ämnet går från en form till en annan men är fortfarande samma ämne", "Nya ämnen bildas", "Atomerna förstörs", "Ämnet försvinner helt"], svar: 0,
      forklaring: "Exempel: is smälter. Det är fortfarande vatten, H₂O." },
    { id: "for-02", delomrade: "forandringar", typ: "flerval", niva: 1, fraga: "Vad menas med en kemisk förändring?",
      alternativ: ["Det sker en kemisk reaktion och nya ämnen bildas", "Ämnet byter form från fast till flytande", "Ämnet blir varmare", "Ämnet flyttas till en annan plats"], svar: 0,
      forklaring: "Exempel: en tändsticka brinner upp. Det blir aska och gaser – nya ämnen." },
    { id: "for-03", delomrade: "forandringar", typ: "para-ihop", niva: 2, fraga: "Är förändringen fysikalisk eller kemisk?",
      par: [["Is smälter", "Fysikalisk"], ["En tändsticka brinner", "Kemisk"], ["En järnspik rostar", "Kemisk"], ["Vatten kokar", "Fysikalisk"], ["Brödet rostas i brödrosten", "Kemisk"], ["Socker löses i te", "Fysikalisk"]],
      forklaring: "Har ett nytt ämne bildats? Rost, aska och brynt bröd är nya ämnen. Smält is, ånga och söt te innehåller samma ämnen som förut." },
    { id: "for-04", delomrade: "forandringar", typ: "santfalskt", niva: 1, fraga: "När en tändsticka brinner upp är det en fysikalisk förändring.", svar: false,
      forklaring: "Det är en kemisk förändring! Det sker en kemisk reaktion och nya ämnen bildas (aska, koldioxid och vattenånga). Man kan inte få tillbaka tändstickan." },
    { id: "for-05", delomrade: "forandringar", typ: "santfalskt", niva: 1, fraga: "En kemisk förändring är oftast svårare att ändra tillbaka än en fysikalisk förändring.", svar: true,
      forklaring: "Smält is kan du frysa igen, men en uppbränd tändsticka eller ett stekt ägg går inte att få tillbaka." },
    { id: "for-06", delomrade: "forandringar", typ: "flerval", niva: 2, fraga: "Vilka är tecken på att en kemisk förändring har skett? Välj alla som stämmer.",
      alternativ: ["Ett nytt ämne med andra egenskaper har bildats", "Det bildas ljus och värme, som i en eld", "Det luktar på ett nytt sätt", "Ämnet har bara bytt form"], svar: [0, 1, 2],
      forklaring: "När ämnet bara byter form (t.ex. smälter) är det en fysikalisk förändring." },
    { id: "for-07", delomrade: "forandringar", typ: "fritext", niva: 2, fraga: "Förklara skillnaden mellan en fysikalisk och en kemisk förändring. Ge ett exempel på varje.",
      modellsvar: "Vid en fysikalisk förändring byter ämnet bara form, men det är fortfarande samma ämne, t.ex. när is smälter. Vid en kemisk förändring sker en kemisk reaktion och nya ämnen bildas, t.ex. när en tändsticka brinner upp.",
      nyckelord: ["form|samma ämne", "nytt ämne|nya ämnen", "is|smälter|kokar|fryser", "brinner|tändsticka|rostar|rost"],
      forklaring: "Nyckeln är \"samma ämne\" mot \"nya ämnen\". Använd gärna lärarens exempel: is som smälter och en tändsticka som brinner upp." },
    { id: "for-08", delomrade: "forandringar", typ: "flerval", niva: 2, fraga: "Is smälter till vatten. Varför är det en fysikalisk förändring?",
      alternativ: ["Det är fortfarande samma ämne, H₂O", "För att det blir varmare", "För att det går snabbt", "För att isen försvinner"], svar: 0,
      forklaring: "Molekylerna är likadana före och efter – de rör sig bara mer fritt i vätskan." },
    { id: "for-09", delomrade: "forandringar", typ: "santfalskt", niva: 2, fraga: "Vid en kemisk förändring förstörs atomerna.", svar: false,
      forklaring: "Atomerna finns kvar – de ordnas bara om och sätts ihop på nya sätt till nya ämnen." },
    { id: "for-10", delomrade: "forandringar", typ: "fritext", niva: 3, fraga: "Extra: I många böcker står det att \"materia inte kan förstöras\". Vad menar man med det?",
      modellsvar: "Det betyder att atomerna aldrig försvinner. Materia kan byta form, och vid en kemisk reaktion ordnas atomerna om till nya ämnen, men alla atomer finns kvar. När något brinner blir atomerna till exempel gaser i luften.",
      nyckelord: ["atom", "försvinner inte|förstörs inte|finns kvar|aldrig försvinner", "nya ämnen|ordnas om|nya sätt|byter form"],
      forklaring: "Även när det ser ut som att något försvinner, som ved som brinner upp, finns atomerna kvar – i askan och i gaserna i luften." },
    { id: "for-11", delomrade: "forandringar", typ: "flerval", niva: 3, fraga: "När ett vedträ brinner blir det bara lite aska kvar. Vart tog resten av atomerna vägen?",
      alternativ: ["De blev gaser, t.ex. koldioxid och vattenånga, som åkte ut i luften", "De förstördes av elden", "De blev till ren värme", "De krympte så att man inte ser dem"], svar: 0,
      forklaring: "Materia kan inte förstöras. Atomerna i veden sätts ihop med syre från luften till nya ämnen, mest gaser." },

    // ---------------- Massa, volym och enheter ----------------
    { id: "mat-01", delomrade: "matning", typ: "fyll-i", niva: 1, fraga: "I fysiken säger man ___ i stället för \"vikt\" när man anger hur mycket något väger.",
      godkanda_svar: ["massa", "massan"],
      forklaring: "Massa mäts i kilogram (kg) eller gram (g)." },
    { id: "mat-02", delomrade: "matning", typ: "fyll-i", niva: 1, fraga: "4 kg = ___ g",
      godkanda_svar: ["4000", "4 000", "4000 g", "4 000 g", "fyratusen"],
      forklaring: "Kilo betyder tusen: 1 kg = 1 000 g. 4 · 1 000 = 4 000 g." },
    { id: "mat-03", delomrade: "matning", typ: "fyll-i", niva: 1, fraga: "200 g = ___ kg",
      godkanda_svar: ["0,2", "0.2", "0,2 kg", "0.2 kg"],
      forklaring: "Från gram till kilogram delar du med 1 000: 200 / 1 000 = 0,2 kg." },
    { id: "mat-04", delomrade: "matning", typ: "fyll-i", niva: 1, fraga: "1 ton = ___ kg",
      godkanda_svar: ["1000", "1 000", "1000 kg", "1 000 kg", "tusen", "ettusen"],
      forklaring: "Ett ton är 1 000 kg – ungefär vad en liten bil väger." },
    { id: "mat-05", delomrade: "matning", typ: "fyll-i", niva: 2, fraga: "1 ton = ___ g",
      godkanda_svar: ["1000000", "1 000 000", "1000000 g", "1 000 000 g", "en miljon", "1 miljon", "miljon"],
      forklaring: "1 ton = 1 000 kg, och varje kg är 1 000 g. 1 000 · 1 000 = 1 000 000 g, alltså en miljon gram." },
    { id: "mat-06", delomrade: "matning", typ: "flerval", niva: 1, fraga: "Vad använder man oftast för att mäta volym i köket?",
      alternativ: ["Måttsatser, t.ex. decilitermått", "En våg", "En linjal", "En termometer"], svar: 0,
      forklaring: "Med decilitermått och matskedar mäter man volym. En våg mäter massa." },
    { id: "mat-07", delomrade: "matning", typ: "flerval", niva: 1, fraga: "Vad använder man för att mäta volymen av en vätska i labbet?",
      alternativ: ["Ett mätglas", "En våg", "Ett måttband", "En termometer"], svar: 0,
      forklaring: "Ett mätglas (mätcylinder) har en skala på sidan. Läs av med ögonen i samma höjd som vätskeytan." },
    { id: "mat-08", delomrade: "matning", typ: "flerval", niva: 2, fraga: "En läskburk innehåller 33 cl. Hur många burkar måste du köpa för att få ungefär en liter?",
      alternativ: ["3", "2", "4", "10"], svar: 0,
      forklaring: "1 liter = 100 cl. Tre burkar är 3 · 33 = 99 cl, alltså nästan exakt en liter." },
    { id: "mat-09", delomrade: "matning", typ: "fyll-i", niva: 1, fraga: "1 kubikdecimeter (dm³) = ___ liter",
      godkanda_svar: ["1", "en", "ett", "1 liter", "1 l"],
      forklaring: "En kub som är 10 cm åt alla håll rymmer precis 1 liter." },
    { id: "mat-10", delomrade: "matning", typ: "para-ihop", niva: 1, fraga: "Para ihop storheten med en enhet.",
      par: [["Längd", "Meter"], ["Massa", "Kilogram"], ["Volym", "Liter"], ["Tid", "Sekund"], ["Temperatur", "Grader Celsius"]],
      forklaring: "Storheten är det man mäter, enheten är vad man mäter i." },
    { id: "mat-11", delomrade: "matning", typ: "fritext", niva: 2, fraga: "Vad är det för skillnad på storhet och enhet? Ge tre exempel.",
      modellsvar: "En storhet är något man kan mäta, och en enhet är det man mäter i. Exempel: längd mäts i meter, massa mäts i kilogram och volym mäts i liter.",
      nyckelord: ["mäta|mäter|mäts", "längd|massa|volym|tid|temperatur", "meter|kilogram|liter|sekund|gram|kg|grader"],
      forklaring: "Ge exemplen i par, storhet + enhet, så syns det att du förstått skillnaden." },
    { id: "mat-12", delomrade: "matning", typ: "santfalskt", niva: 2, fraga: "Kilogram är en storhet.", svar: false,
      forklaring: "Kilogram är en enhet. Storheten är massa." },
    { id: "mat-13", delomrade: "matning", typ: "ordning", niva: 2, fraga: "Ordna volymerna från minst till störst.",
      alternativ: ["1 ml", "1 cl", "1 dl", "1 liter", "1 m³"],
      forklaring: "10 ml = 1 cl, 10 cl = 1 dl, 10 dl = 1 liter och 1 000 liter = 1 m³." },
    { id: "mat-14", delomrade: "matning", typ: "fritext", niva: 3, fraga: "Extra: Hur kom man fram till hur lång en meter är, och varför är det viktigt med en gemensam enhet?",
      modellsvar: "På 1700-talet bestämde man att en meter skulle vara en tiomiljondel av avståndet från Nordpolen till ekvatorn. Det är viktigt med en gemensam enhet så att alla mäter likadant. Då kan man jämföra mätningar, handla och bygga saker tillsammans.",
      nyckelord: ["nordpolen|ekvatorn|jorden", "samma|gemensam|alla", "jämföra|handla|handel|förstå"],
      forklaring: "Idag bestäms metern av ljusets hastighet. Läraren kan ha haft fler skäl till varför metern är viktig – tänk på vad ni sa på lektionen." },
    { id: "mat-15", delomrade: "matning", typ: "santfalskt", niva: 3, fraga: "Idag bestäms längden av en meter med hjälp av ljusets hastighet.", svar: true,
      forklaring: "Ljusets hastighet är alltid densamma, så den är en perfekt \"linjal\" som inte kan slitas eller tappas bort som en metallstav." },

    // ---------------- Densitet ----------------
    { id: "den-01", delomrade: "densitet", typ: "flerval", niva: 1, fraga: "Vad är densitet?",
      alternativ: ["Hur mycket massa det finns i en viss volym", "Hur stor volym något har", "Hur varmt något är", "Hur mycket något väger totalt"], svar: 0,
      forklaring: "Densitet är ungefär täthet. Järn har hög densitet, kork har låg." },
    { id: "den-02", delomrade: "densitet", typ: "flerval", niva: 1, fraga: "Hur beräknar man densiteten för ett ämne?",
      alternativ: ["massa / volym", "volym / massa", "massa · volym", "massa + volym"], svar: 0,
      forklaring: "Dela massan med volymen. Massa står överst i formeltriangeln." },
    { id: "den-03", delomrade: "densitet", typ: "fyll-i", niva: 2, fraga: "En sten har massan 300 g och volymen 100 cm³. Stenens densitet är ___ g/cm³.",
      godkanda_svar: ["3", "tre", "3,0", "3 g/cm3", "3 g/cm³"],
      forklaring: "300 / 100 = 3 g/cm³. Varje kubikcentimeter av stenen väger 3 g." },
    { id: "den-04", delomrade: "densitet", typ: "fyll-i", niva: 2, fraga: "1 cm³ vatten har massan ___ g.",
      godkanda_svar: ["1", "ett", "en", "1 g"],
      forklaring: "Vattnets densitet är 1 g/cm³. Det gör vatten till en bra jämförelse: lägre densitet flyter, högre sjunker." },
    { id: "den-05", delomrade: "densitet", typ: "santfalskt", niva: 1, fraga: "Ett ämne med lägre densitet än vatten flyter i vatten.", svar: true,
      forklaring: "Kork (0,2), trä (ca 0,5) och is (0,92) har lägre densitet än vatten (1,0) – de flyter." },
    { id: "den-06", delomrade: "densitet", typ: "flerval", niva: 2, fraga: "Varför flyter is på vatten?",
      alternativ: ["Is har lägre densitet än vatten", "Is har högre densitet än vatten", "Fasta saker flyter alltid", "Kalla saker flyter alltid"], svar: 0,
      forklaring: "Is har densiteten 0,92 g/cm³ och vatten 1,0 g/cm³. Därför flyter isen och sjöar fryser uppifrån." },
    { id: "den-07", delomrade: "densitet", typ: "santfalskt", niva: 2, fraga: "En stor träbit har högre densitet än en liten träbit av samma sorts trä.", svar: false,
      forklaring: "Den stora biten har mer massa men också mer volym. Densiteten (massa / volym) är densamma." },
    { id: "den-08", delomrade: "densitet", typ: "flerval", niva: 1, fraga: "Vilket föremål sjunker i vatten?",
      alternativ: ["En järnspik", "En kork", "En isbit", "En träpinne"], svar: 0,
      forklaring: "Järn har densiteten 7,9 g/cm³, mycket mer än vattnets 1 g/cm³." },
    { id: "den-09", delomrade: "densitet", typ: "fritext", niva: 2, fraga: "Förklara vad densitet är.",
      modellsvar: "Densitet är hur mycket massa ett ämne har i en viss volym, alltså hur tätt det är. Man räknar ut det genom att dela massan med volymen. Järn har till exempel hög densitet och kork låg.",
      nyckelord: ["massa", "volym", "tät|täthet|per|i en viss|delat|dela"],
      forklaring: "Ett bra svar nämner både massa och volym. Ett exempel gör svaret ännu bättre." },
    { id: "den-10", delomrade: "densitet", typ: "fyll-i", niva: 3, fraga: "En okänd kloss har massan 80 g och volymen 10 cm³. Densiteten är ___ g/cm³.",
      godkanda_svar: ["8", "åtta", "8,0", "8 g/cm3", "8 g/cm³"],
      forklaring: "80 / 10 = 8 g/cm³. Det ligger nära järn (7,9) – klossen är kanske gjord av järn eller stål." },
    { id: "den-11", delomrade: "densitet", typ: "flerval", niva: 3, fraga: "En kloss har massan 54 g och volymen 20 cm³. Vilket ämne är den troligen gjord av? (Titta i tabellen i lektionen.)",
      alternativ: ["Aluminium", "Järn", "Guld", "Trä"], svar: 0,
      forklaring: "54 / 20 = 2,7 g/cm³, och det är aluminiums densitet. Man kan ta reda på vad något är gjort av genom att mäta densiteten." },
    { id: "den-12", delomrade: "densitet", typ: "flerval", niva: 3, fraga: "Ett stort fartyg av stål flyter. Hur kan det komma sig?",
      alternativ: ["Fartyget är fullt av luft, så hela fartyget har lägre densitet än vattnet", "Stål har lägre densitet än vatten", "Havsvatten har högre densitet än stål", "Stora saker flyter alltid"], svar: 0,
      forklaring: "Stål sjunker, men fartyget är ihåligt. Stål + all luft inuti har tillsammans lägre densitet än vattnet." },
    { id: "den-13", delomrade: "densitet", typ: "santfalskt", niva: 1, fraga: "Densitet anges ofta i enheten g/cm³.", svar: true,
      forklaring: "Gram per kubikcentimeter – alltså hur många gram en kubikcentimeter av ämnet väger." },

    // ---------------- Värme och temperatur ----------------
    { id: "varm-01", delomrade: "varme", typ: "flerval", niva: 1, fraga: "Vad är värme egentligen?",
      alternativ: ["Partiklarnas rörelse", "En osynlig gas", "En vätska som flyttar sig", "Ljus från solen"], svar: 0,
      forklaring: "Alla atomer och molekyler rör sig. Ju snabbare de rör sig, desto varmare är det." },
    { id: "varm-02", delomrade: "varme", typ: "flerval", niva: 1, fraga: "Vad händer med partiklarna i alla ämnen när temperaturen ökar?",
      alternativ: ["De rör sig snabbare", "De rör sig långsammare", "De står stilla", "De försvinner"], svar: 0,
      forklaring: "Snabbare rörelse betyder också att partiklarna tar mer plats – ämnet utvidgar sig." },
    { id: "varm-03", delomrade: "varme", typ: "fyll-i", niva: 1, fraga: "Absoluta nollpunkten är ungefär ___ °C.",
      godkanda_svar: ["-273", "-273,15", "minus 273", "minus 273,15", "-273 °C", "-273 grader"],
      forklaring: "−273 °C (exakt −273,15 °C). Glöm inte minustecknet – utan det blir det jättevarmt i stället!" },
    { id: "varm-04", delomrade: "varme", typ: "santfalskt", niva: 1, fraga: "Vid absoluta nollpunkten har partiklarna i princip slutat röra sig.", svar: true,
      forklaring: "Därför är det den lägsta temperatur som finns." },
    { id: "varm-05", delomrade: "varme", typ: "fritext", niva: 2, fraga: "Varför kan det inte bli kallare än absoluta nollpunkten?",
      modellsvar: "Temperatur handlar om hur snabbt partiklarna rör sig. Vid absoluta nollpunkten har partiklarna slutat röra sig, och de kan inte röra sig långsammare än att stå stilla. Därför kan det inte bli kallare.",
      nyckelord: ["rör sig|rörelse", "stilla|slutat|inte alls|långsammare"],
      forklaring: "Koppla ihop kyla med rörelse: kallare = långsammare. Stilla är det långsammaste som finns." },
    { id: "varm-06", delomrade: "varme", typ: "santfalskt", niva: 2, fraga: "De flesta ämnen utvidgar sig (blir större) när de värms upp.", svar: true,
      forklaring: "Partiklarna rör sig snabbare och behöver mer plats. Partiklarna i sig blir inte större – avståndet mellan dem blir större." },
    { id: "varm-07", delomrade: "varme", typ: "flerval", niva: 2, fraga: "Hur fungerar en vätsketermometer?",
      alternativ: ["Vätskan utvidgar sig när den blir varm och stiger i det smala röret", "Vätskan avdunstar när det blir varmt", "Glasröret blir längre när det blir varmt", "Vätskan byter färg när det blir varmt"], svar: 0,
      forklaring: "När det blir kallare drar vätskan ihop sig och sjunker. Man läser av temperaturen på skalan." },
    { id: "varm-08", delomrade: "varme", typ: "para-ihop", niva: 2, fraga: "Para ihop temperaturen med vad som händer där.",
      par: [["−273 °C", "Absoluta nollpunkten"], ["0 °C", "Vatten fryser och is smälter"], ["37 °C", "Normal kroppstemperatur"], ["100 °C", "Vatten kokar"]],
      forklaring: "0 och 100 är vattnets fryspunkt och kokpunkt – så bestämde Anders Celsius sin skala." },
    { id: "varm-09", delomrade: "varme", typ: "fyll-i", niva: 2, fraga: "Temperaturskalan där vatten fryser vid 0 grader och kokar vid 100 grader heter ___skalan, efter en svensk forskare.",
      godkanda_svar: ["celsius", "celsiusskalan", "celsius-skalan"],
      forklaring: "Anders Celsius från Uppsala. Kul fakta: från början hade han det tvärtom, med 100 där vatten fryser!" },
    { id: "varm-10", delomrade: "varme", typ: "santfalskt", niva: 3, fraga: "0 kelvin är samma temperatur som 0 °C.", svar: false,
      forklaring: "0 K är absoluta nollpunkten, −273 °C. 0 °C är samma sak som 273 K." },
    { id: "varm-11", delomrade: "varme", typ: "flerval", niva: 2, fraga: "Varför har broar små springor (skarvar) i vägbanan?",
      alternativ: ["Bron utvidgar sig när det är varmt och behöver plats", "Så att regnvatten kan rinna bort", "För att spara material", "Bron krymper när det är varmt"], svar: 0,
      forklaring: "Utan skarvar skulle bron kunna buckla sig eller spricka på en varm sommardag." },
    { id: "varm-12", delomrade: "varme", typ: "fritext", niva: 3, fraga: "En metallkula värms upp. Förklara vad som händer med partiklarna i kulan och med kulans storlek.",
      modellsvar: "När kulan värms upp rör sig partiklarna snabbare. De behöver då mer plats, så kulan utvidgar sig och blir lite större.",
      nyckelord: ["snabbare|fortare", "plats|större|utvidga|utvidgar"],
      forklaring: "Det här är ett klassiskt försök: en kall kula går genom en ring, men när kulan är uppvärmd fastnar den." },
    { id: "varm-13", delomrade: "varme", typ: "fritext", niva: 2, fraga: "Vad är värme egentligen?",
      modellsvar: "Värme är egentligen partiklarnas rörelse. Alla atomer och molekyler rör sig hela tiden, och ju snabbare de rör sig, desto varmare är det.",
      nyckelord: ["partiklar|molekyler|atomer", "rör sig|rörelse", "snabbare|fortare"],
      forklaring: "Ett komplett svar säger vad som rör sig (partiklarna) och hur det hänger ihop med temperaturen (snabbare = varmare)." },

    // ---------------- Extra: ytspänning och kapillärverkan ----------------
    { id: "yta-01", delomrade: "ytspanning", typ: "flerval", niva: 1, fraga: "Vad är ytspänning?",
      alternativ: ["Att vattenytan beter sig som en tunn, spänd hinna", "Att vatten är tungt", "Att vatten avdunstar från ytan", "Att vatten fryser uppifrån"], svar: 0,
      forklaring: "Hinnan är tillräckligt stark för att bära små saker, som en skräddare eller ett gem." },
    { id: "yta-02", delomrade: "ytspanning", typ: "santfalskt", niva: 1, fraga: "Skräddare (vattenlöpare) kan gå på vatten tack vare ytspänningen.", svar: true,
      forklaring: "De är lätta och har långa ben som fördelar vikten, så att de inte går igenom hinnan." },
    { id: "yta-03", delomrade: "ytspanning", typ: "flerval", niva: 2, fraga: "Varför uppstår ytspänning?",
      alternativ: ["Vattenmolekylerna drar i varandra", "Luften trycker ner vattnet", "Vattnet är kallare vid ytan", "Det finns salt i vattnet"], svar: 0,
      forklaring: "Vid ytan finns inga vattenmolekyler ovanför, så molekylerna dras inåt och åt sidorna. Ytan blir spänd." },
    { id: "yta-04", delomrade: "ytspanning", typ: "santfalskt", niva: 2, fraga: "Om man droppar diskmedel i vattnet blir ytspänningen större.", svar: false,
      forklaring: "Diskmedel gör ytspänningen mindre. Ett gem som flyter sjunker direkt när man droppar i diskmedel." },
    { id: "yta-05", delomrade: "ytspanning", typ: "flerval", niva: 1, fraga: "Vad är kapillärverkan?",
      alternativ: ["Att vätska klättrar uppåt i smala rör, springor och fibrer", "Att vatten blir till is", "Att vatten rinner nedåt", "Att vatten blir till ånga"], svar: 0,
      forklaring: "Vattnet dras till rörets väggar och drar med sig resten av vattnet uppåt." },
    { id: "yta-06", delomrade: "ytspanning", typ: "flerval", niva: 2, fraga: "Var har kapillärverkan betydelse? Välj alla som stämmer.",
      alternativ: ["Växter suger upp vatten från rötterna", "Hushållspapper suger upp spill", "Fukt kryper upp i husväggar", "Is flyter på vatten"], svar: [0, 1, 2],
      forklaring: "Att is flyter beror på densitet, inte på kapillärverkan." },
    { id: "yta-07", delomrade: "ytspanning", typ: "santfalskt", niva: 3, fraga: "Ju smalare ett rör är, desto högre klättrar vattnet i det.", svar: true,
      forklaring: "Därför fungerar de supersmå rören i växter och fibrerna i papper så bra." },
    { id: "yta-08", delomrade: "ytspanning", typ: "fritext", niva: 3, fraga: "Förklara vad ytspänning är och ge ett exempel.",
      modellsvar: "Vattenmolekylerna drar i varandra. Vid ytan dras de inåt och åt sidorna, så ytan blir som en tunn spänd hinna. Därför kan till exempel en skräddare gå på vattnet.",
      nyckelord: ["drar|dras|attraherar", "hinna|spänd", "skräddare|gem|droppe|droppar|nål"],
      forklaring: "Förklara orsaken (molekylerna drar i varandra) och visa sedan vad som händer (ett exempel)." },
    { id: "yta-09", delomrade: "ytspanning", typ: "fritext", niva: 3, fraga: "Förklara vad kapillärverkan är och ge en konsekvens av det.",
      modellsvar: "Kapillärverkan betyder att vatten kan klättra uppåt i smala rör, springor och fibrer, eftersom vattnet dras till väggarna. En konsekvens är att växter kan suga upp vatten från rötterna. En annan är att fukt kan krypa upp i husväggar.",
      nyckelord: ["smal|smala|tunn|fibrer|springor", "uppåt|klättrar|kryper|stiger", "växt|papper|fukt|vägg|sockerbit|veke"],
      forklaring: "En konsekvens kan vara bra (växter får vatten) eller dålig (fuktskador i hus)." }
  ]
});
