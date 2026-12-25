// The status page's words: turns the daily check's file into what the page
// shows. No page code here, so `node --test status` can try it.
const StatusPage = (() => {
  const COPY = {
    en: {
      locale: "en-GB",
      pageTitle: "Cinemuse — Status",
      loading: "Loading",
      signInTitle: "Cinemuse status",
      signInSubtitle: "Sign in with your Cinemuse account.",
      emailLabel: "Email",
      passwordLabel: "Password",
      signInBtn: "Sign in",
      signInEmpty: "Write your email and your password.",
      signInWrong: "The email or the password isn't right.",
      signInFailed: "Couldn't sign in. Check your connection and try again.",
      signOutBtn: "Sign out",
      errorTitle: "The status didn't load",
      errorText: "Check your connection and try again.",
      retryBtn: "Try again",

      groups: {
        films: "Films and series", anime: "Anime", web: "Web version", reviews: "Reviews",
        agenda: "Agenda", updates: "App updates", tv: "Live TV",
      },
      works: "Works",
      workedThen: "Worked then",
      notChecked: "Not checked today",
      notCheckedThen: "Not checked then",
      severalBad: (n) => `${n} things don't work`,

      // [name, when it works, when it doesn't, the row's words, the summary's]
      films: ["Watching", "Films and series play", "They don't play right now", "Films and series don't play", "Films and series don't play right now."],
      subtitles: ["Subtitles", "They load", "They don't load right now", "Subtitles don't load", "Subtitles don't load."],
      titles: ["Search and title pages", "They load", "They don't load right now", "Search doesn't load", "Search and title pages don't load."],
      anime: ["Watching", "Episodes play", "They don't play right now", "Episodes don't play", "Anime episodes don't play right now."],
      animeEpisodes: ["Right episode", "The one you pick is the one that plays", "A different episode may play", "The wrong episode may play", "An anime may play a different episode from the one you pick."],
      webSite: ["Opening the site", "It opens", "It doesn't open right now", "The site doesn't open", "Use the app on your phone, TV or computer for now."],
      webFilms: ["Films and series", "They play in the browser", "They don't play in the browser right now", "Films and series don't play", "You can still watch them in the app, on your phone, TV or computer."],
      agenda: ["New episodes and releases", "Up to date", "New dates may be missing", "Not up to date", "The agenda may be missing new dates."],
      updates: ["Updates", "Ready for Android, Windows and Linux", "They can't be downloaded right now", "They don't download", "App updates can't be downloaded right now."],
      version: (v) => `Version ${v}`,

      reviewsLoad: "Reviews load",
      reviewsBad: "Its reviews don't show right now",
      missing: (names, many) => `${names} ${many ? "are" : "is"} missing`,
      reviewsSummary: (names) => `${names} reviews don't show.`,
      possessive: (name) => `${name}'s`,

      tvPlaying: (n, all) => `${n} of ${all} channels play`,
      tvPlayed: (n, all) => `${n} of ${all} channels played`,
      tvAll: "All the channels play",
      tvAllThen: "All the channels played",
      tvBad: "The channels don't load",
      channels: "Channels",
      channelsPlay: "They play",
      channelBad: "It doesn't play right now",
      guide: "TV guide",
      guideOk: "Every channel has its programmes",
      guideBad: "It doesn't load right now",
      guideMissing: (names, many) => `${names} ${many ? "have" : "has"} no programmes listed`,

      numbers: ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine"],
      good: "Everything important works",
      goodText: "You can watch, search and follow your titles as usual.",
      goodTv: (n, word) => n === 1
        ? "One TV channel doesn't play. It's listed under Live TV."
        : `${word} TV channels don't play. They're listed under Live TV.`,
      goodTvDown: "Only the TV channels don't load right now.",
      partly: "Not everything was checked today",
      partlyText: "What was checked works.",
      headlines: {
        films: "Films and series don't play",
        webSite: "The web version doesn't open",
        webFilms: "Films don't play on the web",
        anime: "Anime doesn't play",
      },
      oneBad: "One thing isn't working",
      manyBad: (word) => `${word} things aren't working`,
      restFine: "Everything else you need is fine.",

      checkedToday: (time) => `Checked today at ${time}`,
      checkedYesterday: (time) => `Checked yesterday at ${time}`,
      staleToday: "Not checked today",
      stale: (days) => `Not checked for ${days} days`,
      staleText: (day) => `This is how things were on ${day}. Something may have changed since.`,
    },
    it: {
      locale: "it-IT",
      pageTitle: "Cinemuse — Stato",
      loading: "Caricamento",
      signInTitle: "Stato di Cinemuse",
      signInSubtitle: "Accedi con il tuo account Cinemuse.",
      emailLabel: "Email",
      passwordLabel: "Password",
      signInBtn: "Accedi",
      signInEmpty: "Scrivi la tua email e la tua password.",
      signInWrong: "L'email o la password non è giusta.",
      signInFailed: "Accesso non riuscito. Controlla la connessione e riprova.",
      signOutBtn: "Esci",
      errorTitle: "Lo stato non si è caricato",
      errorText: "Controlla la connessione e riprova.",
      retryBtn: "Riprova",

      groups: {
        films: "Film e serie", anime: "Anime", web: "Versione web", reviews: "Recensioni",
        agenda: "Agenda", updates: "Aggiornamenti dell'app", tv: "TV in diretta",
      },
      works: "Tutto a posto",
      workedThen: "Era tutto a posto",
      notChecked: "Non controllato oggi",
      notCheckedThen: "Non controllato",
      severalBad: (n) => `${n} cose non funzionano`,

      films: ["Visione", "Film e serie si vedono", "Ora non si vedono", "Film e serie non si vedono", "Film e serie ora non si vedono."],
      subtitles: ["Sottotitoli", "Si caricano", "Ora non si caricano", "I sottotitoli non si caricano", "I sottotitoli non si caricano."],
      titles: ["Ricerca e schede dei titoli", "Si caricano", "Ora non si caricano", "La ricerca non si carica", "La ricerca e le schede dei titoli non si caricano."],
      anime: ["Visione", "Gli episodi si vedono", "Ora non si vedono", "Gli episodi non si vedono", "Gli episodi degli anime ora non si vedono."],
      animeEpisodes: ["Episodio giusto", "Parte quello che scegli", "Potrebbe partirne un altro", "Può partire l'episodio sbagliato", "Con gli anime potrebbe partire un episodio diverso da quello che scegli."],
      webSite: ["Apertura del sito", "Si apre", "Ora non si apre", "Il sito non si apre", "Per ora usa l'app su telefono, TV o computer."],
      webFilms: ["Film e serie", "Si vedono nel browser", "Ora non si vedono nel browser", "Film e serie non si vedono", "Puoi ancora guardarli nell'app, su telefono, TV o computer."],
      agenda: ["Nuovi episodi e uscite", "Aggiornati", "Potrebbero mancare le nuove date", "Non aggiornata", "Nell'agenda potrebbero mancare le nuove date."],
      updates: ["Aggiornamenti", "Pronta per Android, Windows e Linux", "Ora non si scaricano", "Non si scaricano", "Gli aggiornamenti dell'app ora non si scaricano."],
      version: (v) => `Versione ${v}`,

      reviewsLoad: "Le recensioni si caricano",
      reviewsBad: "Le sue recensioni ora non si vedono",
      missing: (names, many) => `${many ? "Mancano" : "Manca"} ${names}`,
      reviewsSummary: (names) => `Le recensioni di ${names} non si vedono.`,
      possessive: (name) => name,

      tvPlaying: (n, all) => `Si vedono ${n} canali su ${all}`,
      tvPlayed: (n, all) => `Si vedevano ${n} canali su ${all}`,
      tvAll: "Si vedono tutti i canali",
      tvAllThen: "Si vedevano tutti i canali",
      tvBad: "I canali non si caricano",
      channels: "Canali",
      channelsPlay: "Si vedono",
      channelBad: "Ora non si vede",
      guide: "Guida TV",
      guideOk: "Ogni canale ha i suoi programmi",
      guideBad: "Ora non si carica",
      guideMissing: (names, many) => `${names} non ${many ? "hanno" : "ha"} programmi in elenco`,

      numbers: ["Zero", "Una", "Due", "Tre", "Quattro", "Cinque", "Sei", "Sette", "Otto", "Nove"],
      good: "Tutto quello che conta funziona",
      goodText: "Puoi guardare, cercare e seguire i tuoi titoli come sempre.",
      goodTv: (n, word) => n === 1
        ? "Un canale TV non si vede. Lo trovi in TV in diretta."
        : `${word} canali TV non si vedono. Li trovi in TV in diretta.`,
      goodTvDown: "Solo i canali TV ora non si caricano.",
      partly: "Oggi non è stato controllato tutto",
      partlyText: "Quello che è stato controllato funziona.",
      headlines: {
        films: "Film e serie non si vedono",
        webSite: "La versione web non si apre",
        webFilms: "I film non si vedono sul web",
        anime: "Gli anime non si vedono",
      },
      oneBad: "Una cosa non funziona",
      manyBad: (word) => `${word} cose non funzionano`,
      restFine: "Tutto il resto che ti serve va bene.",

      checkedToday: (time) => `Controllato oggi alle ${time}`,
      checkedYesterday: (time) => `Controllato ieri alle ${time}`,
      staleToday: "Oggi non è stato controllato",
      stale: (days) => `Nessun controllo da ${days} giorni`,
      staleText: (day) => `Ecco com'era la situazione ${day}. Da allora qualcosa può essere cambiato.`,
    },
  };

  // A morning's check missed by this much is late, not just on its way.
  const STALE_HOURS = 30;

  const join = (names, locale) => new Intl.ListFormat(locale, { type: "conjunction" }).format(names);

  // Calendar days from one date to another, where the reader is.
  const daysBetween = (from, to) => Math.round(
    (new Date(to.getFullYear(), to.getMonth(), to.getDate()) -
      new Date(from.getFullYear(), from.getMonth(), from.getDate())) / 86400000);

  function build(file, lang, now) {
    const c = COPY[lang];
    const then = new Date(file.checkedAt);
    const stale = now - then > STALE_HOURS * 3600000;
    const checks = file.checks;
    const unchecked = stale ? c.notCheckedThen : c.notChecked;
    const note = { ok: 1, bad: 2 };

    const item = (key, name) => ({
      key, name: name ?? c[key][0], look: checks[key],
      note: checks[key] === "unknown" ? unchecked : c[key][note[checks[key]]],
    });

    // A row says what doesn't work; what wasn't checked shows when it is all there is.
    const row = (id, items, badWords) => {
      const bad = items.filter((i) => i.look === "bad");
      const look = bad.length ? "bad" : items.every((i) => i.look === "unknown") ? "unknown" : "ok";
      const says = look === "unknown" ? unchecked
        : look === "ok" ? (stale ? c.workedThen : c.works)
        : badWords ? badWords(bad)
        : bad.length === 1 ? c[bad[0].key][3] : c.severalBad(bad.length);
      return { id, name: c.groups[id], look, says, items };
    };

    const reviews = file.reviews.map((r) => ({
      key: "reviews", name: r.name, look: r.state,
      note: { ok: c.reviewsLoad, bad: c.reviewsBad, unknown: unchecked }[r.state],
    }));
    const names = (list) => join(list.map((i) => i.name), c.locale);

    const groups = [
      row("films", ["films", "subtitles", "titles"].map((k) => item(k))),
      row("anime", ["anime", "animeEpisodes"].map((k) => item(k))),
      row("web", ["webSite", "webFilms"].map((k) => item(k))),
      row("reviews", reviews, (bad) => c.missing(names(bad), bad.length > 1)),
      row("agenda", [item("agenda")]),
      row("updates", [item("updates", file.version ? c.version(file.version) : undefined)]),
      tvRow(file.liveTv, c, stale, unchecked),
    ];

    // Live TV matters least: it has its row, and never makes the headline.
    const important = groups.slice(0, -1).flatMap((g) => g.items);
    const page = verdict(important, file.liveTv, c);
    const firstBad = groups.slice(0, -1).find((g) => g.look === "bad");
    const time = then.toLocaleTimeString(c.locale, { hour: "numeric", minute: "2-digit" });
    const days = daysBetween(then, now);

    if (!stale) {
      return {
        ...page, groups, open: firstBad?.id ?? "films",
        checked: days > 0 ? c.checkedYesterday(time) : c.checkedToday(time),
      };
    }
    // An old check proves nothing about today: no ticks, only what it said then.
    const day = then.toLocaleDateString(c.locale, { weekday: "long", day: "numeric", month: "long" }).replace(",", "");
    return {
      look: "unknown",
      headline: days < 2 ? c.staleToday : c.stale(days),
      summary: c.staleText(day),
      checked: "",
      open: "",
      groups: groups.map((g) => ({
        ...g, look: "unknown", items: g.items.map((i) => ({ ...i, look: "unknown" })),
      })),
    };
  }

  function tvRow(tv, c, stale, unchecked) {
    const base = { id: "tv", name: c.groups.tv };
    const guide = {
      name: c.guide,
      look: tv.guide === "ok" && tv.noGuide.length ? "quiet" : tv.guide,
      note: tv.guide === "unknown" ? unchecked
        : tv.guide === "bad" ? c.guideBad
        : tv.noGuide.length ? c.guideMissing(join(tv.noGuide, c.locale), tv.noGuide.length > 1)
        : c.guideOk,
    };
    if (tv.state !== "ok") {
      const words = tv.state === "bad" ? c.tvBad : unchecked;
      return { ...base, look: tv.state, says: words, items: [{ name: c.channels, look: tv.state, note: words }, guide] };
    }
    const dead = tv.notPlaying.length;
    return {
      ...base,
      look: dead || guide.look !== "ok" ? "quiet" : "ok",
      says: dead && tv.channels
        ? (stale ? c.tvPlayed : c.tvPlaying)(tv.channels - dead, tv.channels)
        : stale ? c.tvAllThen : c.tvAll,
      items: [
        ...(dead
          ? tv.notPlaying.map((name) => ({ name, look: "bad", note: c.channelBad }))
          : [{ name: c.channels, look: "ok", note: c.channelsPlay }]),
        guide,
      ],
    };
  }

  function verdict(items, tv, c) {
    const bad = items.filter((i) => i.look === "bad");
    const unknown = items.some((i) => i.look === "unknown");
    const isBad = (key) => bad.some((i) => i.key === key);

    if (!bad.length) {
      if (unknown) return { look: "unknown", headline: c.partly, summary: c.partlyText };
      const dead = tv.notPlaying.length;
      const summary = tv.state === "bad" ? c.goodTvDown
        : dead ? c.goodTv(dead, c.numbers[dead] ?? String(dead)) : c.goodText;
      return { look: "ok", headline: c.good, summary };
    }

    // One sentence for each thing, the reviews' services together. Films that
    // play nowhere, or a site that doesn't open, already say it for the web.
    const reviews = bad.filter((i) => i.key === "reviews");
    const issues = bad.filter((i) =>
      i.key !== "reviews" && !(i.key === "webFilms" && (isBad("films") || isBad("webSite"))));
    const sentences = issues.map((i) => c[i.key][4]);
    if (reviews.length) {
      sentences.push(c.reviewsSummary(join(reviews.map((i) => c.possessive(i.name)), c.locale)));
    }
    const count = sentences.length;
    const fine = unknown ? [] : [c.restFine];
    if (count === 1) {
      const headline = c.headlines[issues[0]?.key];
      if (issues[0]?.key.startsWith("web")) return { look: "bad", headline, summary: sentences[0] };
      if (headline) return { look: "bad", headline, summary: fine.join("") };
      return { look: "bad", headline: c.oneBad, summary: [...sentences, ...fine].join(" ") };
    }
    // Among several, the web version's sentence needs its headline before it.
    const full = issues.map((i) => i.key.startsWith("web") ? `${c.headlines[i.key]}.` : c[i.key][4]);
    return {
      look: "bad",
      headline: c.manyBad(c.numbers[count] ?? String(count)),
      summary: [...full, ...sentences.slice(issues.length), ...fine].join(" "),
    };
  }

  return { COPY, build };
})();

if (typeof module !== "undefined") module.exports = StatusPage;
