/* ==========================================================================
   PORTFOLIO CONFIG: the only file you need to edit.
   - Change text/links/colours below, save, push. Live in ~1 minute.
   - Add a game: paste its Roblox link. Name, icon, live players and visits
     are pulled from Roblox automatically.
   - Sections show in the order listed. hidden: true hides one.
   - Trailing commas are fine.
   ========================================================================== */

window.SITE = {
  name: "TIN",
  kana: "ティン",                         // little Japanese tag next to your name
  title: "Roblox Developer",
  tagline: "Luau scripter ✦ systems ✦ gameplay",
  intro:
    "Algerian Roblox dev, 6+ years deep. I write clean, modular, scalable Luau and build the systems that keep players coming back.",
  robloxUserId: 1795023834,               // used for your live avatar

  // Anime girls on the polaroid wall. The first one is the big one next to your name.
  // Swap any of them: drop an image in assets/images/waifus/ and change src.
  waifus: [
    { name: "Haruhi", src: "assets/images/waifus/haruhi.jpg" },
    { name: "Rikka",  src: "assets/images/waifus/rikka.jpg" },
    { name: "Elaina", src: "assets/images/waifus/elaina.jpg" },
    { name: "Kanade", src: "assets/images/waifus/kanade.jpg" },
    { name: "C.C.",   src: "assets/images/waifus/cc.jpg" },
    { name: "Emilia", src: "assets/images/waifus/emilia.jpg" },
  ],
  bubble: "200M+ visits?! sugoi~!",       // speech bubble on the big polaroid

  heroButtons: [
    { text: "My games", href: "#games" },
    { text: "Hire me", href: "#contact", style: "secondary" },
  ],

  // Big numbers. Edit freely.
  stats: [
    { value: "200M+", label: "visits on games I worked on" },
    { value: "8K+",   label: "peak CCU" },
    { value: "6+",    label: "years scripting" },
  ],

  // Scrolling banner text
  ticker: ["200M+ VISITS", "8K+ CCU", "LUAU", "SYSTEMS", "GAMEPLAY", "UI/UX", "COMMISSIONS OPEN", "炎"],

  socials: [
    { name: "Roblox",  url: "https://www.roblox.com/users/1795023834/profile", icon: "assets/images/icons/roblox.png" },
    { name: "Twitter", url: "https://twitter.com/lV0rdL",                       icon: "assets/images/icons/twitter.png" },
    { name: "GitHub",  url: "https://github.com/lV0rd",                         icon: "assets/images/icons/github.png" },
    { name: "Discord", url: "https://discord.com/users/1236070873442684980",    icon: "assets/images/icons/discord.png" },
  ],

  theme: {
    pink: "#ff2e88",
    yellow: "#f5ff3b",
    orange: "#ff6a00",
    background: "#0b0809",
    fire: true,                           // fire strip + embers; false to turn off
  },

  // Live stats come from Roblox through this public proxy (Roblox blocks browsers directly).
  liveStats: { proxy: "roproxy.com", refreshSeconds: 60 },

  sections: [
    {
      id: "stats",
      nav: "Stats",
      type: "stats",
      title: "Stats",
      kanji: "統計",
      subtitle: "Live numbers from every game below, straight from Roblox.",
    },

    {
      id: "games",
      nav: "My Games",
      type: "games",
      title: "My Games",
      kanji: "ゲーム",
      // Just a link + your role. Optional: title, image, note, featured: true
      items: [
        { link: "https://www.roblox.com/games/133346834577460/CRAZY-Slap-Tower", role: "Creator", note: "Made in a day with a friend." },
      ],
    },

    {
      id: "worked-on",
      nav: "Worked On",
      type: "games",
      title: "Games I Worked On",
      kanji: "協力",
      items: [
        { link: "https://www.roblox.com/games/78088720958750/1-Ninja-Obby-Escape", role: "Scripter", note: "Fully scripted for @vr1de." },
        { link: "https://www.roblox.com/games/127043931326847/1-Strength-Troll-Run", role: "Scripter", note: "Fully scripted for @vr1de." },
        { link: "https://www.roblox.com/games/17558591568/Escape-The-Lava-Tsunami", role: "Co-Creator", note: "With @fontwho. Later sold." },
      ],
    },

    {
      id: "about",
      nav: "About",
      type: "text",
      title: "About",
      kanji: "自己紹介",
      paragraphs: [
        "I've been on Roblox for over 6 years, most of it scripting and building games. I focus on systems that are clean, scalable and actually fun to interact with, especially UI and multiplayer.",
        "I keep things simple, communicate clearly, and build properly without overcomplicating it.",
      ],
    },

    {
      id: "terms",
      nav: "Terms",
      type: "list",
      title: "Terms",
      kanji: "規約",
      items: [
        "No upfront payment. If I'm late, you can cut my pay.",
        "Price depends on scope and timeline. We agree on it first.",
        "Clear written requirements before I start.",
        "I can turn down work that doesn't fit me.",
      ],
    },

    {
      id: "contact",
      nav: "Contact",
      type: "contact",
      title: "Contact",
      kanji: "連絡",
      subtitle: "Open for commissions and team work. DM me.",
    },
  ],
};
