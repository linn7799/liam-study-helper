registreraAmne({
  id: "so/levnadsregler",
  amne: "SO",
  titel: "Levnadsregler och klimat",
  provdatum: "2026-12-04",
  kallor: [
    "Lärarens provbeskrivning: Moral/Levnadsregler (Re) och Klimat/Levnadsvillkor (Ge), prov v.49",
    "Liams rutnät: Religionsöversikt levnadsregler",
    "Allmän kunskap (Lgr22 religion och geografi åk 7–9)"
  ],
  delomraden: [
    // ------------------------------------------------------------------
    {
      id: "oversikt",
      titel: "De fem världsreligionerna",
      sammanfattning: "Vad religion betyder för människor, och grundare, symboler, skrifter och utbredning för de fem stora religionerna.",
      innehall: [
        { typ: "text", text: "En **religion** är en tro på något heligt, ofta en eller flera gudar, med berättelser, ritualer och **levnadsregler**. En **livsåskådning** är ett större ord: det är ens syn på livet och världen, och den kan vara religiös eller inte, till exempel **humanism**." },
        { typ: "lista", rubrik: "Vad kan religion betyda för människor?", punkter: [
          "**Mening**: svar på stora frågor som ”Varför finns jag?” och ”Vad händer när vi dör?”",
          "**Gemenskap**: man träffas, firar högtider och hjälper varandra.",
          "**Identitet**: religionen blir en del av vem man är och var man hör hemma.",
          "**Förståelse av omvärlden**: hur världen blev till, och vad som är rätt och fel."
        ] },
        { typ: "tabell", rubriker: ["", "Grundare / viktig person", "Gud", "Helig skrift", "Symbol"], rader: [
          ["**Judendom**", "**Abraham** (stamfar) och **Mose**", "En Gud", "**Tanakh**, viktigast är **Toran**", "Davidsstjärnan"],
          ["**Kristendom**", "**Jesus**", "En Gud (Fadern, Sonen och Anden)", "**Bibeln**", "Korset"],
          ["**Islam**", "Profeten **Muhammed**", "En Gud, **Allah**", "**Koranen**", "Halvmånen och stjärnan"],
          ["**Hinduism**", "**Ingen grundare**", "Många gudar, som ofta ses som delar av en gudomlig kraft, **Brahman**", "**Veda**-skrifterna", "Om (ॐ)"],
          ["**Buddhism**", "**Siddharta Gautama**, kallad **Buddha**", "Ingen skapargud", "**Tripitaka** (Buddhas lära)", "Dharmahjulet (lärans hjul)"]
        ] },
        { typ: "tabell", rubriker: ["", "Uppkomst", "Var finns de flesta i dag?"], rader: [
          ["**Judendom**", "Mellanöstern, för ca **3 500 år** sedan", "**Israel** och **USA**. Ca 15 miljoner."],
          ["**Kristendom**", "Mellanöstern (dagens Israel/Palestina), för ca **2 000 år** sedan", "**Hela världen**: Europa, Nord- och Sydamerika, Afrika. Störst, ca 2,4 miljarder."],
          ["**Islam**", "Arabiska halvön (**Mecka**), på **600-talet** e.Kr.", "**Mellanöstern, Nordafrika** och **Asien**. Flest muslimer bor i **Indonesien**. Ca 2 miljarder."],
          ["**Hinduism**", "**Indien**, för mer än **3 500 år** sedan", "**Indien** och **Nepal**. Ca 1,2 miljarder."],
          ["**Buddhism**", "Norra **Indien**/Nepal, för ca **2 500 år** sedan", "**Öst- och Sydostasien**: Kina, Japan, Thailand, Myanmar, Sri Lanka. Ca 500 miljoner."]
        ] },
        { typ: "faktaruta", rubrik: "Två familjer av religioner", text: "**Judendom, kristendom och islam** kallas **abrahamitiska religioner**. De tror på **en Gud** (**monoteism**), räknar **Abraham** som stamfar och tror att människan lever **ett liv** och sedan döms av Gud. **Hinduism och buddhism** kommer från **Indien**. De tror på **återfödelse** och **karma**: man föds många gånger, och ens handlingar påverkar nästa liv." },
        { typ: "lista", rubrik: "Hur spred sig religionerna?", punkter: [
          "**Kristendomen** spreds av apostlar som **Paulus**, sedan genom **romarriket** (statsreligion år 380) och senare genom **missionärer** och européernas kolonier.",
          "**Islam** spreds snabbt genom **erövringar** och **handel**, från Arabien till Nordafrika, Spanien och Asien.",
          "**Buddhismen** spreds av **munkar** och längs **handelsvägar** som Sidenvägen, till Kina, Japan och Sydostasien.",
          "**Judendomen**: många judar tvingades lämna sitt land (judarna spreds i **diaspora**), därför finns judar i många länder.",
          "**Hinduismen** har mest stannat i Indien, men indier som flyttat har tagit den med sig."
        ] },
        { typ: "tabell", rubriker: ["Religion", "Huvudinriktningar"], rader: [
          ["Kristendom", "**Katolska** kyrkan, **ortodoxa** kyrkan och **protestantiska** kyrkor (Svenska kyrkan är **luthersk**, alltså protestantisk)"],
          ["Islam", "**Sunni** (de flesta) och **shia**"],
          ["Judendom", "**Ortodox**, **konservativ** och **reformjudendom** (liberal)"],
          ["Buddhism", "**Theravada** (Sydostasien) och **mahayana** (Kina, Japan), där tibetansk buddhism ingår"]
        ] }
      ],
      nyckelbegrepp: [
        { ord: "Livsåskådning", forklaring: "Ens syn på livet och världen. Kan vara religiös eller icke-religiös." },
        { ord: "Monoteism", forklaring: "Tro på en enda Gud, som i judendom, kristendom och islam." },
        { ord: "Polyteism", forklaring: "Tro på många gudar." },
        { ord: "Abrahamitiska religioner", forklaring: "Judendom, kristendom och islam, som alla räknar Abraham som stamfar." },
        { ord: "Huvudinriktning", forklaring: "En stor gren inom en religion, till exempel katoliker och protestanter inom kristendomen." },
        { ord: "Diaspora", forklaring: "När ett folk lever utspritt i många länder, långt från sitt ursprungsland." }
      ]
    },
    // ------------------------------------------------------------------
    {
      id: "judendom-kristendom",
      titel: "Judendom och kristendom: tio budorden",
      sammanfattning: "Tio budorden, Torans bud, kärleksbudet och gyllene regeln.",
      innehall: [
        { typ: "text", text: "Enligt Bibeln ledde **Mose** israeliterna ut ur slaveriet i **Egypten**. På berget **Sinai** fick han **tio budorden** av Gud, skrivna på två stentavlor. Budorden finns i Toran, och därför är de viktiga både för **judar** och för **kristna**." },
        { typ: "lista", rubrik: "Tio budorden (så räknar Svenska kyrkan)", punkter: [
          "**1.** Du ska inte ha andra gudar vid sidan av mig.",
          "**2.** Du ska inte missbruka Guds namn.",
          "**3.** Tänk på att hålla **sabbatsdagen** (vilodagen) helig.",
          "**4.** Visa aktning för din **far och din mor**.",
          "**5.** Du ska inte **dräpa** (döda).",
          "**6.** Du ska inte begå **äktenskapsbrott** (vara otrogen).",
          "**7.** Du ska inte **stjäla**.",
          "**8.** Du ska inte **vittna falskt** mot din nästa (ljuga om andra).",
          "**9.** Du ska inte ha **begär** till din nästas **hus**.",
          "**10.** Du ska inte ha **begär** till din nästas hustru eller något annat som tillhör din nästa."
        ] },
        { typ: "faktaruta", rubrik: "Kom ihåg-knep", text: "**Bud 1–3** handlar om förhållandet till **Gud**. **Bud 4–10** handlar om förhållandet till **andra människor**. Gå uppifrån och ner: **Gud → Guds namn → Guds dag → föräldrar → liv → äktenskap → saker → sanning → avund**. ”Begär” betyder att man vill ha något som tillhör någon annan, alltså **avund**." },
        { typ: "text", text: "Olika grupper **numrerar** buden lite olika. Judar räknar ”Jag är Herren din Gud” som första budet, och vissa kyrkor har ett eget bud mot att göra bilder av Gud. **Innehållet är ändå nästan detsamma.**" },
        { typ: "lista", rubrik: "Judendomens levnadsregler", punkter: [
          "Toran innehåller hela **613 bud** (på hebreiska **mitzvot**). Tio budorden är de mest kända.",
          "**Sabbaten**: vilodag från fredag kväll till lördag kväll. Man arbetar inte och umgås med familjen.",
          "**Koscher** mat: till exempel inget fläsk, och man blandar inte kött och mjölk.",
          "Att hjälpa fattiga och göra rättvisa (**tzedaka**).",
          "Judendomen fokuserar mycket på att leva **rätt i det här livet**: hur man handlar är viktigare än vad man tror."
        ] },
        { typ: "lista", rubrik: "Kristendomens levnadsregler", punkter: [
          "Kristna följer också **tio budorden**, men vilodagen är **söndag**, eftersom Jesus uppstod på en söndag.",
          "Jesus sammanfattade alla bud i **det dubbla kärleksbudet**: ”Du ska **älska Gud** av hela ditt hjärta, och du ska **älska din nästa som dig själv**.”",
          "**Gyllene regeln**: ”Allt vad ni vill att människorna ska göra för er ska ni också göra för dem.”",
          "I **bergspredikan** säger Jesus att man ska **älska sina fiender** och **förlåta**.",
          "Liknelsen om **den barmhärtige samariern** visar att ”din nästa” är **alla** människor som behöver hjälp."
        ] },
        { typ: "faktaruta", rubrik: "Skillnad att kunna", text: "Många kristna, särskilt **protestanter** som Svenska kyrkan, tror att man inte kan förtjäna himlen genom att följa regler. Man räddas genom **tron på Jesus** och Guds **nåd** (förlåtelse). Goda handlingar ska komma av **kärlek**, inte av rädsla för straff." }
      ],
      nyckelbegrepp: [
        { ord: "Tio budorden", forklaring: "Tio regler som Mose enligt Bibeln fick av Gud på berget Sinai." },
        { ord: "Toran", forklaring: "De fem Moseböckerna, den viktigaste delen av judarnas heliga skrift." },
        { ord: "Mitzvot", forklaring: "Buden i Toran. Det finns 613 stycken." },
        { ord: "Sabbat", forklaring: "Judarnas vilodag, från fredag kväll till lördag kväll." },
        { ord: "Koscher", forklaring: "Mat som är tillåten enligt judiska regler." },
        { ord: "Dubbla kärleksbudet", forklaring: "Jesus sammanfattning: älska Gud, och älska din nästa som dig själv." },
        { ord: "Gyllene regeln", forklaring: "Behandla andra så som du själv vill bli behandlad." },
        { ord: "Nåd", forklaring: "Att få förlåtelse fast man inte har förtjänat den." }
      ]
    },
    // ------------------------------------------------------------------
    {
      id: "islam",
      titel: "Islam: de fem pelarna",
      sammanfattning: "Islams fem pelare, sharia och vad som är halal och haram.",
      innehall: [
        { typ: "text", text: "**Islam** betyder **underkastelse**, att lyda Guds vilja. En **muslim** är ”en som underkastar sig Gud”. Muslimer tror att **Allah** (arabiska för Gud) gav sina ord till profeten **Muhammed** genom ängeln **Gabriel**. Orden skrevs ner i **Koranen**. Muhammed räknas som den **siste profeten**. Abraham, Mose och Jesus räknas också som profeter." },
        { typ: "tabell", rubriker: ["Pelare", "Vad betyder den?"], rader: [
          ["1. **Trosbekännelsen** (shahada)", "”Det finns ingen gud utom Gud, och Muhammed är hans sändebud.”"],
          ["2. **Bönen** (salat)", "Be **fem gånger om dagen**, vänd mot **Mecka**."],
          ["3. **Allmosan** (zakat)", "Ge en del av sina pengar (ca **2,5 procent** av det man sparat) till **fattiga**."],
          ["4. **Fastan** (sawm)", "Under månaden **ramadan** äter och dricker man inte från **gryning till solnedgång**."],
          ["5. **Vallfärden** (hajj)", "Resa till **Mecka** minst **en gång i livet**, om man har råd och är frisk."]
        ] },
        { typ: "faktaruta", rubrik: "Se upp!", text: "Den femte pelaren är **vallfärd** (en helig resa), inte ”välfärd”. Orden är lika men betyder helt olika saker!" },
        { typ: "text", text: "Pelarna kallas så för att de **bär upp** livet som muslim, som pelare bär upp ett hus. Fler regler finns i **sharia**, som betyder ”vägen”. Sharia bygger på **Koranen** och på **sunna**, alltså hur Muhammed levde och vad han sa." },
        { typ: "lista", rubrik: "Fler levnadsregler i islam", punkter: [
          "**Halal** betyder tillåtet och **haram** betyder förbjudet.",
          "Man äter inte **fläsk** och dricker inte **alkohol**.",
          "Man ska vara ärlig, hjälpa fattiga, visa respekt för föräldrar och vara god mot andra.",
          "Muhammed ska ha sagt: ”Ingen av er är troende förrän han önskar för sin broder det han önskar för sig själv.” Det är islams version av **gyllene regeln**.",
          "Muslimer tror på en **domedag**. Den som har levt rätt kommer till **paradiset**."
        ] }
      ],
      nyckelbegrepp: [
        { ord: "Islam", forklaring: "Betyder underkastelse, att lyda Guds vilja." },
        { ord: "Allah", forklaring: "Arabiska ordet för Gud." },
        { ord: "Koranen", forklaring: "Islams heliga skrift, som muslimer tror är Guds egna ord." },
        { ord: "Fem pelarna", forklaring: "Trosbekännelsen, bönen, allmosan, fastan och vallfärden." },
        { ord: "Ramadan", forklaring: "Fastemånaden, då man inte äter eller dricker när det är ljust ute." },
        { ord: "Hajj", forklaring: "Vallfärden till Mecka." },
        { ord: "Sharia", forklaring: "Islams regler för livet. Betyder ”vägen”." },
        { ord: "Halal / haram", forklaring: "Tillåtet / förbjudet." }
      ]
    },
    // ------------------------------------------------------------------
    {
      id: "hinduism",
      titel: "Hinduism: karma och dharma",
      sammanfattning: "Återfödelse, karma, dharma, ahimsa och kastsystemet.",
      innehall: [
        { typ: "text", text: "**Hinduismen** är en av världens äldsta religioner. Den har **ingen grundare** och ingen enda helig bok. Hinduer kan dyrka många gudar, till exempel **Brahma** (skaparen), **Vishnu** (bevararen), **Shiva** (förstöraren) och elefantguden **Ganesha**. Många hinduer ser gudarna som olika sidor av **en** gudomlig kraft, **Brahman**." },
        { typ: "lista", rubrik: "Grundtankar", punkter: [
          "Varje människa har en själ, **atman**, som aldrig dör.",
          "Själen **återföds** i en ny kropp om och om igen. Kretsloppet kallas **samsara**. Man kan återfödas som människa eller djur.",
          "**Karma**: alla handlingar får följder. Goda handlingar ger god karma och ett bättre nästa liv. Dåliga handlingar ger dålig karma.",
          "Målet är **moksha**: att slippa återfödas och att själen förenas med Brahman."
        ] },
        { typ: "faktaruta", rubrik: "Karma är ingen regel", text: "Karma är ingen levnadsregel. Det är mer som en **naturlag**: orsak och verkan. **Levnadsreglerna** i hinduismen handlar om att följa sin **dharma** och leva efter **ahimsa**. Den som gör det samlar god karma." },
        { typ: "lista", rubrik: "Levnadsregler", punkter: [
          "**Dharma**: din **plikt** och det rätta sättet att leva. Den beror på vem du är, till exempel din kast, din ålder och om du är förälder eller elev.",
          "**Ahimsa**: **icke-våld**, att inte skada något levande. Därför är många hinduer **vegetarianer**. **Mahatma Gandhi** kämpade för Indiens frihet utan våld.",
          "**Kon är helig** och får inte dödas.",
          "Var **sanningsenlig**, ärlig och ren, och visa respekt för föräldrar och lärare.",
          "Många tror att man kan **tvätta bort** synder genom att bada i den heliga floden **Ganges**."
        ] },
        { typ: "tabell", rubriker: ["Kast", "Traditionell uppgift"], rader: [
          ["**Brahminer**", "Präster och lärda"],
          ["**Kshatriyor**", "Krigare och ledare"],
          ["**Vaishyor**", "Handlare och bönder"],
          ["**Shudror**", "Arbetare och tjänare"],
          ["**Daliter** (”kastlösa”)", "Stod utanför systemet och fick de smutsigaste jobben"]
        ] },
        { typ: "text", text: "Förr föddes man in i en **kast** och fick stanna där hela livet. Enligt tanken om karma kunde man födas i en högre kast i nästa liv. I dag är det **förbjudet enligt Indiens lag** att behandla någon sämre på grund av kast, men kastsystemet påverkar fortfarande många människor." }
      ],
      nyckelbegrepp: [
        { ord: "Brahman", forklaring: "Den gudomliga kraften som finns i allt." },
        { ord: "Atman", forklaring: "Själen, som aldrig dör utan återföds." },
        { ord: "Samsara", forklaring: "Kretsloppet av födelse, död och återfödelse." },
        { ord: "Karma", forklaring: "Lagen om orsak och verkan: handlingar får följder, i detta liv eller nästa." },
        { ord: "Moksha", forklaring: "Befrielse från samsara. Själen förenas med Brahman." },
        { ord: "Dharma (hinduism)", forklaring: "Ens plikt och rätta sätt att leva." },
        { ord: "Ahimsa", forklaring: "Icke-våld: att inte skada något levande." },
        { ord: "Kast", forklaring: "En samhällsgrupp som man föds in i." }
      ]
    },
    // ------------------------------------------------------------------
    {
      id: "buddhism",
      titel: "Buddhism: åttafaldiga vägen",
      sammanfattning: "Buddhas liv, de fyra ädla sanningarna, åttafaldiga vägen och de fem förhållningsreglerna.",
      innehall: [
        { typ: "text", text: "**Siddharta Gautama** var en **prins** i norra Indien (i dagens Nepal) för ca **2 500 år** sedan. Han växte upp i lyx i ett palats. När han kom ut såg han **en gammal man, en sjuk man, en död man och en munk**. Han förstod att alla människor lider, och han lämnade palatset för att ta reda på varför." },
        { typ: "text", text: "Först levde han extremt fattigt och svältande, men det hjälpte inte. Han valde **medelvägen**: varken lyx eller svält. När han mediterade under ett **fikonträd** (bodhiträdet) blev han **upplyst**. Då kallades han **Buddha**, som betyder **”den upplyste”**." },
        { typ: "tabell", rubriker: ["De fyra ädla sanningarna", "Enkelt sagt"], rader: [
          ["1. Sanningen om **lidandet**", "Livet innehåller lidande: sjukdom, ålderdom, död och saknad."],
          ["2. Sanningen om **lidandets orsak**", "Lidandet kommer av **begär**: vi vill hela tiden ha mer och vill att saker inte ska förändras."],
          ["3. Sanningen om **lidandets upphörande**", "Lidandet kan ta slut om begäret tar slut. Det kallas **nirvana**."],
          ["4. Sanningen om **vägen**", "Vägen till nirvana är **den åttafaldiga vägen**."]
        ] },
        { typ: "bild-svg", svg: "<svg viewBox='-20 0 440 236' xmlns='http://www.w3.org/2000/svg' font-family='system-ui,sans-serif' font-size='12'><g fill='none' stroke='var(--accent, currentColor)' stroke-width='3'><circle cx='200' cy='130' r='60'/><circle cx='200' cy='130' r='12'/><path d='M200 118V70M208.5 121.5L242.4 87.6M212 130H260M208.5 138.5L242.4 172.4M200 142V190M191.5 138.5L157.6 172.4M188 130H140M191.5 121.5L157.6 87.6'/></g><g fill='var(--accent, currentColor)'><circle cx='200' cy='60' r='5'/><circle cx='249.5' cy='80.5' r='5'/><circle cx='270' cy='130' r='5'/><circle cx='249.5' cy='179.5' r='5'/><circle cx='200' cy='200' r='5'/><circle cx='150.5' cy='179.5' r='5'/><circle cx='130' cy='130' r='5'/><circle cx='150.5' cy='80.5' r='5'/></g><g fill='currentColor'><text x='200' y='40' text-anchor='middle'>1 Rätt syn</text><text x='262' y='72'>2 Rätt inställning</text><text x='282' y='134'>3 Rätt tal</text><text x='262' y='196'>4 Rätt handlande</text><text x='200' y='224' text-anchor='middle'>5 Rätt yrke</text><text x='138' y='196' text-anchor='end'>6 Rätt strävan</text><text x='118' y='134' text-anchor='end'>7 Rätt uppmärksamhet</text><text x='138' y='72' text-anchor='end'>8 Rätt koncentration</text></g></svg>", bildtext: "Dharmahjulet har åtta ekrar, en för varje del av den åttafaldiga vägen." },
        { typ: "tabell", rubriker: ["Del av vägen", "Vad betyder det?"], rader: [
          ["1. **Rätt syn** (förståelse)", "Förstå **lidandet** och vad det beror på (de fyra ädla sanningarna)."],
          ["2. **Rätt inställning** (avsikt)", "Vilja gott. Inte vara girig, elak eller våldsam, utan känna **kärlek och medlidande**."],
          ["3. **Rätt tal**", "Inte **ljuga**, skvallra, såra andra eller prata strunt."],
          ["4. **Rätt handlande**", "Inte **döda**, inte **stjäla** och inte skada någon."],
          ["5. **Rätt yrke** (levebröd)", "Inte tjäna pengar på något som **skadar andra**, som vapen eller droger."],
          ["6. **Rätt strävan** (ansträngning)", "Anstränga sig för att få bort dåliga tankar och få fler goda."],
          ["7. **Rätt uppmärksamhet**", "Vara **medveten** om vad man tänker, känner och gör, och förstå att **allt förändras**."],
          ["8. **Rätt koncentration**", "**Meditera** så att sinnet blir lugnt och fokuserat."]
        ] },
        { typ: "faktaruta", rubrik: "Kom ihåg: tre grupper", text: "**1–2 handlar om visdom** (att tänka rätt). **3–5 handlar om moral** (att leva rätt: tal, handling, yrke). **6–8 handlar om meditation** (att träna sinnet). Vägen är ingen trappa man går ett steg i taget. Man övar på alla åtta samtidigt, som ekrarna i ett hjul." },
        { typ: "lista", rubrik: "De fem förhållningsreglerna (för alla buddhister)", punkter: [
          "Inte **döda** eller skada levande varelser.",
          "Inte **ta** det som inte är givet (inte stjäla).",
          "Inte ha **sex** på ett sätt som skadar andra.",
          "Inte **ljuga** eller tala illa.",
          "Inte **berusa** sig med alkohol eller droger."
        ] },
        { typ: "text", text: "Precis som hinduer tror buddhister på **karma** och **återfödelse**. Men buddhismen har **inga kaster**, ingen skapargud och ingen själ som aldrig förändras. Målet är **nirvana**: att begäret och lidandet tar slut och att man slipper återfödas." }
      ],
      nyckelbegrepp: [
        { ord: "Buddha", forklaring: "”Den upplyste.” Namnet på Siddharta Gautama efter upplysningen." },
        { ord: "Medelvägen", forklaring: "Att leva varken i lyx eller i svält, utan mitt emellan." },
        { ord: "De fyra ädla sanningarna", forklaring: "Lidandet, lidandets orsak (begär), lidandets slut (nirvana) och vägen dit." },
        { ord: "Åttafaldiga vägen", forklaring: "Åtta råd för att leva rätt och nå nirvana." },
        { ord: "Begär", forklaring: "Att hela tiden vilja ha mer. Enligt Buddha orsaken till lidandet." },
        { ord: "Nirvana", forklaring: "Tillståndet när begär och lidande tar slut. Man slipper återfödas." },
        { ord: "Meditation", forklaring: "Att träna sinnet att bli lugnt och koncentrerat." },
        { ord: "Dharmahjulet", forklaring: "Buddhismens symbol, med åtta ekrar för den åttafaldiga vägen." }
      ]
    },
    // ------------------------------------------------------------------
    {
      id: "moral",
      titel: "Jämföra och resonera om moral",
      sammanfattning: "Likheter och skillnader mellan religionernas levnadsregler, och hur man resonerar om moraliska frågor.",
      innehall: [
        { typ: "text", text: "**Moral** är hur vi faktiskt handlar och vad vi tycker är rätt och fel. **Etik** är när vi **tänker och resonerar** om moral. En **moralisk frågeställning** är en fråga om rätt och fel där människor kan tycka olika, till exempel ”Är det okej att ljuga för att skydda en kompis?”" },
        { typ: "faktaruta", rubrik: "Gyllene regeln finns överallt", text: "Alla fem religionerna har någon form av **gyllene regeln**: **behandla andra så som du själv vill bli behandlad**. Kristendomen har den i Jesus ord, judendomen i Torans ”älska din nästa som dig själv”, islam i ett ord från Muhammed, och hinduismen och buddhismen genom tanken att inte skada andra (ahimsa och karma)." },
        { typ: "tabell", rubriker: ["Likhet", "Judendom", "Kristendom", "Islam", "Hinduism", "Buddhism"], rader: [
          ["Inte döda", "Bud 5", "Bud 5", "Ja", "Ahimsa", "Förhållningsregel 1, rätt handlande"],
          ["Inte stjäla", "Bud 7", "Bud 7", "Ja", "Ja", "Förhållningsregel 2, rätt handlande"],
          ["Inte ljuga", "Bud 8", "Bud 8", "Ja", "Sanningsenlighet", "Rätt tal"],
          ["Hjälpa fattiga", "Tzedaka", "Kärleksbudet", "Allmosan", "Dharma", "Medlidande"],
          ["Särskilda matregler", "Koscher", "Inga stränga", "Halal", "Ofta vegetarianer", "Ofta vegetarianer"]
        ] },
        { typ: "tabell", rubriker: ["", "Judendom, kristendom, islam", "Hinduism, buddhism"], rader: [
          ["**Varifrån kommer reglerna?**", "Från **Gud**, i heliga skrifter (Toran, Bibeln, Koranen)", "Från **visa lärare**, och från hur världen fungerar (karma)"],
          ["**Varför följa dem?**", "För att lyda Gud och visa kärlek. Gud **dömer** efter döden.", "För att få **god karma**, ett bättre nästa liv och till slut befrielse (moksha / nirvana)"],
          ["**Liv**", "Ett liv", "Många liv (återfödelse)"]
        ] },
        { typ: "text", text: "Det finns också **skillnader inom** varje religion. Människor **tolkar** skrifterna olika. Vissa läser texterna **bokstavligt**, andra ser dem som **symboler** som måste tolkas för vår tid. Till exempel håller **ortodoxa judar** sabbaten mycket strängt, medan **reformjudar** är friare. Muslimer har olika syn på om kvinnor ska bära **slöja**. Kristna tycker olika om många moraliska frågor." },
        { typ: "lista", rubrik: "Två sätt att tänka om rätt och fel", punkter: [
          "**Pliktetik**: det viktiga är att följa **regler** och sin plikt, till exempel ”Du ska inte ljuga”, oavsett följderna. Tio budorden är exempel på regler.",
          "**Konsekvensetik**: det viktiga är **följderna**. Det som leder till mest gott för flest är rätt. En nödlögn kan då vara okej."
        ] },
        { typ: "faktaruta", rubrik: "Så resonerar du om en moralisk fråga", text: "1. **Ta ställning**: vad tycker du? 2. Ge **argument**: varför? 3. Visa **flera perspektiv**: hur skulle en annan person, eller en religion, se på saken? 4. Ta upp ett **motargument** och svara på det. 5. Skriv en **slutsats**. Ord som hjälper: **å ena sidan … å andra sidan**, **därför**, **eftersom**, **men**." }
      ],
      nyckelbegrepp: [
        { ord: "Moral", forklaring: "Hur man faktiskt handlar och vad man tycker är rätt och fel." },
        { ord: "Etik", forklaring: "Att tänka och resonera om moral." },
        { ord: "Moralisk frågeställning", forklaring: "En fråga om rätt och fel där man kan tycka olika." },
        { ord: "Levnadsregler", forklaring: "Regler för hur man ska leva och bete sig." },
        { ord: "Tolkning", forklaring: "Hur man förstår en text. Samma text kan tolkas på olika sätt." },
        { ord: "Pliktetik", forklaring: "Det rätta är att följa regler och sin plikt." },
        { ord: "Konsekvensetik", forklaring: "Det rätta är det som får bäst följder." }
      ]
    },
    // ------------------------------------------------------------------
    {
      id: "klimat",
      titel: "Klimat och klimatförändringar",
      sammanfattning: "Vad klimat är, vad som påverkar det, växthuseffekten och följderna av ett varmare klimat.",
      innehall: [
        { typ: "text", text: "**Väder** är hur det är ute **just nu** eller de närmaste dagarna. **Klimat** är **genomsnittet** av vädret på en plats under **lång tid**, minst **30 år**. Att det regnar i Göteborg i dag är väder. Att det är mildare vintrar i Göteborg än i Kiruna är klimat." },
        { typ: "tabell", rubriker: ["Klimatfaktor", "Hur den påverkar"], rader: [
          ["**Avstånd från ekvatorn** (latitud)", "Vid ekvatorn står solen högt och värmer mycket. Mot polerna kommer solstrålarna snett och värmer mindre."],
          ["**Höjd över havet**", "Ju högre upp, desto **kallare**. Därför kan det ligga snö på höga berg nära ekvatorn."],
          ["**Närhet till havet**", "Havet värms och kyls långsamt. Kustklimat får **mildare vintrar och svalare somrar**. Inlandsklimat får större skillnader."],
          ["**Havsströmmar**", "**Golfströmmen** för med sig varmt vatten och gör Norden mycket varmare än andra platser lika långt norrut."],
          ["**Vindar och berg**", "Vindar från havet för med sig fukt. Berg tvingar luften uppåt så att det regnar på ena sidan, medan andra sidan blir torr (**regnskugga**)."]
        ] },
        { typ: "bild-svg", svg: "<svg viewBox='0 0 340 180' xmlns='http://www.w3.org/2000/svg' font-family='system-ui,sans-serif' font-size='12'><circle cx='36' cy='34' r='18' fill='none' stroke='currentColor' stroke-width='2'/><text x='36' y='68' text-anchor='middle' fill='currentColor'>Solen</text><rect x='0' y='80' width='340' height='22' fill='var(--accent-soft, none)' stroke='var(--accent, currentColor)' stroke-dasharray='5 4'/><text x='336' y='96' text-anchor='end' fill='currentColor'>växthusgaser</text><path d='M0 150H340' stroke='currentColor' stroke-width='3'/><text x='12' y='170' fill='currentColor'>Jorden</text><g fill='none' stroke-width='2.5'><path d='M52 48L120 146' stroke='currentColor'/><path d='M150 146L180 92L210 146' stroke='var(--bad, currentColor)'/><path d='M240 146L280 20' stroke='var(--bad, currentColor)' stroke-dasharray='4 3'/></g><g fill='currentColor'><path d='M120 146l-9-4 6-5z'/><path d='M210 146l-8-5 7-3z'/><path d='M280 20l-7 6 6 2z'/></g><text x='96' y='126' text-anchor='end' fill='currentColor'>ljus in</text><text x='180' y='168' text-anchor='middle' fill='currentColor'>värme stannar</text><text x='268' y='60' fill='currentColor'>värme ut</text></svg>", bildtext: "Solljuset värmer jorden. Växthusgaserna håller kvar en del av värmen, ungefär som glaset i ett växthus. Ju mer växthusgaser, desto mindre värme kommer ut." },
        { typ: "text", text: "**Växthuseffekten** är naturlig och livsviktig. Utan den skulle jorden vara ungefär **−18 °C** i genomsnitt. Men människan släpper ut **mer växthusgaser**, framför allt **koldioxid**, och då blir växthuseffekten **förstärkt**. Det kallas **global uppvärmning**. Jorden är redan drygt **en grad varmare** än för 150 år sedan." },
        { typ: "lista", rubrik: "Hur människan påverkar klimatet", punkter: [
          "Vi eldar **fossila bränslen**: **kol, olja och naturgas**. Det ger koldioxid. Det händer i bilar, flygplan, fabriker och kraftverk.",
          "Vi **huggar ner skog**, till exempel regnskog. Träd tar upp koldioxid, så färre träd gör det värre.",
          "**Kor** och **risodlingar** släpper ut **metan**, en annan växthusgas."
        ] },
        { typ: "tabell", rubriker: ["Konsekvens", "Exempel i världen"], rader: [
          ["**Havsnivån stiger** (isar smälter och vattnet utvidgas när det blir varmare)", "Låga öar som **Maldiverna** och kustländer som **Bangladesh** riskerar att översvämmas."],
          ["**Torka** och **svält**", "Längre torrperioder i till exempel **Östafrika** och **Sahel**. Skördar slår fel."],
          ["**Värmeböljor** och **skogsbränder**", "Södra Europa, Australien, Kanada."],
          ["**Kraftiga regn** och **översvämningar**", "Även i **Sverige**, som i **Gävle 2021**."],
          ["**Glaciärer** smälter", "I **Himalaya** och **Alperna**. Floder som miljoner människor får vatten från kan krympa."],
          ["**Naturen** påverkas", "**Korallrev** dör (bleks). Djur och växter flyttar norrut eller hinner inte anpassa sig."],
          ["I **Sverige**", "Mildare vintrar med mindre snö, mer regn och en längre odlingssäsong."]
        ] },
        { typ: "faktaruta", rubrik: "Orättvist", text: "De **fattigaste** länderna drabbas ofta **hårdast** av klimatförändringarna, fast de har släppt ut **minst** koldioxid. De har mindre pengar till skydd som vallar och bevattning. Vissa människor blir tvungna att flytta: **klimatflyktingar**." }
      ],
      nyckelbegrepp: [
        { ord: "Väder", forklaring: "Hur det är ute just nu eller de närmaste dagarna." },
        { ord: "Klimat", forklaring: "Genomsnittligt väder på en plats under lång tid, minst 30 år." },
        { ord: "Klimatfaktor", forklaring: "Något som påverkar klimatet: latitud, höjd, hav, havsströmmar, vindar." },
        { ord: "Golfströmmen", forklaring: "Varm havsström som gör Nordens klimat mildare." },
        { ord: "Växthuseffekten", forklaring: "Gaser i atmosfären håller kvar värme vid jorden." },
        { ord: "Växthusgas", forklaring: "Gas som håller kvar värme, till exempel koldioxid och metan." },
        { ord: "Fossila bränslen", forklaring: "Kol, olja och naturgas, bildade av döda växter och djur för miljoner år sedan." },
        { ord: "Global uppvärmning", forklaring: "Att jordens medeltemperatur stiger på grund av mer växthusgaser." }
      ]
    },
    // ------------------------------------------------------------------
    {
      id: "hallbarhet",
      titel: "Naturresurser, hållbar utveckling och FN:s klimatmål",
      sammanfattning: "Förnybara och icke-förnybara resurser, intressekonflikter, Agenda 2030 och frihet och ansvar.",
      innehall: [
        { typ: "text", text: "**Naturresurser** är det vi människor tar från naturen och använder: vatten, skog, fisk, jord, mineraler och energi. Man delar in dem i **förnybara** och **icke-förnybara**." },
        { typ: "tabell", rubriker: ["", "Förnybara", "Icke-förnybara"], rader: [
          ["**Betyder**", "Tar **inte slut**, eller **växer upp igen** om vi inte använder för mycket", "Tar **slut**. Det tar miljontals år att bilda nya"],
          ["**Exempel**", "**Sol**, **vind**, **vattenkraft**, **skog** (om man planterar nytt), fisk (utan överfiske)", "**Olja**, **kol**, **naturgas**, **metaller** som järn och koppar, **uran**"],
          ["**Problem**", "Kan ta skada om vi tar för mycket, till exempel **överfiske** och **skövling**", "Fossila bränslen ger **koldioxid**. Gruvor förstör mark och vatten"]
        ] },
        { typ: "text", text: "Hur vi använder resurserna påverkar **människors livsmiljöer**. När regnskog i **Amazonas** huggs ner för att odla soja och föda upp kor, förlorar djur och ursprungsfolk sitt hem. När grundvattnet tar slut kan bönder inte odla. I rika länder använder vi mycket mer resurser per person än i fattiga länder." },
        { typ: "faktaruta", rubrik: "Intressekonflikt", text: "En **intressekonflikt** uppstår när olika grupper vill använda **samma naturresurs** på olika sätt. Exempel i Sverige: en planerad **järngruva i Kallak** (Gállok) nära Jokkmokk. Gruvan kan ge **jobb** och **järn**, men **samer** som har **renskötsel** där är oroliga att renarnas betesmark förstörs. Andra exempel: **vindkraft** (ren energi, men påverkar natur och renar), **vattenkraft** (dammar stoppar fiskar) och **skogsbruk** (virke och jobb, men djur och växter förlorar sin miljö)." },
        { typ: "text", text: "**Hållbar utveckling** betyder att vi ska tillgodose **våra behov i dag** utan att förstöra för **framtida generationer** att tillgodose sina behov." },
        { typ: "tabell", rubriker: ["Del av hållbarhet", "Vad betyder det?"], rader: [
          ["**Ekologisk**", "Naturen ska må bra: rent vatten och luft, stabilt klimat, många arter."],
          ["**Social**", "Alla människor ska ha ett bra liv: mat, hälsa, skola, jämställdhet och rättvisa."],
          ["**Ekonomisk**", "Människor ska ha arbete och pengar, utan att det skadar natur eller människor."]
        ] },
        { typ: "lista", rubrik: "FN:s klimatmål", punkter: [
          "År **2015** kom alla FN:s länder överens om **Agenda 2030**: **17 globala mål** för en hållbar värld som ska nås till år **2030**.",
          "**Mål 13: Bekämpa klimatförändringarna.** Länderna ska minska utsläppen och hjälpa människor att anpassa sig till ett förändrat klimat.",
          "Andra mål som hänger ihop med klimatet: **mål 7** (hållbar energi för alla), **mål 12** (hållbar konsumtion), **mål 14** (hav) och **mål 15** (ekosystem och skog).",
          "I **Parisavtalet** (också **2015**) lovade nästan alla länder att hålla uppvärmningen **långt under 2 grader**, och helst under **1,5 grader**."
        ] },
        { typ: "text", text: "**Frihet och ansvar**: Vi har **frihet** att välja hur vi lever, till exempel vad vi äter, hur vi reser och vad vi köper. Men våra val påverkar **andra människor**, **naturen** och **framtida generationer**. Därför har vi också **ansvar**. Ansvaret delas av **individer** (dig och mig), **företag**, **politiker** och **länder**. Rika länder som har släppt ut mest har enligt många ett **större ansvar**." },
        { typ: "faktaruta", rubrik: "Värdera ståndpunkter i miljöfrågor", text: "Ta en fråga som ”**Ska det bli dyrare att flyga?**” Fråga dig: **Vem** tycker vad, och **varför**? Vilka **argument för och emot** finns? Vad får det för följder för **miljön**, för **människor** och för **ekonomin** (de tre delarna av hållbarhet)? Är källan **pålitlig**? Ta sedan ställning och motivera." }
      ],
      nyckelbegrepp: [
        { ord: "Naturresurs", forklaring: "Något vi tar från naturen och använder, till exempel vatten, skog och olja." },
        { ord: "Förnybar resurs", forklaring: "Tar inte slut eller växer upp igen, som sol, vind och skog." },
        { ord: "Icke-förnybar resurs", forklaring: "Tar slut, som olja, kol, naturgas och metaller." },
        { ord: "Intressekonflikt", forklaring: "När olika grupper vill använda samma resurs på olika sätt." },
        { ord: "Hållbar utveckling", forklaring: "Att ta hand om dagens behov utan att förstöra för framtida generationer." },
        { ord: "Agenda 2030", forklaring: "FN:s 17 globala mål för en hållbar värld till år 2030." },
        { ord: "Mål 13", forklaring: "FN:s globala mål om att bekämpa klimatförändringarna." },
        { ord: "Parisavtalet", forklaring: "Avtal från 2015 om att hålla uppvärmningen långt under 2 grader." }
      ]
    }
  ],

  fragor: [
    // ---------------- Översikt ----------------
    { id: "ovr-01", delomrade: "oversikt", typ: "para-ihop", niva: 1, fraga: "Para ihop religionen med dess grundare eller viktigaste person.",
      par: [["Judendom", "Mose"], ["Kristendom", "Jesus"], ["Islam", "Muhammed"], ["Buddhism", "Siddharta Gautama"], ["Hinduism", "Ingen grundare"]],
      forklaring: "Hinduismen är den enda av de fem som inte har någon grundare. Den växte fram under tusentals år i Indien. Abraham räknas som judarnas stamfar och Mose fick lagen." },
    { id: "ovr-02", delomrade: "oversikt", typ: "para-ihop", niva: 1, fraga: "Para ihop religionen med dess symbol.",
      par: [["Judendom", "Davidsstjärnan"], ["Kristendom", "Korset"], ["Islam", "Halvmånen och stjärnan"], ["Hinduism", "Om"], ["Buddhism", "Dharmahjulet"]],
      forklaring: "Dharmahjulet har åtta ekrar, en för varje del av den åttafaldiga vägen. Om är ett heligt ljud som hinduer säger i bön och meditation." },
    { id: "ovr-03", delomrade: "oversikt", typ: "para-ihop", niva: 1, fraga: "Para ihop religionen med dess heliga skrift.",
      par: [["Judendom", "Toran"], ["Kristendom", "Bibeln"], ["Islam", "Koranen"], ["Hinduism", "Veda"], ["Buddhism", "Tripitaka"]],
      forklaring: "Toran finns också i kristnas Bibel, som en del av Gamla testamentet. Därför har judar och kristna samma tio budord." },
    { id: "ovr-04", delomrade: "oversikt", typ: "flerval", niva: 1, fraga: "Vilka religioner kallas abrahamitiska? Välj alla som stämmer.",
      alternativ: ["Judendom", "Kristendom", "Islam", "Hinduism", "Buddhism"], svar: [0, 1, 2],
      forklaring: "Alla tre räknar Abraham som stamfar och tror på en Gud. Hinduism och buddhism kommer från Indien och tror på återfödelse." },
    { id: "ovr-05", delomrade: "oversikt", typ: "flerval", niva: 2, fraga: "I vilket land bor flest muslimer?",
      alternativ: ["Indonesien", "Saudiarabien", "Egypten", "Turkiet"], svar: 0,
      forklaring: "Islam började i Mecka i Saudiarabien, men spreds med handel till Asien. I dag bor de flesta muslimer i Asien, och Indonesien har flest." },
    { id: "ovr-06", delomrade: "oversikt", typ: "para-ihop", niva: 2, fraga: "Var bor de flesta som tillhör religionen i dag?",
      par: [["Hinduism", "Indien och Nepal"], ["Buddhism", "Öst- och Sydostasien"], ["Judendom", "Israel och USA"], ["Kristendom", "Hela världen"]],
      forklaring: "Buddhismen började i Indien men är i dag ganska liten där. Munkar och handelsresenärer förde den till Kina, Japan och Sydostasien." },
    { id: "ovr-07", delomrade: "oversikt", typ: "ordning", niva: 2, fraga: "Sätt religionerna i den ordning de uppstod, äldst först.",
      alternativ: ["Judendom", "Buddhism", "Kristendom", "Islam"],
      forklaring: "Judendom ca 3 500 år sedan, buddhism ca 2 500 år sedan, kristendom ca 2 000 år sedan och islam på 600-talet e.Kr. Hinduismen är ungefär lika gammal som judendomen." },
    { id: "ovr-08", delomrade: "oversikt", typ: "para-ihop", niva: 2, fraga: "Para ihop huvudinriktningen med rätt religion.",
      par: [["Katoliker", "Kristendom"], ["Protestanter", "Kristendom"], ["Sunni", "Islam"], ["Shia", "Islam"], ["Theravada", "Buddhism"], ["Reformjudendom", "Judendom"]],
      forklaring: "Svenska kyrkan är protestantisk (luthersk). De flesta muslimer i världen är sunnimuslimer." },
    { id: "ovr-09", delomrade: "oversikt", typ: "santfalskt", niva: 1, fraga: "Kristendomen är världens största religion.", svar: true,
      forklaring: "Ca 2,4 miljarder människor är kristna. Islam är näst störst med ca 2 miljarder." },
    { id: "ovr-10", delomrade: "oversikt", typ: "fyll-i", niva: 1, fraga: "Tro på bara en Gud kallas ___.",
      godkanda_svar: ["monoteism"],
      forklaring: "Mono betyder ”en” och teism kommer av det grekiska ordet för gud. Tro på många gudar heter polyteism." },
    { id: "ovr-11", delomrade: "oversikt", typ: "fritext", niva: 3, fraga: "Förklara vad religion kan betyda för människor. Ge minst tre exempel.",
      modellsvar: "Religion kan ge mening, till exempel svar på varför vi finns och vad som händer när vi dör. Den ger gemenskap, eftersom man träffas i kyrkan, moskén eller templet och firar högtider tillsammans. Den kan vara en del av ens identitet, alltså vem man är. Religion kan också hjälpa människor att förstå världen och vad som är rätt och fel.",
      nyckelord: ["mening|meningen|varför", "gemenskap|tillsammans|träffa", "identitet|vem man är", "rätt och fel|förstå|omvärld|världen"],
      forklaring: "De fyra orden från läroplanen är mening, gemenskap, identitet och förståelse av omvärlden. Ge gärna ett eget exempel till varje." },
    { id: "ovr-12", delomrade: "oversikt", typ: "fritext", niva: 3, fraga: "Förklara hur kristendomen och buddhismen spreds från de platser där de började.",
      modellsvar: "Kristendomen började i Mellanöstern och spreds av apostlar som Paulus. Den spreds genom romarriket och blev statsreligion där. Senare spreds den av missionärer och genom européernas kolonier över hela världen. Buddhismen började i Indien och spreds av munkar och längs handelsvägar som Sidenvägen till Kina, Japan och Sydostasien.",
      nyckelord: ["paulus|apostl|missionär", "romarriket|rom", "kolonier|europé", "munk", "handel|sidenvägen", "kina|japan|asien"],
      forklaring: "Religioner sprids ofta med människor som reser: missionärer, munkar, handelsmän och arméer." },

    // ---------------- Judendom och kristendom ----------------
    { id: "jkr-01", delomrade: "judendom-kristendom", typ: "flerval", niva: 1, fraga: "Vem fick tio budorden enligt Bibeln?",
      alternativ: ["Mose", "Abraham", "Jesus", "Paulus"], svar: 0,
      forklaring: "Mose fick budorden på berget Sinai, efter att han lett israeliterna ut ur slaveriet i Egypten." },
    { id: "jkr-02", delomrade: "judendom-kristendom", typ: "ordning", niva: 2, fraga: "Sätt de fem första budorden i rätt ordning.",
      alternativ: ["Du ska inte ha andra gudar vid sidan av mig", "Du ska inte missbruka Guds namn", "Tänk på att hålla sabbatsdagen helig", "Visa aktning för din far och din mor", "Du ska inte dräpa"],
      forklaring: "Knep: Gud → Guds namn → Guds dag. Sedan kommer människorna: först föräldrarna, sedan livet." },
    { id: "jkr-03", delomrade: "judendom-kristendom", typ: "ordning", niva: 2, fraga: "Sätt budorden 6–10 i rätt ordning.",
      alternativ: ["Du ska inte begå äktenskapsbrott", "Du ska inte stjäla", "Du ska inte vittna falskt mot din nästa", "Du ska inte ha begär till din nästas hus", "Du ska inte ha begär till din nästas hustru eller något annat som är hans"],
      forklaring: "Äktenskap → saker → sanning → avund två gånger. De två sista buden handlar om tankar, inte bara handlingar: man ska inte ens vilja ha det som är någon annans." },
    { id: "jkr-04", delomrade: "judendom-kristendom", typ: "fyll-i", niva: 1, fraga: "Bud nummer 7: Du ska inte ___.",
      godkanda_svar: ["stjäla", "stjala", "stjäl"],
      forklaring: "Bud 5, 6 och 7 är korta: inte dräpa, inte begå äktenskapsbrott, inte stjäla." },
    { id: "jkr-05", delomrade: "judendom-kristendom", typ: "fyll-i", niva: 2, fraga: "Bud nummer 4: Visa aktning för din ___ och din mor.",
      godkanda_svar: ["far", "fader", "pappa"],
      forklaring: "Det fjärde budet är det första som handlar om människor. Att visa aktning betyder att visa respekt." },
    { id: "jkr-06", delomrade: "judendom-kristendom", typ: "flerval", niva: 2, fraga: "Vilka budord handlar om förhållandet till Gud?",
      alternativ: ["Bud 1–3", "Bud 1–5", "Bud 8–10", "Alla tio"], svar: 0,
      forklaring: "Bud 1–3: inga andra gudar, inte missbruka Guds namn, hålla vilodagen helig. Bud 4–10 handlar om hur vi behandlar andra människor." },
    { id: "jkr-07", delomrade: "judendom-kristendom", typ: "santfalskt", niva: 2, fraga: "”Du ska inte vittna falskt mot din nästa” betyder ungefär att man inte ska ljuga om andra.", svar: true,
      forklaring: "Att vittna är att berätta vad man sett, till exempel i en domstol. Att vittna falskt är att ljuga, och då kan en oskyldig straffas." },
    { id: "jkr-08", delomrade: "judendom-kristendom", typ: "flerval", niva: 1, fraga: "Hur många bud (mitzvot) finns det i Toran?",
      alternativ: ["613", "10", "5", "8"], svar: 0,
      forklaring: "Tio budorden är bara de mest kända. Toran har 613 bud, bland annat om sabbaten och om koscher mat." },
    { id: "jkr-09", delomrade: "judendom-kristendom", typ: "para-ihop", niva: 2, fraga: "Para ihop begreppet med förklaringen.",
      par: [["Sabbat", "Vilodag från fredag kväll till lördag kväll"], ["Koscher", "Mat som är tillåten enligt judiska regler"], ["Toran", "De fem Moseböckerna"], ["Tzedaka", "Att hjälpa fattiga"]],
      forklaring: "Sabbaten följer det tredje budet om vilodagen. Kristna har sin vilodag på söndagen i stället." },
    { id: "jkr-10", delomrade: "judendom-kristendom", typ: "flerval", niva: 2, fraga: "Hur sammanfattade Jesus alla bud?",
      alternativ: ["Älska Gud, och älska din nästa som dig själv", "Be fem gånger om dagen", "Följ den åttafaldiga vägen", "Ät inte fläsk"], svar: 0,
      forklaring: "Det kallas det dubbla kärleksbudet. Bud 1–3 handlar om att älska Gud och bud 4–10 om att älska sin nästa. Det är samma uppdelning!" },
    { id: "jkr-11", delomrade: "judendom-kristendom", typ: "fyll-i", niva: 1, fraga: "Gyllene regeln: Allt vad ni vill att människorna ska göra för er ska ni också göra för ___.",
      godkanda_svar: ["dem", "andra", "dom"],
      forklaring: "Gyllene regeln betyder att man ska behandla andra som man själv vill bli behandlad. Den finns i någon form i alla fem religionerna." },
    { id: "jkr-12", delomrade: "judendom-kristendom", typ: "santfalskt", niva: 3, fraga: "Enligt Svenska kyrkan kommer man till himlen genom att följa alla budord perfekt.", svar: false,
      forklaring: "Protestanter tror att ingen kan leva perfekt. Man räddas genom tron på Jesus och Guds nåd, alltså förlåtelse. Goda handlingar ska komma av kärlek." },
    { id: "jkr-13", delomrade: "judendom-kristendom", typ: "fritext", niva: 3, fraga: "Vilka likheter och skillnader finns mellan judendomens och kristendomens levnadsregler?",
      modellsvar: "Båda följer tio budorden, som Mose fick på berget Sinai. Båda säger att man ska älska sin nästa. Men judendomen har 613 bud i Toran, till exempel om sabbaten på lördagen och koscher mat. Kristna har inga stränga matregler och vilar på söndagen. Jesus sammanfattade buden i det dubbla kärleksbudet: älska Gud och din nästa som dig själv.",
      nyckelord: ["tio budorden|budord", "613|toran", "sabbat|lördag|söndag|vilodag", "koscher|mat", "kärleksbud|älska|nästa"],
      forklaring: "Börja med likheten (tio budorden), och använd sedan ord som men och medan för skillnaderna." },

    // ---------------- Islam ----------------
    { id: "isl-01", delomrade: "islam", typ: "flerval", niva: 1, fraga: "Vilka är islams fem pelare? Välj alla som stämmer.",
      alternativ: ["Trosbekännelsen", "Bönen", "Allmosan", "Fastan", "Vallfärden", "Välfärden", "Meditationen"], svar: [0, 1, 2, 3, 4],
      forklaring: "Se upp: vallfärd är en helig resa till Mecka. Välfärd betyder att människor har det bra, och det är inte en pelare." },
    { id: "isl-02", delomrade: "islam", typ: "para-ihop", niva: 2, fraga: "Para ihop pelaren med vad man gör.",
      par: [["Trosbekännelsen", "Säga att det inte finns någon gud utom Gud"], ["Bönen", "Be fem gånger om dagen mot Mecka"], ["Allmosan", "Ge pengar till fattiga"], ["Fastan", "Inte äta eller dricka när det är ljust under ramadan"], ["Vallfärden", "Resa till Mecka"]],
      forklaring: "Pelarna kallas så för att de bär upp livet som muslim, precis som pelare bär upp ett hus." },
    { id: "isl-03", delomrade: "islam", typ: "fyll-i", niva: 1, fraga: "En muslim ska be ___ gånger om dagen.",
      godkanda_svar: ["fem", "5"],
      forklaring: "Bönen är den andra pelaren. Man vänder sig mot Mecka, där den heliga byggnaden Kaba finns." },
    { id: "isl-04", delomrade: "islam", typ: "fyll-i", niva: 1, fraga: "Fastemånaden i islam heter ___.",
      godkanda_svar: ["ramadan"],
      forklaring: "Under ramadan äter och dricker man inte från gryning till solnedgång. Barn, gamla och sjuka behöver inte fasta. Fastan slutar med en stor fest, id al-fitr." },
    { id: "isl-05", delomrade: "islam", typ: "santfalskt", niva: 1, fraga: "Den femte pelaren är vallfärden till Mecka, som man ska göra minst en gång i livet om man kan.", svar: true,
      forklaring: "Vallfärden heter hajj. Den som är för sjuk eller fattig behöver inte åka." },
    { id: "isl-06", delomrade: "islam", typ: "flerval", niva: 1, fraga: "Vad betyder ordet islam?",
      alternativ: ["Underkastelse", "Frid", "Upplysning", "Kärlek"], svar: 0,
      forklaring: "Islam betyder underkastelse, att lyda Guds vilja. Ordet är släkt med det arabiska ordet för fred, salaam." },
    { id: "isl-07", delomrade: "islam", typ: "para-ihop", niva: 2, fraga: "Para ihop begreppet med förklaringen.",
      par: [["Halal", "Tillåtet"], ["Haram", "Förbjudet"], ["Sharia", "Islams regler för livet, ”vägen”"], ["Koranen", "Islams heliga skrift"]],
      forklaring: "Fläsk och alkohol är haram. Sharia bygger på Koranen och på sunna, alltså hur Muhammed levde." },
    { id: "isl-08", delomrade: "islam", typ: "santfalskt", niva: 2, fraga: "Muslimer räknar Jesus och Mose som profeter.", svar: true,
      forklaring: "Islam ser sig som fortsättningen på samma tro som judendom och kristendom. Muhammed räknas som den siste profeten." },
    { id: "isl-09", delomrade: "islam", typ: "flerval", niva: 2, fraga: "Vilken pelare handlar mest om att ta hand om andra människor?",
      alternativ: ["Allmosan", "Trosbekännelsen", "Vallfärden", "Bönen"], svar: 0,
      forklaring: "Allmosan (zakat) betyder att man ger ca 2,5 procent av det man sparat till fattiga. Även fastan hjälper en att förstå hur det är att vara hungrig." },
    { id: "isl-10", delomrade: "islam", typ: "fritext", niva: 3, fraga: "Beskriv islams fem pelare och förklara varför de är viktiga för muslimer.",
      modellsvar: "De fem pelarna är trosbekännelsen, att det inte finns någon gud utom Gud och att Muhammed är hans sändebud, bönen fem gånger om dagen mot Mecka, allmosan till de fattiga, fastan under ramadan och vallfärden till Mecka. De är viktiga eftersom de bär upp livet som muslim, som pelare bär upp ett hus. De påminner om Gud varje dag, och de skapar gemenskap med andra muslimer.",
      nyckelord: ["trosbekännelse", "bön|be", "allmosa|fattiga|zakat", "fasta|ramadan", "vallfärd|mecka|hajj", "gemenskap|gud|bär upp|påminn"],
      forklaring: "Ett bra svar har med alla fem pelarna och förklarar också varför de är viktiga, inte bara vad de är." },

    // ---------------- Hinduism ----------------
    { id: "hin-01", delomrade: "hinduism", typ: "santfalskt", niva: 1, fraga: "Hinduismen har en grundare, precis som buddhismen.", svar: false,
      forklaring: "Hinduismen har ingen grundare. Den växte fram långsamt i Indien under tusentals år." },
    { id: "hin-02", delomrade: "hinduism", typ: "para-ihop", niva: 2, fraga: "Para ihop begreppet med förklaringen.",
      par: [["Karma", "Handlingar får följder"], ["Samsara", "Kretsloppet av återfödelse"], ["Moksha", "Befrielse från återfödelse"], ["Atman", "Själen"], ["Dharma", "Ens plikt"], ["Ahimsa", "Icke-våld"]],
      forklaring: "Kedjan: atman (själen) återföds i samsara. Karma avgör hur. Den som följer sin dharma och ahimsa kan till slut nå moksha." },
    { id: "hin-03", delomrade: "hinduism", typ: "flerval", niva: 2, fraga: "Varför är många hinduer vegetarianer?",
      alternativ: ["På grund av ahimsa, att man inte ska skada något levande", "För att Koranen förbjuder kött", "För att kött är för dyrt i Indien", "För att Buddha sa det"], svar: 0,
      forklaring: "Ahimsa betyder icke-våld. Eftersom själen kan återfödas som djur, är det fel att skada djur." },
    { id: "hin-04", delomrade: "hinduism", typ: "santfalskt", niva: 2, fraga: "Karma är en regel som säger vad man får äta.", svar: false,
      forklaring: "Karma är mer som en naturlag: alla handlingar får följder. Goda handlingar ger god karma och ett bättre nästa liv." },
    { id: "hin-05", delomrade: "hinduism", typ: "ordning", niva: 2, fraga: "Sätt kasterna i ordning, från högst till lägst.",
      alternativ: ["Brahminer (präster)", "Kshatriyor (krigare)", "Vaishyor (handlare och bönder)", "Shudror (arbetare)"],
      forklaring: "Daliterna, de ”kastlösa”, stod helt utanför systemet. I dag är det förbjudet att diskriminera någon på grund av kast i Indien." },
    { id: "hin-06", delomrade: "hinduism", typ: "fyll-i", niva: 1, fraga: "Hinduernas heligaste flod heter ___.",
      godkanda_svar: ["ganges", "ganga"],
      forklaring: "Hinduer tror att ett bad i Ganges kan tvätta bort synder. Många vill att deras aska ska spridas i floden." },
    { id: "hin-07", delomrade: "hinduism", typ: "flerval", niva: 1, fraga: "Vilket djur är heligt i hinduismen?",
      alternativ: ["Kon", "Grisen", "Hästen", "Kamelen"], svar: 0,
      forklaring: "Kon ger mjölk och hjälper till i jordbruket. Den ses som en symbol för livet och får inte dödas." },
    { id: "hin-08", delomrade: "hinduism", typ: "flerval", niva: 2, fraga: "Vad är målet för en hindu?",
      alternativ: ["Moksha: att slippa återfödas och förenas med Brahman", "Att komma till paradiset efter domedagen", "Att bli rik i nästa liv", "Att bli brahmin"], svar: 0,
      forklaring: "Paradiset och domedagen hör till islam (och liknande tankar finns i judendom och kristendom). Hinduer tror på många liv, och målet är att bli fri från kretsloppet." },
    { id: "hin-09", delomrade: "hinduism", typ: "para-ihop", niva: 2, fraga: "Para ihop guden med rätt roll.",
      par: [["Brahma", "Skaparen"], ["Vishnu", "Bevararen"], ["Shiva", "Förstöraren"]],
      forklaring: "Många hinduer ser gudarna som olika sidor av en och samma gudomliga kraft, Brahman." },
    { id: "hin-10", delomrade: "hinduism", typ: "fritext", niva: 3, fraga: "Förklara hur karma, återfödelse och dharma hänger ihop i hinduismen.",
      modellsvar: "Hinduer tror att själen, atman, återföds många gånger. Det kallas samsara. Karma betyder att alla handlingar får följder. Om man följer sin dharma, alltså sin plikt, och gör goda saker får man god karma och kan återfödas till ett bättre liv. Dålig karma kan ge ett sämre liv. Målet är moksha, att slippa återfödas.",
      nyckelord: ["återföd|samsara", "karma", "dharma|plikt", "handling|följd|gott|god", "moksha|slippa|befri"],
      forklaring: "Det viktiga är att visa sambandet: dharma → god karma → bättre återfödelse → till slut moksha." },

    // ---------------- Buddhism ----------------
    { id: "bud-01", delomrade: "buddhism", typ: "flerval", niva: 1, fraga: "Vad betyder Buddha?",
      alternativ: ["Den upplyste", "Den helige", "Profeten", "Guds son"], svar: 0,
      forklaring: "Siddharta Gautama fick namnet Buddha när han blev upplyst under bodhiträdet." },
    { id: "bud-02", delomrade: "buddhism", typ: "ordning", niva: 2, fraga: "Sätt händelserna i Buddhas liv i rätt ordning.",
      alternativ: ["Han växer upp som prins i ett palats", "Han ser en gammal, en sjuk, en död och en munk", "Han lämnar palatset och lever i svält", "Han väljer medelvägen", "Han blir upplyst under bodhiträdet"],
      forklaring: "Varken lyx eller svält gav svaret. Därför lär buddhismen ut medelvägen." },
    { id: "bud-03", delomrade: "buddhism", typ: "ordning", niva: 2, fraga: "Sätt de fyra ädla sanningarna i rätt ordning.",
      alternativ: ["Livet innehåller lidande", "Lidandet beror på begär", "Lidandet kan upphöra", "Vägen dit är den åttafaldiga vägen"],
      forklaring: "Sanningarna fungerar som en läkare: diagnos (lidande), orsak (begär), att det går att bota (nirvana) och medicinen (åttafaldiga vägen)." },
    { id: "bud-04", delomrade: "buddhism", typ: "ordning", niva: 3, fraga: "Sätt delarna av den åttafaldiga vägen i rätt ordning.",
      alternativ: ["Rätt syn", "Rätt inställning", "Rätt tal", "Rätt handlande", "Rätt yrke", "Rätt strävan", "Rätt uppmärksamhet", "Rätt koncentration"],
      forklaring: "Knep: tänk → säg → gör → arbeta → träna sinnet. Syn och inställning (visdom), tal, handlande och yrke (moral), strävan, uppmärksamhet och koncentration (meditation)." },
    { id: "bud-05", delomrade: "buddhism", typ: "para-ihop", niva: 2, fraga: "Para ihop delen av vägen med vad den betyder.",
      par: [["Rätt tal", "Inte ljuga eller såra andra med ord"], ["Rätt handlande", "Inte döda eller stjäla"], ["Rätt yrke", "Inte tjäna pengar på något som skadar andra"], ["Rätt koncentration", "Meditera så att sinnet blir lugnt"], ["Rätt syn", "Förstå lidandet och vad det beror på"]],
      forklaring: "Rätt tal, rätt handlande och rätt yrke är vägens moraliska del, alltså levnadsreglerna." },
    { id: "bud-06", delomrade: "buddhism", typ: "para-ihop", niva: 3, fraga: "Vilken grupp hör delen till?",
      par: [["Rätt syn", "Visdom"], ["Rätt inställning", "Visdom"], ["Rätt tal", "Moral"], ["Rätt handlande", "Moral"], ["Rätt yrke", "Moral"], ["Rätt koncentration", "Meditation"]],
      forklaring: "1–2 visdom, 3–5 moral, 6–8 meditation. Rätt strävan och rätt uppmärksamhet hör också till meditation." },
    { id: "bud-07", delomrade: "buddhism", typ: "flerval", niva: 2, fraga: "Ett jobb på en fabrik som tillverkar vapen. Vilken del av den åttafaldiga vägen bryter det mot?",
      alternativ: ["Rätt yrke", "Rätt tal", "Rätt koncentration", "Rätt syn"], svar: 0,
      forklaring: "Rätt yrke (eller rätt levebröd) betyder att man inte ska försörja sig på något som skadar andra, som vapen eller droger." },
    { id: "bud-08", delomrade: "buddhism", typ: "fyll-i", niva: 1, fraga: "Enligt Buddha beror lidandet på ___.",
      godkanda_svar: ["begär", "begar", "begäret"],
      forklaring: "Vi vill hela tiden ha mer och vill att saker ska stanna som de är. Men allt förändras, och då lider vi." },
    { id: "bud-09", delomrade: "buddhism", typ: "flerval", niva: 1, fraga: "Vad är målet i buddhismen?",
      alternativ: ["Nirvana", "Moksha", "Paradiset", "Att bli rik"], svar: 0,
      forklaring: "I nirvana tar begäret och lidandet slut, och man slipper återfödas. Moksha är hinduismens mål, som liknar nirvana." },
    { id: "bud-10", delomrade: "buddhism", typ: "flerval", niva: 2, fraga: "Vilka är buddhismens fem förhållningsregler? Välj alla som stämmer.",
      alternativ: ["Inte döda", "Inte stjäla", "Inte ljuga", "Inte berusa sig", "Inte skada någon med sex", "Be fem gånger om dagen", "Fasta under ramadan"], svar: [0, 1, 2, 3, 4],
      forklaring: "De fem förhållningsreglerna liknar flera av budorden: inte dräpa, inte stjäla, inte vittna falskt och inte begå äktenskapsbrott." },
    { id: "bud-11", delomrade: "buddhism", typ: "santfalskt", niva: 2, fraga: "Buddhismen har ett kastsystem precis som hinduismen.", svar: false,
      forklaring: "Buddha var emot kastsystemet. Alla kan nå nirvana, oavsett vilken familj de föds i. Men buddhismen tror, som hinduismen, på karma och återfödelse." },
    { id: "bud-12", delomrade: "buddhism", typ: "fritext", niva: 3, fraga: "Förklara vad den åttafaldiga vägen är och varför buddhister följer den.",
      modellsvar: "Den åttafaldiga vägen är åtta råd för att leva rätt: rätt syn, rätt inställning, rätt tal, rätt handlande, rätt yrke, rätt strävan, rätt uppmärksamhet och rätt koncentration. Enligt Buddha beror lidandet på begär. Den som följer vägen kan bli fri från begäret och nå nirvana, och då slipper man återfödas och lida.",
      nyckelord: ["syn", "tal", "handlande", "yrke|levebröd", "koncentration|meditation", "lidande|begär", "nirvana"],
      forklaring: "Ett bra svar räknar upp alla åtta delarna och förklarar varför: vägen leder bort från lidandet och till nirvana. Den är den fjärde ädla sanningen." },

    // ---------------- Moral ----------------
    { id: "mor-01", delomrade: "moral", typ: "flerval", niva: 1, fraga: "Vad säger gyllene regeln?",
      alternativ: ["Behandla andra så som du själv vill bli behandlad", "Ge tillbaka det du har fått", "Följ alltid lagen", "Guld är mer värt än silver"], svar: 0,
      forklaring: "Gyllene regeln finns i någon form i alla fem världsreligionerna, och även hos många som inte är religiösa." },
    { id: "mor-02", delomrade: "moral", typ: "flerval", niva: 2, fraga: "Vilka levnadsregler finns i alla fem religionerna? Välj alla som stämmer.",
      alternativ: ["Inte döda", "Inte stjäla", "Inte ljuga", "Hjälpa de som har det svårt", "Inte äta fläsk", "Be fem gånger om dagen"], svar: [0, 1, 2, 3],
      forklaring: "Matregler och böner skiljer sig mellan religionerna. Men grundreglerna om att inte skada andra är nästan desamma överallt." },
    { id: "mor-03", delomrade: "moral", typ: "para-ihop", niva: 2, fraga: "Vilken religion har levnadsregeln?",
      par: [["Tio budorden", "Judendom"], ["Fem pelarna", "Islam"], ["Åttafaldiga vägen", "Buddhism"], ["Dharma och ahimsa", "Hinduism"], ["Dubbla kärleksbudet", "Kristendom"]],
      forklaring: "Tio budorden finns i både judendom och kristendom. Kärleksbudet är Jesus sammanfattning av buden." },
    { id: "mor-04", delomrade: "moral", typ: "para-ihop", niva: 2, fraga: "Para ihop begreppet med förklaringen.",
      par: [["Moral", "Hur man faktiskt handlar"], ["Etik", "Att tänka och resonera om rätt och fel"], ["Pliktetik", "Att följa regler är det viktigaste"], ["Konsekvensetik", "Följderna är det viktigaste"]],
      forklaring: "Tio budorden är ett exempel på pliktetik: ”Du ska inte …”. En konsekvensetiker frågar i stället vad som leder till mest gott." },
    { id: "mor-05", delomrade: "moral", typ: "flerval", niva: 2, fraga: "Vad är en skillnad mellan levnadsreglerna i judendom, kristendom och islam och de i hinduism och buddhism?",
      alternativ: ["I de abrahamitiska religionerna kommer reglerna från Gud. I hinduism och buddhism handlar de om karma och återfödelse.", "Hinduism och buddhism har inga levnadsregler.", "Bara de abrahamitiska religionerna säger att man inte ska döda.", "Det finns inga skillnader."], svar: 0,
      forklaring: "I judendom, kristendom och islam lyder man Gud, och Gud dömer efter döden. I hinduism och buddhism ger goda handlingar god karma och ett bättre nästa liv." },
    { id: "mor-06", delomrade: "moral", typ: "santfalskt", niva: 2, fraga: "Alla som tillhör samma religion tolkar levnadsreglerna på exakt samma sätt.", svar: false,
      forklaring: "Det finns skillnader inom religionerna. Ortodoxa judar håller sabbaten strängare än reformjudar, och muslimer har olika syn på slöja." },
    { id: "mor-07", delomrade: "moral", typ: "flerval", niva: 3, fraga: "Emma ljuger för sin mamma för att inte avslöja en överraskningsfest. En konsekvensetiker säger att det är okej. Varför?",
      alternativ: ["För att följderna blir bra: alla blir glada", "För att man aldrig får ljuga", "För att mamman har gjort fel", "För att lögnen står i budorden"], svar: 0,
      forklaring: "En konsekvensetiker tittar på följderna. En pliktetiker skulle kanske säga att lögn alltid är fel, oavsett följderna." },
    { id: "mor-08", delomrade: "moral", typ: "santfalskt", niva: 1, fraga: "Både islam och judendom har regler om vilken mat man får äta.", svar: true,
      forklaring: "I judendomen heter det koscher och i islam halal. I båda är fläsk förbjudet." },
    { id: "mor-09", delomrade: "moral", typ: "fritext", niva: 3, fraga: "Jämför levnadsreglerna i två religioner. Skriv om minst en likhet och en skillnad.",
      modellsvar: "Kristendomen har tio budorden och det dubbla kärleksbudet. Buddhismen har den åttafaldiga vägen och fem förhållningsregler. En likhet är att båda säger att man inte ska döda, stjäla eller ljuga. En skillnad är att kristna följer reglerna för att Gud har gett dem, medan buddhister följer dem för att slippa lidande och nå nirvana. Buddhister tror också på karma och återfödelse, men kristna tror att man bara lever ett liv.",
      nyckelord: ["budord|pelar|åttafaldiga|dharma|kärleksbud", "döda|stjäla|ljuga", "likhet|båda|samma", "skillnad|medan|men", "gud|karma|nirvana|återföd"],
      forklaring: "Namnge religionernas regler, ge en likhet och en skillnad, och förklara varför de följer reglerna." },
    { id: "mor-10", delomrade: "moral", typ: "fritext", niva: 3, fraga: "Är det okej att ljuga för att skydda en vän? Resonera och använd minst två perspektiv.",
      modellsvar: "Å ena sidan säger tio budorden och den åttafaldiga vägen att man inte ska ljuga. En pliktetiker skulle säga att lögn alltid är fel. Å andra sidan kan en lögn skydda någon från att bli skadad. En konsekvensetiker skulle säga att det är okej om följderna blir bättre. Jag tycker att det beror på situationen, eftersom en lögn kan skada förtroendet om den upptäcks. Därför tycker jag att man bara ska ljuga om vännen är i fara.",
      nyckelord: ["å ena sidan|å andra sidan|men|däremot", "budord|rätt tal|religion|pliktetik|regel", "följd|konsekvens|skada|skydda", "jag tycker|jag anser|därför|eftersom"],
      forklaring: "Det finns inget rätt svar. Det som räknas är att du tar ställning, ger argument från flera perspektiv och avslutar med en slutsats." },

    // ---------------- Klimat ----------------
    { id: "kli-01", delomrade: "klimat", typ: "flerval", niva: 1, fraga: "Vad är skillnaden mellan väder och klimat?",
      alternativ: ["Väder är hur det är nu, klimat är genomsnittet under minst 30 år", "Väder är temperatur, klimat är regn", "Klimat är hur det är i dag, väder är hur det var förr", "Det finns ingen skillnad"], svar: 0,
      forklaring: "En kall vinter betyder inte att klimatet blir kallare. Klimat handlar om genomsnittet under lång tid." },
    { id: "kli-02", delomrade: "klimat", typ: "flerval", niva: 1, fraga: "Vilka är klimatfaktorer? Välj alla som stämmer.",
      alternativ: ["Avstånd från ekvatorn", "Höjd över havet", "Närhet till havet", "Havsströmmar", "Antal invånare", "Vilket språk man talar"], svar: [0, 1, 2, 3],
      forklaring: "Vindar och berg är också klimatfaktorer. Antal invånare påverkar inte klimatet direkt, men människors utsläpp gör det." },
    { id: "kli-03", delomrade: "klimat", typ: "fyll-i", niva: 1, fraga: "Den varma havsströmmen som gör Nordens klimat mildare heter ___.",
      godkanda_svar: ["golfströmmen", "golfstrommen", "golfström"],
      forklaring: "Utan Golfströmmen skulle Sverige vara mycket kallare, ungefär som Kanada lika långt norrut." },
    { id: "kli-04", delomrade: "klimat", typ: "santfalskt", niva: 2, fraga: "Ju högre över havet man kommer, desto varmare blir det.", svar: false,
      forklaring: "Det blir kallare, ungefär 0,6 grader för varje 100 meter. Därför kan det ligga snö på berget Kilimanjaro nära ekvatorn." },
    { id: "kli-05", delomrade: "klimat", typ: "santfalskt", niva: 2, fraga: "Utan växthuseffekten skulle det vara för kallt att leva på jorden.", svar: true,
      forklaring: "Den naturliga växthuseffekten är bra. Problemet är att människan förstärker den med extra växthusgaser." },
    { id: "kli-06", delomrade: "klimat", typ: "flerval", niva: 2, fraga: "Vad är den största orsaken till att växthuseffekten förstärks?",
      alternativ: ["Vi eldar fossila bränslen som olja, kol och naturgas", "Solen lyser starkare än förr", "Hålet i ozonlagret", "Vulkanutbrott"], svar: 0,
      forklaring: "Fossila bränslen ger koldioxid. Det har att göra med bilar, flyg, fabriker och kraftverk. Ozonhålet är ett annat miljöproblem." },
    { id: "kli-07", delomrade: "klimat", typ: "para-ihop", niva: 2, fraga: "Para ihop konsekvensen av klimatförändringarna med platsen.",
      par: [["Havet stiger över låga öar", "Maldiverna"], ["Torka och svält", "Östafrika"], ["Glaciärer smälter", "Himalaya"], ["Mildare vintrar med mindre snö", "Sverige"]],
      forklaring: "Klimatförändringarna slår olika i olika delar av världen. Tänk på både människor, samhälle och natur." },
    { id: "kli-08", delomrade: "klimat", typ: "flerval", niva: 2, fraga: "Varför stiger havsnivån när det blir varmare? Välj alla som stämmer.",
      alternativ: ["Isar på land smälter och rinner ut i havet", "Vattnet utvidgas när det blir varmare", "Det regnar mer över haven", "Fiskar tar mer plats"], svar: [0, 1],
      forklaring: "Glaciärer på Grönland och Antarktis smälter. Varmt vatten tar också mer plats än kallt." },
    { id: "kli-09", delomrade: "klimat", typ: "fyll-i", niva: 1, fraga: "Kor och risodlingar släpper ut växthusgasen ___.",
      godkanda_svar: ["metan"],
      forklaring: "Metan värmer mycket mer än koldioxid, men det finns mindre av den. Koldioxid är den viktigaste växthusgasen från människan." },
    { id: "kli-10", delomrade: "klimat", typ: "fritext", niva: 3, fraga: "Förklara växthuseffekten och hur människan påverkar den.",
      modellsvar: "Solljuset värmer jorden. Växthusgaser i atmosfären, som koldioxid och metan, håller kvar en del av värmen, ungefär som glaset i ett växthus. Det är naturligt och gör att vi kan leva på jorden. Men när människan eldar fossila bränslen som olja och kol och huggar ner skog blir det mer koldioxid i luften. Då stannar mer värme kvar och jorden blir varmare. Det kallas förstärkt växthuseffekt eller global uppvärmning.",
      nyckelord: ["sol", "koldioxid|växthusgas|metan", "värme|varm", "fossila|olja|kol|bensin", "skog|träd", "förstärk|uppvärmning|global"],
      forklaring: "Förklara först den naturliga växthuseffekten, sedan vad människan gör, och till sist följden." },
    { id: "kli-11", delomrade: "klimat", typ: "fritext", niva: 3, fraga: "Ge exempel på hur klimatförändringarna påverkar människor i två olika delar av världen.",
      modellsvar: "I Bangladesh och på Maldiverna stiger havet, och människor kan förlora sina hem och tvingas flytta. I Östafrika blir det mer torka, så skördarna slår fel och människor svälter. I Sverige får vi mer kraftiga regn och översvämningar, som i Gävle 2021. Det är orättvist att de fattigaste länderna drabbas hårdast fast de har släppt ut minst.",
      nyckelord: ["havet stiger|havsnivå|översvämning", "torka|svält|skörd", "bangladesh|maldiverna|afrika|sahel|sverige|himalaya", "flytta|flykting|fattig|orättvis"],
      forklaring: "Ett bra svar nämner platser och förklarar vad som händer med människorna där, inte bara med vädret." },

    // ---------------- Hållbarhet ----------------
    { id: "hal-01", delomrade: "hallbarhet", typ: "para-ihop", niva: 1, fraga: "Är naturresursen förnybar eller icke-förnybar?",
      par: [["Solenergi", "Förnybar"], ["Vindkraft", "Förnybar"], ["Skog", "Förnybar"], ["Olja", "Icke-förnybar"], ["Kol", "Icke-förnybar"], ["Järnmalm", "Icke-förnybar"]],
      forklaring: "Skog är förnybar bara om man planterar nya träd. Järn och andra metaller tar slut, men de kan återvinnas." },
    { id: "hal-02", delomrade: "hallbarhet", typ: "santfalskt", niva: 2, fraga: "Fisk är en förnybar resurs, men den kan ta slut om man fiskar för mycket.", svar: true,
      forklaring: "Förnybara resurser kan också ta skada. Överfiske betyder att man tar fler fiskar än det hinner födas nya." },
    { id: "hal-03", delomrade: "hallbarhet", typ: "flerval", niva: 2, fraga: "Vad är en intressekonflikt?",
      alternativ: ["När olika grupper vill använda samma naturresurs på olika sätt", "När två länder krigar", "När någon inte är intresserad av miljön", "När en resurs tar slut"], svar: 0,
      forklaring: "Exempel: en gruva ger jobb och järn, men samerna som har renar där vill behålla betesmarken." },
    { id: "hal-04", delomrade: "hallbarhet", typ: "fyll-i", niva: 1, fraga: "FN:s 17 globala mål för en hållbar värld kallas Agenda ___.",
      godkanda_svar: ["2030"],
      forklaring: "Agenda 2030 antogs av alla FN:s länder år 2015. Målen ska nås till år 2030." },
    { id: "hal-05", delomrade: "hallbarhet", typ: "flerval", niva: 1, fraga: "Vilket av FN:s globala mål handlar om att bekämpa klimatförändringarna?",
      alternativ: ["Mål 13", "Mål 1", "Mål 4", "Mål 17"], svar: 0,
      forklaring: "Mål 13 handlar om att minska utsläppen och att hjälpa människor att anpassa sig. Mål 1 handlar om att avskaffa fattigdom och mål 4 om bra utbildning." },
    { id: "hal-06", delomrade: "hallbarhet", typ: "para-ihop", niva: 2, fraga: "Para ihop delen av hållbar utveckling med exemplet.",
      par: [["Ekologisk", "Rent vatten och många arter"], ["Social", "Alla barn får gå i skolan"], ["Ekonomisk", "Människor har jobb utan att naturen förstörs"]],
      forklaring: "Alla tre delarna behövs. En gruva kan vara bra ekonomiskt men dålig ekologiskt, och därför uppstår konflikter." },
    { id: "hal-07", delomrade: "hallbarhet", typ: "flerval", niva: 2, fraga: "Vad lovade länderna i Parisavtalet 2015?",
      alternativ: ["Att hålla uppvärmningen långt under 2 grader, helst under 1,5", "Att sluta använda bilar till 2030", "Att plantera en miljard träd", "Att dela lika på all olja"], svar: 0,
      forklaring: "Jorden har redan blivit drygt en grad varmare. Därför behöver utsläppen minska snabbt." },
    { id: "hal-08", delomrade: "hallbarhet", typ: "santfalskt", niva: 2, fraga: "Hållbar utveckling betyder att vi ska ta hand om våra behov i dag utan att förstöra för framtida generationer.", svar: true,
      forklaring: "Det är den vanligaste förklaringen. Den kommer från en FN-rapport från 1987." },
    { id: "hal-09", delomrade: "hallbarhet", typ: "flerval", niva: 3, fraga: "Vem har ansvar för att minska klimatförändringarna?",
      alternativ: ["Alla: individer, företag, politiker och länder", "Bara politikerna", "Bara de fattiga länderna", "Ingen, det är naturligt"], svar: 0,
      forklaring: "Vi har frihet att välja hur vi lever, men våra val påverkar andra. Rika länder har släppt ut mest och har enligt många därför ett större ansvar." },
    { id: "hal-10", delomrade: "hallbarhet", typ: "fritext", niva: 3, fraga: "Ge ett exempel på en intressekonflikt kring en naturresurs. Förklara vilka grupper som tycker olika och varför.",
      modellsvar: "I Kallak nära Jokkmokk vill ett företag öppna en järngruva. Företaget och många i kommunen tycker att gruvan är bra, eftersom den ger jobb och järn som behövs. Men samerna som har renskötsel där tycker att gruvan förstör betesmarkerna för renarna och naturen. Det är en intressekonflikt, eftersom grupperna vill använda samma mark på olika sätt.",
      nyckelord: ["gruva|vindkraft|vattenkraft|skog|regnskog|olja|fiske", "jobb|pengar|ekonomi|energi", "same|renskötsel|natur|djur|ursprungsfolk", "samma|olika|konflikt"],
      forklaring: "Ett bra svar nämner resursen, minst två grupper och vad varje grupp vill och varför." },
    { id: "hal-11", delomrade: "hallbarhet", typ: "fritext", niva: 3, fraga: "Resonera om frihet och ansvar när det gäller klimatet. Ge ett exempel.",
      modellsvar: "Vi har frihet att välja hur vi lever, till exempel om vi flyger på semester eller äter mycket kött. Men flyget och köttet ger utsläpp som gör klimatet varmare, och det drabbar andra människor och framtida generationer. Därför har vi också ett ansvar. Å andra sidan kan inte en person lösa allt själv. Politiker och företag har också ansvar, till exempel genom lagar och bättre tåg. Jag tycker att alla måste hjälpa till.",
      nyckelord: ["frihet|välja|val", "ansvar", "flyg|kött|bil|köpa|konsumtion", "andra|framtid|generation", "politiker|företag|länder|lag", "jag tycker|jag anser|därför"],
      forklaring: "Visa båda sidor: friheten att välja och ansvaret för följderna. Använd ett konkret exempel och avsluta med din egen ståndpunkt." },
    { id: "hal-12", delomrade: "hallbarhet", typ: "fritext", niva: 3, fraga: "Ska det bli dyrare att flyga för att minska utsläppen? Ta ställning och ge argument för och emot.",
      modellsvar: "Ett argument för är att flyg ger stora utsläpp av koldioxid, och om det blir dyrare flyger färre. Pengarna kan användas till tåg. Ett argument emot är att det blir orättvist, eftersom det bara är de rika som kan flyga då, och att jobb inom turism kan försvinna. Jag tycker ändå att det ska bli lite dyrare, eftersom klimatet påverkar alla och Sverige har lovat att följa Parisavtalet.",
      nyckelord: ["argument för|fördel|bra med", "emot|nackdel|å andra sidan", "utsläpp|koldioxid|klimat", "orättvis|rik|jobb|ekonomi", "jag tycker|jag anser|därför"],
      forklaring: "Att värdera ståndpunkter betyder att väga argument mot varandra. Tänk på alla tre delarna: miljö, människor och ekonomi." }
  ]
})
