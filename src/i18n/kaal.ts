import { ru, type Block, type Dict, type Opt, type Section } from "./ru";

export const kaal: Dict = {
  meta: {
    title: "Ashıqxatlar",
    description: "Sovet pochtası usılındaǵı Jańa jıl ashıqxatı: súwret, qoljazba qutlıqlaw, marka hám shtamp. 3D awdarıw, video, PDF hám jiberiw ushın silteme.",
  },
  lang: "Sayt tili",
  editor: {
    pageTitle: "Ashıqxat jasaw",
    title: "Jańa jıl pochtası",
    lead: "Sovet pochtası usılındaǵı ashıqxat: aldı tárepi, qoljazba qutlıqlawlı arqa tárepi, 3D awdarıw, video hám qutlıqlawlı paraq.",
    tabs: { front: "Aldı tárepi", back: "Arqa tárepi", full: "Tolıq", nb: "Paraq" },
    loadingFonts: "Shriftler júklenip atır…",
    greeting: {
      legend: "Qutlıqlaw",
      preset: "Qutlıqlaw tekstin saylań yamasa ózińizdikin jazıń",
      custom: "Óz tekstińiz",
      text: "Tekst (hár bir qatar jańa qatardan)",
      signPrefix: "Qoltańbadan aldın",
      signPrefixPh: "Húrmet penen,",
      sign: "Qoltańba (kimnen)",
      signAlign: "Qoltańba ornı",
      signAlignOpts: [["left", "shepte"], ["right", "ońda"]] as Opt[],
      heart: "Júrekshe",
      prefixes: ru.editor.greeting.prefixes,
    },
    backs: {
      legend: "Arqa tárepiniń bezegi", // TODO: проверить носителем
      aria: "Arqa tárep: ", // TODO: проверить носителем
      names: { classic: "Sovet klassikası", card60: "60-jıllardıń pochta kartochkası", minimal: "Minimalizm", garland: "Archa girlyandası", ornament: "Shıǵıs naǵısı", night: "Bayram túni", letter: "Mánzilsiz xat", kraft: "Kraft «Avia»", ramhorn: "Қошқар мүйиз", stitch: "Keste", geo: "Qara naǵıs" } as Record<string, string>, // TODO: проверить носителем
    },
    address: {
      legend: "Mánzil hám marka",
      to: "Kimge",
      addr: "Qayaqqa",
      addrPh: "Nókis q., ... kóshesi",
      zip: "Indeks (6 san)",
      zipPh: "230100",
      stamp: "Pochta markası",
      stampAria: "Marka: ",
      stampLabel: "Markadaǵı jazıw",
      stampLabels: ru.editor.address.stampLabels,
      postmark: "Shtamp",
      pmDate: "Shtamptaǵı sáne",
      noAddr: "Bul úlgide mánzil joq", // TODO: проверить носителем
    },
    front: {
      legend: "Aldı tárepi",
      picture: "Súwret",
      cats: { drawn: "Sızılǵan", soviet: "Sovet dáwiri", modern: "Zamanagóy", y2027: "2027-jıl", own: "Ózińizdiki" },
      scenes: [["forest", "Kúndizgi qısqı toǵay"], ["night", "Jańa jıl túni"], ["tree", "Bezelgen arsha"], ["snowman", "Qar adam"], ["flakes", "Qar ushqınları"]] as Opt[],
      empty: "Bul toplamda házirshe súwret joq.",
      manifestError: "Súwretlerdi júklew múmkin bolmadı. Internetti tekserip, betti jańalań.",
      upload: "Telefon yamasa kompyuterden súwret júkleń",
      ownName: "Siziń súwretińiz",
      clearOwn: "Súwretti alıp taslaw",
      orient: "Ashıqxat jaǵdayı",
      orientOpts: [["auto", "Súwretke qarap avtomat"], ["land", "Gorizontal"], ["port", "Vertikal"]] as Opt[],
      title: "Jazıw",
      titleFont: "Jazıw shrifti",
      titleFonts: [["Marck Script", "Kalligrafiya"], ["Lobster", "Retro"], ["Pacifico", "Qılqalam"], ["Great Vibes", "Monogramma"], ["Ruslan Display", "Ertek"], ["Kelly Slab", "Plakat"], ["PT Sans", "Baspa"]] as Opt[],
      titlePos: "Ornı",
      titlePosOpts: [["top", "Joqarıda, ortada"], ["topleft", "Joqarıda, shepte"], ["topright", "Joqarıda, ońda"], ["center", "Orayda"], ["bottom", "Tómende, ortada"], ["bottomleft", "Tómende, shepte"], ["bottomright", "Tómende, ońda"]] as Opt[],
      titleArc: "Forması",
      titleArcOpts: [["line", "Tuwrı"], ["arc", "Doǵa boyınsha"]] as Opt[],
      outline: "Kontur",
      outlineOpts: [["white", "Aq"], ["dark", "Qoyı"], ["gold", "Altın reń"], ["none", "Kontursız"]] as Opt[],
      titleSize: "Jazıw ólshemi",
      titleColor: "Jazıw reńi",
      frame: "Ramka",
      frameOpts: [["none", "Ramkasız"], ["white", "Aq jiyek"], ["gold", "Altın reń"], ["flakes", "Múyeshlerde qar ushqınları"], ["garland", "Girlyanda"], ["ramhorn", "Қошқар мүйиз"], ["stitch", "Keste"], ["geo", "Qara naǵıs"]] as Opt[], // TODO: проверить носителем
    },
    spread: {
      legend: "Jayma hám video",
      layout: "Jaylasıwı",
      layoutOpts: [["row", "Qatar"], ["col", "Ústpe-úst"]] as Opt[],
      deskBg: "Fon",
      deskBgOpts: [["snow", "Qar"], ["wood", "Aǵash stol"], ["cloth", "Qızıl dasturxan"], ["white", "Aq"], ["dark", "Qoyı"]] as Opt[],
    },
    notebook: {
      legend: "Paraq",
      title: "Atama",
      date: "Sáne",
      rule: "Paraq túri",
      ruleOpts: [["grid", "Kletkalı"], ["lines", "Sızıqlı"], ["a4", "Aq A4 paraq"]] as Opt[],
    },
    paper: {
      legend: "Qaǵaz",
      tone: "Qaǵaz reńi",
      toneOpts: [["white", "Aq"], ["ivory", "Pil súyegi"], ["yellowed", "Sarǵayǵan"], ["old", "Áyyemgi"]] as Opt[],
      grain: "Dánlik",
      aging: "Eskiriw",
      worn: "Súykelgen shetler",
      siteMark: "Ashıqxatta sayt mekenjayı", // TODO: проверить носителем
    },
    hand: {
      legend: "Qoljazba",
      font: "Shrift",
      size: "Qoljazba ólshemi",
      ink: "Siya",
      reseed: "Qaytadan jazıw",
    },
    names: {
      hands: { "Bad Script": "Mektep", "Marck Script": "Qıya", Caveat: "Tez", Neucha: "Baspa háripler", Pangolin: "Balalarsha", "Amatic SC": "Jińishke", "Great Vibes": "Monogramma", Comforter: "Erkin sızıq", "Shantell Sans": "Flomaster", Kurale: "Tártipli" },
      inks: { "#2747b8": "Kók", "#4b3aa8": "Fiolet", "#22252b": "Qara", "#b3262b": "Qızıl", "#1f6b4a": "Jasıl", "#127a8a": "Pirúza", "#6b4226": "Sepiya", "#a8842a": "Altın", "#f3e7c4": "Aqshıl", "#ffffff": "Aq" }, // TODO: проверить носителем
      tcolors: { "#d23a63": "Malina", "#c62828": "Qızıl", gold: "Altın", silver: "Gúmis", "#2e86c9": "Kógildir", "#1f4e9e": "Kók", "#2f6b3f": "Arsha jasıl", "#6a3fa0": "Fiolet", "#e8711a": "Mandarin", "#ffffff": "Aq" },
      stamps: ["Arsha", "Qar ushqını", "Qar adam", "Saat", "Arsha oyınshıǵı", "Sıylıq", "Juldız", "Ay", "Qońıraw", "Sham"],
    },
    view: {
      back: "Ashıqxattıń arqa tárepi",
      front: "Ashıqxattıń aldı tárepi",
      nb: (i: number) => `${i}-paraq`,
      faceFront: "Aldı tárepi",
      faceBack: "Arqa tárepi",
      flipAria: "Ashıqxattı awdarıw",
      flipHint: "Awdarıw ushın ashıqxattı basıń.",
      spread: "Jayma: ashıqxattıń eki tárepi",
      saveHint: "Súwretti bılay da saqlawǵa boladı: telefonda uzaq basıń, kompyuterde tıshqannıń oń túymesi → «Súwretti saqlaw».",
    },
    video: {
      title: "Awdarılatuǵın video",
      note: "Ashıqxat aldı tárepi menen jatadı, awdarıladı, qutlıqlawdı kórsetedi hám qaytadı. Shama menen 8 sekund, Telegram hám WhatsApp ushın qolaylı.",
      record: "Video jazıw",
      download: "Videonı júklep alıw",
      recording: "Jazılıp atır…",
      done: (ext: string, mb: string) => `Tayın (${ext.toUpperCase()}, ${mb} MB).`,
      unsupported: "Bul brauzer video jaza almaydı. Chrome, Edge yamasa Safari-di baylap kóriń.",
      failed: "Videonı jazıw múmkin bolmadı.",
    },
    download: {
      title: "Júklep alıw",
      what: "Neni júklep alıw",
      whatOpts: [["front", "Aldı tárepi"], ["back", "Arqa tárepi"], ["both", "Eki tárepi"], ["spread", "Jayma (eki tárep bir súwrette)"], ["nb", "Paraq"]] as Opt[],
      note: "PDF «Eki tárepi» — haqıyqıy ashıqxat ólshemindegi eki bet (148 × 105 mm), eki tárepleme basıp shıǵarıw ushın qolaylı. PNG, JPG hám JFIF-te «Eki tárepi» — eki bólek fayl.",
      done: (fmt: string) => `Tayın: ${fmt.toUpperCase()}. Fayl júklewlerde kórinbese, súwretti uzaq basıp saqlań.`,
      failed: (msg: string) => `Bolmadı: ${msg}`,
      // TODO: проверить носителем
      send: "Jiberiw",
      tgHint: "Telegram-da fayl emes, súwret sıpatında jiberiń, sonda at jazıwı shıqpaydı",
      shareText: (url: string) => `Jańa jılıńız qutlı bolsın! Óz ashıqxatıńızdı jasań: ${url}`,
      files: { front: "Ashıqxat — aldı tárepi", back: "Ashıqxat — arqa tárepi", both: "Ashıqxat — eki tárepi", spread: "Ashıqxat — jayma", nb: "Ashıqxat — paraq", video: "Ashıqxat" },
    },
    share: {
      title: "Ashıqxat siltemesi",
      // TODO: проверить носителем
      note: "Ashıqxat saytta 90 kún saqlanadı. Onı siltemesi bar hár bir adam kóredi",
      saving: "Saqlanbaqta…",
      copy: "Kóshiriw",
      retry: "Jáne urınıp kóriw",
      get: "Silteme alıw",
      copied: "Silteme kóshirildi. Onı xabarǵa qoyıń.",
      manual: "Kóshirip bolmadı. Siltemeni belgilep, ózińiz kóshiriń.",
      failed: "Siltemeni jıynap bolmadı.",
      field: "Ashıqxat siltemesi",
    },
  },
  shared: {
    pageTitle: "Sizge ashıqxat",
    title: "Sizge ashıqxat!",
    loading: "Ashıqxat ashılmaqta…",
    broken: "Silteme buzılǵan yamasa tolıq emes. Onı qaytadan tolıq jiberiwin sorań.",
    make: "Óz ashıqxatıńızdı jasań",
    // TODO: проверить носителем
    missing: "Ashıqxat tabılmadı",
    missingNote: "Múmkin, silteme tolıq emes yamasa ashıqxatqa 90 kúnnen asqan.",
    pageMissing: "Bet tabılmadı", // TODO: проверить носителем
    pageMissingNote: "Saytta bunday bet joq. Siltemeni tekseriń.", // TODO: проверить носителем
  },
  share: {
    titleTail: "Jańa jılıńız qutlı bolsın!",
  },
  footer: {
    // TODO: проверить носителем
    stats: "Sayt statistika jıynaydı (Yandex Metrika).",
    more: "Tolıǵıraq",
    help: "Járdem",
  },
  // TODO: проверить носителем
  help: {
    title: "Járdem",
    toc: "Mazmunı",
    make: "Ashıqxat jasaw",
    sections: [
      { id: "make", h: "Ashıqxattı qalay jasaw kerek", body: ["Ashıqxat haqıyqıy pochta ashıqxatı sıyaqlı: aldında súwret, arqasında qolıńız benen jazılǵan qutlıqlawıńız, marka hám mánzil. Hámmesi brauzerde islenedi, dizimnen ótiw kerek emes.", { ol: ["**Aldı tárepi.** «Sızılǵan», «Sovet dáwiri», «Zamanagóy» yamasa «2027-jıl» toplamlarınan súwret saylań. Óz súwretińizdi de júklewińizge boladı: «Ózińizdiki» bólimi. Súwret tik bolsa, ashıqxat ta ózi tik boladı. Tómende jazıwdı, onıń shriftin, reńin, ornın hám ramkasın ózgertiwge boladı. Súwrette jazıw aldınnan bar bolsa, «Jazıw» maydanın bos qaldırıwǵa boladı.", "**Arqa tárepi.** Arqa tárepiniń bezegin saylań: sovet klassikası, 60-jıllardıń pochta kartochkası, archa girlyandası, shıǵıs naǵısları hám basqalar. «Qutlıqlaw tekstin saylań» diziminde orıs, ózbek hám qaraqalpaq tillerinde tayın qosıqlar hám tilekler bar. Óz tekstińizdi de jazıwıńızǵa boladı. «Qoltańba (kimnen)», «Kimge» hám «Qayaqqa» maydanların, indeksti toltırıń, marka hám shtamp saylań.", "**Qoljazba hám qaǵaz.** Qoljazba hám siya reńin saylań. «Qaytadan jazıw» túymesi qoljazbanı azmaz ózgertedi, siz jáne bir ret jazǵanday. «Qaǵaz» bóliminde ashıqxattı eskirtiwge boladı.", "**Tolıq.** Bul jerde eki tárepi de kórinedi. Ashıqxattı basıń, ol awdarıladı.", "**Jiberiń yamasa júklep alıń.**"] }] }, // TODO: проверить носителем
      { id: "send", h: "Ashıqxattı qalay jiberiw kerek", body: [["**«Jiberiw»** (telefonda). «Bólisiw» menyusı ashıladı. Telegram, WhatsApp yamasa basqa qosımshanı saylań, ashıqxat ápiwayı súwret bolıp ketedi.", "**«Silteme alıw».** Sayt ashıqxattı saqlaydı hám qısqa silteme beredi. Alıwshı onı ashıp, ashıqxattı awdara aladı. Silteme 90 kún isleydi. Siltemesi bar hárkim ashıqxattı kóre aladı.", "**«Júklep alıw».** Fayl telefonǵa yamasa kompyuterge saqlanadı."], "**Telegram ushın áhmiyetli.** Júklep alınǵan fayldı jibergende, onı súwret sıpatında jiberiń: qısqısh → «Galereya». «Fayl» bántin saylamań, bolmasa súwrettiń astında fayl atı jazılǵan jazıw shıǵadı."] },
      { id: "format", h: "Qaysı formattı saylaw kerek", body: [["**JPG** — messenjerlerge jiberiw ushın, fayl kishi.", "**PNG** — eń jaqsı sapa, fayl úlkenirek.", "**JFIF** — JPG penen birdey, tek keńeytpesi basqa. Programma yamasa sayt sorasa, sonı saylań.", "**PDF** — baspaǵa shıǵarıw ushın. Hár tárep haqıyqıy ashıqxat ólshemindegi (148 × 105 mm) bólek bette.", "**Video** — ashıqxat jawıp atırǵan qar astında awdarıladı, shama menen 8 sekund. Storis hám messenjerler ushın qolaylı."], "**Neni júklep alıw:**", ["**Aldı tárepi** yamasa **Arqa tárepi** — bir tárep.", "**Eki tárepi** — eki fayl.", "**Jayma** — eki tárep bir súwrette qatar.", "**Paraq** — qutlıqlaw dápter paraǵında."]] },
      { id: "print", h: "Qalay baspaǵa shıǵarıw kerek", body: ["«Eki tárepi» PDF faylın júklep alıń hám qalıń qaǵazǵa eki tárepleme basıp shıǵarıń. Aldın bir paraqta sınap kóriń: hár qıylı printerlerde paraqtı awdarıw hár qıylı sazlanadı."] },
      { id: "faq", h: "Kóp beriletuǵın sorawlar", body: [["**Ashıqxatta eki «Jańa jılıńız benen!» jazıwı bar.** Súwrette óziniń jazıwı aldınnan bar. «Aldı tárepi» bólimindegi «Jazıw» maydanın tazalań.", "**Óz súwretim bet qayta júklengennen keyin joǵalıp ketti.** «Silteme alıw» túymesin baspaǵanıńızsha, sayt súwretińizdi ózinde saqlamaydı. Onı qaytadan júkleń.", "**«Jiberiw» túymesi joq.** Ol telefonlarda hám geypara brauzerlerde bar. Kompyuterde «Júklep alıw» yamasa «Silteme alıw» túymesin paydalanıń.", "**Video jazılmay atır.** Chrome yamasa Safari brauzeriniń eń sońǵı versiyasın sınap kóriń.", "**Háripler basqasha kórinip atır.** Bir-eki sekund kútiń: qoljazbalar internetten júklenedi. Járdem bermese, betti jańalań.", "**Siltemeni jibergennen keyin tekstte qáte taptıńız.** Ashıqxattı dúzetiń hám «Silteme alıw» túymesin jáne basıń. Jańa silteme payda boladı."]] },
    ] as Section[],
  },
  // TODO: проверить носителем
  privacy: {
    title: "Qupıyalılıq",
    updated: "Jańalanǵan sánesi",
    body: ["Qısqasha: qutlıqlawlarıńızdıń tekstin, atlardı hám mánzillerdi biz jıynamaymız hám statistikaǵa bermeymiz.", "**Statistika neni jıynaydı.** Sayt adamlar neden paydalanatuǵının hám neni jaqsılaw kerekligin túsiniw ushın Yandex Metrikanı paydalanadı. Ol tómendegilerdi kóredi:", ["saytqa qansha adam kiretuǵının, qaysı qurılma hám brauzerden, qaysı qaladan hám qay jerden kelgenin (mısalı, Telegram-nan);", "qaysı túymeler basılatuǵının: mısalı, «arqa tárepiniń PDF faylı júklep alındı», «3-sovet súwreti saylandı», «qaraqalpaq tilinde silteme jasaldı»;", "seans jazıwları (Vebvizor): adam bette qalay háreket etkeni. Qutlıqlaw, qoltańba, atlar hám mánzil maydanları jazıwda jasırılǵan."], "**Statistika neni kórmeydi.** Qutlıqlaw teksti, qoltańba, «Kimge», «Qayaqqa», indeks hám siz júklep alatuǵın fayllardıń mazmunı.", "**Qısqa siltemeler.** «Silteme alıw» túymesin basqanıńızda ashıqxat (tekst, sazlawlar hám súwret) serverde saqlanadı. Siltemesi bar hárkim onı kóre aladı. 90 kúnnen keyin ol avtomat túrde óshiriledi. Tek «Júklep alıw» yamasa «Jiberiw» túymesin bassańız, ashıqxat serverde saqlanbaydı.", "**Óz súwretińiz.** «Silteme alıw» túymesin baspaǵanıńızsha, ol tek brauzerińizde qaladı.", "**Statistikadan qalay bas tartıw kerek.** Reklama blokirovkalawshısın ornatıwıńızǵa yamasa Metrikanı Yandex kórsetpesi boyınsha óshiriwińizge boladı: https://yandex.ru/support/metrica/general/opt-out.html", "**Sorawlar hám ashıqxattı múddetinen aldın óshiriw.** Bizge jazıń: baxrom9791@gmail.com. Ashıqxattıń siltemesin jiberiń, biz onı óshiremiz."] as Block[],
  },
};
