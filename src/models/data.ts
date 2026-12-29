/* ============================================================
   MODELO DE DATOS — EDITA AQUÍ TODA TU INFORMACIÓN
   Bilingüe: cada texto visible tiene versión EN y ES.
   El idioma por defecto es inglés.
   ============================================================ */

export type Lang = "en" | "es";
export type I18nText = { en: string; es: string };

export interface SocialLink {
  name: string;
  url: string;
  color: string;
  icon: string;
  description: I18nText;
}

export interface ScheduleDay {
  name: I18nText;
  category: "challenge" | "main-a" | "main-b" | "retro";
  game: string;
  subtitle: I18nText;
  logo: string;
  logoScale?: number;
  logoOutline?: boolean;
  timeStart: string;
  timeEnd: string;
}

export interface GameProject {
  title: string;
  type: "challenge" | "playthrough";
  status: "playing" | "completed" | "upcoming";
  cover: string;
  coverScale?: number;
  coverOutline?: boolean;
  description: I18nText;
}

export interface CreatorProfile {
  displayName: string;
  lairName: I18nText;
  tagline: I18nText;
  bio: I18nText;
  about: I18nText[];
  logoStatic: string;
  logoFlame: string;
  banner: string;
  mascot: string;
  languages: string;
  timezone: string;
}

/* ---------- TEXTOS DE INTERFAZ ---------- */
export const UI: Record<string, I18nText> = {
  navSchedule:     { en: "Schedule",    es: "Horario" },
  navAbout:        { en: "About",       es: "Sobre mí" },
  navNowPlaying:   { en: "Now Playing", es: "Jugando ahora" },
  navChallenges:   { en: "Challenges",  es: "Desafíos" },
  navPlaythroughs: { en: "Playthroughs", es: "Partidas" },
  navSocials:      { en: "Socials",     es: "Redes" },
  schedTitle:      { en: "Weekly Schedule", es: "Horario Semanal" },
  aboutTitle:      { en: "About me",        es: "Sobre mí" },
  nowPlayingTitle: { en: "Now Playing",     es: "Jugando ahora" },
  challengesTitle:{ en: "Challenges", es: "Desafíos" },
  playthroughsTitle:{ en: "Playthroughs", es: "Partidas" },
  challengesIntro:{ en: "Randomizers, solo runs and self-imposed restrictions.", es: "Randomizers, partidas en solitario y reglas autoimpuestas." },
  playthroughsIntro:{ en: "RPG adventures, stories and retro discoveries.", es: "Aventuras RPG, historias y descubrimientos retro." },
  inProgressTitle:{ en: "In progress", es: "En curso" },
  completedTitle: { en: "Completed", es: "Completados" },
  typeChallenge:  { en: "Challenge", es: "Desafío" },
  typePlaythrough:{ en: "Playthrough", es: "Partida" },
  statusPlaying:  { en: "Playing", es: "En curso" },
  statusCompleted:{ en: "Completed", es: "Completado" },
  statusUpcoming: { en: "Upcoming", es: "Próximamente" },
  viewChallenge:  { en: "View challenge", es: "Ver desafío" },
  socialTitle:     { en: "Follow me",       es: "Sígueme" },
  schedNote:       { en: "* Schedule may vary", es: "* El horario puede variar" },
  noChallenges:   { en: "Challenge runs will appear here.", es: "Los desafíos aparecerán aquí." },
  noPlaythroughs: { en: "Playthroughs will appear here.", es: "Las partidas aparecerán aquí." },
  footer:          { en: "Jotun's Lair", es: "La Guarida de Jotun" },
};

/* ---------- PERFIL ---------- */
export const PROFILE: CreatorProfile = {
  displayName: "Leo Nifelheim",
  lairName: { en: "Jotun's Lair", es: "La Guarida de Jotun" },
  tagline: {
    en: "JRPG / RPG  ◆  Challenges & randomizers  ◆  ENG / ESP",
    es: "JRPG / RPG  ◆  Desafíos y randomizers  ◆  ENG / ESP",
  },
  bio: {
    en: "JRPGs, RPGs, challenge runs, randomizers and retro discoveries. Streams in English and Spanish, with plenty of chat and dark humour. Welcome to Jotun's Lair!",
    es: "JRPGs, RPGs, desafíos, randomizers y descubrimientos retro. Directos en inglés y español, con mucha charla y humor negro. ¡Bienvenido a la Guarida de Jotun!",
  },
  about: [
    {
      en: "Hey, I'm Leo, a software developer, lifelong gamer and occasional artist. I've been gaming since 1992, starting with my dad's old laptop and the SEGA Master System. My first game was Prince of Persia.",
      es: "¡Buenas! Soy Leo, desarrollador de software, jugador de toda la vida y dibujante ocasional. Juego desde 1992, cuando empecé con el viejo portátil de mi padre y la SEGA Master System. Mi primer juego fue Prince of Persia.",
    },
    {
      en: "JRPGs and RPGs are at the heart of the channel, with a special love for Final Fantasy, tactical RPGs and overlooked classics. Some days we follow a story; on others, we give a familiar game a new twist with solo runs, job restrictions or a randomizer.",
      es: "Los JRPGs y RPGs son el centro del canal, con especial cariño por Final Fantasy, los RPGs tácticos y los clásicos menos conocidos. Unos días seguimos una historia; otros, le damos otra vuelta a un juego con retos de un solo personaje, restricciones de trabajos o un randomizer.",
    },
    {
      en: "Streams are in English and Spanish, with plenty of conversation, opinions and dark humour, always with respect. Join the chat or settle in and lurk: you're welcome either way.",
      es: "Los directos son en inglés y español, con mucha conversación, opiniones y humor negro, siempre desde el respeto. Puedes participar en el chat o quedarte de lurk: eres bienvenido de las dos formas.",
    },
    {
      en: "Outside gaming, I'm into anime, manga and drawing. And the husky giving this place its name is Jotun. Welcome to Jotun's Lair!",
      es: "Fuera de los videojuegos, me gustan el anime, el manga y dibujar. Y el husky que da nombre a este rincón es Jotun. ¡Bienvenido a la Guarida de Jotun!",
    },
  ],
  logoStatic: "/img/logo-static.png",
  logoFlame:  "/img/logo-flame.gif",
  banner:     "/img/banner.png",
  mascot:     "/img/jotun-happy.gif",
  languages: "English / Espa\u00f1ol",
  timezone: "Madrid · CET / CEST",
};

/* ---------- REDES SOCIALES ---------- */
export const SOCIALS: SocialLink[] = [
  { name: "Twitch",    url: "https://twitch.tv/leonifelheim",     color: "#9146ff", icon: "/img/social/twitch.svg", description: { en: "Live JRPGs and challenges", es: "Directos de JRPGs y desafíos" } },
  { name: "YouTube",   url: "https://youtube.com/@leonifelheim",  color: "#ff0000", icon: "/img/social/youtube.svg", description: { en: "Videos and highlights", es: "Vídeos y momentos del canal" } },
  { name: "Discord",   url: "https://discord.gg/fQqyY35KDy",      color: "#5865f2", icon: "/img/social/discord.svg", description: { en: "Join Jotun’s community", es: "La comunidad de Jotun" } },
  { name: "Twitter/X", url: "https://x.com/leonifelheim",         color: "#1da1f2", icon: "/img/social/x.svg", description: { en: "News and updates", es: "Noticias y novedades" } },
  { name: "Instagram", url: "https://instagram.com/leonifelheim", color: "#e1306c", icon: "/img/social/instagram.svg", description: { en: "Photos and stories", es: "Fotos e historias" } },
  { name: "TikTok",    url: "https://tiktok.com/@leonifelheim",   color: "#00f2ea", icon: "/img/social/tiktok.svg", description: { en: "Short videos and clips", es: "Vídeos cortos y clips" } },
];

/* ---------- HORARIO SEMANAL ---------- */
export const SCHEDULE: ScheduleDay[] = [

  {
    name: { en: "Monday", es: "Lunes" },
    category: "challenge",
    game: "Final Fantasy X",
    subtitle: {
      en: "Community Challenge",
      es: "Community Challenge"
    },
    logo: "/img/logos/ff10-x2-hd.png",
    logoScale: 1,
    logoOutline: true,
    timeStart: "19:00",
    timeEnd: "22:00"
  },

  {
    name: { en: "Tuesday", es: "Martes" },
    category: "main-a",
    game: "Crimson Desert",
    subtitle: {
      en: "Crimson Desert",
      es: "Crimson Desert"
    },
    logo: "/img/logos/crimson-desert.png",
    logoScale: 1,
    logoOutline: true,
    timeStart: "19:00",
    timeEnd: "22:00"
  },

  {
    name: { en: "Wednesday", es: "Miércoles" },
    category: "main-a",
    game: "Crimson Desert",
    subtitle: {
      en: "Crimson Desert",
      es: "Crimson Desert"
    },
    logo: "/img/logos/crimson-desert.png",
    logoScale: 1,
    logoOutline: true,
    timeStart: "19:00",
    timeEnd: "22:00"
  },

  {
    name: { en: "Thursday", es: "Jueves" },
    category: "main-b",
    game: "Dragon Quest Monsters: The Withered World",
    subtitle: {
      en: "Dragon Quest Monsters: The Withered World",
      es: "Dragon Quest Monsters: The Withered World"
    },
    logo: "/img/logos/dqm-withered-world.png",
    logoScale: 1,
    logoOutline: true,
    timeStart: "19:00",
    timeEnd: "22:00"
  },

  {
    name: { en: "Friday", es: "Viernes" },
    category: "main-b",
    game: "Dragon Quest Monsters: The Withered World",
    subtitle: {
      en: "Dragon Quest Monsters: The Withered World",
      es: "Dragon Quest Monsters: The Withered World"
    },
    logo: "/img/logos/dqm-withered-world.png",
    logoScale: 1,
    logoOutline: true,
    timeStart: "19:00",
    timeEnd: "22:00"
  },

  {
    name: { en: "Saturday", es: "Sábado" },
    category: "retro",
    game: "Vagrant Story",
    subtitle: {
      en: "Vagrant Story",
      es: "Vagrant Story"
    },
    logo: "/img/logos/vagrant-story.png",
    logoScale: 1,
    logoOutline: true,
    timeStart: "19:00",
    timeEnd: "22:00"
  },

  {
    name: { en: "Sunday", es: "Domingo" },
    category: "retro",
    game: "Vagrant Story",
    subtitle: {
      en: "Vagrant Story",
      es: "Vagrant Story"
    },
    logo: "/img/logos/vagrant-story.png",
    logoScale: 1,
    logoOutline: true,
    timeStart: "19:00",
    timeEnd: "22:00"
  }

];

/* ---------- JUEGOS / PROYECTOS ----------
   type: "challenge" (retos y randomizers) o "playthrough" (partidas normales)
   status:
   - "playing"   => aparece en Now Playing y en su categoría, En curso
   - "completed" => aparece en su categoría, Completados
   - "upcoming"  => reservado para una futura sección si la quieres
   ---------- */
export const GAMES: GameProject[] = [
  /* ---------- NOW PLAYING ---------- */
  {
    title: "Final Fantasy X — Community Challenge",
    type: "challenge",
    status: "playing",
    cover: "/img/logos/ff10-x2-hd.png",
    coverOutline: true,
    description: {
      en: "An interactive Final Fantasy X challenge: chat redeems Twitch Channel Points to influence the run through temporary command restrictions, changes to resources and other surprises.",
      es: "Un desafío interactivo de Final Fantasy X: el chat canjea puntos de canal de Twitch para influir en la partida mediante restricciones temporales de comandos, cambios de recursos y otras sorpresas."
    }
  },
  {
    title: "Crimson Desert",
    type: "playthrough",
    status: "playing",
    cover: "/img/logos/crimson-desert.png",
    coverOutline: true,
    description: {
      en: "An open-world action adventure following Kliff across the continent of Pywel.",
      es: "Una aventura de acción en mundo abierto siguiendo a Kliff por el continente de Pywel."
    }
  },
  {
    title: "Dragon Quest Monsters: The Withered World",
    type: "playthrough",
    status: "playing",
    cover: "/img/logos/dqm-withered-world.png",
    coverOutline: true,
    description: {
      en: "Befriend, raise, synthesize and battle monsters on a new Dragon Quest adventure.",
      es: "Recluta, entrena, sintetiza y enfrenta monstruos en una nueva aventura de Dragon Quest."
    }
  },
  {
    title: "Vagrant Story",
    type: "playthrough",
    status: "playing",
    cover: "/img/logos/vagrant-story.png",
    coverOutline: true,
    description: {
      en: "A first full playthrough of the original PlayStation action RPG, exploring the mysteries of Leá Monde.",
      es: "Primera partida completa del RPG de acción original de PlayStation, explorando los misterios de Leá Monde."
    }
  },

  /* ---------- COMPLETED GAMES ---------- */
  {
    title: "Sea of Stars",
    type: "playthrough",
    status: "completed",
    cover: "/img/logos/sea-of-stars.png",
    coverScale: 0.75,
    coverOutline: true,
    description: {
      en: "A classic-inspired turn-based RPG following two Warriors of the Solstice.",
      es: "Un RPG por turnos inspirado en los clásicos, protagonizado por dos Guerreros del Solsticio."
    }
  },
  {
    title: "Suikoden II",
    type: "playthrough",
    status: "completed",
    cover: "/img/logos/suikoden2.png",
    coverOutline: true,
    description: {
      en: "Completed the HD remaster with the true ending.",
      es: "Remaster HD completado con el final verdadero."
    }
  },
  {
    title: "Final Fantasy VII — Randomizer",
    type: "challenge",
    status: "completed",
    cover: "/img/logos/ff7.png",
    coverOutline: true,
    description: {
      en: "Items, shops, materia, enemies and bosses shuffled, with adjusted stats. Every encounter is a surprise.",
      es: "Objetos, tiendas, materias, enemigos y jefes aleatorizados, con estadísticas adaptadas. Cada encuentro es una sorpresa."
    }
  },
  {
    title: "The Legend of Zelda: Ocarina of Time",
    type: "playthrough",
    status: "completed",
    cover: "/img/logos/ocarina-of-time.png",
    coverOutline: true,
    description: {
      en: "An adventure across Hyrule and through time, following the path of the Hero of Time.",
      es: "Una aventura por Hyrule y a través del tiempo, siguiendo los pasos del Héroe del Tiempo."
    }
  },
  {
    title: "Final Fantasy Resonance",
    type: "playthrough",
    status: "completed",
    cover: "/img/logos/ff-resonance.png",
    coverOutline: true,
    description: {
      en: "A new crystal-filled journey with turn-based battles and HD-2D visuals.",
      es: "Una nueva aventura entre cristales, combates por turnos y escenarios HD-2D."
    }
  },
  {
    title: "Suikoden I",
    type: "playthrough",
    status: "completed",
    cover: "/img/logos/suikoden1.png",
    description: {
      en: "The Gate Rune War begins: allies, runes and the 108 Stars of Destiny.",
      es: "Comienza la Guerra de la Runa de la Puerta: aliados, runas y las 108 Estrellas del Destino."
    },
    coverOutline: true
  },

  {
    title: "Final Fantasy IX — Solo Garnet",
    type: "challenge",
    status: "completed",
    cover: "/img/logos/ff9.png",
    description: {
      en: "Completed a solo challenge run with Garnet as the only combatant.",
      es: "Reto completado con Garnet como única combatiente."
    }
  },
  {
    title: "Final Fantasy V — Crystal Roulette Fiesta",
    type: "challenge",
    status: "completed",
    cover: "/img/logos/ff5.png",
    coverScale: 0.78,
    description: {
      en: "Challenge completed: each crystal assigned a different random job to each character, mandatory for that stage. After escaping Castle Exdeath, only their four personal jobs and skills could be combined. No rerolls, Freelancer or Mime (except the forced initial Freelancer).",
      es: "Reto completado: cada cristal asignó por ruleta un trabajo distinto a cada personaje, obligatorio durante ese tramo. Tras huir del castillo de Exdeath, solo podían combinar sus cuatro trabajos personales y sus habilidades. Sin repetir tiradas, Freelancer ni Mime (salvo Freelancer inicial obligatorio)."
    }
  },
  {
    title: "The Legend of Zelda: Tears of the Kingdom",
    type: "playthrough",
    status: "completed",
    cover: "/img/logos/zelda.png",
    coverScale: 1,
    description: {
      en: "Completed the adventure across Hyrule, its skies and its depths.",
      es: "Aventura completada por Hyrule, sus cielos y sus profundidades."
    }
  },
  {
    title: "The Adventures of Elliot: The Millennium Tales",
    type: "playthrough",
    status: "completed",
    cover: "/img/logos/elliot.png",
    coverScale: 1,
    coverOutline: true,
    description: {
      en: "Completed Elliot’s HD-2D action RPG adventure across time.",
      es: "Completada la aventura de acción RPG de Elliot a través del tiempo en HD-2D."
    }
  },
  {
    title: "Final Fantasy VI",
    type: "playthrough",
    status: "completed",
    cover: "/img/logos/ff6.png",
    coverScale: 1.8,
    coverOutline: true,
    description: {
      en: "Completed the rebellion against the Gestahlian Empire and the battle against Kefka.",
      es: "Completadas la rebelión contra el Imperio Gestahliano y la batalla contra Kefka."
    }
  },
  {
    title: "Final Fantasy IX — Lv.1 Challenge Run",
    type: "challenge",
    status: "completed",
    cover: "/img/logos/ff9.png",
    description: {
      en: "Completed Level 1 challenge run with Moguri Mod and Beatrix in the team.",
      es: "Challenge run a nivel 1 terminada con Moguri Mod y Beatrix en el equipo."
    }
  },
  {
    title: "Persona 5 Royal",
    type: "playthrough",
    status: "completed",
    cover: "/img/logos/p5r.png",
    description: {
      en: "Completed journey with the Phantom Thieves through the Metaverse.",
      es: "Aventura terminada con los Ladrones Fantasma por el Metaverso."
    }
  },
  {
    title: "Lumentale: Memories of Trey",
    type: "playthrough",
    status: "completed",
    cover: "/img/logos/lumen.png",
    coverOutline: true,
    description: {
      en: "Completed monster-collecting adventure through Trey's memories.",
      es: "Aventura de colección de monstruos terminada a través de los recuerdos de Trey."
    }
  },
  {
    title: "Romancing SaGa: Minstrel Song Remastered",
    type: "playthrough",
    status: "completed",
    cover: "/img/logos/romancing-saga-minstrel-song.png",
    description: {
      en: "Completed JRPG playthrough.",
      es: "JRPG terminado en directo."
    }
  },
  {
    title: "Tales of Arise",
    type: "playthrough",
    status: "completed",
    cover: "/img/logos/tales-of-arise.png",
    description: {
      en: "Completed action RPG playthrough.",
      es: "Action RPG terminado en directo."
    }
  },
  {
    title: "Metaphor: ReFantazio",
    type: "playthrough",
    status: "completed",
    cover: "/img/logos/metaphor-refantazio.png",
    description: {
      en: "Completed fantasy RPG playthrough.",
      es: "RPG de fantasía terminado en directo."
    }
  },
  {
    title: "Persona 4 Golden",
    type: "playthrough",
    status: "completed",
    cover: "/img/logos/persona-4-golden.png",
    description: {
      en: "Completed Persona playthrough.",
      es: "Persona terminado en directo."
    }
  },
  {
    title: "Persona 3 Reload",
    type: "playthrough",
    status: "completed",
    cover: "/img/logos/persona-3-reload.png",
    description: {
      en: "Completed Persona playthrough.",
      es: "Persona terminado en directo."
    }
  },
  {
    title: "Final Fantasy X - No Sphere Grid / No Customization",
    type: "challenge",
    status: "completed",
    cover: "/img/logos/ff10-x2-hd.png",
    description: {
      en: "Completed challenge run: No Sphere Grid and No Customization.",
      es: "Challenge run terminada: sin tablero de esferas y sin personalización."
    }
  },
  {
    title: "Final Fantasy VII - No Shops / Fixed Party",
    type: "challenge",
    status: "completed",
    cover: "/img/logos/ff7.png",
    description: {
      en: "Completed challenge run with Cloud, Tifa and Yuffie. No shops, fixed party.",
      es: "Challenge run terminada con Cloud, Tifa y Yuffie. Sin tiendas y party fija."
    },
    coverOutline: true
  },
  {
    title: "Yakuza: Like a Dragon",
    type: "playthrough",
    status: "completed",
    cover: "/img/logos/yakuza-like-a-dragon.png",
    description: {
      en: "Completed RPG playthrough.",
      es: "RPG terminado en directo."
    }
  },
  {
    title: "Dragon Quest III HD-2D Remake",
    type: "playthrough",
    status: "completed",
    cover: "/img/logos/dragon-quest-3-hd-2d.png",
    description: {
      en: "Completed classic JRPG playthrough.",
      es: "JRPG clásico terminado en directo."
    }
  },
  {
    title: "Legend of Mana",
    type: "playthrough",
    status: "completed",
    cover: "/img/logos/legend-of-mana.png",
    description: {
      en: "Completed retro JRPG playthrough.",
      es: "JRPG retro terminado en directo."
    }
  },
  {
    title: "La Pucelle: Ragnarok",
    type: "playthrough",
    status: "completed",
    cover: "/img/logos/la-pucelle-ragnarok.png",
    description: {
      en: "Completed tactical RPG playthrough.",
      es: "RPG táctico terminado en directo."
    }
  },
  {
    title: "Phantom Brave",
    type: "playthrough",
    status: "completed",
    cover: "/img/logos/phantom-brave.png",
    description: {
      en: "Completed NIS tactical RPG playthrough.",
      es: "RPG táctico de NIS terminado en directo."
    }
  },
  {
    title: "Phantom Brave: The Hermuda Triangle",
    type: "playthrough",
    status: "completed",
    cover: "/img/logos/phantom-brave-hermuda-triangle.png",
    description: {
      en: "Completed NIS tactical RPG playthrough.",
      es: "RPG táctico de NIS terminado en directo."
    }
  },
  {
    title: "Phantom Brave: The Lost Hero",
    type: "playthrough",
    status: "completed",
    cover: "/img/logos/phantom-brave-the-lost-hero.png",
    description: {
      en: "Completed NIS tactical RPG playthrough.",
      es: "RPG táctico de NIS terminado en directo."
    }
  },
  {
    title: "Makai Kingdom",
    type: "playthrough",
    status: "completed",
    cover: "/img/logos/makai-kingdom.png",
    description: {
      en: "Completed NIS tactical RPG playthrough.",
      es: "RPG táctico de NIS terminado en directo."
    },
    coverOutline: true
  },
  {
    title: "Rhapsody: A Musical Adventure",
    type: "playthrough",
    status: "completed",
    cover: "/img/logos/rhapsody-a-musical-adventure.png",
    description: {
      en: "Completed musical JRPG playthrough.",
      es: "JRPG musical terminado en directo."
    }
  },
  {
    title: "Chrono Trigger",
    type: "playthrough",
    status: "completed",
    cover: "/img/logos/chrono-trigger.png",
    description: {
      en: "Completed classic JRPG playthrough.",
      es: "JRPG clásico terminado en directo."
    },
    coverOutline: true
  },
  {
    title: "Monster Hunter Stories",
    type: "playthrough",
    status: "completed",
    cover: "/img/logos/monster-hunter-stories.png",
    description: {
      en: "Completed monster-collecting RPG playthrough.",
      es: "RPG de monstruos terminado en directo."
    }
  },
  {
    title: "Monster Hunter Stories 2: Wings of Ruin",
    type: "playthrough",
    status: "completed",
    cover: "/img/logos/monster-hunter-stories-2.png",
    description: {
      en: "Completed monster-collecting RPG playthrough.",
      es: "RPG de monstruos terminado en directo."
    }
  },
  {
    title: "Monster Hunter Wilds",
    type: "playthrough",
    status: "completed",
    cover: "/img/logos/monster-hunter-wilds.png",
    description: {
      en: "Completed hunting action RPG playthrough.",
      es: "Action RPG de caza terminado en directo."
    }
  },
  {
    title: "Final Fantasy XVI",
    type: "playthrough",
    status: "completed",
    cover: "/img/logos/ff16.png",
    description: {
      en: "Completed Final Fantasy action RPG playthrough.",
      es: "Final Fantasy de acción terminado en directo."
    }
  },
  {
    title: "Final Fantasy X / X-2 HD Remaster",
    type: "playthrough",
    status: "completed",
    cover: "/img/logos/ff10-x2-hd.png",
    description: {
      en: "Completed Final Fantasy HD remaster playthrough.",
      es: "Remaster HD de Final Fantasy terminado en directo."
    }
  },
  {
    title: ".hack//G.U. Last Recode",
    type: "playthrough",
    status: "completed",
    cover: "/img/logos/hack-gu-last-recode.png",
    description: {
      en: "Completed the full .hack//G.U. saga.",
      es: "Saga completa de .hack//G.U. terminada en directo."
    }
  },
  {
    title: "Zwei",
    type: "playthrough",
    status: "completed",
    cover: "/img/logos/zwei.png",
    description: {
      en: "Completed Zwei! The Arges Adventure",
      es: "Zwei! The Arges Adventure terminado en directo."
    }
  },

  /* Campaña conservada para retomarla; fuera del horario actual. */
  {
    title: "Baldur's Gate 3",
    type: "playthrough",
    status: "upcoming",
    cover: "/img/logos/bg3.png",
    coverScale: 1,
    description: {
      en: "A collaborative campaign full of choices, chaos and dice rolls.",
      es: "Una campaña colaborativa llena de decisiones, caos y tiradas de dados."
    }
  }
];



/* ============================================================
   PORTFOLIO PROFESIONAL (ruta /portfolio)
   Para entrevistas y CV. Edita aquí tu info de desarrollador.
   ============================================================ */

export interface DevProject {
  title: string;
  description: I18nText;
  tech: string[];           // stack del proyecto
  repo?: string;            // enlace al repositorio (opcional)
  demo?: string;            // enlace a la demo (opcional)
}

export interface DevProfile {
  fullName: string;
  role: I18nText;
  intro: I18nText;
  email: string;
  github: string;
  linkedin: string;
}

export const DEV_PROFILE: DevProfile = {
  fullName: "Eric Millán Rodríguez",
  role: { en: "Fullstack Developer", es: "Desarrollador Fullstack" },
  intro: {
    en: "Fullstack developer who likes building real products end to end — " +
        "from data modelling and backend APIs to polished, responsive frontends.",
    es: "Desarrollador fullstack al que le gusta construir productos reales de " +
        "principio a fin — del modelado de datos y las APIs de backend a frontends " +
        "cuidados y responsive.",
  },
  email: "tucorreo@ejemplo.com",
  github: "https://github.com/emillandeveloper",
  linkedin: "https://linkedin.com/in/tu-perfil",
};

/* Stack técnico — agrúpalo como quieras */
export const TECH_STACK: Record<string, string[]> = {
  "Backend":      ["Node.js", "Express", "Python", "FastAPI", "PHP"],
  "Frontend":     ["TypeScript", "JavaScript", "React", "Next.js", "EJS"],
  "Databases":    ["PostgreSQL", "MySQL", "Oracle", "Prisma ORM"],
  "Integrations": ["REST APIs", "SOAP", "SFTP", "Oracle ERP", "SAP ABAP"],
  "AI / LLM":     ["LLM orchestration", "Intent resolution", "Ollama", "JSON Schema"],
  "Tools":        ["Git", "GitHub", "Linux", "Google Cloud", "Render"],
};

export const DEV_PROJECTS: DevProject[] = [
  {
    title: "Hebe — Local AI Assistant",
    description: {
      en: "Modular AI companion combining natural language understanding with " +
          "real-world system execution, running fully local. Orchestrator-based " +
          "architecture separating intent, policy and execution, with hybrid " +
          "rule + LLM intent resolution and a ~97% accuracy evaluation pipeline.",
      es: "Compañera IA modular que combina comprensión de lenguaje natural con " +
          "ejecución real de acciones del sistema, corriendo totalmente en local. " +
          "Arquitectura basada en orquestador que separa intención, política y " +
          "ejecución, con resolución de intención híbrida (reglas + LLM) y un " +
          "pipeline de evaluación con ~97% de precisión.",
    },
    tech: ["Python", "FastAPI", "LLM", "Ollama", "Architecture"],
    repo: "https://github.com/emillandeveloper/hebe",
  },
  {
    title: "Orders & Integrations Hub",
    description: {
      en: "Full-stack internal platform managing orders, customers, users and " +
          "regions as a central hub for business workflows and system integrations. " +
          "REST APIs, JWT auth with role-based access control, modular backend with " +
          "Prisma ORM and a Next.js admin panel.",
      es: "Plataforma interna full-stack que gestiona pedidos, clientes, usuarios y " +
          "regiones como hub central de flujos de negocio e integraciones. APIs REST, " +
          "autenticación JWT con control de acceso por roles, backend modular con " +
          "Prisma ORM y panel de administración en Next.js.",
    },
    tech: ["Node.js", "TypeScript", "Express", "Prisma", "PostgreSQL", "Next.js"],
    repo: "https://github.com/emillandeveloper/orderintegrationhub",
  },
  {
    title: "Jotun's Lair — Creator Website",
    description: {
      en: "Bilingual creator hub with a lateral slider UI, auto-highlighted " +
          "current stream day and a data-driven content model. This very site.",
      es: "Hub de creador bilingüe con slider lateral, resaltado automático del " +
          "día de stream actual y contenido dirigido por datos. Esta misma web.",
    },
    tech: ["Node.js", "Express", "TypeScript", "EJS", "MVC"],
    repo: "https://github.com/emillandeveloper/creator-website",
    demo: "/",
  },
  {
    title: "Stream Weekly Schedule",
    description: {
      en: "Configurable overlay/panel generator for Twitch. Pixel-art themed, " +
          "data-driven, exports to image and highlights the current day.",
      es: "Generador configurable de panel/overlay para Twitch. Estética pixel-art, " +
          "dirigido por datos, exporta a imagen y resalta el día actual.",
    },
    tech: ["HTML", "CSS", "JavaScript"],
    repo: "https://github.com/emillandeveloper/stream-schedule",
  },
];

/* Textos de interfaz del portfolio */
export const DEV_UI: Record<string, I18nText> = {
  backToHub:    { en: "← Stream Hub", es: "← Stream Hub" },
  projectsTitle:{ en: "Projects",     es: "Proyectos" },
  stackTitle:   { en: "Tech Stack",   es: "Tecnologías" },
  contactTitle: { en: "Contact",      es: "Contacto" },
  viewRepo:     { en: "Code",         es: "Código" },
  viewDemo:     { en: "Live",         es: "Demo" },
};

/* ---------- COLORES Y ETIQUETAS POR CATEGORÍA ---------- */
export const CAT_COLORS: Record<string, string> = {
  "challenge": "#c8920a",
  "main-a":    "#cc3030",
  "main-b":    "#8844cc",
  "retro":     "#3a9aaa",
};
export const CAT_LABELS: Record<string, string> = {
  "challenge": "CHALLENGE",
  "main-a":    "MAIN A",
  "main-b":    "MAIN B",
  "retro":     "RETRO",
};

