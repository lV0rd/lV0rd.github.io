/* ==========================================================================
   PORTFOLIO CONFIG: this is the only file you need to edit.
   --------------------------------------------------------------------------
   - Change text, links and colours below, save, refresh the page.
   - Sections show in the order they are listed. Move a block up or down to
     reorder it, or add  hidden: true  to hide it (nav link included).
   - Put new images in assets/images/... and videos in assets/videos/...
     then point to them with a path like "assets/images/projects/my-game.png".
   - Trailing commas are fine. Text is shown as-is (no HTML needed).
   ========================================================================== */

window.SITE = {
  name: "Tin",
  title: "Roblox Developer",            // shown in the browser tab and footer
  tagline: "Roblox | Systems & Gameplay For Cheap",
  intro:
    "I'm Tin, an Algerian Roblox developer with 6+ years of scripting experience. I write scalable, clean, documented, modular code and love solving complex problems in Luau.",

  // Buttons under your name at the top. "href" can be a section id (#projects) or any link.
  heroButtons: [
    { text: "View My Work", href: "#projects" },
    { text: "Get a Quote", href: "#contact", style: "secondary" },
  ],

  // Your socials. Shown in the Contact section. Add or remove freely.
  socials: [
    { name: "Roblox",  url: "https://www.roblox.com/users/1795023834/profile", icon: "assets/images/icons/roblox.png" },
    { name: "Twitter", url: "https://twitter.com/lV0rdL",                       icon: "assets/images/icons/twitter.png" },
    { name: "GitHub",  url: "https://github.com/lV0rd",                         icon: "assets/images/icons/github.png" },
    { name: "Discord", url: "https://discord.com/users/1236070873442684980",    icon: "assets/images/icons/discord.png" },
  ],

  theme: {
    accent: "#00d4ff",        // main colour (buttons, headings, particles)
    accent2: "#0099cc",       // second colour for gradients
    background: "#0a0a0f",
    card: "#16213e",
    text: "#ffffff",
    muted: "#a0a0a0",
    particles: true,          // animated background dots; false to turn off
  },

  /* ------------------------------------------------------------------------
     SECTIONS. Each one has a "type" that decides how it looks:
       text      -> paragraphs            (paragraphs: [...])
       projects  -> game cards            (items: [{ title, role, description, image, link, linkText, featured }])
       videos    -> video clips           (items: [{ title, description, src }]  or  { youtube: "VIDEO_ID_OR_URL" })
       list      -> bullet list           (items: ["...", "..."])
       images    -> screenshots           (items: [{ src, alt }])
       contact   -> your socials (from the list above)
     "id" is used for the link (#id), "nav" is the short name in the top bar.
     ------------------------------------------------------------------------ */
  sections: [
    {
      id: "about",
      nav: "About",
      type: "text",
      title: "About Me",
      subtitle: "Luau scripting • Performance & optimization • Systems design",
      paragraphs: [
        "I’ve been on Roblox for over 6 years, and during that time I’ve spent a lot of it scripting and building games. I focus on making systems that are clean, scalable, and actually enjoyable for players to interact with, especially when it comes to UI and multiplayer features.",
        "I like working on gameplay mechanics and making sure everything feels smooth and responsive. Most of my experience comes from building different types of projects, from competitive games to social hangout spaces, and I always try to keep my code organized and efficient.",
        "When I work on a project, I try to keep things simple, communicate clearly, and adapt to whatever the game needs. At the end of the day, I just enjoy turning ideas into something that feels polished and fun to play.",
        "If you need someone who understands how Roblox works and can build things properly without overcomplicating them, I’m down to help.",
      ],
    },

    {
      id: "projects",
      nav: "Projects",
      type: "projects",
      title: "Projects",
      subtitle: "Selected work emphasizing systems design and multiplayer reliability.",
      // Add  featured: true  to a project to show it big, across the whole row.
      items: [
        {
          title: "+1 Ninja Obby Escape",
          role: "Scripter",
          description: "Game I scripted fully for @vr1de, later sold though.",
          image: "assets/images/projects/ninja-game.png",
          link: "https://www.roblox.com/games/78088720958750/1-Ninja-Obby-Escape",
          linkText: "Play",
        },
        {
          title: "CRAZY Slap Tower!",
          role: "Creator",
          description: "A personal project of mine, made in a day with a friend.",
          image: "assets/images/projects/slap-tower.png",
          link: "https://www.roblox.com/games/133346834577460/CRAZY-Slap-Tower",
          linkText: "Play",
        },
        {
          title: "+1 Strength Troll Run 💪",
          role: "Scripter",
          description: "Game I scripted fully for @vr1de",
          image: "assets/images/projects/strength-game.png",
          link: "https://www.roblox.com/games/127043931326847/1-Strength-Troll-Run",
          linkText: "Play",
        },
        {
          title: "Escape The Lava Tsunami",
          role: "Co-Creator",
          description: "A game I worked on with @fontwho. Later sold.",
          image: "assets/images/projects/escape-lava.png",
          link: "https://www.roblox.com/games/17558591568/Escape-The-Lava-Tsunami",
          linkText: "Play",
        },
      ],
    },

    {
      id: "showcase",
      nav: "Showcase",
      type: "videos",
      title: "Technical Showcase",
      subtitle: "Short clips demonstrating systems, tools, and prototypes I built.",
      items: [
        { title: "Pick a Side", description: "A template-like project, for the pick a side genre.", src: "assets/videos/better-brainrot.mp4" },
        { title: "Basic Difficulty Chart Obby System", description: "A very barebones template for a difficulty chart obby.", src: "assets/videos/basic-obby.mp4" },
        { title: "Queue System", description: "A very basic lobby queue system. Easily configurable for different game modes and player counts.", src: "assets/videos/basic-queue.mp4" },
        { title: "C4 System", description: "A simple throwable C4. Made for my friend.", src: "assets/videos/C4-system.mp4" },
        { title: "Raycasting Engine", description: "A thing I made for fun.", src: "assets/videos/raycast-engine.mp4" },
        { title: "Projectile System", description: "A smooth client synced projectile system for Roblox.", src: "assets/videos/smooth-projectile-system.mp4" },
        { title: "Tower of Hell Remake", description: "A remake of the popular Tower of Hell game.", src: "assets/videos/tower-of-hell-remake.mp4" },
        // YouTube example (saves space in the repo):
        // { title: "My System", description: "...", youtube: "https://youtu.be/VIDEO_ID" },
      ],
    },

    {
      id: "terms",
      nav: "Terms",
      type: "list",
      title: "Terms of Service",
      subtitle: "Simple and clear terms to keep projects predictable and fair.",
      items: [
        "I do not want upfront payment. If I don't deliver on time, you can reduce my payment.",
        "Payment is negotiated directly and depends on project scope and timeline.",
        "Clear, written requirements are required before work begins.",
        "I reserve the right to decline work that conflicts with my values or expertise.",
        "Delivery timelines are estimated per-project and will be included in the agreement.",
      ],
    },

    {
      id: "reviews",
      nav: "Reviews",
      type: "images",
      title: "Reviews",
      subtitle: "Client feedback and screenshots from completed work.",
      items: [
        { src: "assets/images/reviews/capsori-review.png", alt: "Review from Capsori" },
      ],
    },

    {
      id: "contact",
      nav: "Contact",
      type: "contact",
      title: "Contact",
      subtitle: "Open for freelance and team opportunities. Pricing and scope are discussed per project.",
    },
  ],
};
