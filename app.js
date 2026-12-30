(() => {
  const EMAIL = "gb@graviton.be";
  const STORAGE_KEY = "graviton_lang";
  const SUPPORTED = ["fr", "nl", "en", "de", "pt"];

  const TRANSLATIONS = {
    fr: {
      page_title: "Graviton — Formations Microsoft 365 & Copilot | Gui Badoux (Bruxelles)",
      mailto_subject: "Demande d'information — Formation Microsoft 365 / Copilot",
      nav_trainings: "Formations",
      nav_formats: "Formats",
      nav_teamsbin: "TeamsBin",
      nav_about: "À propos",
      nav_contact: "Contact",
      nav_cta: "Prendre contact",

      hero_eyebrow: "Formateur Microsoft 365 & Copilot · Bruxelles",
      hero_title_line1: "Formations pratiques Microsoft 365 & Copilot",
      hero_title_line2: "en 5 langues",
      hero_subtitle:
        "Des sessions concrètes et sur mesure pour aider vos équipes à tirer le meilleur de Copilot, Teams, SharePoint et des outils Office au quotidien — animées par Gui Badoux, formateur indépendant à Bruxelles.",
      hero_langs_note: "Formations données en français, néerlandais, anglais, allemand et portugais",
      hero_cta_primary: "Discuter de votre formation",
      hero_cta_secondary: "Voir les domaines",

      card_role: "Formateur indépendant · Graviton",
      card_loc_label: "Basé à",
      card_loc_value: "Bruxelles, Belgique",
      card_scope_label: "Zone",
      card_scope_value: "Sur site en Belgique & à distance en Europe",
      card_format_label: "Formats",
      card_format_value: "Ateliers en groupe & coaching individuel",
      card_contact_label: "Contact direct",

      trainings_kicker: "Domaines de formation",
      trainings_title: "Des compétences directement applicables au travail",
      trainings_lead:
        "Chaque programme est adapté au niveau de vos participants et ancré dans leurs tâches réelles — sans jargon inutile.",

      t1_title: "Microsoft 365 Copilot & Copilot Chat",
      t1_desc:
        "Rédiger de bons prompts et intégrer Copilot dans vos routines quotidiennes : Word, Excel, PowerPoint, Outlook et Teams, avec des cas concrets et des réflexes fiables.",
      t1_b1: "Prompting efficace et contexte métier",
      t1_b2: "Synthèses de réunions Teams et d’e-mails Outlook",
      t1_b3: "Rédaction, analyse et présentations assistées",

      t2_title: "Collaboration : Teams, SharePoint & OneDrive",
      t2_desc:
        "Structurer le travail d’équipe, savoir où ranger chaque fichier et partager sans doublons ni confusion.",
      t2_b1: "Rôles clairs entre OneDrive, Teams et SharePoint",
      t2_b2: "Partage sécurisé, coédition et gestion des versions",
      t2_b3: "Bonnes pratiques pour éviter le désordre documentaire",

      t3_title: "Productivité Office : Excel, Outlook, PowerPoint & Word",
      t3_desc:
        "Gagner du temps sur les outils que tout le monde ouvre chaque jour grâce aux bonnes méthodes, raccourcis et structures.",
      t3_b1: "Excel : tableaux, formules, analyse et automatisation simple",
      t3_b2: "Outlook : gestion sereine de la boîte mail et de l’agenda",
      t3_b3: "Word & PowerPoint : documents structurés et slides clairs",

      c1_title: "Copilot & IA générative",
      c1_desc: "Microsoft 365 Copilot et Copilot Chat : prompting, usages concrets dans Word, Excel, PowerPoint, Outlook et Teams.",
      c2_title: "SharePoint — utilisateurs & propriétaires de site",
      c2_desc: "Bibliothèques, listes, métadonnées et partage ; création et gestion de sites pour les Site Owners.",
      c3_title: "Teams, OneDrive, Planner, To Do & Loop",
      c3_desc: "Travailler ensemble au bon endroit : canaux, fichiers partagés, tâches d’équipe et composants Loop.",
      c4_title: "Excel — des bases à l’automatisation",
      c4_desc: "Formules et fonctions, tableaux croisés dynamiques, graphiques, initiation à Power Query, macros VBA.",
      c5_title: "Word, PowerPoint & Outlook",
      c5_desc: "Documents longs et révisions, présentations claires, gestion efficace de la messagerie et de l’agenda.",
      c6_title: "Bases de données Access",
      c6_desc: "Concevoir tables, requêtes, formulaires et états Access pour structurer l’information.",

      formats_kicker: "Formats & organisation",
      formats_title: "Flexible pour vos équipes, en Belgique et en Europe",
      f1_title: "Sur site en Belgique",
      f1_desc:
        "Déplacements à Bruxelles, en Flandre et en Wallonie, directement dans vos locaux pour des ateliers interactifs en présentiel.",
      f2_title: "À distance en direct",
      f2_desc:
        "Sessions dynamiques en ligne partout en Europe, rythmées par des démonstrations en direct, des exercices pratiques et des temps de questions.",
      f3_title: "Groupe ou coaching 1-to-1",
      f3_desc:
        "Ateliers d’équipe par métier ou accompagnement individuel ciblé (direction, assistants, profils techniques ou administratifs).",

      about_kicker: "Votre formateur",
      about_title: "Gui Badoux — une approche pragmatique, en 5 langues",
      about_p1:
        "Basé à Bruxelles, j’accompagne les organisations et leurs collaborateurs dans la maîtrise concrète de Microsoft 365 et de Copilot. L’objectif n’est pas de tout montrer, mais de faire gagner du temps et de la clarté dès le lendemain.",
      about_p2:
        "Enseigner en cinq langues permet d’animer des parcours cohérents pour des équipes belges et internationales, dans la langue de travail la plus confortable pour chaque groupe.",

      langs_panel_title: "5 langues de formation",
      lang_fr: "Français",
      lang_nl: "Néerlandais",
      lang_en: "Anglais",
      lang_de: "Allemand",
      lang_pt: "Portugais",
      langs_panel_note:
        "Même pédagogie pratique, adaptée aux équipes locales, bilingues ou internationales.",

      contact_kicker: "Contact",
      contact_title: "Un projet de formation Microsoft 365 ou Copilot ?",
      contact_subtitle:
        "Envoyez-moi quelques lignes sur vos outils, vos équipes et la langue souhaitée — je vous réponds directement.",
      contact_copy: "Copier l’adresse e-mail",
      contact_copied: "Adresse copiée !",

      footer_loc: "Bruxelles, Belgique · Formations Microsoft 365 & Copilot",
      footer_also: "Aussi créé par Gui :",
      footer_flossgrip: "— le porte-fil dentaire rechargeable",
    },

    nl: {
      page_title: "Graviton — Microsoft 365- & Copilot-opleidingen | Gui Badoux (Brussel)",
      mailto_subject: "Vraag over een Microsoft 365- of Copilot-opleiding",
      nav_trainings: "Opleidingen",
      nav_formats: "Formules",
      nav_teamsbin: "TeamsBin",
      nav_about: "Over Gui",
      nav_contact: "Contact",
      nav_cta: "Contact opnemen",

      hero_eyebrow: "Microsoft 365- & Copilot-trainer · Brussel",
      hero_title_line1: "Praktijkgerichte Microsoft 365- & Copilot-opleidingen",
      hero_title_line2: "in 5 talen",
      hero_subtitle:
        "Concrete opleidingen op maat om uw team vlotter te laten werken met Copilot, Teams, SharePoint en de Office-toepassingen — gegeven door Gui Badoux, zelfstandig trainer in Brussel.",
      hero_langs_note: "Opleidingen in het Frans, Nederlands, Engels, Duits en Portugees",
      hero_cta_primary: "Bespreek uw opleiding",
      hero_cta_secondary: "Bekijk de thema’s",

      card_role: "Zelfstandig trainer · Graviton",
      card_loc_label: "Gevestigd in",
      card_loc_value: "Brussel, België",
      card_scope_label: "Regio",
      card_scope_value: "Op locatie in België & online in Europa",
      card_format_label: "Formules",
      card_format_value: "Groepsworkshops & 1-op-1-begeleiding",
      card_contact_label: "Rechtstreeks contact",

      trainings_kicker: "Opleidingsdomeinen",
      trainings_title: "Vaardigheden die uw team meteen op de werkvloer inzet",
      trainings_lead:
        "Elke opleiding wordt afgestemd op het niveau van de deelnemers en vertrekt vanuit hun dagelijkse taken — helder, praktijkgericht en zonder overbodig jargon.",

      t1_title: "Microsoft 365 Copilot & Copilot Chat",
      t1_desc:
        "Sterke prompts schrijven en Copilot zinvol inzetten in Word, Excel, PowerPoint, Outlook en Teams, met realistische voorbeelden en duidelijke werkafspraken.",
      t1_b1: "Doelgericht prompten vanuit uw eigen werkcontext",
      t1_b2: "Samenvattingen van Teams-vergaderingen en Outlook-mails",
      t1_b3: "Sneller schrijven, analyseren en presenteren met Copilot",

      t2_title: "Samenwerken: Teams, SharePoint & OneDrive",
      t2_desc:
        "Gestructureerd samenwerken, helder bepalen waar bestanden thuishoren en veilig delen zonder dubbele versies of chaos.",
      t2_b1: "Duidelijke taakverdeling tussen OneDrive, Teams en SharePoint",
      t2_b2: "Veilig bestanden delen, gelijktijdig bewerken en versiebeheer",
      t2_b3: "Praktische afspraken om structuur te bewaren",

      t3_title: "Office-productiviteit: Excel, Outlook, PowerPoint & Word",
      t3_desc:
        "Tijd winnen met de toepassingen die iedereen elke dag gebruikt, dankzij slimme werkwijzen, sneltoetsen en een duidelijke opbouw.",
      t3_b1: "Excel: tabellen, formules, analyse en eenvoudige automatisatie",
      t3_b2: "Outlook: rust en overzicht in uw mailbox en agenda",
      t3_b3: "Word & PowerPoint: verzorgde documenten en heldere slides",

      c1_title: "Copilot & generatieve AI",
      c1_desc: "Microsoft 365 Copilot en Copilot Chat: doelgericht prompten en concrete toepassingen in Word, Excel, PowerPoint, Outlook en Teams.",
      c2_title: "SharePoint — gebruikers & site-eigenaars",
      c2_desc: "Bibliotheken, lijsten, metadata en delen; sites opzetten en beheren als site-eigenaar.",
      c3_title: "Teams, OneDrive, Planner, To Do & Loop",
      c3_desc: "Vlot samenwerken op de juiste plek: kanalen, gedeelde bestanden, teamtaken en Loop-onderdelen.",
      c4_title: "Excel — van basis tot automatisatie",
      c4_desc: "Formules en functies, draaitabellen, grafieken, kennismaking met Power Query, VBA-macro’s.",
      c5_title: "Word, PowerPoint & Outlook",
      c5_desc: "Lange documenten en wijzigingen bijhouden, heldere presentaties, overzicht in mailbox en agenda.",
      c6_title: "Access-databanken",
      c6_desc: "Tabellen, query’s, formulieren en rapporten in Access om informatie te structureren.",

      formats_kicker: "Formules & organisatie",
      formats_title: "Flexibel georganiseerd, in België en heel Europa",
      f1_title: "Op locatie in België",
      f1_desc:
        "Opleidingen in Brussel, Vlaanderen en Wallonië, rechtstreeks bij u op kantoor voor interactieve sessies met het team.",
      f2_title: "Live online opleidingen",
      f2_desc:
        "Interactieve online sessies in heel Europa, met live demo’s, gerichte oefeningen en ruimte voor vragen uit de praktijk.",
      f3_title: "Groepsworkshops of 1-op-1-begeleiding",
      f3_desc:
        "Workshops op maat per afdeling of persoonlijke begeleiding voor directie, ondersteunende functies en administratieve teams.",

      about_kicker: "Uw trainer",
      about_title: "Gui Badoux — een nuchtere aanpak, in 5 talen",
      about_p1:
        "Vanuit Brussel help ik organisaties en medewerkers om Microsoft 365 en Copilot met vertrouwen en efficiëntie te gebruiken. Geen overdaad aan theorie, wel concrete gewoontes die vanaf de volgende werkdag tijd besparen.",
      about_p2:
        "Doordat ik in vijf talen lesgeef, kunnen Belgische en internationale teams eenzelfde opleidingstraject volgen in de werktaal waarin elke groep zich het best voelt.",

      langs_panel_title: "5 opleidingstalen",
      lang_fr: "Frans",
      lang_nl: "Nederlands",
      lang_en: "Engels",
      lang_de: "Duits",
      lang_pt: "Portugees",
      langs_panel_note:
        "Dezelfde praktijkgerichte aanpak voor lokale, tweetalige en internationale teams.",

      contact_kicker: "Contact",
      contact_title: "Een Microsoft 365- of Copilot-opleiding plannen?",
      contact_subtitle:
        "Stuur kort door met welke toepassingen uw team werkt en in welke taal u de opleiding wenst — ik antwoord u persoonlijk.",
      contact_copy: "E-mailadres kopiëren",
      contact_copied: "Gekopieerd!",

      footer_loc: "Brussel, België · Microsoft 365- & Copilot-opleidingen",
      footer_also: "Ook ontwikkeld door Gui:",
      footer_flossgrip: "— de navulbare flosshouder",
    },

    en: {
      page_title: "Graviton — Microsoft 365 & Copilot Training | Gui Badoux (Brussels)",
      mailto_subject: "Training Inquiry — Microsoft 365 / Copilot",
      nav_trainings: "Trainings",
      nav_formats: "Formats",
      nav_teamsbin: "TeamsBin",
      nav_about: "About",
      nav_contact: "Contact",
      nav_cta: "Get in touch",

      hero_eyebrow: "Microsoft 365 & Copilot Trainer · Brussels",
      hero_title_line1: "Hands-on Microsoft 365 & Copilot training",
      hero_title_line2: "in 5 languages",
      hero_subtitle:
        "Practical, tailored sessions that help teams get real value from Copilot, Teams, SharePoint, and core Office apps every day — led by Gui Badoux, independent trainer in Brussels.",
      hero_langs_note: "Training delivered in French, Dutch, English, German and Portuguese",
      hero_cta_primary: "Discuss your training",
      hero_cta_secondary: "Explore topics",

      card_role: "Independent Trainer · Graviton",
      card_loc_label: "Based in",
      card_loc_value: "Brussels, Belgium",
      card_scope_label: "Delivery",
      card_scope_value: "On-site in Belgium & live remote across Europe",
      card_format_label: "Formats",
      card_format_value: "Tailored group workshops & 1-to-1 coaching",
      card_contact_label: "Direct email",

      trainings_kicker: "Training areas",
      trainings_title: "Practical skills your teams can use right away",
      trainings_lead:
        "Every session is tailored to your participants’ level and built around their real daily workflows — clear, hands-on, and jargon-free.",

      t1_title: "Microsoft 365 Copilot & Copilot Chat",
      t1_desc:
        "Write effective prompts and build reliable daily workflows across Word, Excel, PowerPoint, Outlook, and Teams.",
      t1_b1: "Practical prompting grounded in real business tasks",
      t1_b2: "Meeting recaps in Teams and email drafting in Outlook",
      t1_b3: "Assisted writing, data analysis, and slide creation",

      t2_title: "Collaboration: Teams, SharePoint & OneDrive",
      t2_desc:
        "Bring clarity to teamwork: know where every file belongs, share safely, and avoid duplicate documents and inbox clutter.",
      t2_b1: "Clear boundaries between OneDrive, Teams, and SharePoint",
      t2_b2: "Safe file sharing, co-authoring, and version history",
      t2_b3: "Governance basics that keep workspaces organized",

      t3_title: "Core Office Productivity: Excel, Outlook, PowerPoint & Word",
      t3_desc:
        "Save time in the tools everyone opens every day with practical shortcuts, structured documents, and simple automation.",
      t3_b1: "Excel: tables, formulas, analysis, and time-saving workflows",
      t3_b2: "Outlook: calmer inbox and calendar management",
      t3_b3: "Word & PowerPoint: structured documents and clear decks",

      c1_title: "Copilot & generative AI",
      c1_desc: "Microsoft 365 Copilot and Copilot Chat: prompting and practical use in Word, Excel, PowerPoint, Outlook and Teams.",
      c2_title: "SharePoint — users & site owners",
      c2_desc: "Libraries, lists, metadata and sharing; building and managing sites as a Site Owner.",
      c3_title: "Teams, OneDrive, Planner, To Do & Loop",
      c3_desc: "Work together in the right place: channels, shared files, team tasks and Loop components.",
      c4_title: "Excel — from basics to automation",
      c4_desc: "Formulas and functions, PivotTables, charts, an introduction to Power Query, VBA macros.",
      c5_title: "Word, PowerPoint & Outlook",
      c5_desc: "Long documents and tracked changes, clear presentations, efficient mail and calendar management.",
      c6_title: "Access databases",
      c6_desc: "Design Access tables, queries, forms and reports to structure information.",

      formats_kicker: "Formats & delivery",
      formats_title: "Flexible for teams in Belgium and across Europe",
      f1_title: "On-site in Belgium",
      f1_desc:
        "In-person workshops at your offices in Brussels, Flanders, and Wallonia for teams that learn best together in the same room.",
      f2_title: "Live remote across Europe",
      f2_desc:
        "Interactive online sessions with live demonstrations, hands-on exercises, and plenty of room for real-world questions.",
      f3_title: "Group workshops or 1-to-1 coaching",
      f3_desc:
        "Tailored team sessions by department, or focused 1-to-1 coaching for executives, assistants, and operational roles.",

      about_kicker: "Your trainer",
      about_title: "Gui Badoux — pragmatic training in 5 languages",
      about_p1:
        "Based in Brussels, I help organizations and their teams build everyday confidence with Microsoft 365 and Copilot. The goal is never to cover every button, but to deliver habits that save time from the very next morning.",
      about_p2:
        "Teaching in five languages makes it easy to run consistent programs for Belgian and international organizations, in the working language each group is most comfortable with.",

      langs_panel_title: "5 training languages",
      lang_fr: "French",
      lang_nl: "Dutch",
      lang_en: "English",
      lang_de: "German",
      lang_pt: "Portuguese",
      langs_panel_note:
        "The same practical methodology for local, bilingual, and international teams.",

      contact_kicker: "Contact",
      contact_title: "Planning a Microsoft 365 or Copilot training?",
      contact_subtitle:
        "Send a quick note with your tools, team size, and preferred language — I will reply directly.",
      contact_copy: "Copy email address",
      contact_copied: "Email copied!",

      footer_loc: "Brussels, Belgium · Microsoft 365 & Copilot Training",
      footer_also: "Also by Gui:",
      footer_flossgrip: "— the refillable floss holder",
    },
    de: {
      page_title: "Graviton — Schulungen zu Microsoft 365 & Copilot | Gui Badoux (Brüssel)",
      mailto_subject: "Schulungsanfrage — Microsoft 365 / Copilot",
      nav_trainings: "Schulungen",
      nav_formats: "Formate",
      nav_teamsbin: "TeamsBin",
      nav_about: "Über mich",
      nav_contact: "Kontakt",
      nav_cta: "Kontakt aufnehmen",

      hero_eyebrow: "Trainer für Microsoft 365 & Copilot · Brüssel",
      hero_title_line1: "Praxisnahe Schulungen zu Microsoft 365 & Copilot",
      hero_title_line2: "in 5 Sprachen",
      hero_subtitle:
        "Konkrete, maßgeschneiderte Schulungen, die Ihren Teams helfen, Copilot, Teams, SharePoint und die wichtigsten Office-Anwendungen im Alltag optimal zu nutzen — geleitet von Gui Badoux, freiberuflicher Trainer in Brüssel.",
      hero_langs_note: "Schulungen auf Französisch, Niederländisch, Englisch, Deutsch und Portugiesisch",
      hero_cta_primary: "Ihre Schulung besprechen",
      hero_cta_secondary: "Themen entdecken",

      card_role: "Freiberuflicher Trainer · Graviton",
      card_loc_label: "Standort",
      card_loc_value: "Brüssel, Belgien",
      card_scope_label: "Durchführung",
      card_scope_value: "Vor Ort in Belgien & live online in ganz Europa",
      card_format_label: "Formate",
      card_format_value: "Maßgeschneiderte Gruppenworkshops & Einzelcoaching",
      card_contact_label: "Direkte E-Mail",

      trainings_kicker: "Schulungsbereiche",
      trainings_title: "Praxiskompetenzen, die Ihre Teams sofort einsetzen können",
      trainings_lead:
        "Jede Schulung richtet sich nach dem Wissensstand Ihrer Teilnehmenden und orientiert sich an deren tatsächlichen Arbeitsabläufen — klar, praxisnah und ohne unnötigen Fachjargon.",

      t1_title: "Microsoft 365 Copilot & Copilot Chat",
      t1_desc:
        "Formulieren Sie wirksame Prompts und entwickeln Sie verlässliche Arbeitsabläufe für den täglichen Einsatz in Word, Excel, PowerPoint, Outlook und Teams.",
      t1_b1: "Praxisnahes Prompting anhand konkreter beruflicher Aufgaben",
      t1_b2: "Zusammenfassungen von Teams-Besprechungen und E-Mail-Entwürfe in Outlook",
      t1_b3: "Unterstützung beim Schreiben, bei der Datenanalyse und beim Erstellen von Folien",

      t2_title: "Zusammenarbeit: Teams, SharePoint & OneDrive",
      t2_desc:
        "Bringen Sie Ordnung in die Teamarbeit: Wissen Sie, wohin jede Datei gehört, teilen Sie sicher und vermeiden Sie doppelte Dokumente und überfüllte Postfächer.",
      t2_b1: "Klare Abgrenzung zwischen OneDrive, Teams und SharePoint",
      t2_b2: "Sicheres Teilen von Dateien, gemeinsame Bearbeitung und Versionsverlauf",
      t2_b3: "Grundlegende Regeln für übersichtlich organisierte Arbeitsbereiche",

      t3_title: "Produktivität mit Office: Excel, Outlook, PowerPoint & Word",
      t3_desc:
        "Sparen Sie Zeit bei den Anwendungen, die alle täglich nutzen — mit praktischen Tastenkombinationen, strukturierten Dokumenten und einfachen Automatisierungen.",
      t3_b1: "Excel: Tabellen, Formeln, Analysen und zeitsparende Arbeitsabläufe",
      t3_b2: "Outlook: Posteingang und Kalender entspannter verwalten",
      t3_b3: "Word & PowerPoint: strukturierte Dokumente und klare Präsentationen",

      c1_title: "Copilot & generative KI",
      c1_desc: "Microsoft 365 Copilot und Copilot Chat: Prompting und praktische Anwendung in Word, Excel, PowerPoint, Outlook und Teams.",
      c2_title: "SharePoint — Benutzer & Websitebesitzer",
      c2_desc: "Bibliotheken, Listen, Metadaten und Freigaben; Erstellen und Verwalten von Websites als Websitebesitzer.",
      c3_title: "Teams, OneDrive, Planner, To Do & Loop",
      c3_desc: "Gemeinsam am richtigen Ort arbeiten: Kanäle, freigegebene Dateien, Teamaufgaben und Loop-Komponenten.",
      c4_title: "Excel — von den Grundlagen bis zur Automatisierung",
      c4_desc: "Formeln und Funktionen, PivotTables, Diagramme, Einführung in Power Query, VBA-Makros.",
      c5_title: "Word, PowerPoint & Outlook",
      c5_desc: "Lange Dokumente und Änderungsverfolgung, klare Präsentationen, effiziente Verwaltung von E-Mails und Kalender.",
      c6_title: "Access-Datenbanken",
      c6_desc: "Access-Tabellen, -Abfragen, -Formulare und -Berichte entwerfen, um Informationen zu strukturieren.",

      formats_kicker: "Formate & Durchführung",
      formats_title: "Flexibel für Teams in Belgien und ganz Europa",
      f1_title: "Vor Ort in Belgien",
      f1_desc:
        "Präsenzworkshops in Ihren Räumlichkeiten in Brüssel, Flandern und Wallonien — für Teams, die am besten gemeinsam in einem Raum lernen.",
      f2_title: "Live online in ganz Europa",
      f2_desc:
        "Interaktive Onlineschulungen mit Live-Demonstrationen, praktischen Übungen und viel Raum für Fragen aus der Praxis.",
      f3_title: "Gruppenworkshops oder Einzelcoaching",
      f3_desc:
        "Maßgeschneiderte Teamschulungen für einzelne Abteilungen oder gezieltes Einzelcoaching für Führungskräfte, Assistenzkräfte und operative Mitarbeitende.",

      about_kicker: "Ihr Trainer",
      about_title: "Gui Badoux — pragmatische Schulungen in 5 Sprachen",
      about_p1:
        "Von Brüssel aus helfe ich Organisationen und ihren Teams, im Alltag sicher mit Microsoft 365 und Copilot zu arbeiten. Mein Ziel ist nie, jede einzelne Schaltfläche zu erklären, sondern Gewohnheiten zu vermitteln, die Ihnen schon am nächsten Morgen Zeit sparen.",
      about_p2:
        "Da ich in fünf Sprachen schule, lassen sich einheitliche Programme für belgische und internationale Organisationen leicht umsetzen — jeweils in der Arbeitssprache, in der sich die Gruppe am wohlsten fühlt.",

      langs_panel_title: "5 Schulungssprachen",
      lang_fr: "Französisch",
      lang_nl: "Niederländisch",
      lang_en: "Englisch",
      lang_de: "Deutsch",
      lang_pt: "Portugiesisch",
      langs_panel_note:
        "Dieselbe praxisorientierte Methodik für lokale, zweisprachige und internationale Teams.",

      contact_kicker: "Kontakt",
      contact_title: "Planen Sie eine Schulung zu Microsoft 365 oder Copilot?",
      contact_subtitle:
        "Schreiben Sie mir kurz, welche Anwendungen Sie nutzen, wie groß Ihr Team ist und welche Sprache Sie bevorzugen — ich antworte Ihnen direkt.",
      contact_copy: "E-Mail-Adresse kopieren",
      contact_copied: "E-Mail-Adresse kopiert!",

      footer_loc: "Brüssel, Belgien · Schulungen zu Microsoft 365 & Copilot",
      footer_also: "Ebenfalls von Gui:",
      footer_flossgrip: "— der nachfüllbare Zahnseidenhalter",
    },
    pt: {
      page_title: "Graviton — Treinamentos em Microsoft 365 & Copilot | Gui Badoux (Bruxelas)",
      mailto_subject: "Solicitação de informações — Treinamento em Microsoft 365 / Copilot",
      nav_trainings: "Treinamentos",
      nav_formats: "Formatos",
      nav_teamsbin: "TeamsBin",
      nav_about: "Sobre",
      nav_contact: "Contato",
      nav_cta: "Entre em contato",

      hero_eyebrow: "Instrutor de Microsoft 365 & Copilot · Bruxelas",
      hero_title_line1: "Treinamentos práticos em Microsoft 365 & Copilot",
      hero_title_line2: "em 5 idiomas",
      hero_subtitle:
        "Sessões práticas e personalizadas que ajudam as equipes a aproveitar o Copilot, o Teams, o SharePoint e os principais aplicativos do Office no dia a dia — conduzidas por Gui Badoux, instrutor independente em Bruxelas.",
      hero_langs_note: "Treinamentos em francês, holandês, inglês, alemão e português",
      hero_cta_primary: "Converse sobre seu treinamento",
      hero_cta_secondary: "Conheça os temas",

      card_role: "Instrutor independente · Graviton",
      card_loc_label: "Localização",
      card_loc_value: "Bruxelas, Bélgica",
      card_scope_label: "Modalidades",
      card_scope_value: "Presencial na Bélgica & online ao vivo em toda a Europa",
      card_format_label: "Formatos",
      card_format_value: "Workshops em grupo personalizados & coaching individual",
      card_contact_label: "E-mail direto",

      trainings_kicker: "Áreas de treinamento",
      trainings_title: "Habilidades práticas que suas equipes podem usar imediatamente",
      trainings_lead:
        "Cada sessão é adaptada ao nível dos seus participantes e baseada nas rotinas reais de trabalho deles — de forma clara, prática e sem jargões.",

      t1_title: "Microsoft 365 Copilot & Copilot Chat",
      t1_desc:
        "Escreva prompts eficazes e crie rotinas diárias confiáveis no Word, Excel, PowerPoint, Outlook e Teams.",
      t1_b1: "Criação de prompts na prática, com base em tarefas reais de trabalho",
      t1_b2: "Resumos de reuniões no Teams e redação de e-mails no Outlook",
      t1_b3: "Redação, análise de dados e criação de slides com assistência",

      t2_title: "Colaboração: Teams, SharePoint & OneDrive",
      t2_desc:
        "Traga mais clareza ao trabalho em equipe: saiba onde guardar cada arquivo, compartilhe com segurança e evite documentos duplicados e uma caixa de entrada desorganizada.",
      t2_b1: "Limites claros entre OneDrive, Teams e SharePoint",
      t2_b2: "Compartilhamento seguro de arquivos, coautoria e histórico de versões",
      t2_b3: "Noções básicas de governança para manter os espaços de trabalho organizados",

      t3_title: "Produtividade no Office: Excel, Outlook, PowerPoint & Word",
      t3_desc:
        "Economize tempo nas ferramentas que todos usam todos os dias com atalhos práticos, documentos estruturados e automações simples.",
      t3_b1: "Excel: tabelas, fórmulas, análises e fluxos de trabalho que economizam tempo",
      t3_b2: "Outlook: gerenciamento mais tranquilo da caixa de entrada e do calendário",
      t3_b3: "Word & PowerPoint: documentos estruturados e apresentações claras",

      c1_title: "Copilot & IA generativa",
      c1_desc: "Microsoft 365 Copilot e Copilot Chat: criação de prompts e uso prático no Word, Excel, PowerPoint, Outlook e Teams.",
      c2_title: "SharePoint — usuários & proprietários de sites",
      c2_desc: "Bibliotecas, listas, metadados e compartilhamento; criação e gerenciamento de sites como proprietário do site.",
      c3_title: "Teams, OneDrive, Planner, To Do & Loop",
      c3_desc: "Trabalhe em conjunto no lugar certo: canais, arquivos compartilhados, tarefas da equipe e componentes do Loop.",
      c4_title: "Excel — do básico à automação",
      c4_desc: "Fórmulas e funções, Tabelas Dinâmicas, gráficos, introdução ao Power Query e macros VBA.",
      c5_title: "Word, PowerPoint & Outlook",
      c5_desc: "Documentos longos e controle de alterações, apresentações claras e gerenciamento eficiente de e-mails e calendário.",
      c6_title: "Bancos de dados do Access",
      c6_desc: "Crie tabelas, consultas, formulários e relatórios no Access para estruturar informações.",

      formats_kicker: "Formatos & modalidades",
      formats_title: "Flexibilidade para equipes na Bélgica e em toda a Europa",
      f1_title: "Presencial na Bélgica",
      f1_desc:
        "Workshops presenciais no seu escritório em Bruxelas, na Flandres ou na Valônia, para equipes que aprendem melhor juntas, no mesmo espaço.",
      f2_title: "Online ao vivo em toda a Europa",
      f2_desc:
        "Sessões online interativas com demonstrações ao vivo, exercícios práticos e bastante espaço para perguntas sobre situações reais.",
      f3_title: "Workshops em grupo ou coaching individual",
      f3_desc:
        "Sessões personalizadas por departamento ou coaching individual focado para executivos, assistentes e profissionais da área operacional.",

      about_kicker: "Seu instrutor",
      about_title: "Gui Badoux — treinamentos pragmáticos em 5 idiomas",
      about_p1:
        "Baseado em Bruxelas, ajudo organizações e suas equipes a usar o Microsoft 365 e o Copilot com confiança no dia a dia. O objetivo nunca é mostrar todos os botões, mas ensinar hábitos que economizam tempo já na manhã seguinte.",
      about_p2:
        "Dar treinamentos em cinco idiomas facilita a realização de programas consistentes para organizações belgas e internacionais, no idioma de trabalho em que cada grupo se sente mais à vontade.",

      langs_panel_title: "5 idiomas de treinamento",
      lang_fr: "Francês",
      lang_nl: "Holandês",
      lang_en: "Inglês",
      lang_de: "Alemão",
      lang_pt: "Português",
      langs_panel_note:
        "A mesma metodologia prática para equipes locais, bilíngues e internacionais.",

      contact_kicker: "Contato",
      contact_title: "Você está planejando um treinamento em Microsoft 365 ou Copilot?",
      contact_subtitle:
        "Envie uma breve mensagem informando quais ferramentas você usa, o tamanho da sua equipe e o idioma de preferência — eu responderei diretamente.",
      contact_copy: "Copiar endereço de e-mail",
      contact_copied: "E-mail copiado!",

      footer_loc: "Bruxelas, Bélgica · Treinamentos em Microsoft 365 & Copilot",
      footer_also: "Também criado por Gui:",
      footer_flossgrip: "— o suporte recarregável para fio dental",
    },
  };

  let currentLang = "fr";
  let copyTimer = null;

  function detectInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const paramLang = (params.get("lang") || "").toLowerCase();
    if (SUPPORTED.includes(paramLang)) return paramLang;

    try {
      const saved = (localStorage.getItem(STORAGE_KEY) || "").toLowerCase();
      if (SUPPORTED.includes(saved)) return saved;
    } catch (_) {}

    const navLang = (navigator.language || "").toLowerCase();
    if (navLang.startsWith("nl")) return "nl";
    if (navLang.startsWith("en")) return "en";
    if (navLang.startsWith("de")) return "de";
    if (navLang.startsWith("pt")) return "pt";
    return "fr";
  }

  function applyLanguage(lang, persist = true) {
    if (!SUPPORTED.includes(lang)) lang = "fr";
    currentLang = lang;
    const dict = TRANSLATIONS[lang];

    document.documentElement.lang = lang === "pt" ? "pt-BR" : lang;
    document.title = dict.page_title;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll('a[data-i18n="nav_teamsbin"]').forEach((link) => {
      link.setAttribute("href", `/teamsbin/?lang=${lang}`);
    });

    const mailtoHref = `mailto:${EMAIL}?subject=${encodeURIComponent(dict.mailto_subject)}`;
    document.querySelectorAll(".js-mailto").forEach((link) => {
      link.setAttribute("href", mailtoHref);
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const active = btn.getAttribute("data-lang") === lang;
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, lang);
      } catch (_) {}
      const url = new URL(window.location.href);
      url.searchParams.set("lang", lang);
      window.history.replaceState({}, "", url.toString());
    }
  }

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.getAttribute("data-lang");
      if (lang) applyLanguage(lang, true);
    });
  });

  const copyBtn = document.getElementById("copy-email-btn");
  const copyLabel = document.getElementById("copy-email-label");
  if (copyBtn && copyLabel) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(EMAIL);
      } catch (_) {
        const temp = document.createElement("textarea");
        temp.value = EMAIL;
        temp.setAttribute("readonly", "");
        temp.style.position = "absolute";
        temp.style.left = "-9999px";
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        document.body.removeChild(temp);
      }

      copyLabel.textContent = TRANSLATIONS[currentLang].contact_copied;
      if (copyTimer) clearTimeout(copyTimer);
      copyTimer = setTimeout(() => {
        copyLabel.textContent = TRANSLATIONS[currentLang].contact_copy;
      }, 2200);
    });
  }

  applyLanguage(detectInitialLang(), false);
})();
