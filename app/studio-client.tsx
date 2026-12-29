"use client"

import type React from "react"

import { createContext, useContext, useState, useEffect, useRef, useCallback } from "react"
interface TeamMemberTranslation {
  name: {
    en: string;
    de: string;
    it: string;
  };
  specialty: {
    en: string;
    de: string;
    it: string;
  };
  bio: {
    en: string;
    de: string;
    it: string;
  };
  philosophy: {
    en: string;
    de: string;
    it: string;
  };
}

interface TeamMember {
  id: string;
  image: string;
  /** CSS object-position for circular crops (e.g. full-body photos) */
  imagePosition?: string;
  gradient: string;
  aura: string;
  expertise: string[];
  email: string;
  website?: string;
  instagram?: string;
  languages: string[];
  translations: TeamMemberTranslation;
}

// Define team members with their translations included
// This makes it easier to add/remove team members as all data is in one place
const teamMembers: TeamMember[] = [
  {
    id: "giulia",
    image: "/images/giulia.png",
    gradient: "from-[#B69724] to-[#D4B95C]",
    aura: "amber",
    expertise: ["Hatha Yoga Certified", "Health Insurance Recognized", "Prenatal Yoga"],
    email: "ginkgoyogaberlin@gmail.com",
    languages: ["English", "Italian", "German"],
    translations: {
      name: {
        en: "Giulia",
        de: "Giulia",
        it: "Giulia",
      },
      specialty: {
        en: "Mindful Yoga",
        de: "Achtsames Yoga",
        it: "Yoga Mindful",
      },
      bio: {
        en: "Yoga begins with something as simple as a breath—and from there, it becomes a practice of listening, feeling, and being present.\n\nIn each class, I invite you to explore the sensations, emotions, and thoughts that arise, observing them with kindness and without judgment (yes, even those random thoughts that pop up mid-headstand—like can't wait to get pizza later and a cold beer!).\n\nEvery session feels different because the energy and flow come from the group. I focus on how deep, mindful breathing helps us relax into stretches, find strength amid challenge, and develop equanimity—a calm, steady mind that stays balanced through life's ups and downs.\n\nRather than aiming for perfect shapes or performance, we practice meeting ourselves where we are—through awareness, not achievement. This calm attention becomes a natural path toward meditation—the quiet observer within.\n\nMy own path into yoga began through meditation and mindfulness. I discovered how powerful these practices were in bringing awareness and clarity into my life, and yoga felt like a natural step into this world—a way to access presence through movement.\n\nI've never quite seen myself as a \"teacher,\" but more as a fellow student—curious and always learning. Every class is a space for shared discovery, where we explore the body and mind together.\n\nThough I'm certified in Hatha Yoga (and recognized by health insurance providers), my teaching has been shaped by a wide range of influences—including vinyasa, ashtanga, yin, kundalini, and elements of dance. I enjoy creating classes where different forms can flow together naturally and intuitively.\n\nI also have experience in prenatal yoga.\n\nYou're welcome to come as you are and discover what your practice brings to you.",
        de: "Yoga beginnt mit etwas so Einfachem wie einem Atemzug—und von dort wird es zu einer Praxis des Zuhörens, Fühlens und Präsent-Seins.\n\nIn jeder Stunde lade ich dich ein, die Empfindungen, Emotionen und Gedanken zu erkunden, die aufkommen, sie mit Freundlichkeit und ohne Urteil zu beobachten (ja, sogar diese zufälligen Gedanken, die mitten im Kopfstand auftauchen—wie ich kann es kaum erwarten, später Pizza und ein kaltes Bier zu bekommen!).\n\nJede Stunde fühlt sich anders an, weil die Energie und der Fluss von der Gruppe kommen. Ich konzentriere mich darauf, wie tiefes, achtsames Atmen uns hilft, uns in Dehnungen zu entspannen, Kraft inmitten von Herausforderungen zu finden und Gleichmut zu entwickeln—einen ruhigen, stetigen Geist, der durch die Höhen und Tiefen des Lebens ausgeglichen bleibt.\n\nAnstatt perfekte Formen oder Leistung anzustreben, üben wir, uns dort zu begegnen, wo wir sind—durch Bewusstsein, nicht durch Leistung. Diese ruhige Aufmerksamkeit wird zu einem natürlichen Weg zur Meditation—dem stillen Beobachter in uns.\n\nMein eigener Weg zum Yoga begann durch Meditation und Achtsamkeit. Ich entdeckte, wie kraftvoll diese Praktiken waren, um Bewusstsein und Klarheit in mein Leben zu bringen, und Yoga fühlte sich wie ein natürlicher Schritt in diese Welt an—ein Weg, Präsenz durch Bewegung zu erreichen.\n\nIch habe mich nie ganz als \"Lehrerin\" gesehen, sondern eher als Mitstudentin—neugierig und immer lernend. Jede Stunde ist ein Raum für gemeinsame Entdeckung, wo wir Körper und Geist zusammen erkunden.\n\nObwohl ich in Hatha Yoga zertifiziert bin (und von Krankenkassen anerkannt), wurde mein Unterricht von einer Vielzahl von Einflüssen geprägt—einschließlich Vinyasa, Ashtanga, Yin, Kundalini und Elementen des Tanzes. Ich genieße es, Stunden zu kreieren, in denen verschiedene Formen natürlich und intuitiv zusammenfließen können.\n\nIch habe auch Erfahrung im Pränatal-Yoga.\n\nDu bist willkommen, so zu kommen, wie du bist, und zu entdecken, was deine Praxis dir bringt.",
        it: "Lo yoga inizia con qualcosa di semplice come un respiro—e da lì diventa una pratica di ascolto, sentire ed essere presenti.\n\nIn ogni lezione, ti invito a esplorare le sensazioni, le emozioni e i pensieri che sorgono, osservandoli con gentilezza e senza giudizio (sì, anche quei pensieri casuali che spuntano a metà verticale—come non vedo l'ora di mangiare pizza più tardi e una birra fredda!).\n\nOgni sessione si sente diversa perché l'energia e il flusso vengono dal gruppo. Mi concentro su come la respirazione profonda e consapevole ci aiuta a rilassarci negli allungamenti, trovare forza nelle sfide e sviluppare equanimità—una mente calma e stabile che rimane equilibrata attraverso gli alti e bassi della vita.\n\nPiuttosto che mirare a forme perfette o prestazioni, pratichiamo l'incontrarci dove siamo—attraverso la consapevolezza, non il risultato. Questa attenzione calma diventa un percorso naturale verso la meditazione—l'osservatore silenzioso dentro di noi.\n\nIl mio percorso nello yoga è iniziato attraverso la meditazione e la mindfulness. Ho scoperto quanto fossero potenti queste pratiche nel portare consapevolezza e chiarezza nella mia vita, e lo yoga si è sentito come un passo naturale in questo mondo—un modo per accedere alla presenza attraverso il movimento.\n\nNon mi sono mai vista come una \"insegnante\", ma più come una compagna di studi—curiosa e sempre in apprendimento. Ogni lezione è uno spazio per la scoperta condivisa, dove esploriamo il corpo e la mente insieme.\n\nAnche se sono certificata in Hatha Yoga (e riconosciuta dai fornitori di assicurazione sanitaria), il mio insegnamento è stato plasmato da una vasta gamma di influenze—inclusi vinyasa, ashtanga, yin, kundalini ed elementi di danza. Mi piace creare lezioni dove diverse forme possono fluire insieme naturalmente e intuitivamente.\n\nHo anche esperienza nello yoga prenatale.\n\nSei il benvenuto a venire come sei e scoprire cosa la tua pratica ti porta.",
      },
      philosophy: {
        en: "Rather than aiming for perfect shapes or performance, we practice meeting ourselves where we are—through awareness, not achievement. This calm attention becomes a natural path toward meditation—the quiet observer within.",
        de: "Anstatt perfekte Formen oder Leistung anzustreben, üben wir, uns dort zu begegnen, wo wir sind—durch Bewusstsein, nicht durch Leistung. Diese ruhige Aufmerksamkeit wird zu einem natürlichen Weg zur Meditation—dem stillen Beobachter in uns.",
        it: "Piuttosto che mirare a forme perfette o prestazioni, pratichiamo l'incontrarci dove siamo—attraverso la consapevolezza, non il risultato. Questa attenzione calma diventa un percorso naturale verso la meditazione—l'osservatore silenzioso dentro di noi.",
      },
    },
  },
  {
    id: "alica",
    image: "/images/alica.png",
    gradient: "from-[#B69724] to-[#D4B95C]",
    aura: "amber",
    expertise: ["Physiotherapist", "Yin Yoga", "Sound Healing", "Prenatal and Postnatal"],
    email: "ginkgoyogaberlin@gmail.com",
    languages: ["German", "English"],
    translations: {
      name: {
        en: "Alica",
        de: "Alica",
        it: "Alica",
      },
      specialty: {
        en: "Yoga & Sound",
        de: "Yoga & Klang",
        it: "Yoga & Suono",
      },
      bio: {
        en: "I am Alica – a yoga teacher and physiotherapist with a special focus on relaxation and mindfulness.\n\nFor me, yoga means creating a space where we can let go - physically and emotionally.\n\nIn my classes, I combine Yin Yoga with Tibetan singing bowls for deep relaxation.\n\nI also regularly offer workshops where I combine Yin Yoga with singing bowl massage. This is a very special experience where you can feel the vibrations of the bowls directly on your body.\n\nMy classes are calm, clear, and lovingly guided.",
        de: "Ich bin Alica – Yogalehrerin und Physiotherapeutin mit einem besonderen Fokus auf Entspannung und Achtsamkeit.\n\nYoga bedeutet für mich, einen Raum zu schaffen, in dem wir loslassen dürfen - körperlich und emotional.\n\nIn meinen Stunden verbinde ich Yin Yoga mit tibetischen Klangschalen für eine tiefgehende Entspannung.\n\nZudem biete ich regelmäßig Workshops an, in denen ich Yin Yoga mit Klangschalenmassage kombiniere. Das ist ein ganz besonderes Erlebnis, bei dem du die Vibrationen der Schalen direkt auf dem Körper spürst.\n\nMeine Stunden sind ruhig, klar und liebevoll begleitet.",
        it: "Sono Alica – insegnante di yoga e fisioterapista con un focus particolare su rilassamento e consapevolezza.\n\nPer me, lo yoga significa creare uno spazio in cui possiamo lasciar andare - fisicamente ed emotivamente.\n\nNelle mie lezioni, combino lo Yin Yoga con le campane tibetane per un rilassamento profondo.\n\nOffro anche regolarmente workshop in cui combino lo Yin Yoga con il massaggio con campane. Questa è un'esperienza molto speciale in cui puoi sentire le vibrazioni delle campane direttamente sul corpo.\n\nLe mie lezioni sono calme, chiare e amorevolmente guidate.",
      },
      philosophy: {
        en: "Yoga means creating a space where we can let go - physically and emotionally. My classes are calm, clear, and lovingly guided.",
        de: "Yoga bedeutet für mich, einen Raum zu schaffen, in dem wir loslassen dürfen - körperlich und emotional. Meine Stunden sind ruhig, klar und liebevoll begleitet.",
        it: "Per me, lo yoga significa creare uno spazio in cui possiamo lasciar andare - fisicamente ed emotivamente. Le mie lezioni sono calme, chiare e amorevolmente guidate.",
      },
    },
  },
  {
    id: "isa",
    image: "/images/isa.png",
    gradient: "from-[#B69724] to-[#D4B95C]",
    aura: "amber",
    expertise: ["Jivamukti Yoga (300h)", "Talia Sutra Influenced", "Dylan Werner Influenced", "Isha Yoga Influenced", "Hand-on-Assistenz"],
    email: "ginkgoyogaberlin@gmail.com",
    website: "https://yogacranioisa.com",
    languages: ["German", "English"],
    translations: {
      name: {
        en: "ISa",
        de: "ISa",
        it: "ISa",
      },
      specialty: {
        en: "Jivamukti Yoga",
        de: "Jivamukti Yoga",
        it: "Jivamukti Yoga",
      },
      bio: {
        en: "I am fascinated by the currents between the inner and the outer. Both consciously and unconsciously, we store every experience—LIFE, which flows through us like waves. We have the opportunity to become aware of this, to bring connections to light, and to create inner maps. This leads to unity—Yoga.\n\nMy yogic practices are meant to meet you where you are and guide you step by step, courageously into the depths. I want to explore the self in the outer with you and practice letting go, so that we can also live the vulnerable in us openly in the outer. This can be an adventurous journey where we reach sacred places that require our full attention. Only playfully, listening, breathing deeply, and with continuity do we reach these points.\n\nWe affirm all our problems, fears, and insecurities, for they are the adventures we learn to face gently, patiently, and consistently. They make us seekers and enable us to explore life deeply.\n\nJivamukti Classes\n\nI myself have so many questions about life, and there are several milestones that led me to practice Yoga as a \"space holder\" as well. One of these milestones is that I stumbled into a Jivamukti studio in 2012. This method opened important doors for me toward a self-determined, active, and healthy life—not only for me, but also for my environment. That's why I completed the 300h Jivamukti Yoga training in India with Sharon Gannon and Moritz Ulrich five years later.\n\nMy Jivamukti classes are dynamic and holistic. They consist of rhythmic, flowing, powerful, and stretching asana sequences. We will breathe and meditate while simultaneously engaging with the origins of yoga. The goal of the class is to enable intensive body experiences that lead us inward and invite us to connect with questions and insights about ourselves and life. During the class, I experience myself as part of the practicing group.\n\nAlternative Class Formats\n\nMy yoga is also shaped by Talia Sutra, Dylan Werner, and especially Isha Yoga. In my other classes, I deviate a bit from the Jivamukti method to bring a certain aspect more into focus. These classes are like mini-workshops or small routines.\n\nDuring the class, I offer considerate and supportive hand-on-assistance.",
        de: "Ich bin fasziniert von den Strömungen zwischen dem Inneren und dem Äußeren. Sowohl bewusst als auch unbewusst speichern wir jede Erfahrung – LEBEN, das wie Wellen durch uns fließt. Wir haben die Möglichkeit, uns dessen bewusst zu werden, Verbindungen zum Leuchten zu bringen und innere Landkarten zu erschaffen. Dies führt zur Einheit – Yoga.\n\nMeine yogischen Praktiken sollen dich dort abholen, wo du stehst, und dich Schritt für Schritt mutig in die Tiefe führen. Ich möchte mit euch das Selbst im Außen kennenlernen und Loslassen üben, um auch das Verletzliche in uns offen im Außen zu leben. Dies kann ein abenteuerlicher Ritt sein, bei dem wir zu heiligen Orten gelangen, die unsere volle Aufmerksamkeit erfordern. Nur spielerisch, lauschend, tief atmend und mit Kontinuität erreichen wir diese Punkte.\n\nAlle unsere Probleme, Ängste und Unsicherheiten bejahen wir, denn sie sind die Abenteuer, denen wir uns sanft, geduldig und beständig stellen lernen. Sie machen uns zu Suchenden und ermöglichen es uns, das Leben tief zu ergründen.\n\nJivamukti-Klassen\n\nIch selbst habe so viele Fragen ans Leben und es gibt einige Meilensteine, die mich dorthin führten, Yoga nun auch als \"Raumhaltende\" zu praktizieren. Einer dieser Meilensteine ist, dass ich 2012 in ein Jivamukti-Studio stolperte. Diese Methode öffnete mir wichtige Türen hin zu ein selbstbestimmten, aktiven und gesunden Leben - nicht nur für mich, sondern auch für mein Umfeld. Deshalb machte ich 5 Jahre später die 300h Jivamukti Yoga Ausbildung in Indien bei Sharon Gannon und Moritz Ulrich.\n\nMeine Jivamukti-Klassen sind dynamisch und ganzheitlich. Sie bestehen aus rhythmischen, fließenden, kraftvollen und dehnenden Asana-Sequenzen. Wir werden atmen und meditieren, während wir uns gleichzeitig mit den Ursprüngen des Yoga auseinandersetzen. Ziel der Klasse ist es, intensive Körpererfahrungen zu ermöglichen, die uns nach innen führen und dazu einladen, uns mit Fragen und Erkenntnissen über uns selbst und das Leben zu verbinden. Während der Klasse empfinde ich mich als Teil der praktizierenden Gruppe.\n\nAbweichende Klassenformate\n\nMein Yoga ist außerdem geprägt von Talia Sutra, Dylan Werner und ganz besonders von Isha Yoga. In meinen anderen Klassen weiche ich ein wenig von der Jivamukti-Methode ab, um einen bestimmten Aspekt stärker in den Fokus zu rücken. Diese Klassen sind wie Mini-Workshops oder kleine Routinen.\n\nWährend der Klasse biete ich rücksichtsvolle und unterstützende Hand-on-Assistenz an.",
        it: "Sono affascinata dalle correnti tra l'interno e l'esterno. Sia consapevolmente che inconsapevolmente, immagazziniamo ogni esperienza - la VITA, che fluisce attraverso di noi come onde. Abbiamo l'opportunità di diventarne consapevoli, di portare le connessioni alla luce e di creare mappe interiori. Questo porta all'unità - lo Yoga.\n\nLe mie pratiche yogiche sono pensate per incontrarti dove sei e guidarti passo dopo passo, coraggiosamente nelle profondità. Voglio esplorare il sé nell'esterno con te e praticare il lasciar andare, così che possiamo anche vivere il vulnerabile in noi apertamente nell'esterno. Questo può essere un viaggio avventuroso dove raggiungiamo luoghi sacri che richiedono la nostra piena attenzione. Solo giocosamente, ascoltando, respirando profondamente e con continuità raggiungiamo questi punti.\n\nAffermiamo tutti i nostri problemi, paure e insicurezze, perché sono le avventure che impariamo ad affrontare con dolcezza, pazienza e costanza. Ci rendono cercatori e ci permettono di esplorare la vita in profondità.\n\nClassi Jivamukti\n\nIo stessa ho così tante domande sulla vita, e ci sono diversi traguardi che mi hanno portato a praticare lo Yoga come \"detentore di spazio\" anche io. Uno di questi traguardi è che sono incappata in uno studio Jivamukti nel 2012. Questo metodo mi ha aperto porte importanti verso una vita autodeterminata, attiva e sana - non solo per me, ma anche per il mio ambiente. Ecco perché ho completato la formazione di 300h di Jivamukti Yoga in India con Sharon Gannon e Moritz Ulrich cinque anni dopo.\n\nLe mie classi Jivamukti sono dinamiche e olistiche. Consistono di sequenze di asana ritmiche, fluenti, potenti e allunganti. Respireremo e mediteremo mentre ci impegniamo simultaneamente con le origini dello yoga. L'obiettivo della classe è consentire esperienze corporee intensive che ci portano verso l'interno e ci invitano a connetterci con domande e intuizioni su noi stessi e la vita. Durante la classe, mi sento parte del gruppo praticante.\n\nFormati di Classe Alternativi\n\nIl mio yoga è anche plasmato da Talia Sutra, Dylan Werner e soprattutto Isha Yoga. Nelle mie altre classi, devio un po' dal metodo Jivamukti per portare un certo aspetto più in primo piano. Queste classi sono come mini-workshop o piccole routine.\n\nDurante la classe, offro assistenza manuale premurosa e di supporto.",
      },
      philosophy: {
        en: "I am fascinated by the currents between the inner and the outer. We have the opportunity to become aware of this, to bring connections to light, and to create inner maps. This leads to unity—Yoga. We affirm all our problems, fears, and insecurities, for they are the adventures we learn to face gently, patiently, and consistently.",
        de: "Ich bin fasziniert von den Strömungen zwischen dem Inneren und dem Äußeren. Wir haben die Möglichkeit, uns dessen bewusst zu werden, Verbindungen zum Leuchten zu bringen und innere Landkarten zu erschaffen. Dies führt zur Einheit – Yoga. Alle unsere Probleme, Ängste und Unsicherheiten bejahen wir, denn sie sind die Abenteuer, denen wir uns sanft, geduldig und beständig stellen lernen.",
        it: "Sono affascinata dalle correnti tra l'interno e l'esterno. Abbiamo l'opportunità di diventarne consapevoli, di portare le connessioni alla luce e di creare mappe interiori. Questo porta all'unità - lo Yoga. Affermiamo tutti i nostri problemi, paure e insicurezze, perché sono le avventure che impariamo ad affrontare con dolcezza, pazienza e costanza.",
      },
    },
  },
  {
    id: "silvia",
    image: "/images/silvia.png",
    gradient: "from-[#B69724] to-[#D4B95C]",
    aura: "amber",
    expertise: ["Hatha Yoga", "Iyengar Yoga", "Anusara Yoga", "Jivamukti Yoga", "Ashtanga Yoga", "Life Science Researcher"],
    email: "ginkgoyogaberlin@gmail.com",
    languages: ["English", "Portuguese"],
    translations: {
      name: {
        en: "Sílvia",
        de: "Sílvia",
        it: "Sílvia",
      },
      specialty: {
        en: "Hatha & Flow Yoga",
        de: "Hatha & Flow Yoga",
        it: "Hatha & Flow Yoga",
      },
      bio: {
        en: "I began my yoga journey fifteen years ago, practicing traditional Hatha yoga. Over the years, I explored various yoga traditions, Iyengar and Anusara for their precision and alignment, and Jivamukti and Ashtanga for their dynamic flow and devoted structure. Through mindful practice, I discovered how yoga softens the fluctuation of the mind and awakens awareness and compassion toward oneself and the others. Alongside my yoga practice, my path as a life science researcher has shaped a holistic perspective of the human body and mind, combining scientific insight with principles of the yoga tradition. In my classes, I combine dynamic flows with breath awareness and moments of stillness in asanas, inviting others to cultivate both mindful strength and inner calm.",
        de: "Ich begann meine Yoga-Reise vor fünfzehn Jahren mit traditionellem Hatha Yoga. Im Laufe der Jahre erkundete ich verschiedene Yoga-Traditionen: Iyengar und Anusara für ihre Präzision und Ausrichtung, sowie Jivamukti und Ashtanga für ihren dynamischen Flow und ihre hingebungsvolle Struktur. Durch achtsame Praxis entdeckte ich, wie Yoga die Schwankungen des Geistes mildert und Bewusstsein sowie Mitgefühl für sich selbst und andere erweckt. Neben meiner Yoga-Praxis hat mein Weg als Lebenswissenschaftlerin eine ganzheitliche Perspektive auf Körper und Geist geprägt, die wissenschaftliche Erkenntnisse mit Prinzipien der Yoga-Tradition verbindet. In meinen Klassen kombiniere ich dynamische Flows mit Atembewusstsein und Momenten der Stille in Asanas und lade andere ein, sowohl achtsame Stärke als auch innere Ruhe zu kultivieren.",
        it: "Ho iniziato il mio viaggio nello yoga quindici anni fa, praticando lo yoga Hatha tradizionale. Nel corso degli anni, ho esplorato varie tradizioni yoga: Iyengar e Anusara per la loro precisione e allineamento, e Jivamukti e Ashtanga per il loro flusso dinamico e la struttura devota. Attraverso la pratica consapevole, ho scoperto come lo yoga ammorbidisce le fluttuazioni della mente e risveglia la consapevolezza e la compassione verso se stessi e gli altri. Accanto alla mia pratica yoga, il mio percorso come ricercatrice nelle scienze della vita ha plasmato una prospettiva olistica del corpo e della mente umani, combinando intuizioni scientifiche con i principi della tradizione yoga. Nelle mie lezioni, combino flussi dinamici con la consapevolezza del respiro e momenti di quiete nelle asana, invitando gli altri a coltivare sia la forza consapevole che la calma interiore.",
      },
      philosophy: {
        en: "Through mindful practice, yoga softens the fluctuation of the mind and awakens awareness and compassion toward oneself and others. I combine dynamic flows with breath awareness and moments of stillness, inviting others to cultivate both mindful strength and inner calm.",
        de: "Durch achtsame Praxis mildert Yoga die Schwankungen des Geistes und erweckt Bewusstsein sowie Mitgefühl für sich selbst und andere. Ich kombiniere dynamische Flows mit Atembewusstsein und Momenten der Stille und lade andere ein, sowohl achtsame Stärke als auch innere Ruhe zu kultivieren.",
        it: "Attraverso la pratica consapevole, lo yoga ammorbidisce le fluttuazioni della mente e risveglia la consapevolezza e la compassione verso se stessi e gli altri. Combino flussi dinamici con la consapevolezza del respiro e momenti di quiete, invitando gli altri a coltivare sia la forza consapevole che la calma interiore.",
      },
    },
  },
  {
    id: "yulia",
    image: "/images/yulia.png",
    gradient: "from-[#B69724] to-[#D4B95C]",
    aura: "amber",
    expertise: ["Hatha Vinyasa Yoga", "Vinyasa Flow", "Yin Yoga", "Hands-on Assists", "Pranayama"],
    email: "ginkgoyogaberlin@gmail.com",
    languages: ["German", "English", "Russian", "Dutch", "French"],
    translations: {
      name: {
        en: "Yulia",
        de: "Yulia",
        it: "Yulia",
      },
      specialty: {
        en: "Hatha Vinyasa, Yin Yoga & Pranayama",
        de: "Hatha Vinyasa, Yin Yoga & Pranayama",
        it: "Hatha Vinyasa, Yin Yoga & Pranayama",
      },
      bio: {
        en: "My very first acquaintance with yoga took place when I was a 7-year-old girl discovering yellowish, hand-written notebooks of a distant relative with descriptions and drawings of yoga asanas. I vividly remember being fascinated by them and playfully trying them out.\n\nI reconnected with yoga at the age of 21 and since then have discovered a variety of teachings and styles, including Vinyasa, Hatha, Ashtanga and Yin Yoga. I have completed teacher trainings (300h) in Vinyasa and Yin Yoga.\n\nIn my own dynamic asana practice and in my teaching it aligns most with me to combine dynamic sequences with longer holds of asanas to give the body and the mind the necessary time to find and learn a good alignment.\n\nIn Yin practice I place a focus on deep relaxation, letting go and a re-calibration of the nervous system towards a calmer state.\n\nThroughout the past years, yoga has helped me not only to strengthen my physical health, but to achieve more mental balance, clarity and to establish a better connection with my inner self. Next to physical asana practice, pranayama and meditation are essential to me.",
        de: "Meine allererste Bekanntschaft mit Yoga fand statt, als ich ein 7-jähriges Mädchen war und gelbliche, handgeschriebene Notizbücher einer entfernten Verwandten mit Beschreibungen und Zeichnungen von Yoga-Asanas entdeckte. Ich erinnere mich lebhaft daran, wie fasziniert ich davon war und sie spielerisch ausprobierte.\n\nIch habe mich im Alter von 21 Jahren wieder mit Yoga verbunden und seitdem eine Vielzahl von Lehren und Stilen entdeckt, darunter Vinyasa, Hatha, Ashtanga und Yin Yoga. Ich habe Lehrerausbildungen (300h) in Vinyasa und Yin Yoga abgeschlossen.\n\nIn meiner eigenen dynamischen Asana-Praxis und in meinem Unterricht liegt es mir am meisten, dynamische Sequenzen mit längeren Haltezeiten von Asanas zu kombinieren, um Körper und Geist die notwendige Zeit zu geben, eine gute Ausrichtung zu finden und zu lernen.\n\nIn der Yin-Praxis lege ich den Fokus auf tiefe Entspannung, Loslassen und eine Neuausrichtung des Nervensystems hin zu einem ruhigeren Zustand.\n\nIn den vergangenen Jahren hat mir Yoga nicht nur geholfen, meine körperliche Gesundheit zu stärken, sondern auch mehr mentales Gleichgewicht und Klarheit zu erreichen und eine bessere Verbindung zu meinem inneren Selbst herzustellen. Neben der körperlichen Asana-Praxis sind Pranayama und Meditation für mich wesentlich.",
        it: "Il mio primo incontro con lo yoga è avvenuto quando ero una bambina di 7 anni e ho scoperto dei quaderni giallastri scritti a mano di una parente lontana con descrizioni e disegni di asana yoga. Ricordo vividamente di essere rimasta affascinata e di averle provate giocosamente.\n\nMi sono riconnessa con lo yoga all'età di 21 anni e da allora ho scoperto una varietà di insegnamenti e stili, tra cui Vinyasa, Hatha, Ashtanga e Yin Yoga. Ho completato formazioni per insegnanti (300h) in Vinyasa e Yin Yoga.\n\nNella mia pratica dinamica di asana e nel mio insegnamento, mi allinea meglio combinare sequenze dinamiche con mantenimenti più lunghi delle asana per dare al corpo e alla mente il tempo necessario per trovare e imparare un buon allineamento.\n\nNella pratica Yin pongo l'attenzione sul rilassamento profondo, sul lasciar andare e su una ri-calibrazione del sistema nervoso verso uno stato più calmo.\n\nNel corso degli anni passati, lo yoga mi ha aiutato non solo a rafforzare la mia salute fisica, ma anche a raggiungere più equilibrio mentale, chiarezza e a stabilire una migliore connessione con il mio sé interiore. Accanto alla pratica fisica delle asana, pranayama e meditazione sono essenziali per me.",
      },
      philosophy: {
        en: "I believe in the importance of giving students a solid foundation in their practice in terms of alignment, breath, bandhas and understanding of yoga in order to enable them to build their own healthy and sustainable yoga practice and path over time. I teach with clarity, mindfulness and attention to individual needs and am passionate about seeing people grow and learn.",
        de: "Ich glaube an die Bedeutung, den Schülern eine solide Grundlage in ihrer Praxis in Bezug auf Ausrichtung, Atem, Bandhas und Verständnis von Yoga zu geben, damit sie im Laufe der Zeit ihre eigene gesunde und nachhaltige Yoga-Praxis und ihren eigenen Weg aufbauen können. Ich unterrichte mit Klarheit, Achtsamkeit und Aufmerksamkeit für individuelle Bedürfnisse und bin leidenschaftlich daran interessiert, Menschen wachsen und lernen zu sehen.",
        it: "Credo nell'importanza di dare agli studenti una solida base nella loro pratica in termini di allineamento, respiro, bandha e comprensione dello yoga per consentire loro di costruire la propria pratica e il proprio percorso yoga sano e sostenibile nel tempo. Insegno con chiarezza, consapevolezza e attenzione alle esigenze individuali e sono appassionata nel vedere le persone crescere e imparare.",
      },
    },
  },
  {
    id: "kira",
    image: "/images/kira.png",
    gradient: "from-[#B69724] to-[#D4B95C]",
    aura: "amber",
    expertise: ["Hatha", "Vinyasa", "Kundalini", "Kaula Tantra"],
    email: "ginkgoyogaberlin@gmail.com",
    languages: ["German", "English", "Spanish"],
    translations: {
      name: {
        en: "Kira",
        de: "Kira",
        it: "Kira",
      },
      specialty: {
        en: "Hatha, Vinyasa & Kaula Tantra Yoga",
        de: "Hatha, Vinyasa & Kaula Tantra Yoga",
        it: "Hatha, Vinyasa & Kaula Tantra Yoga",
      },
      bio: {
        en: "Since 2020, yoga has been an important foundation for me, helping me to connect with myself, my surroundings and my fellow human beings and to be present. Whereas yoga used to be primarily a workout for me, today it is a spiritual practice that allows me to experience peace and relaxation in our fast-paced world, to anchor myself deeply in my body and to connect with my inner strength.\n\nAfter many years of practising Vinyasa, Hatha and Rocket Yoga, I completed two yoga trainings in Hatha, Vinyasa and Kundalini (200 hours) as well as Kaula Tantra Yoga (300 hours) in Colombia and Ecuador. In addition to my passion for powerful and playful flows, I discovered the beauty of slow, conscious practice. Kaula Tantra Yoga is like medicine for me. It is the first yoga practice that has truly relaxed me and put me in a state between waking and sleeping.",
        de: "Seit 2020 ist Yoga für mich eine wichtige Grundlage geworden, die mir hilft, mich mit mir selbst, meiner Umgebung und meinen Mitmenschen zu verbinden und präsent zu sein. Während Yoga für mich früher hauptsächlich ein Workout war, ist es heute eine spirituelle Praxis, die es mir ermöglicht, Frieden und Entspannung in unserer schnelllebigen Welt zu erfahren, mich tief in meinem Körper zu verankern und mich mit meiner inneren Stärke zu verbinden.\n\nNach vielen Jahren des Praktizierens von Vinyasa, Hatha und Rocket Yoga habe ich zwei Yoga-Ausbildungen in Hatha, Vinyasa und Kundalini (200 Stunden) sowie Kaula Tantra Yoga (300 Stunden) in Kolumbien und Ecuador abgeschlossen. Neben meiner Leidenschaft für kraftvolle und spielerische Flows habe ich die Schönheit langsamer, bewusster Praxis entdeckt. Kaula Tantra Yoga ist wie Medizin für mich. Es ist die erste Yoga-Praxis, die mich wirklich entspannt und mich in einen Zustand zwischen Wachen und Schlafen versetzt hat.",
        it: "Dal 2020, lo yoga è diventato una base importante per me, aiutandomi a connettermi con me stessa, il mio ambiente e i miei simili e ad essere presente. Mentre lo yoga era principalmente un allenamento per me, oggi è una pratica spirituale che mi permette di sperimentare pace e relax nel nostro mondo frenetico, di ancorarmi profondamente nel mio corpo e di connettermi con la mia forza interiore.\n\nDopo molti anni di pratica di Vinyasa, Hatha e Rocket Yoga, ho completato due formazioni yoga in Hatha, Vinyasa e Kundalini (200 ore) così come Kaula Tantra Yoga (300 ore) in Colombia ed Ecuador. Oltre alla mia passione per flussi potenti e giocosi, ho scoperto la bellezza della pratica lenta e consapevole. Kaula Tantra Yoga è come una medicina per me. È la prima pratica yoga che mi ha veramente rilassato e mi ha messo in uno stato tra veglia e sonno.",
      },
      philosophy: {
        en: "For me, yoga practice is a playful way of learning from each other, true to the motto: there is a teacher in each and every one of us. I teach holistic classes that incorporate elements of pranayama, meditation, yoga philosophy, dance and music. In my classes, I invite you to look within, flow with your breath and see your body as the temple that it is.",
        de: "Für mich ist die Yoga-Praxis eine spielerische Art, voneinander zu lernen, ganz nach dem Motto: In jedem von uns steckt ein Lehrer. Ich unterrichte ganzheitliche Klassen, die Elemente von Pranayama, Meditation, Yoga-Philosophie, Tanz und Musik einbeziehen. In meinen Klassen lade ich dich ein, nach innen zu schauen, mit deinem Atem zu fließen und deinen Körper als den Tempel zu sehen, der er ist.",
        it: "Per me, la pratica yoga è un modo giocoso di imparare gli uni dagli altri, fedele al motto: c'è un insegnante in ognuno di noi. Insegno classi olistiche che incorporano elementi di pranayama, meditazione, filosofia yoga, danza e musica. Nelle mie classi, ti invito a guardare dentro, fluire con il tuo respiro e vedere il tuo corpo come il tempio che è.",
      },
    },
  },
  {
    id: "katha",
    image: "/images/katha.png",
    gradient: "from-[#B69724] to-[#D4B95C]",
    aura: "amber",
    expertise: ["Pranayama", "Meditation", "Yin Yoga", "Yoga Nidra", "Mobility & Healthy Back", "500hrs RYT", "Reiki"],
    email: "ginkgoyogaberlin@gmail.com",
    languages: ["German", "English"],
    translations: {
      name: {
        en: "Katha",
        de: "Katha",
        it: "Katha",
      },
      specialty: {
        en: "Pranayama, Yin & Mind-Body",
        de: "Pranayama, Yin & Körper-Geist",
        it: "Pranayama, Yin & Mente-Corpo",
      },
      bio: {
        en: "My first memory with yoga was through a weekend course (paid by health insurance) with focus on minimalizing daily stress. I was 21 back then. The sense of ease and peace I experienced was unknown to my whole being.\n\nSince then I practiced sometimes more, sometimes less, until Covid hit. I had time to ask myself: What do I want more of to live a good & meaningful life? I remembered the feeling of the yoga weekend back then, and decided to do my first teacher training, followed directly by the second. During the trainings I realised the reciprocal relationship of being a teacher and student simultaneously.\n\nAt that same time my back pain started to get really intense and I was \"forced\" to focus on studying the Mind-Body connection even more in depth. I gained so much knowledge and expanded my range in areas of Qi Gong, Tapping, Breath, Mobility, Affirmations and Reiki. My lived experiences reflect my classes, and I feel honoured to share them.",
        de: "Meine erste Erinnerung an Yoga war ein Wochenendkurs (von der Krankenkasse bezahlt) mit Fokus auf die Reduzierung von Alltagsstress. Ich war damals 21. Das Gefühl von Leichtigkeit und Frieden, das ich erlebte, war meinem ganzen Wesen unbekannt.\n\nSeitdem habe ich mal mehr, mal weniger praktiziert, bis Covid kam. Ich hatte Zeit, mich zu fragen: Was brauche ich mehr, um ein gutes und sinnvolles Leben zu führen? Ich erinnerte mich an das Gefühl des Yoga-Wochenendes von damals und entschied mich für meine erste Lehrerausbildung, direkt gefolgt von der zweiten. Während der Ausbildungen erkannte ich die wechselseitige Beziehung, gleichzeitig Lehrerin und Schülerin zu sein.\n\nZu dieser Zeit wurde mein Rückenschmerz wirklich intensiv und ich war „gezwungen“, mich noch tiefer mit der Körper-Geist-Verbindung auseinanderzusetzen. Ich habe so viel Wissen gewonnen und meinen Horizont in den Bereichen Qi Gong, Tapping, Atem, Mobilität, Affirmationen und Reiki erweitert. Meine gelebten Erfahrungen spiegeln sich in meinen Klassen wider, und ich fühle mich geehrt, sie zu teilen.",
        it: "Il mio primo ricordo dello yoga è stato un corso weekend (pagato dall'assicurazione sanitaria) con focus sulla riduzione dello stress quotidiano. Avevo 21 anni. La sensazione di leggerezza e pace che ho provato era sconosciuta al mio intero essere.\n\nDa allora ho praticato a volte di più, a volte di meno, fino al Covid. Ho avuto tempo di chiedermi: Di cosa ho bisogno di più per vivere una vita buona e significativa? Mi sono ricordata della sensazione del weekend di yoga di allora e ho deciso di fare la mia prima formazione per insegnanti, seguita direttamente dalla seconda. Durante le formazioni ho capito la relazione reciproca dell'essere contemporaneamente insegnante e studente.\n\nIn quel periodo il mio mal di schiena è diventato davvero intenso e sono stata \"costretta\" a concentrarmi ancora più approfonditamente sullo studio della connessione mente-corpo. Ho acquisito così tante conoscenze e ho ampliato la mia gamma nelle aree di Qi Gong, Tapping, Respiro, Mobilità, Affermazioni e Reiki. Le mie esperienze vissute si riflettono nelle mie lezioni, e mi sento onorata di condividerle.",
      },
      philosophy: {
        en: "Carving out time to intentionally be with all parts of the self. To listen, to give grace to arriving thoughts, and to start asking the body: What can I do for you? I'm here, I'm listening. Being a team with the body rather than pushing through with the mind. Mind-Body connection is essential for a good life, and yoga is a great catalyst to support this union.",
        de: "Sich bewusst Zeit nehmen, um mit allen Teilen des Selbst zu sein. Zuzuhören, ankommenden Gedanken Gnade zu schenken und den Körper zu fragen: Was kann ich für dich tun? Ich bin hier, ich höre zu. Mit dem Körper ein Team zu sein, anstatt mit dem Verstand durchzupushen. Die Körper-Geist-Verbindung ist wesentlich für ein gutes Leben, und Yoga ist ein großartiger Katalysator, um diese Verbindung zu unterstützen.",
        it: "Ritagliarsi tempo per essere intenzionalmente con tutte le parti di sé. Ascoltare, dare grazia ai pensieri che arrivano e iniziare a chiedere al corpo: Cosa posso fare per te? Sono qui, sto ascoltando. Essere una squadra con il corpo piuttosto che spingere con la mente. La connessione mente-corpo è essenziale per una buona vita, e lo yoga è un grande catalizzatore per sostenere questa unione.",
      },
    },
  },
  {
    id: "laura",
    image: "/images/laura.png",
    gradient: "from-[#B69724] to-[#D4B95C]",
    aura: "amber",
    expertise: [
      "Ashtanga & Vinyasa Teacher Training (2021)",
      "Vinyasa & Yin Teacher Training (2025)",
      "Breathwork & Themed Classes",
      "Hands-on Adjustments",
    ],
    email: "ginkgoyogaberlin@gmail.com",
    languages: ["German", "English"],
    translations: {
      name: {
        en: "Laura",
        de: "Laura",
        it: "Laura",
      },
      specialty: {
        en: "Vinyasa & Yin Yoga",
        de: "Vinyasa & Yin Yoga",
        it: "Vinyasa & Yin Yoga",
      },
      bio: {
        en: "Nearly 15 years ago I started yoga in need of something to relax myself. Back then I couldn't imagine that yoga is a whole universe with unlimited content to discover. Whereas my first teacher training in Ashtanga and Vinyasa 2021 was about alignment and adjustment, during the second education in Vinyasa and Yin 2025 I had the chance to focus more on spiritual and philosophical aspects, as well as breathwork. Both trainings complement each other.\n\nFor me, Yoga is not only a source of energy but also a pause from daily life and an anchor when life gets stormy. I strive to give my students a similar experience. My own practice is teaching me mindfulness, patience and the incredible impact of breath. I deepened that knowledge in several workshops.\n\nI have a passion for creating energizing and mobilising Vinyasa flows as well as grounding and relaxing Yin classes often following a special theme.\n\nMy classes are inclusive: whether you're experienced or consider yourself as a beginner and curious of trying something new, you're very welcome.\n\nI'm looking forward to seeing you on the mat.",
        de: "Vor fast 15 Jahren habe ich mit Yoga begonnen, weil ich etwas suchte, um mich zu entspannen. Damals konnte ich mir nicht vorstellen, dass Yoga ein ganzes Universum mit unendlich viel zu Entdeckendem ist. Während meine erste Lehrer*innenausbildung in Ashtanga und Vinyasa 2021 Ausrichtung und Assistenzen in den Mittelpunkt stellte, konnte ich mich in der zweiten Ausbildung in Vinyasa und Yin 2025 stärker auf spirituelle und philosophische Aspekte sowie Atemarbeit konzentrieren. Beide Ausbildungen ergänzen einander.\n\nFür mich ist Yoga nicht nur eine Quelle von Energie, sondern auch eine Pause vom Alltag und ein Anker, wenn das Leben stürmisch wird. Ich möchte meinen Schüler*innen ein ähnliches Erlebnis ermöglichen. Meine eigene Praxis lehrt mich Achtsamkeit, Geduld und die unglaubliche Wirkung des Atems. Dieses Wissen habe ich in mehreren Workshops vertieft.\n\nIch liebe es, belebende und mobilisierende Vinyasa-Flows ebenso zu gestalten wie erdende und entspannende Yin-Stunden, oft mit einem besonderen Thema.\n\nMeine Stunden sind inklusiv: Ob du erfahren bist oder dich als Anfänger*in siehst und neugierig auf Neues bist – du bist herzlich willkommen.\n\nIch freue mich darauf, dich auf der Matte zu sehen.",
        it: "Quasi 15 anni fa ho iniziato lo yoga perché avevo bisogno di qualcosa per rilassarmi. Allora non riuscivo a immaginare che lo yoga fosse un universo intero con contenuti illimitati da scoprire. Mentre la mia prima formazione insegnanti in Ashtanga e Vinyasa nel 2021 riguardava allineamento e assistenze, durante la seconda formazione in Vinyasa e Yin nel 2025 ho potuto concentrarmi di più su aspetti spirituali e filosofici, oltre che sul lavoro del respiro. Le due formazioni si completano a vicenda.\n\nPer me lo yoga non è solo una fonte di energia, ma anche una pausa dalla vita quotidiana e un'ancora quando la vita si fa tempestosa. Cerco di offrire alle mie allieve e ai miei allievi un'esperienza simile. La mia pratica personale mi insegna consapevolezza, pazienza e l'incredibile impatto del respiro. Ho approfondito queste conoscenze in diversi workshop.\n\nHo una passione per creare flussi Vinyasa energizzanti e mobilizzanti, così come lezioni Yin radicanti e rilassanti, spesso seguendo un tema speciale.\n\nLe mie lezioni sono inclusive: che tu sia esperta/o o ti consideri principiante e curioso/a di provare qualcosa di nuovo, sei molto benvenuto/a.\n\nNon vedo l'ora di vederti sul tappetino.",
      },
      philosophy: {
        en: "Clear guidance, safe alignment and beneficial hands-on adjustment are important to me and therefore core elements of my teaching. I value the uniqueness of each body.",
        de: "Klare Anleitung, sichere Ausrichtung und wohltuende hands-on Assistenzen sind mir wichtig und gehören deshalb zu den Kernstücken meines Unterrichts. Ich schätze die Einzigartigkeit jedes Körpers.",
        it: "Una guida chiara, un allineamento sicuro e assistenze manuali benefiche sono importanti per me e sono quindi elementi centrali del mio insegnamento. Apprezzo l'unicità di ogni corpo.",
      },
    },
  },
  {
    id: "valentina",
    image: "/images/valentina.png",
    gradient: "from-[#B69724] to-[#D4B95C]",
    aura: "amber",
    expertise: ["Ashtanga Open & Vinyasa Certified"],
    email: "ginkgoyogaberlin@gmail.com",
    languages: ["English", "German", "Spanish"],
    translations: {
      name: {
        en: "Valentina",
        de: "Valentina",
        it: "Valentina",
      },
      specialty: {
        en: "Ashtanga Open & Vinyasa",
        de: "Ashtanga Open & Vinyasa",
        it: "Ashtanga Open & Vinyasa",
      },
      bio: {
        en: "Yoga has been part of my life for over ten years, through phases of closeness, distance, return, and change. Over time, the practice taught me the value of staying with things long enough for them to unfold. Through breath, repetition, sensation, and sustained practice, I became interested in forms of learning that emerge through experience itself.\n\nI'm currently beginning my path as a yoga teacher, while bringing a long-term personal practice grounded in curiosity, reflection, and a desire to engage with yoga beyond the physical practice alone.\n\nIn my classes, I connect physical practice with the more subtle dimensions of yoga, including pranayama, meditation, and the ethical foundations of the practice. I value repetition deeply because repetition creates the possibility for awareness and integration, especially on a bodily level. Returning to the same movements, sensations, and patterns over time can sharpen our awareness of how we respond to challenge, resistance, or unfamiliar experiences. For me, practice is not about immediately overcoming those moments, but about learning to stay with them a little longer, with curiosity, care, and kindness toward ourselves.\n\nAt the same time, it is important to me to approach yoga with awareness of the cultural, historical, and philosophical contexts it emerges from, while remaining open to critical reflection around tradition, exclusion, and power structures within the yoga world. I try to hold a practice that is both respectful and questioning — one that honors yoga's roots without turning them into rigid dogma.\n\nMy classes are structured, breath-led, and grounded in repetition, while still leaving room for each person's individual experience within the practice. I value precision and consistency, while trying to create spaces that feel warm, accessible, and grounded.",
        de: "Yoga begleitet mich seit über zehn Jahren – durch Phasen der Nähe, der Distanz, der Rückkehr und des Wandels. Mit der Zeit hat mir die Praxis gezeigt, wie wertvoll es ist, bei Dingen zu bleiben, bis sie sich entfalten. Durch Atem, Wiederholung, Empfindung und eine kontinuierliche Praxis bin ich an Lernformen interessiert geworden, die durch Erfahrung selbst entstehen.\n\nIch beginne gerade meinen Weg als Yogalehrerin und bringe eine langjährige persönliche Praxis mit, die von Neugier, Reflexion und dem Wunsch geprägt ist, Yoga über die körperliche Praxis hinaus zu erforschen.\n\nIn meinen Klassen verbinde ich körperliche Praxis mit den feineren Dimensionen des Yoga, einschließlich Pranayama, Meditation und den ethischen Grundlagen der Praxis. Wiederholung ist mir besonders wichtig, weil sie Raum für Bewusstsein und Integration schafft – besonders auf körperlicher Ebene. Immer wieder zu denselben Bewegungen, Empfindungen und Mustern zurückzukehren, kann unser Bewusstsein dafür schärfen, wie wir auf Herausforderung, Widerstand oder Unbekanntes reagieren. Für mich geht es in der Praxis nicht darum, solche Momente sofort zu überwinden, sondern darum, ein wenig länger bei ihnen zu bleiben – mit Neugier, Fürsorge und Freundlichkeit uns selbst gegenüber.\n\nGleichzeitig ist es mir wichtig, Yoga mit Bewusstsein für die kulturellen, historischen und philosophischen Zusammenhänge zu begegnen, aus denen es entstanden ist, und offen für kritische Reflexion über Tradition, Ausgrenzung und Machtstrukturen in der Yoga-Welt zu bleiben. Ich versuche, eine Praxis zu halten, die sowohl respektvoll als auch hinterfragend ist – eine, die die Wurzeln des Yoga ehrt, ohne sie in starre Dogmen zu verwandeln.\n\nMeine Klassen sind strukturiert, atemgeführt und in Wiederholung verankert, lassen aber dennoch Raum für die individuelle Erfahrung jeder Person in der Praxis. Mir sind Präzision und Beständigkeit wichtig, und ich versuche, Räume zu schaffen, die sich warm, zugänglich und geerdet anfühlen.",
        it: "Lo yoga fa parte della mia vita da oltre dieci anni, attraverso fasi di vicinanza, distanza, ritorno e cambiamento. Con il tempo, la pratica mi ha insegnato il valore di restare con le cose abbastanza a lungo da lasciarle dispiegarsi. Attraverso il respiro, la ripetizione, la sensazione e una pratica sostenuta, mi sono interessata a forme di apprendimento che emergono attraverso l'esperienza stessa.\n\nSto iniziando il mio percorso come insegnante di yoga, portando con me una pratica personale di lunga data fondata sulla curiosità, la riflessione e il desiderio di esplorare lo yoga oltre la sola pratica fisica.\n\nNelle mie lezioni collego la pratica fisica con le dimensioni più sottili dello yoga, inclusi pranayama, meditazione e le fondamenta etiche della pratica. Valuto profondamente la ripetizione perché crea la possibilità di consapevolezza e integrazione, soprattutto a livello corporeo. Tornare agli stessi movimenti, sensazioni e schemi nel tempo può affinare la nostra consapevolezza di come rispondiamo alla sfida, alla resistenza o all'inesperienza. Per me, la pratica non consiste nel superare subito quei momenti, ma nell'imparare a restare con loro un po' più a lungo, con curiosità, cura e gentilezza verso noi stessi.\n\nAllo stesso tempo, per me è importante avvicinarmi allo yoga con consapevolezza dei contesti culturali, storici e filosofici da cui emerge, restando aperta a una riflessione critica su tradizione, esclusione e strutture di potere nel mondo dello yoga. Cerco di sostenere una pratica che sia insieme rispettosa e interrogativa — che onori le radici dello yoga senza trasformarle in dogma rigido.\n\nLe mie lezioni sono strutturate, guidate dal respiro e radicate nella ripetizione, lasciando comunque spazio all'esperienza individuale di ogni persona nella pratica. Apprezzo precisione e coerenza, cercando di creare spazi che si sentano caldi, accessibili e radicati.",
      },
      philosophy: {
        en: "I see yoga as a practice that can cultivate presence, care, and connection — both individually and collectively. My intention is to create spaces that feel grounded, inclusive, and respectful, while approaching practice with curiosity, consistency, and attention to the body as a place of lived experience.",
        de: "Ich sehe Yoga als eine Praxis, die Präsenz, Fürsorge und Verbindung kultivieren kann – sowohl individuell als auch gemeinschaftlich. Meine Absicht ist es, Räume zu schaffen, die sich geerdet, inklusiv und respektvoll anfühlen, während ich die Praxis mit Neugier, Beständigkeit und Aufmerksamkeit für den Körper als Ort gelebter Erfahrung angehe.",
        it: "Vedo lo yoga come una pratica che può coltivare presenza, cura e connessione — sia individualmente che collettivamente. La mia intenzione è creare spazi che si sentano radicati, inclusivi e rispettosi, avvicinandomi alla pratica con curiosità, coerenza e attenzione al corpo come luogo di esperienza vissuta.",
      },
    },
  },
  {
    id: "ben",
    image: "/images/ben.png",
    gradient: "from-[#B69724] to-[#D4B95C]",
    aura: "amber",
    expertise: ["540h Hatha Yoga Teacher Training", "120h Yin Yoga"],
    email: "ginkgoyogaberlin@gmail.com",
    instagram: "https://www.instagram.com/innerlandscape_yoga",
    languages: ["German"],
    translations: {
      name: {
        en: "Ben",
        de: "Ben",
        it: "Ben",
      },
      specialty: {
        en: "Hatha & Yin Yoga",
        de: "Hatha & Yin Yoga",
        it: "Hatha & Yin Yoga",
      },
      bio: {
        en: "What excites me most about yoga is cultivating a beginner's mind—approaching something as if for the very first time—while reconnecting with our inner nature. Through my own yoga journey, I have learned how important the balance between focus and relaxation is, and the essential role of the breath in connecting these two qualities. The breath guides us safely through our practice and helps us stay present. I invite you to explore your personal practice and inner landscape with me. In this process, deeply held tension and emotions may gently release, creating space for greater ease, awareness, and connection.\n\nTraining\n\n540-hour Hatha Yoga Teacher Training & 120-hour Yin Yoga. I have been teaching for 2 years.",
        de: "In den Anfängergeist einzutauchen, etwas wie zum ersten Mal von neuem zu betrachten, und gleichzeitig die Verbindung mit unserer inneren Natur wiederherzustellen, ist was mich am Yoga am meisten begeistert. Auf meinem Yogaweg lernte ich, wie wichtig das Gleichgewicht zwischen Fokus und Entspannung ist, und welche Rolle der Atem spielt, der beide Aspekte verbindet und uns sicher durch die Praxis trägt. Ich lade euch ein, mit mir eure persönliche Praxis und euren inneren Raum zu erkunden, wobei sich tiefliegende Verspannungen und Emotionen lösen dürfen.\n\nAusbildung\n\n540h Hatha Yogalehrer Ausbildung & 120h Yin Yoga und unterrichte seit 2 Jahren.",
        it: "Ciò che mi entusiasma di più dello yoga è coltivare una mente da principiante—avvicinarsi a qualcosa come se fosse la prima volta—riconnettendosi al contempo con la nostra natura interiore. Attraverso il mio percorso yogico, ho imparato quanto sia importante l'equilibrio tra concentrazione e rilassamento, e il ruolo essenziale del respiro nel collegare queste due qualità. Il respiro ci guida in sicurezza attraverso la pratica e ci aiuta a rimanere presenti. Vi invito a esplorare con me la vostra pratica personale e il vostro paesaggio interiore. In questo processo, tensioni ed emozioni profondamente radicate possono dolcemente sciogliersi, creando spazio per maggiore leggerezza, consapevolezza e connessione.\n\nFormazione\n\nFormazione da insegnante di Hatha Yoga di 540 ore & Yin Yoga di 120 ore. Insegno da 2 anni.",
      },
      philosophy: {
        en: "I invite you to explore your personal practice and inner landscape with me. In this process, deeply held tension and emotions may gently release, creating space for greater ease, awareness, and connection.",
        de: "Ich lade euch ein, mit mir eure persönliche Praxis und euren inneren Raum zu erkunden, wobei sich tiefliegende Verspannungen und Emotionen lösen dürfen und Raum für mehr Leichtigkeit, Bewusstsein und Verbindung entsteht.",
        it: "Vi invito a esplorare con me la vostra pratica personale e il vostro paesaggio interiore. In questo processo, tensioni ed emozioni profondamente radicate possono dolcemente sciogliersi, creando spazio per maggiore leggerezza, consapevolezza e connessione.",
      },
    },
  },
  {
    id: "lucija",
    image: "/images/lucija.png",
    gradient: "from-[#B69724] to-[#D4B95C]",
    aura: "amber",
    expertise: ["Hatha Yoga", "Vinyasa Yoga", "Yin Yoga", "Trauma-Informed Yoga", "Sound Healing (Tibetan & Crystal Bowls)", "Somatic Movement"],
    email: "ginkgoyogaberlin@gmail.com",
    languages: ["English", "Croatian"],
    translations: {
      name: {
        en: "Lucija",
        de: "Lucija",
        it: "Lucija",
      },
      specialty: {
        en: "Hatha, Vinyasa & Yin Yoga",
        de: "Hatha, Vinyasa & Yin Yoga",
        it: "Hatha, Vinyasa & Yin Yoga",
      },
      bio: {
        en: "For me, yoga is a holistic way of relating to ourselves and to life — a practice of presence, awareness, discipline, and compassion. In a quiet yet profound way, it has invited me into a deeper relationship with myself and continues to offer a space for curiosity, reflection, and growth.\n\nMy path into yoga began years ago in Zagreb, when a yoga studio opened near my contemporary dance studio. Curious to explore another way of moving and experiencing the body, I stepped into my first yoga class and never really left. I continue to explore different yoga traditions alongside somatic and mind-body approaches, allowing each to deepen my understanding of movement and embodiment.\n\nMy first Yoga Teacher Training was in Hatha and Vinyasa yoga, in 2019 in Rishikesh, India. The following year I did a Yin Yoga Teacher Training with Atmajyoti Yoga in Stockholm. I also trained in trauma-informed yoga through Warrior Yoga Network, where I volunteered in Sweden, supporting people through accessible and inclusive yoga. My teaching is shaped by these experiences, together with my background in contemporary dance and influences from Body-Mind Centering®, the Alexander Technique, Klein Technique, and Feldenkrais. More recently, I have deepened my practice through the study of sound, working with Tibetan and crystal singing bowls.\n\nIn my classes, I aim to create a welcoming space where people feel invited to listen inward, breathe with awareness, learn, explore, play. I believe every class is a shared exploration, where we discover what feels supportive and authentic for ourselves while honouring the wisdom and traditions that yoga comes from and carries. Ultimately, I see yoga as a practice of cultivating a curious and compassionate relationship with ourselves and, through that, with one another — one breath, one movement at a time.",
        de: "Für mich ist Yoga eine ganzheitliche Art, mit uns selbst und mit dem Leben umzugehen — eine Praxis der Präsenz, des Bewusstseins, der Disziplin und des Mitgefühls. Auf eine stille, aber tiefgreifende Weise hat er mich in eine tiefere Beziehung zu mir selbst eingeladen und bietet weiterhin einen Raum für Neugier, Reflexion und Wachstum.\n\nMein Weg zum Yoga begann vor Jahren in Zagreb, als in der Nähe meines zeitgenössischen Tanzstudios ein Yoga-Studio eröffnete. Neugierig, eine andere Art des Bewegens und des Erlebens des Körpers zu erkunden, besuchte ich meine erste Yogastunde — und bin eigentlich nie wieder gegangen. Ich erforsche weiterhin verschiedene Yoga-Traditionen neben somatischen und Körper-Geist-Ansätzen, wobei jeder mein Verständnis von Bewegung und Verkörperung vertieft.\n\nMeine erste Yogalehrerausbildung war in Hatha und Vinyasa Yoga, 2019 in Rishikesh, Indien. Im darauffolgenden Jahr absolvierte ich eine Yin Yoga Lehrerausbildung bei Atmajyoti Yoga in Stockholm. Außerdem habe ich mich durch das Warrior Yoga Network in traumasensitivem Yoga ausgebildet, wo ich in Schweden ehrenamtlich tätig war und Menschen durch zugängliches und inklusives Yoga unterstützte. Mein Unterricht wird durch diese Erfahrungen geprägt, zusammen mit meinem Hintergrund im zeitgenössischen Tanz und Einflüssen aus Body-Mind Centering®, der Alexander-Technik, der Klein Technique und Feldenkrais. In jüngster Zeit habe ich meine Praxis durch das Studium des Klangs vertieft — mit tibetischen und kristallinen Klangschalen.\n\nIn meinen Kursen bemühe ich mich, einen einladenden Raum zu schaffen, in dem sich die Menschen dazu eingeladen fühlen, nach innen zu lauschen, bewusst zu atmen, zu lernen, zu erkunden, zu spielen. Ich glaube, dass jede Stunde eine gemeinsame Erkundung ist, bei der wir entdecken, was sich für uns unterstützend und authentisch anfühlt, während wir die Weisheit und die Traditionen ehren, aus denen Yoga kommt und die er in sich trägt. Letztendlich sehe ich Yoga als eine Praxis der Kultivierung einer neugierigen und mitfühlenden Beziehung zu uns selbst — und dadurch zu anderen — einen Atemzug, eine Bewegung nach der anderen.",
        it: "Per me, lo yoga è un modo olistico di relazionarsi con se stessi e con la vita — una pratica di presenza, consapevolezza, disciplina e compassione. In modo silenzioso ma profondo, mi ha invitata in un rapporto più intimo con me stessa e continua a offrire uno spazio per la curiosità, la riflessione e la crescita.\n\nIl mio percorso nello yoga è iniziato anni fa a Zagabria, quando uno studio yoga ha aperto vicino al mio studio di danza contemporanea. Curiosa di esplorare un altro modo di muovermi e sperimentare il corpo, sono entrata nella mia prima lezione di yoga — e non me ne sono mai davvero andata. Continuo a esplorare diverse tradizioni yoga accanto ad approcci somatici e mente-corpo, lasciando che ognuno approfondisca la mia comprensione del movimento e dell'incarnazione.\n\nLa mia prima formazione come insegnante di yoga è stata in Hatha e Vinyasa yoga, nel 2019 a Rishikesh, in India. L'anno successivo ho svolto una formazione per insegnanti di Yin Yoga con Atmajyoti Yoga a Stoccolma. Mi sono anche formata nello yoga trauma-informato attraverso il Warrior Yoga Network, dove ho fatto volontariato in Svezia, supportando le persone attraverso uno yoga accessibile e inclusivo. Il mio insegnamento è plasmato da queste esperienze, insieme alla mia formazione nella danza contemporanea e alle influenze del Body-Mind Centering®, della Tecnica Alexander, della Klein Technique e del Feldenkrais. Più di recente, ho approfondito la mia pratica attraverso lo studio del suono, lavorando con campane tibetane e di cristallo.\n\nNelle mie lezioni, cerco di creare uno spazio accogliente in cui le persone si sentano invitate ad ascoltare verso l'interno, respirare con consapevolezza, imparare, esplorare, giocare. Credo che ogni lezione sia un'esplorazione condivisa, in cui scopriamo ciò che sembra di supporto e autentico per noi stessi, onorando al contempo la saggezza e le tradizioni da cui lo yoga proviene e che porta con sé. In definitiva, vedo lo yoga come una pratica di coltivare una relazione curiosa e compassionevole con noi stessi — e, attraverso di essa, con gli altri — un respiro, un movimento alla volta.",
      },
      philosophy: {
        en: "Ultimately, I see yoga as a practice of cultivating a curious and compassionate relationship with ourselves and, through that, with one another — one breath, one movement at a time.",
        de: "Letztendlich sehe ich Yoga als eine Praxis der Kultivierung einer neugierigen und mitfühlenden Beziehung zu uns selbst — und dadurch zu anderen — einen Atemzug, eine Bewegung nach der anderen.",
        it: "In definitiva, vedo lo yoga come una pratica di coltivare una relazione curiosa e compassionevole con noi stessi — e, attraverso di essa, con gli altri — un respiro, un movimento alla volta.",
      },
    },
  },
  {
    id: "miriam",
    image: "/images/miriam.jpg",
    gradient: "from-[#B69724] to-[#D4B95C]",
    aura: "amber",
    expertise: ["Hatha & Vinyasa Teacher Training", "Yoga Nidra and Breathwork Training"],
    email: "ginkgoyogaberlin@gmail.com",
    languages: ["English", "German"],
    translations: {
      name: {
        en: "Miriam",
        de: "Miriam",
        it: "Miriam",
      },
      specialty: {
        en: "Slow Flow Yoga",
        de: "Slow Flow Yoga",
        it: "Slow Flow Yoga",
      },
      bio: {
        en: "My classes invite you to slow down and move with intention, creating space to navigate your practice in a way that feels right for your body and its needs in the moment. With a focus on strength — both physical and mental, you'll find steadiness and a gentle ease in longer holds and when things feel challenging. While staying present and connected, I'll encourage you to explore new transitions or playful Asana, staying calm and intuitive.\n\nAlways encouraging you to take your time — there's no rushing here. By slowing down, you open the door to deeper connection and self-exploration. Breathe, explore, and see what unfolds. Taking it at your own pace.",
        de: "Meine Klassen laden dich ein, langsamer zu werden und mit Absicht zu bewegen — Raum zu schaffen, deine Praxis so zu gestalten, wie es sich für deinen Körper und seine Bedürfnisse im Moment richtig anfühlt. Mit einem Fokus auf Stärke — sowohl körperlich als auch mental — findest du Stabilität und eine sanfte Leichtigkeit in längeren Haltungen und wenn es herausfordernd wird. Während du präsent und verbunden bleibst, ermutige ich dich, neue Übergänge oder spielerische Asanas zu erkunden — ruhig und intuitiv.\n\nIch ermutige dich immer, dir Zeit zu nehmen — hier gibt es kein Hetzen. Indem du langsamer wirst, öffnest du die Tür zu tieferer Verbindung und Selbsterkundung. Atme, erkunde und sieh, was sich entfaltet. In deinem eigenen Tempo.",
        it: "Le mie lezioni ti invitano a rallentare e muoverti con intenzione, creando spazio per navigare la tua pratica in un modo che si adatti al tuo corpo e alle sue esigenze del momento. Con un focus sulla forza — sia fisica che mentale — troverai stabilità e una dolce leggerezza nelle tenute più lunghe e quando le cose diventano impegnative. Mentre resti presente e connessa, ti incoraggerò a esplorare nuove transizioni o Asana giocosi, restando calma e intuitiva.\n\nTi incoraggio sempre a prenderti il tuo tempo — qui non c'è fretta. Rallentando, apri la porta a una connessione più profonda e all'esplorazione di te stessa. Respira, esplora e guarda cosa si rivela. Al tuo ritmo.",
      },
      philosophy: {
        en: "The practice of Yoga for me has always been a creative space to heal, reconnect and restore both body and mind. It's a homecoming that feels different every time and reveals a deeper layer of the self. It's a practice of self exploration and the general understanding that this is an ever ongoing journey. The tool to listen patiently and with acceptance to whatever it is that the body needs to meet the mind is one that carries me through the highs and lows. One that I feel honored and excited to share in my classes.",
        de: "Die Praxis des Yoga war für mich schon immer ein kreativer Raum zum Heilen, Wieder-Verbinden und Erholen von Körper und Geist. Ein Heimkommen, das sich jedes Mal anders anfühlt und eine tiefere Schicht des Selbst offenbart. Eine Praxis der Selbsterkundung und des Verständnisses, dass dies eine stets fortlaufende Reise ist. Das Werkzeug, geduldig und mit Akzeptanz zuzuhören, was auch immer der Körper braucht, um den Geist zu treffen, trägt mich durch Höhen und Tiefen. Eines, das ich mich geehrt und begeistert fühle, in meinen Klassen zu teilen.",
        it: "La pratica dello Yoga per me è sempre stata uno spazio creativo per guarire, riconnettersi e ristabilire corpo e mente. Un ritorno a casa che si sente diverso ogni volta e rivela uno strato più profondo del sé. Una pratica di esplorazione di sé e la consapevolezza che questo è un viaggio in continuo divenire. Lo strumento di ascoltare con pazienza e accettazione ciò di cui il corpo ha bisogno per incontrare la mente è ciò che mi accompagna attraverso alti e bassi. Qualcosa che mi sento onorata ed entusiasta di condividere nelle mie lezioni.",
      },
    },
  },
  {
    id: "shatha",
    image: "/images/shatha.jpg",
    gradient: "from-[#B69724] to-[#D4B95C]",
    aura: "amber",
    expertise: ["Ashtanga Open & Vinyasa", "Trauma-informed Yoga and Movement"],
    email: "ginkgoyogaberlin@gmail.com",
    languages: ["English", "Arabic"],
    translations: {
      name: {
        en: "Shatha",
        de: "Shatha",
        it: "Shatha",
      },
      specialty: {
        en: "Vinyasa, Hatha & Pranayama",
        de: "Vinyasa, Hatha & Pranayama",
        it: "Vinyasa, Hatha & Pranayama",
      },
      bio: {
        en: "Yoga has made me meet myself, truly. Coming from a reality of colonized space, body and mind, yoga was my anchor, a deep connection to the truth, strength and resilience within me.\n\nYoga was never an achievement or shape for me, it was an opportunity for focusing inwardly to listen, recognize, acknowledge, connect and release. And this is what I invite you for, to come as you are with your true and powerful self, to explore your journey of connection and creating space and resilience from the inside out, and move with intention.\n\nI never thought I'd become a yoga teacher, it was always personal for me. But seeing how great the impact is on my mind, breath and body and the connection between them, I've become passionate about sharing it with those who mostly need it, in particular people who come to unlearn what they've been taught about their minds and bodies and to learn how to truly connect with oneself and each other to create personal and collective transformation.",
        de: "Yoga hat mich wirklich mir selbst begegnen lassen. Ausgehend von einer Realität kolonisierter Räume, Körper und Gedanken war Yoga mein Anker — eine tiefe Verbindung zu Wahrheit, Stärke und Resilienz in mir.\n\nYoga war für mich nie eine Leistung oder eine Form, sondern eine Gelegenheit, nach innen zu schauen, zuzuhören, anzuerkennen, zu verbinden und loszulassen. Und genau dazu lade ich dich ein: Komm, wie du bist, mit deinem wahren und kraftvollen Selbst, erkunde deine Reise der Verbindung und des Schaffens von Raum und Resilienz von innen nach außen, und bewege dich mit Absicht.\n\nIch hätte nie gedacht, dass ich Yogalehrerin werde — es war immer persönlich für mich. Doch als ich sah, wie groß die Wirkung auf meinen Geist, Atem und Körper und die Verbindung zwischen ihnen ist, wurde ich leidenschaftlich daran interessiert, sie mit denen zu teilen, die sie am meisten brauchen — insbesondere Menschen, die das, was ihnen über Geist und Körper beigebracht wurde, wieder verlernen und lernen wollen, wie man sich wirklich mit sich selbst und miteinander verbindet, um persönliche und kollektive Transformation zu schaffen.",
        it: "Lo yoga mi ha fatto incontrare me stessa, davvero. Provenendo da una realtà di spazio, corpo e mente colonizzati, lo yoga è stato la mia ancora, una connessione profonda con la verità, la forza e la resilienza dentro di me.\n\nLo yoga non è mai stato per me un risultato o una forma, ma un'opportunità per volgersi verso l'interno, ascoltare, riconoscere, accogliere, connettersi e lasciare andare. Ed è a questo che ti invito: vieni come sei, con il tuo sé vero e potente, esplora il tuo percorso di connessione e di creazione di spazio e resilienza dall'interno verso l'esterno, e muoviti con intenzione.\n\nNon avrei mai pensato di diventare insegnante di yoga — è sempre stato personale per me. Ma vedendo quanto grande fosse l'impatto sulla mia mente, respirazione e corpo e sulla connessione tra loro, sono diventata appassionata nel condividerlo con chi ne ha più bisogno, in particolare persone che vengono per disimparare ciò che è stato loro insegnato su mente e corpo e imparare a connettersi davvero con se stesse e l'un l'altra per creare trasformazione personale e collettiva.",
      },
      philosophy: {
        en: "I believe that yoga is for everyone, and this belief informs my teaching, making the practice accessible and welcoming. I lead my classes through informed and mindful movement, soft and reflective stillness, connective and releasing breath and most importantly sitting with ourselves and each other with compassion and kindness.",
        de: "Ich glaube, dass Yoga für alle da ist, und dieser Glaube prägt meinen Unterricht und macht die Praxis zugänglich und einladend. Ich leite meine Klassen durch informierte und achtsame Bewegung, sanfte und reflektierende Stille, verbindenden und befreienden Atem und vor allem das Sitzen mit uns selbst und miteinander in Mitgefühl und Freundlichkeit.",
        it: "Credo che lo yoga sia per tutti, e questa convinzione informa il mio insegnamento, rendendo la pratica accessibile e accogliente. Guido le mie lezioni attraverso movimento informato e consapevole, quiete morbida e riflessiva, respiro connettivo e liberatorio e, soprattutto, il sedersi con noi stessi e l'un l'altra con compassione e gentilezza.",
      },
    },
  },
  {
    id: "judy",
    image: "/images/judy.jpg",
    gradient: "from-[#B69724] to-[#D4B95C]",
    aura: "amber",
    expertise: ["Vinyasa Yoga", "Hatha Yoga"],
    email: "ginkgoyogaberlin@gmail.com",
    languages: ["English", "Arabic", "French"],
    translations: {
      name: {
        en: "Judy",
        de: "Judy",
        it: "Judy",
      },
      specialty: {
        en: "Vinyasa & Hatha",
        de: "Vinyasa & Hatha",
        it: "Vinyasa & Hatha",
      },
      bio: {
        en: "Yoga has become a way of coming home to myself — a space to slow down, listen inwardly, and reconnect with what is already there. What began as a personal practice gradually became a journey I wanted to share with others.\n\nMy classes are rooted in Vinyasa, weaving mindful movement, breath and moments of stillness. I invite you to move with curiosity rather than judgement, to honor what your body needs, and to find a balance between strength and softness.\n\nFor me, yoga is less about reaching somewhere and more about remembering how to be here in this body, this breath, this moment.",
        de: "Yoga ist für mich zu einem Weg geworden, zu mir selbst nach Hause zu kommen — ein Raum, um langsamer zu werden, nach innen zu lauschen und mich wieder mit dem zu verbinden, was bereits da ist. Was als persönliche Praxis begann, wurde nach und nach zu einer Reise, die ich mit anderen teilen wollte.\n\nMeine Stunden sind im Vinyasa verwurzelt und verweben achtsame Bewegung, Atem und Momente der Stille. Ich lade dich ein, dich mit Neugier statt mit Urteil zu bewegen, das zu ehren, was dein Körper braucht, und ein Gleichgewicht zwischen Stärke und Weichheit zu finden.\n\nFür mich geht es beim Yoga weniger darum, irgendwo anzukommen, sondern vielmehr darum, sich daran zu erinnern, wie man hier ist — in diesem Körper, diesem Atem, diesem Moment.",
        it: "Lo yoga è diventato per me un modo di tornare a casa da me stessa — uno spazio per rallentare, ascoltarmi dentro e riconnettermi con ciò che è già lì. Quella che è nata come una pratica personale è diventata a poco a poco un viaggio che desideravo condividere con gli altri.\n\nLe mie lezioni sono radicate nel Vinyasa e intrecciano movimento consapevole, respiro e momenti di quiete. Ti invito a muoverti con curiosità anziché con giudizio, a onorare ciò di cui il tuo corpo ha bisogno e a trovare un equilibrio tra forza e morbidezza.\n\nPer me, lo yoga non riguarda tanto l'arrivare da qualche parte, quanto il ricordarsi come essere qui — in questo corpo, in questo respiro, in questo momento.",
      },
      philosophy: {
        en: "I believe yoga gives us a space to pause, listen and meet ourselves as we are. Through movement and breath, we can create space within, to soften what feels tense, strengthen what feels steady, and cultivate a deeper sense of trust in ourselves. My intention is to create classes that feel grounding yet uplifting, leaving you with a little more space, clarity and ease to carry beyond the mat.",
        de: "Ich glaube, dass Yoga uns einen Raum schenkt, um innezuhalten, zuzuhören und uns selbst so zu begegnen, wie wir sind. Durch Bewegung und Atem können wir Raum in uns schaffen, um zu lösen, was sich angespannt anfühlt, zu stärken, was sich stabil anfühlt, und ein tieferes Vertrauen in uns selbst zu entwickeln. Meine Absicht ist es, Stunden zu gestalten, die sich erdend und zugleich belebend anfühlen und dir ein wenig mehr Raum, Klarheit und Leichtigkeit schenken, die du über die Matte hinaus mitnehmen kannst.",
        it: "Credo che lo yoga ci offra uno spazio per fermarci, ascoltare e incontrare noi stessi così come siamo. Attraverso il movimento e il respiro possiamo creare spazio dentro di noi, per ammorbidire ciò che è teso, rafforzare ciò che è stabile e coltivare un senso più profondo di fiducia in noi stessi. La mia intenzione è creare lezioni che siano radicanti e allo stesso tempo edificanti, lasciandoti un po' più di spazio, chiarezza e leggerezza da portare oltre il tappetino.",
      },
    },
  },
  {
    id: "christina",
    image: "/images/christina.jpg",
    gradient: "from-[#B69724] to-[#D4B95C]",
    aura: "amber",
    expertise: ["200h Ashtanga (Tattvaa Yogashala)", "Vinyasa Flow", "Slow Flow", "Yin Yoga", "Pilates", "Sound Bath & Sound Healing"],
    email: "ginkgoyogaberlin@gmail.com",
    languages: ["German", "English"],
    translations: {
      name: {
        en: "Christina",
        de: "Christina",
        it: "Christina",
      },
      specialty: {
        en: "Vinyasa, Yin, Pilates & Sound",
        de: "Vinyasa, Yin, Pilates & Sound",
        it: "Vinyasa, Yin, Pilates & Sound",
      },
      bio: {
        en: "In 2015 I stood on a yoga mat for the first time — and since that moment yoga has accompanied me with a deep passion and sense of connection. Yoga has helped me find my way to myself, accept what is, and appreciate life in all its facets.\n\nThe wish to get to know the origin of this special practice led me to Rishikesh. There I first spent some time in an ashram and then completed my 200-hour Ashtanga training at Tattvaa Yogashala. A further training in the beautiful “Yoga on the Move” shala showed me how much joy there is in letting a completely individual flow emerge from each class.\n\nSince then, my own practice and my teaching have kept evolving. Alongside dynamic Vinyasa flows, I now also teach Slow Flow, Yin Yoga, and Pilates. I especially love the combination of Yin, mindful movement, and sound — a combination that creates space to let go, slow down, and feel deeply.\n\nThe world of sound has also become an important part of my work. I completed my Sound Bath & Sound Healing training in 2023. Since then I accompany my classes with sound, or create pure sound-healing sessions and special full-moon singing-bowl ceremonies. I work with classical singing bowls, crystal singing bowls, and various other instruments.\n\nWith my classes I want to offer you a warm embrace and create a space where you can arrive, let go, and feel yourself again — whether in a powerful flow, a quiet Yin practice, a Pilates session, or a journey through sound.",
        de: "2015 stand ich das erste Mal auf einer Yogamatte – und seit diesem Moment begleitet mich Yoga mit einer tiefen Leidenschaft und Verbundenheit. Yoga hat mir geholfen, meinen Weg zu mir selbst zu finden, anzunehmen, was ist, und das Leben in all seinen Facetten wertzuschätzen.\n\nDer Wunsch, den Ursprung dieser besonderen Praxis kennenzulernen, führte mich nach Rishikesh. Dort verbrachte ich zunächst einige Zeit in einem Ashram und absolvierte anschließend meine 200-Stunden-Ashtanga-Ausbildung in der Tattvaa Yogashala. Eine weitere Ausbildung in der wunderschönen „Yoga on the Move“-Shala hat mir gezeigt, wie viel Freude darin liegt, aus jeder Stunde einen ganz individuellen Flow entstehen zu lassen.\n\nSeitdem darf sich meine eigene Praxis und auch mein Unterricht immer weiter entwickeln. Neben dynamischen Vinyasa-Flows unterrichte ich mittlerweile auch Slow Flow, Yin Yoga und Pilates. Besonders liebe ich die Verbindung von Yin, achtsamer Bewegung und Sound – eine Kombination, die Raum zum Loslassen, Entschleunigen und tiefen Spüren schafft.\n\nAuch die Welt der Klänge ist zu einem wichtigen Teil meiner Arbeit geworden. Meine Sound Bath & Sound Healing Ausbildung habe ich 2023 absolviert. Seitdem begleite ich meine Klassen mit Klängen oder kreiere reine Sound-Healing-Sessions und besondere Vollmond-Klangschalen-Zeremonien. Dabei arbeite ich mit klassischen Klangschalen, Kristallklangschalen und verschiedenen anderen Instrumenten.\n\nMit meinen Klassen möchte ich dir eine warme Umarmung schenken und einen Raum schaffen, in dem du ankommen, loslassen und dich selbst wieder spüren kannst – ganz egal, ob in einem kraftvollen Flow, einer ruhigen Yin-Praxis, einer Pilates-Einheit oder einer Reise durch die Klänge.",
        it: "Nel 2015 sono salita per la prima volta su un tappetino da yoga — e da quel momento lo yoga mi accompagna con una profonda passione e un senso di connessione. Lo yoga mi ha aiutato a trovare la via verso me stessa, ad accogliere ciò che è e ad apprezzare la vita in tutte le sue sfaccettature.\n\nIl desiderio di conoscere l'origine di questa pratica speciale mi ha portata a Rishikesh. Lì ho trascorso prima un po' di tempo in un ashram e poi ho completato la mia formazione Ashtanga di 200 ore presso la Tattvaa Yogashala. Un'ulteriore formazione nella meravigliosa shala “Yoga on the Move” mi ha mostrato quanta gioia ci sia nel lasciare che da ogni lezione nasca un flow del tutto individuale.\n\nDa allora la mia pratica e il mio insegnamento continuano a evolversi. Oltre ai flow Vinyasa dinamici, ora insegno anche Slow Flow, Yin Yoga e Pilates. Amo in particolare l'unione di Yin, movimento consapevole e sound — una combinazione che crea spazio per lasciare andare, rallentare e sentire in profondità.\n\nAnche il mondo dei suoni è diventato una parte importante del mio lavoro. Ho completato la formazione in Sound Bath & Sound Healing nel 2023. Da allora accompagno le mie lezioni con i suoni, oppure creo sessioni pure di sound healing e speciali cerimonie di campane tibetane di luna piena. Lavoro con campane classiche, campane di cristallo e vari altri strumenti.\n\nCon le mie lezioni desidero offrirti un caldo abbraccio e creare uno spazio in cui puoi arrivare, lasciare andare e sentire di nuovo te stessa — che sia in un flow potente, in una pratica Yin tranquilla, in una sessione di Pilates o in un viaggio attraverso i suoni.",
      },
      philosophy: {
        en: "With my classes I want to offer you a warm embrace and create a space where you can arrive, let go, and feel yourself again — whether in a powerful flow, a quiet Yin practice, a Pilates session, or a journey through sound.",
        de: "Mit meinen Klassen möchte ich dir eine warme Umarmung schenken und einen Raum schaffen, in dem du ankommen, loslassen und dich selbst wieder spüren kannst – ganz egal, ob in einem kraftvollen Flow, einer ruhigen Yin-Praxis, einer Pilates-Einheit oder einer Reise durch die Klänge.",
        it: "Con le mie lezioni desidero offrirti un caldo abbraccio e creare uno spazio in cui puoi arrivare, lasciare andare e sentire di nuovo te stessa — che sia in un flow potente, in una pratica Yin tranquilla, in una sessione di Pilates o in un viaggio attraverso i suoni.",
      },
    },
  },
  {
    id: "iria",
    image: "/images/iria.jpg",
    gradient: "from-[#B69724] to-[#D4B95C]",
    aura: "amber",
    expertise: ["Hatha & Vinyasa Yoga", "Yin Yoga", "Sound Meditation & Sound Baths", "Breathwork", "Bhakti Yoga"],
    email: "ginkgoyogaberlin@gmail.com",
    languages: ["English", "Spanish"],
    translations: {
      name: {
        en: "Iria",
        de: "Iria",
        it: "Iria",
      },
      specialty: {
        en: "Yin Yoga & Sound Bath",
        de: "Yin Yoga & Sound Bath",
        it: "Yin Yoga & Bagno Sonoro",
      },
      bio: {
        en: "Hi, I’m Iria!\n\nI’m originally from Galicia, Spain, and my yoga journey began many years ago. In 2021, I completed my first teacher training in Hatha and Vinyasa Yoga, and since then, I’ve continued exploring and deepening my practice through yoga philosophy, breathwork, Yin Yoga, Bhakti Yoga and sound meditation.\n\nI’ve always been drawn to dynamic, energising practices that awaken both body and mind. But when I discovered Yin Yoga, something shifted. It helped me understand what balance really means: that it’s not always about moving forward or doing more, but also about knowing when to slow down and be still. There is no Yang without Yin, no expansion without softness.\n\nFor me, Yin Yoga and sound are two beautiful practices that naturally complement each other. Yin invites us to turn inward through stillness, softness and surrender, while sound takes us on a journey through vibration and resonance. Together, they create space for the body to release tension and the mind to find stillness.\n\nAt Ginkgo, I guide Yin Yoga classes and immersive sound bath journeys, inviting you to slow down, reconnect with yourself and experience deep rest.\n\nCome as you are, slow down, breathe deeply and let the sound carry you back home.",
        de: "Hi, ich bin Iria!\n\nIch komme ursprünglich aus Galicien in Spanien, und meine Yoga-Reise begann vor vielen Jahren. 2021 absolvierte ich meine erste Yogalehrerausbildung in Hatha und Vinyasa Yoga und habe meine Praxis seitdem durch Yoga-Philosophie, Atemarbeit, Yin Yoga, Bhakti Yoga und Klangmeditation kontinuierlich weiter erforscht und vertieft.\n\nIch fühlte mich schon immer zu dynamischen, energetisierenden Praktiken hingezogen, die sowohl Körper als auch Geist wecken. Doch als ich Yin Yoga entdeckte, veränderte sich etwas. Es half mir zu verstehen, was Balance wirklich bedeutet: dass es nicht immer darum geht, vorwärtszugehen oder mehr zu tun, sondern auch zu wissen, wann man langsamer werden und still sein darf. Es gibt kein Yang ohne Yin, keine Ausdehnung ohne Weichheit.\n\nFür mich sind Yin Yoga und Klang zwei wunderschöne Praktiken, die einander auf natürliche Weise ergänzen. Yin lädt uns durch Stille, Weichheit und Hingabe dazu ein, nach innen zu schauen, während Klang uns auf eine Reise durch Schwingung und Resonanz mitnimmt. Gemeinsam schaffen sie Raum, damit der Körper Spannungen loslassen und der Geist zur Ruhe kommen kann.\n\nBei Ginkgo leite ich Yin-Yoga-Klassen und immersive Sound-Bath-Reisen und lade dich ein, langsamer zu werden, dich wieder mit dir selbst zu verbinden und tiefe Ruhe zu erfahren.\n\nKomm, wie du bist, werde langsamer, atme tief durch und lass dich vom Klang wieder nach Hause tragen.",
        it: "Ciao, sono Iria!\n\nVengo dalla Galizia, in Spagna, e il mio percorso nello yoga è iniziato molti anni fa. Nel 2021 ho completato la mia prima formazione per insegnanti in Hatha e Vinyasa Yoga e da allora ho continuato a esplorare e approfondire la mia pratica attraverso la filosofia dello yoga, il lavoro sul respiro, lo Yin Yoga, il Bhakti Yoga e la meditazione sonora.\n\nSono sempre stata attratta da pratiche dinamiche ed energizzanti che risvegliano sia il corpo sia la mente. Ma quando ho scoperto lo Yin Yoga, qualcosa è cambiato. Mi ha aiutata a comprendere cosa significhi davvero l’equilibrio: che non si tratta sempre di andare avanti o fare di più, ma anche di sapere quando rallentare e restare nella quiete. Non c’è Yang senza Yin, né espansione senza morbidezza.\n\nPer me, lo Yin Yoga e il suono sono due pratiche meravigliose che si completano naturalmente a vicenda. Lo Yin ci invita a volgerci verso l’interno attraverso la quiete, la morbidezza e l’abbandono, mentre il suono ci accompagna in un viaggio attraverso la vibrazione e la risonanza. Insieme creano spazio affinché il corpo rilasci le tensioni e la mente trovi quiete.\n\nDa Ginkgo guido lezioni di Yin Yoga e viaggi immersivi di bagno sonoro, invitandoti a rallentare, riconnetterti con te stessa e sperimentare un riposo profondo.\n\nVieni così come sei, rallenta, respira profondamente e lascia che il suono ti riporti a casa.",
      },
      philosophy: {
        en: "Come as you are, slow down, breathe deeply and let the sound carry you back home.",
        de: "Komm, wie du bist, werde langsamer, atme tief durch und lass dich vom Klang wieder nach Hause tragen.",
        it: "Vieni così come sei, rallenta, respira profondamente e lascia che il suono ti riporti a casa.",
      },
    },
  },
  // DE/IT translations pending for Benjamin — EN used as fallback for it
  {
    id: "benjamin",
    image: "/images/benjamin.jpg",
    imagePosition: "center 18%",
    gradient: "from-[#B69724] to-[#D4B95C]",
    aura: "amber",
    expertise: [
      "Kids & Teens Yoga",
      "Hatha Yoga",
      "Yin & Fascia Yoga",
      "Thai Kids Yoga",
      "Mindfulness",
      "Sound",
    ],
    email: "ginkgoyogaberlin@gmail.com",
    languages: ["German", "English"],
    translations: {
      name: {
        en: "Benjamin Olzem",
        de: "Benjamin Olzem",
        it: "Benjamin Olzem",
      },
      specialty: {
        en: "Playful Yoga, Hatha & Yin",
        de: "Playful Yoga, Hatha & Yin",
        it: "Playful Yoga, Hatha & Yin",
      },
      bio: {
        en: "As a child, I loved dancing, singing and playing in nature. The joy of movement, exploration and playfulness continues to accompany me in discovering my inner world and the world around me. In nature, I experience balance, clarity, connection, vitality and freedom. These qualities also shape my yoga practice, my love of movement and dance, and my mindfulness practice in the Plum Village tradition. Sound holds a special place in my life, my practice and my work with people.\n\nMy yoga journey began in 2015, and since 2017 I have been sharing yoga with children and young people in Kitas, schools and social projects. I have been working as an educator for over 25 years and have specialist training in inclusive education. Participation and inclusion are essential to me, and my goal is to make yoga, mindfulness and connection with nature accessible to everyone.",
        de: "Als Kind liebte ich das Tanzen, Singen und Spielen in der Natur. Die Freude an Bewegung, Erkundung und Verspieltheit begleitet mich weiter beim Entdecken meiner inneren Welt und der Welt um mich herum. In der Natur erfahre ich Balance, Klarheit, Verbundenheit, Lebendigkeit und Freiheit. Diese Qualitäten prägen auch meine Yogapraxis, meine Liebe zu Bewegung und Tanz sowie meine Achtsamkeitspraxis in der Tradition von Plum Village. Klang nimmt einen besonderen Platz in meinem Leben, meiner Praxis und meiner Arbeit mit Menschen ein.\n\nMeine Yoga-Reise begann 2015, und seit 2017 teile ich Yoga mit Kindern und Jugendlichen in Kitas, Schulen und sozialen Projekten. Seit über 25 Jahren arbeite ich als Pädagoge und habe eine Fachausbildung in inklusiver Bildung. Teilhabe und Inklusion sind für mich wesentlich, und mein Ziel ist es, Yoga, Achtsamkeit und die Verbindung zur Natur für alle zugänglich zu machen.",
        it: "As a child, I loved dancing, singing and playing in nature. The joy of movement, exploration and playfulness continues to accompany me in discovering my inner world and the world around me. In nature, I experience balance, clarity, connection, vitality and freedom. These qualities also shape my yoga practice, my love of movement and dance, and my mindfulness practice in the Plum Village tradition. Sound holds a special place in my life, my practice and my work with people.\n\nMy yoga journey began in 2015, and since 2017 I have been sharing yoga with children and young people in Kitas, schools and social projects. I have been working as an educator for over 25 years and have specialist training in inclusive education. Participation and inclusion are essential to me, and my goal is to make yoga, mindfulness and connection with nature accessible to everyone.",
      },
      philosophy: {
        en: "“I’m not interested in how people move, but what moves them.” – Pina Bausch\n\nWith heart, humour and joy in practising together, I invite children to bring their curiosity, creativity and uniqueness, their feelings, needs, ideas and questions into our shared practice. For me, children’s yoga is about playing, discovering and exploring the world together with curiosity. It creates a space where we can move, laugh, listen, find stillness and grow together. A space where children can develop trust in themselves and their abilities, and discover their own sense of agency.\n\nI bring the same spirit to my yoga classes for adults, inviting them to approach their practice with playfulness and a beginner’s mind – to take time to listen, sense and feel, and to notice what is present. From this place of awareness and curiosity, we can embark on a journey towards a deeper sense of ourselves and a deeper experience of being. Less doing, less wanting, less having to. More being.",
        de: "„Mich interessiert nicht, wie Menschen sich bewegen, sondern was sie bewegt.“ – Pina Bausch\n\nMit Herz, Humor und Freude am gemeinsamen Üben lade ich Kinder ein, ihre Neugier, Kreativität und Einzigartigkeit, ihre Gefühle, Bedürfnisse, Ideen und Fragen in unsere gemeinsame Praxis einzubringen. Kinderyoga bedeutet für mich, gemeinsam mit Neugier zu spielen, zu entdecken und die Welt zu erkunden. Es entsteht ein Raum, in dem wir uns bewegen, lachen, zuhören, Stille finden und gemeinsam wachsen können. Ein Raum, in dem Kinder Vertrauen in sich und ihre Fähigkeiten entwickeln und ihren eigenen Handlungsspielraum entdecken können.\n\nDenselben Geist bringe ich in meine Yogaklassen für Erwachsene ein und lade sie ein, ihrer Praxis mit Verspieltheit und dem Geist eines Anfängers zu begegnen – sich Zeit zu nehmen zum Zuhören, Spüren und Fühlen und wahrzunehmen, was gerade da ist. Von diesem Ort der Achtsamkeit und Neugier aus können wir uns auf eine Reise zu einem tieferen Gefühl für uns selbst und zu einer tieferen Erfahrung des Seins begeben. Weniger Tun, weniger Wollen, weniger Müssen. Mehr Sein.",
        it: "“I’m not interested in how people move, but what moves them.” – Pina Bausch\n\nWith heart, humour and joy in practising together, I invite children to bring their curiosity, creativity and uniqueness, their feelings, needs, ideas and questions into our shared practice. For me, children’s yoga is about playing, discovering and exploring the world together with curiosity. It creates a space where we can move, laugh, listen, find stillness and grow together. A space where children can develop trust in themselves and their abilities, and discover their own sense of agency.\n\nI bring the same spirit to my yoga classes for adults, inviting them to approach their practice with playfulness and a beginner’s mind – to take time to listen, sense and feel, and to notice what is present. From this place of awareness and curiosity, we can embark on a journey towards a deeper sense of ourselves and a deeper experience of being. Less doing, less wanting, less having to. More being.",
      },
    },
  },
  {
    id: "join-us-1",
    image: "/placeholder-user.jpg",
    gradient: "from-[#D4B95C] to-[#B69724]",
    aura: "yellow",
    expertise: [],
    email: "ginkgoyogaberlin@gmail.com",
    languages: [],
    translations: {
      name: {
        en: "Join Us",
        de: "Join Us",
        it: "Join Us",
      },
      specialty: {
        en: "Waiting for you to join our team :)",
        de: "Warten darauf, dass du unserem Team beitrittst :)",
        it: "Aspettiamo che ti unisca al nostro team :)",
      },
      bio: {
        en: "We're looking for passionate yoga teachers to join our community. If you're interested in teaching at Ginkgo Yoga, we'd love to hear from you!",
        de: "Wir suchen leidenschaftliche Yoga-Lehrer, die unserer Gemeinschaft beitreten möchten. Wenn du Interesse daran hast, bei Ginkgo Yoga zu unterrichten, würden wir gerne von dir hören!",
        it: "Stiamo cercando insegnanti di yoga appassionati per unirsi alla nostra comunità. Se sei interessato a insegnare da Ginkgo Yoga, ci piacerebbe sentirti!",
      },
      philosophy: {
        en: "Your unique voice and teaching style could be exactly what our community needs.",
        de: "Deine einzigartige Stimme und dein Unterrichtsstil könnten genau das sein, was unsere Gemeinschaft braucht.",
        it: "La tua voce unica e il tuo stile di insegnamento potrebbero essere esattamente ciò di cui la nostra comunità ha bisogno.",
      },
    },
  },
];

interface EventTranslation {
  title: {
    en: string;
    de: string;
    it: string;
  };
  subtitle: {
    en: string;
    de: string;
    it: string;
  };
  /** Optional teaser shown before “More…” expands the full description */
  shortDescription?: {
    en: string;
    de: string;
    it: string;
  };
  description: {
    en: string;
    de: string;
    it: string;
  };
  level: {
    en: string;
    de: string;
    it: string;
  };
  date: {
    en: string;
    de: string;
    it: string;
  };
  time: {
    en: string;
    de: string;
    it: string;
  };
  earlyBird: {
    en: string;
    de: string;
    it: string;
  };
  regular: {
    en: string;
    de: string;
    it: string;
  };
  usc: {
    en: string;
    de: string;
    it: string;
  };
  spots: {
    en: string;
    de: string;
    it: string;
  };
  location?: {
    en: string;
    de: string;
    it: string;
  };
}

interface Event {
  id: string;
  icon: React.ComponentType<{ className?: string }>;
  gradient: string;
  featured?: boolean;
  /** When true, listed under past events and excluded from featured popup */
  past?: boolean;
  email: string;
  /** When set, reservation buttons open this page instead of a mailto link. */
  bookingUrl?: string;
  translations: EventTranslation;
}

// Events data - easy to add/remove events here
const events: Event[] = [
  {
    id: "kaula-tantra-yoga-2026",
    icon: Flower2,
    gradient: "from-[#D4B95C] to-[#B69724]",
    featured: false,
    past: true,
    email: "ginkgoyogaberlin@gmail.com",
    translations: {
      title: {
        en: "Kaula Tantra Yoga – a moving meditation (full practice)",
        de: "Kaula Tantra Yoga – eine bewegte Meditation (volle Praxis)",
        it: "Kaula Tantra Yoga – una meditazione in movimento (pratica completa)",
      },
      subtitle: {
        en: "With Kira",
        de: "Mit Kira",
        it: "Con Kira",
      },
      description: {
        en: "Kaula Tantra Yoga (KTY) is an ancient embodied practice of presence. Uniting body, mind and soul, we practice meditation in movement. Through active postures, mindful transitions and intentional relaxation, we cultivate a softer body, a regulated nervous system and a deeper trust in sensation — allowing serenity and intuitive awareness to become easier in everyday life.\n\nThroughout the practice, we alternate between phases of activation and relaxation, allowing us to let go more and more. Rather than achieving an „ideal“ posture, we discover our own authentic expression of each asana. From a place of softness and presence, the body can naturally find its form.\n\nIn this 3-hour workshop, we will experience the whole KTY practice, including the full set of postures and extended phases of relaxation, allowing you to go deeper. You’re invited to listen, feel and discover what your body wants to express, play with your personal limits and let the practice unfold organically. The workshop is open to everyone, with variations to suit different bodies and needs.\n\nJoin to explore:\n• Meditation through movement\n• Breath and body awareness\n• Vitality\n• The interplay of stillness and movement\n• Softness, presence and authentic expression\n• The connection with yourself\n\nTantra invites us to interweave all aspects of our life to feel completely authentic and connected to ourselves — and to others. In this workshop, Tantra is not about sexual practices, but about conscious perception, inner clarity and life energy.",
        de: "Kaula Tantra Yoga (KTY) ist eine alte verkörperte Praxis der Präsenz. Körper, Geist und Seele verbindend, üben wir Meditation in Bewegung. Durch aktive Haltungen, achtsame Übergänge und bewusste Entspannung kultivieren wir einen weicheren Körper, ein reguliertes Nervensystem und ein tieferes Vertrauen in die Empfindung — sodass Gelassenheit und intuitive Wahrnehmung im Alltag leichter werden.\n\nWährend der Praxis wechseln wir zwischen Phasen der Aktivierung und der Entspannung und lassen so immer mehr los. Statt eine „ideale“ Haltung zu erreichen, entdecken wir unseren eigenen authentischen Ausdruck jeder Asana. Aus Weichheit und Präsenz heraus kann der Körper natürlich seine Form finden.\n\nIn diesem 3-Stunden-Workshop erleben wir die gesamte KTY-Praxis — inklusive der vollen Haltungsreihe und ausgedehnter Entspannungsphasen, die dich tiefer gehen lassen. Du bist eingeladen zuzuhören, zu fühlen und zu entdecken, was dein Körper ausdrücken möchte, mit deinen persönlichen Grenzen zu spielen und die Praxis organisch entfalten zu lassen. Der Workshop ist für alle offen, mit Variationen für unterschiedliche Körper und Bedürfnisse.\n\nKomm und erkunde:\n• Meditation durch Bewegung\n• Atem- und Körperbewusstsein\n• Vitalität\n• Das Zusammenspiel von Stille und Bewegung\n• Weichheit, Präsenz und authentischen Ausdruck\n• Die Verbindung mit dir selbst\n\nTantra lädt uns ein, alle Aspekte unseres Lebens zu verweben, um uns ganz authentisch und mit uns selbst — und mit anderen — verbunden zu fühlen. In diesem Workshop geht es beim Tantra nicht um sexuelle Praktiken, sondern um bewusste Wahrnehmung, innere Klarheit und Lebensenergie.",
        it: "Il Kaula Tantra Yoga (KTY) è un’antica pratica incarnata di presenza. Unendo corpo, mente e anima, pratichiamo la meditazione nel movimento. Attraverso posture attive, transizioni consapevoli e rilassamento intenzionale, coltiviamo un corpo più morbido, un sistema nervoso regolato e una fiducia più profonda nelle sensazioni — così che serenità e consapevolezza intuitiva diventino più facili nella vita quotidiana.\n\nDurante la pratica alterniamo fasi di attivazione e di rilassamento, permettendoci di lasciar andare sempre di più. Piuttosto che raggiungere una postura „ideale“, scopriamo la nostra espressione autentica di ogni asana. Da un luogo di morbidezza e presenza, il corpo può trovare naturalmente la sua forma.\n\nIn questo workshop di 3 ore vivremo l’intera pratica KTY, compreso l’insieme completo delle posture e fasi estese di rilassamento, per andare più in profondità. Sei invitata/o ad ascoltare, sentire e scoprire ciò che il tuo corpo vuole esprimere, a giocare con i tuoi limiti personali e a lasciare che la pratica si dispieghi in modo organico. Il workshop è aperto a tuttə, con variazioni adatte a corpi ed esigenze diverse.\n\nUnisciti per esplorare:\n• Meditazione attraverso il movimento\n• Consapevolezza del respiro e del corpo\n• Vitalità\n• L’interazione tra quiete e movimento\n• Morbidezza, presenza ed espressione autentica\n• La connessione con te stessa/o\n\nIl Tantra ci invita a intrecciare tutti gli aspetti della nostra vita per sentirci completamente autentici e connessi a noi stessi — e agli altri. In questo workshop, il Tantra non riguarda pratiche sessuali, ma percezione consapevole, chiarezza interiore ed energia vitale.",
      },
      level: {
        en: "Open to everyone, with variations to suit different bodies and needs.",
        de: "Offen für alle, mit Variationen für unterschiedliche Körper und Bedürfnisse.",
        it: "Aperto a tuttə, con variazioni adatte a corpi ed esigenze diverse.",
      },
      date: {
        en: "Saturday, 5 December 2026",
        de: "Samstag, 5. Dezember 2026",
        it: "Sabato 5 dicembre 2026",
      },
      time: {
        en: "15:00–18:00",
        de: "15:00–18:00",
        it: "15:00–18:00",
      },
      earlyBird: {
        en: "Drop-In €20–35 sliding scale",
        de: "Drop-In 20–35 € Sliding Scale",
        it: "Drop-In 20–35 € a scala mobile",
      },
      regular: {
        en: "If you cannot afford it, talk to us and we will find a solution together!",
        de: "Falls du es dir nicht leisten kannst, sprich mit uns — wir finden gemeinsam eine Lösung!",
        it: "Se non puoi permettertelo, parlaci e troveremo insieme una soluzione!",
      },
      usc: {
        en: "Urban Sports Club / Wellpass: Check-in + €15–25 sliding scale",
        de: "Urban Sports Club / Wellpass: Check-in + 15–25 € Sliding Scale",
        it: "Urban Sports Club / Wellpass: Check-in + 15–25 € a scala mobile",
      },
      spots: {
        en: "Minimum: 5 participants",
        de: "Minimum: 5 Teilnehmende",
        it: "Minimo: 5 partecipanti",
      },
      location: {
        en: "Ginkgo Yoga, Liebenwalder Straße 11, Berlin-Wedding",
        de: "Ginkgo Yoga, Liebenwalder Straße 11, Berlin-Wedding",
        it: "Ginkgo Yoga, Liebenwalder Straße 11, Berlin-Wedding",
      },
    },
  },
  {
    id: "unfolding-the-year-2026",
    icon: Moon,
    gradient: "from-[#D4B95C] to-[#B69724]",
    featured: false,
    past: true,
    email: "ginkgoyogaberlin@gmail.com",
    translations: {
      title: {
        en: "Unfolding the Year",
        de: "Unfolding the Year",
        it: "Unfolding the Year",
      },
      subtitle: {
        en: "~ words through yin ~ · Yin Yoga · Reflective Writing · Sound · with Lucija",
        de: "~ words through yin ~ · Yin Yoga · reflektives Schreiben · Klang · mit Lucija",
        it: "~ words through yin ~ · Yin Yoga · scrittura riflessiva · suono · con Lucija",
      },
      shortDescription: {
        en: "A slow afternoon to pause, reflect on the year behind you and gently turn towards what's next.\n\nThrough Yin Yoga, crystal bowl sounds and reflective writing, we'll make space to listen, release and discover what wants to unfold.",
        de: "Ein langsamer Nachmittag, um innezuhalten, auf das Jahr hinter dir zu schauen und dich sanft dem zuzuwenden, was als Nächstes kommt.\n\nMit Yin Yoga, Kristallklangschalen und reflektierendem Schreiben schaffen wir Raum zum Hören, Loslassen und Entdecken, was sich entfalten möchte.",
        it: "Un pomeriggio lento per fermarsi, riflettere sull’anno alle spalle e voltarsi con delicatezza verso ciò che viene dopo.\n\nAttraverso Yin Yoga, i suoni delle campane di cristallo e la scrittura riflessiva, creiamo spazio per ascoltare, lasciare andare e scoprire ciò che vuole dispiegarsi.",
      },
      description: {
        en: "Before this year ends, you're invited to a slow afternoon: to stop, to look back, and to gently turn toward what's next.\n\nThis is a time to reflect on the year so far, and to release through rest, breath, sound, and the materiality of words.\n\nOver the afternoon, we move through yin poses that gently work along the kidney and bladder meridians, associated in Chinese medicine with winter, rest and what we store for the season ahead. Each pose carries one question, offered as you settle in and held in the body while you breathe. The sounds of crystal bowls open and close each pose, and then we write: a few minutes of reflective journaling, resisting the urge to edit, letting the question answer in its own way. Slowly, pose by pose, the year begins to speak.\n\nWe close with a ritual of three gestures. One thing stays. One accompanies you into the new year. And one finds its way to someone you may not know yet.\n\nThe rest you'll discover in the space.\n\nGood to know\n• No yoga or writing experience needed\n• Nothing needs to be shared aloud unless you want to\n• Paper and pens are provided; bring your own notebook if you like\n• Tea, cookies, coffee — waiting\n• Wear comfortable clothes\n• Held in English; feel free to write in whatever language comes to you\n\nFacilitated by Lucija, from the Ginkgo Yoga team: a yoga teacher, artist, workshop facilitator and coach.",
        de: "Bevor dieses Jahr endet, bist du zu einem langsamen Nachmittag eingeladen: innehalten, zurückschauen und dich sanft dem zuzuwenden, was als Nächstes kommt.\n\nZeit, das Jahr bisher zu reflektieren — und durch Ruhe, Atem, Klang und die Materialität der Worte loszulassen.\n\nÜber den Nachmittag bewegen wir uns durch Yin-Haltungen, die sanft entlang der Nieren- und Blasenmeridiane arbeiten — in der chinesischen Medizin verbunden mit Winter, Ruhe und dem, was wir für die kommende Jahreszeit speichern. Jede Haltung trägt eine Frage, die dich beim Ankommen begleitet und im Körper gehalten wird, während du atmest. Der Klang der Kristallschalen öffnet und schließt jede Haltung; danach schreiben wir: ein paar Minuten reflektierendes Journaling, ohne den Impuls zu korrigieren, und lassen die Frage auf ihre eigene Weise antworten. Pose für Pose beginnt das Jahr zu sprechen.\n\nWir schließen mit einem Ritual aus drei Gesten. Etwas bleibt. Etwas begleitet dich ins neue Jahr. Und etwas findet den Weg zu jemandem, den du vielleicht noch nicht kennst.\n\nDen Rest entdeckst du im Raum.\n\nGut zu wissen\n• Keine Yoga- oder Schreiberfahrung nötig\n• Nichts muss laut geteilt werden, es sei denn, du möchtest\n• Papier und Stifte sind da; bring gerne dein eigenes Notizbuch mit\n• Tee, Kekse, Kaffee — warten schon\n• Bequeme Kleidung tragen\n• Auf Englisch gehalten; schreib gerne in der Sprache, die sich meldet\n\nBegleitet von Lucija aus dem Ginkgo-Yoga-Team: Yogalehrerin, Künstlerin, Workshop-Facilitatorin und Coach.",
        it: "Prima che quest’anno finisca, sei invitata/o a un pomeriggio lento: fermarti, guardare indietro e voltarti con delicatezza verso ciò che viene dopo.\n\nÈ un tempo per riflettere sull’anno finora, e per lasciare andare attraverso riposo, respiro, suono e la materialità delle parole.\n\nNel corso del pomeriggio attraversiamo pose yin che lavorano dolcemente lungo i meridiani di rene e vescica — nella medicina cinese legati all’inverno, al riposo e a ciò che conserviamo per la stagione a venire. Ogni posa porta una domanda, offerta mentre ti sistemerai e tenuta nel corpo mentre respiri. I suoni delle campane di cristallo aprono e chiudono ogni posa; poi scriviamo: pochi minuti di journaling riflessivo, resistendo all’impulso di correggere, lasciando che la domanda risponda a modo suo. Piano piano, posa dopo posa, l’anno inizia a parlare.\n\nChiudiamo con un rituale di tre gesti. Una cosa resta. Una ti accompagna nel nuovo anno. E una trova la strada verso qualcuno che forse non conosci ancora.\n\nIl resto lo scoprirai nello spazio.\n\nBuono a sapersi\n• Non serve esperienza di yoga o di scrittura\n• Niente va condiviso ad alta voce, a meno che tu non lo voglia\n• Carta e penne sono fornite; porta il tuo taccuino se preferisci\n• Tè, biscotti, caffè — ti aspettano\n• Indossa abiti comodi\n• Tenuto in inglese; sentiti liberə di scrivere nella lingua che arriva\n\nFacilitato da Lucija, del team Ginkgo Yoga: insegnante di yoga, artista, facilitatrice di workshop e coach.",
      },
      level: {
        en: "No experience needed · Held in English · Writing in any language welcome.",
        de: "Keine Erfahrung nötig · Auf Englisch gehalten · Schreiben in jeder Sprache willkommen.",
        it: "Nessuna esperienza richiesta · Tenuto in inglese · Scrivere in qualsiasi lingua è benvenuto.",
      },
      date: {
        en: "Saturday, 12 December 2026",
        de: "Samstag, 12. Dezember 2026",
        it: "Sabato 12 dicembre 2026",
      },
      time: {
        en: "15:00–17:30",
        de: "15:00–17:30",
        it: "15:00–17:30",
      },
      earlyBird: {
        en: "Regular: €28–45 (sliding scale)",
        de: "Regular: 28–45 € (Sliding Scale)",
        it: "Regular: 28–45 € (scala mobile)",
      },
      regular: {
        en: "Pay what reflects your year. €38 covers the space and the work; choose above or below as your present allows.",
        de: "Zahle, was dein Jahr widerspiegelt. 38 € decken Raum und Arbeit; wähle darüber oder darunter, wie es dir jetzt möglich ist.",
        it: "Paga ciò che riflette il tuo anno. 38 € coprono lo spazio e il lavoro; scegli sopra o sotto come ti permette il presente.",
      },
      usc: {
        en: "Urban Sports Club / Wellpass: check-in + €20–24 (sliding scale)",
        de: "Urban Sports Club / Wellpass: Check-in + 20–24 € (Sliding Scale)",
        it: "Urban Sports Club / Wellpass: check-in + 20–24 € (scala mobile)",
      },
      spots: {
        en: "Minimum: 5 participants",
        de: "Minimum: 5 Teilnehmende",
        it: "Minimo: 5 partecipanti",
      },
      location: {
        en: "Ginkgo Yoga, Liebenwalder Straße 11, Berlin-Wedding",
        de: "Ginkgo Yoga, Liebenwalder Straße 11, Berlin-Wedding",
        it: "Ginkgo Yoga, Liebenwalder Straße 11, Berlin-Wedding",
      },
    },
  },
  {
    id: "the-space-between-2027",
    icon: Flower2,
    gradient: "from-[#D4B95C] to-[#B69724]",
    featured: true,
    email: "ginkgoyogaberlin@gmail.com",
    bookingUrl: "https://www.eversports.de/org/activity/ff9e72e7-e89f-4c68-b971-0cc2a262561e",
    translations: {
      title: {
        en: "The Space Between",
        de: "The Space Between",
        it: "The Space Between",
      },
      subtitle: {
        en: "A Hatha Yoga Workshop",
        de: "Ein Hatha-Yoga-Workshop",
        it: "Un workshop di Hatha Yoga",
      },
      description: {
        en: "Three hours to slow down, breathe, move, and turn inward.\n\nSometimes, a regular yoga class simply isn’t long enough to explore everything at your own pace. This workshop offers more space to experience traditional Hatha Yoga, with time to stay with the breath, explore classical postures, and find a balance between movement, effort and stillness.\n\nWe’ll begin with breathing exercises and sun salutations before moving through a sequence of traditional Hatha Yoga postures. The practice will gradually lead into deep relaxation, accompanied by singing bowls, and meditation.\n\nRather than rushing from one thing to the next, we’ll allow the afternoon to unfold at an unhurried pace, creating space to reconnect with the body and breath and to experience the quieter side of yoga.\n\nA spacious afternoon of practice, relaxation and stillness — a chance to step away from everyday life and leave feeling grounded and refreshed.",
        de: "Drei Stunden, um zu entschleunigen, zu atmen, sich zu bewegen und nach innen zu wenden.\n\nManchmal reicht eine gewöhnliche Yogastunde einfach nicht aus, um alles im eigenen Tempo zu erkunden. Dieser Workshop bietet mehr Raum, traditionelles Hatha Yoga zu erfahren: Zeit, beim Atem zu bleiben, klassische Haltungen zu erkunden und ein Gleichgewicht zwischen Bewegung, Anstrengung und Stille zu finden.\n\nWir beginnen mit Atemübungen und Sonnengrüßen und gehen dann eine Abfolge traditioneller Hatha-Yoga-Haltungen durch. Die Praxis führt allmählich in eine tiefe Entspannung — begleitet von Klangschalen — und in die Meditation.\n\nStatt von einem zum nächsten zu eilen, lassen wir den Nachmittag in ruhigem Tempo entstehen. So entsteht Raum, um sich wieder mit Körper und Atem zu verbinden und die stillere Seite des Yoga zu erleben.\n\nEin weiter Nachmittag aus Praxis, Entspannung und Stille — die Chance, dem Alltag kurz zu entkommen und geerdet und erfrischt zu gehen.",
        it: "Tre ore per rallentare, respirare, muoversi e rivolgersi verso l’interno.\n\nA volte una lezione di yoga abituale non basta per esplorare tutto al proprio ritmo. Questo workshop offre più spazio per vivere l’Hatha Yoga tradizionale, con il tempo di restare con il respiro, esplorare le posture classiche e trovare un equilibrio tra movimento, impegno e quiete.\n\nInizieremo con esercizi di respirazione e saluti al sole, per poi attraversare una sequenza di posture tradizionali di Hatha Yoga. La pratica condurrà gradualmente a un rilassamento profondo, accompagnato dalle campane tibetane, e alla meditazione.\n\nInvece di passare in fretta da una cosa all’altra, lasceremo che il pomeriggio si svolga senza fretta, creando lo spazio per riconnettersi con il corpo e il respiro e per vivere il lato più quieto dello yoga.\n\nUn pomeriggio ampio di pratica, rilassamento e quiete — l’occasione di allontanarsi dalla vita di tutti i giorni e di uscire sentendosi radicati e rinnovati.",
      },
      level: {
        en: "Suitable for practitioners with some yoga experience. This workshop is not intended as a first introduction to yoga.",
        de: "Geeignet für Praktizierende mit etwas Yoga-Erfahrung. Dieser Workshop ist nicht als erste Einführung ins Yoga gedacht.",
        it: "Adatto a chi ha già un po’ di esperienza di yoga. Questo workshop non è pensato come prima introduzione allo yoga.",
      },
      date: {
        en: "Saturday, 23 January 2027",
        de: "Samstag, 23. Januar 2027",
        it: "Sabato 23 gennaio 2027",
      },
      time: {
        en: "14:30–17:30",
        de: "14:30–17:30",
        it: "14:30–17:30",
      },
      earlyBird: {
        en: "€25–75 sliding scale",
        de: "25–75 € Sliding Scale",
        it: "25–75 € a scala mobile",
      },
      regular: {
        en: "",
        de: "",
        it: "",
      },
      usc: {
        en: "Urban Sports Club / Wellpass: check-in + €15–75 sliding scale",
        de: "Urban Sports Club / Wellpass: Check-in + 15–75 € Sliding Scale",
        it: "Urban Sports Club / Wellpass: check-in + 15–75 € a scala mobile",
      },
      spots: {
        en: "Advance booking required.",
        de: "Voranmeldung erforderlich.",
        it: "Prenotazione anticipata obbligatoria.",
      },
      location: {
        en: "Ginkgo Yoga, Liebenwalder Straße 11, Berlin-Wedding",
        de: "Ginkgo Yoga, Liebenwalder Straße 11, Berlin-Wedding",
        it: "Ginkgo Yoga, Liebenwalder Straße 11, Berlin-Wedding",
      },
    },
  },
  {
    id: "the-body-in-becoming-2027",
    icon: Theater,
    gradient: "from-[#D4B95C] to-[#B69724]",
    featured: true,
    email: "ginkgoyogaberlin@gmail.com",
    translations: {
      title: {
        en: "The Body in Becoming",
        de: "The Body in Becoming",
        it: "The Body in Becoming",
      },
      subtitle: {
        en: "An artistic enquiry into perception, movement, time, space and healing · with Nadia Tsulukidze",
        de: "Eine künstlerische Untersuchung von Wahrnehmung, Bewegung, Zeit, Raum und Heilung · mit Nadia Tsulukidze",
        it: "Un’indagine artistica su percezione, movimento, tempo, spazio e guarigione · con Nadia Tsulukidze",
      },
      shortDescription: {
        en: "Under what conditions can an artistic practice become a healing practice?\n\nInspired by Antonin Artaud’s concept of the “body without organs”, this workshop explores the body as a living, temporary sculpture — an encounter between the body that has been, the body that is emerging, and the body that might become.",
        de: "Unter welchen Bedingungen kann eine künstlerische Praxis zu einer heilenden Praxis werden?\n\nInspiriert von Antonin Artauds Konzept des „Körpers ohne Organe“ erkundet dieser Workshop den Körper als lebendige, temporäre Skulptur — eine Begegnung zwischen dem Körper, der gewesen ist, dem Körper, der entsteht, und dem Körper, der werden könnte.",
        it: "A quali condizioni una pratica artistica può diventare una pratica di guarigione?\n\nIspirato al concetto di „corpo senza organi“ di Antonin Artaud, questo workshop esplora il corpo come scultura viva e temporanea — un incontro tra il corpo che è stato, il corpo che sta emergendo e il corpo che potrebbe divenire.",
      },
      description: {
        en: "Under what conditions can an artistic practice become a healing practice?\nCan expanding our creative possibilities also expand our possibilities of being and becoming?\n\nInspired by Antonin Artaud’s concept of the “body without organs”, this workshop explores the body not as a fixed entity, but as a living, temporary sculpture — continuously emerging through sensation, movement, imagination and its relationship with time and space.\n\nA body carries its history through its habits, gestures, rhythms and learned possibilities. Yet it also carries an openness towards what has not yet happened.\n\nThe temporary sculpture is therefore both a spatial and a temporal composition, an encounter between:\n• The body that has been\n• The body that is emerging\n• The body that might become\n\nThrough dance, performance, improvisation, breath, sound and touch, we will investigate the reciprocal relationship between perception and movement.\n\nWhen does perception become movement, and when does movement become a means of perceiving differently?\n\nWhat remains when a movement stops?\nCan memory and imagination become choreographic forces transforming the self?",
        de: "Unter welchen Bedingungen kann eine künstlerische Praxis zu einer heilenden Praxis werden?\nKann die Erweiterung unserer kreativen Möglichkeiten auch unsere Möglichkeiten des Seins und Werdens erweitern?\n\nInspiriert von Antonin Artauds Konzept des „Körpers ohne Organe“ erkundet dieser Workshop den Körper nicht als feste Einheit, sondern als lebendige, temporäre Skulptur — die fortwährend durch Empfindung, Bewegung, Imagination und ihre Beziehung zu Zeit und Raum entsteht.\n\nEin Körper trägt seine Geschichte in seinen Gewohnheiten, Gesten, Rhythmen und erlernten Möglichkeiten. Und doch trägt er auch eine Offenheit für das, was noch nicht geschehen ist.\n\nDie temporäre Skulptur ist daher sowohl eine räumliche als auch eine zeitliche Komposition, eine Begegnung zwischen:\n• Dem Körper, der gewesen ist\n• Dem Körper, der entsteht\n• Dem Körper, der werden könnte\n\nDurch Tanz, Performance, Improvisation, Atem, Klang und Berührung untersuchen wir das wechselseitige Verhältnis von Wahrnehmung und Bewegung.\n\nWann wird Wahrnehmung zu Bewegung, und wann wird Bewegung zu einem Mittel, anders wahrzunehmen?\n\nWas bleibt, wenn eine Bewegung aufhört?\nKönnen Erinnerung und Imagination zu choreografischen Kräften werden, die das Selbst verwandeln?",
        it: "A quali condizioni una pratica artistica può diventare una pratica di guarigione?\nAmpliare le nostre possibilità creative può ampliare anche le nostre possibilità di essere e di divenire?\n\nIspirato al concetto di „corpo senza organi“ di Antonin Artaud, questo workshop esplora il corpo non come entità fissa, ma come scultura viva e temporanea — che emerge continuamente attraverso sensazione, movimento, immaginazione e la sua relazione con il tempo e lo spazio.\n\nUn corpo porta con sé la propria storia nelle abitudini, nei gesti, nei ritmi e nelle possibilità apprese. Eppure porta con sé anche un’apertura verso ciò che non è ancora accaduto.\n\nLa scultura temporanea è quindi sia una composizione spaziale sia temporale, un incontro tra:\n• Il corpo che è stato\n• Il corpo che sta emergendo\n• Il corpo che potrebbe divenire\n\nAttraverso danza, performance, improvvisazione, respiro, suono e tocco, indagheremo la relazione reciproca tra percezione e movimento.\n\nQuando la percezione diventa movimento, e quando il movimento diventa un modo di percepire diversamente?\n\nCosa resta quando un movimento si ferma?\nLa memoria e l’immaginazione possono diventare forze coreografiche che trasformano il sé?",
      },
      level: {
        en: "Open to everyone — no dance or performance experience needed.",
        de: "Offen für alle — keine Tanz- oder Performance-Erfahrung nötig.",
        it: "Aperto a tuttə — non serve esperienza di danza o performance.",
      },
      date: {
        en: "Saturday, 6 February 2027",
        de: "Samstag, 6. Februar 2027",
        it: "Sabato 6 febbraio 2027",
      },
      time: {
        en: "16:00–18:00",
        de: "16:00–18:00",
        it: "16:00–18:00",
      },
      earlyBird: {
        en: "Donation-based €15–75",
        de: "Auf Spendenbasis 15–75 €",
        it: "Su donazione 15–75 €",
      },
      regular: {
        en: "",
        de: "",
        it: "",
      },
      usc: {
        en: "",
        de: "",
        it: "",
      },
      spots: {
        en: "Advance booking required.",
        de: "Voranmeldung erforderlich.",
        it: "Prenotazione anticipata obbligatoria.",
      },
      location: {
        en: "Ginkgo Yoga, Liebenwalder Straße 11, Berlin-Wedding",
        de: "Ginkgo Yoga, Liebenwalder Straße 11, Berlin-Wedding",
        it: "Ginkgo Yoga, Liebenwalder Straße 11, Berlin-Wedding",
      },
    },
  },
  {
    id: "open-house-2026",
    icon: Coffee,
    gradient: "from-[#D4B95C] to-[#B69724]",
    featured: false,
    past: true,
    email: "ginkgoyogaberlin@gmail.com",
    translations: {
      title: {
        en: "Yin Yoga + Words (Max 20 spots)",
        de: "Yin Yoga + Worte (Max. 20 Plätze)",
        it: "Yin Yoga + Parole (Max. 20 posti)",
      },
      subtitle: {
        en: "Open House · Get to know our studio",
        de: "Open House · Lerne unser Studio kennen",
        it: "Open House · Conosci il nostro studio",
      },
      description: {
        en: "We are opening our doors. Come by and get to know our yoga studio in a relaxed atmosphere. Enjoy tea & snacks, take a look at our rooms, and get into conversation with us and others from the neighborhood. Whether you practice yoga or are simply curious — we look forward to meeting you.",
        de: "Wir öffnen unsere Türen. Komm vorbei und lerne unser Yogastudio in entspannter Atmosphäre kennen. Genieße Tee & Snacks, wirf einen Blick in unsere Räume und komm mit uns und anderen aus der Nachbarschaft ins Gespräch. Ob du Yoga praktizierst oder einfach neugierig bist – wir freuen uns darauf, dich kennenzulernen.",
        it: "Apriamo le nostre porte. Vieni a conoscere il nostro studio di yoga in un'atmosfera rilassata. Goditi tè e snack, dai un'occhiata ai nostri spazi e fai due chiacchiere con noi e con altre persone del quartiere. Che tu pratichi yoga o sia semplicemente curioso/a — non vediamo l'ora di conoscerti.",
      },
      level: {
        en: "Come and go whenever you like.",
        de: "Komm und geh, wann du möchtest.",
        it: "Vieni e vai quando preferisci.",
      },
      date: {
        en: "Sunday, July 26, 2026",
        de: "Sonntag, den 26.07.2026",
        it: "Domenica 26 luglio 2026",
      },
      time: {
        en: "Open House 14:00-17:00",
        de: "Open House 14:00-17:00",
        it: "Open House 14:00-17:00",
      },
      earlyBird: {
        en: "Free entry, everyone is welcome.",
        de: "Eintritt frei, alle sind willkommen.",
        it: "Ingresso libero, tutti sono i benvenuti.",
      },
      regular: {
        en: "",
        de: "",
        it: "",
      },
      usc: {
        en: "To close: share a poem, a short text, or simply listen.",
        de: "Zum Ausklang: Teile ein Gedicht, einen kurzen Text oder höre einfach zu.",
        it: "Per concludere: condividi una poesia, un breve testo o semplicemente ascolta.",
      },
      spots: {
        en: "Liebenwalder Str. 11, 13347 – Aufgang D. All are welcome. Open Yoga Class: Yin + Words — Max. 20 spots, reserve via e-mail or directly on the day :)",
        de: "Liebenwalder Str. 11, 13347 – Aufgang D. Alle sind herzlich willkommen. Offene Yogastunde: Yin + Worte — Max. 20 Plätze, reserviere per E-Mail oder direkt am Tag selbst :)",
        it: "Liebenwalder Str. 11, 13347 – Aufgang D. Tutti sono i benvenuti. Lezione di Yoga Aperta: Yin + Parole — Max. 20 posti, prenota via e-mail o direttamente in giornata :)",
      },
    },
  },
  {
    id: "equinox-108-sun-salutations",
    icon: Sun,
    gradient: "from-[#D4B95C] to-[#B69724]",
    past: true,
    email: "ginkgoyogaberlin@gmail.com",
    translations: {
      title: {
        en: "108 Sun Salutations",
        de: "108 Sonnengrüße",
        it: "108 Saluti al Sole",
      },
      subtitle: {
        en: "Equinox Yoga Ritual",
        de: "Äquinoktium Yoga Ritual",
        it: "Rituale Yoga dell'Equinozio",
      },
      description: {
        en: "Join us for a powerful and meditative yoga practice to honor the equinox — a moment of balance, transition, and renewal. We will move together through 108 Sun Salutations, guided by breath, rhythm, and collective energy. A strong yet mindful practice.",
        de: "Nimm an einer kraftvollen und meditativen Yoga-Praxis teil, um die Tagundnachtgleiche zu ehren — einen Moment des Gleichgewichts, des Übergangs und der Erneuerung. Wir werden gemeinsam 108 Sonnengrüße durchführen, geleitet von Atem, Rhythmus und kollektiver Energie. Eine starke, aber achtsame Praxis.",
        it: "Unisciti a noi per una pratica yoga potente e meditativa per onorare l'equinozio — un momento di equilibrio, transizione e rinnovamento. Ci muoveremo insieme attraverso 108 Saluti al Sole, guidati dal respiro, dal ritmo e dall'energia collettiva. Una pratica forte ma consapevole.",
      },
      level: {
        en: "For practitioners with some yoga experience",
        de: "Für Praktizierende mit etwas Yoga-Erfahrung",
        it: "Per praticanti con qualche esperienza di yoga",
      },
      date: {
        en: "Saturday, March 21",
        de: "Samstag, 21. März",
        it: "Sabato 21 marzo",
      },
      time: {
        en: "15:30-17:30",
        de: "15:30-17:30",
        it: "15:30-17:30",
      },
      earlyBird: {
        en: "Donation, or Urban Sports Club / Wellpass check-in + optional donation",
        de: "Spende, oder Urban Sports Club / Wellpass Check-in + optionale Spende",
        it: "Donazione, oppure Urban sports club / Wellpass check-in + donazione facoltativa",
      },
      regular: {
        en: "",
        de: "",
        it: "",
      },
      usc: {
        en: "",
        de: "",
        it: "",
      },
      spots: {
        en: "Thank you to everyone who joined us for this practice.",
        de: "Danke an alle, die an dieser Praxis teilgenommen haben.",
        it: "Grazie a tutti coloro che hanno partecipato a questa pratica.",
      },
    },
  },
];

import {
  ChevronDown,
  Globe,
  Mail,
  MapPin,
  Check,
  Gift,
  Theater,
  Coffee,
  GraduationCap,
  Calendar,
  Sun,
  Clock,
  Users,
  Flower2,
  Moon,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { BrandCoinSwitcher, SiteModeProvider, useSiteMode } from "@/components/site-mode"
import { KidsSite } from "@/components/kids-site"
import dynamic from 'next/dynamic'

type Language = "en" | "de" | "it"

interface Translations {
  [key: string]: {
    en: string | string[];
    de: string | string[];
    it: string | string[];
  };
}

const translations: Translations = {
  // Navigation
  home: { en: "Home", de: "Startseite", it: "Home" },
  about: { en: "About", de: "Über uns", it: "Chi siamo" },
  schedule: { en: "Schedule", de: "Terminplan", it: "Programma" },
  pricing: { en: "Prices", de: "Preise", it: "Prezzi" },
  team: { en: "Team", de: "Team", it: "Team" },
  events: { en: "Workshops", de: "Workshops", it: "Workshop" },
  contact: { en: "Contact", de: "Kontakt", it: "Contatti" },

  // Hero Section
  heroTitle: {
    en: "Like the ginkgo tree — steady, spacious, alive.",
    de: "Wie der Ginkgo-Baum — beständig, geräumig, lebendig.",
    it: "Come l'albero di ginkgo — stabile, spazioso, vivo.",
  },
  heroSubtitle: {
    en: "We offer yoga and mindfulness rooted in kindness and awareness. Ginkgo Yoga is a space to grow quietly, in your own way — supported by breath, movement, and community.",
    de: "Wir bieten Yoga und Achtsamkeit, verwurzelt in Güte und Bewusstsein. Ginkgo Yoga ist ein Raum, um ruhig zu wachsen, auf deine eigene Art — unterstützt von Atem, Bewegung und Gemeinschaft.",
    it: "Offriamo yoga e mindfulness radicati nella gentilezza e nella consapevolezza. Ginkgo Yoga è più di uno studio — è uno spazio tranquillo e creativo per la presenza, la bellezza e la comunità.",
  },
  heroWordOfMouth: {
    en: "Ginkgo Yoga grows quietly, off social media - thank you for finding us through word of mouth.",
    de: "Ginkgo Yoga wächst ruhig, abseits der sozialen Medien - danke, dass Sie uns durch Mundpropaganda gefunden haben.",
    it: "Ginkgo Yoga cresce silenziosamente, lontano dai social media - grazie per averci trovato attraverso il passaparola.",
  },
  startJourney: {
    en: "Schedule",
    de: "Terminplan",
    it: "Programma",
  },

  // About Section
  aboutTitle: {
    en: "About Ginkgo Yoga",
    de: "Über Ginkgo Yoga",
    it: "Su Ginkgo Yoga",
  },
  aboutText: {
    en: "Ginkgo Yoga is more than a studio — it's a quiet, creative space for presence, beauty, and community. You're warmly invited to stay after class for tea, conversation, or simply to sit. We believe in community as practice — where ideas, stories, and stillness can be shared equally. Our space is also open to rent for artistic and movement-based projects — from theatre, dance, and art to circus and other creative forms that bring people together through beauty and expression. We value fairness, kindness, and authenticity — and every teacher at Ginkgo is encouraged to teach in a way that resonates with their own truth and voice.",
    de: "Ginkgo Yoga ist mehr als ein Studio — es ist ein ruhiger, kreativer Raum für Präsenz, Schönheit und Gemeinschaft. Du bist herzlich eingeladen, nach dem Kurs für Tee, Gespräche oder einfach zum Sitzen zu bleiben. Wir glauben an Gemeinschaft als Praxis — wo Ideen, Geschichten und Stille gleichermaßen geteilt werden können. Unser Raum steht auch zur Miete für künstlerische und bewegungsbasierte Projekte zur Verfügung — von Theater, Tanz und Kunst bis hin zu Zirkus und anderen kreativen Formen, die Menschen durch Schönheit und Ausdruck zusammenbringen. Wir schätzen Fairness, Freundlichkeit und Authentizität — und jeder Lehrer bei Ginkgo wird ermutigt, auf eine Weise zu unterrichten, die mit seiner eigenen Wahrheit und Stimme in Resonanz steht.",
    it: "Ginkgo Yoga è più di uno studio — è uno spazio tranquillo e creativo per la presenza, la bellezza e la comunità. Sei calorosamente invitato a rimanere dopo la lezione per il tè, la conversazione o semplicemente per sederti. Crediamo nella comunità come pratica — dove idee, storie e quiete possono essere condivise equamente. Il nostro spazio è anche disponibile per l'affitto per progetti artistici e basati sul movimento — dal teatro, danza e arte al circo e altre forme creative che uniscono le persone attraverso la bellezza e l'espressione. Apprezziamo l'equità, la gentilezza e l'autenticità — e ogni insegnante di Ginkgo è incoraggiato a insegnare in un modo che risuoni con la propria verità e voce.",
  },

  // Pricing Section
  pricingTitle: {
    en: "Prices",
    de: "Preise",
    it: "Prezzi",
  },
  pricingSubtitle: {
    en: "Choose the membership option that works best for you",
    de: "Wählen Sie die Mitgliedschaftsoption, die am besten zu Ihnen passt",
    it: "Scegli l'opzione di membership che funziona meglio per te",
  },
  selectPlan: {
    en: "Begin Journey",
    de: "Reise beginnen",
    it: "Inizia Viaggio",
  },
  perMonth: {
    en: "per month",
    de: "pro Monat",
    it: "al mese",
  },
  mostPopular: {
    en: "Most Popular",
    de: "Beliebteste",
    it: "Più Popolare",
  },
  monthly: {
    en: "Monthly",
    de: "Monatlich",
    it: "Mensile",
  },
  yearly: {
    en: "Yearly",
    de: "Jährlich",
    it: "Annuale",
  },
  passes: {
    en: "Passes",
    de: "Karten",
    it: "Abbonamenti",
  },
  save: {
    en: "Save",
    de: "Sparen",
    it: "Risparmia",
  },
  discount: {
    en: "discount",
    de: "Rabatt",
    it: "sconto",
  },
  perYear: {
    en: "per year",
    de: "pro Jahr",
    it: "all'anno",
  },
  monthlyTotal: {
    en: "Monthly total",
    de: "Monatlich gesamt",
    it: "Totale mensile",
  },
  yearlyTotal: {
    en: "Yearly total",
    de: "Jährlich gesamt",
    it: "Totale annuo",
  },
  youSave: {
    en: "You save",
    de: "Sie sparen",
    it: "Risparmi",
  },
  studentDiscountNote: {
    en: "* 20% student discount available",
    de: "* 20% Studentenrabatt verfügbar",
    it: "* Sconto studente del 20% disponibile",
  },

  // Workshops Section
  eventsTitle: {
    en: "Upcoming Workshops",
    de: "Kommende Workshops",
    it: "Prossimi Workshop",
  },
  eventsSubtitle: {
    en: "Join us for special yoga workshops and community gatherings",
    de: "Nimm an besonderen Yoga-Workshops und Gemeinschaftstreffen teil",
    it: "Unisciti a noi per workshop di yoga speciali e incontri della comunità",
  },
  eventReserve: {
    en: "Reserve your spot",
    de: "Reserviere deinen Platz",
    it: "Prenota il tuo posto",
  },
  eventBook: {
    en: "Book on Eversports",
    de: "Auf Eversports buchen",
    it: "Prenota su Eversports",
  },
  eventsPastTitle: {
    en: "Past workshops",
    de: "Vergangene Workshops",
    it: "Workshop passati",
  },
  eventPastBadge: {
    en: "Past workshop",
    de: "Vergangener Workshop",
    it: "Workshop passato",
  },
  eventMore: {
    en: "More…",
    de: "Mehr…",
    it: "Altro…",
  },
  eventLess: {
    en: "Show less",
    de: "Weniger anzeigen",
    it: "Mostra meno",
  },

  // Contact Section
  contactTitle: {
    en: "Contact Us",
    de: "Kontaktiere uns",
    it: "Contattaci",
  },
  address: {
    en: "Liebenwalder Str. 11, 13347 Berlin | Located in the quiet backyard (Hinterhof), entrance D.",
    de: "Liebenwalder Str. 11, 13347 Berlin | Aufgang \"D\" (Hinterhof)",
    it: "Liebenwalder Str. 11, 13347 Berlin | Situato nel tranquillo cortile (Hinterhof), ingresso D.",
  },
  studioName: {
    en: "Ginkgo Yoga",
    de: "Ginkgo Yoga",
    it: "Ginkgo Yoga",
  },
  // Add new translations for contact form
  sendMessage: {
    en: "Send Message",
    de: "Nachricht senden",
    it: "Invia messaggio",
  },
  name: {
    en: "Name",
    de: "Name",
    it: "Nome",
  },
  email: {
    en: "Email",
    de: "E-Mail",
    it: "Email",
  },
  message: {
    en: "Message",
    de: "Nachricht",
    it: "Messaggio",
  },
  newsletterLink: {
    en: "Newsletter",
    de: "Newsletter",
    it: "Newsletter",
  },
  newsletterTitle: {
    en: "Join our newsletter",
    de: "Newsletter abonnieren",
    it: "Iscriviti alla newsletter",
  },
  newsletterText: {
    en: "A note now and then about classes, open days, and gatherings.",
    de: "Ab und zu eine Nachricht zu Kursen, Tagen der offenen Tür und Treffen.",
    it: "Ogni tanto una nota su lezioni, open day e incontri.",
  },
  newsletterSubscribe: {
    en: "Subscribe",
    de: "Abonnieren",
    it: "Iscriviti",
  },
  newsletterLater: {
    en: "Not now",
    de: "Nicht jetzt",
    it: "Non ora",
  },
  newsletterClose: {
    en: "Close",
    de: "Schließen",
    it: "Chiudi",
  },

  // Ginkgo Kids
  kidsHeroTitle: {
    en: "Ginkgo Kids",
    de: "Ginkgo Kids",
    it: "Ginkgo Kids",
  },
  kidsHeroTagline: {
    en: "Gentle time together.",
    de: "Sanfte Zeit miteinander.",
    it: "Tempo dolce insieme.",
  },
  kidsHeroSub: {
    en: "Music and yoga for little ones at Ginkgo Yoga.",
    de: "Musik und Yoga für die Kleinen bei Ginkgo Yoga.",
    it: "Musica e yoga per i più piccoli da Ginkgo Yoga.",
  },
  kidsTabLittleHumans: {
    en: "Little Humans Singing",
    de: "Little Humans Singing",
    it: "Little Humans Singing",
  },
  kidsTabLittleHumansAge: {
    en: "0–18 mo",
    de: "0–18 Mon.",
    it: "0–18 mesi",
  },
  kidsTabLittleHumansYoga: {
    en: "Little Humans Yoga",
    de: "Little Humans Yoga",
    it: "Little Humans Yoga",
  },
  kidsTabLittleHumansYogaAge: {
    en: "2–5 yrs",
    de: "2–5 J.",
    it: "2–5 anni",
  },
  kidsTabKidsYoga: {
    en: "Kids Yoga",
    de: "Kids Yoga",
    it: "Kids Yoga",
  },
  kidsTabKidsYogaAge: {
    en: "4–7 yrs",
    de: "4–7 J.",
    it: "4–7 anni",
  },
  kidsTabAria: {
    en: "Choose a kids offering",
    de: "Kinderangebot wählen",
    it: "Scegli un’offerta per bambini",
  },

  // Little Humans Singing
  kidsEventTitle: {
    en: "Little Humans Singing (0–18 months)",
    de: "Little Humans Singing (0–18 Monate)",
    it: "Little Humans Singing (0–18 mesi)",
  },
  kidsEventAgeBadge: {
    en: "0–18 months",
    de: "0–18 Monate",
    it: "0–18 mesi",
  },
  kidsEventBlurb: {
    en: "A playful music circle with songs in different languages for babies and their grown ups.",
    de: "Ein spielerischer Musikkreis mit Liedern in verschiedenen Sprachen für Babys und ihre Erwachsenen.",
    it: "Un cerchio musicale giocoso con canzoni in lingue diverse per bebè e i loro adulti.",
  },
  kidsEventWhen: {
    en: "Every Thursday",
    de: "Jeden Donnerstag",
    it: "Ogni giovedì",
  },
  kidsEventTime: {
    en: "10:45 AM",
    de: "10:45 Uhr",
    it: "10:45",
  },
  kidsEventAge: {
    en: "Recommended for babies 0 to 18 months",
    de: "Empfohlen für Babys von 0 bis 18 Monaten",
    it: "Consigliato per bebè da 0 a 18 mesi",
  },
  kidsEventLang: {
    en: "Session in English | Donation based",
    de: "Auf Englisch | Auf Spendenbasis",
    it: "In inglese | Su donazione",
  },
  kidsEventCarrier: {
    en: "Please bring a baby carrier",
    de: "Bitte eine Babytrage mitbringen",
    it: "Porta un marsupio",
  },
  kidsEventDropIn: {
    en: "No sign up needed, just show up!",
    de: "Keine Anmeldung nötig — einfach vorbeikommen!",
    it: "Niente iscrizione — venite e basta!",
  },
  kidsEventWinter: {
    en: "Back on Thursday, 21 January!",
    de: "Wieder ab Donnerstag, 21. Januar!",
    it: "Di nuovo da giovedì 21 gennaio!",
  },

  // Little Humans Yoga
  kidsLittleHumansYogaTitle: {
    en: "Little Humans Yoga",
    de: "Little Humans Yoga",
    it: "Little Humans Yoga",
  },
  kidsLittleHumansYogaAgeBadge: {
    en: "2–5 years",
    de: "2–5 Jahre",
    it: "2–5 anni",
  },
  kidsLittleHumansYogaBlurb: {
    en: "A gentle, playful yoga session for 2 to 5 year olds & their grown-ups.",
    de: "Eine sanfte, spielerische Yoga-Stunde für Kinder von 2 bis 5 Jahren & ihre Erwachsenen.",
    it: "Una sessione di yoga dolce e giocosa per bambini dai 2 ai 5 anni e i loro adulti.",
  },
  kidsLittleHumansYogaWhen: {
    en: "Every Sunday",
    de: "Jeden Sonntag",
    it: "Ogni domenica",
  },
  kidsLittleHumansYogaTime: {
    en: "15:15",
    de: "15:15 Uhr",
    it: "15:15",
  },
  kidsLittleHumansYogaLang: {
    en: "Session in English",
    de: "Stunde auf Englisch",
    it: "Sessione in inglese",
  },
  kidsLittleHumansYogaDonation: {
    en: "Donation-based",
    de: "Auf Spendenbasis",
    it: "Su donazione",
  },
  kidsLittleHumansYogaUpdates: {
    en: "Please check for updates before attending.",
    de: "Bitte vor der Teilnahme nach aktuellen Updates schauen.",
    it: "Controlla eventuali aggiornamenti prima di partecipare.",
  },
  kidsLittleHumansYogaBooking: {
    en: "Booking required — get in touch to reserve your place!",
    de: "Anmeldung erforderlich — melde dich bei uns, um deinen Platz zu reservieren!",
    it: "Prenotazione obbligatoria — contattaci per riservare il tuo posto!",
  },
  kidsLittleHumansYogaWinter: {
    en: "Winter break: 4–23 January. Back on 24 January. Classes on 27 December and 3 January take place as usual. Please book your spot!",
    de: "Winterferien: 4.–23. Januar. Wieder ab 24. Januar. Die Stunden am 27. Dezember und 3. Januar finden wie gewohnt statt. Bitte reserviere deinen Platz!",
    it: "Pausa invernale: 4–23 gennaio. Di nuovo dal 24 gennaio. Le lezioni del 27 dicembre e del 3 gennaio si tengono come di consueto. Prenota il tuo posto!",
  },
  kidsLittleHumansYogaStroller: {
    en: "Important: No space for strollers (Kinderwagen) — please do not bring a stroller.",
    de: "Wichtig: Kein Platz für Kinderwagen — bitte keinen Kinderwagen mitbringen.",
    it: "Importante: non c’è spazio per i passeggini (Kinderwagen) — si prega di non portarlo.",
  },
  kidsLittleHumansYogaWhatsApp: {
    en: "Book via WhatsApp",
    de: "Über WhatsApp anmelden",
    it: "Prenota su WhatsApp",
  },
  kidsLittleHumansYogaMailSubject: {
    en: "Little Humans Yoga",
    de: "Little Humans Yoga",
    it: "Little Humans Yoga",
  },

  // Kids Yoga
  kidsYogaTitle: {
    en: "Kids Yoga",
    de: "Kids Yoga",
    it: "Kids Yoga",
  },
  kidsYogaAgeBadge: {
    en: "4–7 years",
    de: "4–7 Jahre",
    it: "4–7 anni",
  },
  kidsYogaBlurb: {
    en: "Ready to meet other children, play and do yoga together? This is your space to move, explore and discover: we’ll turn into animals and shapes, sing, dance, laugh, breathe and get creative together.",
    de: "Bereit, andere Kinder kennenzulernen, zu spielen und gemeinsam Yoga zu machen? Hier ist euer Raum zum Bewegen, Entdecken und Ausprobieren: Wir werden zu Tieren und Formen, singen, tanzen, lachen, atmen und zusammen kreativ sein.",
    it: "Pronti a conoscere altri bambini, giocare e fare yoga insieme? Questo è il vostro spazio per muovervi, esplorare e scoprire: diventeremo animali e forme, canteremo, balleremo, rideremo, respireremo e creeremo insieme.",
  },
  kidsYogaAgeLine: {
    en: "A playful yoga, movement & mindfulness practice for children aged 4–7.",
    de: "Eine spielerische Yoga-, Bewegungs- und Achtsamkeitspraxis für Kinder von 4–7 Jahren.",
    it: "Una pratica giocosa di yoga, movimento e mindfulness per bambini dai 4 ai 7 anni.",
  },
  kidsYogaWhen: {
    en: "Starting 2 February · every Tuesday 16:15–17:15",
    de: "Ab 2. Februar · jeden Dienstag 16:15–17:15",
    it: "Dal 2 febbraio · ogni martedì 16:15–17:15",
  },
  kidsYogaWhenDay: {
    en: "Every Tuesday",
    de: "Jeden Dienstag",
    it: "Ogni martedì",
  },
  kidsYogaTime: {
    en: "16:15–17:15",
    de: "16:15–17:15 Uhr",
    it: "16:15–17:15",
  },
  kidsYogaStart: {
    en: "Starting 2 February",
    de: "Ab 2. Februar",
    it: "Dal 2 febbraio",
  },
  kidsYogaLang: {
    en: "Session in German / English",
    de: "Stunde auf Deutsch / Englisch",
    it: "Sessione in tedesco / inglese",
  },
  kidsYogaParents: {
    en: "Without parents (usually after the first class)",
    de: "Ohne Eltern (meist ab der zweiten Stunde)",
    it: "Senza genitori (di solito dalla seconda lezione)",
  },
  kidsYogaDonation: {
    en: "Donation-based",
    de: "Auf Spendenbasis",
    it: "Su donazione",
  },
  kidsYogaStroller: {
    en: "Please note: We don’t have space for strollers (Kinderwagen).",
    de: "Bitte beachten: Wir haben keinen Platz für Kinderwagen.",
    it: "Nota: non abbiamo spazio per i passeggini (Kinderwagen).",
  },
  kidsYogaMailSubject: {
    en: "Kids Yoga",
    de: "Kids Yoga",
    it: "Kids Yoga",
  },
  kidsYogaTeacherLabel: {
    en: "Yoga with Benjamin",
    de: "Yoga mit Benjamin",
    it: "Yoga con Benjamin",
  },
  kidsYogaTeacherHint: {
    en: "Teacher",
    de: "Lehrer",
    it: "Insegnante",
  },

  kidsAddressStudio: {
    en: "Ginkgo Yoga",
    de: "Ginkgo Yoga",
    it: "Ginkgo Yoga",
  },
  kidsAddressLine: {
    en: "Liebenwalder Str. 11, Aufgang D, 13347 Berlin",
    de: "Liebenwalder Str. 11, Aufgang D, 13347 Berlin",
    it: "Liebenwalder Str. 11, Aufgang D, 13347 Berlin",
  },
  kidsContactWrite: {
    en: "Write with questions",
    de: "Schreib uns deine Fragen",
    it: "Scrivi le tue domande",
  },
  kidsContactCall: {
    en: "Call us",
    de: "Ruf uns an",
    it: "Chiamaci",
  },
  kidsContactPhone: {
    en: "+49 151 2969 3732",
    de: "+49 151 2969 3732",
    it: "+49 151 2969 3732",
  },
  kidsYogaContactPhone: {
    en: "01577 3625280",
    de: "01577 3625280",
    it: "01577 3625280",
  },
  kidsFooterNote: {
    en: "Part of Ginkgo Yoga · Berlin",
    de: "Teil von Ginkgo Yoga · Berlin",
    it: "Parte di Ginkgo Yoga · Berlino",
  },

  // Stats
  students: { en: "Awakened Souls", de: "Erwachte Seelen", it: "Anime Risvegliate" },
  classes_count: { en: "Sacred Gatherings", de: "Heilige Versammlungen", it: "Raduni Sacri" },
  // Team member translations are now included directly in the teamMembers array

  // Pricing Plans
  yearUnlimited: {
    en: "1 Year Unlimited",
    de: "1 Jahr Unbegrenzt",
    it: "1 Anno Illimitato"
  },
  validMonths: {
    en: "Valid for 12 months",
    de: "Gültig für 12 Monate",
    it: "Valido per 12 mesi"
  },
  everyMonth: {
    en: "every month",
    de: "jeden Monat",
    it: "ogni mese"
  },
  unlimitedAccess: {
    en: "Unlimited access to all classes",
    de: "Unbegrenzter Zugang zu allen Kursen",
    it: "Accesso illimitato a tutte le lezioni"
  },
  monthsValidity: {
    en: "12 months validity",
    de: "12 Monate Gültigkeit",
    it: "Validità 12 mesi"
  },
  bestValue: {
    en: "Best value for regular practitioners",
    de: "Bester Wert für regelmäßige Praktizierende",
    it: "Miglior valore per i praticanti regolari"
  },
  tenClassPass: {
    en: "12 Class Pass",
    de: "12er Karte",
    it: "Abbonamento 12 Lezioni"
  },
  validSixMonths: {
    en: "Valid for 6 months",
    de: "Gültig für 6 Monate",
    it: "Valido per 6 mesi"
  },
  tenClasses: {
    en: "12 classes included",
    de: "12 Kurse inklusive",
    it: "12 lezioni incluse"
  },
  sixMonthsUse: {
    en: "6 months to use",
    de: "6 Monate nutzbar",
    it: "6 mesi per utilizzare"
  },
  perfectRegular: {
    en: "Perfect for regular practice",
    de: "Perfekt für regelmäßige Praxis",
    it: "Perfetto per la pratica regolare"
  },
  giftCard: {
    en: "5 - Gift Card",
    de: "5er Geschenkkarte",
    it: "5 - Carta Regalo"
  },
  validOneYear: {
    en: "Valid for one year",
    de: "Gültig für ein Jahr",
    it: "Valido per un anno"
  },
  perfectGift: {
    en: "Perfect gift option",
    de: "Perfekte Geschenkoption",
    it: "Opzione regalo perfetta"
  },
  yearValidity: {
    en: "1 year validity",
    de: "1 Jahr Gültigkeit",
    it: "Validità 1 anno"
  },
  transferable: {
    en: "Transferable to anyone",
    de: "Übertragbar auf jeden",
    it: "Trasferibile a chiunque"
  },
  insurance: {
    en: "Subsidised health insurance course",
    de: "Subventionierter Krankenkassenkurs",
    it: "Corso assicurazione sanitaria sovvenzionato"
  },
  validTwoMonths: {
    en: "Valid for ca. 3 months",
    de: "Gültig für ca. 3 Monate",
    it: "Valido per ca. 3 mesi"
  },
  insuranceEligible: {
    en: "140€ x 10 classes",
    de: "140€ x 10 Kurse",
    it: "140€ x 10 lezioni"
  },
  twoMonthsValidity: {
    en: "120€ x 8 classes",
    de: "120€ x 8 Kurse",
    it: "120€ x 8 lezioni"
  },
  insuranceSupport: {
    en: "Valid for ca. 3 months",
    de: "Gültig für ca. 3 Monate",
    it: "Valido per ca. 3 mesi"
  },
  prenatalClasses: {
    en: "140€ x 8 prenatal classes",
    de: "140€ x 8 Geburtsvorbereitung",
    it: "140€ x 8 lezioni prenatali"
  },
  goldenMembership: {
    en: "Golden Membership",
    de: "Gold Mitgliedschaft",
    it: "Abbonamento Gold"
  },
  validOneMonth: {
    en: "Valid for one month",
    de: "Gültig für einen Monat",
    it: "Valido per un mese"
  },
  premiumAccess: {
    en: "Unlimited classes a month",
    de: "Unbegrenzte Kurse pro Monat",
    it: "Lezioni illimitate al mese"
  },
  allClassesIncluded: {
    en: "All classes included",
    de: "Alle Kurse inbegriffen",
    it: "Tutte le lezioni incluse"
  },
  priorityBooking: {
    en: "2 months discount with completed year",
    de: "2 Monate Rabatt bei abgeschlossenem Jahr",
    it: "2 mesi di sconto con anno completato"
  },
  silverMembership: {
    en: "Silver Membership",
    de: "Silber Mitgliedschaft",
    it: "Abbonamento Silver"
  },
  basicAccess: {
    en: "One class a week",
    de: "Ein Kurs pro Woche",
    it: "Una lezione a settimana"
  },
  standardClasses: {
    en: "Valid for a month",
    de: "Gültig für einen Monat",
    it: "Valido per un mese"
  },
  communitySupport: {
    en: "Community support",
    de: "Community Unterstützung",
    it: "Supporto della community"
  },

  // Drop-in pricing plan
  dropIn: {
    en: "Drop-in",
    de: "Einzelstunde",
    it: "Lezione singola"
  },
  singleClass: {
    en: "Single class",
    de: "Einzelstunde",
    it: "Lezione singola"
  },
  tryOutClass: {
    en: "Try out class €12",
    de: "Probestunde €12",
    it: "Lezione di prova €12"
  },
  giftClass: {
    en: "gift a class 15€",
    de: "Stunde verschenken 15€",
    it: "Regala una lezione 15€"
  },
  price60_75min: {
    en: "15€ for 60/75 min",
    de: "15€ für 60/75 Min",
    it: "15€ per 60/75 min"
  },
  price90min: {
    en: "18€ for 90 min",
    de: "18€ für 90 Min",
    it: "18€ per 90 min"
  },
  noCommitment: {
    en: "No commitment needed",
    de: "Keine Verpflichtung",
    it: "Nessun impegno richiesto"
  },

  // Student deals pricing plan
  studentDeals: {
    en: "Student deals",
    de: "Studententarife",
    it: "Offerte studenti"
  },
  startingFrom: {
    en: "starting from",
    de: "ab",
    it: "a partire da"
  },
  studentWeekly1: {
    en: "€45/month - 1x week",
    de: "€45/Monat - 1x pro Woche",
    it: "€45/mese - 1x a settimana"
  },
  studentWeekly2: {
    en: "€65/month - 2x per week",
    de: "€65/Monat - 2x pro Woche",
    it: "€65/mese - 2x a settimana"
  },
  studentWeekly3: {
    en: "€75/month - 3x per week",
    de: "€75/Monat - 3x pro Woche",
    it: "€75/mese - 3x a settimana"
  },

  // Instructor Section
  aboutInstructor: {
    en: "About",
    de: "Über",
    it: "Chi sono"
  },
  teachingPhilosophy: {
    en: "Teaching Philosophy",
    de: "Lehransatz",
    it: "Filosofia di Insegnamento"
  },
  certifications: {
    en: "Expertise",
    de: "Expertise",
    it: "Competenze"
  },
  languages: {
    en: "Languages",
    de: "Sprachen",
    it: "Lingue"
  },

  // Venue Rental Section
  venueRental: {
    en: "Venue Rental",
    de: "Raumvermietung",
    it: "Affitto Spazio",
  },
  venueRentalTitle: {
    en: "Rent Our Sacred Space",
    de: "Mieten Sie unseren heiligen Raum",
    it: "Affitta il nostro spazio sacro",
  },
  venueRentalDescription: {
    en: "Our tranquil studio is available for artistic and movement-based projects. From theater and dance to art exhibitions and creative gatherings, we welcome initiatives that bring people together through beauty and expression.",
    de: "Unser ruhiges Studio steht für künstlerische und bewegungsbasierte Projekte zur Verfügung. Von Theater und Tanz bis hin zu Kunstausstellungen und kreativen Zusammenkünften begrüßen wir Initiativen, die Menschen durch Schönheit und Ausdruck zusammenbringen.",
    it: "Il nostro tranquillo studio è disponibile per progetti artistici e basati sul movimento. Dal teatro e danza alle mostre d'arte e incontri creativi, accogliamo iniziative che uniscono le persone attraverso la bellezza e l'espressione.",
  },
  venueFeatures: {
    en: "Studio Features",
    de: "Studio-Ausstattung",
    it: "Caratteristiche dello Studio",
  },
  venueFeaturesItems: {
    en: [
      "Main room ~80 m²",
      "Bright natural light (can be darkened with rollos)",
      "Wooden floor",
      "Access to small garden area",
      "Small kitchen",
      "Bathroom included",
      "Calm and versatile space for workshops, classes, or events",
    ],
    de: [
      "Hauptraum ~80 m²",
      "Helles natürliches Licht (kann mit Rollos verdunkelt werden)",
      "Holzboden",
      "Zugang zu kleinem Gartenbereich",
      "Kleine Küche",
      "Badezimmer inklusive",
      "Ruhiger und vielseitiger Raum für Workshops, Kurse oder Veranstaltungen",
    ],
    it: [
      "Sala principale ~80 m²",
      "Luce naturale brillante (può essere oscurata con tende)",
      "Pavimento in legno",
      "Accesso a piccola area giardino",
      "Piccola cucina",
      "Bagno incluso",
      "Spazio calmo e versatile per workshop, lezioni o eventi",
    ],
  },
  venueContact: {
    en: "Contact us for availability and rates",
    de: "Kontaktieren Sie uns für Verfügbarkeit und Preise",
    it: "Contattaci per disponibilità e tariffe",
  },
  venueInquiry: {
    en: "Rental Inquiry",
    de: "Mietanfrage",
    it: "Richiesta di Affitto",
  },
}

const LanguageContext = createContext<{
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
  tArray: (key: string) => string[]
}>({
  language: "en",
  setLanguage: () => { },
  t: () => "",
  tArray: () => [],
})

function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>("en")

  const t = useCallback(
    (key: string): string => {
      const translation = translations[key]
      if (!translation) {
        console.warn(`Translation missing for key: ${key}`)
        return key
      }
      const value = translation[language]
      return Array.isArray(value) ? value[0] : value
    },
    [language]
  )

  const tArray = useCallback(
    (key: string): string[] => {
      const translation = translations[key]
      if (!translation) {
        console.warn(`Translation missing for key: ${key}`)
        return []
      }
      const value = translation[language]
      return Array.isArray(value) ? value : [value]
    },
    [language]
  )

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, tArray }}>
      {children}
    </LanguageContext.Provider>
  )
}

const useLanguage = () => {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}

// Intersection Observer hook for animations
function useIntersectionObserver(options = {}) {
  const [isIntersecting, setIsIntersecting] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setIsIntersecting(entry.isIntersecting)
    }, options)

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [options])

  return [ref, isIntersecting] as const
}

function AuroraBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className="aurora-bg">
        <div className="aurora aurora-1"></div>
        <div className="aurora aurora-2"></div>
        <div className="aurora aurora-3"></div>
        <div className="aurora aurora-4"></div>
      </div>
    </div>
  )
}

// Dynamically import FloatingOrbs with no SSR
const FloatingOrbs = dynamic(() => Promise.resolve(() => {
  const orbs = Array.from({ length: 12 }, (_, i) => ({
    left: Math.random() * 100,
    top: Math.random() * 100,
    delay: Math.random() * 20,
    duration: 20 + Math.random() * 15
  }))

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {orbs.map((orb, i) => (
        <div
          key={i}
          className="absolute animate-float-elegant opacity-20"
          style={{
            left: `${orb.left}%`,
            top: `${orb.top}%`,
            animationDelay: `${orb.delay}s`,
            animationDuration: `${orb.duration}s`,
          }}
        >
          <div className="relative">
            <div
              className="w-3 h-3 rounded-full bg-gradient-to-r from-[#B69724]/40 via-[#D4B95C]/40 to-[#B69724]/40 blur-sm"
              style={{
                boxShadow:
                  "0 0 20px rgba(182, 151, 36, 0.3), 0 0 40px rgba(212, 185, 92, 0.2), 0 0 60px rgba(182, 151, 36, 0.1)",
              }}
            />
            <div className="absolute inset-0 w-3 h-3 rounded-full bg-white/10 animate-pulse" />
          </div>
        </div>
      ))}
    </div>
  )
}), { ssr: false })

function MorphingShapes() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className="absolute top-20 left-20 w-96 h-96 opacity-5">
        <div className="w-full h-full bg-gradient-to-br from-[#B69724]/20 via-[#D4B95C]/20 to-[#B69724]/20 rounded-full animate-morph-1 blur-3xl" />
      </div>
      <div className="absolute top-40 right-32 w-80 h-80 opacity-5">
        <div className="w-full h-full bg-gradient-to-br from-[#D4B95C]/40 via-[#B69724]/40 to-[#D4B95C]/40 rounded-full animate-morph-2 blur-3xl" />
      </div>
      <div className="absolute bottom-32 left-40 w-72 h-72 opacity-5">
        <div className="w-full h-full bg-gradient-to-br from-[#B69724]/40 via-[#D4B95C]/40 to-[#B69724]/40 rounded-full animate-morph-3 blur-3xl" />
      </div>
    </div>
  )
}

function GinkgoLeafPattern() {
  return (
    <div
      className="absolute inset-0 opacity-5"
      style={{
        backgroundImage: `url('/images/ginkgo-pattern.jpg')`,
        backgroundSize: "400px 400px",
        backgroundRepeat: "repeat",
        backgroundPosition: "center",
      }}
    />
  )
}

function Header({ onScheduleClick, onEventsClick }: { onScheduleClick: () => void; onEventsClick: () => void }) {
  const { language, setLanguage, t } = useLanguage()
  const { mode } = useSiteMode()
  const isKids = mode === "kids"
  const [isScrolled, setIsScrolled] = useState(false)
  const navHover = isKids ? "hover:text-[#E85A8B]" : "hover:text-[#B69724]"

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    if (id === "schedule") {
      onScheduleClick()
      return
    }
    if (id === "events") {
      onEventsClick()
      return
    }
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  // Check if there are featured upcoming events (past events never highlight nav)
  const hasFeaturedEvents = events.some(event => event.featured && !event.past)

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b ${
        isScrolled 
          ? "bg-white/85 backdrop-blur-xl border-stone-200/30 shadow-[0_2px_8px_rgba(0,0,0,0.02)]" 
          : "bg-white/45 backdrop-blur-md border-transparent"
      }`}
    >
      <nav className="container mx-auto px-4 sm:px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <BrandCoinSwitcher />
          </div>

          {!isKids && (
          <div className="hidden md:flex items-center space-x-8">
            <button onClick={() => scrollToSection("home")} className={`text-stone-600/90 ${navHover} transition-all duration-300 font-light hover:opacity-85`}>
              {t("home")}
            </button>
            <button onClick={() => scrollToSection("about")} className={`text-stone-600/90 ${navHover} transition-all duration-300 font-light hover:opacity-85`}>
              {t("about")}
            </button>
            <button onClick={() => scrollToSection("schedule")} className={`text-stone-600/90 ${navHover} transition-all duration-300 font-light hover:opacity-85`}>
              {t("schedule")}
            </button>
            <button onClick={() => scrollToSection("team")} className={`text-stone-600/90 ${navHover} transition-all duration-300 font-light hover:opacity-85`}>
              {t("team")}
            </button>
            <button onClick={() => scrollToSection("pricing")} className={`text-stone-600/90 ${navHover} transition-all duration-300 font-light hover:opacity-85`}>
              {t("pricing")}
            </button>
            <button 
              onClick={() => scrollToSection("events")} 
              className={`relative text-stone-600/90 ${navHover} transition-all duration-300 font-light hover:opacity-85`}
            >
              {t("events")}
              {hasFeaturedEvents && (
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-gradient-to-r from-[#D4B95C] to-[#B69724] rounded-full animate-pulse"></span>
              )}
            </button>
            <button onClick={() => scrollToSection("contact")} className={`text-stone-600/90 ${navHover} transition-all duration-300 font-light hover:opacity-85`}>
              {t("contact")}
            </button>
          </div>
          )}

          <div className="flex items-center space-x-4">
            {!isKids && (
            <div className="md:hidden">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <ChevronDown className="h-6 w-6 text-stone-600" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                  <DropdownMenuItem onClick={() => scrollToSection("home")}>
                    {t("home")}
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => scrollToSection("about")}>
                    {t("about")}
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => scrollToSection("schedule")}>
                    {t("schedule")}
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => scrollToSection("team")}>
                    {t("team")}
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => scrollToSection("pricing")}>
                    {t("pricing")}
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => scrollToSection("events")} className="relative">
                    {t("events")}
                    {hasFeaturedEvents && (
                      <span className="ml-2 w-2 h-2 bg-gradient-to-r from-[#D4B95C] to-[#B69724] rounded-full"></span>
                    )}
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => scrollToSection("contact")}>
                    {t("contact")}
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
            )}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Globe className="h-5 w-5 text-stone-600" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setLanguage("en")}>
                  English {language === "en" && "✓"}
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setLanguage("de")}>
                  Deutsch {language === "de" && "✓"}
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setLanguage("it")}>
                  Italiano {language === "it" && "✓"}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </nav>
    </header>
  )
}

function HeroSection({ onScheduleClick }: { onScheduleClick: () => void }) {
  const { t } = useLanguage()

  const scrollToSection = (id: string) => {
    if (id === "schedule") {
      onScheduleClick()
      return
    }
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  return (
    <section
      id="home"
      className="min-h-[95vh] flex items-center justify-center relative overflow-hidden pt-20"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-stone-50 to-yellow-50/20" />
      <GinkgoLeafPattern />

      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto py-12 md:py-20">
        <div className="mb-10">
          <div className="w-24 h-24 rounded-full overflow-hidden flex items-center justify-center mx-auto mb-8 shadow-md border border-stone-200/20 hover:scale-105 transition-transform duration-500">
            <img
              src="/images/ginkgo-logo.jpg"
              alt="Ginkgo Yoga Logo"
              className="w-full h-full object-cover object-center"
              style={{ clipPath: "circle(50% at 50% 50%)" }}
            />
          </div>
        </div>

        <h1
          className="text-4xl md:text-6xl lg:text-7xl font-extralight mb-8 leading-tight tracking-tight max-w-4xl mx-auto"
          style={{ color: "#B69724" }}
        >
          {t("heroTitle")}
        </h1>

        <p
          className="text-lg md:text-xl lg:text-2xl mb-8 max-w-3xl mx-auto leading-relaxed font-light"
          style={{ color: "#8B7355" }}
        >
          {t("heroSubtitle")}
        </p>

        <p
          className="text-sm md:text-base mb-12 max-w-2xl mx-auto leading-relaxed font-light italic"
          style={{ color: "#A0845C" }}
        >
          {t("heroWordOfMouth")}
        </p>

        <Button
          size="lg"
          className="text-white px-14 py-7 text-lg rounded-full shadow-lg hover:shadow-xl hover:scale-102 active:scale-98 transition-all duration-300 font-light tracking-wide"
          style={{
            backgroundColor: "#B69724",
            "--tw-shadow-color": "#B69724",
          } as React.CSSProperties}
          onClick={() => scrollToSection("schedule")}
        >
          {t("startJourney")}
        </Button>
      </div>
    </section>
  )
}

function AboutSection() {
  const { t } = useLanguage()
  const [ref, isIntersecting] = useIntersectionObserver({ threshold: 0.2 })

  return (
    <section id="about" className="min-h-[85vh] flex items-center justify-center relative overflow-hidden py-16 md:py-24">
      <div className="absolute inset-0 bg-gradient-to-b from-stone-50 to-yellow-50/20" />
      <GinkgoLeafPattern />
      <MorphingShapes />

      <div ref={ref} className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <h2
          className="text-4xl md:text-5xl lg:text-6xl font-extralight mb-8 leading-tight tracking-tight transition-all duration-1500"
          style={{ color: "#B69724" }}
        >
          {t("aboutTitle")}
        </h2>

        <p
          className="text-lg md:text-xl lg:text-2xl mb-12 max-w-3xl mx-auto leading-relaxed font-light transition-all duration-1500 delay-500"
          style={{ color: "#8B7355" }}
        >
          {t("aboutText")}
        </p>
      </div>
    </section>
  )
}

function ScheduleModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const { t } = useLanguage()
  const widgetRef = useRef<HTMLDivElement>(null)

  // Load Eversports widget script once when component mounts
  useEffect(() => {
    // Check if script is already loaded
    const existingScript = document.querySelector('script[src="https://widget-static.eversports.io/loader.js"]')
    if (existingScript) {
      return
    }

    // Load the script
    const script = document.createElement('script')
    script.type = 'module'
    script.src = 'https://widget-static.eversports.io/loader.js'
    script.async = true
    script.defer = true
    document.body.appendChild(script)
  }, [])

  // Trigger widget initialization when modal opens
  useEffect(() => {
    if (!isOpen || !widgetRef.current) return

    // Wait a bit for DOM to be ready, then try to trigger widget load
    const timer = setTimeout(() => {
      // Try to trigger Eversports to re-scan by dispatching events
      window.dispatchEvent(new Event('DOMContentLoaded'))
      window.dispatchEvent(new Event('load'))
      
      // Also try MutationObserver approach - remove and re-add attribute
      const container = widgetRef.current
      if (container) {
        const widgetId = container.getAttribute('data-eversports-widget-id')
        if (widgetId) {
          container.removeAttribute('data-eversports-widget-id')
          // Force reflow
          void container.offsetHeight
          container.setAttribute('data-eversports-widget-id', widgetId)
        }
      }
    }, 500)

    return () => clearTimeout(timer)
  }, [isOpen])

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose()
    }
  }

  // Keep modal in DOM when closed so the Eversports widget container persists.
  // The loader only scans once on page load and does not re-scan for remounted elements.
  return (
    <div 
      className={`fixed inset-0 z-50 flex items-center justify-center p-1 sm:p-2 transition-opacity ${!isOpen ? 'invisible pointer-events-none opacity-0' : 'bg-black/50 backdrop-blur-sm opacity-100'}`}
      onClick={handleBackdropClick}
      aria-hidden={!isOpen}
    >
      <div 
        className="bg-stone-50/95 backdrop-blur-xl rounded-2xl sm:rounded-3xl w-full h-full sm:h-auto sm:max-w-[98vw] sm:max-h-[98vh] overflow-hidden border border-yellow-800/20 shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex justify-between items-center p-3 sm:p-4 flex-shrink-0 border-b border-stone-200/50">
          <h2 className="text-2xl sm:text-3xl font-light tracking-wide" style={{ color: "#B69724" }}>
            {t("schedule")}
          </h2>
          <button
            onClick={onClose}
            className="text-stone-500 hover:text-stone-700 transition-colors p-2 rounded-full hover:bg-stone-200/50 flex-shrink-0"
          >
            <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Calendar / Native Eversports widget */}
        <div className="flex-1 w-full bg-white/80 backdrop-blur-xl overflow-auto border border-stone-200/50 p-2 sm:p-4 min-h-[400px]">
          <div 
            ref={widgetRef}
            data-eversports-widget-id="6e0dfb60-54c9-4461-8789-a1881c7808de"
            className="w-full h-full min-h-[400px]"
          >
            {/* Widget will be loaded here by Eversports script */}
          </div>
        </div>
      </div>
    </div>
  )
}

function PricingSection() {
  const { t } = useLanguage()
  const [ref, isIntersecting] = useIntersectionObserver({ threshold: 0.1 })

  useEffect(() => {
    const existingScript = document.querySelector('script[src="https://widget-static.eversports.io/loader.js"]')
    if (existingScript) return

    const script = document.createElement("script")
    script.type = "module"
    script.src = "https://widget-static.eversports.io/loader.js"
    script.async = true
    script.defer = true
    document.body.appendChild(script)
  }, [])

  return (
    <section id="pricing" className="relative overflow-hidden py-24 md:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-amber-50/30 via-stone-50 to-orange-50/30" />
      <GinkgoLeafPattern />
      <MorphingShapes />

      <div ref={ref} className="relative z-10 w-full px-4 sm:px-6">
        <div className="text-center mb-12">
          <h2
            className="text-4xl md:text-5xl lg:text-6xl font-extralight mb-8 leading-tight tracking-tight transition-all duration-1500"
            style={{ color: "#B69724" }}
          >
            {t("pricingTitle")}
          </h2>
        </div>

        <div
          className={`mx-auto w-full max-w-3xl min-h-[640px] rounded-3xl bg-white/80 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-stone-200/40 overflow-hidden transition-all duration-1000 ${
            isIntersecting ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          <div
            data-eversports-widget-id="505f29c1-34ec-4a7a-a636-8cbd6f7c72a6"
            className="w-full min-h-[640px]"
          />
        </div>
      </div>
    </section>
  )
}

function InstructorsSection() {
  const { t, language } = useLanguage()
  const [ref, isIntersecting] = useIntersectionObserver({ threshold: 0.1 })
  const [selectedInstructor, setSelectedInstructor] = useState<TeamMember | null>(null)
  const [isJoinUsDialogOpen, setIsJoinUsDialogOpen] = useState(false)
  const isClient = useIsClient()

  const handleInstructorClick = (instructor: TeamMember) => {
    if (instructor.id.startsWith('join-us')) {
      setIsJoinUsDialogOpen(true)
    } else {
      setSelectedInstructor(instructor)
    }
  }

  useEffect(() => {
    if (!isClient) return
    const params = new URLSearchParams(window.location.search)
    const memberId = params.get("member")
    if (!memberId) return

    const instructor = teamMembers.find((m) => m.id === memberId)
    if (!instructor || instructor.id.startsWith("join-us")) return

    const open = window.setTimeout(() => {
      setSelectedInstructor(instructor)
      document.getElementById("team")?.scrollIntoView({ behavior: "smooth", block: "start" })
      const url = new URL(window.location.href)
      url.searchParams.delete("member")
      window.history.replaceState({}, "", url.toString())
    }, 450)

    return () => window.clearTimeout(open)
  }, [isClient])

  if (!isClient) {
    return null
  }

  return (
    <section id="team" className="min-h-[90vh] flex items-center justify-center relative overflow-hidden py-20">
      <div className="absolute inset-0 bg-gradient-to-b from-amber-50/30 via-orange-50/20 to-stone-50" />
      <GinkgoLeafPattern />
      <MorphingShapes />

      <div ref={ref} className="relative z-10 w-full px-4 sm:px-6">
        <div className="text-center mb-16">
          <h2
            className="text-4xl md:text-5xl lg:text-6xl font-extralight mb-12 leading-tight tracking-tight transition-all duration-1500"
            style={{ color: "#B69724" }}
          >
            {t("team")}
          </h2>
        </div>

        <div className="flex flex-wrap justify-center gap-x-12 gap-y-16 max-w-6xl mx-auto px-4">
          {teamMembers.map((instructor, index) => (
            <div
              key={instructor.id}
              className={`flex flex-col items-center justify-start group transition-all duration-1000 cursor-pointer w-64 ${
                isIntersecting ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20"
              }`}
              style={{ transitionDelay: `${index * 80}ms` }}
              onClick={() => handleInstructorClick(instructor)}
            >
              <div className="w-48 h-48 mb-6 relative overflow-hidden rounded-full aspect-square flex-shrink-0 border-2 border-stone-200/40 shadow-sm group-hover:shadow-md group-hover:border-[#B69724]/20 transition-all duration-500">
                <div className="w-full h-full relative">
                  <img
                    src={instructor.image || "/placeholder-user.jpg"}
                    alt={instructor.translations.name[language]}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    style={{ objectFit: "cover", objectPosition: instructor.imagePosition ?? "center center" }}
                  />
                  <div
                    className={`absolute inset-0 bg-gradient-to-t ${instructor.gradient} opacity-10 group-hover:opacity-20 transition-opacity duration-700`}
                  />
                </div>
              </div>
              <div className="flex flex-col items-center flex-grow">
                <h3
                  className="text-2xl font-light text-stone-700 mb-2 transition-colors duration-300 tracking-wide text-center"
                  style={{ color: "#444444" }}
                >
                  {instructor.translations.name[language]}
                </h3>
                <p className="mb-4 font-light text-sm tracking-wider uppercase text-center" style={{ color: "#B69724" }}>
                  {instructor.translations.specialty[language]}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selectedInstructor && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-stone-50/95 backdrop-blur-xl rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-yellow-800/20 shadow-2xl">
            <div className="p-8">
              {/* Header */}
              <div className="flex justify-between items-start mb-6 gap-3">
                <div className="flex items-center gap-4 min-w-0">
                  <div className="w-16 h-16 flex-shrink-0 aspect-square rounded-full overflow-hidden">
                    <img
                      src={selectedInstructor.image || "/placeholder.svg"}
                      alt={selectedInstructor.translations.name[language]}
                      className="w-full h-full object-cover"
                      style={{ objectPosition: selectedInstructor.imagePosition ?? "center center" }}
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-2xl font-light text-stone-700 tracking-wide">{selectedInstructor.translations.name[language]}</h3>
                    <p className="text-lg font-light" style={{ color: "#B69724" }}>
                      {selectedInstructor.translations.specialty[language]}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedInstructor(null)}
                  className="text-stone-500 hover:text-stone-700 transition-colors p-2"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Content */}
              <div className="space-y-6">
                {/* Bio */}
                <div>
                  <h4 className="text-lg font-light text-stone-700 mb-2">{t("aboutInstructor")}</h4>
                  <div className="text-stone-600 leading-relaxed font-light space-y-4">
                    {selectedInstructor.translations.bio[language].split('\n\n').map((paragraph, index) => (
                      <p key={index}>{paragraph}</p>
                    ))}
                  </div>
                </div>

                {/* Philosophy */}
                <div>
                  <h4 className="text-lg font-light text-stone-700 mb-2">{t("teachingPhilosophy")}</h4>
                  <div className="text-stone-600 leading-relaxed font-light italic space-y-4">
                    {selectedInstructor.translations.philosophy[language].split("\n\n").map((paragraph, index, parts) => (
                      <p key={index}>
                        {parts.length === 1 ? `"${paragraph}"` : paragraph}
                      </p>
                    ))}
                  </div>
                </div>

                {/* Expertise */}
                <div>
                  <h4 className="text-lg font-light text-stone-700 mb-2">{t("certifications")}</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedInstructor.expertise.map((cert: string, index: number) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-yellow-100/50 text-stone-600 rounded-full text-sm font-light border border-yellow-200/50"
                      >
                        {cert}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Languages */}
                <div>
                  <h4 className="text-lg font-light text-stone-700 mb-2">{t("languages")}</h4>
                  <p className="text-stone-600 font-light">{selectedInstructor.languages.join(", ")}</p>
                </div>

                {/* Contact */}
                <div>
                  <h4 className="text-lg font-light text-stone-700 mb-2">Contact</h4>
                  <div className="flex flex-col gap-1">
                    <a
                      href={`mailto:${selectedInstructor.email}`}
                      className="text-stone-600 hover:text-yellow-800 transition-colors font-light"
                    >
                      {selectedInstructor.email}
                    </a>
                    {selectedInstructor.website && (
                      <a
                        href={selectedInstructor.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-stone-600 hover:text-yellow-800 transition-colors font-light underline"
                      >
                        {selectedInstructor.website}
                      </a>
                    )}
                    {selectedInstructor.instagram && (
                      <a
                        href={selectedInstructor.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-stone-600 hover:text-yellow-800 transition-colors font-light underline"
                      >
                        Instagram
                      </a>
                    )}
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      )}

      {/* Join Us Dialog */}
      {isJoinUsDialogOpen && (
        <JoinUsDialog 
          isOpen={isJoinUsDialogOpen} 
          onClose={() => setIsJoinUsDialogOpen(false)} 
        />
      )}
    </section>
  )
}

function JoinUsDialog({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const { t } = useLanguage()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    experience: '',
    specialties: ''
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const mailtoLink = `mailto:ginkgoyogaberlin@gmail.com?subject=Yoga Teacher Application from ${formData.name}&body=Name: ${formData.name}%0D%0AEmail: ${formData.email}%0D%0AExperience: ${formData.experience}%0D%0ASpecialties: ${formData.specialties}%0D%0A%0D%0A${formData.message}`
    window.location.href = mailtoLink
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-stone-50/95 backdrop-blur-xl rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto border border-yellow-800/20 shadow-2xl">
        <div className="p-8">
          {/* Header */}
          <div className="flex justify-between items-start mb-8">
            <div>
              <h2 className="text-3xl font-light tracking-wide" style={{ color: "#B69724" }}>
                Join Our Yoga Teaching Team
              </h2>
              <p className="mt-4 text-stone-600 leading-relaxed font-light">
                We're always looking for passionate and dedicated yoga teachers to join our community. Share your experience and let us know how you'd like to contribute to Ginkgo Yoga.
              </p>
            </div>
            <button
              onClick={onClose}
              className="text-stone-500 hover:text-stone-700 transition-colors p-2"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Contact Form */}
          <div>
            <h3 className="text-xl font-light mb-4" style={{ color: "#B69724" }}>
              Tell Us About Yourself
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Your Name"
                className="w-full px-4 py-2 rounded-xl bg-white/50 border border-stone-200 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-[#B69724]/50 focus:border-transparent transition-all duration-300 font-light"
                required
              />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Your Email"
                className="w-full px-4 py-2 rounded-xl bg-white/50 border border-stone-200 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-[#B69724]/50 focus:border-transparent transition-all duration-300 font-light"
                required
              />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  name="experience"
                  value={formData.experience}
                  onChange={handleInputChange}
                  placeholder="Your Experience & Background"
                  className="w-full px-4 py-2 rounded-xl bg-white/50 border border-stone-200 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-[#B69724]/50 focus:border-transparent transition-all duration-300 font-light"
                  required
                />
                <input
                  type="text"
                  name="specialties"
                  value={formData.specialties}
                  onChange={handleInputChange}
                  placeholder="Your Yoga Specialties"
                  className="w-full px-4 py-2 rounded-xl bg-white/50 border border-stone-200 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-[#B69724]/50 focus:border-transparent transition-all duration-300 font-light"
                  required
                />
              </div>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                placeholder="Tell us about your teaching philosophy and why you'd like to join Ginkgo Yoga..."
                rows={4}
                className="w-full px-4 py-2 rounded-xl bg-white/50 border border-stone-200 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-[#B69724]/50 focus:border-transparent resize-none transition-all duration-300 font-light"
                required
              />
              <Button
                type="submit"
                className="w-full text-white py-3 rounded-xl font-light text-lg shadow-xl transition-all duration-500 tracking-wide"
                style={{
                  background: "linear-gradient(to right, #B69724, #D4B95C, #B69724)",
                  boxShadow: "0 20px 40px -12px rgba(182, 151, 36, 0.3)",
                }}
              >
                Send Application
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

/** Survives Kids⇄Yoga remounts so the featured-events bubble doesn't auto-open again. */
let didAutoOpenEventsPopup = false

function EventsPopup({ onOpenModal }: { onOpenModal: () => void }) {
  const { t, language } = useLanguage()
  const [isExpanded, setIsExpanded] = useState(false)
  const [currentEventIndex, setCurrentEventIndex] = useState(0)
  // True only when the popup was opened by the page-load timer, not by the user.
  // The auto-minimize timer must not run when the user explicitly opens the popup.
  const [autoOpened, setAutoOpened] = useState(false)
  // Bumped on every navigation so the auto-minimize timer resets after each action.
  const [lastInteractionAt, setLastInteractionAt] = useState(0)
  // Held so the bubble's click handler can cancel the load timer before it fires,
  // preventing the race where setAutoOpened(true) runs on a user-initiated open.
  const autoOpenTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  // Refs + state used to detect when the minimized bubble's title overflows the
  // fixed-width text area so we can enable the marquee only when needed.
  const bubbleTextContainerRef = useRef<HTMLDivElement | null>(null)
  const bubbleTextMeasureRef = useRef<HTMLSpanElement | null>(null)
  const [isTitleOverflowing, setIsTitleOverflowing] = useState(false)

  useEffect(() => {
    if (didAutoOpenEventsPopup) return

    const featuredEvents = events.filter(event => event.featured && !event.past)
    if (featuredEvents.length === 0) {
      return
    }

    // Skip the automatic expand when the newsletter prompt is still unanswered,
    // so the first thing a new visitor sees is the newsletter, not two popups.
    try {
      if (localStorage.getItem("ginkgo-newsletter-dismissed") !== "1") {
        return
      }
    } catch {
      return
    }

    // Show popup after a short delay (1.5 seconds) once per full page load
    autoOpenTimerRef.current = setTimeout(() => {
      autoOpenTimerRef.current = null
      didAutoOpenEventsPopup = true
      setAutoOpened(true)
      setIsExpanded(true)
    }, 1500)

    return () => {
      if (autoOpenTimerRef.current) {
        clearTimeout(autoOpenTimerRef.current)
        autoOpenTimerRef.current = null
      }
    }
  }, [])

  // Auto-minimize only for the automatic open — never when the user deliberately
  // clicked the bubble. Resetting on lastInteractionAt ensures navigation extends
  // the window rather than letting the original timer close mid-browse.
  useEffect(() => {
    if (!isExpanded || !autoOpened) return

    const autoMinimizeTimer = setTimeout(() => {
      setIsExpanded(false)
      setAutoOpened(false)
    }, 3000)

    return () => clearTimeout(autoMinimizeTimer)
  }, [isExpanded, autoOpened, lastInteractionAt])

  // Measure whether the minimized bubble title overflows its fixed-width area.
  // Re-runs when the title (language/event) changes, when the bubble is shown,
  // and on window resize so the marquee toggles only when text actually overflows.
  useEffect(() => {
    if (isExpanded) return

    const measure = () => {
      const measureEl = bubbleTextMeasureRef.current
      const containerEl = bubbleTextContainerRef.current
      if (!measureEl || !containerEl) return
      setIsTitleOverflowing(measureEl.scrollWidth > containerEl.clientWidth + 1)
    }

    measure()
    window.addEventListener("resize", measure)
    return () => window.removeEventListener("resize", measure)
  }, [isExpanded, currentEventIndex, language])

  const handleClose = () => {
    setIsExpanded(false)
    setAutoOpened(false)
  }

  const featuredEvents = events.filter(event => event.featured && !event.past)
  
  if (featuredEvents.length === 0) {
    return null
  }

  const featuredEvent = featuredEvents[currentEventIndex]
  const EventIcon = featuredEvent.icon
  const eventTranslations = featuredEvent.translations

  const handleNext = () => {
    setLastInteractionAt(Date.now())
    setCurrentEventIndex((prev) => (prev + 1) % featuredEvents.length)
  }

  const handlePrevious = () => {
    setLastInteractionAt(Date.now())
    setCurrentEventIndex((prev) => (prev - 1 + featuredEvents.length) % featuredEvents.length)
  }

  const handleDotClick = (index: number) => {
    setLastInteractionAt(Date.now())
    setCurrentEventIndex(index)
  }

  return (
    <div 
      className="fixed bottom-24 right-4 md:right-8 z-50 transition-all duration-500 ease-out"
      style={{ maxWidth: 'calc(100vw - 2rem)' }}
    >
      {isExpanded ? (
        <div 
          className="bg-white/95 backdrop-blur-xl rounded-2xl p-6 shadow-2xl border-2 border-yellow-300/60 relative max-w-md animate-in fade-in zoom-in-95 duration-300"
          style={{
            boxShadow: "0 20px 60px -12px rgba(182, 151, 36, 0.4)",
          }}
        >
          {/* Gradient overlay */}
          <div className={`absolute top-0 right-0 w-48 h-48 bg-gradient-to-br ${featuredEvent.gradient} opacity-10 rounded-full blur-3xl -z-0`} />
          
          {/* Close button - higher z-index to ensure it's clickable */}
          <button
            onClick={handleClose}
            className="absolute top-3 right-3 text-stone-400 hover:text-stone-600 transition-colors p-1.5 rounded-full hover:bg-stone-100 z-50 cursor-pointer"
            aria-label="Close"
            type="button"
          >
            <svg className="w-5 h-5 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Event content */}
          <div className="relative z-0">
            {/* Navigation arrows for multiple events */}
            {featuredEvents.length > 1 && (
              <div className="flex items-center justify-between mb-3">
                <button
                  onClick={handlePrevious}
                  className="p-1.5 text-stone-400 hover:text-stone-600 transition-colors rounded-full hover:bg-stone-100"
                  aria-label="Previous event"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <div className="flex gap-1.5">
                  {featuredEvents.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => handleDotClick(index)}
                      className={`w-1.5 h-1.5 rounded-full transition-all ${
                        index === currentEventIndex 
                          ? 'bg-[#B69724] w-4' 
                          : 'bg-stone-300 hover:bg-stone-400'
                      }`}
                      aria-label={`Go to event ${index + 1}`}
                    />
                  ))}
                </div>
                <button
                  onClick={handleNext}
                  className="p-1.5 text-stone-400 hover:text-stone-600 transition-colors rounded-full hover:bg-stone-100"
                  aria-label="Next event"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            )}

            {/* Header */}
            <div className="flex items-start gap-3 mb-4">
              <div className={`w-12 h-12 bg-gradient-to-br ${featuredEvent.gradient} rounded-xl flex items-center justify-center shadow-lg flex-shrink-0`}>
                <EventIcon className="h-6 w-6 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <h3 className="text-xl font-light" style={{ color: "#B69724" }}>
                    {eventTranslations.title[language]}
                  </h3>
                  <span className="px-2 py-0.5 bg-gradient-to-r from-[#D4B95C] to-[#B69724] text-white text-xs font-light rounded-full whitespace-nowrap">
                    Featured
                  </span>
                  {featuredEvents.length > 1 && (
                    <span className="text-xs text-stone-400 font-light">
                      {currentEventIndex + 1} / {featuredEvents.length}
                    </span>
                  )}
                </div>
                <p className="text-sm text-stone-600 font-light">
                  {eventTranslations.subtitle[language]}
                </p>
              </div>
            </div>

            {/* Quick info */}
            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2 text-sm text-stone-700">
                <Calendar className="h-4 w-4" style={{ color: "#B69724" }} />
                <span className="font-light">{eventTranslations.date[language]} · {eventTranslations.time[language]}</span>
              </div>
              <p className="text-xs text-stone-600 font-light line-clamp-2">
                {eventTranslations.shortDescription?.[language] ?? eventTranslations.description[language]}
              </p>
            </div>

            {/* Action buttons */}
            <div className="space-y-2">
              <div className="flex gap-2">
                <a
                  href={
                    featuredEvent.bookingUrl ??
                    `mailto:${featuredEvent.email}?subject=Reservation: ${eventTranslations.title[language]} - ${eventTranslations.subtitle[language]}&body=Hello,%0D%0A%0D%0AI would like to reserve a spot for the ${eventTranslations.title[language]} - ${eventTranslations.subtitle[language]} on ${eventTranslations.date[language]} at ${eventTranslations.time[language]}.%0D%0A%0D%0AThank you!`
                  }
                  {...(featuredEvent.bookingUrl
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className={`flex-1 px-4 py-2.5 bg-gradient-to-r ${featuredEvent.gradient} text-white rounded-xl font-light text-sm hover:shadow-lg transition-all duration-300 hover:scale-105 text-center`}
                  style={{
                    boxShadow: "0 4px 15px -3px rgba(182, 151, 36, 0.4)",
                  }}
                >
                  {featuredEvent.bookingUrl ? t("eventBook") : t("eventReserve")}
                </a>
                <button
                  onClick={handleClose}
                  className="px-4 py-2.5 text-stone-600 hover:text-stone-800 font-light text-sm transition-all duration-300 border border-stone-200 rounded-xl hover:border-stone-300 hover:bg-stone-50"
                >
                  Later
                </button>
              </div>
              <button
                onClick={() => {
                  handleClose()
                  onOpenModal()
                }}
                className="w-full px-4 py-2.5 text-stone-600 hover:text-[#B69724] font-light text-sm transition-all duration-300 border border-stone-200 rounded-xl hover:border-[#B69724]/30 hover:bg-yellow-50/50 flex items-center justify-center gap-1.5"
              >
                View All Events & Details
                <svg className="w-4 h-4 animate-bounce-horizontal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex justify-end">
          <button
            onClick={() => {
              if (autoOpenTimerRef.current) {
                clearTimeout(autoOpenTimerRef.current)
                autoOpenTimerRef.current = null
              }
              setIsExpanded(true)
            }}
            className="bg-gradient-to-r from-[#B69724] to-[#D4B95C] text-white px-6 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2 group relative cursor-pointer animate-in fade-in zoom-in-75 duration-300"
            style={{
              boxShadow: "0 10px 25px -5px rgba(182, 151, 36, 0.5)",
            }}
            aria-label={`View upcoming event: ${eventTranslations.title[language] ?? ""}`}
            title={eventTranslations.title[language] ?? ""}
          >
            {/* Pulsing ring */}
            <span className="absolute inset-0 rounded-full bg-gradient-to-r from-[#B69724] to-[#D4B95C] animate-ping opacity-25" />

            <Calendar className="w-4 h-4 flex-shrink-0 group-hover:rotate-12 transition-transform duration-300" />

            {/* Fixed-width text area matching the Venue Rental bubble. Long titles
                scroll via a marquee instead of stretching the bubble. */}
            <div
              ref={bubbleTextContainerRef}
              className="relative overflow-hidden w-24"
            >
              {/* Hidden measurer used only to detect overflow of the full title. */}
              <span
                ref={bubbleTextMeasureRef}
                aria-hidden="true"
                className="invisible absolute left-0 top-0 whitespace-nowrap text-xs font-light tracking-wide"
              >
                {eventTranslations.title[language]}
              </span>

              {isTitleOverflowing ? (
                <div className="flex w-max animate-marquee">
                  <span className="whitespace-nowrap text-xs font-light tracking-wide pr-8">
                    {eventTranslations.title[language]}
                  </span>
                  <span
                    aria-hidden="true"
                    className="whitespace-nowrap text-xs font-light tracking-wide pr-8"
                  >
                    {eventTranslations.title[language]}
                  </span>
                </div>
              ) : (
                <span className="block whitespace-nowrap text-xs font-light tracking-wide">
                  {eventTranslations.title[language]}
                </span>
              )}
            </div>

            {/* Pulsing notification dot */}
            <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-red-500 rounded-full border-2 border-white shadow-md animate-pulse" />
          </button>
        </div>
      )}
    </div>
  )
}

function EventModalCard({
  event,
  language,
  t,
  isPast,
}: {
  event: Event
  language: Language
  t: (key: string) => string
  isPast: boolean
}) {
  const EventIcon = event.icon
  const eventTranslations = event.translations
  const hasShortDescription = Boolean(eventTranslations.shortDescription?.[language])
  const [isDescriptionExpanded, setIsDescriptionExpanded] = useState(!hasShortDescription)

  return (
    <div
      className={`bg-white/80 backdrop-blur-xl rounded-3xl p-6 md:p-10 border-2 shadow-xl relative overflow-hidden ${
        isPast ? "border-stone-200/80 opacity-95" : "border-yellow-300/60"
      }`}
      style={{
        boxShadow: "0 20px 60px -12px rgba(182, 151, 36, 0.25)",
      }}
    >
      <div className={`absolute top-0 right-0 w-64 h-64 bg-gradient-to-br ${event.gradient} opacity-20 rounded-full blur-3xl -z-0`} />

      <div className="flex items-start justify-between mb-6 pb-6 border-b border-stone-200 relative z-10">
        <div className="flex-1">
          <div className="flex items-start gap-4 mb-3">
            <div className={`w-12 h-12 bg-gradient-to-br ${event.gradient} rounded-2xl flex items-center justify-center shadow-lg flex-shrink-0`}>
              <EventIcon className="h-6 w-6 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3 mb-2 flex-wrap">
                <h3 className="text-2xl md:text-3xl font-light" style={{ color: "#B69724" }}>
                  {eventTranslations.title[language]}
                </h3>
                {isPast ? (
                  <span className="px-3 py-1 bg-stone-200 text-stone-700 text-xs font-light rounded-full whitespace-nowrap">
                    {t("eventPastBadge")}
                  </span>
                ) : (
                  event.featured && (
                    <span className="px-3 py-1 bg-gradient-to-r from-[#D4B95C] to-[#B69724] text-white text-xs font-light rounded-full whitespace-nowrap">
                      Featured
                    </span>
                  )
                )}
              </div>
              <p className="text-lg text-stone-600 font-light">{eventTranslations.subtitle[language]}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mb-6 relative z-10">
        <p className="text-base text-stone-700 leading-relaxed font-light mb-3 whitespace-pre-line">
          {hasShortDescription && !isDescriptionExpanded
            ? eventTranslations.shortDescription![language]
            : eventTranslations.description[language]}
        </p>
        {hasShortDescription && (
          <button
            type="button"
            onClick={() => setIsDescriptionExpanded((prev) => !prev)}
            className="mb-3 text-sm font-light transition-colors hover:opacity-80"
            style={{ color: "#B69724" }}
          >
            {isDescriptionExpanded ? t("eventLess") : t("eventMore")}
          </button>
        )}
        <p className="text-sm text-stone-600 font-light italic">{eventTranslations.level[language]}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6 relative z-10">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 bg-yellow-100/50 rounded-xl flex items-center justify-center flex-shrink-0">
            <Calendar className="h-4 w-4" style={{ color: "#B69724" }} />
          </div>
          <div>
            <p className="text-xs text-stone-500 font-light mb-1">Date</p>
            <p className="text-base text-stone-700 font-light">{eventTranslations.date[language]}</p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <div className="w-9 h-9 bg-yellow-100/50 rounded-xl flex items-center justify-center flex-shrink-0">
            <Clock className="h-4 w-4" style={{ color: "#B69724" }} />
          </div>
          <div>
            <p className="text-xs text-stone-500 font-light mb-1">Time</p>
            <p className="text-base text-stone-700 font-light">{eventTranslations.time[language]}</p>
          </div>
        </div>

        {eventTranslations.location?.[language] && (
          <div className="flex items-start gap-3 md:col-span-2">
            <div className="w-9 h-9 bg-yellow-100/50 rounded-xl flex items-center justify-center flex-shrink-0">
              <MapPin className="h-4 w-4" style={{ color: "#B69724" }} />
            </div>
            <div>
              <p className="text-xs text-stone-500 font-light mb-1">Location</p>
              <p className="text-base text-stone-700 font-light">{eventTranslations.location[language]}</p>
            </div>
          </div>
        )}

        {(eventTranslations.earlyBird[language] ||
          eventTranslations.regular[language] ||
          eventTranslations.usc[language]) && (
          <div className="flex items-start gap-3 md:col-span-2">
            <div className="w-9 h-9 bg-yellow-100/50 rounded-xl flex items-center justify-center flex-shrink-0">
              <Gift className="h-4 w-4" style={{ color: "#B69724" }} />
            </div>
            <div className="flex-1">
              <p className="text-xs text-stone-500 font-light mb-2">Pricing</p>
              <div className="space-y-1">
                {eventTranslations.earlyBird[language] && (
                  <p className="text-base text-stone-700 font-light">{eventTranslations.earlyBird[language]}</p>
                )}
                {eventTranslations.regular[language] && (
                  <p className="text-base text-stone-700 font-light">{eventTranslations.regular[language]}</p>
                )}
                {eventTranslations.usc[language] && (
                  <p className="text-sm text-stone-600 font-light">{eventTranslations.usc[language]}</p>
                )}
              </div>
            </div>
          </div>
        )}

        <div className="flex items-start gap-3 md:col-span-2">
          <div className="w-9 h-9 bg-yellow-100/50 rounded-xl flex items-center justify-center flex-shrink-0">
            <Users className="h-4 w-4" style={{ color: "#B69724" }} />
          </div>
          <div>
            <p className="text-xs text-stone-500 font-light mb-1">Availability</p>
            <p className="text-base text-stone-700 font-light">{eventTranslations.spots[language]}</p>
          </div>
        </div>
      </div>

      {!isPast && (
        <div className="pt-6 border-t border-stone-200 relative z-10">
          <div className="text-center">
            <p className="text-base text-stone-700 font-light mb-3">{t("eventReserve")}</p>
            {event.bookingUrl ? (
              <a
                href={event.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r ${event.gradient} text-white rounded-2xl font-light text-base hover:shadow-xl transition-all duration-300 hover:scale-105`}
                style={{
                  boxShadow: "0 10px 30px -8px rgba(182, 151, 36, 0.4)",
                }}
              >
                {t("eventBook")}
              </a>
            ) : (
              <a
                href={`mailto:${event.email}?subject=Reservation: ${eventTranslations.title[language]} - ${eventTranslations.subtitle[language]}&body=Hello,%0D%0A%0D%0AI would like to reserve a spot for the ${eventTranslations.title[language]} - ${eventTranslations.subtitle[language]} on ${eventTranslations.date[language]} at ${eventTranslations.time[language]}.%0D%0A%0D%0AThank you!`}
                className={`inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r ${event.gradient} text-white rounded-2xl font-light text-base hover:shadow-xl transition-all duration-300 hover:scale-105`}
                style={{
                  boxShadow: "0 10px 30px -8px rgba(182, 151, 36, 0.4)",
                }}
              >
                <Mail className="h-4 w-4" />
                {event.email}
              </a>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

function EventsModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const { t, language } = useLanguage()

  if (!isOpen) return null

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose()
    }
  }

  const upcomingEvents = events.filter((event) => !event.past)
  const pastEvents = events.filter((event) => event.past)

  return (
    <div 
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[60] flex items-center justify-center p-1 sm:p-2"
      onClick={handleBackdropClick}
    >
      <div 
        className="bg-stone-50/95 backdrop-blur-xl rounded-2xl sm:rounded-3xl w-full h-full sm:h-auto sm:max-w-[95vw] sm:max-h-[95vh] overflow-hidden border border-yellow-800/20 shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex justify-between items-center p-3 sm:p-4 flex-shrink-0 border-b border-stone-200/50">
          <div>
            <h2 className="text-2xl sm:text-3xl font-light tracking-wide" style={{ color: "#B69724" }}>
              {t("eventsTitle")}
            </h2>
            <p className="text-sm text-stone-600 font-light mt-1">
              {t("eventsSubtitle")}
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-stone-500 hover:text-stone-700 transition-colors p-2 rounded-full hover:bg-stone-200/50 flex-shrink-0"
          >
            <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Events Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          {upcomingEvents.length === 0 && pastEvents.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-stone-600 font-light text-lg">No upcoming workshops at the moment.</p>
            </div>
          ) : (
            <div className="max-w-4xl mx-auto space-y-6">
              {upcomingEvents.length === 0 && pastEvents.length > 0 && (
                <p className="text-center text-stone-600 font-light text-lg pb-2">
                  No upcoming workshops at the moment.
                </p>
              )}
              {upcomingEvents.map((event) => (
                <EventModalCard key={event.id} event={event} language={language} t={t} isPast={false} />
              ))}
              {pastEvents.length > 0 && (
                <>
                  <h3
                    className="text-lg font-light tracking-wide pt-4 border-t border-stone-200"
                    style={{ color: "#B69724" }}
                  >
                    {t("eventsPastTitle")}
                  </h3>
                  {pastEvents.map((event) => (
                    <EventModalCard key={event.id} event={event} language={language} t={t} isPast />
                  ))}
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function ContactSection() {
  const { t } = useLanguage()
  const [ref, isIntersecting] = useIntersectionObserver({ threshold: 0.1 })
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const mailtoLink = `mailto:ginkgoyogaberlin@gmail.com?subject=Message from ${formData.name}&body=${formData.message}`
    window.location.href = mailtoLink
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  return (
    <section id="contact" className="min-h-[90vh] flex items-center justify-center relative overflow-hidden">
      <AuroraBackground />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom right, rgba(182, 151, 36, 0.8), rgba(212, 185, 92, 0.75), rgba(182, 151, 36, 0.8))",
        }}
      />

      <div ref={ref} className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-16 sm:mb-20 lg:mb-24">
          <h2
            className={`text-4xl md:text-6xl font-light mb-8 text-white transition-all duration-1500 tracking-wider leading-tight pb-4 ${isIntersecting ? "opacity-100 translate-y-0" : "opacity-0 translate-y-32"
              }`}
            style={{ lineHeight: "1.2" }}
          >
            {t("contactTitle")}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-6xl mx-auto">
          <div className="space-y-10">
            {[
              {
                icon: MapPin,
                title: t("studioName"),
                content: t("address"),
                link: "https://maps.app.goo.gl/bnawkqrGpbJAu78Y8",
                isLink: true
              },
              {
                icon: Mail,
                title: "Email",
                content: "ginkgoyogaberlin@gmail.com",
                isLink: false
              },
            ].map((item, index) => (
              <div
                key={index}
                className={`flex items-start space-x-6 group transition-all duration-1000 ${isIntersecting ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-32"
                  }`}
                style={{ transitionDelay: `${index * 300}ms` }}
              >
                <div className="relative flex-shrink-0">
                  <div className="w-16 h-16 bg-white/5 backdrop-blur-2xl rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-500 border border-white/10">
                    <item.icon className="h-8 w-8 text-white" />
                  </div>
                  <div className="absolute inset-0 bg-white/10 rounded-2xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-2xl font-light text-white mb-2 tracking-wide">{item.title}</h3>
                  {item.isLink ? (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-amber-100 text-lg font-light leading-relaxed break-words hover:text-amber-200 transition-colors"
                    >
                      {item.content}
                    </a>
                  ) : (
                    <div className="text-amber-100 text-lg font-light leading-relaxed break-words">
                      {item.content.split('|').map((line: string, index: number) => (
                        <div key={index} className={index > 0 ? "mt-2" : ""}>{line}</div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          <form
            onSubmit={handleSubmit}
            className={`bg-white/5 backdrop-blur-2xl rounded-3xl p-10 border border-white/10 transition-all duration-1500 ${isIntersecting ? "opacity-100 translate-x-0" : "opacity-0 translate-x-32"
              }`}
            style={{ transitionDelay: "600ms" }}
          >
            <h3 className="text-3xl font-light text-white mb-8 tracking-wide leading-tight">
              {t("contactTitle")}
            </h3>
            <div className="space-y-6">
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder={t("name")}
                className="w-full px-6 py-4 rounded-2xl bg-white/5 border border-white/10 placeholder-white/50 text-white focus:outline-none focus:ring-2 focus:border-transparent backdrop-blur-xl transition-all duration-500 font-light text-lg"
                style={{ "--tw-ring-color": "rgba(184, 134, 11, 0.5)" } as React.CSSProperties}
                required
              />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder={t("email")}
                className="w-full px-6 py-4 rounded-2xl bg-white/5 border border-white/10 placeholder-white/50 text-white focus:outline-none focus:ring-2 focus:border-transparent backdrop-blur-xl transition-all duration-500 font-light text-lg"
                style={{ "--tw-ring-color": "rgba(184, 134, 11, 0.5)" } as React.CSSProperties}
                required
              />
              <textarea
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                placeholder={t("message")}
                rows={5}
                className="w-full px-6 py-4 rounded-2xl bg-white/5 border border-white/10 placeholder-white/50 text-white focus:outline-none focus:ring-2 focus:border-transparent backdrop-blur-xl resize-none transition-all duration-500 font-light text-lg"
                style={{ "--tw-ring-color": "rgba(184, 134, 11, 0.5)" } as React.CSSProperties}
                required
              />
              <Button
                type="submit"
                className="w-full text-white py-4 rounded-2xl font-light text-lg shadow-2xl transition-all duration-500 tracking-wide"
                style={{
                  background: "linear-gradient(to right, #B69724, #D4B95C, #B69724)",
                  boxShadow: "0 25px 50px -12px rgba(182, 151, 36, 0.3)",
                }}
              >
                {t("sendMessage")}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}

const NEWSLETTER_URL = "https://www.eversports.de/org/widget/4746916c-db29-4da4-a607-d3a2e2078690?venueId=93c2da36-a8bb-4999-bfdc-b83eafe8dd94"
const NEWSLETTER_DISMISS_KEY = "ginkgo-newsletter-dismissed"

function NewsletterSignup({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const { t } = useLanguage()
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!isOpen) return
    closeButtonRef.current?.focus()
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose()
    }
    window.addEventListener("keydown", onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [isOpen, onClose])

  return (
    <div
      className={`fixed inset-0 z-[60] flex items-center justify-center p-4 transition-opacity ${
        isOpen ? "bg-black/50 backdrop-blur-sm opacity-100" : "invisible pointer-events-none opacity-0"
      }`}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
      aria-hidden={!isOpen}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="newsletter-title"
        className="bg-stone-50/95 backdrop-blur-xl rounded-3xl w-full max-w-lg max-h-[90vh] overflow-y-auto border border-yellow-800/20 shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="p-6 sm:p-8">
          <div className="flex justify-between items-start gap-4 mb-6">
            <div>
              <h2 id="newsletter-title" className="text-3xl font-light tracking-wide" style={{ color: "#B69724" }}>
                {t("newsletterTitle")}
              </h2>
              <p className="mt-3 text-stone-600 leading-relaxed font-light">
                {t("newsletterText")}
              </p>
            </div>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              className="text-stone-500 hover:text-stone-700 transition-colors p-2 rounded-full hover:bg-stone-200/50 flex-shrink-0"
              aria-label={t("newsletterClose")}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <a
            href={NEWSLETTER_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="block w-full text-center text-white py-3 rounded-xl font-light text-lg tracking-wide transition-all duration-300 hover:opacity-90"
            style={{
              background: "linear-gradient(to right, #B69724, #D4B95C)",
              boxShadow: "0 12px 30px -12px rgba(182, 151, 36, 0.45)",
            }}
          >
            {t("newsletterSubscribe")}
          </a>
          <button
            type="button"
            onClick={onClose}
            className="mt-3 w-full px-4 py-2.5 text-stone-600 hover:text-stone-800 font-light text-sm transition-all duration-300 border border-stone-200 rounded-xl hover:border-stone-300 hover:bg-stone-50"
          >
            {t("newsletterLater")}
          </button>
        </div>
      </div>
    </div>
  )
}

function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="bg-slate-900 text-white py-16 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-[#B69724]/20 via-[#D4B95C]/20 to-[#B69724]/20" />
      <FloatingOrbs />
      <div className="container mx-auto px-6 text-center relative z-10">
        <div className="flex items-center justify-center space-x-4 mb-8 group">
          <div className="w-12 h-12 rounded-full overflow-hidden flex items-center justify-center group-hover:rotate-12 transition-all duration-700 shadow-lg">
            <img
              src="/images/ginkgo-logo.jpg"
              alt="Ginkgo Yoga Logo"
              className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-500"
              style={{ clipPath: "circle(50% at 50% 50%)" }}
            />
          </div>
          <span className="text-3xl font-light tracking-wider" style={{ color: "#B69724" }}>
            Ginkgo Yoga
          </span>
        </div>
        <a
          href={NEWSLETTER_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mb-6 inline-flex items-center gap-2 text-sm font-light tracking-wide text-[#D4B95C] hover:text-white transition-colors duration-300"
        >
          <Mail className="h-4 w-4" />
          {t("newsletterLink")}
        </a>
        <p className="text-slate-400 text-sm font-light mb-4">
          © 2025 Ginkgo Yoga. All rights reserved.
        </p>
        <p className="text-slate-500 text-xs font-light">
          Made with ❤️ by{" "}
          <a
            href="https://ganeshdip.dev"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-400 hover:text-[#B69724] transition-colors duration-300"
          >
            ganeshdip.dev
          </a>
        </p>
      </div>
    </footer>
  )
}

function useIsClient() {
  const [isClient, setIsClient] = useState(false)
  useEffect(() => setIsClient(true), [])
  return isClient
}

function VenueRentalDialog() {
  const { t, tArray } = useLanguage()
  const [isOpen, setIsOpen] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    date: '',
    duration: ''
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const mailtoLink = `mailto:ginkgoyogaberlin@gmail.com?subject=Venue Rental Inquiry from ${formData.name}&body=Name: ${formData.name}%0D%0ADate: ${formData.date}%0D%0ADuration: ${formData.duration}%0D%0A%0D%0A${formData.message}`
    window.location.href = mailtoLink
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-8 right-4 md:right-8 z-40 bg-gradient-to-r from-[#B69724] to-[#D4B95C] text-white px-6 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2 group"
      >
        <Theater className="w-4 h-4 flex-shrink-0 group-hover:rotate-12 transition-transform duration-300" />
        {/* Fixed-width text area matching the upcoming-event bubble so both
            bubbles keep identical dimensions across languages and devices. */}
        <span className="block w-24 text-center truncate text-xs font-light tracking-wide">{t("venueRental")}</span>
      </button>

      {isOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-stone-50/95 backdrop-blur-xl rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto border border-yellow-800/20 shadow-2xl">
            <div className="p-8">
              {/* Header */}
              <div className="flex justify-between items-start mb-8">
                <div>
                  <h2 className="text-3xl font-light tracking-wide" style={{ color: "#B69724" }}>
                    {t("venueRentalTitle")}
                  </h2>
                  <p className="mt-4 text-stone-600 leading-relaxed font-light">
                    {t("venueRentalDescription")}
                  </p>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-stone-500 hover:text-stone-700 transition-colors p-2"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Features */}
              <div className="mb-8">
                <h3 className="text-xl font-light mb-4" style={{ color: "#B69724" }}>
                  {t("venueFeatures")}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {tArray("venueFeaturesItems").map((feature: string, index: number) => (
                    <div key={index} className="flex items-center space-x-2">
                      <div
                        className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0"
                        style={{ background: "linear-gradient(to bottom right, #B69724, #D4B95C)" }}
                      >
                        <Check className="h-2.5 w-2.5 text-white" />
                      </div>
                      <span className="text-stone-600 font-light">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Contact Form */}
              <div>
                <h3 className="text-xl font-light mb-4" style={{ color: "#B69724" }}>
                  {t("venueContact")}
                </h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder={t("name")}
                    className="w-full px-4 py-2 rounded-xl bg-white/50 border border-stone-200 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-[#B69724]/50 focus:border-transparent transition-all duration-300 font-light"
                    required
                  />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder={t("email")}
                    className="w-full px-4 py-2 rounded-xl bg-white/50 border border-stone-200 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-[#B69724]/50 focus:border-transparent transition-all duration-300 font-light"
                    required
                  />
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 rounded-xl bg-white/50 border border-stone-200 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-[#B69724]/50 focus:border-transparent transition-all duration-300 font-light"
                      required
                    />
                    <input
                      type="text"
                      name="duration"
                      value={formData.duration}
                      onChange={handleInputChange}
                      placeholder="Duration (e.g., 2 hours, full day)"
                      className="w-full px-4 py-2 rounded-xl bg-white/50 border border-stone-200 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-[#B69724]/50 focus:border-transparent transition-all duration-300 font-light"
                      required
                    />
                  </div>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Tell us about your event"
                    rows={4}
                    className="w-full px-4 py-2 rounded-xl bg-white/50 border border-stone-200 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-[#B69724]/50 focus:border-transparent resize-none transition-all duration-300 font-light"
                    required
                  />
                  <Button
                    type="submit"
                    className="w-full text-white py-3 rounded-xl font-light text-lg shadow-xl transition-all duration-500 tracking-wide"
                    style={{
                      background: "linear-gradient(to right, #B69724, #D4B95C, #B69724)",
                      boxShadow: "0 20px 40px -12px rgba(182, 151, 36, 0.3)",
                    }}
                  >
                    {t("venueInquiry")}
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

function StudioShell() {
  const { mode, flipping } = useSiteMode()
  const { t } = useLanguage()
  const isKids = mode === "kids"
  const [isScheduleModalOpen, setIsScheduleModalOpen] = useState(false)
  const [isEventsModalOpen, setIsEventsModalOpen] = useState(false)
  const [isNewsletterOpen, setIsNewsletterOpen] = useState(false)

  const closeNewsletter = useCallback(() => {
    try {
      localStorage.setItem(NEWSLETTER_DISMISS_KEY, "1")
    } catch {
      // Ignore storage failures; the popup can still be closed for this visit.
    }
    setIsNewsletterOpen(false)
  }, [])

  useEffect(() => {
    document.title = isKids ? "Ginkgo Kids" : "Ginkgo Yoga"
  }, [isKids])

  useEffect(() => {
    if (isKids || flipping) {
      setIsScheduleModalOpen(false)
      setIsEventsModalOpen(false)
      setIsNewsletterOpen(false)
      return
    }
    let dismissed = false
    try {
      dismissed = localStorage.getItem(NEWSLETTER_DISMISS_KEY) === "1"
    } catch {
      dismissed = true
    }
    if (dismissed) return

    const timer = setTimeout(() => setIsNewsletterOpen(true), 800)
    return () => clearTimeout(timer)
  }, [isKids, flipping])

  return (
    <div
      className={`min-h-screen scroll-smooth ${flipping ? "site-is-flipping" : ""}`}
    >
      <style jsx global>{`
          @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@200;300;400;500;600&family=Outfit:wght@200;300;400;500&display=swap');

          * {
            font-family: 'Plus Jakarta Sans', 'Outfit', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            scroll-behavior: smooth;
          }

          h1, h2, h3, h4, h5, h6 {
            font-family: 'Outfit', 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          }
          
          html {
            scroll-behavior: smooth;
          }
          
          body {
            scroll-behavior: smooth;
          }
          
          @keyframes gradient-flow {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
          
          @keyframes fade-in-up {
            from {
              opacity: 0;
              transform: translateY(40px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          
          @keyframes levitate {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-15px); }
          }
          
          @keyframes float-elegant {
            0%, 100% { transform: translateY(0px) translateX(0px) rotate(0deg); }
            25% { transform: translateY(-20px) translateX(10px) rotate(5deg); }
            50% { transform: translateY(-10px) translateX(-5px) rotate(-3deg); }
            75% { transform: translateY(-25px) translateX(-10px) rotate(7deg); }
          }
          
          @keyframes pulse-gentle {
            0%, 100% { opacity: 1; transform: scale(1); }
            50% { opacity: 0.8; transform: scale(1.05); }
          }
          
          @keyframes spin-slow {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
          
          @keyframes morph-1 {
            0%,100% { border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%; transform: rotate(0deg) scale(1); }
            25%     { border-radius: 30% 60% 70% 40% / 50% 60% 30% 60%; transform: rotate(90deg) scale(1.1); }
            50%     { border-radius: 50% 60% 30% 60% / 30% 60% 70% 40%; transform: rotate(180deg) scale(0.9); }
            75%     { border-radius: 60% 40% 60% 30% / 70% 30% 60% 40%; transform: rotate(270deg) scale(1.05); }
          }

          @keyframes morph-2 {
            0%,100% { border-radius: 40% 60% 60% 40% / 70% 50% 30% 60%; transform: rotate(0deg) scale(1); }
            33%     { border-radius: 70% 30% 50% 60% / 40% 70% 60% 30%; transform: rotate(120deg) scale(1.1); }
            66%     { border-radius: 30% 70% 40% 60% / 60% 40% 70% 50%; transform: rotate(240deg) scale(0.95); }
          }

          @keyframes morph-3 {
            0%,100% { border-radius: 50% 50% 80% 20% / 90% 25% 75% 10%; transform: rotate(0deg) scale(1); }
            50%     { border-radius: 20% 80% 50% 50% / 10% 75% 25% 90%; transform: rotate(180deg) scale(1.08); }
          }

          /* Aurora background helpers */
          .aurora-bg        { position:absolute; inset:0; overflow:hidden; }
          .aurora           { position:absolute; width:100%; height:100%; opacity:.25; filter:blur(45px); }
          .aurora-1         { background:linear-gradient(45deg,#B69724,#D4B95C,#E6D7A7); }
          .aurora-2         { background:linear-gradient(-45deg,#D4B95C,#E6D7A7,#B69724); }
          .aurora-3         { background:linear-gradient(90deg,#B69724,#D4B95C,#E6D7A7); }
          .aurora-4         { background:linear-gradient(-90deg,#E6D7A7,#D4B95C,#B69724); }

          @keyframes aurora-move-1 {
            0%,100% { transform:translateX(-100%) translateY(-50%) rotate(0deg); }
            50%     { transform:translateX( 100%) translateY( 50%) rotate(180deg); }
          }
          @keyframes aurora-move-2 {
            0%,100% { transform:translateX( 100%) translateY(100%) rotate(0deg); }
            50%     { transform:translateX(-100%) translateY(-100%) rotate(-180deg); }
          }
          @keyframes aurora-move-3 {
            0%,100% { transform:translateY(-100%) translateX( 50%) rotate(0deg); }
            50%     { transform:translateY( 100%) translateX(-50%) rotate(90deg); }
          }
          @keyframes aurora-move-4 {
            0%,100% { transform:translateY( 100%) translateX(-50%) rotate(0deg); }
            50%     { transform:translateY(-100%) translateX( 50%) rotate(-90deg); }
          }

          /* Custom scrollbar */
          ::-webkit-scrollbar        { width:8px; }
          ::-webkit-scrollbar-track  { background:linear-gradient(to bottom,#fdf4e3,#fef7e7); }
          ::-webkit-scrollbar-thumb  { background:linear-gradient(to bottom,#B8860B,#DAA520); border-radius:4px; }
          ::-webkit-scrollbar-thumb:hover { background:linear-gradient(to bottom,#8b6508,#c08f36); }

          /* Responsive modal fixes for embedded calendar modals */
          @media (max-width: 640px) {
            /* Target any modals that might appear from iframes */
            body > div[role="dialog"],
            body > div[class*="modal"],
            body > div[class*="Modal"],
            body > div[class*="dialog"],
            body > div[class*="Dialog"] {
              max-width: 95vw !important;
              max-height: 95vh !important;
              margin: 2.5vh auto !important;
              padding: 1rem !important;
              overflow-y: auto !important;
            }
            
            /* Ensure modal content is scrollable on mobile */
            body > div[role="dialog"] > div,
            body > div[class*="modal"] > div,
            body > div[class*="Modal"] > div {
              max-height: calc(95vh - 2rem) !important;
              overflow-y: auto !important;
            }
          }
        `}</style>

      <Header
        onScheduleClick={() => setIsScheduleModalOpen(true)}
        onEventsClick={() => setIsEventsModalOpen(true)}
      />

      {isKids ? (
        <KidsSite t={t} />
      ) : (
        <>
          <main className="space-y-4">
            <HeroSection onScheduleClick={() => setIsScheduleModalOpen(true)} />
            <AboutSection />
            <InstructorsSection />
            <PricingSection />
            <ContactSection />
          </main>
          <Footer />
          <VenueRentalDialog />
          <NewsletterSignup isOpen={isNewsletterOpen} onClose={closeNewsletter} />
          <ScheduleModal
            isOpen={isScheduleModalOpen}
            onClose={() => setIsScheduleModalOpen(false)}
          />
          <EventsModal
            isOpen={isEventsModalOpen}
            onClose={() => setIsEventsModalOpen(false)}
          />
          <EventsPopup onOpenModal={() => setIsEventsModalOpen(true)} />
        </>
      )}
    </div>
  )
}

function YogaStudioPortfolio() {
  const isClient = useIsClient()

  if (!isClient) {
    return null
  }

  return (
    <LanguageProvider>
      <SiteModeProvider>
        <StudioShell />
      </SiteModeProvider>
    </LanguageProvider>
  )
}

export default dynamic(() => Promise.resolve(YogaStudioPortfolio), {
  ssr: false
})
