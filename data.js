const PLACES = [
  // ================= TAKBARER =================
  {
    name: "Twilight Sky Bar",
    category: "Takbarer",
    district: "District 1",
    address: "180–188 Lý Tự Trọng, District 1",
    price: "💰💰",
    tag: "🖤 NI",
    status: "open",
    desc: "Mindre och mer intim takbar på 12:e våningen av La Siesta Premium Saigon. 270-graders utsikt mot Ben Thanh-marknaden och skön nattkänsla."
  },
  {
    name: "Vertical Sky Bar",
    category: "Takbarer",
    district: "District 1",
    address: "Tôn Đức Thắng (25th fl, Liberty Central Riverside), District 1",
    price: "💰",
    tag: "🖤 NI",
    status: "open",
    desc: "Avslappnad takbar vid poolterrassen med utsikt över Saigonfloden. Bra för spontan öl eller drink."
  },
  {
    name: "Thuỵ / Thương Rooftop",
    category: "Takbarer",
    district: "District 4",
    address: "204A Nguyễn Trãi / 258 Tôn Đản, District 4",
    price: "💰",
    tag: "🖤 NI",
    status: "changed",
    desc: "Mindre, lokal och prisvärd takbar med avslappnad stämning.",
    note: "⚠️ Obs: Den kända aktiva lokala takbaren med liknande namn heter Thương Rooftop (258 Tôn Đản, District 4). Dubbelkolla adressen innan ni åker."
  },
  {
    name: "KUMO Rooftop Bar",
    category: "Takbarer",
    district: "Thảo Điền",
    address: "118/10 Nguyễn Văn Hưởng, Thảo Điền, District 2",
    price: "💰💰",
    tag: "🖤 NI",
    status: "open",
    desc: "Japansk-inspirerad rooftop och lounge i Thảo Điền med poolkänsla. Bra alternativ när ni vill bort från District 1."
  },
  {
    name: "The View Rooftop Bar",
    category: "Takbarer",
    district: "District 1",
    address: "195 Bùi Viện (Duc Vuong Hotel), District 1",
    price: "💰",
    tag: "🖤 NI",
    status: "open",
    desc: "Stans mest kända budgettakbar. Hundratals vietnamesiska lyktor, växter, billig öl (25–35 kr) och cocktails (60–85 kr)."
  },
  {
    name: "Boosh Rooftop",
    category: "Takbarer",
    district: "District 1",
    address: "6 Bùi Viện, District 1",
    price: "💰",
    tag: "🧳 TURIST",
    status: "open",
    desc: "Mer party och Bùi Viện-kaos. Kul efter några craft beers."
  },
  {
    name: "Boosh 2 – Rooftop Bar",
    category: "Takbarer",
    district: "District 1",
    address: "26 Đỗ Quang Đẩu, District 1",
    price: "💰",
    tag: "🧳 TURIST",
    status: "open",
    desc: "Liknande partyinriktad rooftop på annan adress nära Bùi Viện."
  },
  {
    name: "Le'Fê Rooftop Bar",
    category: "Takbarer",
    district: "District 1",
    address: "Level 9, 35 Nguyễn Văn Tráng, District 1",
    price: "💰",
    tag: "⭐ BÅDE",
    status: "open",
    desc: "Gömd pärla med hemlig trappentré, arkadspel och avslappnad stämning nära Ben Thanh."
  },
  {
    name: "Banana Mama Rooftop",
    category: "Takbarer",
    district: "District 1",
    address: "10th fl, WMC Tower, 102 Cống Quỳnh, District 1",
    price: "💰",
    tag: "⭐ BÅDE",
    status: "open",
    desc: "Bohemisk strandbar-vibe mitt i stan med trämöbler, palmer, bra smash burgers och drinkar. Stängt måndagar."
  },
  {
    name: "OMG Rooftop",
    category: "Takbarer",
    district: "District 1",
    address: "15–19 Nguyễn An Ninh, District 1",
    price: "💰💰",
    tag: "⭐ BÅDE",
    status: "open",
    desc: "Loungesoffor, dämpad neonbelysning och utsikt precis bredvid Ben Thanh Market."
  },
  {
    name: "22Land Sky Bar",
    category: "Takbarer",
    district: "District 1",
    address: "25 Lê Thánh Tôn, District 1",
    price: "💰💰",
    tag: "🖤 NI",
    status: "open",
    desc: "Mindre rooftop med bra utsikt — schysst kompromiss mellan skyline och avslappnad kväll."
  },
  {
    name: "SolLuna – Rooftop Bar",
    category: "Takbarer",
    district: "District 1",
    address: "65–67 Hai Bà Trưng, District 1",
    price: "💰💰",
    tag: "⭐ BÅDE",
    status: "open",
    desc: "Cocktailfokuserad och central takbar för en lugnare drink."
  },
  {
    name: "The Park Rooftop Bar & Lounge",
    category: "Takbarer",
    district: "District 1",
    address: "20 Đỗ Quang Đẩu, District 1",
    price: "💰💰",
    tag: "⭐ BÅDE",
    status: "open",
    desc: "Mer lounge och rooftop-party med lite högre energi."
  },
  {
    name: "Chanh Bistro Rooftop Saigon",
    category: "Takbarer",
    district: "District 1",
    address: "215 Lý Tự Trọng, District 1",
    price: "💰💰",
    tag: "⭐ BÅDE",
    status: "open",
    desc: "Mer restaurang än ren cocktailbar. Bra när middag också ska ingå."
  },
  {
    name: "Social Club Rooftop Bar",
    category: "Takbarer",
    district: "District 3",
    address: "24th fl, Hotel des Arts Saigon, 76–78 Nguyễn Thị Minh Khai",
    price: "💰💰💰",
    tag: "🖤 NI",
    status: "open",
    desc: "Elegant rooftop med takpool, glashängbro och hantverkscocktails. Förstavalet för mousserande vin och solnedgång."
  },
  {
    name: "Chill Skybar & Dining",
    category: "Takbarer",
    district: "District 1",
    address: "26th fl, AB Tower, 76A Lê Lai, District 1",
    price: "💰💰💰",
    tag: "⭐ BÅDE",
    status: "open",
    desc: "Den klassiska stora Saigon-skybaren med 360-graders utsikt och neon. Happy Hour 17:30–20:00 (halva priset)."
  },
  {
    name: "Saigon Saigon Rooftop Bar",
    category: "Takbarer",
    district: "District 1",
    address: "9th fl, Caravelle Saigon, 19–23 Lam Son Square",
    price: "💰💰💰",
    tag: "⭐ BÅDE",
    status: "open",
    desc: "Historisk terrass från 1959 där krigskorrespondenter drack öl. Live-jazz/latin varje kväll och utsikt över Operahuset."
  },
  {
    name: "Zion Sky Lounge & Dining",
    category: "Takbarer",
    district: "District 1",
    address: "87A Hàm Nghi, District 1",
    price: "💰💰💰",
    tag: "⭐ BÅDE",
    status: "open",
    desc: "Modern, futuristisk takbar med klubbkänsla och elektronisk musik bland skyskraporna."
  },
  {
    name: "EON51 / Bitexco Financial Tower",
    category: "Takbarer",
    district: "District 1",
    address: "Bitexco Financial Tower, District 1",
    price: "💰💰💰",
    tag: "🧳 TURIST",
    status: "open",
    desc: "Främst för höjden och wow-känslan. Mer turistiskt och dyrt än andra alternativ."
  },
  {
    name: "Le Café des Stagiaires",
    category: "Takbarer",
    district: "Thảo Điền",
    address: "10 Đường số 54, Thảo Điền, District 2",
    price: "💰💰",
    tag: "🖤 NI",
    status: "open",
    desc: "Livlig europeisk bistro-rooftop i Thảo Điền med panoramautsikt över Saigonfloden och Landmark 81."
  },

  // ================= CRAFT BEER =================
  {
    name: "Heart of Darkness Craft Brewery",
    category: "Craft Beer",
    district: "District 1",
    address: "31D Lý Tự Trọng, District 1",
    price: "💰💰",
    tag: "🖤 NI",
    status: "open",
    desc: "Prisbelönt bryggeri med rå pubkänsla och innergård. Över 20 öl på kran, berömda för humliga IPAs som Kurtz's Insane IPA."
  },
  {
    name: "Pasteur Street Brewing Co.",
    category: "Craft Beer",
    district: "District 1",
    address: "144 Pasteur (gränd nära Operahuset), District 1",
    price: "💰💰",
    tag: "🖤 NI",
    status: "open",
    desc: "Pionjärerna inom vietnamesisk craft beer. Testa Jasmine IPA eller Cyclo Stout med lokal kakao."
  },
  {
    name: "East West Brewing Co.",
    category: "Craft Beer",
    district: "District 1",
    address: "181–185 Lý Tự Trọng, District 1",
    price: "💰💰",
    tag: "🖤 NI",
    status: "open",
    desc: "Gigantiskt showroom-bryggeri i industriell stil där ni sitter bredvid bryggtankarna. Bra mat och öl som Far East IPA."
  },
  {
    name: "Steersman Brewery",
    category: "Craft Beer",
    district: "Bình Thạnh",
    address: "84 Phạm Viết Chánh, Bình Thạnh",
    price: "💰💰",
    tag: "🖤 NI",
    status: "changed",
    desc: "Minimalistisk, industriell design i hippa Bình Thạnh med krispiga IPAs som Flight Mode IPA.",
    note: "⚠️ Deras gamla lokal i Đa Kao (Phan Kế Bính) stängde april 2026 – men baren på 84 Phạm Viết Chánh är öppen och aktiv!"
  },
  {
    name: "Deme Brewing (Đê Mê)",
    category: "Craft Beer",
    district: "District 3",
    address: "393/7 Hai Bà Trưng (gränd), District 3",
    price: "💰",
    tag: "🖤 NI",
    status: "open",
    desc: "Dold pärla i en lokal gränd (gränsen mot Phú Nhuận) med takterrass, konst och experimentella småskaliga öl."
  },
  {
    name: "BiaCraft Artisan Ales",
    category: "Craft Beer",
    district: "Thảo Điền & D3",
    address: "90 Xuân Thủy (Thảo Điền) & Lê Ngô Cát (D3)",
    price: "💰💰",
    tag: "🖤 NI",
    status: "open",
    desc: "Enorm kranlista med 40–50 vietnamesiska hantverksöl samtidigt och kaxiga ölnamn."
  },
  {
    name: "7 Bridges Brewing Co.",
    category: "Craft Beer",
    district: "District 1 & Thảo Điền",
    address: "Đông Du / Lê Thánh Tôn (D1) & Makers Yard (Thảo Điền)",
    price: "💰💰",
    tag: "🖤 NI",
    status: "open",
    desc: "Ursprungligen från Da Nang. Kända för tunga, prisbelönta öl (Imperial IPA) och trevliga taprooms."
  },
  {
    name: "Belgo",
    category: "Craft Beer",
    district: "District 1 & Phú Nhuận",
    address: "Đa Kao (D1) & Phan Xích Long (Phú Nhuận)",
    price: "💰💰",
    tag: "⭐ BÅDE",
    status: "open",
    desc: "Belgisk ölkultur i industriell tegelmiljö. Brygger Wit, Blonde, Amber och Quadrupels på plats med moules-frites."
  },
  {
    name: "Khoai",
    category: "Craft Beer",
    district: "Bình Thạnh",
    address: "Phạm Viết Chánh-området, Bình Thạnh",
    price: "💰",
    tag: "🖤 NI",
    status: "open",
    desc: "Intim kvarterspärla med vintage-möbler och handplockat utbud från små oberoende vietnamesiska mikrobryggerier."
  },
  {
    name: "Rogue Saigon",
    category: "Craft Beer",
    district: "District 1",
    address: "13 Nguyễn Quang Bích / Pasteur, District 1",
    price: "💰💰",
    tag: "🖤 NI",
    status: "closed",
    desc: "Hantverksöl i rå betongbyggnad med takterrass.",
    note: "❌ Stängt permanent. Lokalen har tagits över av en japansk rooftop-izakaya som heter RONIN."
  },
  {
    name: "Winking Seal Beer Co.",
    category: "Craft Beer",
    district: "District 1",
    address: "50 Đặng Thị Nhu, District 1",
    price: "💰",
    tag: "🖤 NI",
    status: "closed",
    desc: "Liten craft beer-bar känd för Dragon Fruit Pale Ale.",
    note: "❌ Baren i District 1 har stängt (märket finns främst på burk/grossist)."
  },

  // ================= SPEAKEASIES & VIN =================
  {
    name: "Snuffbox",
    category: "Speakeasies & Vin",
    district: "District 1",
    address: "14 Tôn Thất Đạm, District 1",
    price: "💰💰",
    tag: "🖤 NI",
    status: "open",
    desc: "Gömd en trappa upp i ett slitet 1950-talshus. Mörk 1920-talsmiljö med topp-mixologer och lounge-DJs."
  },
  {
    name: "The Iron Bank – Cocktail Vault",
    category: "Speakeasies & Vin",
    district: "District 1",
    address: "47 Tôn Thất Đạm (översta våningen), District 1",
    price: "💰💰",
    tag: "🖤 NI",
    status: "open",
    desc: "Tung metallucka in till rå industriell verkstad med levande ljus. Bartenderna improviserar drinkar efter er smak."
  },
  {
    name: "Rabbit Hole",
    category: "Speakeasies & Vin",
    district: "District 1",
    address: "138 Nam Kỳ Khởi Nghĩa (källare), District 1",
    price: "💰💰💰",
    tag: "🖤 NI",
    status: "open",
    desc: "Lyxig underjordisk bar med Alice i Underlandet-tema och knivskarpa klassiska cocktails."
  },
  {
    name: "The Alley Cocktail Bar & Kitchen",
    category: "Speakeasies & Vin",
    district: "District 1",
    address: "63/8 Pasteur, District 1",
    price: "💰💰",
    tag: "🖤 NI",
    status: "open",
    desc: "Längst in i en extremt smal gränd. Intim jazzbar-vibe med drinkar på citrongräs och chili."
  },
  {
    name: "Tamarind (Me – Drink and Chill)",
    category: "Speakeasies & Vin",
    district: "District 1",
    address: "33 Nguyễn Trung Trực (ovanpå Pho-restaurang), District 1",
    price: "💰💰",
    tag: "🖤 NI",
    status: "open",
    desc: "Gå rakt igenom en vanlig Pho-restaurang och upp för baktrappan till en intim cocktailbar."
  },
  {
    name: "2 Lam Son (Park Hyatt)",
    category: "Speakeasies & Vin",
    district: "District 1",
    address: "2 Lam Son Square (Park Hyatt Saigon), District 1",
    price: "💰💰💰",
    tag: "🖤 NI",
    status: "new",
    desc: "Snygg, sofistikerad hotellbar känd för sina martinis och framför allt 'Champagne on Fridays'.",
    note: "✨ Nytt tips för er sparkling/champagne-kväll!"
  },
  {
    name: "MAD Wine Bar & Eatery",
    category: "Speakeasies & Vin",
    district: "Thảo Điền",
    address: "63 Xuân Thủy, Thảo Điền, District 2",
    price: "💰💰💰",
    tag: "🖤 NI",
    status: "new",
    desc: "En av Saigons bästa vinbarer med enormt utbud av grower Champagne, Crémant och naturvin samt grym mat.",
    note: "✨ Nytt tips för er mousserande/vin-kväll!"
  },
  {
    name: "The Refinery",
    category: "Speakeasies & Vin",
    district: "District 1",
    address: "74 Hai Bà Trưng (innergård), District 1",
    price: "💰💰",
    tag: "🖤 NI",
    status: "new",
    desc: "Inrymd i en gammal fransk opiumfabrik från 1800-talet med industriell innergård — perfekt för en flaska franskt mousserande.",
    note: "✨ Nytt tips som kombinerar industriell historia och champagne!"
  },

  // ================= KLUBB & MUSIK =================
  {
    name: "The Observatory",
    category: "Klubb & Musik",
    district: "District 1",
    address: "85 Cách Mạng Tháng Tám, District 1",
    price: "💰💰",
    tag: "🖤 NI",
    status: "closed",
    desc: "Saigons legendariska undergroundklubb för house och techno.",
    note: "❌ Stängde permanent i slutet av oktober 2026 efter 13 år p.g.a. höjda hyror."
  },
  {
    name: "Arcan Saigon",
    category: "Klubb & Musik",
    district: "Bình Thạnh / D1",
    address: "41–43 Nam Kỳ Khởi Nghĩa (2nd fl), District 1",
    price: "💰💰",
    tag: "🖤 NI",
    status: "changed",
    desc: "Rå undergroundklubb för icke-kommersiell techno, trance och alternativ klubbkultur.",
    note: "⚠️ Originalet i Bình Thạnh stängde i mars 2025, men Arcan har återuppstått centralt på 41–43 Nam Kỳ Khởi Nghĩa (D1). Kolla Resident Advisor inför helgen!"
  },
  {
    name: "Khu 13",
    category: "Klubb & Musik",
    district: "District 1",
    address: "175 Phạm Ngũ Lão, District 1",
    price: "💰💰",
    tag: "🖤 NI",
    status: "changed",
    desc: "Kompromisslös Berlin-underground i rå betong och metallgaller för tung techno.",
    note: "⚠️ Tidigare väldigt aktiv, men många undergroundkollektiv roterar lokaler. Dubbelkolla på Resident Advisor / Instagram innan ni går."
  },
  {
    name: "Úm Ba La (Umbala)",
    category: "Klubb & Musik",
    district: "Thảo Điền",
    address: "Thảo Điền, District 2",
    price: "💰",
    tag: "🖤 NI",
    status: "open",
    desc: "Kreativt undergroundställe som blandar psykedelisk rock, indie, techno och Drum & Bass."
  },
  {
    name: "Yoko Cafe (Yoko Bar)",
    category: "Klubb & Musik",
    district: "District 3",
    address: "22A Nguyễn Thị Diệu, District 3",
    price: "💰",
    tag: "🖤 NI",
    status: "open",
    desc: "Klassiskt hipsterkafé på dagen som blir en intim livescen för indierock, post-punk och experimentella band på kvällen."
  },
  {
    name: "Luu Bar / Luu Club",
    category: "Klubb & Musik",
    district: "Bình Thạnh",
    address: "Phạm Viết Chánh, Bình Thạnh",
    price: "💰💰",
    tag: "🖤 NI",
    status: "new",
    desc: "Intim DJ-ledd undergroundbar som blivit nya stammishaket för Saigons lokala house- och techno-scen.",
    note: "✨ Nytt tips som ersättare för Observatory/Arcan."
  },
  {
    name: "The Lighthouse Saigon",
    category: "Klubb & Musik",
    district: "District 1",
    address: "104 Nam Kỳ Khởi Nghĩa, District 1",
    price: "💰💰",
    tag: "🖤 NI",
    status: "new",
    desc: "Mörkt, svettigt dansgolv + liten rooftop. Lokala kollektiv som Heart Beat Saigon kör ofta minimal och techno här.",
    note: "✨ Nytt tips för mörk elektronisk musik."
  },
  {
    name: "SOMA Saigon",
    category: "Klubb & Musik",
    district: "Thảo Điền",
    address: "6B Lê Văn Miến, Thảo Điền",
    price: "💰",
    tag: "🖤 NI",
    status: "new",
    desc: "Avslappnat konst- och musikhus med open decks, alternativa DJ-sets och kulturkvällar.",
    note: "✨ Nytt tips för alternativ musik & community."
  },
  {
    name: "APLUS Saigon",
    category: "Klubb & Musik",
    district: "District 1",
    address: "492 Võ Văn Kiệt, District 1",
    price: "💰💰💰",
    tag: "⭐ BÅDE",
    status: "new",
    desc: "Stort ljudsystem och hög produktion som ofta bokar tunga internationella techno-DJs. Kolla line-up för att pricka en ren technokväll.",
    note: "✨ Nytt tips om ni vill ha stor klubbproduktion."
  },

  // ================= KAFFE & BRUTALISM =================
  {
    name: "The Workshop Coffee",
    category: "Kaffe & Brutalism",
    district: "District 1",
    address: "27 Ngô Đức Kế (översta våningen), District 1",
    price: "💰",
    tag: "🖤 NI",
    status: "open",
    desc: "Stans bästa 'industrial chic' i ett gammalt kolonialhus: enorma fabriksfönster, takstolar och kaffebar i gjuten betong."
  },
  {
    name: "Okkio Caffe",
    category: "Kaffe & Brutalism",
    district: "Thảo Điền & D1",
    address: "Xuân Thủy (Thảo Điền) & Lê Lợi / Đồng Khởi (D1)",
    price: "💰",
    tag: "🖤 NI",
    status: "open",
    desc: "Retro-futuristisk minimalism inspirerad av Wong Kar-wais film 2046 — krackelerad betong, mörkrött tegel och stål."
  },
  {
    name: "XLIII Specialty Coffee",
    category: "Kaffe & Brutalism",
    district: "District 1 & Thảo Điền",
    address: "Pasteur (D1) & Thảo Điền",
    price: "💰💰",
    tag: "🖤 NI",
    status: "open",
    desc: "Tidigare 43 Factory. Extremt nördigt specialty coffee i stilren miljö — perfekt första stopp på en coffee crawl."
  },
  {
    name: "Naii Specialty Coffee",
    category: "Kaffe & Brutalism",
    district: "District 1",
    address: "Gränd vid Lê Lợi, District 1",
    price: "💰",
    tag: "🖤 NI",
    status: "open",
    desc: "Litet specialty-kafé gömt i en gränd i centrala District 1."
  },
  {
    name: "Tonkin Specialty Coffee",
    category: "Kaffe & Brutalism",
    district: "District 1",
    address: "Lý Tự Trọng, District 1",
    price: "💰",
    tag: "🖤 NI",
    status: "open",
    desc: "Bra centralt stopp känt för både specialty-brygg och riktigt bra egg coffee."
  },
  {
    name: "Cà Phê Đỗ Phủ (Vapenbunkern)",
    category: "Kaffe & Brutalism",
    district: "District 1",
    address: "113A Đặng Dung, District 1",
    price: "💰",
    tag: "🖤 NI",
    status: "open",
    desc: "Vintagecafé som under Vietnamkriget var hemligt högkvarter för Viet Cong. Utforska dolda underjordiska vapenbunkrar gratis."
  },
  {
    name: "The Cocoa Project",
    category: "Kaffe & Brutalism",
    district: "District 1",
    address: "District 1",
    price: "💰💰",
    tag: "🖤 NI",
    status: "new",
    desc: "Inrymt i en restaurerad 1950-tals modernistvilla där rå betong och originalstruktur skalats fram.",
    note: "✨ Nytt tips för brutalistisk & modernistisk arkitektur."
  },
  {
    name: "Every Half Coffee Roasters",
    category: "Kaffe & Brutalism",
    district: "District 1",
    address: "Ngô Văn Năm, District 1",
    price: "💰",
    tag: "🖤 NI",
    status: "new",
    desc: "Minimalistisk brutalism med råa betongblock och riktigt bra vietnamesiskt specialty coffee.",
    note: "✨ Nytt tips för betongestetik + toppkaffe."
  },
  {
    name: "Linh Coffee Shop",
    category: "Kaffe & Brutalism",
    district: "District 1",
    address: "Nära Turtle Lake, District 1",
    price: "💰",
    tag: "🖤 NI",
    status: "new",
    desc: "Bevarad 1960-talsstruktur med rå betong, järngaller och tvättad sten.",
    note: "✨ Nytt tips för mid-century modernism."
  },

  // ================= MAT & STREETFOOD =================
  {
    name: "Anan Saigon",
    category: "Mat & Streetfood",
    district: "District 1",
    address: "89 Tôn Thất Đạm, District 1",
    price: "💰💰💰",
    tag: "⭐ BÅDE",
    status: "open",
    desc: "Vietnams första Michelin-stjärnerestaurang. Modern fine-dining på streetfood (bl.a. 100-dollar-Pho). Boka veckor i förväg!"
  },
  {
    name: "Cục Gạch Quán",
    category: "Mat & Streetfood",
    district: "District 1",
    address: "10 Đặng Tất, District 1",
    price: "💰💰",
    tag: "⭐ BÅDE",
    status: "open",
    desc: "Michelin Bib Gourmand-belönad traditionell vietnamesisk husmanskost i en lummig gammal fransk kolonialvilla."
  },
  {
    name: "The Deck Saigon",
    category: "Mat & Streetfood",
    district: "Thảo Điền",
    address: "38 Nguyễn Ư Dĩ, Thảo Điền, District 2",
    price: "💰💰💰",
    tag: "⭐ BÅDE",
    status: "open",
    desc: "Exklusiv restaurang på trädäck precis vid Saigonfloden. Tips: Sunset Happy Hour kl. 16:00–19:00."
  },
  {
    name: "Bếp Mẹ Ỉn",
    category: "Mat & Streetfood",
    district: "District 1",
    address: "136/9 Lê Thánh Tôn (gränd nära Ben Thanh), District 1",
    price: "💰",
    tag: "⭐ BÅDE",
    status: "open",
    desc: "Bib Gourmand-listad och färgstark restaurang med autentisk streetfood (som Bánh Xèo) i bekväm miljö."
  },
  {
    name: "Vĩnh Khánh Food Street",
    category: "Mat & Streetfood",
    district: "District 4",
    address: "Đường Vĩnh Khánh, District 4",
    price: "💰",
    tag: "🖤 NI",
    status: "open",
    desc: "Saigons skaldjurs- och snigelmecka över 1 km gata. Missa inte Michelin-rekommenderade Ốc Oanh (534 Vĩnh Khánh). Bäst efter kl. 18:00."
  },
  {
    name: "Hồ Thị Kỷ Food Street",
    category: "Mat & Streetfood",
    district: "District 10",
    address: "Hẻm 52 Hồ Thị Kỷ, District 10",
    price: "💰",
    tag: "🖤 NI",
    status: "open",
    desc: "Blomstermarknad på dagen, intensiv streetfood-nattmarknad efter kl. 18:00 med hundratals stånd."
  },
  {
    name: "Xóm Chiếu Market (Alley 200)",
    category: "Mat & Streetfood",
    district: "District 4",
    address: "Chợ Xóm Chiếu, Đinh Lễ, District 4",
    price: "💰",
    tag: "🖤 NI",
    status: "open",
    desc: "Lokalt matparadis med enorm täthet av Phở, Bún Bò Huế och Chè. Nästan inga västerländska turister."
  },
  {
    name: "Ben Nghe Street Food Market",
    category: "Mat & Streetfood",
    district: "District 1",
    address: "134 Nam Kỳ Khởi Nghĩa, District 1",
    price: "💰",
    tag: "🧳 TURIST",
    status: "open",
    desc: "Städad innergård under tak med ca 30 streetfood-stånd, bord, stolar och kall öl. Perfekt mjukstart."
  },

  // ================= MARKNADER =================
  {
    name: "Bình Tây Market (Chợ Bình Tây)",
    category: "Marknader",
    district: "District 6 (Chợ Lớn)",
    address: "57A Tháp Mười, District 6",
    price: "💰",
    tag: "⭐ BÅDE",
    status: "open",
    desc: "Chinatowns gigantiska grossistmarknad i kinesisk-fransk stil. Säckvis med torkade kryddor, svamp och örter. Bäst kl. 09:00–11:00."
  },
  {
    name: "Hòa Bình Market (Chợ Hòa Bình)",
    category: "Marknader",
    district: "District 5 (Chợ Lớn)",
    address: "37 Đường Bạch Vân, District 5",
    price: "💰",
    tag: "🖤 NI",
    status: "open",
    desc: "En av Chinatowns äldsta marknader med stor avdelning för kryddor och kinesiska örter samt lokal dim sum-mathall."
  },
  {
    name: "Tân Định Market (Chợ Tân Định)",
    category: "Marknader",
    district: "District 3",
    address: "Nguyễn Hữu Cầu, District 3",
    price: "💰",
    tag: "⭐ BÅDE",
    status: "open",
    desc: "Anrik marknad nära den rosa kyrkan med bra mat- och kryddavdelning på baksidan."
  },

  // ================= SHOPPING & GOTH =================
  {
    name: "The New Playground",
    category: "Shopping & Goth",
    district: "District 1",
    address: "26 Lý Tự Trọng (källare) & Vincom Đồng Khởi",
    price: "💰💰",
    tag: "🖤 NI",
    status: "open",
    desc: "Underjordisk streetwear-marknad i rå betong, stålkedjor och lysrör. Kolla märken som Hades, Unkrush och Uncover."
  },
  {
    name: "Rock Ba Ba",
    category: "Shopping & Goth",
    district: "Bình Thạnh",
    address: "Room 1.5, Fl 1, Chung Cư Miếu Nổi, Vũ Huy Tấn",
    price: "💰💰",
    tag: "🖤 NI",
    status: "open",
    desc: "Vietnams första renodlade Gothic- och Darkwear-märke. Korsetter, asymmetriska kappor, smycken och två svarta katter i butiken."
  },
  {
    name: "Compound Garment",
    category: "Shopping & Goth",
    district: "District 1",
    address: "143 Nguyễn Công Trứ, District 1",
    price: "💰💰",
    tag: "🖤 NI",
    status: "open",
    desc: "Brutalistisk butik i en gränd där dekonstruerade svarta plagg hänger på byggnadsställningar mot naken betong."
  },
  {
    name: "11 Garmentory",
    category: "Shopping & Goth",
    district: "Phú Nhuận",
    address: "Nguyễn Đình Chính, Phú Nhuận",
    price: "💰💰",
    tag: "🖤 NI",
    status: "changed",
    desc: "Rå, kurerad lagerlokal med oberoende vietnamesiska designers: mörk denim, techwear och asymmetriska snitt.",
    note: "⚠️ Ligger i Phú Nhuận (Nguyễn Đình Chính), inte District 3."
  },
  {
    name: "SPOT HIDEOUT – Vintage Store",
    category: "Shopping & Goth",
    district: "District 1",
    address: "2nd fl, 145/14 Trần Quang Khải, District 1",
    price: "💰💰💰",
    tag: "🖤 NI",
    status: "open",
    desc: "Kurerad archive-vintage bakom en mopedparkering med fokus på Yohji Yamamoto, Comme des Garçons och Rick Owens."
  },
  {
    name: "67 Percent Flagship Store",
    category: "Shopping & Goth",
    district: "District 1",
    address: "Lê Thánh Tôn, District 1",
    price: "💰💰💰",
    tag: "🖤 NI",
    status: "open",
    desc: "Minimalistisk archive-butik med begränsade upplagor av mörka läderjackor, råa jeans och avantgardistisk edge."
  },
  {
    name: "Saigon Concept & Oh Quao",
    category: "Shopping & Goth",
    district: "Thảo Điền",
    address: "14 Trần Ngọc Diện, Thảo Điền, District 2",
    price: "💰💰",
    tag: "⭐ BÅDE",
    status: "open",
    desc: "Grönt utomhuskomplex med oberoende designbutiker, Kashew Cheese Deli och Oh Quao (konsttryck & souvenirer av 100+ lokala konstnärer)."
  },

  // ================= DJURKAFÉER & NÖJEN =================
  {
    name: "Kapi Café (Capybara-kafé)",
    category: "Djurkaféer & Nöjen",
    district: "Thảo Điền",
    address: "26 Đường số 10, Thảo Điền, District 2",
    price: "💰",
    tag: "🖤 NI",
    status: "open",
    desc: "Vietnams första Capybara-café i en inhägnad flodvilla (fri golfbils-shuttle). Klappa och mata vattensvin vid deras pool (~110 kr inkl. fika)."
  },
  {
    name: "Babo Café (Reptilkafé)",
    category: "Djurkaféer & Nöjen",
    district: "HCMC",
    address: "HCMC (The BaBo Cafe)",
    price: "💰",
    tag: "🖤 NI",
    status: "open",
    desc: "Mysigt reptilkafé där personalen hjälper er att hålla ofarliga ormar, ödlor, leguaner, grodor och spindlar."
  },
  {
    name: "Pet Me Cafe",
    category: "Djurkaféer & Nöjen",
    district: "Thảo Điền",
    address: "21 Nguyễn Bá Huân, Thảo Điền",
    price: "💰",
    tag: "🖤 NI",
    status: "closed",
    desc: "Papegojor, landsköldpaddor och leguaner.",
    note: "❌ De ursprungliga Pet Me-kaféerna har stängt/avvecklats. Satsa på Kapi Café eller Babo Café istället!"
  },
  {
    name: "Saigon Outcast",
    category: "Djurkaféer & Nöjen",
    district: "Thảo Điền",
    address: "188/1 Nguyễn Văn Hưởng, Thảo Điền",
    price: "💰",
    tag: "🖤 NI",
    status: "open",
    desc: "Legendarisk utomhusyta av rostiga fraktcontainrar vid floden med bouldering, skate-ramp, craft beer och livemusik."
  },
  {
    name: "Sip N Play",
    category: "Djurkaféer & Nöjen",
    district: "Thảo Điền",
    address: "Xuân Thủy, Thảo Điền, District 2",
    price: "💰",
    tag: "🖤 NI",
    status: "open",
    desc: "Spelkafé med över 200 brädspel, PS5/Switch/Xbox, kaffe och craft beer. Perfekt undan eftermiddagshettan."
  },
  {
    name: "Oishi Town",
    category: "Djurkaféer & Nöjen",
    district: "Thảo Điền",
    address: "Hẻm 28 Thảo Điền, District 2",
    price: "💰💰",
    tag: "⭐ BÅDE",
    status: "open",
    desc: "Dold japansk gränd med träportar, lyktor, ramen, sushi och minimalistiska matcha-tehuset Cafe 1/4."
  },
  {
    name: "Suối Tiên Theme Park",
    category: "Djurkaféer & Nöjen",
    district: "Thủ Đức (Östra HCMC)",
    address: "Suối Tiên Station (Metro Line 1)",
    price: "💰",
    tag: "🖤 NI",
    status: "open",
    desc: "Bisarrt buddhist-tivoli med jättedrakar, Unicorn Palace (18 nivåer av helvetet) och krokodilmatning. Nås nu superenkelt med nya Metro Line 1!"
  },
  {
    name: "Đầm Sen Cultural & Water Park",
    category: "Djurkaféer & Nöjen",
    district: "District 11",
    address: "3 Hòa Bình, District 11",
    price: "💰",
    tag: "⭐ BÅDE",
    status: "open",
    desc: "Klassiskt lokalt tivoli och stor vattenpark med branta rutschbanor (ca 100 kr). Tas via Grab/taxi."
  },

  // ================= SPA & MASSAGE =================
  {
    name: "AN’s Spa",
    category: "Spa",
    district: "District 1",
    address: "18Bis/13 Nguyễn Thị Minh Khai, District 1",
    price: "💰💰",
    tag: "⭐ BÅDE",
    status: "open",
    desc: "Knäpptyst oas känd för traditionell vietnamesisk massage med varma stenar, örter och skalpmassage."
  },
  {
    name: "Miu Miu Spa",
    category: "Spa",
    district: "District 1",
    address: "4 Chu Mạnh Trinh (Miu Miu 1 & 2), District 1",
    price: "💰💰",
    tag: "⭐ BÅDE",
    status: "open",
    desc: "Spa-institution med önskat tryck-diagram och strikt 'No Tip'-policy. Boka 1–2 dagar i förväg!"
  },
  {
    name: "The Privé Spa",
    category: "Spa",
    district: "District 1",
    address: "22 Nguyễn An Ninh (nära Ben Thanh), District 1",
    price: "💰💰",
    tag: "⭐ BÅDE",
    status: "open",
    desc: "Chic salong specialiserad på Luxury Head Spa (Gội đầu dưỡng sinh) med minivattenfall och nackmassage."
  },

  // ================= SEVÄRDHETER & UTFLYKTER =================
  {
    name: "Independence Palace",
    category: "Utflykter & Öar",
    district: "District 1",
    address: "135 Nam Kỳ Khởi Nghĩa, District 1",
    price: "💰",
    tag: "⭐ BÅDE",
    status: "open",
    desc: "1960-talsmodernism, betong och historia från Vietnamkrigets slut."
  },
  {
    name: "War Remnants Museum",
    category: "Utflykter & Öar",
    district: "District 3",
    address: "28 Võ Văn Tần, District 3",
    price: "💰",
    tag: "🧳 TURIST",
    status: "open",
    desc: "Starkt och tungt museum om Vietnamkriget — viktigt för sammanhanget."
  },
  {
    name: "Central Post Office & Book Street",
    category: "Utflykter & Öar",
    district: "District 1",
    address: "2 Công xã Paris, District 1",
    price: "💰",
    tag: "🧳 TURIST",
    status: "open",
    desc: "Klassisk fransk kolonial byggnad, kombinera med bokgatan och gågatan Nguyễn Huệ."
  },
  {
    name: "Côn Đảo (3 dagar)",
    category: "Utflykter & Öar",
    district: "Ö utanför sydkusten",
    address: "Phu Quy Express från Nhà Rồng Port (D4)",
    price: "💰💰",
    tag: "🖤 NI",
    status: "changed",
    desc: "Paradisö, dykning (Con Dao Dive Center), gamla kolonialfängelser, Hang Duong Cemetery, stranden Đầm Trầu och hotell The Secret Con Dao.",
    note: "⚠️ Färjan Phu Quy Express (5h 15m) är pausad sept 2026–12 feb 2027 och återstartar 13 feb 2027! Avgår HCMC → Côn Đảo 06:30 (mån, ons, lör) och tillbaka 12:00 (tis, tor, sön). Ha 1–2 dagars marginal före hemflyget!"
  },
  {
    name: "Mũi Né / Phan Thiết (8–9 dagar)",
    category: "Utflykter & Öar",
    district: "Kusten österut (2,5h)",
    address: "Limousine-minivan via Vexere (t.ex. Bamboo Village Resort)",
    price: "💰💰",
    tag: "⭐ BÅDE",
    status: "open",
    desc: "White & Red Sand Dunes (ATV!), Fairy Stream (Suối Tiên), fiskebyn, kitesurf (bäst nov–apr) och löjligt billig skaldjurs-BBQ."
  },
  {
    name: "Mekongdeltat (Bến Tre / Cần Thơ)",
    category: "Utflykter & Öar",
    district: "Söderut (1,5–2h+)",
    address: "Bến Tre eller övernattning i Cần Thơ",
    price: "💰💰",
    tag: "⭐ BÅDE",
    status: "open",
    desc: "Kokospalmer, smala kanaler och Cái Răng Floating Market tidigt på morgonen. Välj liten grupp eller privat tur."
  },
  {
    name: "Củ Chi-tunnlarna & Skjutbana (+ Cao Đài)",
    category: "Utflykter & Öar",
    district: "Norrut (1,5–2,5h)",
    address: "Củ Chi / Tây Ninh",
    price: "💰💰",
    tag: "⭐ BÅDE",
    status: "open",
    desc: "Underjordiska tunnlarna + skjutbana (AK-47/M16). Kan kombineras med färgglada Cao Đài-templet i Tây Ninh och berget Núi Bà Đen (linbana)."
  },
  {
    name: "Tân Lập Floating Village",
    category: "Utflykter & Öar",
    district: "Long An (ca 2h västerut)",
    address: "Tân Lập, Long An",
    price: "💰",
    tag: "🖤 NI",
    status: "open",
    desc: "Översvämmad melaleuca-skog med 5 km upphöjd betongstig genom trädtopparna och roddbåt bland lotusblommor."
  },
  {
    name: "Vàm Sát i Cần Giờ (Mangrove & Krokodiler)",
    category: "Utflykter & Öar",
    district: "Söderut (1,5–2h)",
    address: "Cần Giờ Unesco-biosfärområde",
    price: "💰",
    tag: "🖤 NI",
    status: "open",
    desc: "Snabbåt genom mangroven, bur-båt där ni matar saltvattenskrokodiler och torn med tusentals vilda fladdermöss."
  },
  {
    name: "Cát Tiên National Park (1 natt)",
    category: "Utflykter & Öar",
    district: "Norrut (2,5–3h)",
    address: "Cát Tiên, Đồng Nai",
    price: "💰💰",
    tag: "🖤 NI",
    status: "open",
    desc: "Äkta djungel, gibbonapor och natt-safari i öppen jeep med strålkastare. Bo på eco-lodge vid floden."
  },
  {
    name: "Trị An-sjön & Mã Đà-skogen (1 natt)",
    category: "Utflykter & Öar",
    district: "Nordost (ca 2h)",
    address: "Hồ Trị An, Đồng Nai",
    price: "💰",
    tag: "🖤 NI",
    status: "open",
    desc: "Glamping, kajak/SUP i solnedgången och grillning vid sjön."
  },
  {
    name: "Vũng Tàu & Hồ Tràm",
    category: "Utflykter & Öar",
    district: "Kusten (1h 45m med båt)",
    address: "Snabbbåt Greenlines DP från District 1",
    price: "💰💰",
    tag: "⭐ BÅDE",
    status: "open",
    desc: "Kuststad med stor Jesusstaty, linbana och klippkantsrestaurangen Gành Hào för färska skaldjur."
  }
];

const PRACTICAL = [
  {
    title: "📱 Appar att ladda ner före avresa",
    items: [
      "<strong>Grab & Xanh SM:</strong> Boka taxi/mopedtaxi till fasta priser (Xanh SM har eldrivna VinFast-bilar). Koppla svenskt kort i förväg.",
      "<strong>Vexere:</strong> Bästa appen på engelska för bussar, tåg och D-Car Limousine-minibuss till Mui Ne.",
      "<strong>Klook:</strong> Boka dagsutflykter, inträden och linbanor smidigt med digitala biljetter.",
      "<strong>Google Maps & Översätt:</strong> Ladda ner HCMC, Côn Đảo & Mui Ne som offline-kartor samt vietnamesiska offline för kameraöversättning av menyer.",
      "<strong>Zalo:</strong> Vietnams WhatsApp — används av Airbnb-värdar, chaufförer och span.",
      "<strong>Revolut / Wise:</strong> Bättre växlingskurs till VND utan storbankernas dolda avgifter."
    ]
  },
  {
    title: "🧳 Praktiskt inför mars 2027",
    items: [
      "<strong>Visumfritt 45 dagar:</strong> Svenska medborgare reser in visumfritt upp till 45 dagar (pass giltigt minst 6 månader från hemresa).",
      "<strong>e-SIM / SIM-kort:</strong> Skaffa e-SIM (Airalo/Nomad) eller fysiskt Viettel/Vinaphone-SIM på flygplatsen (ca 100–150 kr).",
      "<strong>Klädkod nattliv:</strong> Smart casual (långbyxor + hela skor/rena sneakers) för finare takbarer och klubbar.",
      "<strong>Marginal före hemflyg:</strong> Lägg aldrig Côn Đảo-båten samma dag som internationella hemflyget — ha 1–2 dagars marginal i HCMC.",
      "<strong>Underground-event:</strong> Sök nära resan på <em>Resident Advisor</em>, Instagram & Facebook (t.ex. <em>darkwave Saigon, industrial techno Saigon, Heart Beat Saigon</em>)."
    ]
  },
  {
    title: "🏆 Resans grundregler",
    items: [
      "☕ Börja dagen med kaffe (cà phê sữa đá, bạc xỉu, egg/coconut coffee).",
      "🏭 Leta efter något konstigt eller brutalistiskt.",
      "🍜 Streetfood-kväll: ät en rätt → promenera → en rätt → öl → kaffe → cocktail. Boka inte bord.",
      "🍺 Drick lokal vietnamesisk craft beer.",
      "🖤 Leta efter mörk, alternativ musik & lokala gränder (titta uppåt på 2:a–3:e våningen!).",
      "🥂 Avsluta ibland med något riktigt lyxigt (champagne eller rooftop)."
    ]
  }
];
