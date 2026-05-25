
const ACCOUNTS_KEY = "cadernoReflexao.accounts.v4";
const ENTRIES_KEY = "cadernoReflexao.entriesByUser.v4";
const DAILY_ENTRIES_KEY = "cadernoReflexao.dailyEntriesByUser.v1";
const PENDING_KEY = "cadernoReflexao.pendingCodes.v4";
const UI_LANG_KEY = "cadernoReflexao.uiLang.v1";
const AUTH_SALT = "caderno-reflexao-auth-v4";
const CODE_TTL_MINUTES = 30;

const inputNames = [
  "weekNumber", "dateFrom", "dateTo", "notes",
  "q1", "q2", "q3", "q4", "q5", "q6", "q7", "q8", "q9", "q10", "q11"
];

const dailyInputNames = ["dailyDate", "dailyEvent", "dailyWhy", "dailyGratitude"];

const i18n = {
  pt: {
    appKicker: "Espaco pessoal",
    appTitle: "Caderno de Reflexao",
    appSubtitle: "Um espaco para recuperar, crescer e cuidar de si.",
    entryCountLabel: "semanas guardadas",
    weekSelectLabel: "Semana guardada",
    newWeekBtn: "Nova semana",
    exportBtn: "Exportar JSON",
    logoutBtn: "Terminar sessao",
    tipsTitle: "Dicas e frases motivadoras",
    tipSourceLabel: "Fonte",
    tipSourceAll: "NA + AA",
    tipSourceNA: "NA",
    tipSourceAA: "AA",
    newTipBtn: "Nova frase",
    historyTitle: "Historico",
    filterModeLabel: "Filtrar por",
    filterDateLabel: "Data",
    filterMonthLabel: "Mes",
    filterYearLabel: "Ano",
    filterAllOption: "Todos",
    filterDateOption: "Data",
    filterMonthOption: "Mes",
    filterYearOption: "Ano",
    weekInfoTitle: "Informacao da semana",
    weekNumberLabel: "Semana n.",
    dateFromLabel: "De",
    dateToLabel: "Ate",
    notesTitle: "Anotacoes da semana",
    notesLabel: "Notas livres",
    notesPlaceholder: "Escreva aqui ao longo da semana...",
    reviewTitle: "Revisao semanal profunda",
    saveBtn: "Guardar agora",
    statusSaved: "Guardado com sucesso.",
    statusAutoSaved: "Guardado automaticamente.",
    statusNewWeek: "Nova semana criada.",
    statusExported: "Backup exportado.",
    statusLoaded: "Registo carregado.",
    statusDeleted: "Registo eliminado.",
    historyEmpty: "Nao existem registos para este filtro.",
    historyCountSingular: "1 registo",
    historyCountPlural: "{count} registos",
    weekOptionWithNumber: "Semana {week} ({from} - {to})",
    weekOptionWithoutNumber: "Semana {index} ({from} - {to})",
    historyWeekWithNumber: "Semana {week}",
    historyWeekWithoutNumber: "Semana sem numero",
    historyPeriod: "Periodo: {from} a {to}",
    historyUpdated: "Ultima edicao: {updated}",
    openButton: "Abrir",
    deleteButton: "Eliminar",
    sourceNA: "Narcoticos Anonimos (NA)",
    sourceAA: "Alcoolicos Anonimos (AA)",
    sourceAll: "NA + AA",
    tipMeta: "Fonte: {source}",
    modeSelectorTitle: "Como queres refletir hoje?",
    modeSelectorSubtitle: "Escolhe o ritmo que fizer mais sentido para ti neste momento.",
    modeDailyTitle: "Reflexao diaria",
    modeDailyDesc: "Rapida, simples e humana para o dia de hoje.",
    modeWeeklyTitle: "Reflexao semanal",
    modeWeeklyDesc: "Mais profunda para organizar a tua semana com calma.",
    modeButton: "Escolher modo",
    dailyEntryCountLabel: "registos diarios",
    dailyEntrySelectLabel: "Reflexao diaria guardada",
    dailyHistoryTitle: "Historico diario",
    newDailyBtn: "Novo dia",
    dailyTitle: "Reflexao diaria",
    dailySubtitle: "Um momento curto, com presenca e honestidade.",
    dailyDateLabel: "Data",
    dailyQ1Label: "Qual foi o acontecimento mais importante no teu dia?",
    dailyQ1Hint: "Sentimento / acontecimento",
    dailyQ1Placeholder: "Escreve livremente...",
    dailyQ2Label: "Porque e que foi importante?",
    dailyQ2Placeholder: "O que tocou em ti hoje?",
    dailyQ3Label: "Duas coisas pelas quais me sinto grato.",
    dailyQ3Placeholder: "Podes escrever em frases curtas.",
    dailySaveBtn: "Guardar reflexao diaria",
    dailyStatusSaved: "Reflexao diaria guardada com sucesso.",
    dailyStatusAutoSaved: "Reflexao diaria guardada automaticamente.",
    dailyStatusNew: "Nova reflexao diaria criada.",
    dailyStatusLoaded: "Reflexao diaria carregada.",
    dailyStatusDeleted: "Reflexao diaria eliminada.",
    dailyHistoryEmpty: "Nao existem reflexoes diarias para este filtro.",
    dailyHistoryCountSingular: "1 registo diario",
    dailyHistoryCountPlural: "{count} registos diarios",
    dailyOption: "{date} ({updated})",
    dailyHistoryDate: "Data: {date}",
    dailyHistoryUpdated: "Ultima edicao: {updated}",
    q: [
      "1. Se tivesse de resumir esta semana numa frase honesta, qual seria?",
      "2. Que emocoes estiveram mais presentes? Evitei sentir alguma coisa?",
      "3. Como cuidei da minha recuperacao esta semana?",
      "4. Sinais verdes, amarelos e vermelhos. O que posso ajustar ja?",
      "5. Onde fui honesto comigo proprio? Onde houve negacao?",
      "6. Como esteve o meu corpo e energia?",
      "7. Estive presente para as pessoas importantes?",
      "8. O que aprendi esta semana?",
      "9. Tres coisas pelas quais estou grato esta semana.",
      "10. Aproximei-me ou afastei-me da pessoa que quero ser?",
      "11. Que atitude quero praticar mais na proxima semana?"
    ],
    tipsNA: [
      "So por hoje, escolho recuperacao.",
      "Um dia de cada vez.",
      "A honestidade abre caminho para a mudanca.",
      "Nao preciso fazer isto sozinho.",
      "Progresso, nao perfeicao."
    ],
    tipsAA: [
      "Primeiro as coisas primeiro.",
      "Viver e deixar viver.",
      "Este tambem passara.",
      "Faz a proxima coisa certa.",
      "Serenidade para aceitar, coragem para mudar, sabedoria para distinguir."
    ]
  },
  en: {
    appKicker: "Personal space",
    appTitle: "Reflection Notebook",
    appSubtitle: "A space to recover, grow, and take care of yourself.",
    entryCountLabel: "saved weeks",
    weekSelectLabel: "Saved week",
    newWeekBtn: "New week",
    exportBtn: "Export JSON",
    logoutBtn: "Log out",
    tipsTitle: "Tips and motivational quotes",
    tipSourceLabel: "Source",
    tipSourceAll: "NA + AA",
    tipSourceNA: "NA",
    tipSourceAA: "AA",
    newTipBtn: "New quote",
    historyTitle: "History",
    filterModeLabel: "Filter by",
    filterDateLabel: "Date",
    filterMonthLabel: "Month",
    filterYearLabel: "Year",
    filterAllOption: "All",
    filterDateOption: "Date",
    filterMonthOption: "Month",
    filterYearOption: "Year",
    weekInfoTitle: "Week information",
    weekNumberLabel: "Week no.",
    dateFromLabel: "From",
    dateToLabel: "To",
    notesTitle: "Week notes",
    notesLabel: "Free notes",
    notesPlaceholder: "Write here during the week...",
    reviewTitle: "Deep weekly review",
    saveBtn: "Save now",
    statusSaved: "Saved successfully.",
    statusAutoSaved: "Auto-saved.",
    statusNewWeek: "New week created.",
    statusExported: "Backup exported.",
    statusLoaded: "Entry loaded.",
    statusDeleted: "Entry deleted.",
    historyEmpty: "No records for this filter.",
    historyCountSingular: "1 record",
    historyCountPlural: "{count} records",
    weekOptionWithNumber: "Week {week} ({from} - {to})",
    weekOptionWithoutNumber: "Week {index} ({from} - {to})",
    historyWeekWithNumber: "Week {week}",
    historyWeekWithoutNumber: "Week without number",
    historyPeriod: "Period: {from} to {to}",
    historyUpdated: "Last edit: {updated}",
    openButton: "Open",
    deleteButton: "Delete",
    sourceNA: "Narcotics Anonymous (NA)",
    sourceAA: "Alcoholics Anonymous (AA)",
    sourceAll: "NA + AA",
    tipMeta: "Source: {source}",
    modeSelectorTitle: "How would you like to reflect today?",
    modeSelectorSubtitle: "Choose the pace that feels right for you right now.",
    modeDailyTitle: "Daily reflection",
    modeDailyDesc: "Quick, simple, and human for today.",
    modeWeeklyTitle: "Weekly reflection",
    modeWeeklyDesc: "A deeper space to review your week with calm.",
    modeButton: "Choose mode",
    dailyEntryCountLabel: "daily entries",
    dailyEntrySelectLabel: "Saved daily reflection",
    dailyHistoryTitle: "Daily history",
    newDailyBtn: "New day",
    dailyTitle: "Daily reflection",
    dailySubtitle: "A short moment with presence and honesty.",
    dailyDateLabel: "Date",
    dailyQ1Label: "What was the most important moment in your day?",
    dailyQ1Hint: "Feeling / event",
    dailyQ1Placeholder: "Write freely...",
    dailyQ2Label: "Why was it important?",
    dailyQ2Placeholder: "What touched you today?",
    dailyQ3Label: "Two things I feel grateful for.",
    dailyQ3Placeholder: "Short sentences are enough.",
    dailySaveBtn: "Save daily reflection",
    dailyStatusSaved: "Daily reflection saved successfully.",
    dailyStatusAutoSaved: "Daily reflection auto-saved.",
    dailyStatusNew: "New daily reflection created.",
    dailyStatusLoaded: "Daily reflection loaded.",
    dailyStatusDeleted: "Daily reflection deleted.",
    dailyHistoryEmpty: "No daily reflections for this filter.",
    dailyHistoryCountSingular: "1 daily entry",
    dailyHistoryCountPlural: "{count} daily entries",
    dailyOption: "{date} ({updated})",
    dailyHistoryDate: "Date: {date}",
    dailyHistoryUpdated: "Last edit: {updated}",
    q: [
      "1. If I had to summarize this week in one honest sentence, what would it be?",
      "2. Which emotions were most present? Did I avoid feeling something?",
      "3. How did I care for my recovery this week?",
      "4. Green, yellow and red signs. What can I adjust now?",
      "5. Where was I honest with myself? Where was there denial?",
      "6. How were my body and energy?",
      "7. Was I present for important people?",
      "8. What did I learn this week?",
      "9. Three things I am grateful for this week.",
      "10. Did I move closer to or away from who I want to be?",
      "11. Which attitude do I want to practice next week?"
    ],
    tipsNA: [
      "Just for today, I choose recovery.",
      "One day at a time.",
      "Honesty opens the path to change.",
      "I do not have to do this alone.",
      "Progress, not perfection."
    ],
    tipsAA: [
      "First things first.",
      "Live and let live.",
      "This too shall pass.",
      "Do the next right thing.",
      "Serenity to accept, courage to change, wisdom to know the difference."
    ]
  },
  es: {
    appKicker: "Espacio personal",
    appTitle: "Cuaderno de Reflexion",
    appSubtitle: "Un espacio para recuperarte, crecer y cuidarte.",
    entryCountLabel: "semanas guardadas",
    weekSelectLabel: "Semana guardada",
    newWeekBtn: "Nueva semana",
    exportBtn: "Exportar JSON",
    logoutBtn: "Cerrar sesion",
    tipsTitle: "Consejos y frases motivadoras",
    tipSourceLabel: "Fuente",
    tipSourceAll: "NA + AA",
    tipSourceNA: "NA",
    tipSourceAA: "AA",
    newTipBtn: "Nueva frase",
    historyTitle: "Historial",
    filterModeLabel: "Filtrar por",
    filterDateLabel: "Fecha",
    filterMonthLabel: "Mes",
    filterYearLabel: "Ano",
    filterAllOption: "Todos",
    filterDateOption: "Fecha",
    filterMonthOption: "Mes",
    filterYearOption: "Ano",
    weekInfoTitle: "Informacion de la semana",
    weekNumberLabel: "Semana n.",
    dateFromLabel: "Desde",
    dateToLabel: "Hasta",
    notesTitle: "Notas de la semana",
    notesLabel: "Notas libres",
    notesPlaceholder: "Escribe aqui durante la semana...",
    reviewTitle: "Revision semanal profunda",
    saveBtn: "Guardar",
    statusSaved: "Guardado con exito.",
    statusAutoSaved: "Guardado automatico.",
    statusNewWeek: "Nueva semana creada.",
    statusExported: "Copia exportada.",
    statusLoaded: "Registro cargado.",
    statusDeleted: "Registro eliminado.",
    historyEmpty: "No hay registros para este filtro.",
    historyCountSingular: "1 registro",
    historyCountPlural: "{count} registros",
    weekOptionWithNumber: "Semana {week} ({from} - {to})",
    weekOptionWithoutNumber: "Semana {index} ({from} - {to})",
    historyWeekWithNumber: "Semana {week}",
    historyWeekWithoutNumber: "Semana sin numero",
    historyPeriod: "Periodo: {from} a {to}",
    historyUpdated: "Ultima edicion: {updated}",
    openButton: "Abrir",
    deleteButton: "Eliminar",
    sourceNA: "Narcoticos Anonimos (NA)",
    sourceAA: "Alcoholicos Anonimos (AA)",
    sourceAll: "NA + AA",
    tipMeta: "Fuente: {source}",
    modeSelectorTitle: "Como quieres reflexionar hoy?",
    modeSelectorSubtitle: "Elige el ritmo que tenga mas sentido para ti en este momento.",
    modeDailyTitle: "Reflexion diaria",
    modeDailyDesc: "Rapida, simple y humana para el dia de hoy.",
    modeWeeklyTitle: "Reflexion semanal",
    modeWeeklyDesc: "Mas profunda para ordenar tu semana con calma.",
    modeButton: "Elegir modo",
    dailyEntryCountLabel: "registros diarios",
    dailyEntrySelectLabel: "Reflexion diaria guardada",
    dailyHistoryTitle: "Historial diario",
    newDailyBtn: "Nuevo dia",
    dailyTitle: "Reflexion diaria",
    dailySubtitle: "Un momento breve, con presencia y honestidad.",
    dailyDateLabel: "Fecha",
    dailyQ1Label: "Cual fue el acontecimiento mas importante de tu dia?",
    dailyQ1Hint: "Sentimiento / acontecimiento",
    dailyQ1Placeholder: "Escribe libremente...",
    dailyQ2Label: "Por que fue importante?",
    dailyQ2Placeholder: "Que te toco hoy?",
    dailyQ3Label: "Dos cosas por las que me siento agradecido.",
    dailyQ3Placeholder: "Puedes escribir en frases cortas.",
    dailySaveBtn: "Guardar reflexion diaria",
    dailyStatusSaved: "Reflexion diaria guardada con exito.",
    dailyStatusAutoSaved: "Reflexion diaria guardada automaticamente.",
    dailyStatusNew: "Nueva reflexion diaria creada.",
    dailyStatusLoaded: "Reflexion diaria cargada.",
    dailyStatusDeleted: "Reflexion diaria eliminada.",
    dailyHistoryEmpty: "No hay reflexiones diarias para este filtro.",
    dailyHistoryCountSingular: "1 registro diario",
    dailyHistoryCountPlural: "{count} registros diarios",
    dailyOption: "{date} ({updated})",
    dailyHistoryDate: "Fecha: {date}",
    dailyHistoryUpdated: "Ultima edicion: {updated}",
    q: [
      "1. Si tuviera que resumir esta semana en una frase honesta, cual seria?",
      "2. Que emociones estuvieron mas presentes? Evite sentir algo?",
      "3. Como cuide mi recuperacion esta semana?",
      "4. Senales verdes, amarillas y rojas. Que puedo ajustar ya?",
      "5. Donde fui honesto conmigo? Donde hubo negacion?",
      "6. Como estuvo mi cuerpo y energia?",
      "7. Estuve presente para personas importantes?",
      "8. Que aprendi esta semana?",
      "9. Tres cosas por las que estoy agradecido esta semana.",
      "10. Me acerque o me aleje de quien quiero ser?",
      "11. Que actitud quiero practicar la proxima semana?"
    ],
    tipsNA: [
      "Solo por hoy, elijo recuperacion.",
      "Un dia a la vez.",
      "La honestidad abre el camino al cambio.",
      "No tengo que hacerlo solo.",
      "Progreso, no perfeccion."
    ],
    tipsAA: [
      "Primero lo primero.",
      "Vivir y dejar vivir.",
      "Esto tambien pasara.",
      "Haz lo siguiente correcto.",
      "Serenidad para aceptar, valor para cambiar, sabiduria para distinguir."
    ]
  },
  fr: {
    appKicker: "Espace personnel",
    appTitle: "Carnet de Reflexion",
    appSubtitle: "Un espace pour recuperer, grandir et prendre soin de toi.",
    entryCountLabel: "semaines enregistrees",
    weekSelectLabel: "Semaine enregistree",
    newWeekBtn: "Nouvelle semaine",
    exportBtn: "Exporter JSON",
    logoutBtn: "Se deconnecter",
    tipsTitle: "Conseils et phrases motivantes",
    tipSourceLabel: "Source",
    tipSourceAll: "NA + AA",
    tipSourceNA: "NA",
    tipSourceAA: "AA",
    newTipBtn: "Nouvelle phrase",
    historyTitle: "Historique",
    filterModeLabel: "Filtrer par",
    filterDateLabel: "Date",
    filterMonthLabel: "Mois",
    filterYearLabel: "Annee",
    filterAllOption: "Tous",
    filterDateOption: "Date",
    filterMonthOption: "Mois",
    filterYearOption: "Annee",
    weekInfoTitle: "Information de la semaine",
    weekNumberLabel: "Semaine n.",
    dateFromLabel: "De",
    dateToLabel: "A",
    notesTitle: "Notes de la semaine",
    notesLabel: "Notes libres",
    notesPlaceholder: "Ecris ici pendant la semaine...",
    reviewTitle: "Revision hebdomadaire approfondie",
    saveBtn: "Enregistrer",
    statusSaved: "Enregistre avec succes.",
    statusAutoSaved: "Enregistrement automatique.",
    statusNewWeek: "Nouvelle semaine creee.",
    statusExported: "Sauvegarde exportee.",
    statusLoaded: "Entree chargee.",
    statusDeleted: "Entree supprimee.",
    historyEmpty: "Aucun enregistrement pour ce filtre.",
    historyCountSingular: "1 enregistrement",
    historyCountPlural: "{count} enregistrements",
    weekOptionWithNumber: "Semaine {week} ({from} - {to})",
    weekOptionWithoutNumber: "Semaine {index} ({from} - {to})",
    historyWeekWithNumber: "Semaine {week}",
    historyWeekWithoutNumber: "Semaine sans numero",
    historyPeriod: "Periode: {from} a {to}",
    historyUpdated: "Derniere modification: {updated}",
    openButton: "Ouvrir",
    deleteButton: "Supprimer",
    sourceNA: "Narcotiques Anonymes (NA)",
    sourceAA: "Alcooliques Anonymes (AA)",
    sourceAll: "NA + AA",
    tipMeta: "Source: {source}",
    modeSelectorTitle: "Comment veux-tu reflechir aujourd'hui?",
    modeSelectorSubtitle: "Choisis le rythme qui te convient le mieux en ce moment.",
    modeDailyTitle: "Reflexion quotidienne",
    modeDailyDesc: "Rapide, simple et humaine pour aujourd'hui.",
    modeWeeklyTitle: "Reflexion hebdomadaire",
    modeWeeklyDesc: "Plus profonde pour organiser ta semaine avec calme.",
    modeButton: "Choisir le mode",
    dailyEntryCountLabel: "entrees quotidiennes",
    dailyEntrySelectLabel: "Reflexion quotidienne enregistree",
    dailyHistoryTitle: "Historique quotidien",
    newDailyBtn: "Nouveau jour",
    dailyTitle: "Reflexion quotidienne",
    dailySubtitle: "Un court moment, avec presence et honnetete.",
    dailyDateLabel: "Date",
    dailyQ1Label: "Quel a ete l'evenement le plus important de ta journee?",
    dailyQ1Hint: "Sentiment / evenement",
    dailyQ1Placeholder: "Ecris librement...",
    dailyQ2Label: "Pourquoi etait-ce important?",
    dailyQ2Placeholder: "Qu'est-ce qui t'a touche aujourd'hui?",
    dailyQ3Label: "Deux choses pour lesquelles je me sens reconnaissant.",
    dailyQ3Placeholder: "Tu peux ecrire en phrases courtes.",
    dailySaveBtn: "Enregistrer la reflexion quotidienne",
    dailyStatusSaved: "Reflexion quotidienne enregistree avec succes.",
    dailyStatusAutoSaved: "Reflexion quotidienne enregistree automatiquement.",
    dailyStatusNew: "Nouvelle reflexion quotidienne creee.",
    dailyStatusLoaded: "Reflexion quotidienne chargee.",
    dailyStatusDeleted: "Reflexion quotidienne supprimee.",
    dailyHistoryEmpty: "Aucune reflexion quotidienne pour ce filtre.",
    dailyHistoryCountSingular: "1 entree quotidienne",
    dailyHistoryCountPlural: "{count} entrees quotidiennes",
    dailyOption: "{date} ({updated})",
    dailyHistoryDate: "Date: {date}",
    dailyHistoryUpdated: "Derniere modification: {updated}",
    q: [
      "1. Si je devais resumer cette semaine en une phrase honnete, laquelle?",
      "2. Quelles emotions etaient les plus presentes?",
      "3. Comment ai-je pris soin de mon retablissement cette semaine?",
      "4. Signaux verts, jaunes et rouges. Que puis-je ajuster maintenant?",
      "5. Ou ai-je ete honnete avec moi-meme? Ou y avait-il du deni?",
      "6. Comment etaient mon corps et mon energie?",
      "7. Ai-je ete present pour les personnes importantes?",
      "8. Qu'ai-je appris cette semaine?",
      "9. Trois choses pour lesquelles je suis reconnaissant cette semaine.",
      "10. Me suis-je rapproche ou eloigne de la personne que je veux etre?",
      "11. Quelle attitude veux-je pratiquer la semaine prochaine?"
    ],
    tipsNA: [
      "Juste pour aujourd'hui, je choisis le retablissement.",
      "Un jour a la fois.",
      "L'honnetete ouvre le chemin du changement.",
      "Je n'ai pas besoin de faire cela seul.",
      "Le progres, pas la perfection."
    ],
    tipsAA: [
      "Les choses importantes d'abord.",
      "Vivre et laisser vivre.",
      "Cela aussi passera.",
      "Fais la prochaine bonne action.",
      "Serenite pour accepter, courage pour changer, sagesse pour distinguer."
    ]
  },
  de: {
    appKicker: "Personlicher Bereich",
    appTitle: "Reflexionsheft",
    appSubtitle: "Ein Raum, um zu genesen, zu wachsen und gut fur dich zu sorgen.",
    entryCountLabel: "gespeicherte Wochen",
    weekSelectLabel: "Gespeicherte Woche",
    newWeekBtn: "Neue Woche",
    exportBtn: "JSON exportieren",
    logoutBtn: "Abmelden",
    tipsTitle: "Tipps und motivierende Zitate",
    tipSourceLabel: "Quelle",
    tipSourceAll: "NA + AA",
    tipSourceNA: "NA",
    tipSourceAA: "AA",
    newTipBtn: "Neues Zitat",
    historyTitle: "Verlauf",
    filterModeLabel: "Filtern nach",
    filterDateLabel: "Datum",
    filterMonthLabel: "Monat",
    filterYearLabel: "Jahr",
    filterAllOption: "Alle",
    filterDateOption: "Datum",
    filterMonthOption: "Monat",
    filterYearOption: "Jahr",
    weekInfoTitle: "Wocheninformation",
    weekNumberLabel: "Woche Nr.",
    dateFromLabel: "Von",
    dateToLabel: "Bis",
    notesTitle: "Wochennotizen",
    notesLabel: "Freie Notizen",
    notesPlaceholder: "Hier wahrend der Woche schreiben...",
    reviewTitle: "Vertiefte Wochenruckschau",
    saveBtn: "Jetzt speichern",
    statusSaved: "Erfolgreich gespeichert.",
    statusAutoSaved: "Automatisch gespeichert.",
    statusNewWeek: "Neue Woche erstellt.",
    statusExported: "Sicherung exportiert.",
    statusLoaded: "Eintrag geladen.",
    statusDeleted: "Eintrag geloscht.",
    historyEmpty: "Keine Eintrage fur diesen Filter.",
    historyCountSingular: "1 Eintrag",
    historyCountPlural: "{count} Eintrage",
    weekOptionWithNumber: "Woche {week} ({from} - {to})",
    weekOptionWithoutNumber: "Woche {index} ({from} - {to})",
    historyWeekWithNumber: "Woche {week}",
    historyWeekWithoutNumber: "Woche ohne Nummer",
    historyPeriod: "Zeitraum: {from} bis {to}",
    historyUpdated: "Letzte Anderung: {updated}",
    openButton: "Offnen",
    deleteButton: "Loschen",
    sourceNA: "Narcotics Anonymous (NA)",
    sourceAA: "Alcoholics Anonymous (AA)",
    sourceAll: "NA + AA",
    tipMeta: "Quelle: {source}",
    modeSelectorTitle: "Wie mochtest du heute reflektieren?",
    modeSelectorSubtitle: "Wahle das Tempo, das jetzt am besten fur dich passt.",
    modeDailyTitle: "Tagliche Reflexion",
    modeDailyDesc: "Schnell, einfach und menschlich fur den heutigen Tag.",
    modeWeeklyTitle: "Wochentliche Reflexion",
    modeWeeklyDesc: "Tiefergehend, um deine Woche in Ruhe zu ordnen.",
    modeButton: "Modus wahlen",
    dailyEntryCountLabel: "tagliche Eintrage",
    dailyEntrySelectLabel: "Gespeicherte tagliche Reflexion",
    dailyHistoryTitle: "Taglicher Verlauf",
    newDailyBtn: "Neuer Tag",
    dailyTitle: "Tagliche Reflexion",
    dailySubtitle: "Ein kurzer Moment mit Prasenz und Ehrlichkeit.",
    dailyDateLabel: "Datum",
    dailyQ1Label: "Was war das wichtigste Ereignis deines Tages?",
    dailyQ1Hint: "Gefuhl / Ereignis",
    dailyQ1Placeholder: "Schreibe frei...",
    dailyQ2Label: "Warum war es wichtig?",
    dailyQ2Placeholder: "Was hat dich heute beruhrt?",
    dailyQ3Label: "Zwei Dinge, fur die ich dankbar bin.",
    dailyQ3Placeholder: "Du kannst in kurzen Satzen schreiben.",
    dailySaveBtn: "Tagliche Reflexion speichern",
    dailyStatusSaved: "Tagliche Reflexion erfolgreich gespeichert.",
    dailyStatusAutoSaved: "Tagliche Reflexion automatisch gespeichert.",
    dailyStatusNew: "Neue tagliche Reflexion erstellt.",
    dailyStatusLoaded: "Tagliche Reflexion geladen.",
    dailyStatusDeleted: "Tagliche Reflexion geloscht.",
    dailyHistoryEmpty: "Keine taglichen Reflexionen fur diesen Filter.",
    dailyHistoryCountSingular: "1 taglicher Eintrag",
    dailyHistoryCountPlural: "{count} tagliche Eintrage",
    dailyOption: "{date} ({updated})",
    dailyHistoryDate: "Datum: {date}",
    dailyHistoryUpdated: "Letzte Anderung: {updated}",
    q: [
      "1. Wenn ich diese Woche in einem ehrlichen Satz zusammenfassen musste, wie ware er?",
      "2. Welche Gefuhle waren am starksten prasent?",
      "3. Wie habe ich diese Woche auf meine Genesung geachtet?",
      "4. Grune, gelbe und rote Signale. Was kann ich jetzt anpassen?",
      "5. Wo war ich ehrlich zu mir selbst? Wo gab es Verdrangung?",
      "6. Wie ging es meinem Korper und meiner Energie?",
      "7. War ich fur wichtige Menschen prasent?",
      "8. Was habe ich diese Woche gelernt?",
      "9. Drei Dinge, fur die ich diese Woche dankbar bin.",
      "10. Bin ich der Person, die ich sein will, naher gekommen oder weiter weg?",
      "11. Welche Haltung mochte ich nachste Woche mehr uben?"
    ],
    tipsNA: [
      "Nur fur heute wahle ich Genesung.",
      "Einen Tag nach dem anderen.",
      "Ehrlichkeit offnet den Weg zur Veranderung.",
      "Ich muss das nicht allein schaffen.",
      "Fortschritt, nicht Perfektion."
    ],
    tipsAA: [
      "Das Wichtigste zuerst.",
      "Leben und leben lassen.",
      "Auch das wird vorubergehen.",
      "Tu das nachst Richtige.",
      "Gelassenheit zum Annehmen, Mut zum Verandern, Weisheit zum Unterscheiden."
    ]
  }
};

const authI18n = {
  pt: {
    langLabel: "Idioma",
    authKicker: "Caderno de Reflexao",
    authTitle: "Conta",
    authSubtitle: "Escolha uma opcao para continuar.",
    menuLogin: "Login",
    menuRegister: "Criar conta",
    menuRecover: "Recuperar conta",
    loginNameLabel: "Nome",
    loginNamePlaceholder: "O seu nome",
    loginPasswordLabel: "Password",
    loginPasswordPlaceholder: "A sua password",
    loginSubmit: "Entrar",
    registerNameLabel: "Nome",
    registerNamePlaceholder: "Nome da conta",
    registerEmailLabel: "Email de recuperacao",
    registerEmailPlaceholder: "nome@email.com",
    registerPasswordLabel: "Password",
    registerPasswordPlaceholder: "Minimo 6 caracteres",
    registerConfirmLabel: "Confirmar password",
    registerConfirmPlaceholder: "Repita a password",
    registerSubmit: "Criar conta",
    recoverNameLabel: "Nome",
    recoverNamePlaceholder: "Nome da conta",
    recoverEmailLabel: "Email",
    recoverEmailPlaceholder: "Email de recuperacao",
    recoverSubmit: "Enviar codigo provisorio",
    recoverResetInfoDefault: "Introduza o codigo provisorio recebido e defina nova password.",
    recoverResetInfoTemplate: "Codigo provisorio enviado para {email}. Introduza o codigo e a nova password. Codigo temporario visivel: {code}",
    recoverCodeLabel: "Codigo provisorio",
    recoverCodePlaceholder: "000000",
    recoverNewPasswordLabel: "Nova password",
    recoverNewPasswordPlaceholder: "Nova password",
    recoverConfirmPasswordLabel: "Confirmar nova password",
    recoverConfirmPasswordPlaceholder: "Confirmar nova password",
    recoverResetSubmit: "Atualizar password",
    recoverResetBack: "Voltar",
    toggleShow: "Ver",
    toggleHide: "Ocultar",
    toggleShowAria: "Mostrar password",
    toggleHideAria: "Ocultar password",
    msgEnterName: "Introduza o nome.",
    msgEnterRecoveryEmail: "Introduza um email de recuperacao valido.",
    msgPasswordMin: "A password deve ter pelo menos 6 caracteres.",
    msgPasswordsMismatch: "As passwords nao coincidem.",
    msgAccountExists: "Ja existe uma conta com esse nome.",
    msgAccountCreated: "Conta criada com sucesso. Pode fazer login.",
    msgFillNamePassword: "Preencha nome e password.",
    msgAccountNotFound: "Conta nao encontrada.",
    msgIncorrectPassword: "Password incorreta.",
    msgEnterAccountName: "Introduza o nome da conta.",
    msgEnterValidEmail: "Introduza um email valido.",
    msgNameEmailMismatch: "Nome e email nao correspondem a uma conta valida.",
    msgRecoveryCodeSent: "Codigo provisorio enviado. Pode continuar com o codigo mostrado no formulario.",
    msgEnter6Digits: "Introduza o codigo provisorio de 6 digitos.",
    msgNewPasswordMin: "A nova password deve ter pelo menos 6 caracteres.",
    msgNewPasswordMismatch: "A confirmacao da nova password nao coincide.",
    msgRequestExpired: "Pedido expirado. Inicie a recuperacao novamente.",
    msgInvalidRecoveryCode: "Codigo provisorio invalido.",
    msgPasswordUpdated: "Password atualizada. Agora faca login normalmente.",
    msgNoEmailClient: "Sem cliente de email disponivel. Codigo temporario: {code}",
    msgDetectedRecoveryLink: "Link de recuperacao detetado. Introduza o codigo provisorio.",
    mailRecoverSubject: "Codigo provisorio - Recuperacao de conta",
    mailAccountLabel: "Conta",
    mailRecoveryCodeLabel: "Codigo provisorio",
    mailValidForLabel: "Valido por {minutes} minutos.",
    mailLinkLabel: "Link"
  },
  en: {
    langLabel: "Language",
    authKicker: "Reflection Notebook",
    authTitle: "Account",
    authSubtitle: "Choose an option to continue.",
    menuLogin: "Login",
    menuRegister: "Create account",
    menuRecover: "Recover account",
    loginNameLabel: "Name",
    loginNamePlaceholder: "Your name",
    loginPasswordLabel: "Password",
    loginPasswordPlaceholder: "Your password",
    loginSubmit: "Sign in",
    registerNameLabel: "Name",
    registerNamePlaceholder: "Account name",
    registerEmailLabel: "Recovery email",
    registerEmailPlaceholder: "name@email.com",
    registerPasswordLabel: "Password",
    registerPasswordPlaceholder: "At least 6 characters",
    registerConfirmLabel: "Confirm password",
    registerConfirmPlaceholder: "Repeat your password",
    registerSubmit: "Create account",
    recoverNameLabel: "Name",
    recoverNamePlaceholder: "Account name",
    recoverEmailLabel: "Email",
    recoverEmailPlaceholder: "Recovery email",
    recoverSubmit: "Send temporary code",
    recoverResetInfoDefault: "Enter the temporary code you received and set a new password.",
    recoverResetInfoTemplate: "Temporary code sent to {email}. Enter the code and your new password. Temporary code shown: {code}",
    recoverCodeLabel: "Temporary code",
    recoverCodePlaceholder: "000000",
    recoverNewPasswordLabel: "New password",
    recoverNewPasswordPlaceholder: "New password",
    recoverConfirmPasswordLabel: "Confirm new password",
    recoverConfirmPasswordPlaceholder: "Confirm new password",
    recoverResetSubmit: "Update password",
    recoverResetBack: "Back",
    toggleShow: "Show",
    toggleHide: "Hide",
    toggleShowAria: "Show password",
    toggleHideAria: "Hide password",
    msgEnterName: "Please enter your name.",
    msgEnterRecoveryEmail: "Please enter a valid recovery email.",
    msgPasswordMin: "Password must have at least 6 characters.",
    msgPasswordsMismatch: "Passwords do not match.",
    msgAccountExists: "An account with this name already exists.",
    msgAccountCreated: "Account created successfully. You can now sign in.",
    msgFillNamePassword: "Fill in name and password.",
    msgAccountNotFound: "Account not found.",
    msgIncorrectPassword: "Incorrect password.",
    msgEnterAccountName: "Enter the account name.",
    msgEnterValidEmail: "Enter a valid email.",
    msgNameEmailMismatch: "Name and email do not match a valid account.",
    msgRecoveryCodeSent: "Temporary code sent. You can continue using the code shown in the form.",
    msgEnter6Digits: "Enter the 6-digit temporary code.",
    msgNewPasswordMin: "The new password must have at least 6 characters.",
    msgNewPasswordMismatch: "New password confirmation does not match.",
    msgRequestExpired: "Request expired. Start recovery again.",
    msgInvalidRecoveryCode: "Invalid temporary code.",
    msgPasswordUpdated: "Password updated. Please sign in normally.",
    msgNoEmailClient: "No email client available. Temporary code: {code}",
    msgDetectedRecoveryLink: "Recovery link detected. Enter the temporary code.",
    mailRecoverSubject: "Temporary code - Account recovery",
    mailAccountLabel: "Account",
    mailRecoveryCodeLabel: "Temporary code",
    mailValidForLabel: "Valid for {minutes} minutes.",
    mailLinkLabel: "Link"
  },
  fr: {
    langLabel: "Langue",
    authKicker: "Carnet de Reflexion",
    authTitle: "Compte",
    authSubtitle: "Choisissez une option pour continuer.",
    menuLogin: "Connexion",
    menuRegister: "Creer un compte",
    menuRecover: "Recuperer le compte",
    loginNameLabel: "Nom",
    loginNamePlaceholder: "Votre nom",
    loginPasswordLabel: "Mot de passe",
    loginPasswordPlaceholder: "Votre mot de passe",
    loginSubmit: "Entrer",
    registerNameLabel: "Nom",
    registerNamePlaceholder: "Nom du compte",
    registerEmailLabel: "Email de recuperation",
    registerEmailPlaceholder: "nom@email.com",
    registerPasswordLabel: "Mot de passe",
    registerPasswordPlaceholder: "Minimum 6 caracteres",
    registerConfirmLabel: "Confirmer le mot de passe",
    registerConfirmPlaceholder: "Repetez le mot de passe",
    registerSubmit: "Creer un compte",
    recoverNameLabel: "Nom",
    recoverNamePlaceholder: "Nom du compte",
    recoverEmailLabel: "Email",
    recoverEmailPlaceholder: "Email de recuperation",
    recoverSubmit: "Envoyer le code provisoire",
    recoverResetInfoDefault: "Entrez le code provisoire recu et definissez un nouveau mot de passe.",
    recoverResetInfoTemplate: "Code provisoire envoye a {email}. Entrez le code et le nouveau mot de passe. Code temporaire affiche: {code}",
    recoverCodeLabel: "Code provisoire",
    recoverCodePlaceholder: "000000",
    recoverNewPasswordLabel: "Nouveau mot de passe",
    recoverNewPasswordPlaceholder: "Nouveau mot de passe",
    recoverConfirmPasswordLabel: "Confirmer le nouveau mot de passe",
    recoverConfirmPasswordPlaceholder: "Confirmer le nouveau mot de passe",
    recoverResetSubmit: "Mettre a jour le mot de passe",
    recoverResetBack: "Retour",
    toggleShow: "Voir",
    toggleHide: "Masquer",
    toggleShowAria: "Afficher le mot de passe",
    toggleHideAria: "Masquer le mot de passe",
    msgEnterName: "Entrez le nom.",
    msgEnterRecoveryEmail: "Entrez un email de recuperation valide.",
    msgPasswordMin: "Le mot de passe doit contenir au moins 6 caracteres.",
    msgPasswordsMismatch: "Les mots de passe ne correspondent pas.",
    msgAccountExists: "Un compte avec ce nom existe deja.",
    msgAccountCreated: "Compte cree avec succes. Vous pouvez vous connecter.",
    msgFillNamePassword: "Remplissez le nom et le mot de passe.",
    msgAccountNotFound: "Compte introuvable.",
    msgIncorrectPassword: "Mot de passe incorrect.",
    msgEnterAccountName: "Entrez le nom du compte.",
    msgEnterValidEmail: "Entrez un email valide.",
    msgNameEmailMismatch: "Le nom et l'email ne correspondent pas a un compte valide.",
    msgRecoveryCodeSent: "Code provisoire envoye. Vous pouvez continuer avec le code affiche.",
    msgEnter6Digits: "Entrez le code provisoire de 6 chiffres.",
    msgNewPasswordMin: "Le nouveau mot de passe doit contenir au moins 6 caracteres.",
    msgNewPasswordMismatch: "La confirmation du nouveau mot de passe ne correspond pas.",
    msgRequestExpired: "Demande expiree. Relancez la recuperation.",
    msgInvalidRecoveryCode: "Code provisoire invalide.",
    msgPasswordUpdated: "Mot de passe mis a jour. Connectez-vous normalement.",
    msgNoEmailClient: "Aucun client email disponible. Code temporaire: {code}",
    msgDetectedRecoveryLink: "Lien de recuperation detecte. Entrez le code provisoire.",
    mailRecoverSubject: "Code provisoire - Recuperation de compte",
    mailAccountLabel: "Compte",
    mailRecoveryCodeLabel: "Code provisoire",
    mailValidForLabel: "Valide pendant {minutes} minutes.",
    mailLinkLabel: "Lien"
  },
  de: {
    langLabel: "Sprache",
    authKicker: "Reflexionsheft",
    authTitle: "Konto",
    authSubtitle: "Wahle eine Option, um fortzufahren.",
    menuLogin: "Anmelden",
    menuRegister: "Konto erstellen",
    menuRecover: "Konto wiederherstellen",
    loginNameLabel: "Name",
    loginNamePlaceholder: "Dein Name",
    loginPasswordLabel: "Passwort",
    loginPasswordPlaceholder: "Dein Passwort",
    loginSubmit: "Einloggen",
    registerNameLabel: "Name",
    registerNamePlaceholder: "Kontoname",
    registerEmailLabel: "Wiederherstellungs-E-Mail",
    registerEmailPlaceholder: "name@email.com",
    registerPasswordLabel: "Passwort",
    registerPasswordPlaceholder: "Mindestens 6 Zeichen",
    registerConfirmLabel: "Passwort bestaetigen",
    registerConfirmPlaceholder: "Passwort wiederholen",
    registerSubmit: "Konto erstellen",
    recoverNameLabel: "Name",
    recoverNamePlaceholder: "Kontoname",
    recoverEmailLabel: "E-Mail",
    recoverEmailPlaceholder: "Wiederherstellungs-E-Mail",
    recoverSubmit: "Temporaren Code senden",
    recoverResetInfoDefault: "Gib den erhaltenen temporaren Code ein und lege ein neues Passwort fest.",
    recoverResetInfoTemplate: "Temporarer Code an {email} gesendet. Gib den Code und das neue Passwort ein. Angezeigter temporarer Code: {code}",
    recoverCodeLabel: "Temporarer Code",
    recoverCodePlaceholder: "000000",
    recoverNewPasswordLabel: "Neues Passwort",
    recoverNewPasswordPlaceholder: "Neues Passwort",
    recoverConfirmPasswordLabel: "Neues Passwort bestaetigen",
    recoverConfirmPasswordPlaceholder: "Neues Passwort bestaetigen",
    recoverResetSubmit: "Passwort aktualisieren",
    recoverResetBack: "Zuruck",
    toggleShow: "Anzeigen",
    toggleHide: "Verbergen",
    toggleShowAria: "Passwort anzeigen",
    toggleHideAria: "Passwort verbergen",
    msgEnterName: "Bitte Namen eingeben.",
    msgEnterRecoveryEmail: "Bitte eine gultige Wiederherstellungs-E-Mail eingeben.",
    msgPasswordMin: "Das Passwort muss mindestens 6 Zeichen haben.",
    msgPasswordsMismatch: "Die Passworter stimmen nicht uberein.",
    msgAccountExists: "Ein Konto mit diesem Namen existiert bereits.",
    msgAccountCreated: "Konto erfolgreich erstellt. Du kannst dich jetzt anmelden.",
    msgFillNamePassword: "Name und Passwort ausfullen.",
    msgAccountNotFound: "Konto nicht gefunden.",
    msgIncorrectPassword: "Falsches Passwort.",
    msgEnterAccountName: "Kontonamen eingeben.",
    msgEnterValidEmail: "Gultige E-Mail eingeben.",
    msgNameEmailMismatch: "Name und E-Mail stimmen nicht mit einem gultigen Konto uberein.",
    msgRecoveryCodeSent: "Temporarer Code gesendet. Du kannst mit dem angezeigten Code fortfahren.",
    msgEnter6Digits: "Bitte den 6-stelligen temporaren Code eingeben.",
    msgNewPasswordMin: "Das neue Passwort muss mindestens 6 Zeichen haben.",
    msgNewPasswordMismatch: "Die Bestatigung des neuen Passworts stimmt nicht uberein.",
    msgRequestExpired: "Anfrage abgelaufen. Starte die Wiederherstellung erneut.",
    msgInvalidRecoveryCode: "Ungultiger temporarer Code.",
    msgPasswordUpdated: "Passwort aktualisiert. Bitte normal anmelden.",
    msgNoEmailClient: "Kein E-Mail-Client verfugbar. Temporarer Code: {code}",
    msgDetectedRecoveryLink: "Wiederherstellungslink erkannt. Bitte temporaren Code eingeben.",
    mailRecoverSubject: "Temporarer Code - Kontowiederherstellung",
    mailAccountLabel: "Konto",
    mailRecoveryCodeLabel: "Temporarer Code",
    mailValidForLabel: "Gultig fur {minutes} Minuten.",
    mailLinkLabel: "Link"
  },
  es: {
    langLabel: "Idioma",
    authKicker: "Cuaderno de Reflexion",
    authTitle: "Cuenta",
    authSubtitle: "Elige una opcion para continuar.",
    menuLogin: "Iniciar sesion",
    menuRegister: "Crear cuenta",
    menuRecover: "Recuperar cuenta",
    loginNameLabel: "Nombre",
    loginNamePlaceholder: "Tu nombre",
    loginPasswordLabel: "Contrasena",
    loginPasswordPlaceholder: "Tu contrasena",
    loginSubmit: "Entrar",
    registerNameLabel: "Nombre",
    registerNamePlaceholder: "Nombre de la cuenta",
    registerEmailLabel: "Email de recuperacion",
    registerEmailPlaceholder: "nombre@email.com",
    registerPasswordLabel: "Contrasena",
    registerPasswordPlaceholder: "Minimo 6 caracteres",
    registerConfirmLabel: "Confirmar contrasena",
    registerConfirmPlaceholder: "Repite la contrasena",
    registerSubmit: "Crear cuenta",
    recoverNameLabel: "Nombre",
    recoverNamePlaceholder: "Nombre de la cuenta",
    recoverEmailLabel: "Email",
    recoverEmailPlaceholder: "Email de recuperacion",
    recoverSubmit: "Enviar codigo provisional",
    recoverResetInfoDefault: "Introduce el codigo provisional recibido y define una nueva contrasena.",
    recoverResetInfoTemplate: "Codigo provisional enviado a {email}. Introduce el codigo y la nueva contrasena. Codigo temporal visible: {code}",
    recoverCodeLabel: "Codigo provisional",
    recoverCodePlaceholder: "000000",
    recoverNewPasswordLabel: "Nueva contrasena",
    recoverNewPasswordPlaceholder: "Nueva contrasena",
    recoverConfirmPasswordLabel: "Confirmar nueva contrasena",
    recoverConfirmPasswordPlaceholder: "Confirmar nueva contrasena",
    recoverResetSubmit: "Actualizar contrasena",
    recoverResetBack: "Volver",
    toggleShow: "Ver",
    toggleHide: "Ocultar",
    toggleShowAria: "Mostrar contrasena",
    toggleHideAria: "Ocultar contrasena",
    msgEnterName: "Introduce el nombre.",
    msgEnterRecoveryEmail: "Introduce un email de recuperacion valido.",
    msgPasswordMin: "La contrasena debe tener al menos 6 caracteres.",
    msgPasswordsMismatch: "Las contrasenas no coinciden.",
    msgAccountExists: "Ya existe una cuenta con ese nombre.",
    msgAccountCreated: "Cuenta creada con exito. Ya puedes iniciar sesion.",
    msgFillNamePassword: "Completa nombre y contrasena.",
    msgAccountNotFound: "Cuenta no encontrada.",
    msgIncorrectPassword: "Contrasena incorrecta.",
    msgEnterAccountName: "Introduce el nombre de la cuenta.",
    msgEnterValidEmail: "Introduce un email valido.",
    msgNameEmailMismatch: "Nombre y email no coinciden con una cuenta valida.",
    msgRecoveryCodeSent: "Codigo provisional enviado. Puedes continuar con el codigo mostrado.",
    msgEnter6Digits: "Introduce el codigo provisional de 6 digitos.",
    msgNewPasswordMin: "La nueva contrasena debe tener al menos 6 caracteres.",
    msgNewPasswordMismatch: "La confirmacion de la nueva contrasena no coincide.",
    msgRequestExpired: "Solicitud expirada. Inicia la recuperacion otra vez.",
    msgInvalidRecoveryCode: "Codigo provisional invalido.",
    msgPasswordUpdated: "Contrasena actualizada. Ahora inicia sesion normalmente.",
    msgNoEmailClient: "No hay cliente de email disponible. Codigo temporal: {code}",
    msgDetectedRecoveryLink: "Enlace de recuperacion detectado. Introduce el codigo provisional.",
    mailRecoverSubject: "Codigo provisional - Recuperacion de cuenta",
    mailAccountLabel: "Cuenta",
    mailRecoveryCodeLabel: "Codigo provisional",
    mailValidForLabel: "Valido por {minutes} minutos.",
    mailLinkLabel: "Enlace"
  }
};

const state = {
  accounts: readJSON(ACCOUNTS_KEY, []),
  entriesByUser: readJSON(ENTRIES_KEY, {}),
  dailyEntriesByUser: readJSON(DAILY_ENTRIES_KEY, {}),
  pendingCodes: readJSON(PENDING_KEY, []),
  activeMenu: "login",
  activeModule: "selector",
  currentUser: null,
  currentEntries: [],
  currentEntryId: "",
  currentDailyEntries: [],
  currentDailyEntryId: "",
  authLang: "pt",
  currentLang: "pt",
  activeRecoverToken: ""
};

const authOverlay = document.querySelector("#authOverlay");
const app = document.querySelector("#app");
const authStatus = document.querySelector("#authStatus");
const authLanguage = document.querySelector("#authLanguage");

const authMenuButtons = Array.from(document.querySelectorAll("[data-auth-menu]"));

const panelLogin = document.querySelector("#panelLogin");
const panelRegister = document.querySelector("#panelRegister");
const panelRecover = document.querySelector("#panelRecover");

const loginForm = document.querySelector("#loginForm");
const loginName = document.querySelector("#loginName");
const loginPassword = document.querySelector("#loginPassword");

const registerForm = document.querySelector("#registerForm");
const registerName = document.querySelector("#registerName");
const registerEmail = document.querySelector("#registerEmail");
const registerPassword = document.querySelector("#registerPassword");
const registerConfirm = document.querySelector("#registerConfirm");

const recoverForm = document.querySelector("#recoverForm");
const recoverName = document.querySelector("#recoverName");
const recoverEmail = document.querySelector("#recoverEmail");
const recoverResetForm = document.querySelector("#recoverResetForm");
const recoverResetInfo = document.querySelector("#recoverResetInfo");
const recoverCode = document.querySelector("#recoverCode");
const recoverNewPassword = document.querySelector("#recoverNewPassword");
const recoverConfirmPassword = document.querySelector("#recoverConfirmPassword");
const recoverResetBack = document.querySelector("#recoverResetBack");

const weekSelect = document.querySelector("#weekSelect");
const newWeekBtn = document.querySelector("#newWeekBtn");
const exportBtn = document.querySelector("#exportBtn");
const logoutBtn = document.querySelector("#logoutBtn");
const reflectionForm = document.querySelector("#reflectionForm");
const status = document.querySelector("#status");
const entryCount = document.querySelector("#entryCount");

const tipSource = document.querySelector("#tipSource");
const newTipBtn = document.querySelector("#newTipBtn");
const tipQuote = document.querySelector("#tipQuote");
const tipMeta = document.querySelector("#tipMeta");

const historyFilterMode = document.querySelector("#historyFilterMode");
const historyDateWrap = document.querySelector("#historyDateWrap");
const historyMonthWrap = document.querySelector("#historyMonthWrap");
const historyYearWrap = document.querySelector("#historyYearWrap");
const historyDate = document.querySelector("#historyDate");
const historyMonth = document.querySelector("#historyMonth");
const historyYear = document.querySelector("#historyYear");
const historyStats = document.querySelector("#historyStats");
const historyList = document.querySelector("#historyList");

const modeSelector = document.querySelector("#modeSelector");
const modeDailyBtn = document.querySelector("#modeDailyBtn");
const modeWeeklyBtn = document.querySelector("#modeWeeklyBtn");
const moduleWeekly = document.querySelector("#moduleWeekly");
const moduleDaily = document.querySelector("#moduleDaily");
const weeklyModeBtn = document.querySelector("#weeklyModeBtn");

const dailyModeBtn = document.querySelector("#dailyModeBtn");
const dailyLogoutBtn = document.querySelector("#dailyLogoutBtn");
const dailyEntrySelect = document.querySelector("#dailyEntrySelect");
const newDailyBtn = document.querySelector("#newDailyBtn");
const dailyForm = document.querySelector("#dailyForm");
const dailyStatus = document.querySelector("#dailyStatus");

const dailyHistoryFilterMode = document.querySelector("#dailyHistoryFilterMode");
const dailyHistoryDateWrap = document.querySelector("#dailyHistoryDateWrap");
const dailyHistoryMonthWrap = document.querySelector("#dailyHistoryMonthWrap");
const dailyHistoryYearWrap = document.querySelector("#dailyHistoryYearWrap");
const dailyHistoryDate = document.querySelector("#dailyHistoryDate");
const dailyHistoryMonth = document.querySelector("#dailyHistoryMonth");
const dailyHistoryYear = document.querySelector("#dailyHistoryYear");
const dailyHistoryStats = document.querySelector("#dailyHistoryStats");
const dailyHistoryList = document.querySelector("#dailyHistoryList");

boot();

function boot() {
  const storedLang = resolveLanguage(readJSON(UI_LANG_KEY, "pt"));
  state.authLang = storedLang;
  state.currentLang = storedLang;
  if (authLanguage) {
    authLanguage.value = storedLang;
  }
  cleanupPendingCodes();
  bindEvents();
  setupPasswordToggles();
  applyLanguage();
  switchAuthMenu(state.accounts.length ? "login" : "register");
  hydrateTokensFromUrl();
}

function bindEvents() {
  authMenuButtons.forEach((button) => {
    button.addEventListener("click", () => {
      switchAuthMenu(button.dataset.authMenu);
    });
  });

  authLanguage.addEventListener("change", () => {
    setGlobalLanguage(authLanguage.value);
  });

  loginForm.addEventListener("submit", onLoginSubmit);
  registerForm.addEventListener("submit", onRegisterSubmit);

  recoverForm.addEventListener("submit", onRecoverSubmit);
  recoverResetForm.addEventListener("submit", onRecoverResetSubmit);
  recoverResetBack.addEventListener("click", () => {
    state.activeRecoverToken = "";
    recoverResetForm.hidden = true;
    recoverForm.hidden = false;
    recoverResetInfo.dataset.email = "";
    recoverResetInfo.dataset.code = "";
    setAuthStatus("", "");
  });

  modeDailyBtn.addEventListener("click", openDailyModule);
  modeWeeklyBtn.addEventListener("click", openWeeklyModule);
  weeklyModeBtn.addEventListener("click", () => {
    saveCurrentEntry(false);
    showModuleSelector();
  });
  dailyModeBtn.addEventListener("click", () => {
    saveCurrentDailyEntry(false);
    showModuleSelector();
  });

  newWeekBtn.addEventListener("click", () => {
    saveCurrentEntry(false);
    createNewWeek();
    setStatusText(currentPack().statusNewWeek, "ok");
  });

  exportBtn.addEventListener("click", () => {
    saveCurrentEntry(false);
    exportCurrentEntries();
    setStatusText(currentPack().statusExported, "ok");
  });

  logoutBtn.addEventListener("click", () => {
    saveCurrentEntry(false);
    saveCurrentDailyEntry(false);
    closeSession();
  });

  dailyLogoutBtn.addEventListener("click", () => {
    saveCurrentDailyEntry(false);
    saveCurrentEntry(false);
    closeSession();
  });

  weekSelect.addEventListener("change", () => {
    saveCurrentEntry(false);
    loadEntry(weekSelect.value);
    setStatusText(currentPack().statusLoaded, "ok");
  });

  reflectionForm.addEventListener("submit", (event) => {
    event.preventDefault();
    saveCurrentEntry(true);
  });

  reflectionForm.addEventListener("input", () => {
    saveCurrentEntry(false);
    setStatusText(currentPack().statusAutoSaved, "ok", 1300);
    renderHistory();
  });

  dailyEntrySelect.addEventListener("change", () => {
    saveCurrentDailyEntry(false);
    loadDailyEntry(dailyEntrySelect.value);
    setDailyStatusText(pickText("dailyStatusLoaded"), "ok");
  });

  newDailyBtn.addEventListener("click", () => {
    saveCurrentDailyEntry(false);
    createNewDailyEntry();
    setDailyStatusText(pickText("dailyStatusNew"), "ok");
  });

  dailyForm.addEventListener("submit", (event) => {
    event.preventDefault();
    saveCurrentDailyEntry(true);
  });

  dailyForm.addEventListener("input", () => {
    saveCurrentDailyEntry(false);
    setDailyStatusText(pickText("dailyStatusAutoSaved"), "ok", 1300);
    renderDailyHistory();
  });

  newTipBtn.addEventListener("click", renderRandomTip);
  tipSource.addEventListener("change", renderRandomTip);

  historyFilterMode.addEventListener("change", () => {
    updateHistoryFilterVisibility();
    renderHistory();
  });

  historyDate.addEventListener("change", renderHistory);
  historyMonth.addEventListener("change", renderHistory);
  historyYear.addEventListener("change", renderHistory);

  historyList.addEventListener("click", onHistoryAction);

  dailyHistoryFilterMode.addEventListener("change", () => {
    updateDailyHistoryFilterVisibility();
    renderDailyHistory();
  });

  dailyHistoryDate.addEventListener("change", renderDailyHistory);
  dailyHistoryMonth.addEventListener("change", renderDailyHistory);
  dailyHistoryYear.addEventListener("change", renderDailyHistory);

  dailyHistoryList.addEventListener("click", onDailyHistoryAction);
}

function setupPasswordToggles() {
  document.querySelectorAll("[data-toggle-pass]").forEach((button) => {
    button.addEventListener("click", () => {
      const inputId = button.getAttribute("data-toggle-pass");
      const input = document.getElementById(inputId);
      if (!input) {
        return;
      }

      const toText = input.type === "password";
      input.type = toText ? "text" : "password";
      button.textContent = toText ? authText("toggleHide") : authText("toggleShow");
      button.setAttribute("aria-label", toText ? authText("toggleHideAria") : authText("toggleShowAria"));
    });
  });
}

function switchAuthMenu(menu) {
  state.activeMenu = menu;
  authMenuButtons.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.authMenu === menu);
  });

  panelLogin.hidden = menu !== "login";
  panelRegister.hidden = menu !== "register";
  panelRecover.hidden = menu !== "recover";

  setAuthStatus("", "");

  if (menu === "login") {
    recoverResetForm.hidden = true;
    recoverForm.hidden = false;
    loginName.focus();
    return;
  }

  if (menu === "register") {
    recoverResetForm.hidden = true;
    recoverForm.hidden = false;
    registerName.focus();
    return;
  }

  recoverName.focus();
}

function showModuleSelector() {
  state.activeModule = "selector";
  modeSelector.hidden = false;
  moduleWeekly.hidden = true;
  moduleDaily.hidden = true;
  updateEntryCounter();
}

function openWeeklyModule() {
  state.activeModule = "weekly";
  modeSelector.hidden = true;
  moduleWeekly.hidden = false;
  moduleDaily.hidden = true;

  if (!state.currentEntries.length) {
    createNewWeek();
  } else if (!state.currentEntryId) {
    loadEntry(state.currentEntries[0].id);
  } else {
    loadEntry(state.currentEntryId);
  }

  updateEntryCounter();
  renderRandomTip();
  updateHistoryFilterVisibility();
  renderHistory();
}

function openDailyModule() {
  state.activeModule = "daily";
  modeSelector.hidden = true;
  moduleWeekly.hidden = true;
  moduleDaily.hidden = false;

  if (!state.currentDailyEntries.length) {
    createNewDailyEntry();
  } else if (!state.currentDailyEntryId) {
    loadDailyEntry(state.currentDailyEntries[0].id);
  } else {
    loadDailyEntry(state.currentDailyEntryId);
  }

  updateEntryCounter();
  updateDailyHistoryFilterVisibility();
  renderDailyHistory();
}

async function onRegisterSubmit(event) {
  event.preventDefault();

  const name = registerName.value.trim();
  const email = normalizeEmail(registerEmail.value);
  const password = registerPassword.value.trim();
  const confirmPassword = registerConfirm.value.trim();

  if (!name) {
    setAuthStatus(authText("msgEnterName"), "error");
    return;
  }

  if (!isValidEmail(email)) {
    setAuthStatus(authText("msgEnterRecoveryEmail"), "error");
    return;
  }

  if (password.length < 6) {
    setAuthStatus(authText("msgPasswordMin"), "error");
    return;
  }

  if (password !== confirmPassword) {
    setAuthStatus(authText("msgPasswordsMismatch"), "error");
    return;
  }

  const normalizedName = normalizeName(name);
  if (findAccountByName(normalizedName)) {
    setAuthStatus(authText("msgAccountExists"), "error");
    return;
  }

  const account = {
    id: createId(),
    name,
    nameKey: normalizedName,
    email,
    language: resolveLanguage(state.authLang),
    passwordHash: await hashPassword(password),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  state.accounts = [...state.accounts, account];
  persistAccounts();

  registerForm.reset();
  switchAuthMenu("login");
  loginName.value = account.name;
  setAuthStatus(authText("msgAccountCreated"), "ok");
}

function onLoginSubmit(event) {
  event.preventDefault();

  const name = loginName.value.trim();
  const password = loginPassword.value.trim();

  if (!name || !password) {
    setAuthStatus(authText("msgFillNamePassword"), "error");
    return;
  }

  const account = findAccountByName(normalizeName(name));
  if (!account) {
    setAuthStatus(authText("msgAccountNotFound"), "error");
    return;
  }

  hashPassword(password).then((passwordHash) => {
    if (passwordHash !== account.passwordHash) {
      setAuthStatus(authText("msgIncorrectPassword"), "error");
      return;
    }

    startSession(account);
    setAuthStatus("", "");
  });
}

function onRecoverSubmit(event) {
  event.preventDefault();
  cleanupPendingCodes();

  const name = recoverName.value.trim();
  const email = normalizeEmail(recoverEmail.value);

  if (!name) {
    setAuthStatus(authText("msgEnterAccountName"), "error");
    return;
  }

  if (!isValidEmail(email)) {
    setAuthStatus(authText("msgEnterValidEmail"), "error");
    return;
  }

  const account = findAccountByName(normalizeName(name));
  if (!account || normalizeEmail(account.email) !== email) {
    setAuthStatus(authText("msgNameEmailMismatch"), "error");
    return;
  }

  const code = createCode();
  const token = createId();
  const record = {
    token,
    type: "recover",
    accountId: account.id,
    accountName: account.name,
    email,
    createdAt: new Date().toISOString(),
    expiresAt: Date.now() + CODE_TTL_MINUTES * 60000,
    usedAt: ""
  };

  state.pendingCodes = [...state.pendingCodes, record];
  persistPendingCodes();
  state.activeRecoverToken = token;

  updateCodeInRecord(token, code);

  recoverForm.hidden = true;
  recoverResetForm.hidden = false;
  recoverCode.value = "";
  recoverNewPassword.value = "";
  recoverConfirmPassword.value = "";
  recoverResetInfo.dataset.email = email;
  recoverResetInfo.dataset.code = code;
  recoverResetInfo.textContent = template(authText("recoverResetInfoTemplate"), { email, code });
  setAuthStatus(authText("msgRecoveryCodeSent"), "ok");
  recoverCode.focus();

  setTimeout(() => {
    sendCodeByEmail({
      to: email,
      subject: authText("mailRecoverSubject"),
      message: [
        `${authText("mailAccountLabel")}: ${account.name}`,
        `${authText("mailRecoveryCodeLabel")}: ${code}`,
        template(authText("mailValidForLabel"), { minutes: String(CODE_TTL_MINUTES) }),
        "",
        `${authText("mailLinkLabel")}: ${buildAuthLink("recover", token, email)}`
      ].join("\r\n")
    }, code);
  }, 120);
}

async function onRecoverResetSubmit(event) {
  event.preventDefault();
  cleanupPendingCodes();

  const code = recoverCode.value.trim();
  const newPassword = recoverNewPassword.value.trim();
  const confirmPassword = recoverConfirmPassword.value.trim();

  if (!code || code.length !== 6) {
    setAuthStatus(authText("msgEnter6Digits"), "error");
    return;
  }

  if (newPassword.length < 6) {
    setAuthStatus(authText("msgNewPasswordMin"), "error");
    return;
  }

  if (newPassword !== confirmPassword) {
    setAuthStatus(authText("msgNewPasswordMismatch"), "error");
    return;
  }

  const record = getPendingRecord(state.activeRecoverToken, "recover");
  if (!record) {
    setAuthStatus(authText("msgRequestExpired"), "error");
    return;
  }

  if (record.code !== code) {
    setAuthStatus(authText("msgInvalidRecoveryCode"), "error");
    return;
  }

  const index = state.accounts.findIndex((item) => item.id === record.accountId);
  if (index === -1) {
    setAuthStatus(authText("msgAccountNotFound"), "error");
    return;
  }

  state.accounts[index] = {
    ...state.accounts[index],
    passwordHash: await hashPassword(newPassword),
    updatedAt: new Date().toISOString()
  };
  persistAccounts();

  markPendingAsUsed(record.token);
  state.activeRecoverToken = "";

  recoverForm.reset();
  recoverResetForm.reset();
  recoverResetForm.hidden = true;
  recoverForm.hidden = false;
  recoverResetInfo.dataset.email = "";
  recoverResetInfo.dataset.code = "";

  switchAuthMenu("login");
  loginName.value = state.accounts[index].name;
  setAuthStatus(authText("msgPasswordUpdated"), "ok");
}

function sendCodeByEmail(payload, code) {
  const subject = encodeURIComponent(payload.subject);
  const body = encodeURIComponent(payload.message);
  try {
    window.location.href = `mailto:${payload.to}?subject=${subject}&body=${body}`;
  } catch {
    // Keep fallback below.
  }

  if (!navigator.onLine) {
    setAuthStatus(template(authText("msgNoEmailClient"), { code }), "ok");
  }
}

function startSession(account) {
  const preferredLang = resolveLanguage(state.authLang || account.language || "pt");
  state.currentUser = account;
  state.currentLang = preferredLang;
  state.authLang = preferredLang;
  state.activeModule = "selector";
  writeJSON(UI_LANG_KEY, state.authLang);
  if (authLanguage) {
    authLanguage.value = state.authLang;
  }

  document.body.classList.remove("locked");
  authOverlay.hidden = true;
  app.setAttribute("aria-hidden", "false");

  loadEntriesForCurrentUser();
  loadDailyEntriesForCurrentUser();
  applyLanguage();

  if (!state.currentEntries.length) {
    createNewWeek();
  } else {
    renderWeekOptions();
    loadEntry(state.currentEntries[0].id);
  }

  if (!state.currentDailyEntries.length) {
    createNewDailyEntry();
  } else {
    renderDailyOptions();
    loadDailyEntry(state.currentDailyEntries[0].id);
  }

  renderRandomTip();
  updateHistoryFilterVisibility();
  renderHistory();
  updateDailyHistoryFilterVisibility();
  renderDailyHistory();
  showModuleSelector();
}

function closeSession() {
  state.currentUser = null;
  state.currentEntries = [];
  state.currentEntryId = "";
  state.currentDailyEntries = [];
  state.currentDailyEntryId = "";
  state.currentLang = state.authLang;
  state.activeModule = "selector";

  authOverlay.hidden = false;
  app.setAttribute("aria-hidden", "true");
  document.body.classList.add("locked");

  loginPassword.value = "";
  modeSelector.hidden = true;
  moduleWeekly.hidden = true;
  moduleDaily.hidden = true;
  switchAuthMenu("login");
}

function loadEntriesForCurrentUser() {
  if (!state.currentUser) {
    state.currentEntries = [];
    updateEntryCounter();
    return;
  }

  const all = state.entriesByUser[state.currentUser.id];
  state.currentEntries = Array.isArray(all) ? [...all] : [];
  updateEntryCounter();
}

function persistEntriesForCurrentUser() {
  if (!state.currentUser) {
    return;
  }

  state.entriesByUser[state.currentUser.id] = [...state.currentEntries];
  writeJSON(ENTRIES_KEY, state.entriesByUser);
  updateEntryCounter();
}

function loadDailyEntriesForCurrentUser() {
  if (!state.currentUser) {
    state.currentDailyEntries = [];
    updateEntryCounter();
    return;
  }

  const all = state.dailyEntriesByUser[state.currentUser.id];
  state.currentDailyEntries = Array.isArray(all) ? [...all] : [];
  updateEntryCounter();
}

function persistDailyEntriesForCurrentUser() {
  if (!state.currentUser) {
    return;
  }

  state.dailyEntriesByUser[state.currentUser.id] = [...state.currentDailyEntries];
  writeJSON(DAILY_ENTRIES_KEY, state.dailyEntriesByUser);
  updateEntryCounter();
}

function updateEntryCounter() {
  if (state.activeModule === "daily") {
    entryCount.textContent = String(state.currentDailyEntries.length);
    setText("entryCountLabel", pickText("dailyEntryCountLabel"));
    return;
  }

  entryCount.textContent = String(state.currentEntries.length);
  setText("entryCountLabel", currentPack().entryCountLabel);
}

function createNewWeek() {
  const monday = startOfWeek(new Date());
  const sunday = new Date(monday);
  sunday.setDate(monday.getDate() + 6);

  const entry = {
    id: createId(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    weekNumber: "",
    dateFrom: formatDateInput(monday),
    dateTo: formatDateInput(sunday),
    notes: "",
    q1: "", q2: "", q3: "", q4: "", q5: "", q6: "", q7: "", q8: "", q9: "", q10: "", q11: ""
  };

  state.currentEntries.unshift(entry);
  persistEntriesForCurrentUser();
  renderWeekOptions();
  loadEntry(entry.id);
  renderHistory();
}

function renderWeekOptions() {
  const pack = currentPack();
  const previous = state.currentEntryId;
  weekSelect.innerHTML = "";

  state.currentEntries.forEach((entry, index) => {
    const option = document.createElement("option");
    option.value = entry.id;

    option.textContent = entry.weekNumber
      ? template(pack.weekOptionWithNumber, {
          week: entry.weekNumber,
          from: entry.dateFrom || "?",
          to: entry.dateTo || "?"
        })
      : template(pack.weekOptionWithoutNumber, {
          index: String(index + 1),
          from: entry.dateFrom || "?",
          to: entry.dateTo || "?"
        });

    weekSelect.appendChild(option);
  });

  if (previous) {
    weekSelect.value = previous;
  }
}

function loadEntry(id) {
  const entry = state.currentEntries.find((item) => item.id === id);
  if (!entry) {
    return;
  }

  state.currentEntryId = entry.id;
  weekSelect.value = entry.id;

  inputNames.forEach((name) => {
    const field = getField(name);
    if (field) {
      field.value = entry[name] || "";
    }
  });
}

function saveCurrentEntry(showSaved) {
  if (!state.currentEntryId) {
    return;
  }

  const index = state.currentEntries.findIndex((item) => item.id === state.currentEntryId);
  if (index === -1) {
    return;
  }

  const next = { ...state.currentEntries[index] };
  inputNames.forEach((name) => {
    const field = getField(name);
    if (field) {
      next[name] = field.value.trim();
    }
  });

  next.updatedAt = new Date().toISOString();
  state.currentEntries[index] = next;
  persistEntriesForCurrentUser();
  renderWeekOptions();
  weekSelect.value = state.currentEntryId;

  if (showSaved) {
    setStatusText(currentPack().statusSaved, "ok");
  }
}

function createNewDailyEntry() {
  const now = new Date();
  const stamp = now.toISOString();

  const entry = {
    id: createId(),
    dailyDate: formatDateInput(now),
    dailyEvent: "",
    dailyWhy: "",
    dailyGratitude: "",
    createdAt: stamp,
    updatedAt: stamp
  };

  state.currentDailyEntries.unshift(entry);
  persistDailyEntriesForCurrentUser();
  renderDailyOptions();
  loadDailyEntry(entry.id);
  renderDailyHistory();
}

function renderDailyOptions() {
  const previous = state.currentDailyEntryId;
  dailyEntrySelect.innerHTML = "";

  state.currentDailyEntries.forEach((entry) => {
    const option = document.createElement("option");
    option.value = entry.id;
    option.textContent = template(pickText("dailyOption"), {
      date: entry.dailyDate || toDateOnly(entry.createdAt) || "?",
      updated: formatDateTime(entry.updatedAt || entry.createdAt)
    });
    dailyEntrySelect.appendChild(option);
  });

  if (previous && state.currentDailyEntries.some((entry) => entry.id === previous)) {
    dailyEntrySelect.value = previous;
  }
}

function loadDailyEntry(id) {
  const entry = state.currentDailyEntries.find((item) => item.id === id);
  if (!entry) {
    return;
  }

  state.currentDailyEntryId = entry.id;
  dailyEntrySelect.value = entry.id;

  dailyInputNames.forEach((name) => {
    const field = getField(name);
    if (field) {
      field.value = entry[name] || "";
    }
  });
}

function saveCurrentDailyEntry(showSaved) {
  if (!state.currentDailyEntryId) {
    return;
  }

  const index = state.currentDailyEntries.findIndex((item) => item.id === state.currentDailyEntryId);
  if (index === -1) {
    return;
  }

  const next = { ...state.currentDailyEntries[index] };
  dailyInputNames.forEach((name) => {
    const field = getField(name);
    if (field) {
      next[name] = field.value.trim();
    }
  });

  if (!next.dailyDate) {
    next.dailyDate = formatDateInput(new Date());
  }

  next.updatedAt = new Date().toISOString();
  state.currentDailyEntries[index] = next;
  persistDailyEntriesForCurrentUser();
  renderDailyOptions();
  dailyEntrySelect.value = state.currentDailyEntryId;

  if (showSaved) {
    setDailyStatusText(pickText("dailyStatusSaved"), "ok");
  }
}

function exportCurrentEntries() {
  const blob = new Blob([JSON.stringify(state.currentEntries, null, 2)], { type: "application/json" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = pickText("exportFileName");
  link.click();
  URL.revokeObjectURL(link.href);
}

function renderRandomTip() {
  const pack = currentPack();
  const source = tipSource.value || "all";

  let pool = [];
  let sourceLabel = pack.sourceAll;

  if (source === "na") {
    pool = pack.tipsNA;
    sourceLabel = pack.sourceNA;
  } else if (source === "aa") {
    pool = pack.tipsAA;
    sourceLabel = pack.sourceAA;
  } else {
    pool = [...pack.tipsNA, ...pack.tipsAA];
  }

  const quote = pool[Math.floor(Math.random() * pool.length)] || "";
  tipQuote.textContent = quote;
  tipMeta.textContent = template(pack.tipMeta, { source: sourceLabel });
}

function updateHistoryFilterVisibility() {
  const mode = historyFilterMode.value;
  historyDateWrap.hidden = mode !== "date";
  historyMonthWrap.hidden = mode !== "month";
  historyYearWrap.hidden = mode !== "year";
}

function renderHistory() {
  const pack = currentPack();
  const entries = [...state.currentEntries].sort((left, right) => {
    const leftMs = new Date(left.updatedAt || left.createdAt || 0).getTime();
    const rightMs = new Date(right.updatedAt || right.createdAt || 0).getTime();
    return rightMs - leftMs;
  });

  populateHistoryYears(entries);
  const filtered = filterHistoryEntries(entries);

  historyStats.textContent = filtered.length === 1
    ? pack.historyCountSingular
    : template(pack.historyCountPlural, { count: String(filtered.length) });

  if (!filtered.length) {
    historyList.innerHTML = `<div class="history-empty">${escapeHtml(pack.historyEmpty)}</div>`;
    return;
  }

  historyList.innerHTML = filtered.map((entry) => {
    const weekLabel = entry.weekNumber
      ? template(pack.historyWeekWithNumber, { week: escapeHtml(entry.weekNumber) })
      : pack.historyWeekWithoutNumber;

    const period = template(pack.historyPeriod, {
      from: escapeHtml(entry.dateFrom || "?"),
      to: escapeHtml(entry.dateTo || "?")
    });

    const updated = template(pack.historyUpdated, {
      updated: escapeHtml(formatDateTime(entry.updatedAt || entry.createdAt))
    });

    return `
      <article class="history-item">
        <div class="history-item-top">
          <div>
            <h4>${weekLabel}</h4>
            <p>${period}</p>
            <p>${updated}</p>
          </div>
          <div>
            <button type="button" class="ghost-button" data-history-open="${escapeHtml(entry.id)}">${escapeHtml(pack.openButton)}</button>
            <button type="button" class="ghost-button" data-history-delete="${escapeHtml(entry.id)}">${escapeHtml(pack.deleteButton)}</button>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

function filterHistoryEntries(entries) {
  const mode = historyFilterMode.value;

  if (mode === "date") {
    return historyDate.value
      ? entries.filter((entry) => toDateOnly(entry.updatedAt || entry.createdAt) === historyDate.value)
      : [];
  }

  if (mode === "month") {
    return historyMonth.value
      ? entries.filter((entry) => toDateOnly(entry.updatedAt || entry.createdAt).startsWith(historyMonth.value))
      : [];
  }

  if (mode === "year") {
    return historyYear.value
      ? entries.filter((entry) => toDateOnly(entry.updatedAt || entry.createdAt).startsWith(historyYear.value))
      : [];
  }

  return entries;
}

function populateHistoryYears(entries) {
  const selected = historyYear.value;
  const years = Array.from(
    new Set(entries.map((entry) => toDateOnly(entry.updatedAt || entry.createdAt).slice(0, 4)).filter(Boolean))
  ).sort((left, right) => Number(right) - Number(left));

  historyYear.innerHTML = "";

  const empty = document.createElement("option");
  empty.value = "";
  empty.textContent = "-";
  historyYear.appendChild(empty);

  years.forEach((year) => {
    const option = document.createElement("option");
    option.value = year;
    option.textContent = year;
    historyYear.appendChild(option);
  });

  if (years.includes(selected)) {
    historyYear.value = selected;
  }
}

function onHistoryAction(event) {
  const openButton = event.target.closest("[data-history-open]");
  if (openButton) {
    const id = openButton.getAttribute("data-history-open");
    saveCurrentEntry(false);
    loadEntry(id);
    setStatusText(currentPack().statusLoaded, "ok");
    return;
  }

  const deleteButton = event.target.closest("[data-history-delete]");
  if (!deleteButton) {
    return;
  }

  const id = deleteButton.getAttribute("data-history-delete");
  const index = state.currentEntries.findIndex((entry) => entry.id === id);
  if (index === -1) {
    return;
  }

  state.currentEntries.splice(index, 1);

  if (!state.currentEntries.length) {
    createNewWeek();
  } else {
    if (state.currentEntryId === id) {
      state.currentEntryId = state.currentEntries[0].id;
      loadEntry(state.currentEntryId);
    }
    persistEntriesForCurrentUser();
    renderWeekOptions();
    renderHistory();
  }

  setStatusText(currentPack().statusDeleted, "ok");
}

function updateDailyHistoryFilterVisibility() {
  const mode = dailyHistoryFilterMode.value;
  dailyHistoryDateWrap.hidden = mode !== "date";
  dailyHistoryMonthWrap.hidden = mode !== "month";
  dailyHistoryYearWrap.hidden = mode !== "year";
}

function renderDailyHistory() {
  const entries = [...state.currentDailyEntries].sort((left, right) => {
    const leftMs = new Date(left.updatedAt || left.createdAt || 0).getTime();
    const rightMs = new Date(right.updatedAt || right.createdAt || 0).getTime();
    return rightMs - leftMs;
  });

  populateDailyHistoryYears(entries);
  const filtered = filterDailyHistoryEntries(entries);

  dailyHistoryStats.textContent = filtered.length === 1
    ? pickText("dailyHistoryCountSingular")
    : template(pickText("dailyHistoryCountPlural"), { count: String(filtered.length) });

  if (!filtered.length) {
    dailyHistoryList.innerHTML = `<div class="history-empty">${escapeHtml(pickText("dailyHistoryEmpty"))}</div>`;
    return;
  }

  dailyHistoryList.innerHTML = filtered.map((entry) => {
    const dateText = dailyDateKey(entry) || "?";
    const dateLine = template(pickText("dailyHistoryDate"), { date: escapeHtml(dateText) });
    const updatedLine = template(pickText("dailyHistoryUpdated"), {
      updated: escapeHtml(formatDateTime(entry.updatedAt || entry.createdAt))
    });

    return `
      <article class="history-item">
        <div class="history-item-top">
          <div>
            <h4>${escapeHtml(dateText)}</h4>
            <p>${dateLine}</p>
            <p>${updatedLine}</p>
          </div>
          <div>
            <button type="button" class="ghost-button" data-daily-history-open="${escapeHtml(entry.id)}">${escapeHtml(currentPack().openButton)}</button>
            <button type="button" class="ghost-button" data-daily-history-delete="${escapeHtml(entry.id)}">${escapeHtml(currentPack().deleteButton)}</button>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

function filterDailyHistoryEntries(entries) {
  const mode = dailyHistoryFilterMode.value;

  if (mode === "date") {
    return dailyHistoryDate.value
      ? entries.filter((entry) => dailyDateKey(entry) === dailyHistoryDate.value)
      : [];
  }

  if (mode === "month") {
    return dailyHistoryMonth.value
      ? entries.filter((entry) => dailyDateKey(entry).startsWith(dailyHistoryMonth.value))
      : [];
  }

  if (mode === "year") {
    return dailyHistoryYear.value
      ? entries.filter((entry) => dailyDateKey(entry).startsWith(dailyHistoryYear.value))
      : [];
  }

  return entries;
}

function populateDailyHistoryYears(entries) {
  const selected = dailyHistoryYear.value;
  const years = Array.from(
    new Set(entries.map((entry) => dailyDateKey(entry).slice(0, 4)).filter(Boolean))
  ).sort((left, right) => Number(right) - Number(left));

  dailyHistoryYear.innerHTML = "";

  const empty = document.createElement("option");
  empty.value = "";
  empty.textContent = "-";
  dailyHistoryYear.appendChild(empty);

  years.forEach((year) => {
    const option = document.createElement("option");
    option.value = year;
    option.textContent = year;
    dailyHistoryYear.appendChild(option);
  });

  if (years.includes(selected)) {
    dailyHistoryYear.value = selected;
  }
}

function dailyDateKey(entry) {
  return entry.dailyDate || toDateOnly(entry.updatedAt || entry.createdAt);
}

function onDailyHistoryAction(event) {
  const openButton = event.target.closest("[data-daily-history-open]");
  if (openButton) {
    const id = openButton.getAttribute("data-daily-history-open");
    saveCurrentDailyEntry(false);
    loadDailyEntry(id);
    setDailyStatusText(pickText("dailyStatusLoaded"), "ok");
    return;
  }

  const deleteButton = event.target.closest("[data-daily-history-delete]");
  if (!deleteButton) {
    return;
  }

  const id = deleteButton.getAttribute("data-daily-history-delete");
  const index = state.currentDailyEntries.findIndex((entry) => entry.id === id);
  if (index === -1) {
    return;
  }

  state.currentDailyEntries.splice(index, 1);

  if (!state.currentDailyEntries.length) {
    createNewDailyEntry();
  } else {
    if (state.currentDailyEntryId === id) {
      state.currentDailyEntryId = state.currentDailyEntries[0].id;
      loadDailyEntry(state.currentDailyEntryId);
    }
    persistDailyEntriesForCurrentUser();
    renderDailyOptions();
    renderDailyHistory();
  }

  setDailyStatusText(pickText("dailyStatusDeleted"), "ok");
}

function applyLanguage() {
  const pack = currentPack();
  const auth = currentAuthPack();

  setText("authKicker", auth.authKicker);
  setText("authTitle", auth.authTitle);
  setText("authSubtitle", auth.authSubtitle);
  setText("authLanguageLabel", auth.langLabel);
  setText("menuLogin", auth.menuLogin);
  setText("menuRegister", auth.menuRegister);
  setText("menuRecover", auth.menuRecover);
  setText("loginNameLabel", auth.loginNameLabel);
  setText("loginPasswordLabel", auth.loginPasswordLabel);
  setText("loginSubmit", auth.loginSubmit);
  setText("registerNameLabel", auth.registerNameLabel);
  setText("registerEmailLabel", auth.registerEmailLabel);
  setText("registerPasswordLabel", auth.registerPasswordLabel);
  setText("registerConfirmLabel", auth.registerConfirmLabel);
  setText("registerSubmit", auth.registerSubmit);
  setText("recoverNameLabel", auth.recoverNameLabel);
  setText("recoverEmailLabel", auth.recoverEmailLabel);
  setText("recoverSubmit", auth.recoverSubmit);
  setText("recoverCodeLabel", auth.recoverCodeLabel);
  setText("recoverNewPasswordLabel", auth.recoverNewPasswordLabel);
  setText("recoverConfirmPasswordLabel", auth.recoverConfirmPasswordLabel);
  setText("recoverResetSubmit", auth.recoverResetSubmit);
  setText("recoverResetBack", auth.recoverResetBack);
  if (recoverResetInfo) {
    const email = recoverResetInfo.dataset.email || "";
    const code = recoverResetInfo.dataset.code || "";
    if (!recoverResetForm.hidden && email && code) {
      recoverResetInfo.textContent = template(auth.recoverResetInfoTemplate, { email, code });
    } else {
      recoverResetInfo.textContent = auth.recoverResetInfoDefault;
    }
  }
  if (authLanguage) {
    authLanguage.value = state.authLang;
  }

  setText("appKicker", pack.appKicker);
  setText("appTitle", pack.appTitle);
  setText("appSubtitle", pack.appSubtitle);
  setText("entryCountLabel", pack.entryCountLabel);
  document.title = pack.appTitle;
  setText("modeSelectorTitle", pickText("modeSelectorTitle"));
  setText("modeSelectorSubtitle", pickText("modeSelectorSubtitle"));
  setText("modeDailyTitle", pickText("modeDailyTitle"));
  setText("modeDailyDesc", pickText("modeDailyDesc"));
  setText("modeWeeklyTitle", pickText("modeWeeklyTitle"));
  setText("modeWeeklyDesc", pickText("modeWeeklyDesc"));
  setText("weekSelectLabel", pack.weekSelectLabel);
  setText("newWeekBtn", pack.newWeekBtn);
  setText("exportBtn", pack.exportBtn);
  setText("logoutBtn", pack.logoutBtn);
  setText("dailyLogoutBtn", pack.logoutBtn);
  setText("weeklyModeBtn", pickText("modeButton"));
  setText("dailyModeBtn", pickText("modeButton"));
  setText("tipsTitle", pack.tipsTitle);
  setText("tipSourceLabel", pack.tipSourceLabel);
  setText("newTipBtn", pack.newTipBtn);
  setText("historyTitle", pack.historyTitle);
  setText("filterModeLabel", pack.filterModeLabel);
  setText("filterDateLabel", pack.filterDateLabel);
  setText("filterMonthLabel", pack.filterMonthLabel);
  setText("filterYearLabel", pack.filterYearLabel);
  setText("weekInfoTitle", pack.weekInfoTitle);
  setText("weekNumberLabel", pack.weekNumberLabel);
  setText("dateFromLabel", pack.dateFromLabel);
  setText("dateToLabel", pack.dateToLabel);
  setText("notesTitle", pack.notesTitle);
  setText("notesLabel", pack.notesLabel);
  setText("reviewTitle", pack.reviewTitle);
  setText("saveBtn", pack.saveBtn);
  setText("dailyEntrySelectLabel", pickText("dailyEntrySelectLabel"));
  setText("dailyHistoryTitle", pickText("dailyHistoryTitle"));
  setText("newDailyBtn", pickText("newDailyBtn"));
  setText("dailyTitle", pickText("dailyTitle"));
  setText("dailySubtitle", pickText("dailySubtitle"));
  setText("dailyDateLabel", pickText("dailyDateLabel"));
  setText("dailyQ1Label", pickText("dailyQ1Label"));
  setText("dailyQ1Hint", pickText("dailyQ1Hint"));
  setText("dailyQ2Label", pickText("dailyQ2Label"));
  setText("dailyQ3Label", pickText("dailyQ3Label"));
  setText("dailySaveBtn", pickText("dailySaveBtn"));
  setText("dailyFilterModeLabel", pack.filterModeLabel);
  setText("dailyFilterDateLabel", pack.filterDateLabel);
  setText("dailyFilterMonthLabel", pack.filterMonthLabel);
  setText("dailyFilterYearLabel", pack.filterYearLabel);

  const notesInput = document.querySelector("#notes");
  if (notesInput) {
    notesInput.placeholder = pack.notesPlaceholder;
  }
  const weekNumberInput = document.querySelector("#weekNumber");
  if (weekNumberInput) {
    weekNumberInput.placeholder = pickText("weekNumberPlaceholder");
  }

  if (loginName) {
    loginName.placeholder = auth.loginNamePlaceholder;
  }
  if (loginPassword) {
    loginPassword.placeholder = auth.loginPasswordPlaceholder;
  }
  if (registerName) {
    registerName.placeholder = auth.registerNamePlaceholder;
  }
  if (registerEmail) {
    registerEmail.placeholder = auth.registerEmailPlaceholder;
  }
  if (registerPassword) {
    registerPassword.placeholder = auth.registerPasswordPlaceholder;
  }
  if (registerConfirm) {
    registerConfirm.placeholder = auth.registerConfirmPlaceholder;
  }
  if (recoverName) {
    recoverName.placeholder = auth.recoverNamePlaceholder;
  }
  if (recoverEmail) {
    recoverEmail.placeholder = auth.recoverEmailPlaceholder;
  }
  if (recoverCode) {
    recoverCode.placeholder = auth.recoverCodePlaceholder;
  }
  if (recoverNewPassword) {
    recoverNewPassword.placeholder = auth.recoverNewPasswordPlaceholder;
  }
  if (recoverConfirmPassword) {
    recoverConfirmPassword.placeholder = auth.recoverConfirmPasswordPlaceholder;
  }

  document.querySelectorAll("[data-toggle-pass]").forEach((button) => {
    const inputId = button.getAttribute("data-toggle-pass");
    const input = document.getElementById(inputId);
    const isHidden = !input || input.type === "password";
    button.textContent = isHidden ? auth.toggleShow : auth.toggleHide;
    button.setAttribute("aria-label", isHidden ? auth.toggleShowAria : auth.toggleHideAria);
  });

  const dailyEventInput = document.querySelector("#dailyEvent");
  if (dailyEventInput) {
    dailyEventInput.placeholder = pickText("dailyQ1Placeholder");
  }

  const dailyWhyInput = document.querySelector("#dailyWhy");
  if (dailyWhyInput) {
    dailyWhyInput.placeholder = pickText("dailyQ2Placeholder");
  }

  const dailyGratitudeInput = document.querySelector("#dailyGratitude");
  if (dailyGratitudeInput) {
    dailyGratitudeInput.placeholder = pickText("dailyQ3Placeholder");
  }

  pack.q.forEach((question, index) => {
    setText(`q${index + 1}Label`, question);
  });

  tipSource.innerHTML = "";
  addOption(tipSource, "all", pack.tipSourceAll);
  addOption(tipSource, "na", pack.tipSourceNA);
  addOption(tipSource, "aa", pack.tipSourceAA);

  historyFilterMode.innerHTML = "";
  addOption(historyFilterMode, "all", pack.filterAllOption);
  addOption(historyFilterMode, "date", pack.filterDateOption);
  addOption(historyFilterMode, "month", pack.filterMonthOption);
  addOption(historyFilterMode, "year", pack.filterYearOption);

  dailyHistoryFilterMode.innerHTML = "";
  addOption(dailyHistoryFilterMode, "all", pack.filterAllOption);
  addOption(dailyHistoryFilterMode, "date", pack.filterDateOption);
  addOption(dailyHistoryFilterMode, "month", pack.filterMonthOption);
  addOption(dailyHistoryFilterMode, "year", pack.filterYearOption);

  renderWeekOptions();
  renderDailyOptions();
  updateEntryCounter();
}

function currentPack() {
  return i18n[state.currentLang] || i18n.pt;
}

function currentAuthPack() {
  return authI18n[state.currentLang] || authI18n[state.authLang] || authI18n.pt;
}

function authText(key) {
  const pack = currentAuthPack();
  return pack[key] || authI18n.pt[key] || key;
}

function resolveLanguage(value) {
  const code = String(value || "").trim().toLowerCase();
  return i18n[code] ? code : "pt";
}

function setGlobalLanguage(lang) {
  const next = resolveLanguage(lang);
  state.authLang = next;
  state.currentLang = next;
  document.documentElement.lang = next;
  writeJSON(UI_LANG_KEY, next);
  if (authLanguage) {
    authLanguage.value = next;
  }
  setAuthStatus("", "");
  applyLanguage();
  renderRandomTip();
  renderHistory();
  renderDailyHistory();
}

function pickText(key) {
  const pack = currentPack();
  if (pack && typeof pack[key] === "string" && pack[key]) {
    return pack[key];
  }
  if (i18n.pt && typeof i18n.pt[key] === "string" && i18n.pt[key]) {
    return i18n.pt[key];
  }
  return key;
}

function addOption(select, value, label) {
  const option = document.createElement("option");
  option.value = value;
  option.textContent = label;
  select.appendChild(option);
}

function hydrateTokensFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const action = params.get("action");
  const token = params.get("token");
  if (!action || !token) {
    return;
  }

  if (action === "recover") {
    state.activeRecoverToken = token;
    switchAuthMenu("recover");
    recoverForm.hidden = true;
    recoverResetForm.hidden = false;
    setAuthStatus(authText("msgDetectedRecoveryLink"), "ok");
  }
}

function updateCodeInRecord(token, code) {
  state.pendingCodes = state.pendingCodes.map((item) => (
    item.token === token ? { ...item, code } : item
  ));
  persistPendingCodes();
}

function getPendingRecord(token, type) {
  if (!token) {
    return null;
  }

  const record = state.pendingCodes.find((item) => item.token === token && item.type === type && !item.usedAt);
  if (!record) {
    return null;
  }

  if (Date.now() > Number(record.expiresAt || 0)) {
    return null;
  }

  return record;
}

function markPendingAsUsed(token) {
  state.pendingCodes = state.pendingCodes.map((item) => (
    item.token === token ? { ...item, usedAt: new Date().toISOString() } : item
  ));
  persistPendingCodes();
}

function cleanupPendingCodes() {
  const now = Date.now();
  state.pendingCodes = state.pendingCodes.filter((item) => {
    if (!item || !item.token) {
      return false;
    }

    if (item.usedAt) {
      const usedMs = new Date(item.usedAt).getTime();
      return Number.isFinite(usedMs) && now - usedMs < 24 * 3600000;
    }

    return Number(item.expiresAt || 0) >= now - 3600000;
  });
  persistPendingCodes();
}

function findAccountByName(nameKey) {
  return state.accounts.find((account) => account.nameKey === nameKey) || null;
}

function persistAccounts() {
  writeJSON(ACCOUNTS_KEY, state.accounts);
}

function persistPendingCodes() {
  writeJSON(PENDING_KEY, state.pendingCodes);
}

function normalizeName(value) {
  return String(value || "")
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, " ");
}

function normalizeEmail(value) {
  return String(value || "").trim().toLowerCase();
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function createCode() {
  return String(Math.floor(100000 + Math.random() * 900000));
}

function createId() {
  if (window.crypto && typeof window.crypto.randomUUID === "function") {
    return window.crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random().toString(36).slice(2, 11)}`;
}

function buildAuthLink(action, token, email) {
  const url = new URL(window.location.href);
  url.search = "";
  url.hash = "";
  url.searchParams.set("action", action);
  url.searchParams.set("token", token);
  url.searchParams.set("email", email);
  return url.toString();
}

function getField(name) {
  return document.querySelector(`[name="${name}"]`) || document.getElementById(name);
}

function startOfWeek(date) {
  const result = new Date(date);
  const day = result.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  result.setDate(result.getDate() + diff);
  result.setHours(0, 0, 0, 0);
  return result;
}

function formatDateInput(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function toDateOnly(isoValue) {
  if (!isoValue) {
    return "";
  }

  const date = new Date(isoValue);
  if (Number.isNaN(date.getTime())) {
    return "";
  }

  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function formatDateTime(value) {
  if (!value) {
    return "-";
  }

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return "-";
  }

  return new Intl.DateTimeFormat(state.currentLang === "pt" ? "pt-PT" : state.currentLang, {
    dateStyle: "medium",
    timeStyle: "short"
  }).format(date);
}

async function hashPassword(password) {
  const payload = `${AUTH_SALT}:${password}`;

  if (window.crypto && window.crypto.subtle) {
    const data = new TextEncoder().encode(payload);
    const digest = await window.crypto.subtle.digest("SHA-256", data);
    return Array.from(new Uint8Array(digest))
      .map((byte) => byte.toString(16).padStart(2, "0"))
      .join("");
  }

  let hash = 5381;
  for (let i = 0; i < payload.length; i += 1) {
    hash = ((hash << 5) + hash) + payload.charCodeAt(i);
  }
  return String(hash >>> 0);
}

function setAuthStatus(message, type) {
  setMessage(authStatus, message, type);
}

function setStatusText(message, type, timeoutMs = 2100) {
  setMessage(status, message, type);
  if (!message) {
    return;
  }

  clearTimeout(setStatusText._timer);
  setStatusText._timer = setTimeout(() => {
    setMessage(status, "", "");
  }, timeoutMs);
}

function setDailyStatusText(message, type, timeoutMs = 2100) {
  setMessage(dailyStatus, message, type);
  if (!message) {
    return;
  }

  clearTimeout(setDailyStatusText._timer);
  setDailyStatusText._timer = setTimeout(() => {
    setMessage(dailyStatus, "", "");
  }, timeoutMs);
}

function setMessage(node, message, type) {
  node.textContent = message || "";
  node.classList.remove("is-ok", "is-error");

  if (type === "ok") {
    node.classList.add("is-ok");
  }

  if (type === "error") {
    node.classList.add("is-error");
  }
}

function setText(id, text) {
  const node = document.getElementById(id);
  if (node) {
    node.textContent = text;
  }
}

function template(text, values) {
  return Object.keys(values).reduce((acc, key) => acc.replace(`{${key}}`, values[key]), text);
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function readJSON(key, fallbackValue) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallbackValue;
  } catch {
    return fallbackValue;
  }
}

function writeJSON(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Keep app resilient when storage is unavailable.
  }
}
