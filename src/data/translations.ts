export type Language = 'de' | 'en' | 'es';

export const translations = {
  de: {
    nav: {
      home: 'Startseite',
      about: 'Über mich',
      approach: 'Mein Ansatz',
      services: 'Leistungen',
      contact: 'Kontakt',
      brandSubtitle: 'Reiki & ganzheitliche Begleitung'
    },
    hero: {
      badge: 'USUI-REIKI-MEISTERIN · TRADITIONELLE JAPANISCHE PRAKTIKEN · ONLINE UND VOR ORT',
      title: 'Zurück zu deinen Wurzeln. Dem Feinen lauschen. Deinen Rhythmus achten.',
      subtitle: 'Usui-Reiki, traditionelle japanische Praktiken, bewusste Bewegung und kreatives Gestalten — live online von überall und vor Ort in Hannover.',
      bookAppointment: 'Sitzungen und Erlebnisse entdecken',
      discoverServices: 'Reiki-Ausbildungen ansehen'
    },
    manifesto: {
      lines: ['Ein eigener Rhythmus.', 'Ein Körper, der lauscht.', 'Eine Praxis mit Wurzeln.'],
      paragraphs: [
        'Manchmal brauchen wir Abstand vom Lärm des Alltags und einen Raum, um einfach da zu sein, zu spüren und zuzuhören.',
        'Meine Arbeit verbindet die Einfachheit und Tiefe des tibetischen Usui-Reiki und traditioneller japanischer Praktiken mit bewusster Bewegung, bioenergetischer Massage und kreativer Erkundung. Durch freien Tanz, Schreiben, Geschichten, Symbole und Gestalten mit den Händen lade ich dich ein, das zu erforschen, wofür manchmal die Worte fehlen, das sich aber auf andere Weise ausdrücken kann.',
        'Ich glaube an den Wert persönlicher Prozesse und an den Reichtum gemeinsamen Gestaltens: Geschichten teilen, andere Stimmen hören, neue Perspektiven entdecken und unserer Fantasie Raum geben.',
        'Von der Stille einer Einzelsitzung bis zur Freiheit der Bewegung und des gemeinsamen Gestaltens ist jede Erfahrung eine Einladung, deinen eigenen Rhythmus — mit Feingefühl, Respekt und Präsenz — zu erkunden.'
      ],
      cards: [
        { title: 'Die Praxis', text: 'Meine Arbeit verbindet die Einfachheit und Tiefe des tibetischen Usui-Reiki und traditioneller japanischer Praktiken mit bewusster Bewegung, bioenergetischer Massage und kreativer Erkundung. Durch freien Tanz, Schreiben, Geschichten, Symbole und Gestalten mit den Händen lade ich dich ein, das zu erforschen, wofür manchmal die Worte fehlen, das sich aber auf andere Weise ausdrücken kann.' },
        { title: 'Die Gemeinschaft', text: 'Ich glaube an den Wert persönlicher Prozesse und an den Reichtum gemeinsamen Gestaltens: Geschichten teilen, andere Stimmen hören, neue Perspektiven entdecken und unserer Fantasie Raum geben.' },
        { title: 'Dein Rhythmus', text: 'Von der Stille einer Einzelsitzung bis zur Freiheit der Bewegung und des gemeinsamen Gestaltens ist jede Erfahrung eine Einladung, deinen eigenen Rhythmus — mit Feingefühl, Respekt und Präsenz — zu erkunden.' }
      ],
      cta: {
        question: 'Was resoniert heute in dir: die stille Einzelsitzung oder die gemeinsame Erkundung?',
        sessions: 'Einzelsitzungen entdecken',
        workshops: 'Kreise & Workshops ansehen'
      }
    },
    servicesGrid: {
      items: [
        { title: 'Reiki-Ausbildungen', modality: 'Online und vor Ort', keyPhrases: ['Mit Wurzeln lernen.', 'Gehalten werden.', 'Die eigene innere Weisheit verbinden.'], paragraph1: 'Ausbildung in tibetischem Usui-Reiki (Grad I, II, III und Meisterschaft), anerkannt von der Spanischen Reiki-Vereinigung, ergänzt durch traditionelle japanische Atem- und Meditationspraktiken.', paragraph2: 'Du erwirbst praktische Werkzeuge für Wohlbefinden, um dich selbst liebevoll zu begleiten, deine Feinfühligkeit im Alltag zu kultivieren und — wenn du möchtest — auch andere Menschen mit Ethik und Präsenz zu begleiten.', link: 'Die Reiki-Ausbildungen entdecken' },
        { title: 'Reiki-Einzelsitzungen', modality: 'Online und vor Ort', keyPhrases: ['Den Geist zur Ruhe bringen.', 'Dem Feinen lauschen.', 'Den eigenen Rhythmus achten.'], paragraph1: 'Eine intime Begegnung tiefer Entspannung, die traditionelles Reiki und Präsenz vereint. Vor Ort begleitet von Aromatherapie und Klankschalenschwingung; im Online-Format mit einer geführten Praxis von 15 Minuten (live oder aufgezeichnet), um die Erfahrung zu Hause zu integrieren.', paragraph2: 'Ein Raum, der ausschließlich dir gehört: den Alltaglärm loslassen, Stress beruhigen und zu deiner Mitte zurückkehren.', link: 'Die Einzelsitzungen entdecken' },
        { title: 'Reiki-Kreise in Gemeinschaft', modality: 'Online und vor Ort · monatlich', keyPhrases: ['Gemeinsam innehalten.', 'In der Gruppe praktizieren.', 'Die Erfahrung lebendig halten.'], paragraph1: 'Monatliche Treffen, offen für alle, die zum ersten Mal dem Reiki nahekommen möchten, sowie für praktizierende, die ihre gemeinsame Praxis lebendig halten wollen.', paragraph2: 'Durch geführte Meditationen, Atemübungen und traditionelle japanische Techniken pflegen wir gemeinsam eine lebendige, nahe und nährende Praxis.', link: 'Die monatlichen Kreise entdecken' },
        { title: 'Bioenergetische Massage', modality: 'Vor Ort in Hannover', keyPhrases: ['Zum Körper zurückkehren.', 'Die Hast loslassen.', 'Dir selbst eine Pause schenken.'], paragraph1: 'Eine Erfahrung bewussten Kontakts und Körperaufmerksamkeit: eine sanfte und tiefe Massage mit Öl und Aromatherapie — mit der Option, Reiki und Klankschalenschwingung zu integrieren — aus dem respektvollen Zuhören der Bedürfnisse deines Körpers.', paragraph2: 'Ein Moment auf der Massageliege, um Stress und Erschöpfung abzukoppeln, tief zu ruhen und einen Raum zu genießen, der nur dir gehört.', link: 'Die bioenergetische Massage entdecken' }
      ],
      closing: 'Alle Angebote entstehen aus demselben Respekt: dem Respekt vor deinem individuellen Rhythmus. Nichts wird hier erzwungen. Es entsteht lediglich ein geschützter Raum — in dem Ruhe, inneres Gleichgewicht und Vertrauen sich auf natürliche Weise zeigen können.'
    },
    features: {
      holisticHealing: {
        title: 'Reiki-Einzelsitzungen',
        description: 'Ein Raum nur für dich – begleitet von Präsenz und Körperbewusstsein.'
      },
      crystalReiki: {
        title: 'Gruppenangebote',
        description: 'Gemeinsam zur Ruhe kommen: monatliche Praxisräume und Workshops für bewusste Heilung.'
      },
      personalCare: {
        title: 'Reiki-Ausbildungen',
        description: 'Reiki Usui Tibetano – Stufe I, II, III und Meisterschaft, Schritt für Schritt.'
      },
      bioenergeticMassage: {
        title: 'Bioenergetische Massage',
        description: 'Bewusste Körperarbeit, die Anspannung löst und deine innere Balance stärkt.'
      }
    },
    approach: {
      badge: 'Mein Ansatz',
      title: 'Hallo, schön, dass du da bist.',
      titleHighlight: ' ',
      intro: 'Manchmal brauchen wir Abstand vom Lärm des Alltags und einen Raum, um einfach da zu sein, zu spüren und zuzuhören.',
      introDescription: 'Meine Arbeit verbindet die Einfachheit und Tiefe des tibetischen Usui-Reiki und traditioneller japanischer Praktiken mit bewusster Bewegung, bioenergetischer Massage und kreativer Erkundung.',
      intro3: 'Durch freien Tanz, Schreiben, Geschichten, Symbole und Gestalten mit den Händen lade ich dich ein, das zu erforschen, wofür manchmal die Worte fehlen, das sich aber auf andere Weise ausdrücken kann.',
      intro4: 'Ich glaube an den Wert persönlicher Prozesse und an den Reichtum gemeinsamen Gestaltens: Geschichten teilen, andere Stimmen hören, neue Perspektiven entdecken und unserer Fantasie Raum geben.',
      intro5: 'Von der Stille einer Einzelsitzung bis zur Freiheit der Bewegung und des gemeinsamen Gestaltens ist jede Erfahrung eine Einladung, deinen eigenen Rhythmus mit Feingefühl, Respekt und Präsenz zu erkunden.',
      philosophyTitle: 'Meine Philosophie',
      philosophy: 'Vielleicht fragst du dich, worauf meine Arbeit eigentlich basiert. Hier eine ehrliche Antwort: Meine Praxis gründet auf dem Usui-Tibetischen Reiki sowie dem traditionellen japanischen Reiki. Für mich ist Heilung kein Ziel, das man erreichen oder erzwingen kann – sie ist ein natürlicher Vorgang, der sich entfaltet, sobald dein Körper Sicherheit, Ruhe und Präsenz erfährt. Deshalb betrachte ich Körper, Energie und emotionale Prozesse nie getrennt, sondern immer als ein Ganzes.',
      credentialsTitle: 'Meine Qualifikationen',
      credentials: 'Ich bin Reiki-Meisterin im Usui-Tibetischen Reiki, anerkannt und federiert bei der Asociación Española de Reiki. Das bedeutet konkret: Ich bin berechtigt, Reiki-Ausbildungen in allen Stufen anzubieten, zu zertifizieren und selbst neue Reiki-Meister:innen auszubilden – immer im Einklang mit der Tradition, professioneller Ethik und dem individuellen Tempo jedes Menschen.',
      trainingTitle: 'Meine Weiterbildung',
      training: 'Mein Lernen endet hier nicht. Ich habe mich zusätzlich im traditionellen japanischen Reiki (Gendai Reiki Ho) weitergebildet, sowie in ergänzenden Ansätzen wie integrativer Frauenpsychologie und körper- und emotionsorientierter Arbeit. Diese Elemente fließen achtsam in meine Gruppen- und Erfahrungsräume ein – ohne ausbildenden oder zertifizierenden Charakter.',
      principlesTitle: 'Was du bei mir erwarten kannst',
      principles: [
        'Ich begleite dich mit Präsenz, Zuhören und Respekt.',
        'Ich stelle keine Diagnosen und interpretiere keine gesundheitlichen Zustände.',
        'Meine Aufgabe ist es, einen sicheren Rahmen zu schaffen – für Selbstregulation und innere Balance.'
      ],
      vision: 'Für mich ist Reiki eine lebendige Praxis und ein Weg innerer Klarheit, getragen von Einfachheit, Ethik und Transparenz. Du begegnest ihm bei mir in Einzelsitzungen, Gruppenangeboten und Ausbildungen.',
      closing: 'Hast du eine Frage zu meiner Arbeit oder möchtest wissen, welcher Weg zu dir passt? Schreib mir – ich melde mich persönlich bei dir zurück.'
    },
    about: {
      badge: 'Über mich',
      title: 'Über ',
      titleHighlight: 'mich',
      description1: 'Vielleicht kennst du das: einen Moment, in dem plötzlich alles stillsteht – und du spürst, dass sich etwas in dir verändern will. So war es auch bei mir mit Reiki. Es kam nie zufällig in mein Leben, sondern immer genau dann, wenn ich es am meisten brauchte – in Phasen tiefer innerer Transformation und persönlicher Neuausrichtung.',
      description2: 'Seit mehr als 12 Jahren begleitet mich Reiki nun schon: in meiner eigenen Praxis und in der Begleitung anderer Menschen. Es war für mich immer ein verlässlicher Begleiter – eine Präsenz, die trägt, ordnet und auf liebevolle, feine und zugleich tiefgehende Weise unterstützt.',
      description3: 'Mein Weg führte mich durch unterschiedliche Lehrer und Ansätze. Er hat mir gezeigt: Klarheit entsteht nicht als plötzliche Erleuchtung, sondern als ein langsamer, ehrlicher Prozess – ein Sich-selbst-Begegnen ohne Filter, um zu erkennen, welche Teile des eigenen Lebens der inneren Wahrheit entsprechen und welche nur äußeren Erwartungen folgen.',
      description4: 'So begleite ich dich:',
      description5: 'Ich schaffe Räume, in denen nichts bekämpft werden muss – sondern gehört werden darf. Räume für Pause, Stille und Präsenz, in denen sich das Wesentliche von selbst neu ordnet.',
      closingText: 'Wenn du spürst, dass es Zeit ist, innezuhalten und dich selbst wieder klarer zu sehen: Ich lade dich ein, diesen Moment für dich zu nutzen.',
      closingText2: 'Schreib mir einfach – ich freue mich, dich kennenzulernen!',
      certifiedTraining: 'Zertifizierte Ausbildung',
      reikiMasterCert: 'Reiki-Meister Zertifikat',
      experience: 'Langjährige Erfahrung',
      holisticHealing: 'Ganzheitliche Heilung',
      bookPersonalAppointment: 'Persönlichen Termin buchen',
      certifiedReikiMaster: 'Zertifizierte Reiki-Meisterin'
    },
    workshopBanner: {
      badge: 'BEWEGUNG · KREATIVITÄT · GEMEINSCHAFT',
      title: 'Erkunden, gestalten, teilen',
      titleHighlight: ' ',
      description: 'Es gibt Erfahrungen, die mit einer Bewegung, einem Bild, einer Geschichte oder der Neugier beginnen, etwas Neues zu entdecken.\nIch lade dich ein zu erkunden — durch freien Tanz, Schreiben, Geschichten, Symbole und kreatives Gestalten.\nEin Raum, um in deinem eigenen Tempo zu experimentieren und zu entdecken, wie bereichernd es ist, auch gemeinsam mit anderen zu schaffen.',
      buttonText: 'Workshops und Begegnungen entdecken'
    },
    serviceDetails: {
      bioenergetischeMassage: {
        title: 'Bioenergetische Massage',
        subtitle: 'Tiefe Entspannung und ganzheitliche Balance',
        intro1: 'Die bioenergetische Massage ist eine Erfahrung der körperlichen Begleitung, die sanfte Massage mit natürlichen Ölen und bewusste Energiearbeit verbindet, um tiefe Entspannung und ganzheitliche Balance des Körpers zu fördern.',
        intro2: 'Durch respektvolle Berührung und achtsame Präsenz werden Reflexzonen, Energiemeridiane und der natürliche Fluss der Lebensenergie stimuliert. Die Behandlung begleitet den Körper dabei, Spannungen loszulassen, die Durchblutung zu aktivieren und natürliche Regulations- und Ruheprozesse zu fördern.',
        intro3: 'Während der Sitzung wird am energetischen Gleichgewicht (Chakren und Energiefeld) sowie an der Aktivierung des Lymphsystems und des Bindegewebes gearbeitet, sodass der Körper angesammelte Belastungen progressiv und sanft freisetzen kann.',
        howItWorks: 'Wie wirkt die bioenergetische Massage?',
        howItWorksIntro: 'Dieser Ansatz wirkt ganzheitlich und integrierend, indem er den Körper auf verschiedenen Ebenen begleitet:',
        benefitsList: [
          'fördert die Entspannung des Nervensystems',
          'verbessert die Blut- und Lymphzirkulation',
          'hilft, muskuläre Spannungen und Bindegewebsverspannungen zu lösen',
          'begleitet das Gleichgewicht des Hormon- und Immunsystems',
          'fördert ein allgemeines Gefühl von Ruhe, Klarheit und Wohlbefinden'
        ],
        benefitsClosing: 'Die Massage zielt nicht darauf ab, Veränderungen zu erzwingen, sondern die Bedingungen zu schaffen, damit der Körper sein natürliches Gleichgewicht und seinen Energiefluss wiederherstellen kann.',
        usefulFor: 'Wofür kann sie nützlich sein?',
        usefulForIntro: 'Die bioenergetische Massage kann verschiedene Momente und Bedürfnisse begleiten, zum Beispiel:',
        usefulForList: [
          'Zustände von Stress, Nervosität und Erschöpfung',
          'Schwierigkeiten beim Entspannen oder Einschlafen',
          'Muskelverspannungen, Körperschmerzen und Steifheit',
          'Beschwerden im Zusammenhang mit körperlicher oder emotionaler Ermüdung',
          'Erholungs- und Ruheprozesse (Rehabilitation, postoperativ, mit ärztlicher Indikation)',
          'Menstruationsbeschwerden und Wechseljahrsbeschwerden',
          'Schweregefühl in den Beinen oder körperliche Ermüdung',
          'Bedürfnis nach mentaler Klarheit, Ruhe und innerer Stabilität'
        ],
        usefulForClosing: 'Sie kann auch eine Unterstützung für Menschen sein, die ihr allgemeines Wohlbefinden verbessern, sich präsenter in ihrem Körper fühlen und ein Gefühl von Gleichgewicht und Vitalität wiedererlangen möchten.',
        approach: 'Ein respektvoller und bewusster Ansatz',
        approachText1: 'Jede Sitzung wird an die Bedürfnisse und den Moment jeder Person angepasst. Die Massage wird aus einer ethischen, sorgfältigen und nicht-invasiven Perspektive angeboten, die Grenzen, Rhythmen und persönliche Erfahrungen respektiert.',
        approachText2: 'Ich stelle keine Diagnosen und ersetze keine medizinischen oder psychologischen Behandlungen. Die bioenergetische Massage wird als eine komplementäre Praxis des Wohlbefindens angeboten, die auf Ruhe, natürliche Regulation und bewusste Körperbegleitung ausgerichtet ist.',
        invitation: 'Einladung',
        invitationText: 'Wenn du das Bedürfnis verspürst, deinen Körper zu entspannen, das Tempo zu verlangsamen und dich mit deinem Wohlbefinden zu verbinden, kann die bioenergetische Massage ein Raum der Fürsorge und Präsenz für dich sein.',
        bookButton: 'Sitzung für bioenergetische Massage buchen',
        pricesButton: 'Preise',
        pricesModal: {
          title: 'Preise · Bioenergetische Massage',
          individualSessions: 'Einzelsitzungen',
          individualSessionsSubtitle: '(inklusive Aromatherapie und integrativer Energiearbeit)',
          session: 'Sitzung',
          duration: 'Dauer',
          price: 'Preis',
          individualPrices: [
            { name: 'Bioenergetische Massage', duration: '60 Min.', price: '80 €' },
            { name: 'Bioenergetische Massage', duration: '75 Min.', price: '95 €' },
            { name: 'Bioenergetische Massage', duration: '90 Min.', price: '110 €' }
          ],
          combinedSessions: 'Kombinierte Sitzungen',
          combinedSessionsSubtitle: '(tiefere Körperarbeit mit Klangschalen oder Schröpfen, je nach Bedarf)',
          combinedSession: 'Kombinierte Sitzung',
          combinedPrices: [
            { name: 'Kompletter Rücken · Beine · Kopf', duration: '75 Min.', price: '105 €' },
            { name: 'Kompletter Rücken · Beine · Kopf', duration: '90 Min.', price: '125 €' },
            { name: 'Vordere Körperhälfte (Brust, Bauch, Arme und Beine)', duration: '75 Min.', price: '105 €' },
            { name: 'Vordere Körperhälfte (Brust, Bauch, Arme und Beine)', duration: '90 Min.', price: '125 €' }
          ],
          importantNote: 'Wichtiger Hinweis',
          note1: 'Alle Sitzungen werden an die Bedürfnisse und den Moment jeder Person angepasst.',
          note2: 'Die Behandlungen werden als komplementäre Wellness-Praktiken angeboten und ersetzen keine medizinischen oder physiotherapeutischen Behandlungen.',
          close: 'Schließen'
        }
      },
      reiki: {
        title: 'Reiki-Sitzungen',
        subtitle: 'Begleitung in Präsenz - für tiefe Entspannung und innere Balance',
        whatIsReiki: 'Was ist Reiki?',
        description1: 'Reiki wird als universelle Lebensenergie verstanden, die Harmonie und Ausgleich unterstützt. Es ist weniger eine Technik als vielmehr eine Praxis der Achtsamkeit und Präsenz, die den Körper in einen Zustand tiefer Entspannung führen kann. Wenn diese Ruhe eintritt, können sich natürliche Regulationsprozesse entfalten.',
        description2: 'In den Sitzungen stelle ich mich als Kanal für diese Praxis zur Verfügung, stets im Respekt vor deinem persönlichen Rhythmus und Prozess. Heilung wird dabei nicht herbeigeführt – sie darf sich zeigen.',
        sessionTitle: 'Reiki-Sitzungen',
        sessionDuration: 'Dauer: 30 Min. / 45–60 Min.',
        sessionContact: 'Mit oder ohne Berührung',
        sessionMusic: 'Leise Musik oder in Stille',
        sessionAroma: 'Aromatherapie und Kristalle (optional)',
        sessionButton: 'Sitzung buchen',
        sessionClosing: 'Wenn du gerade eine Zeit der Erschöpfung, des Stresses oder des Bedürfnisses nach Wiederverbindung durchläufst, kann eine Reiki-Sitzung ein erster Schritt sein, um zu deiner Mitte zurückzukehren. Buche deine Sitzung oder schreibe mir, um Fragen zu klären.',
        reikiPrinciples: 'Die fünf Reiki-Prinzipien',
        principlesIntro: 'Die Grundlage der Reiki-Praxis basiert auf fünf universellen Prinzipien:',
        principles: [
          'Gerade heute ärgere dich nicht',
          'Gerade heute sorge dich nicht',
          'Gerade heute sei dankbar',
          'Gerade heute arbeite ehrlich',
          'Gerade heute sei freundlich zu allen Lebewesen'
        ],
        directTreatment: 'Wie wirkt Reiki?',
        directTreatmentDesc: 'Der Körper speichert Spannungen und Stresszustände, oft ohne dass wir sie bewusst wahrnehmen. Durch achtsame Berührung oder Arbeit im Energiefeld kann das Nervensystem aus einem Zustand erhöhter Anspannung in einen Modus von Ruhe und Regeneration wechseln.',
        directTreatmentBenefits: 'Ziel der Sitzung ist es nicht, Veränderungen zu erzwingen, sondern einen Raum zu öffnen, in dem Loslassen, Atmung und Selbstwahrnehmung möglich werden.',
        distanceTreatment: 'Wie ist eine Reiki-Sitzung bei mir?',
        distanceTreatmentDesc: 'Die Sitzung findet in einem ruhigen und geschützten Raum statt. Du liegst bekleidet auf einer Behandlungsliege und kannst dich bei Bedarf mit einer Decke zudecken. Ich biete Sitzungen von 30 Minuten sowie 45 bis 60 Minuten an.',
        distanceTreatmentBenefits: [
          'Reiki wird durch sanfte Handauflage oder ohne direkten Körperkontakt angewendet',
          'Die Sitzung erfolgt in Stille, begleitet von leiser Musik',
          'Aromatherapie oder Kristalle können ergänzend eingesetzt werden',
          'Es werden keine Deutungen, Bewertungen oder Diagnosen vorgenommen'
        ],
        reikiEffects: 'Mögliche Wirkungen von Reiki',
        reikiEffectsIntro: 'Reiki richtet sich nicht ausschließlich an den Körper, sondern wirkt ganzheitlich regulierend. Viele Menschen berichten von:',
        physicalLevel: 'Körperliche Ebene',
        physicalBenefits: [
          'Tiefer Entspannung',
          'Verbesserter Körperwahrnehmung',
          'Gesteigertem Wohlbefinden',
          'Mehr innerer Klarheit'
        ],
        emotionalLevel: 'Emotionale Ebene',
        emotionalBenefits: [
          'Emotionaler Entlastung',
          'Rückkehr in ein natürliches Gleichgewicht',
          'Keine Leistung oder Zielerreichung',
          'Natürliches Gleichgewicht wiederfinden'
        ],
        medicalDisclaimer: 'Reiki und Schulmedizin – Rechtlicher Hinweis',
        medicalDisclaimerText: [
          'Reiki ist eine komplementäre Methode zur Förderung des Wohlbefindens.',
          'Die angebotenen Leistungen stellen keine medizinische, psychotherapeutische oder heilkundliche Behandlung dar und ersetzen diese nicht.',
          'Es werden keine Diagnosen gestellt, keine Heilversprechen abgegeben und keine bestehenden Therapien empfohlen oder abgesetzt.',
          'Bei gesundheitlichen Beschwerden ist stets eine ärztliche oder therapeutische Abklärung erforderlich.',
          'Alle Angebote erfolgen in Eigenverantwortung der teilnehmenden Person.'
        ]
      },
      kristalltherapie: {
        title: 'Gruppenangebote',
        subtitle: 'Räume für gemeinsame Heilung, bewusste Praxis und tiefe Erforschung',
        intro: 'Die Gruppenangebote von Erika Natural Healing sind Räume für geteilte Heilung, bewusste Praxis und tiefe Erforschung.',
        intro2: 'Sie sind geschaffen, um echte Prozesse aus dem Körper, der Energie und der gelebten Erfahrung zu begleiten, und respektieren dabei den Rhythmus und Moment jedes Einzelnen.',
        practiceToHold: 'Praxis zum Halten.',
        explorationToOpen: 'Erforschung zum Öffnen.',
        integrationToTransform: 'Integration zum Transformieren.',
        circleName: 'Kreis von Licht und Heilung',
        circleIntro: 'ist ein monatliches Treffen für bewusste Reiki-Praxis, offen für Reiki-Praktizierende aller Stufen und auch für Menschen, die Reiki empfangen oder zum ersten Mal kennenlernen möchten.',
        noExperienceNeeded: 'Es ist keine Vorerfahrung erforderlich: Alle Menschen sind willkommen.',
        rootedIn: 'Dieser Raum entspringt dem traditionellen japanischen Reiki und der Erfahrungspraxis.',
        notFromMind: 'Hier kommt man nicht, um vom Verstand zu lernen, sondern um sich vom Körper, der Atmung und der Präsenz her zu erinnern.',
        duringMeetings: 'Während dieser Treffen führen wir durch:',
        practicesList: [
          'traditionelle Reiki-Praktiken (Hatsurei Ho, Kenyoku, Gassho)',
          'geführte Meditationen und Praktiken der inneren Verbindung',
          'Übungen für bewusste Atmung',
          'Gruppen-Reiki, Reiki-Gitter und Selbstanwendung',
          'Praktiken der Reinigung, des Zuhörens und der bewussten Präsenz'
        ],
        groupEnergy: 'Die Energie, die in der Gruppe entsteht, ist zutiefst transformierend.',
        whenWeTogether: 'Wenn wir gemeinsam heilen, dehnt sich die Schwingung aus, das Herz öffnet sich und der Prozess jedes Einzelnen wird von der liebevollen Kraft der Gruppe getragen.',
        invitation: 'Diese Treffen sind eine Einladung, dir eine heilige Zeit zu schenken, zu deinem Zentrum zurückzukehren und dich daran zu erinnern, dass du auf deinem Heilungsweg nicht allein bist.',
        contactText: 'Wenn du den Ruf spürst, schreibe mir für weitere Informationen oder um deinen Platz zu reservieren.',
        pleasureText: 'Es wird mir eine Freude sein, dich zu begleiten.',
        eachMeeting: 'Jedes Treffen hat eine Absicht, die das energetische Feld der Gruppe öffnet.',
        spaceFlexible: 'Der Raum bleibt jedoch lebendig und flexibel, damit die Energie uns zeigen kann, was in diesem Moment geheilt werden muss.',
        contributionTitle: 'Bewusster Beitrag',
        contributionText: 'Der Kreis von Licht und Heilung wird mit einem bewussten, liebevollen Beitrag angeboten, als eine Form, den Raum, die Zeit und die geteilte Energie zu tragen.',
        contributionFlexible: 'Der Beitrag ist nicht ausschließend: Wenn du ihn zu einem bestimmten Zeitpunkt nicht leisten kannst, kannst du mir schreiben.',
        listenBody: 'Auf deinen Körper und deine Energie zu hören, kann der erste Schritt sein.',
        ctaPrimary: 'Meine Sitzung reservieren',
        ctaSecondary: 'Mehr erfahren'
      },
      fortbildungskurse: {
        title: 'Ausbildungen im Usui-Tibetischen Reiki',
        subtitle: 'Ein Weg der persönlichen Entwicklung',
        mainDescription: 'Die Ausbildung im Usui-Tibetischen Reiki ist ein klar strukturierter und zugleich achtsamer Weg der persönlichen Entwicklung. Sie verbindet Praxis, Präsenz und Erfahrung und ermöglicht es, Reiki Schritt für Schritt in das eigene Leben zu integrieren.',
        description2: 'Jede Ausbildungsstufe vertieft den Zugang zu Reiki über den Körper, die bewusste Wahrnehmung und eine kontinuierliche Praxis – immer im Respekt vor dem individuellen Tempo und Prozess.',
        certificationTitle: 'Qualifikation',
        certificationText: 'Ich bin Reiki-Meisterin im Usui-Tibetischen Reiki, anerkannt und federiert bei der Asociación Española de Reiki, und berechtigt, alle Ausbildungsstufen bis zur Meisterschaft mit Einweihung und Zertifizierung anzubieten.',

        approachTitle: 'Mein Ausbildungsansatz',
        approachIntro: 'In meinen Ausbildungen steht die direkte Erfahrung im Mittelpunkt. Reiki wird nicht als Technik vermittelt, sondern als gelebte Praxis, die den Alltag begleiten und vertiefen kann.',
        approachIncludes: 'Die Ausbildung umfasst:',
        approachList: [
          'regelmäßige Praxis des Gebens und Empfangens von Reiki',
          'Atem-, Präsenz- und Meditationsübungen aus dem traditionellen japanischen Reiki',
          'achtsames Arbeiten mit dem Körper',
          'Raum für Integration und Nachbegleitung'
        ],
        approachClosing: 'Es geht nicht darum, Grade zu sammeln, sondern eine stabile, authentische und nachhaltige Reiki-Praxis zu entwickeln.',

        formatsTitle: 'Ausbildungsformate',
        formatsIntro: 'Die Reiki-Ausbildungen werden sowohl in Präsenz als auch online (live) angeboten. In beiden Formaten lege ich großen Wert auf persönliche Begleitung, klare Struktur und eine ethisch verantwortungsvolle Übertragung.',
        inPersonTitle: 'Präsenzformat',
        inPersonDesc: 'Ausbildung in einem geschützten Raum mit direkter Praxis, Austausch und persönlicher Begleitung.',
        onlineTitle: 'Online-Format (live)',
        onlineDesc: 'Ausbildung in Echtzeit mit angeleiteter Praxis, Raum für Fragen und individuelle Begleitung.',
        initiationNote: 'Die Einweihungen erfolgen bewusst und entsprechend der Reiki-Tradition.',
        formatsInclude: 'Beide Formate beinhalten:',
        formatsIncludeList: [
          'Einweihungen (21 Tage nach der Einweihung besteht die Möglichkeit einer Wiedereinweihung, um den inneren Prozess behutsam weiter zu vertiefen)',
          'ausführliche Ausbildungsunterlagen',
          'offizielle Zertifizierung',
          'Begleitung nach Abschluss der Ausbildung'
        ],

        levelsTitle: 'Die Ausbildungsstufen',

        grade1: {
          title: 'Reiki Grad I – Shoden',
          subtitle: 'Grundlage und Einstieg',
          description: 'Der erste Grad bildet die Basis der Reiki-Praxis. Der Fokus liegt auf Selbstbehandlung, Körperwahrnehmung und der bewussten Integration von Reiki in den Alltag.',
          learnTitle: 'In dieser Stufe lernst du:',
          learnList: [
            'dich mit der Reiki-Energie zu verbinden',
            'die Selbstbehandlung anzuwenden',
            'Reiki an andere weiterzugeben',
            'grundlegende Handpositionen',
            'die Prinzipien von Reiki praktisch zu leben'
          ],
          availability: 'Verfügbar in Präsenz und online.'
        },

        grade2: {
          title: 'Reiki Grad II – Okuden',
          subtitle: 'Vertiefung und Ausrichtung',
          description: 'Der zweite Grad erweitert die Praxis und ermöglicht ein gezielteres Arbeiten mit Reiki. Die Aufmerksamkeit richtet sich stärker auf innere Klarheit, Fokus und Kontinuität.',
          contentsTitle: 'Inhalte dieses Grades sind unter anderem:',
          contentsList: [
            'Arbeit mit den Reiki-Symbolen',
            'Reiki-Anwendungen über die Distanz',
            'Begleitung von Prozessen und Situationen',
            'Vertiefung der eigenen Praxis'
          ],
          availability: 'Verfügbar in Präsenz und online.'
        },

        grade3: {
          title: 'Reiki Grad III – Shinpiden',
          subtitle: 'Integration und innere Reife',
          description: 'Der dritte Grad unterstützt die tiefe Integration von Reiki als persönlichen Weg. Er richtet sich an Menschen, die ihre Praxis festigen und Reiki als Teil ihres Lebensverständnisses vertiefen möchten.',
          supportsTitle: 'Dieser Grad fördert:',
          supportsList: [
            'die Reifung der eigenen Praxis',
            'eine klare innere Ausrichtung',
            'die Verbindung von Reiki, Alltag und Bewusstsein'
          ],
          availability: 'Verfügbar in Präsenz und online.'
        },

        mastery: {
          title: 'Reiki-Meisterschaft Usui-Tibetisch',
          description: 'Die Meisterschaft ist ein Weg der Verantwortung und der bewussten Weitergabe. Sie richtet sich an Menschen, die den Wunsch verspüren, Reiki zu unterrichten, Einweihungen zu geben und andere achtsam zu begleiten.',
          permission: 'Nach Abschluss der Meisterschaft besteht die Berechtigung, Reiki-Ausbildungen zu geben und Zertifizierungen im Usui-Tibetischen Reiki auszustellen, im Einklang mit der Tradition und ihrer ethischen Verantwortung.',
          format: 'Format nach individueller Absprache.'
        },

        suitableForTitle: 'Für wen ist diese Ausbildung geeignet?',
        suitableForIntro: 'Die Ausbildung richtet sich an:',
        suitableForList: [
          'Menschen, die Reiki kennenlernen möchten',
          'Personen, die eine bewusste Praxis der Selbstfürsorge suchen',
          'Therapeut:innen, die Reiki in ihre Arbeit integrieren möchten',
          'Menschen mit dem Wunsch, Reiki später weiterzugeben'
        ],
        suitableForNote: 'Vorkenntnisse sind nicht erforderlich.',

        invitationTitle: 'Einladung',
        invitationText: 'Wenn du spürst, dass Reiki dich anspricht – sei es für deine persönliche Entwicklung oder für einen professionellen Weg – begleite ich dich gerne auf diesem Weg.',
        invitationContact: 'Schreibe mir für Informationen zu kommenden Terminen, Formaten und Verfügbarkeit.',
        invitationClosing: 'Ich freue mich darauf, dich kennenzulernen.'
      },
      makrameeWorkshops: {
        title: 'Workshops - Räume der intuitiven Erforschung',
        subtitle: 'Erlebnistreffen für inneres Lauschen, Körper und persönliche Prozesse',
        intro: 'Die Räume der intuitiven Erforschung sind Erlebnisworkshops, die geschaffen wurden, um persönliche Prozesse aus einer sensiblen, integrativen und zutiefst respektvollen Sichtweise zu begleiten.',
        description1: 'Es sind Begegnungen, in denen Körper, Intuition und Bewusstsein zusammentreffen und Erfahrungen entstehen, die nicht erklären oder korrigieren wollen, sondern aus direkter Erfahrung heraus fühlen, erforschen und integrieren.',
        description2: 'Es geht nicht darum, aus dem Verstand zu lernen, sondern zu erlauben, dass die Erfahrung spricht und die Bedingungen zu schaffen, damit jede Person Zugang zu ihren eigenen Erkenntnissen findet.',
        approachTitle: 'Eine integrative Begleitung',
        approachDesc: 'Meine Art der Begleitung stützt sich auf eine integrative Perspektive, die Reiki, Präsenzpraktiken, Ressourcen der integrativen Frauenpsychologie und traditionelle Praktiken der symbolischen und körperlichen Arbeit vereint.',
        approachDesc2: 'Das bedeutet, einen Raum zu schaffen, in dem Körper, Emotion und persönliche Erfahrung ohne Eile, ohne Urteil und ohne die Forderung nach sofortiger Veränderung gehört werden können.',
        approachDesc3: 'Ich arbeite nicht aus der Analyse oder Diagnose heraus. Ich begleite aus dem Zuhören, dem Halt und dem Verständnis innerer Prozesse heraus, wobei ich die Zeiträume und die Weisheit respektiere, die jede Person bereits in sich trägt.',
        approachDesc4: 'Wo es angemessen ist, werden Worte, Fragen oder Reflexionen integriert, die helfen, Sinn zu geben, innere Lasten zu erleichtern und den Prozess mit größerer Klarheit und Freundlichkeit zu begleiten, immer aus einem nicht-invasiven Ort heraus.',
        workshopsTitle: 'Wie entwickeln sich diese Workshops?',
        workshopsDesc: 'Die Treffen beinhalten körperliche, kreative und symbolische Ansätze, die auf intuitive Weise Zugang zur inneren Welt ermöglichen, ohne Analyse oder Interpretation.',
        workshopsDesc2: 'Durch den Körper, das Symbol und die direkte Erfahrung werden Integrationsprozesse ermöglicht, die auf natürliche Weise entstehen, wenn der Raum sicher ist und gut gehalten wird.',
        notForced: 'Nichts wird erzwungen.',
        safePath: 'Jede Person geht ihren eigenen Weg innerhalb eines sorgfältig gehaltenen und respektvollen Raumes.',
        focusTitle: 'Ein sensibler und integrativer Ansatz',
        focusSubtitle: 'Die Arbeit ist darauf ausgerichtet:',
        focusList: [
          'die Verbindung mit dem Körper zu fördern',
          'Räume des inneren Zuhörens zu öffnen',
          'das Entstehen von Intuition zu ermöglichen',
          'tiefe Verständnisse ohne Urteil oder Anforderung zu erleichtern'
        ],
        invitationTitle: 'Diese Workshops sind eine Einladung, die Kontrolle, die Selbstanforderung und die Rolle des "Wissen-Müssens" loszulassen, um sich einer freieren, authentischeren und präsenteren Erfahrung zu öffnen.',
        forWhomTitle: 'Für wen sind diese Räume?',
        forWhomDesc: 'Diese Treffen sind für Menschen gedacht, die den Ruf spüren:',
        forWhomList: [
          'ihre innere Welt zu erforschen',
          'ihren persönlichen Weg zu vertiefen',
          'neue Perspektiven aus der Erfahrung zu öffnen',
          'ihre Praxis aus einem erfahrungsbasierten Ansatz heraus zu nähren'
        ],
        noExperience: 'Es ist keine Vorerfahrung erforderlich.',
        onlyOpenness: 'Nur Offenheit, Neugier und Bereitschaft zu erforschen.',
        finalInvitationTitle: '✨ Einladung',
        finalInvitation: 'Wenn du neugierig bist, an einem respektvollen, sensiblen und tiefen Ort zu erforschen, können diese Workshops ein Einstieg sein.',
        finalInvitationCTA: 'Entdecke die kommenden Treffen und reserviere deinen Platz.',
        ctaPrimary: 'Termin vereinbaren',
        ctaSecondary: 'Nächste Workshops ansehen'
      }
    },
    contact: {
      badge: 'Kontakt',
      title: 'Bereit für Ihre ',
      titleHighlight: 'Heilungsreise?',
      description: 'Schreib mir für ein persönliches Gespräch, oder buche direkt deinen Wunschtermin. Ich freue mich, von dir zu hören.',
      phone: 'Telefon',
      phoneDesc: 'Rufen Sie mich gerne an für eine persönliche Beratung',
      location: 'Standort',
      locationDesc: 'Besuchen Sie mich in meiner Praxis in Hannover',
      address: [
        'Moving Bones',
        'Fössestraße 77 L',
        '30451 Hannover'
      ],
      hours: 'Öffnungszeiten',
      hoursDesc: 'Termine nach Vereinbarung',
      schedule: [
        'Montag - Freitag: 9:00 - 18:00',
        'Samstag: 10:00 - 16:00',
        'Sonntag: Nach Vereinbarung'
      ],
      bookAppointment: 'Termin vereinbaren',
      name: 'Name',
      namePlaceholder: 'Ihr vollständiger Name',
      telephone: 'Telefon',
      telephonePlaceholder: 'Ihre Telefonnummer',
      desiredTreatment: 'Gewünschte Behandlung',
      treatmentOptions: [
        'Bitte wählen...',
        'Reiki-Behandlung',
        'Bioenergetische Massage',
        'Kristalltherapie',
        'Kombinationsbehandlung',
        'Fortbildungskurs',
        'Makramee-Workshop',
        'Beratungsgespräch'
      ],
      message: 'Nachricht',
      messagePlaceholder: 'Beschreiben Sie Ihre Wünsche oder Fragen...',
      sendInquiry: 'Anfrage senden'
    },
    footer: {
      description: 'Ihre vertrauensvolle Partnerin für ganzheitliche Heilung und spirituelle Entwicklung in Hannover.',
      services: 'Leistungen',
      servicesList: [
        'Reiki-Behandlungen',
        'Bioenergetische Massage',
        'Kristalltherapie',
        'Fortbildungskurse',
        'Makramee-Workshops'
      ],
      contact: 'Kontakt',
      copyright: '© 2024 Erika Natural Healing. Alle Rechte vorbehalten.'
    },
    common: {
      backToServices: '← Zurück zu den Leistungen',
      backToWorkshops: '← Zurück zu den Workshops'
    }
  },
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      approach: 'My Approach',
      services: 'Services',
      contact: 'Contact',
      brandSubtitle: 'Reiki & Holistic Support'
    },
    hero: {
      badge: 'Certified Reiki Master',
      title: 'Welcome to ',
      titleHighlight: 'Erika Natural Healing',
      subtitle: 'When the body comes to rest, energy remembers its natural harmony.',
      description: 'Here you´ll find what I offer: individual sessions and trainings in Usui Tibetan Reiki and traditional Japanese Reiki, along with experiential spaces that gently guide you back to your body, your presence, and your inner awareness. Take your time to look around – and discover what resonates with you right now.',
      featuresHeading: 'Every offering comes from the same respect: respect for your individual rhythm. Nothing here is forced. What emerges is simply a protected space – a space where healing can reveal itself, once calm, openness, and trust are present.',
      spaceToHold: 'BIENESTAR INTEGRAL',
      timeToExplore: 'MOVIMIENTO CONSCIENTE',
      pathToIntegrate: 'CREATIVIDAD',
      bookAppointment: 'Book Appointment',
      discoverServices: 'Discover Services'
    },
    features: {
      holisticHealing: {
        title: 'Reiki One-on-One Sessions',
        description: 'A space just for you — held by presence and body awareness.'
      },
      crystalReiki: {
        title: 'Group Gatherings',
        description: 'Finding stillness together: monthly practice circles and workshops for conscious healing.'
      },
      personalCare: {
        title: 'Reiki Training',
        description: 'Usui Tibetan Reiki — Level I, II, III, and Mastery, step by step.'
      },
      bioenergeticMassage: {
        title: 'Bioenergetic Massage',
        description: 'Conscious bodywork that releases tension and strengthens your inner balance.'
      }
    },
    approach: {
      badge: 'My Approach',
      title: 'Hola, qué bueno que estás aquí.',
      titleHighlight: ' ',
      intro: 'Hay momentos en los que necesitamos alejarnos del ruido cotidiano y encontrar un espacio para simplemente estar, sentir y escuchar.',
      introDescription: 'Mi trabajo reúne la sencillez y la profundidad del Reiki Usui Tibetano y las prácticas tradicionales japonesas con el movimiento consciente, el masaje bioenergético y la exploración creativa.',
      intro3: 'A través de la danza libre, la escritura, los relatos, los símbolos y la creación manual, te invito a explorar aquello que a veces no encuentra palabras, pero puede expresarse de otras maneras.',
      intro4: 'Creo en el valor de los procesos personales y también en la riqueza de crear en comunidad: compartir historias, escuchar otras voces, descubrir nuevas perspectivas y dar espacio a nuestra imaginación.',
      intro5: 'Desde la quietud de una sesión individual hasta la libertad del movimiento y la creación colectiva, cada experiencia es una invitación a explorar tu propio ritmo, con sensibilidad, respeto y presencia.',
      philosophyTitle: 'My Philosophy',
      philosophy: 'You might be wondering what my work is actually built on. Here´s an honest answer: My practice is grounded in Usui Tibetan Reiki and traditional Japanese Reiki. To me, healing isn´t a goal to be reached or forced — it´s a natural process that unfolds the moment your body experiences safety, calm, and presence. That´s why I never separate body, energy, and emotional processes; I always see them as one whole.',
      credentialsTitle: 'My Qualifications',
      credentials: 'I am a Reiki Master in Usui Tibetan Reiki, recognized and federated by the Asociación Española de Reiki. In practice, this means I´m authorized to offer Reiki training at every level, certify it, and train new Reiki Masters myself — always in alignment with tradition, professional ethics, and each person´s individual pace.',
      trainingTitle: 'Continuing Education',
      training: 'My learning doesn´t stop there. I´ve also trained in traditional Japanese Reiki (Gendai Reiki Ho), as well as complementary approaches such as integrative women´s psychology and body- and emotion-focused work. These elements are mindfully woven into my group and experiential spaces — without a training or certifying function.',
      principlesTitle: 'What You Can Expect From Me',
      principles: [
        'I accompany you from presence, listening, and respect.',
        'I don´t make diagnoses or interpret health conditions.',
        'My role is to create a safe space — for self-regulation and inner balance.'
      ],
      vision: 'For me, Reiki is a living practice and a path to inner clarity, carried by simplicity, ethics, and transparency. You´ll find it in my individual sessions, group offerings, and trainings.',
      closing: 'Do you have a question about my work, or want to know which path is right for you? Reach out — I´ll respond to you personally.'
    },
    about: {
      badge: 'About Me',
      title: 'About ',
      titleHighlight: 'Me',
      description1: 'Maybe you know that feeling: a moment when everything suddenly stands still – and you sense that something within you wants to change. That´s how it was for me with Reiki, too. It never came into my life by chance, but always exactly when I needed it most – during phases of deep inner transformation and personal reorientation.',
      description2: 'For more than 12 years now, Reiki has accompanied me: in my own practice and in guiding others through theirs. It has always been a reliable companion – a presence that holds, brings order, and supports in a way that is loving, subtle, and deeply profound at once.',
      description3: 'My path led me through different teachers and approaches. It taught me that clarity doesn´t arrive as a sudden enlightenment, but as a slow, honest process – an unfiltered meeting with oneself, to recognize which parts of one´s life reflect inner truth, and which merely follow outside expectations.',
      description4: 'How I accompany you:',
      description5: 'I create spaces where nothing has to be fought – only heard. Spaces for pause, stillness, and presence, where what truly matters can find its own order again.',
      closingText: 'If you feel it´s time to pause and see yourself more clearly again: I invite you to take this moment for yourself.',
      closingText2: 'Just reach out – I´d love to get to know you!',
      certifiedTraining: 'Certified Training',
      reikiMasterCert: 'Reiki Master Certificate',
      experience: 'Years of Experience',
      holisticHealing: 'Holistic Healing',
      bookPersonalAppointment: 'Book Personal Appointment',
      certifiedReikiMaster: 'Certified Reiki Master'
    },
    workshopBanner: {
      badge: 'Experiential Spaces',
      title: 'Workshops – Spaces of ',
      titleHighlight: 'Intuitive Exploration',
      description: 'Experiential gatherings that accompany personal processes from a sensitive, integrative, and deeply respectful perspective. Body, intuition, and consciousness come together to feel, explore, and integrate – without analysis or interpretation.',
      buttonText: 'To the Workshops'
    },
    serviceDetails: {
      bioenergetischeMassage: {
        title: 'Bioenergetic Massage',
        subtitle: 'Deep Relaxation and Holistic Balance',
        intro1: 'Bioenergetic massage is an experience of body accompaniment that combines gentle massage with natural oils and conscious energetic work, aimed at promoting deep relaxation and holistic balance of the body.',
        intro2: 'Through respectful contact and attentive presence, reflex zones, energy meridians, and the natural flow of vital energy are stimulated. The treatment accompanies the body to release tensions, activate circulation, and promote natural regulation and rest processes.',
        intro3: 'During the session, work is done on energetic rebalancing (chakras and energy field), as well as on the activation of the lymphatic system and connective tissue, allowing the body to release accumulated burdens progressively and gently.',
        howItWorks: 'How does bioenergetic massage work?',
        howItWorksIntro: 'This approach acts in a global and integrative way, accompanying the body on different levels:',
        benefitsList: [
          'promotes relaxation of the nervous system',
          'improves blood and lymph circulation',
          'helps release muscular tensions and connective tissue',
          'accompanies the balance of the hormonal and immune system',
          'promotes a general feeling of calm, clarity, and well-being'
        ],
        benefitsClosing: 'The massage does not seek to force changes, but to create the conditions for the body to recover its natural balance and energy flow.',
        usefulFor: 'What can it be useful for?',
        usefulForIntro: 'Bioenergetic massage can accompany different moments and needs, for example:',
        usefulForList: [
          'states of stress, nervousness, and exhaustion',
          'difficulties relaxing or falling asleep',
          'muscular tensions, body pain, and stiffness',
          'discomfort associated with physical or emotional fatigue',
          'recovery and rest processes (rehabilitation, postoperative, with medical indication)',
          'menstrual discomfort and menopause symptoms',
          'feeling of heaviness in legs or body fatigue',
          'need for mental clarity, calm, and inner stability'
        ],
        usefulForClosing: 'It can also be a support for people who want to improve their general well-being, feel more present in their body, and recover a sense of balance and vitality.',
        approach: 'A respectful and conscious approach',
        approachText1: 'Each session is adapted to the needs and moment of each person. The massage is offered from an ethical, careful, and non-invasive perspective, respecting boundaries, rhythms, and personal experience.',
        approachText2: 'I do not make diagnoses or replace medical or psychological treatments. Bioenergetic massage is offered as a complementary well-being practice, oriented towards rest, natural regulation, and conscious body accompaniment.',
        invitation: 'Invitation',
        invitationText: 'If you feel the need to relax your body, slow down, and reconnect with your well-being, bioenergetic massage can be a space of care and presence for you.',
        bookButton: 'Book bioenergetic massage session',
        pricesButton: 'Prices',
        pricesModal: {
          title: 'Prices · Bioenergetic Massage',
          individualSessions: 'Individual Sessions',
          individualSessionsSubtitle: '(include aromatherapy and integrative energy work)',
          session: 'Session',
          duration: 'Duration',
          price: 'Price',
          individualPrices: [
            { name: 'Bioenergetic Massage', duration: '60 min', price: '80 €' },
            { name: 'Bioenergetic Massage', duration: '75 min', price: '95 €' },
            { name: 'Bioenergetic Massage', duration: '90 min', price: '110 €' }
          ],
          combinedSessions: 'Combined Sessions',
          combinedSessionsSubtitle: '(deeper bodywork with singing bowls or cupping, as needed)',
          combinedSession: 'Combined Session',
          combinedPrices: [
            { name: 'Full back · Legs · Head', duration: '75 min', price: '105 €' },
            { name: 'Full back · Legs · Head', duration: '90 min', price: '125 €' },
            { name: 'Front half body (chest, abdomen, arms and legs)', duration: '75 min', price: '105 €' },
            { name: 'Front half body (chest, abdomen, arms and legs)', duration: '90 min', price: '125 €' }
          ],
          importantNote: 'Important Note',
          note1: 'All sessions are adapted to the needs and moment of each person.',
          note2: 'The treatments are offered as complementary wellness practices and do not replace medical or physiotherapeutic treatments.',
          close: 'Close'
        }
      },
      reiki: {
        title: 'Reiki sessions',
        subtitle: 'One-to-One support - aimed at deep relaxation and natural self-regulation of the system',
        whatIsReiki: 'What is Reiki?',
        description1: 'Reiki is understood as universal life energy that supports harmony and balance. It is less a technique than a practice of mindfulness and presence that can lead the body into a state of deep relaxation. When this calm occurs, natural regulatory processes can unfold.',
        description2: 'In sessions, I make myself available as a channel for this practice, always in respect of your personal rhythm and process. Healing is not forced – it is allowed to reveal itself.',
        sessionTitle: 'Reiki Sessions',
        sessionDuration: 'Duration: 30 min / 45–60 min',
        sessionContact: 'With or without touch',
        sessionMusic: 'Soft music or in silence',
        sessionAroma: 'Aromatherapy and crystals (optional)',
        sessionButton: 'Book your session',
        sessionClosing: 'If you are going through a time of fatigue, stress, or need for reconnection, a Reiki session can be a first step to return to your center. Book your session or write to me to resolve any questions.',
        reikiPrinciples: 'The Five Reiki Principles',
        principlesIntro: 'The foundation of Reiki practice is based on five universal principles:',
        principles: [
          'Just for today, do not anger',
          'Just for today, do not worry',
          'Just for today, be grateful',
          'Just for today, work honestly',
          'Just for today, be kind to all living beings'
        ],
        directTreatment: 'How Does Reiki Work?',
        directTreatmentDesc: 'The body stores tension and stress states, often without us being consciously aware of them. Through mindful touch or work in the energy field, the nervous system can shift from a state of heightened tension to a mode of rest and regeneration.',
        directTreatmentBenefits: 'The goal of the session is not to force changes, but to open a space where letting go, breathing, and self-awareness become possible.',
        distanceTreatment: 'What Is a Reiki Session with Me Like?',
        distanceTreatmentDesc: 'The session takes place in a quiet and protected space. You lie clothed on a treatment table and can cover yourself with a blanket if needed. I offer sessions of 30 minutes as well as 45 to 60 minutes.',
        distanceTreatmentBenefits: [
          'Reiki is applied through gentle hand placement or without direct body contact',
          'The session takes place in silence, accompanied by soft music',
          'Aromatherapy or crystals can be used complementarily',
          'No interpretations, evaluations or diagnoses are made'
        ],
        reikiEffects: 'Possible Effects of Reiki',
        reikiEffectsIntro: 'Reiki is not directed exclusively at the body, but works holistically regulating. Many people report:',
        physicalLevel: 'Physical Level',
        physicalBenefits: [
          'Deep relaxation',
          'Improved body awareness',
          'Increased well-being',
          'More inner clarity'
        ],
        emotionalLevel: 'Emotional Level',
        emotionalBenefits: [
          'Emotional relief',
          'Return to natural balance',
          'No performance or goal achievement',
          'Finding natural equilibrium'
        ],
        medicalDisclaimer: 'Reiki and Conventional Medicine – Legal Notice',
        medicalDisclaimerText: [
          'Reiki is a complementary method to promote well-being.',
          'The services offered do not constitute medical, psychotherapeutic or healing treatment and do not replace them.',
          'No diagnoses are made, no healing promises are given, and no existing therapies are recommended or discontinued.',
          'In case of health complaints, medical or therapeutic clarification is always required.',
          'All offers are made at the participant\'s own responsibility.'
        ]
      },
      kristalltherapie: {
        title: 'Group Gatherings',
        subtitle: 'Spaces for shared healing, conscious practice and deep exploration',
        intro: 'The group gatherings at Erika Natural Healing are spaces for shared healing, conscious practice and deep exploration.',
        intro2: 'They are created to accompany real processes from the body, energy and lived experience, respecting the rhythm and moment of each person.',
        practiceToHold: 'Practice to hold.',
        explorationToOpen: 'Exploration to open.',
        integrationToTransform: 'Integration to transform.',
        circleName: 'Circle of Light and Healing',
        circleIntro: 'is a monthly gathering for conscious Reiki practice, open to Reiki practitioners of all levels and also to people who wish to receive Reiki or experience it for the first time.',
        noExperienceNeeded: 'No previous experience is necessary: all people are welcome.',
        rootedIn: 'This space is rooted in traditional Japanese Reiki and experiential practice.',
        notFromMind: 'Here we do not come to learn from the mind, but to remember from the body, breath and presence.',
        duringMeetings: 'During these gatherings we engage in:',
        practicesList: [
          'traditional Reiki practices (Hatsurei Ho, Kenyoku, Gassho)',
          'guided meditations and inner connection practices',
          'conscious breathing exercises',
          'group Reiki, Reiki grid and self-application',
          'practices of purification, listening and conscious presence'
        ],
        groupEnergy: 'The energy generated in the group is deeply transformative.',
        whenWeTogether: 'When we heal together, the vibration expands, the heart opens and each person\'s process is held by the loving force of the group.',
        invitation: 'These gatherings are an invitation to gift yourself sacred time, return to your center and remember that you are not alone on your healing journey.',
        contactText: 'If you feel the call, write to me for more information or to reserve your place.',
        pleasureText: 'It will be my pleasure to accompany you.',
        eachMeeting: 'Each gathering has an intention that opens the energetic field of the group.',
        spaceFlexible: 'However, the space remains alive and flexible, so that the energy can show us what needs to be healed in that moment.',
        contributionTitle: 'Conscious Contribution',
        contributionText: 'The Circle of Light and Healing is offered with a conscious loving contribution, as a way to hold the space, time and shared energy.',
        contributionFlexible: 'The contribution is not exclusive: if at any time you cannot make it, you can write to me.',
        listenBody: 'Listening to your body and your energy can be the first step.',
        ctaPrimary: 'Reserve my session',
        ctaSecondary: 'Learn more'
      },
      fortbildungskurse: {
        title: 'Training in Usui Tibetan Reiki',
        subtitle: 'A Path of Personal Development',
        mainDescription: 'Training in Usui Tibetan Reiki is a clearly structured yet mindful path of personal development. It combines practice, presence, and experience, allowing you to integrate Reiki step by step into your own life.',
        description2: 'Each training level deepens access to Reiki through the body, conscious awareness, and continuous practice – always in respect of individual pace and process.',
        certificationTitle: 'Qualification',
        certificationText: 'I am a Reiki Master in Usui Tibetan Reiki, recognized and federated by the Spanish Reiki Association, and authorized to offer all training levels up to Mastery with initiation and certification.',

        approachTitle: 'My Training Approach',
        approachIntro: 'In my trainings, direct experience is central. Reiki is not conveyed as a technique, but as a lived practice that can accompany and deepen everyday life.',
        approachIncludes: 'The training includes:',
        approachList: [
          'regular practice of giving and receiving Reiki',
          'breathing, presence, and meditation exercises from traditional Japanese Reiki',
          'mindful work with the body',
          'space for integration and follow-up support'
        ],
        approachClosing: 'It is not about collecting grades, but developing a stable, authentic, and sustainable Reiki practice.',

        formatsTitle: 'Training Formats',
        formatsIntro: 'Reiki trainings are offered both in-person and online (live). In both formats, I place great emphasis on personal support, clear structure, and ethically responsible transmission.',
        inPersonTitle: 'In-Person Format',
        inPersonDesc: 'Training in a protected space with direct practice, exchange, and personal support.',
        onlineTitle: 'Online Format (live)',
        onlineDesc: 'Training in real-time with guided practice, space for questions, and individual support.',
        initiationNote: 'Initiations are conducted consciously and in accordance with Reiki tradition.',
        formatsInclude: 'Both formats include:',
        formatsIncludeList: [
          'Initiations (21 days after initiation, there is the possibility of a re-initiation to gently continue deepening the inner process)',
          'comprehensive training materials',
          'official certification',
          'support after completion of training'
        ],

        levelsTitle: 'The Training Levels',

        grade1: {
          title: 'Reiki Grade I – Shoden',
          subtitle: 'Foundation and Introduction',
          description: 'The first grade forms the basis of Reiki practice. The focus is on self-treatment, body awareness, and conscious integration of Reiki into everyday life.',
          learnTitle: 'In this level you learn:',
          learnList: [
            'to connect with Reiki energy',
            'to apply self-treatment',
            'to pass Reiki on to others',
            'basic hand positions',
            'to practically live the principles of Reiki'
          ],
          availability: 'Available in-person and online.'
        },

        grade2: {
          title: 'Reiki Grade II – Okuden',
          subtitle: 'Deepening and Focus',
          description: 'The second grade expands the practice and enables more targeted work with Reiki. Attention is increasingly directed toward inner clarity, focus, and continuity.',
          contentsTitle: 'Contents of this grade include:',
          contentsList: [
            'work with Reiki symbols',
            'distance Reiki applications',
            'accompanying processes and situations',
            'deepening one\'s own practice'
          ],
          availability: 'Available in-person and online.'
        },

        grade3: {
          title: 'Reiki Grade III – Shinpiden',
          subtitle: 'Integration and Inner Maturity',
          description: 'The third grade supports deep integration of Reiki as a personal path. It is aimed at people who want to consolidate their practice and deepen Reiki as part of their life understanding.',
          supportsTitle: 'This grade promotes:',
          supportsList: [
            'maturation of one\'s own practice',
            'clear inner alignment',
            'connection of Reiki, everyday life, and consciousness'
          ],
          availability: 'Available in-person and online.'
        },

        mastery: {
          title: 'Reiki Mastery Usui Tibetan',
          description: 'Mastery is a path of responsibility and conscious transmission. It is aimed at people who feel the desire to teach Reiki, give initiations, and accompany others mindfully.',
          permission: 'After completing the mastery, there is authorization to give Reiki trainings and issue certifications in Usui Tibetan Reiki, in harmony with tradition and its ethical responsibility.',
          format: 'Format by individual arrangement.'
        },

        suitableForTitle: 'Who is this training suitable for?',
        suitableForIntro: 'The training is aimed at:',
        suitableForList: [
          'people who want to get to know Reiki',
          'persons seeking a conscious practice of self-care',
          'therapists who want to integrate Reiki into their work',
          'people with the desire to later pass on Reiki'
        ],
        suitableForNote: 'Prior knowledge is not required.',

        invitationTitle: 'Invitation',
        invitationText: 'If you feel that Reiki appeals to you – whether for your personal development or for a professional path – I am happy to accompany you on this path.',
        invitationContact: 'Write to me for information about upcoming dates, formats, and availability.',
        invitationClosing: 'I look forward to getting to know you.'
      },
      makrameeWorkshops: {
        title: 'Workshops - Spaces of Intuitive Exploration',
        subtitle: 'Experiential gatherings for inner listening, the body, and personal processes',
        intro: 'The Spaces of Intuitive Exploration are experiential workshops created to accompany personal processes from a sensitive, integrative, and deeply respectful perspective.',
        description1: 'They are gatherings where body, intuition, and consciousness meet, giving rise to experiences that do not seek to explain or correct, but to feel, explore, and integrate from direct experience.',
        description2: 'It is not about learning from the mind, but about allowing experience to speak, creating the conditions for each person to access their own understandings.',
        approachTitle: 'An integrative accompaniment',
        approachDesc: 'My way of accompanying is supported by an integrative perspective that brings together Reiki, presence practices, resources from integrative feminine psychology, and ancestral practices of symbolic and body work.',
        approachDesc2: 'This means creating a space where the body, emotion, and personal experience can be listened to without haste, without judgment, and without the demand for immediate change.',
        approachDesc3: 'I do not work from analysis or diagnosis. I accompany from listening, holding, and understanding internal processes, respecting the timing and wisdom that each person already carries.',
        approachDesc4: 'When appropriate, words, questions, or reflections are integrated that help to make sense, lighten the internal burden, and accompany the process with greater clarity and kindness, always from a non-invasive place.',
        workshopsTitle: 'How do these workshops unfold?',
        workshopsDesc: 'The gatherings include physical, creative, and symbolic proposals that allow access to the inner world in an intuitive way, without analysis or interpretation.',
        workshopsDesc2: 'Through the body, symbol, and direct experience, integration processes are enabled that arise naturally when the space is safe and well held.',
        notForced: 'Nothing is forced.',
        safePath: 'Each person walks their own path within a carefully held and respectful space.',
        focusTitle: 'A sensitive and integrative approach',
        focusSubtitle: 'The work is oriented to:',
        focusList: [
          'foster connection with the body',
          'open spaces for inner listening',
          'allow intuition to emerge',
          'facilitate deep understandings without judgment or demand'
        ],
        invitationTitle: 'These workshops are an invitation to release control, self-demand, and the role of "having to know," to open oneself to a freer, more authentic, and more present experience.',
        forWhomTitle: 'Who are these spaces for?',
        forWhomDesc: 'These gatherings are intended for people who feel called to:',
        forWhomList: [
          'explore their inner world',
          'deepen their personal path',
          'open new perspectives from experience',
          'nourish their practice from an experiential approach'
        ],
        noExperience: 'No previous experience required.',
        onlyOpenness: 'Only openness, curiosity, and willingness to explore.',
        finalInvitationTitle: '✨ Invitation',
        finalInvitation: 'If you feel curious to explore from a respectful, sensitive, and deep place, these workshops can be a gateway.',
        finalInvitationCTA: 'Discover upcoming gatherings and reserve your place.',
        ctaPrimary: 'Book appointment',
        ctaSecondary: 'View upcoming workshops'
      }
    },
    contact: {
      badge: 'Contact',
      title: 'Ready for Your ',
      titleHighlight: 'Healing Journey?',
      description: 'Reach out for a personal conversation, or book your appointment directly. I´d love to hear from you.',
      phone: 'Phone',
      phoneDesc: 'Feel free to call me for personal consultation',
      location: 'Location',
      locationDesc: 'Visit me at my practice in Hannover',
      address: [
        'Moving Bones',
        'Fössestraße 77 L',
        '30451 Hannover'
      ],
      hours: 'Opening Hours',
      hoursDesc: 'Appointments by arrangement',
      schedule: [
        'Monday - Friday: 9:00 - 18:00',
        'Saturday: 10:00 - 16:00',
        'Sunday: By appointment'
      ],
      bookAppointment: 'Book Appointment',
      name: 'Name',
      namePlaceholder: 'Your full name',
      telephone: 'Phone',
      telephonePlaceholder: 'Your phone number',
      desiredTreatment: 'Desired Treatment',
      treatmentOptions: [
        'Please select...',
        'Reiki Treatment',
        'Bioenergetic Massage',
        'Crystal Therapy',
        'Combination Treatment',
        'Training Course',
        'Macramé Workshop',
        'Consultation'
      ],
      message: 'Message',
      messagePlaceholder: 'Describe your wishes or questions...',
      sendInquiry: 'Send Inquiry'
    },
    footer: {
      description: 'Your trusted partner for holistic healing and spiritual development in Hannover.',
      services: 'Services',
      servicesList: [
        'Reiki Treatments',
        'Bioenergetic Massage',
        'Crystal Therapy',
        'Training Courses',
        'Macramé Workshops'
      ],
      contact: 'Contact',
      copyright: '© 2024 Erika Natural Healing. All rights reserved.'
    },
    common: {
      backToServices: '← Back to Services',
      backToWorkshops: '← Back to Workshops'
    }
  },
  es: {
    nav: {
      home: 'Inicio',
      about: 'Sobre mi',
      approach: 'Mi Enfoque',
      services: 'Servicios',
      contact: 'Contacto',
      brandSubtitle: 'Reiki & Acompañamiento Holístico'
    },
    hero: {
      badge: 'MAESTRA DE REIKI USUI · PRÁCTICAS TRADICIONALES JAPONESAS · ONLINE Y PRESENCIAL',
      title: 'Volver a tu raíz. Escuchar lo sutil. Honrar tu ritmo.',
      subtitle: 'Reiki Usui, prácticas tradicionales japonesas, movimiento consciente y creación manual — online en directo desde cualquier lugar y presencial en Hannover.',
      bookAppointment: 'Descubrir sesiones y experiencias',
      discoverServices: 'Explorar formaciones de Reiki'
    },
    manifesto: {
      lines: ['Un ritmo propio.', 'Un cuerpo que escucha.', 'Una práctica con raíces.'],
      paragraphs: [
        'Hay momentos en los que necesitamos alejarnos del ruido cotidiano y encontrar un espacio para simplemente estar, sentir y escuchar.',
        'Mi trabajo reúne la sencillez y la profundidad del Reiki Usui Tibetano y las prácticas tradicionales japonesas con el movimiento consciente, el masaje bioenergético y la exploración creativa. A través de la danza libre, la escritura, los relatos, los símbolos y la creación manual, te invito a explorar aquello que a veces no encuentra palabras, pero puede expresarse de otras maneras.',
        'Creo en el valor de los procesos personales y también en la riqueza de crear en comunidad: compartir historias, escuchar otras voces, descubrir nuevas perspectivas y dar espacio a nuestra imaginación.',
        'Desde la quietud de una sesión individual hasta la libertad del movimiento y la creación colectiva, cada experiencia es una invitación a explorar tu propio ritmo — con sensibilidad, respeto y presencia.'
      ],
      cards: [
        { title: 'La práctica', text: 'Mi trabajo reúne la sencillez y la profundidad del Reiki Usui Tibetano y las prácticas tradicionales japonesas con el movimiento consciente, el masaje bioenergético y la exploración creativa. A través de la danza libre, la escritura, los relatos, los símbolos y la creación manual, te invito a explorar aquello que a veces no encuentra palabras, pero puede expresarse de otras maneras.' },
        { title: 'La comunidad', text: 'Creo en el valor de los procesos personales y también en la riqueza de crear en comunidad: compartir historias, escuchar otras voces, descubrir nuevas perspectivas y dar espacio a nuestra imaginación.' },
        { title: 'Tu ritmo', text: 'Desde la quietud de una sesión individual hasta la libertad del movimiento y la creación colectiva, cada experiencia es una invitación a explorar tu propio ritmo — con sensibilidad, respeto y presencia.' }
      ],
      cta: {
        question: '¿Qué resuena contigo hoy: la quietud individual o la exploración compartida?',
        sessions: 'Explorar sesiones individuales',
        workshops: 'Ver encuentros y talleres'
      }
    },
    servicesGrid: {
      items: [
        { title: 'Formaciones en Reiki Usui', modality: 'Online y Presencial', keyPhrases: ['Aprender con raíces.', 'Sostenerte.', 'Conectar con tu sabiduría interior.'], paragraph1: 'Formación en Reiki Usui Tibetano (Niveles I, II, III y Maestría) avalada por la Asociación Española de Reiki, complementada con prácticas tradicionales japonesas de respiración y meditación.', paragraph2: 'Adquiere herramientas prácticas de bienestar para maternarte, cultivar tu sensibilidad en el día a día y, si lo deseas, acompañar también a otras personas con ética y presencia.', link: 'Explorar las formaciones de Reiki' },
        { title: 'Sesiones Individuales de Reiki', modality: 'Online y Presencial', keyPhrases: ['Aquietar la mente.', 'Escuchar lo sutil.', 'Honrar tu ritmo.'], paragraph1: 'Un encuentro íntimo de descanso profundo que une Reiki tradicional y presencia. En presencial se acompaña con aromaterapia y vibración de cuenco; en formato online, incluye una práctica guiada de 15 minutos (en directo o grabada) para integrar la experiencia en casa.', paragraph2: 'Un espacio dedicado exclusivamente a ti para soltar el ruido diario, calmar el estrés y volver a tu centro.', link: 'Descubrir las sesiones individuales' },
        { title: 'Círculos de Reiki en Comunidad', modality: 'Online y Presencial · Mensual', keyPhrases: ['Pausar juntos.', 'Practicar en grupo.', 'Mantener viva la experiencia.'], paragraph1: 'Encuentros mensuales abiertos tanto para quienes desean acercarse al Reiki por primera vez como para practicantes que buscan mantener viva su práctica compartida.', paragraph2: 'A través de meditaciones guiadas, respiraciones y técnicas tradicionales japonesas, cultivamos juntos una práctica viva, cercana y nutritiva.', link: 'Conocer los círculos mensuales' },
        { title: 'Masaje Bioenergético', modality: 'Presencial en Hannover', keyPhrases: ['Volver al cuerpo.', 'Soltar la prisa.', 'Regalarte una pausa.'], paragraph1: 'Una experiencia de contacto consciente y atención corporal: un masaje suave y profundo con aceite y aromaterapia —con opción de integrar Reiki y vibración de cuenco— desde una escucha respetuosa de las necesidades de tu cuerpo.', paragraph2: 'Un momento en camilla para desconectar del estrés y la fatiga, descansar profundamente y disfrutar de un espacio dedicado solo a ti.', link: 'Descubrir el masaje bioenergético' }
      ],
      closing: 'Todas las propuestas nacen del mismo respeto: el respeto por tu ritmo individual. Aquí nada se fuerza. Solo se crea un espacio protegido — donde la calma, el equilibrio interior y la confianza pueden mostrarse de forma natural.'
    },
    features: {
      holisticHealing: {
        title: 'Sesiones individuales de Reiki',
        description: 'Un espacio solo para ti — acompañado de presencia y conciencia corporal.'
      },
      crystalReiki: {
        title: 'Encuentros Grupales',
        description: 'Llegar juntos a la calma: encuentros mensuales y talleres para una sanación consciente.'
      },
      personalCare: {
        title: 'Formaciones en Reiki',
        description: 'Reiki Usui Tibetano — Nivel I, II, III y Maestría, paso a paso.'
      },
      bioenergeticMassage: {
        title: 'Masaje Bioenergético',
        description: 'Trabajo corporal consciente que libera tensión y fortalece tu equilibrio interior.'
      }
    },
    approach: {
      badge: 'Mi Enfoque',
      title: 'Hola, qué bueno que estás aquí.',
      titleHighlight: ' ',
      intro: 'Hay momentos en los que necesitamos alejarnos del ruido cotidiano y encontrar un espacio para simplemente estar, sentir y escuchar.',
      introDescription: 'Mi trabajo reúne la sencillez y la profundidad del Reiki Usui Tibetano y las prácticas tradicionales japonesas con el movimiento consciente, el masaje bioenergético y la exploración creativa.',
      intro3: 'A través de la danza libre, la escritura, los relatos, los símbolos y la creación manual, te invito a explorar aquello que a veces no encuentra palabras, pero puede expresarse de otras maneras.',
      intro4: 'Creo en el valor de los procesos personales y también en la riqueza de crear en comunidad: compartir historias, escuchar otras voces, descubrir nuevas perspectivas y dar espacio a nuestra imaginación.',
      intro5: 'Desde la quietud de una sesión individual hasta la libertad del movimiento y la creación colectiva, cada experiencia es una invitación a explorar tu propio ritmo, con sensibilidad, respeto y presencia.',
      philosophyTitle: 'Mi Filosofía',
      philosophy: 'Mi práctica se fundamenta en el Reiki Usui Tibetano y en el Reiki tradicional japonés. Para mí, la sanación no es una meta que se pueda alcanzar o forzar — es un proceso natural que se despliega en el momento en que tu cuerpo experimenta seguridad, calma y presencia. Por eso nunca separo el cuerpo, la energía y los procesos emocionales: siempre los entiendo como un todo.',
      credentialsTitle: 'Mis cualificaciones',
      credentials: 'Soy Maestra de Reiki Usui Tibetano, reconocida y federada por la Asociación Española de Reiki. Esto significa, en concreto, que estoy autorizada para impartir formaciones de Reiki en todos sus niveles, certificarlas y formar a nuevos Maestros y Maestras de Reiki — siempre en coherencia con la tradición, la ética profesional y el ritmo individual de cada persona.',
      trainingTitle: 'Mi formación continua',
      training: 'Mi aprendizaje no termina aquí. Me he formado también en Reiki tradicional japonés (Gendai Reiki Ho), así como en enfoques complementarios como la psicología integrativa femenina y el trabajo corporal y emocional. Estos elementos se integran con cuidado en mis espacios grupales y vivenciales — sin carácter formativo ni certificador.',
      principlesTitle: 'Qué puedes esperar de mí',
      principles: [
        'Te acompaño desde la presencia, la escucha y el respeto.',
        'No realizo diagnósticos ni interpreto estados de salud.',
        'Mi labor es crear un espacio seguro — para la autorregulación y el equilibrio interior.'
      ],
      vision: 'Para mí, el Reiki es una práctica viva y un camino de claridad interior, sostenido por la sencillez, la ética y la transparencia. Lo encuentras en mis sesiones individuales, espacios grupales y formaciones.',
      closing: '¿Tienes alguna pregunta sobre mi trabajo o quieres saber qué camino es el adecuado para ti? Escríbeme — te responderé personalmente.'
    },
    about: {
      badge: 'Sobre mí',
      title: 'Sobre ',
      titleHighlight: 'mí',
      description1: 'Tal vez conoces ese momento: cuando de repente todo se detiene – y sientes que algo en ti quiere transformarse. Así fue también para mí con el Reiki. Nunca llegó a mi vida por casualidad, sino siempre justo cuando más lo necesitaba – en fases de profunda transformación interior y reorientación personal.',
      description2: 'Desde hace más de 12 años, el Reiki me acompaña: en mi propia práctica y en el acompañamiento de otras personas. Ha sido siempre un compañero confiable para mí – una presencia que sostiene, ordena y acompaña de una manera amorosa, sutil y a la vez profunda.',
      description3: 'Mi camino me llevó a través de distintos maestros y enfoques. Me enseñó que la claridad no surge como una iluminación repentina, sino como un proceso lento y honesto – un encuentro con uno mismo sin filtros, para reconocer qué partes de la propia vida responden a la verdad interior y cuáles solo siguen expectativas externas.',
      description4: 'Así te acompaño:',
      description5: 'Creo espacios en los que nada tiene que combatirse – sino que puede ser escuchado. Espacios para la pausa, el silencio y la presencia, donde lo esencial vuelve a ordenarse por sí solo.',
      closingText: 'Si sientes que es momento de detenerte y volver a verte con más claridad: te invito a aprovechar este momento para ti.',
      closingText2: 'Escríbeme, será un placer conocerte!',
      certifiedTraining: 'Formación Certificada',
      reikiMasterCert: 'Certificado de Maestra Reiki',
      experience: 'Años de Experiencia',
      holisticHealing: 'Sanación Holística',
      bookPersonalAppointment: 'Reservar Cita Personal',
      certifiedReikiMaster: 'Maestra Reiki Certificada'
    },
    workshopBanner: {
      badge: 'MOVIMIENTO · CREATIVIDAD · COMUNIDAD',
      title: 'Explorar, crear y compartir',
      titleHighlight: ' ',
      description: 'Hay experiencias que comienzan con un movimiento, una imagen, una historia o la curiosidad de descubrir algo nuevo.\nTe invito a explorar a través de la danza libre, la escritura, los relatos, los símbolos y la creación manual.\nUn espacio para experimentar a tu propio ritmo y descubrir la riqueza de crear también junto a otras personas.',
      buttonText: 'Descubrir talleres y encuentros'
    },
    serviceDetails: {
      bioenergetischeMassage: {
        title: 'Masaje Bioenergético',
        subtitle: 'Relajación profunda y equilibrio integral',
        intro1: 'El masaje bioenergético es una experiencia de acompañamiento corporal que combina masaje suave con aceites naturales y trabajo energético consciente, orientada a favorecer la relajación profunda y el equilibrio integral del cuerpo.',
        intro2: 'A través de un contacto respetuoso y presencia atenta, se estimulan zonas reflejas, meridianos energéticos y el flujo natural de la energía vital. El tratamiento acompaña al cuerpo a soltar tensiones, activar la circulación y favorecer los procesos naturales de regulación y descanso.',
        intro3: 'Durante la sesión se trabaja el reequilibrio energético (chakras y campo energético), así como la activación del sistema linfático y del tejido conectivo, permitiendo que el cuerpo libere cargas acumuladas de forma progresiva y suave.',
        howItWorks: '¿Cómo actúa el masaje bioenergético?',
        howItWorksIntro: 'Este enfoque actúa de manera global e integradora, acompañando al cuerpo en distintos niveles:',
        benefitsList: [
          'favorece la relajación del sistema nervioso',
          'mejora la circulación sanguínea y linfática',
          'ayuda a liberar tensiones musculares y del tejido conectivo',
          'acompaña el equilibrio del sistema hormonal e inmunológico',
          'promueve una sensación general de calma, claridad y bienestar'
        ],
        benefitsClosing: 'El masaje no busca forzar cambios, sino crear las condiciones para que el cuerpo recupere su equilibrio natural y su flujo energético.',
        usefulFor: '¿Para qué puede ser útil?',
        usefulForIntro: 'El masaje bioenergético puede acompañar distintos momentos y necesidades, por ejemplo:',
        usefulForList: [
          'estados de estrés, nerviosismo y agotamiento',
          'dificultades para relajarse o conciliar el sueño',
          'tensiones musculares, dolores corporales y rigidez',
          'molestias asociadas al cansancio físico o emocional',
          'procesos de recuperación y descanso (rehabilitación, postoperatorios, con indicación médica)',
          'molestias menstruales y síntomas de la menopausia',
          'sensación de pesadez en piernas o cansancio corporal',
          'necesidad de claridad mental, calma y estabilidad interna'
        ],
        usefulForClosing: 'También puede ser un apoyo para personas que desean mejorar su bienestar general, sentirse más presentes en su cuerpo y recuperar una sensación de equilibrio y vitalidad.',
        approach: 'Un enfoque respetuoso y consciente',
        approachText1: 'Cada sesión se adapta a las necesidades y al momento de cada persona. El masaje se ofrece desde una mirada ética, cuidadosa y no invasiva, respetando los límites, los ritmos y la experiencia personal.',
        approachText2: 'No realizo diagnósticos ni sustituyo tratamientos médicos o psicológicos. El masaje bioenergético se ofrece como una práctica complementaria de bienestar, orientada al descanso, la regulación natural y el acompañamiento consciente del cuerpo.',
        invitation: 'Invitación',
        invitationText: 'Si sientes la necesidad de relajar tu cuerpo, bajar el ritmo y reconectar con tu bienestar, el masaje bioenergético puede ser un espacio de cuidado y presencia para ti.',
        bookButton: 'Reservar sesión de masaje bioenergético',
        pricesButton: 'Precios',
        pricesModal: {
          title: 'Tarifas · Masaje Bioenergético',
          individualSessions: 'Sesiones individuales',
          individualSessionsSubtitle: '(incluyen aromaterapia y trabajo energético integrativo)',
          session: 'Sesión',
          duration: 'Duración',
          price: 'Precio',
          individualPrices: [
            { name: 'Masaje Bioenergético', duration: '60 min', price: '80 €' },
            { name: 'Masaje Bioenergético', duration: '75 min', price: '95 €' },
            { name: 'Masaje Bioenergético', duration: '90 min', price: '110 €' }
          ],
          combinedSessions: 'Sesiones combinadas',
          combinedSessionsSubtitle: '(trabajo corporal más profundo con cuencos o ventosas, según necesidad)',
          combinedSession: 'Sesión combinada',
          combinedPrices: [
            { name: 'Espalda completa · Piernas · Cabeza', duration: '75 min', price: '105 €' },
            { name: 'Espalda completa · Piernas · Cabeza', duration: '90 min', price: '125 €' },
            { name: 'Medio cuerpo anterior (pecho, abdomen, brazos y piernas)', duration: '75 min', price: '105 €' },
            { name: 'Medio cuerpo anterior (pecho, abdomen, brazos y piernas)', duration: '90 min', price: '125 €' }
          ],
          importantNote: 'Nota importante',
          note1: 'Todas las sesiones se adaptan a las necesidades y al momento de cada persona.',
          note2: 'Los tratamientos se ofrecen como prácticas complementarias de bienestar y no sustituyen tratamientos médicos ni fisioterapéuticos.',
          close: 'Cerrar'
        }
      },
      reiki: {
        title: 'Sesiones de Reiki ',
        subtitle: 'Acompañamiento desde la presencia, el cuerpo y la energía - orientadas al descanso profundo y a la autorregulación natural del sistema',
        whatIsReiki: '¿Qué es Reiki?',
        description1: 'Reiki es una energía universal de amor, armonía y sanación que impregna todo lo que existe. Más que una técnica, es una vibración que nos invita a recordar quiénes somos en esencia. Cuando permitimos que esta energía fluya, la mente se aquieta, el corazón se abre y el cuerpo recupera su capacidad natural de equilibrio.',
        description2: 'En cada sesión me convierto en un canal consciente para que esta vibración actúe allí donde más la necesitas, respetando tu ritmo y tu proceso. Porque la verdadera sanación no se impone: se revela.',
        sessionTitle: 'Sesiones de Reiki',
        sessionDuration: 'Duración: 30 min / 45–60 min',
        sessionContact: 'Con o sin contacto',
        sessionMusic: 'Música suave o en silencio',
        sessionAroma: 'Aromaterapia y cristales (opcional)',
        sessionButton: 'Agenda tu sesión',
        sessionClosing: 'Si estás atravesando un momento de cansancio, estrés o necesidad de reconexión, una sesión de Reiki puede ser un primer paso para volver a tu centro. Agenda tu sesión o escríbeme para resolver cualquier duda.',
        reikiPrinciples: 'Los Cinco Principios del Reiki',
        principlesIntro: 'La base de la práctica del Reiki se basa en cinco principios universales:',
        principles: [
          'Solo por hoy, no te enojes',
          'Solo por hoy, no te preocupes',
          'Solo por hoy, sé agradecido',
          'Solo por hoy, trabaja honestamente',
          'Solo por hoy, sé amable con todos los seres vivos'
        ],
        directTreatment: '¿Cómo funciona?',
        directTreatmentDesc: 'Tu cuerpo guarda tensiones, emociones y estados de alerta que muchas veces no sabes que estás sosteniendo. Durante la sesión, a través de un contacto suave y consciente, se libera esa carga interna para que tu sistema nervioso pueda salir del modo supervivencia y entrar en un estado real de descanso y reparación.',
        directTreatmentBenefits: 'No vengo a forzar cambios, sino a crear el espacio donde tu cuerpo recuerda cómo soltar, respirar y volver a sentirse en casa. Y cuando el cuerpo descansa de verdad… la vida empieza a ordenarse sola.',
        distanceTreatment: '¿Cómo es una sesión conmigo?',
        distanceTreatmentDesc: 'La sesión se desarrolla en un espacio tranquilo y cuidado, pensado para favorecer la calma y el descanso. Te recuestas en una camilla, vestida y tapada con una manta si así lo deseas. Ofrezco sesiones de 30 minutos, así como sesiones de 45 minutos a una hora.',
        distanceTreatmentBenefits: [
          'El Reiki se aplica mediante una imposición de manos suave y consciente, con o sin contacto',
          'El tratamiento se acompaña de música suave, aromaterapia y cristales cuando es adecuado',
          'La sesión transcurre en silencio, sin interpretaciones ni diagnósticos',
          'Este es un tiempo para descansar, respirar y volver a sentirte en casa dentro de ti'
        ],
        reikiEffects: 'Beneficios del Reiki',
        reikiEffectsIntro: 'Reiki no trabaja solo sobre el cuerpo. Su efecto más profundo es devolverle a tu sistema la capacidad de autorregularse y encontrar calma donde antes había tensión. Muchas personas experimentan:',
        physicalLevel: 'A nivel más concreto',
        physicalBenefits: [
          'Una sensación real de descanso interno',
          'Liberación de cargas emocionales',
          'Mayor claridad mental y alivio del ruido interior',
          'Reactivación de la energía vital'
        ],
        emotionalLevel: 'Reiki puede ayudarte a',
        emotionalBenefits: [
          'Favorecer la liberación de tensiones internas',
          'Acompañar procesos emocionales',
          'Recuperar claridad y calma mental',
          'Sentirte más presente y conectada contigo misma'
        ],
        medicalDisclaimer: 'Reiki y la medicina tradicional',
        medicalDisclaimerText: [
          'Reiki no sustituye a la medicina convencional ni a ningún tratamiento médico.',
          'Es una terapia complementaria que acompaña los procesos de salud, ayudando a equilibrar el sistema energético y a activar los propios mecanismos de autosanación del cuerpo.',
          'Puede utilizarse junto a cualquier tratamiento médico, favoreciendo el bienestar general y ayudando a reducir los efectos del estrés, la ansiedad o el malestar emocional asociados a los procesos de enfermedad.',
          'Reiki siempre actúa para el mayor bien de la persona, respetando sus tiempos y su proceso personal.'
        ]
      },
      kristalltherapie: {
        title: 'Encuentros Grupales',
        subtitle: 'Espacios de sanación compartida, práctica consciente y exploración profunda',
        intro: 'Los encuentros grupales de Erika Natural Healing son espacios de sanación compartida, práctica consciente y exploración profunda.',
        intro2: 'Están creados para acompañar procesos reales desde el cuerpo, la energía y la experiencia vivida, respetando el ritmo y el momento de cada persona.',
        practiceToHold: 'Práctica para sostener.',
        explorationToOpen: 'Exploración para abrir.',
        integrationToTransform: 'Integración para transformar.',
        circleName: 'Círculo de Luz y Sanación',
        circleIntro: 'es un encuentro mensual de práctica consciente de Reiki, abierto a reikistas de todos los niveles y también a personas que desean recibir Reiki o conocerlo por primera vez.',
        noExperienceNeeded: 'No es necesario tener experiencia previa: todas las personas son bienvenidas.',
        rootedIn: 'Este espacio nace del Reiki tradicional japonés y de la práctica vivencial.',
        notFromMind: 'Aquí no se viene a aprender desde la mente, sino a recordar desde el cuerpo, la respiración y la presencia.',
        duringMeetings: 'Durante estos encuentros realizamos:',
        practicesList: [
          'prácticas tradicionales de Reiki (Hatsurei Ho, Kenyoku, Gassho)',
          'meditaciones guiadas y prácticas de conexión interior',
          'ejercicios de respiración consciente',
          'Reiki grupal, parrilla de Reiki y autoaplicación',
          'prácticas de purificación, escucha y presencia consciente'
        ],
        groupEnergy: 'La energía que se genera en grupo es profundamente transformadora.',
        whenWeTogether: 'Cuando sanamos junt@s, la vibración se expande, el corazón se abre y el proceso de cada persona se ve sostenido por la fuerza amorosa del grupo.',
        invitation: 'Estos encuentros son una invitación a regalarte un tiempo sagrado, volver a tu centro y recordar que no estás sola en tu camino de sanación.',
        contactText: 'Si sientes el llamado, escríbeme para recibir más información o reservar tu lugar.',
        pleasureText: 'Será un placer acompañarte.',
        eachMeeting: 'Cada encuentro tiene una intención que abre el campo energético del grupo.',
        spaceFlexible: 'Sin embargo, el espacio permanece vivo y flexible, para que la energía nos muestre qué necesita ser sanado en ese momento.',
        contributionTitle: 'Aporte Consciente',
        contributionText: 'El Círculo de Luz y Sanación se ofrece con aporte amoroso consciente, como una forma de sostener el espacio, el tiempo y la energía compartida.',
        contributionFlexible: 'El aporte no es excluyente: si en algún momento no puedes realizarlo, puedes escribirme.',
        listenBody: 'Escuchar tu cuerpo y tu energía puede ser el primer paso.',
        ctaPrimary: 'Quiero reservar mi sesión',
        ctaSecondary: 'Más información'
      },
      fortbildungskurse: {
        title: 'Formación en Reiki Usui Tibetano',
        subtitle: 'Un Camino de Desarrollo Personal',
        mainDescription: 'La formación en Reiki Usui Tibetano es un camino progresivo de práctica, presencia y desarrollo personal.',
        description2: 'Cada nivel profundiza en la experiencia del Reiki desde el cuerpo, la conciencia y la práctica consciente, respetando siempre el ritmo y el proceso individual.',
        certificationTitle: 'Cualificación',
        certificationText: 'Soy Maestra de Reiki Usui Tibetano, federada por la Asociación Española de Reiki, y estoy autorizada a impartir formaciones con iniciaciones y certificación oficial en todos los niveles, desde el Nivel I hasta la Maestría.',

        approachTitle: 'Cómo son las formaciones conmigo?',
        approachIntro: 'Las formaciones están diseñadas para que la experiencia preceda a la teoría. Trabajo con un enfoque vivencial, integrando la práctica del Reiki en la vida cotidiana desde la presencia, la respiración y el cuidado del cuerpo.',
        approachIncludes: 'Cada formación incluye:',
        approachList: [
          'práctica constante de dar y recibir Reiki',
          'ejercicios de respiración, presencia y meditación del Reiki tradicional japonés',
          'integración del Reiki como práctica viva',
          'acompañamiento durante y después de la formación'
        ],
        approachClosing: 'No se trata de acumular niveles, sino de construir una práctica sólida y consciente.',

        formatsTitle: 'Modalidad de las formaciones',
        formatsIntro: 'Las formaciones en Reiki Usui Tibetano se ofrecen en modalidad presencial y modalidad online, manteniendo en ambas la calidad de la transmisión y el acompañamiento del proceso.',
        inPersonTitle: 'Modalidad Presencial',
        inPersonDesc: 'Encuentros en un espacio cuidado, con práctica directa, intercambio de Reiki y acompañamiento cercano.',
        onlineTitle: 'Modalidad online (en vivo)',
        onlineDesc: 'Formación impartida en encuentros en directo, con práctica guiada, espacios de intercambio y seguimiento personalizado.',
        initiationNote: 'Las iniciaciones se realizan de manera consciente y acompañada, respetando la tradición del Reiki.',
        formatsInclude: 'Ambas modalidades incluyen:',
        formatsIncludeList: [
          'iniciaciones (21 días después de la iniciación, existe la posibilidad de una re-iniciación para continuar profundizando suavemente el proceso interno)',
          'manual y materiales de formación completos',
          'certificación oficial avalada por la federación Espanola de Reiki',
          'acompañamiento después de completar la formación'
        ],

        levelsTitle: 'Los niveles de Reiki Usui Tibetano',

        grade1: {
          title: 'Reiki Nivel I – Shoden',
          subtitle: 'Iniciación y base de la práctica',
          description: 'El Nivel I es el primer contacto consciente con la energía Reiki. Está orientado al autotratamiento, al cuidado personal y a la integración del Reiki en la vida diaria.',
          learnTitle: 'En este nivel aprenderás:',
          learnList: [
            'a conectarte con la energía Reiki',
            'a aplicar el autotratamiento',
            'a transmitir Reiki a otros',
            'posiciones básicas de las manos',
            'a vivir prácticamente los principios de Reiki'
          ],
          availability: 'Disponible en presencia y online.'
        },

        grade2: {
          title: 'Reiki Nivel II – Okuden',
          subtitle: 'Profundización y enfoque',
          description: 'El Nivel II amplía la práctica y permite trabajar con mayor conciencia e intención. Se introduce el trabajo con los símbolos de Reiki y la práctica de Reiki a distancia.',
          contentsTitle: 'En este nivel se profundiza en:',
          contentsList: [
            'trabajo con los símbolos de Reiki',
            'Reiki a distancia',
            'acompañamiento de procesos y situaciones',
            'profundización de la propia práctica'
          ],
          availability: 'Disponible en presencia y online.'
        },

        grade3: {
          title: 'Reiki Nivel III – Shinpiden',
          subtitle: 'Integración y Madurez Interior',
          description: 'El Nivel III representa una etapa de integración profunda del Reiki como camino personal. Está orientado a personas que desean consolidar su práctica y profundizar en su proceso interior.',
          supportsTitle: 'Este nivel acompaña:',
          supportsList: [
            'la maduración de la propia práctica',
            'la coherencia entre vida y Reiki',
            'una comprensión más profunda del camino espiritual'
          ],
          availability: 'Disponible en presencia y online.'
        },

        mastery: {
          title: 'Maestría Reiki Usui Tibetano',
          description: 'La Maestría es un camino de responsabilidad y transmisión consciente. Está dirigida a personas que sienten el deseo de enseñar Reiki, dar iniciaciones y acompañar a otros conscientemente.',
          permission: 'Después de completar la Maestría, existe la autorización para dar formaciones de Reiki y emitir certificaciones en Reiki Usui Tibetano, en armonía con la tradición y su responsabilidad ética.',
          format: 'Formato según acuerdo individual.'
        },

        suitableForTitle: '¿Para quién es adecuada esta formación?',
        suitableForIntro: 'La formación está dirigida a:',
        suitableForList: [
          'personas que desean conocer Reiki',
          'personas que buscan una práctica consciente de autocuidado',
          'terapeutas que desean integrar Reiki en su trabajo',
          'personas con el deseo de transmitir Reiki más adelante'
        ],
        suitableForNote: 'No se requieren conocimientos previos.',

        invitationTitle: 'Invitación',
        invitationText: 'Si sientes que Reiki te llama, ya sea para tu desarrollo personal o para un camino profesional, estaré encantada de acompañarte en este camino.',
        invitationContact: 'Escríbeme para información sobre próximas fechas, formatos y disponibilidad.',
        invitationClosing: 'Espero conocerte.'
      },
      makrameeWorkshops: {
        title: 'Workshops - Espacios de exploración intuitiva',
        subtitle: 'Encuentros vivenciales para la escucha interna, el cuerpo y los procesos personales',
        intro: 'Los Espacios de exploración intuitiva son workshops vivenciales creados para acompañar procesos personales desde una mirada sensible, integradora y profundamente respetuosa.',
        description1: 'Son encuentros donde el cuerpo, la intuición y la conciencia se encuentran, dando lugar a experiencias que no buscan explicar ni corregir, sino sentir, explorar e integrar desde la vivencia directa.',
        description2: 'No se trata de aprender desde la mente, sino de permitir que la experiencia hable, creando las condiciones para que cada persona acceda a sus propias comprensiones.',
        approachTitle: 'Un acompañamiento integrativo',
        approachDesc: 'Mi forma de acompañar se apoya en una mirada integrativa que une Reiki, prácticas de presencia, recursos de la psicología femenina integrativa y prácticas ancestrales de trabajo simbólico y corporal.',
        approachDesc2: 'Esto implica crear un espacio donde el cuerpo, la emoción y la experiencia personal puedan ser escuchados sin prisa, sin juicio y sin exigencia de cambio inmediato.',
        approachDesc3: 'No trabajo desde el análisis ni desde el diagnóstico. Acompaño desde la escucha, el sostén y la comprensión de los procesos internos, respetando los tiempos y la sabiduría que cada persona ya porta.',
        approachDesc4: 'Cuando es adecuado, se integran palabras, preguntas o reflexiones que ayudan a dar sentido, aliviar la carga interna y acompañar el proceso con mayor claridad y amabilidad, siempre desde un lugar no invasivo.',
        workshopsTitle: '¿Cómo se desarrollan estos workshops?',
        workshopsDesc: 'Los encuentros incluyen propuestas corporales, creativas y simbólicas que permiten acceder al mundo interno de manera intuitiva, sin análisis ni interpretación.',
        workshopsDesc2: 'A través del cuerpo, el símbolo y la experiencia directa, se habilitan procesos de integración que surgen de forma natural cuando el espacio es seguro y está bien sostenido.',
        notForced: 'Nada se fuerza.',
        safePath: 'Cada persona recorre su propio camino dentro de un espacio cuidado, contenido y respetuoso.',
        focusTitle: 'Un enfoque sensible e integrador',
        focusSubtitle: 'El trabajo se orienta a:',
        focusList: [
          'favorecer la conexión con el cuerpo',
          'abrir espacios de escucha interna',
          'permitir que emerja la intuición',
          'facilitar comprensiones profundas sin juicio ni exigencia'
        ],
        invitationTitle: 'Estos workshops son una invitación a soltar el control, la autoexigencia y el rol de "tener que saber", para abrirse a una experiencia más libre, auténtica y presente.',
        forWhomTitle: '¿Para quiénes son estos espacios?',
        forWhomDesc: 'Estos encuentros están pensados para personas que sienten el llamado a:',
        forWhomList: [
          'explorar su mundo interno',
          'profundizar en su camino personal',
          'abrir nuevas miradas desde la experiencia',
          'nutrir su práctica desde un enfoque vivencial'
        ],
        noExperience: 'No se requiere experiencia previa.',
        onlyOpenness: 'Solo apertura, curiosidad y disposición a explorar.',
        finalInvitationTitle: '✨ Invitación',
        finalInvitation: 'Si sientes curiosidad por explorar desde un lugar respetuoso, sensible y profundo, estos workshops pueden ser una puerta de entrada.',
        finalInvitationCTA: 'Descubre los próximos encuentros y reserva tu lugar.',
        ctaPrimary: 'Reservar cita',
        ctaSecondary: 'Ver próximos workshops'
      }
    },
    contact: {
      badge: 'Contacto',
      title: '¿Listo para Tu ',
      titleHighlight: 'Viaje de Sanación?',
      description: 'Escríbeme para una conversación personal, o reserva directamente tu cita. Me encantará saber de ti.',
      phone: 'Teléfono',
      phoneDesc: 'No dudes en llamarme para una consulta personal',
      location: 'Ubicación',
      locationDesc: 'Visítame en mi consulta en Hannover',
      address: [
        'Moving Bones',
        'Fössestraße 77 L',
        '30451 Hannover'
      ],
      hours: 'Horarios de Atención',
      hoursDesc: 'Citas con cita previa',
      schedule: [
        'Lunes - Viernes: 9:00 - 18:00',
        'Sábado: 10:00 - 16:00',
        'Domingo: Con cita previa'
      ],
      bookAppointment: 'Reservar Cita',
      name: 'Nombre',
      namePlaceholder: 'Tu nombre completo',
      telephone: 'Teléfono',
      telephonePlaceholder: 'Tu número de teléfono',
      desiredTreatment: 'Tratamiento Deseado',
      treatmentOptions: [
        'Por favor selecciona...',
        'Tratamiento Reiki',
        'Masaje Bioenergético',
        'Terapia con Cristales',
        'Tratamiento Combinado',
        'Curso de Formación',
        'Taller de Macramé',
        'Consulta'
      ],
      message: 'Mensaje',
      messagePlaceholder: 'Describe tus deseos o preguntas...',
      sendInquiry: 'Enviar Consulta'
    },
    footer: {
      description: 'Tu socio de confianza para la sanación holística y el desarrollo espiritual en Hannover.',
      services: 'Servicios',
      servicesList: [
        'Tratamientos Reiki',
        'Masaje Bioenergético',
        'Terapia con Cristales',
        'Cursos de Formación',
        'Talleres de Macramé'
      ],
      contact: 'Contacto',
      copyright: '© 2024 Erika Natural Healing. Todos los derechos reservados.'
    },
    common: {
      backToServices: '← Volver a Servicios',
      backToWorkshops: '← Volver a Workshops'
    }
  }
};