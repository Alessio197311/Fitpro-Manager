/* ============================================
   FitPro Manager - Data & Configuration
   Workout Programs, Exercises Database, etc.
   ============================================ */

// Workout Programs
const WORKOUT_PROGRAMS = {
  A: {
      name: 'PUSH POWER',
      description: 'Petto, Spalle, Tricipiti, Addome',
      warmup: {
          duration: 5,
          exercises: 'Jumping jacks, arm circles, panca vuota'
      },
      exercises: [
          {
              id: 'panca_piana',
              name: 'Panca Piana Bilanciere',
              target: 'Petto, Tricipiti, Spalle anteriori',
              sets: 4,
              reps: '6-8',
              rest: 120,
              weight: '70-80% 1RM',
              instructions: 'Sdraiati sulla panca, piedi ben piantati a terra. Impugna il bilanciere con presa media (poco più larga delle spalle). Abbassa il bilanciere al petto controllando la discesa, poi spingi verso l\'alto contraendo il petto.',
              tips: 'Mantieni le scapole retratte, non rimbalzare sul petto',
              videoUrl: 'https://www.youtube.com/results?search_query=panca+piana+tecnica+esecuzione'
          },
          {
              id: 'military_press',
              name: 'Military Press in Piedi',
              target: 'Spalle, Tricipiti, Core',
              sets: 4,
              reps: '6-8',
              rest: 120,
              weight: 'Carico progressivo',
              instructions: 'In piedi, bilanciere all\'altezza delle clavicole. Spingi verso l\'alto mantenendo il core contratto e il corpo stabile. Non iperestendere la schiena.',
              tips: 'Glutei contratti, sguardo avanti, respira',
              videoUrl: 'https://www.youtube.com/results?search_query=military+press+tecnica'
          },
          {
              id: 'dips',
              name: 'Dips (o Panca Stretta)',
              target: 'Tricipiti, Petto inferiore, Spalle',
              sets: 3,
              reps: '8-10',
              rest: 90,
              weight: 'Corpo libero o zavorra',
              instructions: 'Alle parallele, corpo leggermente inclinato avanti. Scendi controllando fino a 90° ai gomiti, poi risali estendendo completamente le braccia.',
              tips: 'Non scendere troppo per evitare stress alle spalle',
              videoUrl: 'https://www.youtube.com/results?search_query=dips+tricipiti+tecnica'
          },
          {
              id: 'alzate_laterali',
              name: 'Alzate Laterali Manubri',
              target: 'Deltoidi laterali',
              sets: 3,
              reps: '10-12',
              rest: 60,
              weight: 'Carico moderato',
              instructions: 'In piedi, manubri ai fianchi. Solleva le braccia lateralmente fino all\'altezza delle spalle, mantenendo i gomiti leggermente flessi.',
              tips: 'Non dondolare, movimento controllato, mignolo più alto del pollice',
              videoUrl: 'https://www.youtube.com/results?search_query=alzate+laterali+manubri'
          },
          {
              id: 'french_press',
              name: 'French Press',
              target: 'Tricipiti (capo lungo)',
              sets: 3,
              reps: '10-12',
              rest: 60,
              weight: 'Carico moderato',
              instructions: 'Sdraiato sulla panca, bilanciere o manubri sopra la testa. Piega i gomiti abbassando il peso dietro la testa, poi estendi completamente.',
              tips: 'Gomiti fermi, solo avambracci si muovono',
              videoUrl: 'https://www.youtube.com/results?search_query=french+press+tecnica'
          }
      ],
      finisher: {
          name: 'FINISHER ADDOMINALI',
          duration: 8,
          circuit: [
              { exercise: 'Plank', sets: 3, duration: '45-60 sec' },
              { exercise: 'Russian Twist con manubrio', sets: 3, reps: 20 },
              { exercise: 'Leg Raises alla sbarra', sets: 3, reps: '10-12' }
          ]
      },
      cooldown: {
          duration: 3,
          description: 'Stretching spalle e petto'
      }
  },
  B: {
      name: 'PULL POWER',
      description: 'Schiena, Bicipiti, Addome',
      warmup: {
          duration: 5,
          exercises: 'Band pull-aparts, dead hang, rowing leggero'
      },
      exercises: [
          {
              id: 'stacco_terra',
              name: 'Stacco da Terra',
              target: 'Schiena, Glutei, Femorali, Trapezi',
              sets: 4,
              reps: '5',
              rest: 180,
              weight: 'Carico progressivo',
              instructions: 'Piedi larghezza spalle sotto il bilanciere. Afferra la sbarra con presa alternata o doppia. Schiena dritta, petto in fuori. Solleva il peso estendendo anche e ginocchia contemporaneamente.',
              tips: 'Mantieni la barra vicina alle gambe, core contratto, sguardo avanti',
              videoUrl: 'https://www.youtube.com/results?search_query=stacco+da+terra+tecnica'
          },
          {
              id: 'pullup',
              name: 'Pull-up o Chin-up',
              target: 'Gran dorsale, Bicipiti, Trapezi',
              sets: 4,
              reps: 'Max',
              rest: 120,
              weight: 'Corpo libero o assistiti',
              instructions: 'Appeso alla sbarra con presa prona (pull-up) o supina (chin-up). Tira il corpo verso l\'alto fino a portare il mento sopra la sbarra, poi scendi controllando.',
              tips: 'Scapole retratte, petto verso la sbarra, no dondolio',
              videoUrl: 'https://www.youtube.com/results?search_query=pull+up+chin+up+tecnica'
          },
          {
              id: 'rematore_bilanciere',
              name: 'Rematore Bilanciere',
              target: 'Gran dorsale, Romboidi, Trapezi',
              sets: 4,
              reps: '8-10',
              rest: 90,
              weight: 'Carico importante',
              instructions: 'Busto inclinato 45°, ginocchia leggermente flesse. Tira il bilanciere verso l\'addome, portando i gomiti indietro e contraendo le scapole.',
              tips: 'Schiena piatta, non usare lo slancio',
              videoUrl: 'https://www.youtube.com/results?search_query=rematore+bilanciere+tecnica'
          },
          {
              id: 'rematore_manubri',
              name: 'Rematore Manubri',
              target: 'Gran dorsale, Trapezi',
              sets: 3,
              reps: '10-12 per braccio',
              rest: 60,
              weight: 'Carico moderato',
              instructions: 'Appoggiato alla panca con una mano e un ginocchio. Tira il manubrio verso il fianco, gomito lungo il corpo, contraendo la schiena.',
              tips: 'Non ruotare il busto, movimento controllato',
              videoUrl: 'https://www.youtube.com/results?search_query=rematore+manubri+un+braccio'
          },
          {
              id: 'curl_bilanciere',
              name: 'Curl Bilanciere',
              target: 'Bicipiti',
              sets: 3,
              reps: '10-12',
              rest: 60,
              weight: 'Carico moderato',
              instructions: 'In piedi, bilanciere con presa supina. Fletti i gomiti portando il bilanciere verso le spalle, senza muovere i gomiti dalla posizione.',
              tips: 'Gomiti fermi ai fianchi, no oscillazioni del corpo',
              videoUrl: 'https://www.youtube.com/results?search_query=curl+bilanciere+bicipiti'
          },
          {
              id: 'hammer_curl',
              name: 'Hammer Curl',
              target: 'Bicipiti, Brachiale, Avambracci',
              sets: 3,
              reps: '12',
              rest: 60,
              weight: 'Manubri',
              instructions: 'In piedi, manubri con presa neutra (pollici verso l\'alto). Fletti i gomiti alternando o simultaneamente.',
              tips: 'Movimento controllato, contrazione massima in cima',
              videoUrl: 'https://www.youtube.com/results?search_query=hammer+curl+tecnica'
          }
      ],
      finisher: {
          name: 'FINISHER ADDOMINALI',
          duration: 8,
          circuit: [
              { exercise: 'Mountain climbers', sets: 3, duration: '30 sec' },
              { exercise: 'Dead bug', sets: 3, reps: '12 per lato' },
              { exercise: 'Plank laterale', sets: 3, duration: '30 sec per lato' }
          ]
      },
      cooldown: {
          duration: 3,
          description: 'Stretching schiena'
      }
  },
  C: {
      name: 'LEGS & CIRCUIT',
      description: 'Gambe + Circuito Metabolico',
      warmup: {
          duration: 5,
          exercises: 'Squat corpo libero, affondi, mobilità anche'
      },
      exercises: [
          {
              id: 'back_squat',
              name: 'Back Squat',
              target: 'Quadricipiti, Glutei, Femorali',
              sets: 4,
              reps: '6-8',
              rest: 180,
              weight: 'Carico importante',
              instructions: 'Bilanciere sulle spalle (trapezi), piedi larghezza spalle. Scendi controllando fino a portare le cosce parallele al suolo, poi risali spingendo sui talloni.',
              tips: 'Ginocchia in linea con le punte dei piedi, schiena dritta, petto in fuori',
              videoUrl: 'https://www.youtube.com/results?search_query=back+squat+tecnica+esecuzione'
          },
          {
              id: 'front_squat',
              name: 'Front Squat o Goblet Squat',
              target: 'Quadricipiti, Core',
              sets: 3,
              reps: '10',
              rest: 120,
              weight: 'Carico moderato',
              instructions: 'Bilanciere davanti sulle spalle (front) o manubrio al petto (goblet). Scendi mantenendo il busto più verticale possibile.',
              tips: 'Gomiti alti, core contratto, ginocchia fuori',
              videoUrl: 'https://www.youtube.com/results?search_query=front+squat+goblet+squat'
          },
          {
              id: 'romanian_deadlift',
              name: 'Romanian Deadlift',
              target: 'Femorali, Glutei, Lombari',
              sets: 3,
              reps: '10',
              rest: 90,
              weight: 'Carico moderato',
              instructions: 'In piedi con bilanciere davanti. Piega il busto in avanti mantenendo le gambe quasi tese, sentendo lo stretch nei femorali. Ritorna contraendo glutei e femorali.',
              tips: 'Schiena piatta, bilanciere vicino alle gambe',
              videoUrl: 'https://www.youtube.com/results?search_query=romanian+deadlift+tecnica'
          },
          {
              id: 'bulgarian_split',
              name: 'Bulgarian Split Squat',
              target: 'Quadricipiti, Glutei, Equilibrio',
              sets: 3,
              reps: '8 per gamba',
              rest: 90,
              weight: 'Manubri o bilanciere',
              instructions: 'Una gamba dietro su rialzo, l\'altra avanti. Scendi piegando entrambe le ginocchia, mantenendo il busto verticale.',
              tips: 'Ginocchio davanti non supera la punta del piede',
              videoUrl: 'https://www.youtube.com/results?search_query=bulgarian+split+squat'
          }
      ],
      metabolicCircuit: {
          name: 'CIRCUITO METABOLICO',
          duration: 15,
          rounds: 3,
          exercises: [
              { exercise: 'Kettlebell swing (o manubrio)', reps: 15 },
              { exercise: 'Burpees', reps: 10 },
              { exercise: 'Box jumps (o jump squat)', reps: 12 },
              { exercise: 'Battle ropes o jumping jacks', duration: '30 sec' }
          ],
          rest: '90 sec tra i round'
      },
      cardioFinale: {
          duration: 14,
          description: 'Macchina cardio - Programma HIIT brucia calorie'
      },
      cooldown: {
          duration: 3,
          description: 'Stretching gambe'
      }
  }
};

// Complete Exercise Library
const EXERCISE_LIBRARY = {
  // PETTO
  petto: [
      {
          id: 'panca_piana',
          name: 'Panca Piana Bilanciere',
          muscleGroup: 'petto',
          equipment: 'Bilanciere, Panca',
          difficulty: 'Intermedio',
          description: 'Esercizio fondamentale per lo sviluppo del petto',
          execution: [
              'Sdraiati sulla panca con i piedi ben piantati a terra',
              'Impugna il bilanciere con presa poco più larga delle spalle',
              'Abbassa il bilanciere al petto controllando la discesa (2-3 sec)',
              'Spingi verso l\'alto contraendo il petto fino a estensione completa',
              'Non rimbalzare il bilanciere sul petto'
          ],
          commonMistakes: [
              'Alzare i piedi da terra',
              'Rimbalzare il bilanciere sul petto',
              'Perdere la retrazione scapolare',
              'Sollevare i glutei dalla panca'
          ],
          variations: [
              'Panca inclinata (deltoidi e petto alto)',
              'Panca declinata (petto basso)',
              'Panca con manubri (maggior ROM)'
          ]
      },
      {
          id: 'panca_inclinata',
          name: 'Panca Inclinata Manubri',
          muscleGroup: 'petto',
          equipment: 'Manubri, Panca inclinata',
          difficulty: 'Intermedio',
          description: 'Enfasi sul petto superiore e deltoidi anteriori',
          execution: [
              'Regola la panca a 30-45 gradi',
              'Siediti con manubri sulle cosce',
              'Porta i manubri in posizione con un movimento esplosivo',
              'Abbassa controllando, poi spingi verso l\'alto'
          ],
          commonMistakes: [
              'Inclinazione troppo alta (diventa military press)',
              'Scendere troppo poco (ROM incompleto)',
              'Perdere il contatto schiena-panca'
          ]
      }
  ],
  
  // SPALLE
  spalle: [
      {
          id: 'military_press',
          name: 'Military Press',
          muscleGroup: 'spalle',
          equipment: 'Bilanciere',
          difficulty: 'Avanzato',
          description: 'Re degli esercizi per le spalle',
          execution: [
              'In piedi, piedi larghezza spalle',
              'Bilanciere all\'altezza delle clavicole',
              'Core e glutei contratti',
              'Spingi verso l\'alto in linea verticale',
              'Scapole protese in alto al termine del movimento'
          ],
          commonMistakes: [
              'Iperestensione lombare',
              'Spingere il bilanciere avanti invece che su',
              'Non coinvolgere il core'
          ],
          variations: [
              'Push press (con aiuto delle gambe)',
              'Military press seduto',
              'Handstand push-ups'
          ]
      },
      {
          id: 'alzate_laterali',
          name: 'Alzate Laterali',
          muscleGroup: 'spalle',
          equipment: 'Manubri',
          difficulty: 'Base',
          description: 'Isolamento deltoidi laterali',
          execution: [
              'In piedi, manubri ai fianchi con presa neutra',
              'Gomiti leggermente flessi',
              'Solleva le braccia lateralmente fino all\'altezza spalle',
              'Mignolo leggermente più alto del pollice',
              'Abbassa controllando'
          ],
          commonMistakes: [
              'Usare troppo peso e dondolare',
              'Alzare sopra le spalle',
              'Gomiti troppo piegati'
          ]
      }
  ],
  
  // SCHIENA
  schiena: [
      {
          id: 'stacco_terra',
          name: 'Stacco da Terra',
          muscleGroup: 'schiena',
          equipment: 'Bilanciere',
          difficulty: 'Avanzato',
          description: 'Il re degli esercizi per la catena posteriore',
          execution: [
              'Piedi sotto il bilanciere, larghezza spalle',
              'Afferra la sbarra (presa alternata o doppia)',
              'Schiena piatta, petto in fuori, sguardo avanti',
              'Solleva estendendo anche e ginocchia insieme',
              'Lockout con glutei contratti in cima',
              'Abbassa controllando lungo le gambe'
          ],
          commonMistakes: [
              'Schiena curva (rischio infortuni)',
              'Tirare di braccia',
              'Bilanciere lontano dal corpo',
              'Non completare il lockout'
          ],
          variations: [
              'Sumo deadlift',
              'Romanian deadlift',
              'Trap bar deadlift'
          ]
      },
      {
          id: 'pullup',
          name: 'Pull-up / Chin-up',
          muscleGroup: 'schiena',
          equipment: 'Sbarra',
          difficulty: 'Intermedio-Avanzato',
          description: 'Esercizio fondamentale per la schiena e le braccia',
          execution: [
              'Appeso alla sbarra con presa prona (pull-up) o supina (chin-up)',
              'Scapole retratte e depresse',
              'Tira il corpo verso l\'alto pensando a portare i gomiti al bacino',
              'Mento sopra la sbarra',
              'Scendi controllando fino a braccia quasi tese'
          ],
          commonMistakes: [
              'Dondolare e usare lo slancio (kipping)',
              'ROM incompleto',
              'Spalle in avanti',
              'Scendere troppo velocemente'
          ],
          variations: [
              'Pull-up assistiti (banda elastica)',
              'Chin-up (più enfasi bicipiti)',
              'Pull-up zavorrati',
              'Muscle-up'
          ]
      }
  ],
  
  // BRACCIA
  braccia: [
      {
          id: 'curl_bilanciere',
          name: 'Curl Bilanciere',
          muscleGroup: 'braccia',
          equipment: 'Bilanciere',
          difficulty: 'Base',
          description: 'Esercizio classico per i bicipiti',
          execution: [
              'In piedi, bilanciere con presa supina (palmi verso l\'alto)',
              'Gomiti fermi ai fianchi',
              'Fletti i gomiti portando il bilanciere verso le spalle',
              'Contrai i bicipiti in cima',
              'Abbassa controllando senza rilassare completamente'
          ],
          commonMistakes: [
              'Oscillare il corpo',
              'Muovere i gomiti avanti',
              'Usare troppo peso',
              'ROM incompleto'
          ],
          variations: [
              'Curl con manubri',
              'Curl alla panca Scott',
              'Curl a martello',
              'Curl al cavo'
          ]
      },
      {
          id: 'dips',
          name: 'Dips per Tricipiti',
          muscleGroup: 'braccia',
          equipment: 'Parallele',
          difficulty: 'Intermedio',
          description: 'Esercizio compound per tricipiti e petto',
          execution: [
              'Alle parallele, braccia tese, corpo verticale',
              'Scendi piegando i gomiti fino a 90°',
              'Gomiti lungo il corpo (enfasi tricipiti)',
              'Risali estendendo completamente le braccia'
          ],
          commonMistakes: [
              'Scendere troppo (stress sulle spalle)',
              'Gomiti troppo larghi',
              'Non estendere completamente',
              'Dondolare'
          ],
          variations: [
              'Dips zavorranti',
              'Dips tra panche',
              'Ring dips'
          ]
      }
  ],
  
  // GAMBE
  gambe: [
      {
          id: 'back_squat',
          name: 'Back Squat',
          muscleGroup: 'gambe',
          equipment: 'Bilanciere, Rack',
          difficulty: 'Avanzato',
          description: 'Il re degli esercizi per le gambe',
          execution: [
              'Bilanciere sui trapezi (high bar) o poco sotto (low bar)',
              'Piedi larghezza spalle, punte leggermente extraruotate',
              'Schiena dritta, petto in fuori, sguardo avanti',
              'Scendi spingendo le ginocchia fuori',
              'Scendi fino a cosce parallele al suolo (o più)',
              'Risali spingendo sui talloni, glutei contratti'
          ],
          commonMistakes: [
              'Ginocchia che collassano dentro',
              'Schiena curva',
              'Sollevare i talloni',
              'ROM incompleto',
              'Non raggiungere il parallelo'
          ],
          variations: [
              'Front squat',
              'Goblet squat',
              'Box squat',
              'Pause squat'
          ]
      },
      {
          id: 'romanian_deadlift',
          name: 'Romanian Deadlift',
          muscleGroup: 'gambe',
          equipment: 'Bilanciere',
          difficulty: 'Intermedio',
          description: 'Enfasi su femorali e glutei',
          execution: [
              'In piedi con bilanciere davanti',
              'Gambe quasi tese, leggera flessione ginocchia',
              'Piega il busto in avanti mantenendo schiena piatta',
              'Senti lo stretch nei femorali',
              'Ritorna contraendo glutei e femorali',
              'Bilanciere vicino alle gambe'
          ],
          commonMistakes: [
              'Piegare troppo le ginocchia (diventa stacco normale)',
              'Schiena curva',
              'Bilanciere lontano dal corpo'
          ]
      }
  ],
  
  // ADDOME
  addome: [
      {
          id: 'plank',
          name: 'Plank',
          muscleGroup: 'addome',
          equipment: 'Nessuno',
          difficulty: 'Base',
          description: 'Esercizio isometrico per il core',
          execution: [
              'Posizione di push-up con appoggio su avambracci',
              'Corpo in linea retta dalla testa ai talloni',
              'Core contratto, glutei contratti',
              'Sguardo verso il basso',
              'Mantieni la posizione senza cedere'
          ],
          commonMistakes: [
              'Bacino troppo alto o troppo basso',
              'Schiena curva',
              'Trattenere il respiro',
              'Spalle troppo avanti'
          ],
          variations: [
              'Plank laterale',
              'Plank con piedi rialzati',
              'RKC plank (massima contrazione)',
              'Plank con movimenti (mountain climbers)'
          ]
      }
  ]
};

// Motivational Quotes
const MOTIVATIONAL_QUOTES = [
  "La disciplina batte la motivazione. Sempre.",
  "Il successo inizia alle 7:00 del mattino.",
  "Non aspettare il momento perfetto. Il momento è ORA.",
  "I manager di successo gestiscono anche il proprio corpo.",
  "60 minuti oggi, una vita migliore domani.",
  "Le scuse bruciano zero calorie.",
  "Il dolore è temporaneo, l'orgoglio è per sempre.",
  "Non si tratta di avere tempo. Si tratta di farlo.",
  "La versione migliore di te stesso ti aspetta.",
  "Ogni ripetizione è un investimento su te stesso.",
  "La tua unica competizione sei tu di ieri.",
  "Leader al lavoro, campione in palestra.",
  "L'eccellenza è un'abitudine, non un atto.",
  "Chi si allena al mattino domina la giornata.",
  "Forza fisica = Forza mentale = Forza imprenditoriale.",
  "Giugno 2025: il tuo obiettivo ti aspetta.",
  "Ogni workout completato è una vittoria.",
  "Non mollare quello che vuoi di più per quello che vuoi ora.",
  "Il tuo corpo può sopportare quasi tutto. È la tua mente che devi convincere.",
  "I risultati arrivano fuori dalla comfort zone."
];

// Achievements Configuration
const ACHIEVEMENTS = [
  {
      id: 'first_week',
      name: 'Prima Settimana',
      description: 'Completa la prima settimana di allenamenti',
      icon: '✅',
      requirement: { type: 'workouts', value: 3 },
      xp: 100
  },
  {
      id: 'ten_workouts',
      name: '10 Allenamenti',
      description: 'Raggiungi 10 allenamenti totali',
      icon: '🏅',
      requirement: { type: 'workouts', value: 10 },
      xp: 250
  },
  {
      id: 'first_kilo',
      name: 'Primo Chilo',
      description: 'Perdi il primo chilo',
      icon: '🎯',
      requirement: { type: 'weightLost', value: 1 },
      xp: 200
  },
  {
      id: 'perfect_month',
      name: 'Mese Perfetto',
      description: 'Completa tutti gli allenamenti per un mese',
      icon: '🔥',
      requirement: { type: 'perfectMonth', value: 1 },
      xp: 500
  },
  {
      id: 'fifty_workouts',
      name: '50 Allenamenti',
      description: 'Raggiungi 50 allenamenti totali',
      icon: '💪',
      requirement: { type: 'workouts', value: 50 },
      xp: 1000
  },
  {
      id: 'goal_reached',
      name: 'Obiettivo Raggiunto',
      description: 'Raggiungi il peso obiettivo di 80kg',
      icon: '🏆',
      requirement: { type: 'goalWeight', value: 80 },
      xp: 2000
  },
  {
      id: 'early_bird',
      name: 'Early Bird',
      description: 'Completa 10 allenamenti prima delle 8:00',
      icon: '🌅',
      requirement: { type: 'earlyWorkouts', value: 10 },
      xp: 300
  },
  {
      id: 'pr_master',
      name: 'PR Master',
      description: 'Registra 5 record personali',
      icon: '⭐',
      requirement: { type: 'personalRecords', value: 5 },
      xp: 400
  },
  {
      id: 'three_kilos',
      name: 'Tre Chili',
      description: 'Perdi 3 chili',
      icon: '🎖️',
      requirement: { type: 'weightLost', value: 3 },
      xp: 600
  },
  {
      id: 'consistency_king',
      name: 'Re della Costanza',
      description: 'Mantieni uno streak di 30 giorni',
      icon: '👑',
      requirement: { type: 'streak', value: 30 },
      xp: 800
  }
];

// Weekly Challenges
const WEEKLY_CHALLENGES = [
  {
      id: 'squat_increase',
      name: 'Aumenta di 5kg il tuo Back Squat',
      type: 'strength',
      exercise: 'back_squat',
      target: 5,
      unit: 'kg'
  },
  {
      id: 'pullup_master',
      name: 'Fai 5 Pull-up consecutivi',
      type: 'reps',
      exercise: 'pullup',
      target: 5,
      unit: 'reps'
  },
  {
      id: 'bench_press_power',
      name: 'Aumenta di 5kg la Panca Piana',
      type: 'strength',
      exercise: 'panca_piana',
      target: 5,
      unit: 'kg'
  },
  {
      id: 'plank_endurance',
      name: 'Mantieni Plank per 90 secondi',
      type: 'duration',
      exercise: 'plank',
      target: 90,
      unit: 'sec'
  },
  {
      id: 'perfect_week',
      name: 'Completa tutti e 3 gli allenamenti',
      type: 'consistency',
      target: 3,
      unit: 'workouts'
  }
];

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
      WORKOUT_PROGRAMS,
      EXERCISE_LIBRARY,
      MOTIVATIONAL_QUOTES,
      ACHIEVEMENTS,
      WEEKLY_CHALLENGES
  };
}