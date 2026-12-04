registreraAmne({
  id: "fysik/ellara",
  amne: "Fysik",
  titel: "Ellära",
  provdatum: "2026-12-11",
  kallor: [
    "Lärarens checklista \"Till provet ska du kunna …\"",
    "Lärarens genomgångar (tavlan): atomen, ström, spänning, resistans, ledare, kopplingar, Ohms lag, elsäkerhet",
    "Lärarens ordlista – ellära",
    "Instuderingsfrågor med svar (E-nivå)",
    "Fysikboken (Liber) kap. 3 Elektricitet, s. 38–71",
    "Allmän kunskap (Lgr22 åk 7–9)"
  ],
  delomraden: [
    // ------------------------------------------------------------------
    {
      id: "laddning",
      titel: "Atomen och elektrisk laddning",
      sammanfattning: "En atom har partiklar med olika laddning. Lika laddningar stöter bort varandra, olika laddningar dras till varandra.",
      innehall: [
        { typ: "text", text: "All materia är uppbyggd av mycket små byggstenar som kallas **atomer**. I en atom finns partiklar med olika **elektrisk laddning**. Det är där all elektricitet börjar!" },
        { typ: "bild-svg", svg: '<svg viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="12"><g fill="none" stroke="currentColor" stroke-opacity=".45" stroke-dasharray="4 4"><circle cx="100" cy="100" r="45"/><circle cx="100" cy="100" r="82"/></g><g stroke-width="1.5"><circle cx="93" cy="93" r="9" fill="var(--bad-soft)" stroke="var(--bad)"/><circle cx="107" cy="93" r="9" fill="var(--surface-2)" stroke="currentColor"/><circle cx="93" cy="107" r="9" fill="var(--surface-2)" stroke="currentColor"/><circle cx="107" cy="107" r="9" fill="var(--bad-soft)" stroke="var(--bad)"/></g><g fill="var(--bad)" font-weight="700" text-anchor="middle"><text x="93" y="97">+</text><text x="107" y="111">+</text></g><g fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.5"><circle cx="145" cy="100" r="7"/><circle cx="100" cy="18" r="7"/></g><g fill="var(--accent)" font-weight="700" text-anchor="middle"><text x="145" y="104">−</text><text x="100" y="22">−</text></g><text x="100" y="134" text-anchor="middle" font-size="10" fill="currentColor">atomkärna</text><g stroke-width="1.5"><circle cx="215" cy="50" r="9" fill="var(--bad-soft)" stroke="var(--bad)"/><circle cx="215" cy="85" r="9" fill="var(--surface-2)" stroke="currentColor"/><circle cx="215" cy="120" r="7" fill="var(--accent-soft)" stroke="var(--accent)"/></g><g fill="currentColor"><text x="232" y="54"><tspan font-weight="700">Proton (p)</tspan>: +1, i kärnan</text><text x="232" y="89"><tspan font-weight="700">Neutron (n)</tspan>: 0, i kärnan</text><text x="232" y="124"><tspan font-weight="700">Elektron (e⁻)</tspan>: −1, runt kärnan</text><text x="215" y="165" font-size="11" fill-opacity=".8">2 protoner + 2 elektroner</text><text x="215" y="181" font-size="11" fill-opacity=".8">= atomen är neutral (oladdad)</text></g></svg>', bildtext: "En atom. Protoner (+) och neutroner (0) sitter i atomkärnan. Elektronerna (−) rör sig runt kärnan." },
        { typ: "tabell", rubriker: ["Partikel", "Laddning", "Var finns den?"], rader: [
          ["Proton (p)", "+1 (positiv)", "I atomkärnan"],
          ["Neutron (n)", "0 (ingen laddning)", "I atomkärnan"],
          ["Elektron (e⁻)", "−1 (negativ)", "Runt atomkärnan"]
        ] },
        { typ: "faktaruta", rubrik: "Minnesknep", text: "**P**roton = **P**lus. **N**eutron = **N**eutral. Då blir elektronen minus." },
        { typ: "text", text: "En atom har **lika många protoner som elektroner**. Plus och minus tar ut varandra, så atomen är **elektriskt neutral**. Elektronerna sitter längst ut och kan ibland flytta sig från ett föremål till ett annat. Då blir föremålen laddade." },
        { typ: "faktaruta", rubrik: "Kom ihåg!", text: "Partiklar med **lika** laddning **stöter bort** varandra = de **repellerar**. (+ och +, eller − och −) Partiklar med **olika** laddning **dras till** varandra = de **attraherar**. (+ och −)" },
        { typ: "text", text: "**Statisk elektricitet** (även kallat **gnidningselektricitet**) uppstår när man gnider saker mot varandra, till exempel när du kammar eller borstar håret. Elektroner flyttar sig från håret till borsten. Borsten och håret får olika laddning och dras till varandra. Hårstråna har alla samma laddning och stöter bort varandra – därför står håret rakt ut! Ibland knastrar det och man kan se små gnistor." },
        { typ: "text", text: "**Åska** är också statisk elektricitet, fast i jättestor skala. I ett åskmoln byggs det upp en stor skillnad i laddning mellan molnet och marken. Naturen vill **jämna ut** skillnaden. När skillnaden blir tillräckligt stor far elektroner från molnet ner till marken – en **blixt**." },
        { typ: "lista", rubrik: "Så skyddar du dig vid åska", punkter: [
          "En blixt tar alltid den **kortaste vägen** ner till marken.",
          "Var därför **inte den högsta punkten** – undvik öppna fält, toppen av berg och att bada.",
          "Ställ dig inte under ett ensamt högt träd.",
          "**Inne i en bil** är en säker plats."
        ] }
      ],
      nyckelbegrepp: [
        { ord: "Atom", forklaring: "Byggsten som all materia är uppbyggd av. Består av protoner, neutroner och elektroner." },
        { ord: "Proton", forklaring: "Partikel i atomkärnan med positiv laddning (+1)." },
        { ord: "Neutron", forklaring: "Partikel i atomkärnan utan laddning (0)." },
        { ord: "Elektron", forklaring: "Partikel med negativ laddning (−1) som rör sig runt atomkärnan." },
        { ord: "Repellera", forklaring: "Stöta bort varandra. Händer med lika laddningar." },
        { ord: "Attrahera", forklaring: "Dras till varandra. Händer med olika laddningar." },
        { ord: "Statisk elektricitet", forklaring: "Samma sak som gnidningselektricitet, t.ex. när man kammar sig." }
      ]
    },
    // ------------------------------------------------------------------
    {
      id: "begrepp",
      titel: "Ström, spänning och resistans",
      sammanfattning: "Ström är elektroner som rör sig, spänning driver dem framåt och resistans (motstånd) bromsar dem.",
      innehall: [
        { typ: "text", text: "Tre ord är superviktiga i ellära: **ström**, **spänning** och **resistans**. De hör ihop, och du ska kunna förklara alla tre och deras enheter." },
        { typ: "tabell", rubriker: ["Begrepp", "Vad är det?", "Enhet", "Bokstav i formler"], rader: [
          ["Ström", "Elektroner som rör sig", "ampere (A)", "I"],
          ["Spänning", "Skillnaden i laddning mellan två ställen. Den kraft som driver elektronerna framåt.", "volt (V)", "U"],
          ["Resistans", "Motstånd – något som hindrar elektronerna (strömmen)", "ohm (Ω)", "R"]
        ] },
        { typ: "faktaruta", rubrik: "Minnesknep för enheterna", text: "**S**pänning – **V**olt: tänk på batteriet som det står \"1,5 V\" på. **Ström** – **A**mpere: strömmen \"**A**rbetar\" i sladden. **R**esistans – **Ohm** (Ω): Ω ser ut som en liten hästsko som står i vägen." },
        { typ: "text", text: "**Spänning:** Ett batteri har två **poler**, en **pluspol** (+) och en **minuspol** (−). Vid minuspolen finns ett **överskott** av elektroner och vid pluspolen ett **underskott**. Den här skillnaden i laddning är **spänningen**. Ju större skillnaden är, desto högre är spänningen." },
        { typ: "text", text: "**Ström:** När man kopplar ihop polerna med en sladd vill naturen jämna ut skillnaden. Elektronerna börjar röra sig genom sladden – det är **elektrisk ström**. **Utan spänning – ingen ström!**" },
        { typ: "text", text: "**Resistans:** Det kan bli trångt för elektronerna när de ska ta sig igenom en tråd. Det kallas **motstånd** eller **resistans**. Motstånd i en krets gör att det går **mindre ström**." },
        { typ: "faktaruta", rubrik: "Tänk dig en vattenslang", text: "**Spänningen** är trycket som pressar vattnet framåt. **Strömmen** är hur mycket vatten som flödar. **Resistansen** är som att klämma ihop slangen – då kommer det mindre vatten." },
        { typ: "lista", rubrik: "Ohms lag – spänning, ström och resistans hör ihop", punkter: [
          "Ju **högre spänning**, desto **mer ström**.",
          "Ju **högre resistans** (motstånd), desto **mindre ström**.",
          "Det kan man räkna på med **Ohms lag: U = R · I** (spänningen = resistansen · strömmen).",
          "Ohms lag är uppkallad efter den tyske forskaren **Georg Ohm**."
        ] },
        { typ: "text", text: "**Exempel:** En lampa har resistansen 5 Ω och strömmen är 2 A. Då är spänningen U = R · I = 5 · 2 = **10 V**." },
        { typ: "text", text: "En **resistor** är en liten komponent som man kopplar in för att **öka motståndet** och **minska strömmen**, så att till exempel en lampa inte går sönder. En resistor gör strömmen svagare i **hela kretsen**, inte bara efter resistorn." },
        { typ: "tabell", rubriker: ["Fast resistor", "Variabel resistor"], rader: [
          ["Har alltid samma resistans – går inte att ändra.", "Resistansen går att ändra, t.ex. genom att vrida på en knapp."],
          ["", "Exempel: volymknapp, dimmer för lampor, skjut- och vridresistorer."]
        ] }
      ],
      nyckelbegrepp: [
        { ord: "Ström", forklaring: "Elektroner som rör sig. Mäts i ampere (A)." },
        { ord: "Spänning", forklaring: "Skillnaden i laddning mellan två ställen, den kraft som får elektronerna att röra sig. Mäts i volt (V)." },
        { ord: "Resistans", forklaring: "Motstånd – något som hindrar elektronerna (strömmen). Mäts i ohm (Ω)." },
        { ord: "Ampere (A)", forklaring: "Enheten för ström." },
        { ord: "Volt (V)", forklaring: "Enheten för spänning." },
        { ord: "Ohm (Ω)", forklaring: "Enheten för resistans." },
        { ord: "Ohms lag", forklaring: "U = R · I. Spänningen är resistansen gånger strömmen." },
        { ord: "Resistor", forklaring: "Komponent som ökar motståndet och minskar strömmen i en krets. Kan vara fast eller variabel." }
      ]
    },
    // ------------------------------------------------------------------
    {
      id: "ledare",
      titel: "Ledare, isolatorer och resistans i en tråd",
      sammanfattning: "Ledare (t.ex. metaller) leder ström bra, isolatorer (plast, glas, gummi, keramik) gör det inte. En tråds resistans beror på längd, tjocklek och material.",
      innehall: [
        { typ: "tabell", rubriker: ["", "Ledare", "Isolator"], rader: [
          ["Vad betyder det?", "Ett ämne som leder ström **bra**", "Ett ämne som leder ström **dåligt** eller inte alls"],
          ["Exempel", "Alla metaller, speciellt **koppar (Cu)**. Även järn, aluminium, silver, guld.", "Plast, glas, gummi, keramik"]
        ] },
        { typ: "text", text: "**Metaller** är bra ledare eftersom en del av elektronerna i metallen kan röra sig fritt mellan atomerna. I en isolator sitter elektronerna fast och kan inte flytta sig." },
        { typ: "faktaruta", rubrik: "Titta på en sladd", text: "Inuti en sladd finns **koppar** – den leder strömmen. Runt om sitter **plast** – den isolerar, så att du inte får ström i dig när du tar i sladden. En sladd behöver alltså **både** en ledare och en isolator!" },
        { typ: "text", text: "Resistansen i en tråd (en ledare) beror på **tre saker**:" },
        { typ: "tabell", rubriker: ["Det beror på …", "Så här påverkar det resistansen", "Varför?"], rader: [
          ["1. Trådens **längd**", "**Längre** tråd → **högre** resistans", "Elektronerna måste ta sig en längre trång väg."],
          ["2. Trådens **tjocklek**", "**Tunnare** tråd → **högre** resistans", "Det blir trängre för elektronerna. En tjock tråd är som en bred motorväg."],
          ["3. Vilket **material** tråden är gjord av", "Vissa material har mycket högre resistans än andra", "Koppar har låg resistans – därför finns det i sladdar."]
        ] },
        { typ: "faktaruta", rubrik: "Kom ihåg!", text: "**Lång** och **tunn** tråd = **hög** resistans. **Kort** och **tjock** tråd = **låg** resistans." },
        { typ: "text", text: "**Så fungerar en gammal glödlampa:** Inuti lampan finns en mycket **tunn metalltråd**, **glödtråden**. Den har hög resistans. När strömmen går genom tråden blir den extremt varm, ungefär **2 500 grader**. Metallen blir så het att den **glöder** och skickar ut ljus. Glaskulan är fylld med en speciell gas i stället för luft, så att tråden inte brinner upp." }
      ],
      nyckelbegrepp: [
        { ord: "Ledare", forklaring: "Ett ämne som leder ström bra, t.ex. alla metaller." },
        { ord: "Isolator", forklaring: "Ett ämne som leder ström dåligt eller inte alls, t.ex. plast, glas, gummi och keramik." },
        { ord: "Koppar (Cu)", forklaring: "Den metall som är vanligast i sladdar. Leder ström mycket bra." },
        { ord: "Glödtråd", forklaring: "Den tunna metalltråden i en glödlampa som blir så varm att den lyser." }
      ]
    },
    // ------------------------------------------------------------------
    {
      id: "kretsar",
      titel: "Elektriska kretsar och kopplingsscheman",
      sammanfattning: "Strömmen går bara i en sluten krets. Ett kopplingsschema visar kretsen med enkla symboler.",
      innehall: [
        { typ: "text", text: "När en lampa och ett batteri är kopplade till varandra med två sladdar har vi en **elektrisk krets**." },
        { typ: "faktaruta", rubrik: "Sluten krets", text: "En **sluten krets** betyder att sladdarna sitter ihop i en **hel ring utan avbrott** – från batteriet, genom till exempel en lampa, och tillbaka till batteriet igen. Bara då kan strömmen gå runt och lampan lyser. Finns det ett avbrott någonstans är kretsen **bruten** och lampan släcks." },
        { typ: "text", text: "Vill man kunna tända och släcka lampan kopplar man in en **strömbrytare**. Den öppnar och stänger kretsen." },
        { typ: "text", text: "Att rita av alla saker precis som de ser ut tar lång tid. Därför ritar man ett **kopplingsschema**. Det visar hur en strömkrets ska kopplas upp, där sakerna (**komponenterna**) visas som enkla **symboler**." },
        { typ: "bild-svg", svg: '<svg viewBox="0 0 360 210" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="14"><g fill="currentColor" font-weight="700"><text x="16" y="29">Batteri</text><text x="16" y="71">Lampa</text><text x="16" y="113">Strömbrytare</text><text x="16" y="155">Resistor</text><text x="16" y="197">Ledning (sladd)</text></g><g stroke="currentColor" stroke-width="2" fill="none"><path d="M180 24 H245 M245 8 V40"/><path d="M257 24 H320"/><path d="M180 66 H243 M273 66 H320"/><circle cx="258" cy="66" r="15"/><path d="M247.5 55.5 L268.5 76.5 M268.5 55.5 L247.5 76.5"/><path d="M180 108 H240 L272 92 M282 108 H320"/><path d="M180 150 H238 M282 150 H320"/><rect x="238" y="142" width="44" height="16"/><path d="M180 192 H320"/></g><path d="M257 16 V32" stroke="currentColor" stroke-width="4"/><g fill="currentColor"><circle cx="240" cy="108" r="3"/><circle cx="282" cy="108" r="3"/></g><g fill="currentColor" font-size="13" text-anchor="middle"><text x="239" y="13">+</text><text x="265" y="13">−</text></g></svg>', bildtext: "Symbolerna du ska kunna. På batteriet är det långa strecket pluspolen (+) och det korta, tjocka strecket minuspolen (−)." },
        { typ: "bild-svg", svg: '<svg viewBox="0 0 300 180" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="13"><g stroke="currentColor" stroke-width="2" fill="none"><path d="M144 30 H40 V140 H135 M165 140 H260 V30 H156"/><path d="M144 14 V46"/><circle cx="150" cy="140" r="15"/><path d="M139.5 129.5 L160.5 150.5 M160.5 129.5 L139.5 150.5"/></g><path d="M156 22 V38" stroke="currentColor" stroke-width="4"/><g fill="var(--accent)"><path d="M100 24 L88 30 L100 36Z"/><path d="M34 80 L40 92 L46 80Z"/><path d="M200 134 L212 140 L200 146Z"/><path d="M254 92 L260 80 L266 92Z"/></g><g fill="currentColor" text-anchor="middle"><text x="138" y="12">+</text><text x="164" y="12">−</text><text x="150" y="174" fill="var(--accent)" font-weight="700">Strömmen går från + till −</text></g></svg>', bildtext: "Ett kopplingsschema med ett batteri och en lampa i en sluten krets. Pilarna visar strömmens riktning." },
        { typ: "faktaruta", rubrik: "Strömmens riktning", text: "Man har bestämt att **strömmen går från + till −** (så ritar vi pilarna). Det bestämde man långt innan man kände till elektronerna. Elektronerna själva rör sig faktiskt åt andra hållet, från − till +. På provet räcker det oftast att kunna att strömmen går från + till −." },
        { typ: "lista", rubrik: "Så ritar du ett bra kopplingsschema", punkter: [
          "Använd **linjal** och rita sladdarna som **raka streck** med **räta hörn**.",
          "Använd rätt **symboler** – rita inte en riktig lampa, utan en ring med ett kryss.",
          "Kolla att kretsen är **sluten**: följ sladden med fingret från + och se att du kommer tillbaka till −.",
          "Skriv gärna ut + och − vid batteriet."
        ] }
      ],
      nyckelbegrepp: [
        { ord: "Elektrisk krets", forklaring: "En strömkälla (t.ex. batteri) och t.ex. en lampa som är ihopkopplade med sladdar." },
        { ord: "Sluten krets", forklaring: "En krets utan avbrott, så att strömmen kan gå runt hela vägen. Då lyser lampan." },
        { ord: "Kopplingsschema", forklaring: "Visar hur en strömkrets ska kopplas upp, där komponenterna visas som symboler." },
        { ord: "Strömbrytare", forklaring: "Öppnar och stänger kretsen, så att man kan tända och släcka." },
        { ord: "Pol", forklaring: "Ändarna på ett batteri: pluspol (+) och minuspol (−)." }
      ]
    },
    // ------------------------------------------------------------------
    {
      id: "koppling",
      titel: "Seriekoppling och parallellkoppling",
      sammanfattning: "Seriekopplat = efter varandra i en enda slinga. Parallellkopplat = bredvid varandra i egna grenar.",
      innehall: [
        { typ: "text", text: "Lampor (och batterier) kan kopplas på två sätt: i **serie** eller **parallellt**." },
        { typ: "bild-svg", svg: '<svg viewBox="0 0 400 215" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="13"><g stroke="currentColor" stroke-width="2" fill="none"><path d="M94 30 H30 V150 H58 M82 150 H118 M142 150 H170 V30 H106"/><path d="M94 14 V46"/><circle cx="70" cy="150" r="12"/><circle cx="130" cy="150" r="12"/><path d="M61.5 141.5 L78.5 158.5 M78.5 141.5 L61.5 158.5 M121.5 141.5 L138.5 158.5 M138.5 141.5 L121.5 158.5"/><path d="M304 30 H240 V160 H298 M322 160 H380 V30 H316"/><path d="M240 100 H298 M322 100 H380"/><path d="M304 14 V46"/><circle cx="310" cy="100" r="12"/><circle cx="310" cy="160" r="12"/><path d="M301.5 91.5 L318.5 108.5 M318.5 91.5 L301.5 108.5 M301.5 151.5 L318.5 168.5 M318.5 151.5 L301.5 168.5"/></g><g stroke="currentColor" stroke-width="4"><path d="M106 22 V38"/><path d="M316 22 V38"/></g><g fill="var(--accent)"><circle cx="240" cy="100" r="3.5"/><circle cx="380" cy="100" r="3.5"/></g><g fill="currentColor" text-anchor="middle"><text x="100" y="190" font-weight="700">Seriekoppling</text><text x="100" y="207" font-size="11" fill-opacity=".8">en enda slinga</text><text x="310" y="190" font-weight="700">Parallellkoppling</text><text x="310" y="207" font-size="11" fill-opacity=".8">varje lampa har en egen gren</text></g></svg>', bildtext: "Två lampor seriekopplade (till vänster) och parallellkopplade (till höger)." },
        { typ: "tabell", rubriker: ["", "Seriekopplade lampor", "Parallellkopplade lampor"], rader: [
          ["Hur sitter de?", "Efter varandra i en enda slinga", "Bredvid varandra, var och en i sin egen gren"],
          ["Om en lampa går sönder eller skruvas ur …", "… slocknar **alla** lamporna (kretsen bryts)", "… lyser de **andra** lamporna vidare"],
          ["Hur starkt lyser de?", "Svagare ju fler lampor man kopplar in", "Varje lampa lyser lika starkt som om den satt ensam"],
          ["Exempel", "Vissa gamla julgransbelysningar", "Lamporna i ett hus"]
        ] },
        { typ: "faktaruta", rubrik: "Kom ihåg!", text: "**Serie** = som en **kö** – alla står efter varandra. Om en går sönder stannar hela kön. **Parallellt** = som **filer på en motorväg** – stängs en fil kan bilarna i de andra filerna köra vidare." },
        { typ: "text", text: "**Batterier** kan också kopplas i serie eller parallellt:" },
        { typ: "tabell", rubriker: ["", "Seriekopplade batterier", "Parallellkopplade batterier"], rader: [
          ["Spänningen", "Blir **högre** (spänningarna läggs ihop, t.ex. 1,5 V + 1,5 V = 3 V)", "Blir **samma** som för ett batteri"],
          ["Vad händer med lampan?", "Mer ström → lampan lyser **starkare**", "Lampan lyser med **samma styrka**, men **dubbelt så länge**"]
        ] },
        { typ: "text", text: "Man kan också blanda: koppla några lampor i serie och några parallellt i samma krets." }
      ],
      nyckelbegrepp: [
        { ord: "Seriekoppling", forklaring: "Komponenterna är kopplade efter varandra. Går en lampa sönder slocknar även de andra." },
        { ord: "Parallellkoppling", forklaring: "Komponenterna sitter i egna grenar bredvid varandra. En lampa kan gå sönder utan att de andra slocknar." }
      ]
    },
    // ------------------------------------------------------------------
    {
      id: "sakerhet",
      titel: "Elsäkerhet i hemmet",
      sammanfattning: "Kortslutning ger farligt mycket ström. Säkringar, jordfelsbrytare, jordning och klenspänning skyddar oss.",
      innehall: [
        { typ: "faktaruta", rubrik: "Strömmen tar alltid den lättaste vägen", text: "Strömmen väljer den väg där det är **minst motstånd**. Det är bra att komma ihåg när man ska förstå kortslutning – och varför ström kan gå genom kroppen." },
        { typ: "text", text: "**Kortslutning:** Om pluspolen och minuspolen kopplas ihop **utan något motstånd** emellan blir det nästan **noll resistans**. Då går det **jättemycket ström** – det är **farligt**! Sladdarna kan bli så varma att det börjar brinna." },
        { typ: "text", text: "Man kan också kortsluta en lampa. Om man kopplar en sladd förbi en lampa tar strömmen den lättare vägen genom sladden. Den lampan slocknar." },
        { typ: "tabell", rubriker: ["Skydd", "Vad gör det?"], rader: [
          ["**Säkring** (= propp)", "Alla hem har säkringar. De **stänger av strömmen** om det kommer in **för mycket ström**, t.ex. vid kortslutning eller när för många apparater är på samtidigt. Det skyddar mot brand."],
          ["**Jordfelsbrytare**", "Ytterligare ett skydd som finns i många hem. Den **bryter strömmen blixtsnabbt** om något är fel, t.ex. om ström läcker ut den \"fel\" vägen genom en människa ner i jorden."],
          ["**Jordning**", "Apparater med metallhölje (t.ex. spis, tvättmaskin) är **jordade**: de är kopplade till jorden via en extra ledning och ett jordat uttag. Om något går sönder leds strömmen ner i jorden i stället för **genom din kropp**."],
          ["**Klenspänning**", "Så **låg spänning** att den **inte är skadlig**. Används i leksaker, t.ex. elektriska bilbanor, och i batterier."]
        ] },
        { typ: "faktaruta", rubrik: "Strömmen kan ta vägen genom kroppen", text: "Vår kropp innehåller mycket vatten och kan leda ström. Spänningen i ett vanligt eluttag (230 V) kan vara **livsfarlig**. Därför: stoppa aldrig något i ett eluttag, använd aldrig trasiga sladdar och håll el borta från vatten." },
        { typ: "lista", rubrik: "Så kan du svara på provet", punkter: [
          "**Varför har vi säkringar (proppar)?** De skyddar oss genom att stänga av strömmen om det kommer in för mycket ström i bostaden. Annars kan det bli olyckor eller brand.",
          "**Vad är kortslutning?** När plus- och minuspolen kopplas ihop utan motstånd. Då går det jättemycket ström, och det är farligt."
        ] }
      ],
      nyckelbegrepp: [
        { ord: "Kortslutning", forklaring: "Pluspol och minuspol kopplas ihop utan motstånd. Då går det jättemycket ström – farligt!" },
        { ord: "Säkring (propp)", forklaring: "Stänger av strömmen om det kommer in för mycket ström. Finns i alla hem." },
        { ord: "Jordfelsbrytare", forklaring: "Ett extra säkerhetsskydd i hemmet som bryter strömmen blixtsnabbt om något är fel." },
        { ord: "Jordning", forklaring: "Apparaten är kopplad till jorden, så att felaktig ström leds ner i marken i stället för genom kroppen." },
        { ord: "Klenspänning", forklaring: "Så låg spänning att den inte är skadlig. Används t.ex. i leksaker som elektriska bilbanor." }
      ]
    },
    // ------------------------------------------------------------------
    {
      id: "energi",
      titel: "Elektrisk energi och batterier",
      sammanfattning: "Elektrisk energi är lätt att transportera och omvandla, men svår att lagra.",
      innehall: [
        { typ: "text", text: "**Elektrisk energi** är en av flera **energiformer**. I Sverige får vi elenergi från **vattenkraftverk** längs älvarna i norra Sverige, **vindkraftverk**, **kärnkraftverk** och **solceller**. Elenergin transporteras till våra hem genom **elnätet**." },
        { typ: "tabell", rubriker: ["Fördelar", "Nackdelar"], rader: [
          ["**Lätt att transportera** genom ledningar", "**Svår att lagra** – det mesta används direkt"],
          ["**Lätt att omvandla** till många andra energiformer", "En del av energin försvinner som värme på vägen"]
        ] },
        { typ: "lista", rubrik: "Elektrisk energi omvandlas till …", punkter: [
          "**ljus och ljud** i en TV",
          "**rörelseenergi** i en tvättmaskin",
          "**värmeenergi** i en vattenkokare",
          "**kyla** i en frys (den flyttar bort värmen)"
        ] },
        { typ: "text", text: "Elektrisk energi kan lagras i **batterier**, och då som **kemisk energi**. Det finns **engångsbatterier** och **laddningsbara batterier**. Ett batteri som går att ladda upp igen kallas **ackumulator**." },
        { typ: "faktaruta", rubrik: "Lämna in batterierna!", text: "Vissa små **knappcellsbatterier** (i t.ex. klockor, tårtljus och hörapparater) kan innehålla **kvicksilver**, ett av de farligaste miljögifterna. Därför ska batterier och elprylar **lämnas in** på återvinningen och aldrig slängas i soporna." }
      ],
      nyckelbegrepp: [
        { ord: "Elektrisk energi", forklaring: "En energiform. Lätt att transportera och omvandla, men svår att lagra." },
        { ord: "Ackumulator", forklaring: "Ett batteri som går att ladda upp igen." },
        { ord: "Kemisk energi", forklaring: "Energiformen som elenergin lagras som i ett batteri." }
      ]
    }
  ],

  fragor: [
    // ---------------- laddning ----------------
    { id: "lad-01", delomrade: "laddning", typ: "para-ihop", niva: 1, fraga: "Para ihop partikeln med dess laddning.",
      par: [["Proton", "Positiv (+1)"], ["Neutron", "Ingen laddning (0)"], ["Elektron", "Negativ (−1)"]],
      forklaring: "Proton = plus, neutron = neutral. Då är elektronen minus." },
    { id: "lad-02", delomrade: "laddning", typ: "flerval", niva: 1, fraga: "Vilka partiklar finns i atomkärnan?",
      alternativ: ["Protoner och neutroner", "Protoner och elektroner", "Bara elektroner", "Neutroner och elektroner"], svar: 0,
      forklaring: "Kärnan består av protoner och neutroner. Elektronerna rör sig runt kärnan." },
    { id: "lad-03", delomrade: "laddning", typ: "flerval", niva: 1, fraga: "Vad händer om två partiklar med samma laddning förs mot varandra?",
      alternativ: ["De stöter bort varandra (repellerar)", "De dras till varandra (attraherar)", "De blir neutrala", "Ingenting händer"], svar: 0,
      forklaring: "Lika laddning (+ och +, eller − och −) stöter bort varandra. Det kallas att de repellerar." },
    { id: "lad-04", delomrade: "laddning", typ: "fyll-i", niva: 1, fraga: "Partiklar med olika laddning dras till varandra. Ett annat ord för det är att de ___.",
      godkanda_svar: ["attraherar", "attraherar varandra", "attrahera"],
      forklaring: "Attrahera = dras till. Repellera = stöta bort. Olika laddningar (+ och −) attraherar." },
    { id: "lad-05", delomrade: "laddning", typ: "santfalskt", niva: 1, fraga: "En vanlig atom är elektriskt neutral eftersom den har lika många protoner som elektroner.", svar: true,
      forklaring: "Lika många plus (protoner) som minus (elektroner) tar ut varandra. Neutronerna har ingen laddning alls." },
    { id: "lad-06", delomrade: "laddning", typ: "flerval", niva: 2, fraga: "En ballong med negativ laddning hålls nära en annan ballong med negativ laddning. Vad händer?",
      alternativ: ["De stöter bort varandra", "De dras till varandra", "Båda blir positiva", "De smälter ihop"], svar: 0,
      forklaring: "Båda är minusladdade – samma laddning – så de repellerar (stöter bort) varandra." },
    { id: "lad-07", delomrade: "laddning", typ: "flerval", niva: 2, fraga: "Varför står håret rakt ut ibland när man borstar det?",
      alternativ: ["Hårstråna får samma laddning och stöter bort varandra", "Hårstråna får olika laddning och dras till varandra", "Borsten gör håret blött", "Håret blir magnetiskt av metall"], svar: 0,
      forklaring: "Det är statisk elektricitet (gnidningselektricitet). Alla hårstrån får samma laddning, och lika laddningar stöter bort varandra." },
    { id: "lad-08", delomrade: "laddning", typ: "fyll-i", niva: 1, fraga: "Ett annat ord för gnidningselektricitet är ___ elektricitet.",
      godkanda_svar: ["statisk"],
      forklaring: "Statisk elektricitet uppstår när man gnider saker mot varandra, t.ex. när man kammar sig eller drar av sig en tröja." },
    { id: "lad-09", delomrade: "laddning", typ: "flerval", niva: 2, fraga: "Var är det säkrast att vara när det åskar?",
      alternativ: ["Inne i en bil", "Under ett ensamt högt träd", "Mitt på en öppen fotbollsplan", "Ute och bada i sjön"], svar: 0,
      forklaring: "En blixt tar kortaste vägen till marken, så man ska inte vara den högsta punkten. En bil är en säker plats." },
    { id: "lad-10", delomrade: "laddning", typ: "ordning", niva: 3, fraga: "Sätt stegen i rätt ordning: hur uppstår en blixt?",
      alternativ: ["Det byggs upp laddning i åskmolnet", "Skillnaden i laddning mellan molnet och marken blir väldigt stor", "Elektroner far från molnet ner till marken – en blixt", "Skillnaden i laddning har jämnats ut"],
      forklaring: "Naturen vill alltid jämna ut skillnader i laddning. När skillnaden blir tillräckligt stor jämnas den ut med en blixt." },
    { id: "lad-11", delomrade: "laddning", typ: "fritext", niva: 3, fraga: "Beskriv hur en atom är uppbyggd och vilka laddningar delarna har.",
      modellsvar: "I mitten finns atomkärnan. Där finns protonerna, som är positivt laddade (+1), och neutronerna, som saknar laddning (0). Runt kärnan rör sig elektronerna, som är negativt laddade (−1).",
      nyckelord: ["kärna|atomkärna", "proton", "neutron", "elektron", "positiv|plus|+", "negativ|minus|−"],
      forklaring: "På provet ska du kunna rita en atom också. Rita en kärna med p+ och n och elektroner e⁻ runt omkring, och skriv namn och laddning vid varje del." },
    { id: "lad-12", delomrade: "laddning", typ: "fritext", niva: 3, fraga: "Förklara hur partiklar med lika och olika laddning påverkar varandra. Ge ett exempel.",
      modellsvar: "Partiklar med lika laddning stöter bort varandra, de repellerar. Partiklar med olika laddning dras till varandra, de attraherar. Exempel: två elektroner stöter bort varandra, men en proton och en elektron dras till varandra.",
      nyckelord: ["lika", "stöter bort|repellerar", "olika", "dras till|attraherar"],
      forklaring: "Ett fullständigt svar tar upp båda fallen – lika och olika laddning – och gärna orden repellera och attrahera." },

    // ---------------- begrepp ----------------
    { id: "beg-01", delomrade: "begrepp", typ: "para-ihop", niva: 1, fraga: "Para ihop begreppet med dess enhet.",
      par: [["Ström", "ampere (A)"], ["Spänning", "volt (V)"], ["Resistans", "ohm (Ω)"]],
      forklaring: "Det här kommer garanterat på provet! Batterier är märkta i volt, t.ex. 1,5 V." },
    { id: "beg-02", delomrade: "begrepp", typ: "flerval", niva: 1, fraga: "Vad är elektrisk ström?",
      alternativ: ["Elektroner som rör sig", "Protoner som står still", "Skillnaden i laddning mellan två poler", "Motståndet i en sladd"], svar: 0,
      forklaring: "Ström = elektroner som rör sig. Skillnaden i laddning är spänningen, och motståndet är resistansen." },
    { id: "beg-03", delomrade: "begrepp", typ: "flerval", niva: 1, fraga: "Vad är spänning?",
      alternativ: ["Skillnaden i laddning mellan två ställen – den kraft som driver elektronerna framåt", "Elektroner som rör sig", "Ett motstånd i kretsen", "En sorts batteri"], svar: 0,
      forklaring: "Spänningen är drivkraften. Ju större skillnad i laddning mellan polerna, desto högre spänning." },
    { id: "beg-04", delomrade: "begrepp", typ: "fyll-i", niva: 1, fraga: "Ett annat ord för motstånd är ___.",
      godkanda_svar: ["resistans"],
      forklaring: "Motstånd och resistans betyder samma sak – något som hindrar elektronerna. Resistans mäts i ohm (Ω)." },
    { id: "beg-05", delomrade: "begrepp", typ: "fyll-i", niva: 1, fraga: "Ström mäts i enheten ___.",
      godkanda_svar: ["ampere", "A"],
      forklaring: "Ström mäts i ampere (A). Spänning i volt (V) och resistans i ohm (Ω)." },
    { id: "beg-06", delomrade: "begrepp", typ: "santfalskt", niva: 2, fraga: "Ju högre resistans det är i en krets, desto mer ström går det.", svar: false,
      forklaring: "Tvärtom! Resistans är motstånd. Mer motstånd ger mindre ström. Högre spänning ger däremot mer ström." },
    { id: "beg-07", delomrade: "begrepp", typ: "santfalskt", niva: 2, fraga: "Utan spänning blir det ingen ström.", svar: true,
      forklaring: "Spänningen är drivkraften till strömmen. Utan skillnad i laddning finns det inget som får elektronerna att röra sig." },
    { id: "beg-08", delomrade: "begrepp", typ: "flerval", niva: 2, fraga: "Vid vilken pol på ett batteri finns det ett överskott av elektroner?",
      alternativ: ["Minuspolen", "Pluspolen", "Båda polerna lika mycket", "Ingen av polerna"], svar: 0,
      forklaring: "Elektroner är negativa, så överskottet finns vid minuspolen. Vid pluspolen är det underskott. Den skillnaden är spänningen." },
    { id: "beg-09", delomrade: "begrepp", typ: "fyll-i", niva: 2, fraga: "Ohms lag: U = R · I. En lampa har resistansen 6 Ω och strömmen är 2 A. Spänningen är ___ V.",
      godkanda_svar: ["12", "12 V", "12V"],
      forklaring: "U = R · I = 6 · 2 = 12 V. U står för spänning, R för resistans och I för ström." },
    { id: "beg-10", delomrade: "begrepp", typ: "para-ihop", niva: 2, fraga: "I Ohms lag U = R · I – vad står bokstäverna för?",
      par: [["U", "Spänning"], ["R", "Resistans"], ["I", "Ström"]],
      forklaring: "R = Resistans är lätt. U och I får man lära sig utantill: U = spänning, I = ström." },
    { id: "beg-11", delomrade: "begrepp", typ: "flerval", niva: 2, fraga: "Vad är skillnaden mellan en fast och en variabel resistor?",
      alternativ: ["En fast resistor har alltid samma resistans, en variabel går att ändra", "En fast resistor sitter fast i väggen, en variabel kan flyttas", "En variabel resistor har ingen resistans alls", "Det finns ingen skillnad"], svar: 0,
      forklaring: "En variabel resistor kan man ändra, t.ex. genom att vrida på en knapp – som en volymknapp eller en dimmer." },
    { id: "beg-12", delomrade: "begrepp", typ: "fyll-i", niva: 3, fraga: "Ett batteri på 9 V kopplas till en resistor på 3 Ω. Strömmen blir ___ A.",
      godkanda_svar: ["3", "3 A", "3A"],
      forklaring: "U = R · I, alltså 9 = 3 · I. Vilket tal gånger 3 blir 9? Jo 3. Strömmen är 3 A. (Man kan också räkna I = U / R = 9 / 3.)" },
    { id: "beg-13", delomrade: "begrepp", typ: "fritext", niva: 3, fraga: "Förklara begreppen ström, spänning och resistans. Skriv också deras enheter.",
      modellsvar: "Ström är elektroner som rör sig och mäts i ampere (A). Spänning är skillnaden i laddning mellan två ställen, den kraft som driver elektronerna framåt. Den mäts i volt (V). Resistans är motstånd, något som hindrar elektronerna, och mäts i ohm (Ω).",
      nyckelord: ["elektroner", "rör sig", "ampere", "skillnad|kraft|driver", "volt", "motstånd|hindrar", "ohm"],
      forklaring: "Detta är en typisk provfråga. Ta med alla tre begreppen OCH alla tre enheterna." },
    { id: "beg-14", delomrade: "begrepp", typ: "flerval", niva: 2, fraga: "Varför kopplar man ibland in en resistor i en krets med en lampa?",
      alternativ: ["För att minska strömmen så att lampan inte går sönder", "För att öka strömmen så att lampan lyser starkare", "För att ladda batteriet", "För att göra kretsen sluten"], svar: 0,
      forklaring: "En resistor ökar motståndet och minskar strömmen i hela kretsen. Det skyddar lampan." },

    // ---------------- ledare ----------------
    { id: "led-01", delomrade: "ledare", typ: "flerval", niva: 1, fraga: "Vad kallas ett ämne som leder ström bra?",
      alternativ: ["Ledare", "Isolator", "Resistor", "Säkring"], svar: 0,
      forklaring: "Ledare leder ström bra, t.ex. alla metaller. Isolatorer leder ström dåligt eller inte alls." },
    { id: "led-02", delomrade: "ledare", typ: "flerval", niva: 1, fraga: "Vilka av dessa är isolatorer? Välj alla som stämmer.",
      alternativ: ["Plast", "Koppar", "Glas", "Gummi", "Järn", "Keramik"], svar: [0, 2, 3, 5],
      forklaring: "Plast, glas, gummi och keramik är isolatorer. Koppar och järn är metaller – och alla metaller är ledare." },
    { id: "led-03", delomrade: "ledare", typ: "fyll-i", niva: 1, fraga: "Den metall som är vanligast i sladdar är ___.",
      godkanda_svar: ["koppar", "Cu"],
      forklaring: "Koppar (Cu) leder ström mycket bra och har låg resistans. Därför finns det inuti nästan alla sladdar." },
    { id: "led-04", delomrade: "ledare", typ: "santfalskt", niva: 1, fraga: "Alla metaller är bra ledare.", svar: true,
      forklaring: "Ja! I metaller kan en del elektroner röra sig fritt, så strömmen kommer lätt fram." },
    { id: "led-05", delomrade: "ledare", typ: "flerval", niva: 2, fraga: "Varför är plast runt kopparn i en sladd?",
      alternativ: ["Plasten är en isolator och skyddar oss från att få ström i oss", "Plasten leder strömmen snabbare", "Plasten gör att sladden får högre spänning", "Plasten är bara till för att sladden ska få färg"], svar: 0,
      forklaring: "Kopparn leder strömmen, och plasten isolerar. En sladd behöver både en ledare och en isolator." },
    { id: "led-06", delomrade: "ledare", typ: "flerval", niva: 1, fraga: "Resistansen i en tråd beror på tre saker. Vilka? Välj alla som stämmer.",
      alternativ: ["Trådens längd", "Trådens tjocklek", "Vilket material tråden är gjord av", "Trådens färg", "Vilken tid på dygnet det är"], svar: [0, 1, 2],
      forklaring: "Längd, tjocklek och material. Kom ihåg alla tre – det är en vanlig provfråga!" },
    { id: "led-07", delomrade: "ledare", typ: "santfalskt", niva: 2, fraga: "En tunnare tråd har lägre resistans än en tjock tråd av samma material och längd.", svar: false,
      forklaring: "Tvärtom! I en tunn tråd blir det trängre för elektronerna, så resistansen blir högre." },
    { id: "led-08", delomrade: "ledare", typ: "flerval", niva: 2, fraga: "Vad händer med resistansen om man gör en koppartråd längre?",
      alternativ: ["Den blir högre", "Den blir lägre", "Den blir oförändrad", "Den blir noll"], svar: 0,
      forklaring: "Längre tråd = längre väg för elektronerna = högre resistans." },
    { id: "led-09", delomrade: "ledare", typ: "ordning", niva: 3, fraga: "Ordna koppartrådarna från lägst till högst resistans.",
      alternativ: ["Kort och tjock tråd", "Lång och tjock tråd", "Lång och tunn tråd"],
      forklaring: "Kort och tjock = lägst resistans. Lång gör resistansen högre, och tunn gör den ännu högre." },
    { id: "led-10", delomrade: "ledare", typ: "ordning", niva: 2, fraga: "Sätt stegen i rätt ordning: varför lyser en gammal glödlampa?",
      alternativ: ["Ström går genom den tunna glödtråden", "Glödtråden blir extremt varm, ungefär 2 500 grader", "Den heta metallen glöder och skickar ut ljus"],
      forklaring: "Glödtråden är tunn och har hög resistans, så den blir väldigt varm. Glaskulan är fylld med en speciell gas så att tråden inte brinner upp." },
    { id: "led-11", delomrade: "ledare", typ: "fritext", niva: 3, fraga: "Redogör för begreppen ledare och isolator och ge exempel på båda.",
      modellsvar: "En ledare är ett ämne som leder ström bra, till exempel alla metaller som koppar och järn. En isolator är ett ämne som leder ström dåligt eller inte alls, till exempel plast, glas, gummi och keramik.",
      nyckelord: ["leder ström bra|leder bra", "metall|koppar|järn|aluminium", "dåligt|inte alls|leder inte", "plast|glas|gummi|keramik"],
      forklaring: "Glöm inte exemplen – frågan ber om både förklaring och exempel." },
    { id: "led-12", delomrade: "ledare", typ: "fritext", niva: 3, fraga: "Beskriv hur resistansen i en tråd ändras beroende på trådens längd, tjocklek och material.",
      modellsvar: "Ju längre tråden är, desto högre resistans. Ju tunnare tråden är, desto högre resistans, eftersom det blir trängre för elektronerna. Resistansen beror också på materialet – koppar har till exempel låg resistans.",
      nyckelord: ["längre|lång", "tunnare|tunn|tjock", "material|koppar", "högre|större|mer"],
      forklaring: "Skriv om alla tre sakerna och vilket håll resistansen ändras åt. Lång och tunn = hög resistans." },

    // ---------------- kretsar ----------------
    { id: "kre-01", delomrade: "kretsar", typ: "flerval", niva: 1, fraga: "Vad är en sluten krets?",
      alternativ: ["En krets där sladdarna sitter ihop i en hel ring utan avbrott", "En krets som är inlåst i en låda", "En krets där strömbrytaren är öppen", "En krets utan batteri"], svar: 0,
      forklaring: "I en sluten krets kan strömmen gå hela vägen från batteriet, genom t.ex. lampan, och tillbaka. Då lyser lampan." },
    { id: "kre-02", delomrade: "kretsar", typ: "santfalskt", niva: 1, fraga: "Lampan lyser bara om kretsen är sluten.", svar: true,
      forklaring: "Finns det ett avbrott någonstans kan strömmen inte gå runt, och lampan släcks." },
    { id: "kre-03", delomrade: "kretsar", typ: "para-ihop", niva: 1, fraga: "Para ihop komponenten med hur symbolen ser ut i ett kopplingsschema.",
      par: [["Lampa", "En ring med ett kryss i"], ["Batteri", "Ett långt och ett kort streck"], ["Resistor", "En rektangel"], ["Strömbrytare", "Ett streck som står snett uppåt, som en öppen grind"], ["Ledning (sladd)", "Ett rakt streck"]],
      forklaring: "Titta på bilden med symbolerna i lektionen och öva på att rita dem själv – det kommer på provet." },
    { id: "kre-04", delomrade: "kretsar", typ: "flerval", niva: 1, fraga: "Vad är ett kopplingsschema?",
      alternativ: ["En förenklad bild av en strömkrets där komponenterna visas som symboler", "Ett schema över när man ska ladda batterier", "En lista över alla elapparater i ett hus", "En exakt teckning av hur lampan ser ut"], svar: 0,
      forklaring: "Man ritar enkla symboler i stället för riktiga bilder. Det går snabbare och alla förstår det." },
    { id: "kre-05", delomrade: "kretsar", typ: "flerval", niva: 2, fraga: "Batterisymbolen har ett långt och ett kort streck. Vilket streck är pluspolen?",
      alternativ: ["Det långa strecket", "Det korta strecket", "Båda", "Ingen av dem"], svar: 0,
      forklaring: "Långt streck = plus (+). Kort, tjockare streck = minus (−). Tips: ett plustecken har ett streck mer än ett minustecken – plus är \"större\"." },
    { id: "kre-06", delomrade: "kretsar", typ: "fyll-i", niva: 1, fraga: "Den komponent man använder för att tända och släcka en lampa heter ___.",
      godkanda_svar: ["strömbrytare", "strömbrytaren", "brytare"],
      forklaring: "En strömbrytare öppnar och stänger kretsen. Öppen = avbrott = släckt. Stängd = sluten krets = tänd." },
    { id: "kre-07", delomrade: "kretsar", typ: "flerval", niva: 1, fraga: "Åt vilket håll har man bestämt att strömmen går i en krets?",
      alternativ: ["Från + till −", "Från − till +", "Åt båda hållen samtidigt", "Det beror på lampan"], svar: 0,
      forklaring: "Strömmen går från + till − (det är så läraren ritar pilarna). Kul fakta: själva elektronerna rör sig faktiskt åt andra hållet." },
    { id: "kre-08", delomrade: "kretsar", typ: "flerval", niva: 2, fraga: "Liam kopplar ett batteri till en lampa, men lampan lyser inte. Vad kan vara fel? Välj alla som stämmer.",
      alternativ: ["En sladd har lossnat så att kretsen inte är sluten", "Strömbrytaren är öppen", "Lampan är trasig", "Sladdarna är gjorda av koppar"], svar: [0, 1, 2],
      forklaring: "Alla avbrott gör att strömmen inte kan gå runt. Koppar är däremot en bra ledare, så det är inget fel." },
    { id: "kre-09", delomrade: "kretsar", typ: "santfalskt", niva: 2, fraga: "I ett kopplingsschema ritar man en lampa så likt en riktig lampa som möjligt.", svar: false,
      forklaring: "Nej, man använder symboler. En lampa ritas som en ring med ett kryss i." },
    { id: "kre-10", delomrade: "kretsar", typ: "fritext", niva: 3, fraga: "Beskriv hur du ritar ett kopplingsschema med ett batteri, en strömbrytare och en lampa.",
      modellsvar: "Jag ritar batterisymbolen (ett långt streck för plus och ett kort för minus), strömbrytarsymbolen och lampsymbolen (en ring med ett kryss). Sedan drar jag raka ledningar mellan dem med linjal så att det blir en sluten krets, en hel ring utan avbrott.",
      nyckelord: ["batteri", "strömbrytare", "lampa", "symbol|kryss|ring|streck", "sluten|ring|avbrott|hel"],
      forklaring: "På provet ska du rita själv. Öva på papper: batteri, strömbrytare och lampa i en fyrkantig ring, med raka streck och räta hörn." },

    // ---------------- koppling ----------------
    { id: "kop-01", delomrade: "koppling", typ: "flerval", niva: 1, fraga: "Två lampor är seriekopplade. Den ena går sönder. Vad händer med den andra?",
      alternativ: ["Den slocknar också", "Den lyser starkare", "Den lyser precis som förut", "Den börjar blinka"], svar: 0,
      forklaring: "I en seriekoppling finns bara en väg för strömmen. Går en lampa sönder bryts hela kretsen." },
    { id: "kop-02", delomrade: "koppling", typ: "flerval", niva: 1, fraga: "Två lampor är parallellkopplade. Den ena skruvas ur. Vad händer med den andra?",
      alternativ: ["Den lyser vidare", "Den slocknar också", "Den går sönder", "Batteriet tar slut direkt"], svar: 0,
      forklaring: "Parallellkopplade lampor sitter i egna grenar. Strömmen kan fortfarande gå genom den andra grenen." },
    { id: "kop-03", delomrade: "koppling", typ: "para-ihop", niva: 2, fraga: "Para ihop beskrivningen med rätt sorts koppling.",
      par: [["Lamporna sitter efter varandra i en enda slinga", "Seriekoppling"], ["Varje lampa har sin egen gren", "Parallellkoppling"], ["Går en lampa sönder slocknar alla", "Seriekoppling"], ["En lampa kan gå sönder utan att de andra slocknar", "Parallellkoppling"]],
      forklaring: "Serie = som en kö. Parallellt = som filer på en motorväg." },
    { id: "kop-04", delomrade: "koppling", typ: "santfalskt", niva: 2, fraga: "Lamporna i ett vanligt hus är parallellkopplade.", svar: true,
      forklaring: "Tur det! Annars skulle alla lampor i huset slockna när en enda glödlampa gick sönder." },
    { id: "kop-05", delomrade: "koppling", typ: "flerval", niva: 2, fraga: "Man seriekopplar två batterier till en lampa. Vad händer?",
      alternativ: ["Spänningen blir högre och lampan lyser starkare", "Spänningen blir samma och lampan lyser dubbelt så länge", "Lampan slocknar", "Spänningen blir lägre"], svar: 0,
      forklaring: "Seriekopplade batterier: spänningarna läggs ihop. Högre spänning → mer ström → lampan lyser starkare." },
    { id: "kop-06", delomrade: "koppling", typ: "flerval", niva: 2, fraga: "Man parallellkopplar två batterier till en lampa. Vad händer?",
      alternativ: ["Lampan lyser med samma styrka, men dubbelt så länge", "Lampan lyser dubbelt så starkt", "Lampan går sönder", "Lampan lyser svagare"], svar: 0,
      forklaring: "Parallellkopplade batterier: spänningen blir samma som för ett batteri. Men det finns dubbelt så mycket energi att ta av." },
    { id: "kop-07", delomrade: "koppling", typ: "fyll-i", niva: 2, fraga: "Två batterier på 1,5 V seriekopplas. Den totala spänningen blir ___ V.",
      godkanda_svar: ["3", "3 V", "3V", "3,0"],
      forklaring: "I serie läggs spänningarna ihop: 1,5 + 1,5 = 3 V." },
    { id: "kop-08", delomrade: "koppling", typ: "ordning", niva: 3, fraga: "Samma batteri används hela tiden. Ordna från starkast till svagast ljus i varje lampa.",
      alternativ: ["En ensam lampa", "Två seriekopplade lampor", "Tre seriekopplade lampor"],
      forklaring: "Ju fler lampor i serie, desto mer motstånd i kretsen. Då går det mindre ström och varje lampa lyser svagare." },
    { id: "kop-09", delomrade: "koppling", typ: "santfalskt", niva: 3, fraga: "Två parallellkopplade lampor lyser lika starkt som en ensam lampa kopplad till samma batteri.", svar: true,
      forklaring: "I en parallellkoppling får varje lampa hela batteriets spänning. Därför lyser varje lampa lika starkt (men batteriet tar slut fortare)." },
    { id: "kop-10", delomrade: "koppling", typ: "fritext", niva: 3, fraga: "Förklara skillnaden mellan seriekoppling och parallellkoppling av lampor.",
      modellsvar: "Seriekopplade lampor sitter efter varandra i en enda slinga. Om en lampa går sönder slocknar även de andra, eftersom kretsen bryts. Parallellkopplade lampor sitter i egna grenar bredvid varandra. Om en lampa går sönder lyser de andra vidare.",
      nyckelord: ["efter varandra|i rad|en slinga|en väg", "slocknar", "grenar|bredvid|egen väg|flera vägar", "lyser vidare|fortsätter lysa|inte slocknar|slocknar inte"],
      forklaring: "Beskriv både HUR de sitter och VAD som händer om en lampa går sönder. Rita gärna ett kopplingsschema också!" },

    // ---------------- sakerhet ----------------
    { id: "sak-01", delomrade: "sakerhet", typ: "flerval", niva: 1, fraga: "Vad är kortslutning?",
      alternativ: ["När pluspol och minuspol kopplas ihop utan något motstånd", "När en sladd är för kort", "När strömbrytaren är avslagen", "När batteriet är urladdat"], svar: 0,
      forklaring: "Utan motstånd går det jättemycket ström. Det är farligt – sladdarna kan bli så varma att det börjar brinna." },
    { id: "sak-02", delomrade: "sakerhet", typ: "flerval", niva: 1, fraga: "Varför har vi säkringar (proppar) i husen?",
      alternativ: ["De stänger av strömmen om det kommer in för mycket ström", "De gör så att lamporna lyser starkare", "De sparar el när ingen är hemma", "De laddar batterier"], svar: 0,
      forklaring: "Säkringar skyddar mot olyckor och brand genom att bryta strömmen när det går för mycket ström, t.ex. vid kortslutning." },
    { id: "sak-03", delomrade: "sakerhet", typ: "fyll-i", niva: 1, fraga: "Ett annat ord för säkring är ___.",
      godkanda_svar: ["propp", "proppar"],
      forklaring: "Säkring och propp betyder samma sak. När man säger att \"proppen gick\" har säkringen brutit strömmen." },
    { id: "sak-04", delomrade: "sakerhet", typ: "flerval", niva: 1, fraga: "Vad betyder klenspänning?",
      alternativ: ["Så låg spänning att den inte är skadlig", "Spänningen i ett vanligt eluttag", "En spänning som är livsfarlig", "Spänningen i en blixt"], svar: 0,
      forklaring: "Klenspänning används i t.ex. leksaker som elektriska bilbanor, eftersom den är ofarlig." },
    { id: "sak-05", delomrade: "sakerhet", typ: "para-ihop", niva: 2, fraga: "Para ihop skyddet med vad det gör.",
      par: [["Säkring", "Stänger av strömmen om det kommer in för mycket ström"], ["Jordfelsbrytare", "Ett extra skydd som bryter strömmen blixtsnabbt om något är fel"], ["Jordning", "Leder felaktig ström ner i jorden i stället för genom kroppen"], ["Klenspänning", "Så låg spänning att den inte är skadlig"]],
      forklaring: "Alla fyra står på checklistan inför provet. Läs tabellen i lektionen igen om du blandar ihop dem." },
    { id: "sak-06", delomrade: "sakerhet", typ: "santfalskt", niva: 2, fraga: "Strömmen tar alltid den lättaste vägen, alltså den med minst motstånd.", svar: true,
      forklaring: "Därför slocknar en lampa om man kopplar en sladd förbi den – strömmen väljer sladden, som har mycket mindre resistans." },
    { id: "sak-07", delomrade: "sakerhet", typ: "flerval", niva: 2, fraga: "Vid kortslutning går det jättemycket ström. Varför?",
      alternativ: ["Det finns nästan inget motstånd (resistans) i kretsen", "Spänningen blir plötsligt mycket lägre", "Sladdarna blir isolatorer", "Elektronerna står still"], svar: 0,
      forklaring: "Ju mindre motstånd, desto mer ström. Med nästan noll motstånd blir strömmen väldigt stor." },
    { id: "sak-08", delomrade: "sakerhet", typ: "flerval", niva: 2, fraga: "Vilka av dessa leksaker är det rimligt drivs med klenspänning? Välj alla som stämmer.",
      alternativ: ["En elektrisk bilbana", "En fjärrstyrd bil med batterier", "En ficklampa", "En spis"], svar: [0, 1, 2],
      forklaring: "Leksaker och små prylar med batterier har låg, ofarlig spänning. En spis kopplas till elnätet med hög spänning." },
    { id: "sak-09", delomrade: "sakerhet", typ: "santfalskt", niva: 1, fraga: "Ström kan ta vägen genom kroppen, och spänningen i ett vanligt eluttag kan vara livsfarlig.", svar: true,
      forklaring: "Kroppen innehåller mycket vatten och kan leda ström. Därför ska man aldrig stoppa något i ett eluttag eller använda trasiga sladdar." },
    { id: "sak-10", delomrade: "sakerhet", typ: "ordning", niva: 3, fraga: "Sätt stegen i rätt ordning: vad händer vid en kortslutning i huset?",
      alternativ: ["Plus- och minussidan kommer i kontakt med varandra utan motstånd", "Resistansen blir nästan noll", "Det går jättemycket ström", "Säkringen bryter strömmen"],
      forklaring: "Säkringen är sista steget – den räddar huset från brand genom att stänga av strömmen." },
    { id: "sak-11", delomrade: "sakerhet", typ: "fritext", niva: 3, fraga: "Berätta om elsäkerhet i hemmet. Förklara vad säkringar, jordfelsbrytare, klenspänning och jordning är.",
      modellsvar: "Säkringar (proppar) stänger av strömmen om det kommer in för mycket ström, t.ex. vid kortslutning, så att det inte börjar brinna. En jordfelsbrytare är ett extra skydd som bryter strömmen blixtsnabbt om något är fel, t.ex. om ström går genom en människa. Jordning betyder att apparater är kopplade till jorden så att felaktig ström leds ner i marken i stället för genom kroppen. Klenspänning är så låg spänning att den inte är farlig, och den används i t.ex. leksaker.",
      nyckelord: ["säkring|propp", "för mycket ström", "jordfelsbrytare", "bryter|stänger av", "jordning|jordad|jorden", "klenspänning", "låg|ofarlig|inte skadlig|inte farlig"],
      forklaring: "Ta upp alla fyra orden på checklistan. Ett exempel till varje gör svaret ännu bättre." },

    // ---------------- energi ----------------
    { id: "ene-01", delomrade: "energi", typ: "flerval", niva: 1, fraga: "Vad är en fördel med elektrisk energi?",
      alternativ: ["Den är lätt att transportera och omvandla till andra energiformer", "Den är lätt att lagra i stora mängder", "Den försvinner aldrig som värme", "Den kan bara användas till lampor"], svar: 0,
      forklaring: "El kan skickas långa sträckor i elnätet och omvandlas till ljus, ljud, värme och rörelse." },
    { id: "ene-02", delomrade: "energi", typ: "santfalskt", niva: 1, fraga: "Elektrisk energi är lätt att lagra.", svar: false,
      forklaring: "Nej, det är en nackdel med el: den är svår att lagra. Det mesta används direkt. Lite kan lagras i batterier som kemisk energi." },
    { id: "ene-03", delomrade: "energi", typ: "fyll-i", niva: 1, fraga: "Ett batteri som går att ladda upp igen kallas ___.",
      godkanda_svar: ["ackumulator", "en ackumulator"],
      forklaring: "Ackumulator = laddningsbart batteri. Engångsbatterier kan inte laddas igen." },
    { id: "ene-04", delomrade: "energi", typ: "para-ihop", niva: 2, fraga: "Vad omvandlas den elektriska energin till i apparaten?",
      par: [["Vattenkokare", "Värmeenergi"], ["Tvättmaskin", "Rörelseenergi"], ["TV", "Ljus och ljud"]],
      forklaring: "Elektrisk energi är lätt att omvandla – det är just därför vi använder el till så mycket." },
    { id: "ene-05", delomrade: "energi", typ: "flerval", niva: 2, fraga: "Varför ska man lämna in gamla batterier på återvinningen?",
      alternativ: ["Vissa batterier innehåller farliga miljögifter, t.ex. kvicksilver", "Batterier kan inte brinna", "Det är förbjudet att ha batterier hemma", "De blir nya av sig själva"], svar: 0,
      forklaring: "Kvicksilver i t.ex. knappcellsbatterier är ett av de farligaste miljögifterna. Batterier ska aldrig slängas i soporna." },
    { id: "ene-06", delomrade: "energi", typ: "fritext", niva: 3, fraga: "Nämn en fördel och en nackdel med elektrisk energi.",
      modellsvar: "En fördel är att elektrisk energi är lätt att transportera och lätt att omvandla till många andra energiformer. En nackdel är att den är svår att lagra.",
      nyckelord: ["omvandla|transportera", "lagra"],
      forklaring: "Det här är instuderingsfråga 21. Fördel: lätt att omvandla. Nackdel: svår att lagra." },
    { id: "ene-07", delomrade: "energi", typ: "flerval", niva: 1, fraga: "I vilken form lagras energin i ett batteri?",
      alternativ: ["Kemisk energi", "Lägesenergi", "Strålningsenergi", "Kärnenergi"], svar: 0,
      forklaring: "I batteriet lagras energin som kemisk energi. När man använder batteriet omvandlas den till elektrisk energi." },
    { id: "ene-08", delomrade: "energi", typ: "ordning", niva: 2, fraga: "Sätt stegen i rätt ordning: hur kommer elen från en älv i norra Sverige till lampan hemma?",
      alternativ: ["Vattnet forsar genom vattenkraftverket", "Vattnets rörelseenergi omvandlas till elektrisk energi", "Elenergin transporteras i elnätet", "I lampan omvandlas elenergin till ljus"],
      forklaring: "Energin byter form flera gånger på vägen: rörelseenergi → elektrisk energi → ljus (och lite värme)." }
  ]
});
