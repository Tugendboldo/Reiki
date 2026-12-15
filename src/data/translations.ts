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
      subtitle: 'Ich bin Erika Yuliana Castro.',
      introParagraphs: [
        'Ich glaube an die Räume, in denen wir authentisch sein dürfen, uns gehört fühlen und neue Wege entdecken können, um uns selbst zu begegnen.',
        'Meine Art zu begleiten verbindet Feinfühligkeit und nahes Zuhören mit der Freude am Erkunden, an Kreativität und Respekt vor dem Rhythmus jedes Menschen.',
          ],
      introClosing: 'Diese sind die Wurzeln, die Erfahrungen und die Werte, die meine Arbeit tragen.',
      philosophyTitle: 'Meine Philosophie',
      philosophy: [
        'Meine Praxis hat ihre Wurzeln im Usui-Tibetischen Reiki und dem traditionellen japanischen Reiki und wird durch bewusste Bewegung und Kreativität bereichert.',
        'Ich glaube an eine Form des Wohlbefindens, die den Körper, die Feinfühligkeit und die individuellen Prozesse respektiert.',
        'Ein Weg der Präsenz und Selbst Erkundung, bei dem nichts erzwungen werden muss und jede Person in ihrem eigenen Tempo erkunden kann.'
      ],
      credentialsTitle: 'Meine Qualifikationen und Ausbildung',
      credentialBlocks: [
        { title: 'Usui-Tibetisches Reiki', text: 'Ich bin Reiki-Meisterin im Usui-Tibetischen Reiki und federiertes Mitglied der Federación Española de Reiki, mit der Ausbildung, um die verschiedenen Stufen zu unterrichten.' },
        { title: 'Ergänzende Ausbildung', text: 'Ich habe meinen Weg erweitert mit Gendai Reiki Ho, Integrativer Frauenpsychologie und alten Traditionen der Verbindung mit der Natur, Meditation und symbolischer Erkundung.' },
        { title: 'Mein Ansatz', text: 'Diese Kenntnisse bereichern meine Arbeit aus einer sensiblen, kreativen und integrativen Perspektive.' }
      ],
      principlesTitle: 'Was du bei mir erwarten kannst',
      principles: [
        { title: 'Präsenz und nahe Zuhören', text: 'Eine warme, ehrliche und respektvolle Begleitung, in der du frei bist, in deinem eigenen Tempo zu erkunden.' },
        { title: 'Freiheit zum Fühlen und Ausdrücken', text: 'Ein Raum für Stille, Bewegung und Kreativität – ohne Anforderungen und ohne die Notwendigkeit, es perfekt zu machen.' },
        { title: 'Engagement, Klarheit und Respekt', text: 'Eine Praxis, die sich ihrer Möglichkeiten und Grenzen bewusst ist, ohne Diagnosen oder Versprechen von Ergebnissen.' }
      ],
      vision: 'Für mich ist Reiki eine lebendige Praxis und ein Weg innerer Klarheit, getragen von Einfachheit, Ethik und Transparenz. Du begegnest ihm bei mir in Einzelsitzungen, Gruppenangeboten und Ausbildungen.',
      closing: 'Hast du eine Frage zu meiner Arbeit oder möchtest wissen, welcher Weg zu dir passt? Schreib mir – ich melde mich persönlich bei dir zurück.',
      ctaButton: 'Mit Erika sprechen'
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
        title: 'Monatliche Reiki-Kreise: eine lebendige Praxis in Gemeinschaft',
        intro: 'Reiki allein zu praktizieren ist ein wunderbarer Rückzugsort – aber in der Gruppe hat die Praxis eine ganz eigene Kraft. Einmal im Monat öffne ich diesen Raum – online und in Präsenz in Hannover – um den Alltag anzuhalten, gemeinsam zu atmen und die Erfahrung des Reiki in Einfachheit und Respekt lebendig zu halten.',
        agendaTitle: 'Was wir beim Treffen tun?',
        agendaItems: [
          'Ankommen und Loslassen – Kenyoku und Gassho',
          'Atmung und geführte Meditation – Kokyu-ho',
          'Gemeinsame Praxis – Reiki Mawashi / Gruppen-Auto-Reiki',
          'Abschluss und Austausch'
        ],
        whoForTitle: 'Für wen ist dieser Raum?',
        whoForItems: [
          'Für neugierige Menschen ohne Vorerfahrung, die Reiki kennenlernen und in Gemeinschaft üben möchten.',
          'Für Praktizierende jeden Levels, die ihre monatliche Praxis stärken, Erfahrungen austauschen und die Praxis nicht allein halten möchten.'
        ],
        detailsTitle: 'Praktische Details',
        details: [
          { label: 'Frequenz', value: 'Einmal im Monat (Termine werden im Kalender und per E-Mail angekündigt).' },
          { label: 'Dauer', value: 'Etwa 90 Minuten.' },
          { label: 'Modalität', value: 'Online live (Zoom) oder in Präsenz in Hannover (kleine Gruppe).' }
        ],
        ctaButton: 'Nächsten Termin erfragen und Platz reservieren →'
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
        hero: {
          badge: 'ERLEBNISWORKSHOPS · KREATIVITÄT, BEWEGUNG UND NATUR',
          title: 'Spielen. Im Körper ankommen. Die Erde ehren.',
          text: 'Ein Ort für alle, die spüren, dass sich das Leben auch im Tanzen, im Schaffen mit den Händen, im Erzählen von Geschichten und im Gehen zwischen Bäumen entdecken lässt.',
          smallLine: 'Online und in Präsenz in Hannover und Umgebung · Auf Spanisch und Deutsch',
          ctaEvents: 'Kommende Termine ansehen',
          ctaWaitlist: 'Auf die Warteliste'
        },
        pathsTitle: 'Drei Wege',
        paths: [
          { number: '01', title: 'Körper in Bewegung', modality: 'ONLINE UND PRÄSENZ', phrase: 'Was, wenn auch dein Körper etwas zu erzählen hätte?', text: 'Freier Tanz und bewusste Bewegung, ohne Choreografien.' },
          { number: '02', title: 'Intuitive Kunst, Symbole und Geschichten', modality: 'ONLINE UND PRÄSENZ', phrase: 'Schaffen, ohne es perfekt zu machen.', text: 'Collage, Schreiben und gestalterisches Arbeiten.' },
          { number: '03', title: 'Natur und Gemeinschaft', modality: 'PRÄSENZ IN HANNOVER', phrase: 'Die Erde begehen. Den Weg teilen.', text: 'Spaziergänge zwischen Bäumen, Geschichten und Gesten der Dankbarkeit.' }
        ],
        pathsClosing: 'Du musst nicht tanzen können, Kunst schaffen oder irgendeine spirituelle Tradition praktizieren. Nur Neugier mitbringen.',
        eventsTitle: 'Kommende Termine und Reservierung',
        eventsNote: 'Beispielhafte Termine und Preise – editierbar.',
        events: [
          { date: 'Samstag, 18. Januar', time: '16:00', modality: 'Präsenz in Hannover', language: 'Spanisch', duration: '2,5 Std.', price: '35 €', spots: 'Noch 5 Plätze', status: 'available' },
          { date: 'Samstag, 8. Februar', time: '16:00', modality: 'Online (Zoom)', language: 'Spanisch', duration: '2 Std.', price: '25 €', spots: 'Letzte Plätze', status: 'few' },
          { date: 'Samstag, 15. März', time: '11:00', modality: 'Präsenz in Hannover', language: 'Spanisch', duration: '2,5 Std.', price: '35 €', spots: 'Ausgebucht', status: 'soldout' }
        ],
        reserveButton: 'Platz reservieren',
        notifyButton: 'Benachrichtigen, falls ein Platz frei wird',
        paymentButton: 'Platz bezahlen',
        paymentNote: 'Dein Platz ist bestätigt, sobald die Zahlung eingegangen ist.',
        cancelPolicy: 'Stornierungsrichtlinie (editierbar): Du kannst bis 48 Stunden vor dem Treffen per E-Mail oder Telefon stornieren.',
        bookingTitle: 'Einzelsitzungen',
        bookingIntro: 'Buche deinen Termin mit Erika: Reiki, bioenergetische Massage oder ein 15-minütiges unverbindliches Erstgespräch.',
        bookingCalUrl: '',
        bookingSessions: ['Reiki', 'Bioenergetische Massage', '15-minütiges unverbindliches Gespräch'],
        form: { name: 'Name', namePlaceholder: 'Dein vollständiger Name', email: 'E-Mail-Adresse', emailPlaceholder: 'du@beispiel.de', event: 'Treffen', eventPlaceholder: 'Treffen auswählen...', language: 'Sprache', languageOptions: ['Spanisch', 'Deutsch'], message: 'Nachricht (optional)', messagePlaceholder: 'Möchtest du mir etwas erzählen?', privacy: 'Ich habe die', privacyLink: 'Datenschutzerklärung gelesen und akzeptiere sie', submit: 'Platz reservieren', success: '¡Gracias! Te escribo en 24 horas para confirmar tu lugar.' },
        waitlistTitle: 'Gehen, tanzen und schaffen wir gemeinsam?',
        waitlistText: 'Melde dich für die Liste an und erhalte die Termine 48 Stunden bevor die Reservierung öffnet.',
        waitlistForm: { name: 'Name', email: 'E-Mail-Adresse', interests: 'Interessen', interestOptions: ['Bewegung', 'Kunst', 'Natur', 'Reiki', 'Reiki-Ausbildung'], language: 'Sprache', languageOptions: ['ES', 'DE'], privacy: 'Ich habe die Datenschutzerklärung gelesen und akzeptiere sie.', submit: 'Ich will als Erste Bescheid wissen', smallPrint: 'Du erhältst nur Neuigkeiten zu den Treffen. Du kannst dich jederzeit abmelden.' },
        howTitle: 'Wie ich arbeite',
        howText: [
          'Die Räume der intuitiven Erforschung sind Erlebnistreffen, die persönliche Prozesse aus einer sensiblen, integrativen und respektvollen Sichtweise begleiten. Meine Begleitung vereint Reiki, Präsenzpraktiken, Ressourcen der integrativen Frauenpsychologie und traditionelle Praktiken der symbolischen und körperlichen Arbeit.',
          'Die Treffen beinhalten körperliche, kreative und symbolische Angebote, die einen intuitiven Zugang zur inneren Welt ermöglichen. Ich arbeite nicht aus der Analyse oder Diagnose heraus: Ich begleite aus dem Zuhören und dem Halt – und nichts wird erzwungen. Wo es angemessen ist, werden Worte oder Reflexionen integriert, die helfen, den Prozess mit Klarheit und Freundlichkeit zu begleiten.'
        ],
        faqTitle: 'Häufige Fragen',
        faqItems: [
          { question: 'In welcher Sprache finden die Treffen statt?', answer: 'Die Treffen werden auf Spanisch und Deutsch angeboten, je nach Gruppe und Format. Jedes Treffen gibt seine Sprache an.' },
          { question: 'Was soll ich mitbringen?', answer: 'Bequeme Kleidung zum Bewegen, Wasser und, wenn du magst, ein Notizbuch. Für Treffen in der Natur: passendes Schuhwerk und Kleidung nach Jahreszeit.' },
          { question: 'Kann ich stornieren?', answer: 'Ja. Du kannst bis 48 Stunden vor dem Treffen stornieren, und dein Platz wird für eine andere Person frei.' },
          { question: 'Sind das Therapien?', answer: 'Nein. Es sind Erlebnistreffen zur kreativen Exploration und sie ersetzen keine medizinische oder psychologische Betreuung.' }
        ],
        closingButton: 'Erika schreiben',
        floatingButton: 'Reservieren'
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
        { title: 'La práctica', text: 'Mi trabajo reúne la sencillez y la profundidad de las prácticas de Reiki tradicional japonés con el Reiki Usui Tibetano, el movimiento consciente y la exploración creativa.\n\nA través de la danza libre, la escritura, los relatos y la creación artística con imágenes y elementos simbólicos, te invito a descubrir nuevas formas de expresión, más allá de las palabras.\n\nUn espacio donde la quietud, el movimiento y la creatividad se encuentran, respetando siempre tu propio ritmo.' },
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
        { title: 'Formaciones de Reiki Usui', modality: 'Online y Presencial · Nivel I, II, III y Maestría', keyPhrases: ['Aprender Reiki es también comenzar un camino de autoconocimiento.'], paragraph1: 'Imagina tener una práctica a la que puedas volver siempre que necesites dedicarte un momento de atención, quietud y conexión contigo.', paragraph2: 'Desde el primer nivel hasta la Maestría, te acompaño a descubrir el Reiki Usui Tibetano —complementado con prácticas tradicionales japonesas—, integrar sus enseñanzas en tu vida cotidiana y desarrollar una práctica propia que también puedas compartir con otras personas.', link: 'Descubrir las formaciones' },
        { title: 'Sesiones individuales de Reiki', modality: 'Online y Presencial', keyPhrases: ['¿Y si por una vez no tuvieras que hacer nada más que dejarte cuidar?'], paragraph1: 'Imagina un momento sin prisas, sin obligaciones y sin nada que demostrar. Una experiencia de Reiki para descansar cómodamente, recibir atención y disfrutar de la quietud.', paragraph2: 'Un pequeño refugio en medio de la rutina, del que quizás salgas con una sensación de calma, ligereza y bienestar.', link: 'Descubrir la experiencia' },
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
      subtitle: 'Soy Erika Yuliana Castro.',
      introParagraphs: [
        'Creo en los espacios donde podemos ser auténticos, sentirnos escuchados y descubrir nuevas formas de conectar con nosotros mismos.',
        'Mi manera de acompañar une la sensibilidad y la escucha cercana con la alegría de explorar, la creatividad y el respeto por el ritmo de cada persona.',
        'Porque para mí, el bienestar también puede ser un camino de curiosidad, expresión y disfrute.'
      ],
      introClosing: 'Estas son las raíces, la experiencia y los valores que sostienen mi trabajo.',
      philosophyTitle: 'Mi filosofía',
      philosophy: [
        'Mi práctica tiene sus raíces en el Reiki Usui Tibetano y el Reiki tradicional japonés, y se enriquece con el movimiento consciente y la creatividad.',
        'Creo en una forma de bienestar que respeta el cuerpo, la sensibilidad y los procesos individuales.',
        'Un camino de presencia y autoconocimiento donde nada necesita forzarse y cada persona puede explorar a su propio ritmo.'
      ],
      credentialsTitle: 'Mis cualificaciones y formación',
      credentialBlocks: [
        { title: 'Reiki Usui Tibetano', text: 'Soy Maestra de Reiki Usui Tibetano y miembro federado de la Federación Española de Reiki, con formación para enseñar sus diferentes niveles.' },
        { title: 'Formación complementaria', text: 'He ampliado mi camino con Gendai Reiki Ho, Psicología Femenina Integrativa y prácticas ancestrales de conexión con la naturaleza, meditación y exploración simbólica.' },
        { title: 'Mi enfoque', text: 'Estos conocimientos enriquecen mi trabajo desde una mirada sensible, creativa e integradora.' }
      ],
      principlesTitle: 'Qué puedes esperar de mí',
      principles: [
        { title: 'Presencia y escucha cercana', text: 'Un acompañamiento cálido, honesto y respetuoso, donde puedes explorar a tu propio ritmo.' },
        { title: 'Libertad para sentir y expresarte', text: 'Un espacio para la quietud, el movimiento y la creatividad, sin exigencias ni necesidad de hacerlo perfecto.' },
        { title: 'Compromiso, claridad y respeto', text: 'Una práctica consciente de sus posibilidades y límites, sin diagnósticos ni promesas de resultados.' }
      ],
      vision: 'Para mí, el Reiki es una práctica viva y un camino de claridad interior, sostenido por la sencillez, la ética y la transparencia. Lo encuentras en mis sesiones individuales, espacios grupales y formaciones.',
      closing: '¿Tienes alguna pregunta sobre mi trabajo o quieres saber qué camino es el adecuado para ti? Escríbeme — te responderé personalmente.',
      ctaButton: 'Conversar con Erika'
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
        title: 'Círculos Mensuales de Reiki: una práctica viva en compañía',
        intro: 'Practicar Reiki a solas es un refugio maravilloso, pero practicarlo en grupo tiene una fuerza distinta. Una vez al mes abro este espacio —tanto online como presencial en Hannover— para detener la rutina, respirar juntos y mantener viva la experiencia del Reiki desde la sencillez y el respeto.',
        agendaTitle: '¿Qué hacemos durante el encuentro?',
        agendaItems: [
          'Llegar y soltar – Kenyoku y Gassho',
          'Respiración y meditación guiada – Kokyu-ho',
          'Práctica compartida – Reiki Mawashi / Auto-Reiki grupal',
          'Cierre e intercambio'
        ],
        whoForTitle: '¿Para quién es este espacio?',
        whoForItems: [
          'Para personas curiosas sin experiencia previa que desean conocer el Reiki y practicar en compañía.',
          'Para practicantes de cualquier nivel que quieren sostener su práctica mensual, intercambiar experiencias y no caminar solas en su camino.'
        ],
        detailsTitle: 'Detalles prácticos',
        details: [
          { label: 'Frecuencia', value: 'Una vez al mes (fechas anunciadas en el calendario y por correo).' },
          { label: 'Duración', value: '90 minutos aproximadamente.' },
          { label: 'Modalidad', value: 'Online en directo (Zoom) o presencial en Hannover (grupo reducido).' }
        ],
        ctaButton: 'Consultar próxima fecha y reservar mi lugar →'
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
        hero: {
          badge: 'TALLERES VIVENCIALES · CREATIVIDAD, MOVIMIENTO Y NATURALEZA',
          title: 'Jugar. Habitar el cuerpo. Honrar la Tierra.',
          text: 'Un lugar para quienes sienten que la vida también se descubre danzando, creando con las manos, compartiendo historias y caminando entre árboles.',
          smallLine: 'Online y presencial en Hannover y alrededores · En español y alemán',
          ctaEvents: 'Ver próximos encuentros',
          ctaWaitlist: 'Unirme a la lista de espera'
        },
        pathsTitle: 'Tres caminos',
        paths: [
          { number: '01', title: 'Cuerpo en movimiento', modality: 'ONLINE Y PRESENCIAL', phrase: '¿Y si tu cuerpo también tuviera algo que contar?', text: 'Danza libre y movimiento consciente, sin coreografías.' },
          { number: '02', title: 'Arte intuitivo, símbolos y relatos', modality: 'ONLINE Y PRESENCIAL', phrase: 'Crear sin hacerlo perfecto.', text: 'Collage, escritura y creación manual.' },
          { number: '03', title: 'Naturaleza y comunidad', modality: 'PRESENCIAL EN HANNOVER', phrase: 'Caminar la Tierra. Compartir el camino.', text: 'Paseos entre árboles, historias y gestos de gratitud.' }
        ],
        pathsClosing: 'No necesitas saber bailar, crear arte ni practicar ninguna tradición espiritual. Solo curiosidad.',
        eventsTitle: 'Próximos encuentros y reserva',
        eventsNote: 'Fechas y precios de ejemplo — editables.',
        events: [
          { date: 'Sábado 18 de enero', time: '16:00', modality: 'Presencial en Hannover', language: 'Español', duration: '2,5 h', price: '35 €', spots: 'Quedan 5 cupos', status: 'available' },
          { date: 'Sábado 8 de febrero', time: '16:00', modality: 'Online (Zoom)', language: 'Español', duration: '2 h', price: '25 €', spots: 'Últimos cupos', status: 'few' },
          { date: 'Sábado 15 de marzo', time: '11:00', modality: 'Presencial en Hannover', language: 'Español', duration: '2,5 h', price: '35 €', spots: 'Agotado', status: 'soldout' }
        ],
        reserveButton: 'Reservar mi lugar',
        notifyButton: 'Avisarme si se libera un lugar',
        paymentButton: 'Pagar mi lugar',
        paymentNote: 'Tu lugar queda confirmado cuando se recibe el pago.',
        cancelPolicy: 'Política de cancelación (editable): puedes cancelar hasta 48 horas antes del encuentro escribiéndonos por correo o teléfono.',
        bookingTitle: 'Sesiones individuales',
        bookingIntro: 'Reserva tu cita individual con Erika: Reiki, masaje bioenergético o una llamada de 15 minutos sin compromiso.',
        bookingCalUrl: '',
        bookingSessions: ['Reiki', 'Masaje bioenergético', 'Llamada de 15 minutos sin compromiso'],
        form: { name: 'Nombre', namePlaceholder: 'Tu nombre completo', email: 'Correo electrónico', emailPlaceholder: 'tu@correo.com', event: 'Encuentro', eventPlaceholder: 'Elige el encuentro...', language: 'Idioma', languageOptions: ['Español', 'Alemán'], message: 'Mensaje (opcional)', messagePlaceholder: '¿Algo que quieras contarme?', privacy: 'He leído y acepto la', privacyLink: 'Datenschutzerklärung', submit: 'Reservar mi lugar', success: '¡Gracias! Te escribo en 24 horas para confirmar tu lugar.' },
        waitlistTitle: '¿Caminamos, danzamos y creamos juntas?',
        waitlistText: 'Únete a la lista y recibe las fechas 48 horas antes de abrir las reservas.',
        waitlistForm: { name: 'Nombre', email: 'Correo electrónico', interests: 'Intereses', interestOptions: ['Movimiento', 'Arte', 'Naturaleza', 'Reiki', 'Formación de Reiki'], language: 'Idioma', languageOptions: ['ES', 'DE'], privacy: 'He leído y acepto la Datenschutzerklärung.', submit: 'Quiero ser la primera en saberlo', smallPrint: 'Solo recibirás novedades de los encuentros. Puedes darte de baja cuando quieras.' },
        howTitle: 'Cómo trabajo',
        howText: [
          'Los Espacios de exploración intuitiva son encuentros vivenciales para acompañar procesos personales desde una mirada sensible, integradora y respetuosa. Mi forma de acompañar une Reiki, prácticas de presencia, recursos de la psicología femenina integrativa y prácticas ancestrales de trabajo simbólico y corporal.',
          'Los encuentros incluyen propuestas corporales, creativas y simbólicas que permiten acceder al mundo interno de manera intuitiva. No trabajo desde el análisis ni el diagnóstico: acompaño desde la escucha y el sostén, y nada se fuerza. Cuando es adecuado, se integran palabras o reflexiones que ayudan a acompañar el proceso con claridad y amabilidad.'
        ],
        faqTitle: 'Preguntas frecuentes',
        faqItems: [
          { question: '¿En qué idioma son?', answer: 'Los encuentros se ofrecen en español y alemán, según el grupo y el formato. Cada encuentro indica su idioma.' },
          { question: '¿Qué debo llevar?', answer: 'Ropa cómoda para moverse, agua y, si te apetece, una libreta. Para los encuentros en la naturaleza: calzado adecuado y abrigo según la estación.' },
          { question: '¿Puedo cancelar?', answer: 'Sí. Puedes cancelar hasta 48 horas antes del encuentro y tu lugar queda libre para otra persona.' },
          { question: '¿Son terapia?', answer: 'No. Son encuentros vivenciales de exploración creativa y no sustituyen atención médica ni psicológica.' }
        ],
        closingButton: 'Escribirle a Erika',
        floatingButton: 'Reservar'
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