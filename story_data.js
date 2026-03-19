const SCENES = {
  forest: [
    { // Page 1: Girl walking in forest
      bg: 'linear-gradient(180deg, #87CEEB 0%, #5BA3D9 40%, #3a7c3a 65%, #2d5a2d 100%)',
      ground: 'linear-gradient(180deg, #3a7c3a, #2d5a2d)',
      objects: [
        { e:'🌳', x:5, y:30, s:4.5, a:'a-sway' },
        { e:'🌲', x:85, y:25, s:5, a:'a-sway a-d2' },
        { e:'🌳', x:60, y:32, s:4, a:'a-sway a-d1' },
        { e:'👧', x:35, y:55, s:3.2, a:'a-walk' },
        { e:'🐦', x:20, y:12, s:2, a:'a-fly' },
        { e:'🐦', x:70, y:8, s:1.8, a:'a-fly a-d3' },
        { e:'🌸', x:48, y:60, s:1.5, a:'a-pulse a-d1' },
        { e:'🌸', x:75, y:62, s:1.3, a:'a-pulse a-d3' },
        { e:'☀️', x:78, y:3, s:3, a:'a-pulse' },
      ],
      particles: [{ e:'☁️', y:5 }, { e:'☁️', y:12 }]
    },
    { // Page 2: Girl meets rabbit
      bg: 'linear-gradient(180deg, #6BB5E0 0%, #4a9a4a 55%, #2d5a2d 100%)',
      ground: 'linear-gradient(180deg, #4a9a4a, #2d5a2d)',
      objects: [
        { e:'🌿', x:3, y:50, s:3, a:'a-sway' },
        { e:'🌿', x:90, y:52, s:2.8, a:'a-sway a-d2' },
        { e:'🌳', x:80, y:28, s:4.5, a:'a-sway a-d1' },
        { e:'👧', x:25, y:52, s:3.2, a:'a-bob' },
        { e:'🐰', x:55, y:58, s:2.8, a:'a-bounce' },
        { e:'✨', x:40, y:40, s:1.5, a:'a-twinkle' },
        { e:'✨', x:60, y:35, s:1.2, a:'a-twinkle a-d2' },
        { e:'🌸', x:70, y:63, s:1.5, a:'a-pulse a-d1' },
        { e:'🐦', x:15, y:10, s:1.8, a:'a-fly2' },
      ],
      particles: [{ e:'🍃', y:20 }, { e:'🍃', y:35 }]
    },
    { // Page 3: Girl and rabbit friends
      bg: 'linear-gradient(180deg, #FFB347 0%, #FF8C42 30%, #4a9a4a 60%, #2d5a2d 100%)',
      ground: 'linear-gradient(180deg, #4a9a4a, #2d5a2d)',
      objects: [
        { e:'🏠', x:8, y:30, s:3.5, a:'' },
        { e:'🌳', x:88, y:28, s:4, a:'a-sway' },
        { e:'👧', x:38, y:50, s:3.2, a:'a-bob' },
        { e:'🐰', x:50, y:55, s:2.8, a:'a-bounce a-d1' },
        { e:'❤️', x:44, y:35, s:2, a:'a-float' },
        { e:'🌟', x:20, y:8, s:1.8, a:'a-twinkle' },
        { e:'🌟', x:65, y:5, s:1.5, a:'a-twinkle a-d2' },
        { e:'🌟', x:45, y:3, s:1.3, a:'a-twinkle a-d4' },
      ],
      particles: [{ e:'✨', y:15 }, { e:'✨', y:25 }]
    }
  ],
  space: [
    { // Page 1: Rocket launch
      bg: 'linear-gradient(180deg, #0a0a2e 0%, #1a1a4e 40%, #FF6B35 70%, #FF4500 100%)',
      ground: '',
      objects: [
        { e:'🚀', x:40, y:35, s:4.5, a:'a-zoom' },
        { e:'🔥', x:43, y:65, s:3, a:'a-shake' },
        { e:'🔥', x:38, y:72, s:2.5, a:'a-shake a-d1' },
        { e:'⭐', x:10, y:8, s:1.5, a:'a-twinkle' },
        { e:'⭐', x:75, y:12, s:1.2, a:'a-twinkle a-d2' },
        { e:'⭐', x:55, y:5, s:1, a:'a-twinkle a-d3' },
        { e:'⭐', x:25, y:18, s:0.8, a:'a-twinkle a-d4' },
        { e:'🌙', x:85, y:5, s:2.5, a:'a-float' },
      ],
      particles: [{ e:'💨', y:70 }, { e:'💨', y:60 }]
    },
    { // Page 2: In space, seeing Earth
      bg: 'linear-gradient(180deg, #000020 0%, #0a0a3e 50%, #1a1a5e 100%)',
      ground: '',
      objects: [
        { e:'🌍', x:15, y:35, s:5.5, a:'a-spin' },
        { e:'👨‍🚀', x:55, y:30, s:3.5, a:'a-float' },
        { e:'⭐', x:80, y:8, s:1.5, a:'a-twinkle' },
        { e:'⭐', x:5, y:5, s:1, a:'a-twinkle a-d1' },
        { e:'⭐', x:90, y:20, s:1.2, a:'a-twinkle a-d3' },
        { e:'⭐', x:40, y:5, s:0.8, a:'a-twinkle a-d2' },
        { e:'✨', x:70, y:55, s:1.5, a:'a-twinkle a-d4' },
        { e:'💫', x:65, y:15, s:1.8, a:'a-float a-d2' },
      ],
      particles: [{ e:'✨', y:10 }, { e:'✨', y:40 }]
    },
    { // Page 3: Return home
      bg: 'linear-gradient(180deg, #1a0a3e 0%, #4a2a7e 30%, #87CEEB 60%, #5BA3D9 100%)',
      ground: 'linear-gradient(180deg, #3a8a3a, #2d6a2d)',
      objects: [
        { e:'🚀', x:30, y:20, s:3.5, a:'a-fly' },
        { e:'🌈', x:55, y:10, s:4, a:'a-pulse' },
        { e:'🌍', x:60, y:50, s:5, a:'' },
        { e:'👨‍🚀', x:75, y:60, s:3, a:'a-bob' },
        { e:'❤️', x:70, y:45, s:2, a:'a-float' },
        { e:'⭐', x:15, y:5, s:1.2, a:'a-twinkle' },
        { e:'⭐', x:85, y:3, s:1, a:'a-twinkle a-d2' },
      ],
      particles: [{ e:'☁️', y:50 }, { e:'☁️', y:58 }]
    }
  ],
  ocean: [
    { // Page 1: Fish swimming
      bg: 'linear-gradient(180deg, #006994 0%, #00496B 30%, #003152 60%, #1a2a3a 100%)',
      ground: 'linear-gradient(180deg, #c2b280, #a09060)',
      objects: [
        { e:'🐟', x:35, y:35, s:3, a:'a-swim' },
        { e:'🐠', x:55, y:45, s:2.5, a:'a-swim a-d2' },
        { e:'🐠', x:20, y:50, s:2, a:'a-swim a-d3' },
        { e:'🐙', x:75, y:60, s:2.8, a:'a-bob' },
        { e:'🪸', x:10, y:72, s:3, a:'a-sway' },
        { e:'🪸', x:80, y:70, s:2.5, a:'a-sway a-d1' },
        { e:'🫧', x:30, y:20, s:1.5, a:'a-float' },
        { e:'🫧', x:60, y:15, s:1.2, a:'a-float a-d2' },
        { e:'🫧', x:45, y:10, s:1, a:'a-float a-d4' },
      ],
      particles: [{ e:'🫧', y:25 }, { e:'🫧', y:40 }]
    },
    { // Page 2: Finding shell
      bg: 'linear-gradient(180deg, #00496B 0%, #003152 40%, #1a2a3a 100%)',
      ground: 'linear-gradient(180deg, #c2b280, #a09060)',
      objects: [
        { e:'🐟', x:30, y:40, s:3, a:'a-bob' },
        { e:'🐚', x:55, y:62, s:3.5, a:'a-pulse' },
        { e:'✨', x:58, y:50, s:2, a:'a-twinkle' },
        { e:'✨', x:50, y:55, s:1.5, a:'a-twinkle a-d1' },
        { e:'🪸', x:5, y:68, s:3, a:'a-sway' },
        { e:'🪸', x:85, y:65, s:2.5, a:'a-sway a-d2' },
        { e:'🐠', x:80, y:30, s:2, a:'a-swim a-d3' },
        { e:'🫧', x:40, y:12, s:1.2, a:'a-float' },
      ],
      particles: [{ e:'🫧', y:15 }, { e:'🫧', y:30 }]
    },
    { // Page 3: Giving shell to mom
      bg: 'linear-gradient(180deg, #005577 0%, #003355 50%, #1a2a3a 100%)',
      ground: 'linear-gradient(180deg, #c2b280, #a09060)',
      objects: [
        { e:'🐟', x:25, y:42, s:2.8, a:'a-bob' },
        { e:'🐡', x:55, y:38, s:3.2, a:'a-bob a-d1' },
        { e:'🐚', x:38, y:50, s:2, a:'a-float' },
        { e:'❤️', x:40, y:25, s:2.5, a:'a-pulse' },
        { e:'❤️', x:45, y:30, s:1.8, a:'a-pulse a-d2' },
        { e:'🏠', x:75, y:55, s:3, a:'' },
        { e:'✨', x:60, y:20, s:1.5, a:'a-twinkle a-d3' },
      ],
      particles: [{ e:'💖', y:20 }, { e:'🫧', y:35 }]
    }
  ],
  city: [
    { // Page 1: Arriving in city
      bg: 'linear-gradient(180deg, #FF8C42 0%, #FFB347 25%, #87CEEB 50%, #4a4a6a 80%, #2a2a4a 100%)',
      ground: 'linear-gradient(180deg, #555, #333)',
      objects: [
        { e:'🏙️', x:60, y:15, s:5, a:'' },
        { e:'🏢', x:15, y:25, s:4, a:'' },
        { e:'👩', x:40, y:55, s:3.2, a:'a-walk' },
        { e:'🧳', x:48, y:62, s:2, a:'a-walk a-d1' },
        { e:'🚗', x:5, y:65, s:2.5, a:'a-swim' },
        { e:'🚕', x:75, y:68, s:2.3, a:'a-swim a-d3' },
        { e:'💡', x:35, y:30, s:1.8, a:'a-pulse' },
        { e:'✨', x:55, y:10, s:1.5, a:'a-twinkle a-d2' },
      ],
      particles: [{ e:'☁️', y:8 }, { e:'🕊️', y:18 }]
    },
    { // Page 2: Working at company
      bg: 'linear-gradient(180deg, #87CEEB 0%, #5BA3D9 40%, #4a4a6a 70%, #2a2a4a 100%)',
      ground: 'linear-gradient(180deg, #555, #333)',
      objects: [
        { e:'🏢', x:35, y:10, s:5.5, a:'' },
        { e:'👩', x:30, y:50, s:3, a:'a-bob' },
        { e:'💻', x:42, y:55, s:2.5, a:'' },
        { e:'🤝', x:55, y:52, s:2.8, a:'a-bob a-d1' },
        { e:'👨‍💼', x:65, y:50, s:3, a:'a-bob a-d2' },
        { e:'💡', x:48, y:30, s:2, a:'a-pulse a-d1' },
        { e:'🎨', x:20, y:60, s:2, a:'a-sway' },
      ],
      particles: [{ e:'☁️', y:5 }]
    },
    { // Page 3: Winning award
      bg: 'linear-gradient(180deg, #FFD700 0%, #FFA500 20%, #FF6347 40%, #4a2a6a 70%, #1a1a3e 100%)',
      ground: 'linear-gradient(180deg, #555, #333)',
      objects: [
        { e:'🏆', x:42, y:25, s:4.5, a:'a-bounce' },
        { e:'👩', x:35, y:50, s:3.5, a:'a-bob' },
        { e:'🎨', x:55, y:55, s:2.5, a:'a-sway' },
        { e:'✨', x:30, y:15, s:2, a:'a-twinkle' },
        { e:'✨', x:60, y:12, s:1.8, a:'a-twinkle a-d2' },
        { e:'✨', x:45, y:8, s:1.5, a:'a-twinkle a-d3' },
        { e:'🎉', x:15, y:35, s:2.5, a:'a-float' },
        { e:'🎉', x:78, y:38, s:2.2, a:'a-float a-d2' },
        { e:'💖', x:45, y:40, s:1.8, a:'a-pulse a-d1' },
      ],
      particles: [{ e:'🎊', y:10 }, { e:'✨', y:25 }]
    }
  ],
  dragon: [
    { // Page 1: Baby dragon born
      bg: 'linear-gradient(180deg, #FF6347 0%, #FF8C42 25%, #87CEEB 50%, #6B8E23 75%, #4a6a2a 100%)',
      ground: 'linear-gradient(180deg, #8B7355, #6B5B3A)',
      objects: [
        { e:'⛰️', x:10, y:20, s:5.5, a:'' },
        { e:'⛰️', x:70, y:25, s:4.5, a:'' },
        { e:'🐉', x:40, y:45, s:4, a:'a-bounce' },
        { e:'🔥', x:50, y:55, s:2.5, a:'a-shake' },
        { e:'🔥', x:35, y:58, s:2, a:'a-shake a-d1' },
        { e:'☀️', x:80, y:5, s:3, a:'a-pulse' },
        { e:'🌈', x:55, y:8, s:3.5, a:'a-float' },
      ],
      particles: [{ e:'☁️', y:12 }, { e:'🔥', y:45 }]
    },
    { // Page 2: Dragon practicing
      bg: 'linear-gradient(180deg, #87CEEB 0%, #6BB5E0 35%, #6B8E23 65%, #4a6a2a 100%)',
      ground: 'linear-gradient(180deg, #8B7355, #6B5B3A)',
      objects: [
        { e:'🪨', x:15, y:60, s:3, a:'' },
        { e:'🪨', x:50, y:55, s:3.5, a:'' },
        { e:'🪨', x:80, y:50, s:4, a:'' },
        { e:'🐉', x:20, y:45, s:3.5, a:'a-bounce' },
        { e:'🐦', x:70, y:15, s:2.5, a:'a-fly' },
        { e:'💪', x:30, y:30, s:2, a:'a-pulse a-d1' },
        { e:'✨', x:45, y:25, s:1.5, a:'a-twinkle a-d2' },
        { e:'🌸', x:65, y:62, s:1.5, a:'a-sway' },
      ],
      particles: [{ e:'🍃', y:20 }, { e:'☁️', y:8 }]
    },
    { // Page 3: Dragon flying!
      bg: 'linear-gradient(180deg, #FFD700 0%, #FF8C42 20%, #87CEEB 50%, #5BA3D9 80%, #4a6a2a 100%)',
      ground: 'linear-gradient(180deg, #6B8E23, #4a6a2a)',
      objects: [
        { e:'🐉', x:35, y:15, s:5, a:'a-fly' },
        { e:'⛰️', x:60, y:40, s:4.5, a:'' },
        { e:'🐉', x:70, y:55, s:2.5, a:'a-bob' },
        { e:'❤️', x:42, y:35, s:2.5, a:'a-pulse' },
        { e:'🌟', x:20, y:5, s:2, a:'a-twinkle' },
        { e:'🌟', x:80, y:3, s:1.8, a:'a-twinkle a-d2' },
        { e:'🌟', x:50, y:2, s:1.5, a:'a-twinkle a-d4' },
        { e:'☀️', x:85, y:8, s:3, a:'a-pulse a-d1' },
      ],
      particles: [{ e:'✨', y:10 }, { e:'✨', y:22 }]
    }
  ],
  time: [
    { // Page 1: Lab discovery
      bg: 'linear-gradient(180deg, #1a1a3e 0%, #2a2a5e 50%, #3a3a7e 100%)',
      ground: 'linear-gradient(180deg, #444, #222)',
      objects: [
        { e:'⏰', x:40, y:25, s:4.5, a:'a-shake' },
        { e:'🔬', x:20, y:50, s:3, a:'a-bob' },
        { e:'👩‍🔬', x:55, y:48, s:3.5, a:'a-bob a-d1' },
        { e:'💡', x:45, y:10, s:2.5, a:'a-pulse' },
        { e:'⚡', x:35, y:35, s:2, a:'a-twinkle' },
        { e:'⚡', x:50, y:38, s:1.8, a:'a-twinkle a-d2' },
        { e:'📊', x:10, y:55, s:2.5, a:'' },
        { e:'🔮', x:78, y:45, s:2.5, a:'a-spin' },
      ],
      particles: [{ e:'⚡', y:15 }, { e:'✨', y:30 }]
    },
    { // Page 2: Time travel to future
      bg: 'linear-gradient(180deg, #000020 0%, #1a0a4e 30%, #4a2a8e 60%, #8a4aCe 100%)',
      ground: '',
      objects: [
        { e:'⏰', x:10, y:20, s:3, a:'a-spin' },
        { e:'👩‍🔬', x:25, y:40, s:3.5, a:'a-float' },
        { e:'🏙️', x:65, y:25, s:5, a:'a-pulse' },
        { e:'🚗', x:70, y:55, s:2.5, a:'a-fly2' },
        { e:'✨', x:45, y:10, s:2, a:'a-twinkle' },
        { e:'✨', x:80, y:15, s:1.5, a:'a-twinkle a-d2' },
        { e:'🌀', x:15, y:35, s:3, a:'a-spin' },
        { e:'💫', x:50, y:5, s:1.8, a:'a-float a-d3' },
      ],
      particles: [{ e:'✨', y:20 }, { e:'💫', y:35 }]
    },
    { // Page 3: Return with message
      bg: 'linear-gradient(180deg, #2a1a5e 0%, #4a3a8e 25%, #87CEEB 55%, #5BA3D9 100%)',
      ground: 'linear-gradient(180deg, #3a8a3a, #2d6a2d)',
      objects: [
        { e:'👩‍🔬', x:35, y:45, s:3.5, a:'a-bob' },
        { e:'📖', x:50, y:50, s:3, a:'a-float' },
        { e:'🌍', x:65, y:20, s:4.5, a:'a-spin' },
        { e:'💡', x:40, y:25, s:2.5, a:'a-pulse' },
        { e:'🌟', x:15, y:8, s:2, a:'a-twinkle' },
        { e:'🌟', x:80, y:5, s:1.5, a:'a-twinkle a-d2' },
        { e:'❤️', x:48, y:35, s:2, a:'a-pulse a-d1' },
      ],
      particles: [{ e:'✨', y:12 }, { e:'🕊️', y:25 }]
    }
  ]
};

const STORIES = [
  {
    theme: "forest",
    themeIcon: "&#127795;",
    themeName: "ป่าลึกลับ",
    themeNameEn: "The Mysterious Forest",
    level: "A1",
    pages: [
      {
        illustration: "&#127795;&#127807;&#128038;&#127774;&#127800;",
        text: `Once upon a time, there was a little <hl data-th="เด็กหญิง">girl</hl> named Lily. She lived near a big <hl data-th="ป่า">forest</hl>. Every <hl data-th="เช้า">morning</hl>, she liked to <hl data-th="เดิน">walk</hl> in the forest. The <hl data-th="ต้นไม้">tree</hl>s were very <hl data-th="สูง">tall</hl> and the <hl data-th="นก">bird</hl>s were <hl data-th="ร้องเพลง">singing</hl> beautiful songs.`,
        vocab: [{w:"girl",th:"เด็กหญิง"},{w:"forest",th:"ป่า"},{w:"morning",th:"เช้า"},{w:"walk",th:"เดิน"},{w:"tree",th:"ต้นไม้"},{w:"tall",th:"สูง"},{w:"bird",th:"นก"},{w:"singing",th:"ร้องเพลง"}]
      },
      {
        illustration: "&#128048;&#127800;&#127807;&#128038;&#10024;",
        text: `One day, Lily saw a small <hl data-th="กระต่าย">rabbit</hl> in the forest. The rabbit was <hl data-th="ขาว">white</hl> and very <hl data-th="น่ารัก">cute</hl>. She <hl data-th="ต้องการ">want</hl>ed to be <hl data-th="เพื่อน">friend</hl>s with the rabbit. She sat <hl data-th="เงียบๆ">quietly</hl> and <hl data-th="รอ">wait</hl>ed. The rabbit came <hl data-th="ใกล้">close</hl> to her.`,
        vocab: [{w:"rabbit",th:"กระต่าย"},{w:"white",th:"ขาว"},{w:"cute",th:"น่ารัก"},{w:"want",th:"ต้องการ"},{w:"friend",th:"เพื่อน"},{w:"quietly",th:"เงียบๆ"},{w:"wait",th:"รอ"},{w:"close",th:"ใกล้"}]
      },
      {
        illustration: "&#127968;&#128048;&#128103;&#10084;&#65039;&#127775;",
        text: `Lily and the rabbit became good <hl data-th="เพื่อน">friend</hl>s. She <hl data-th="เรียก">call</hl>ed the rabbit "Snow". Every <hl data-th="วัน">day</hl>, she would <hl data-th="มา">come</hl> to the forest to <hl data-th="เล่น">play</hl> with Snow. They were very <hl data-th="มีความสุข">happy</hl> <hl data-th="ด้วยกัน">together</hl>. Lily <hl data-th="เรียนรู้">learn</hl>ed that friendship is the best gift.`,
        vocab: [{w:"friend",th:"เพื่อน"},{w:"call",th:"เรียก"},{w:"day",th:"วัน"},{w:"come",th:"มา"},{w:"play",th:"เล่น"},{w:"happy",th:"มีความสุข"},{w:"together",th:"ด้วยกัน"},{w:"learn",th:"เรียนรู้"}]
      }
    ]
  },
  {
    theme: "space",
    themeIcon: "&#128640;",
    themeName: "การผจญภัยในอวกาศ",
    themeNameEn: "Space Adventure",
    level: "A2",
    pages: [
      {
        illustration: "&#128640;&#127776;&#127759;&#10024;&#127756;",
        text: `Tom was a young <hl data-th="นักบินอวกาศ">astronaut</hl>. He had always <hl data-th="ฝัน">dream</hl>ed of <hl data-th="เดินทาง">travel</hl>ling to <hl data-th="อวกาศ">space</hl>. One <hl data-th="พิเศษ">special</hl> day, he got on a big <hl data-th="จรวด">rocket</hl>. The <hl data-th="เครื่องยนต์">engine</hl> was very <hl data-th="ดัง">loud</hl>. The rocket flew <hl data-th="ขึ้น">up</hl> into the dark <hl data-th="ท้องฟ้า">sky</hl>.`,
        vocab: [{w:"astronaut",th:"นักบินอวกาศ"},{w:"dream",th:"ฝัน"},{w:"travel",th:"เดินทาง"},{w:"space",th:"อวกาศ"},{w:"special",th:"พิเศษ"},{w:"rocket",th:"จรวด"},{w:"engine",th:"เครื่องยนต์"},{w:"loud",th:"ดัง"},{w:"sky",th:"ท้องฟ้า"}]
      },
      {
        illustration: "&#127759;&#128125;&#127775;&#128302;&#10024;",
        text: `In space, Tom could <hl data-th="เห็น">see</hl> the <hl data-th="โลก">Earth</hl> below. It was <hl data-th="สวยงาม">beautiful</hl> — a blue and green <hl data-th="ลูกบอล">ball</hl>. He <hl data-th="ลอย">float</hl>ed inside the <hl data-th="ยานอวกาศ">spacecraft</hl>. Everything was <hl data-th="เบา">light</hl> because there was no <hl data-th="แรงโน้มถ่วง">gravity</hl>. He felt <hl data-th="อิสระ">free</hl> and <hl data-th="ตื่นเต้น">excited</hl>.`,
        vocab: [{w:"see",th:"เห็น"},{w:"Earth",th:"โลก"},{w:"beautiful",th:"สวยงาม"},{w:"ball",th:"ลูกบอล"},{w:"float",th:"ลอย"},{w:"spacecraft",th:"ยานอวกาศ"},{w:"light",th:"เบา"},{w:"gravity",th:"แรงโน้มถ่วง"},{w:"free",th:"อิสระ"},{w:"excited",th:"ตื่นเต้น"}]
      },
      {
        illustration: "&#127759;&#128640;&#127752;&#128104;&#8205;&#128640;&#10084;&#65039;",
        text: `After <hl data-th="สาม">three</hl> amazing days, Tom <hl data-th="กลับ">return</hl>ed to Earth. He told <hl data-th="ทุกคน">everyone</hl> about his <hl data-th="การเดินทาง">journey</hl>. He said, "Space is <hl data-th="มหัศจรรย์">wonderful</hl>, but <hl data-th="บ้าน">home</hl> is the <hl data-th="ดีที่สุด">best</hl> <hl data-th="สถานที่">place</hl>." People were <hl data-th="ภูมิใจ">proud</hl> of him.`,
        vocab: [{w:"three",th:"สาม"},{w:"return",th:"กลับ"},{w:"everyone",th:"ทุกคน"},{w:"journey",th:"การเดินทาง"},{w:"wonderful",th:"มหัศจรรย์"},{w:"home",th:"บ้าน"},{w:"best",th:"ดีที่สุด"},{w:"place",th:"สถานที่"},{w:"proud",th:"ภูมิใจ"}]
      }
    ]
  },
  {
    theme: "ocean",
    themeIcon: "&#127754;",
    themeName: "ใต้ท้องทะเล",
    themeNameEn: "Under the Sea",
    level: "A1",
    pages: [
      {
        illustration: "&#127754;&#128032;&#128031;&#128025;&#127800;",
        text: `Deep in the <hl data-th="มหาสมุทร">ocean</hl>, there lived a <hl data-th="เล็ก">small</hl> <hl data-th="ปลา">fish</hl> named Nemo. The <hl data-th="น้ำ">water</hl> was <hl data-th="สีน้ำเงิน">blue</hl> and <hl data-th="สะอาด">clean</hl>. Nemo loved to <hl data-th="ว่ายน้ำ">swim</hl> with his <hl data-th="เพื่อนๆ">friend</hl>s. They would <hl data-th="เล่น">play</hl> near the <hl data-th="หิน">rock</hl>s all day.`,
        vocab: [{w:"ocean",th:"มหาสมุทร"},{w:"small",th:"เล็ก"},{w:"fish",th:"ปลา"},{w:"water",th:"น้ำ"},{w:"blue",th:"สีน้ำเงิน"},{w:"clean",th:"สะอาด"},{w:"swim",th:"ว่ายน้ำ"},{w:"friend",th:"เพื่อนๆ"},{w:"play",th:"เล่น"},{w:"rock",th:"หิน"}]
      },
      {
        illustration: "&#128026;&#128025;&#127880;&#10024;&#127754;",
        text: `One morning, Nemo <hl data-th="พบ">found</hl> a <hl data-th="สวยงาม">beautiful</hl> <hl data-th="เปลือกหอย">shell</hl>. It was <hl data-th="สีชมพู">pink</hl> and <hl data-th="มันวาว">shiny</hl>. He <hl data-th="ต้องการ">want</hl>ed to <hl data-th="ให้">give</hl> it to his <hl data-th="แม่">mother</hl>. He <hl data-th="ว่ายน้ำ">swam</hl> <hl data-th="เร็ว">fast</hl> back home with the gift.`,
        vocab: [{w:"found",th:"พบ"},{w:"beautiful",th:"สวยงาม"},{w:"shell",th:"เปลือกหอย"},{w:"pink",th:"สีชมพู"},{w:"shiny",th:"มันวาว"},{w:"want",th:"ต้องการ"},{w:"give",th:"ให้"},{w:"mother",th:"แม่"},{w:"swam",th:"ว่ายน้ำ"},{w:"fast",th:"เร็ว"}]
      },
      {
        illustration: "&#128031;&#128025;&#10084;&#65039;&#127968;&#127775;",
        text: `Nemo's mother was very <hl data-th="มีความสุข">happy</hl>. She said, "<hl data-th="ขอบคุณ">Thank</hl> you, Nemo! This is the most <hl data-th="สวย">pretty</hl> shell I have ever seen." Nemo felt <hl data-th="ภูมิใจ">proud</hl>. He <hl data-th="เรียนรู้">learn</hl>ed that <hl data-th="การให้">giving</hl> makes you <hl data-th="มีความสุข">happy</hl>.`,
        vocab: [{w:"happy",th:"มีความสุข"},{w:"thank",th:"ขอบคุณ"},{w:"pretty",th:"สวย"},{w:"proud",th:"ภูมิใจ"},{w:"learn",th:"เรียนรู้"},{w:"giving",th:"การให้"}]
      }
    ]
  },
  {
    theme: "city",
    themeIcon: "&#127961;&#65039;",
    themeName: "เมืองแห่งความฝัน",
    themeNameEn: "City of Dreams",
    level: "B1",
    pages: [
      {
        illustration: "&#127961;&#65039;&#128663;&#128646;&#127749;&#128161;",
        text: `Maya <hl data-th="ย้าย">move</hl>d to a big <hl data-th="เมือง">city</hl> to follow her <hl data-th="ความฝัน">dream</hl>. She wanted to become a <hl data-th="นักออกแบบ">designer</hl>. The city was <hl data-th="วุ่นวาย">busy</hl> and full of <hl data-th="ผู้คน">people</hl>. She found a small <hl data-th="อพาร์ทเมนท์">apartment</hl> and started looking for a <hl data-th="งาน">job</hl>. She felt both <hl data-th="ตื่นเต้น">excited</hl> and <hl data-th="กลัว">scared</hl>.`,
        vocab: [{w:"move",th:"ย้าย"},{w:"city",th:"เมือง"},{w:"dream",th:"ความฝัน"},{w:"designer",th:"นักออกแบบ"},{w:"busy",th:"วุ่นวาย"},{w:"people",th:"ผู้คน"},{w:"apartment",th:"อพาร์ทเมนท์"},{w:"job",th:"งาน"},{w:"excited",th:"ตื่นเต้น"},{w:"scared",th:"กลัว"}]
      },
      {
        illustration: "&#128187;&#127912;&#128161;&#129309;&#10024;",
        text: `After many <hl data-th="การสัมภาษณ์">interview</hl>s, Maya got a <hl data-th="ตำแหน่ง">position</hl> at a <hl data-th="บริษัท">company</hl>. Her <hl data-th="เจ้านาย">boss</hl> was <hl data-th="ใจดี">kind</hl> and her <hl data-th="เพื่อนร่วมงาน">colleague</hl>s were <hl data-th="เป็นมิตร">friendly</hl>. She worked <hl data-th="หนัก">hard</hl> every day to <hl data-th="พิสูจน์">prove</hl> herself. She <hl data-th="เรียนรู้">learn</hl>ed new <hl data-th="ทักษะ">skill</hl>s quickly.`,
        vocab: [{w:"interview",th:"การสัมภาษณ์"},{w:"position",th:"ตำแหน่ง"},{w:"company",th:"บริษัท"},{w:"boss",th:"เจ้านาย"},{w:"kind",th:"ใจดี"},{w:"colleague",th:"เพื่อนร่วมงาน"},{w:"friendly",th:"เป็นมิตร"},{w:"hard",th:"หนัก"},{w:"prove",th:"พิสูจน์"},{w:"skill",th:"ทักษะ"}]
      },
      {
        illustration: "&#127942;&#127912;&#128171;&#127775;&#128150;",
        text: `<hl data-th="หลังจาก">After</hl> one year, Maya won a design <hl data-th="รางวัล">award</hl>. Her work was shown in a famous <hl data-th="นิทรรศการ">exhibition</hl>. She <hl data-th="ตระหนัก">realize</hl>d that <hl data-th="ความสำเร็จ">success</hl> comes from <hl data-th="ความพยายาม">effort</hl> and <hl data-th="ความอดทน">patience</hl>. Maya's <hl data-th="เรื่องราว">story</hl> teaches us that if you <hl data-th="เชื่อ">believe</hl> in yourself, you can <hl data-th="บรรลุ">achieve</hl> anything.`,
        vocab: [{w:"after",th:"หลังจาก"},{w:"award",th:"รางวัล"},{w:"exhibition",th:"นิทรรศการ"},{w:"realize",th:"ตระหนัก"},{w:"success",th:"ความสำเร็จ"},{w:"effort",th:"ความพยายาม"},{w:"patience",th:"ความอดทน"},{w:"story",th:"เรื่องราว"},{w:"believe",th:"เชื่อ"},{w:"achieve",th:"บรรลุ"}]
      }
    ]
  },
  {
    theme: "dragon",
    themeIcon: "&#128009;",
    themeName: "มังกรน้อย",
    themeNameEn: "The Little Dragon",
    level: "A2",
    pages: [
      {
        illustration: "&#128009;&#127956;&#65039;&#128293;&#9728;&#65039;&#127752;",
        text: `In a <hl data-th="ภูเขา">mountain</hl> far away, a <hl data-th="เล็ก">little</hl> <hl data-th="มังกร">dragon</hl> named Flame was <hl data-th="เกิด">born</hl>. He was <hl data-th="สีแดง">red</hl> with <hl data-th="สีทอง">golden</hl> <hl data-th="ปีก">wing</hl>s. But Flame had a <hl data-th="ปัญหา">problem</hl> — he could not <hl data-th="บิน">fly</hl>! All the other dragons could fly, but Flame was <hl data-th="กลัว">afraid</hl> of <hl data-th="ความสูง">height</hl>s.`,
        vocab: [{w:"mountain",th:"ภูเขา"},{w:"little",th:"เล็ก"},{w:"dragon",th:"มังกร"},{w:"born",th:"เกิด"},{w:"red",th:"สีแดง"},{w:"golden",th:"สีทอง"},{w:"wing",th:"ปีก"},{w:"problem",th:"ปัญหา"},{w:"fly",th:"บิน"},{w:"afraid",th:"กลัว"},{w:"height",th:"ความสูง"}]
      },
      {
        illustration: "&#128009;&#128038;&#127800;&#128170;&#10024;",
        text: `A <hl data-th="ฉลาด">wise</hl> old <hl data-th="นก">bird</hl> told Flame, "You must <hl data-th="พยายาม">try</hl>! Start <hl data-th="เล็กๆ">small</hl>." So Flame <hl data-th="ฝึก">practice</hl>d every day. First, he <hl data-th="กระโดด">jump</hl>ed from small rocks. Then from bigger rocks. Each day he got a <hl data-th="เล็กน้อย">little</hl> bit <hl data-th="กล้า">brave</hl>r. He never gave <hl data-th="ยอมแพ้">up</hl>.`,
        vocab: [{w:"wise",th:"ฉลาด"},{w:"bird",th:"นก"},{w:"try",th:"พยายาม"},{w:"small",th:"เล็กๆ"},{w:"practice",th:"ฝึก"},{w:"jump",th:"กระโดด"},{w:"little",th:"เล็กน้อย"},{w:"brave",th:"กล้า"},{w:"up",th:"ยอมแพ้"}]
      },
      {
        illustration: "&#128009;&#127752;&#9728;&#65039;&#127775;&#10084;&#65039;",
        text: `One <hl data-th="วัน">day</hl>, Flame's friend was in <hl data-th="อันตราย">danger</hl>. Without <hl data-th="คิด">think</hl>ing, Flame <hl data-th="กระโดด">jump</hl>ed off the <hl data-th="ภูเขา">mountain</hl> and... he was <hl data-th="บิน">fly</hl>ing! He <hl data-th="ช่วย">save</hl>d his friend and became the <hl data-th="วีรบุรุษ">hero</hl> of the mountain. Flame learned that <hl data-th="ความกล้า">courage</hl> comes from <hl data-th="ความรัก">love</hl>.`,
        vocab: [{w:"day",th:"วัน"},{w:"danger",th:"อันตราย"},{w:"think",th:"คิด"},{w:"jump",th:"กระโดด"},{w:"mountain",th:"ภูเขา"},{w:"fly",th:"บิน"},{w:"save",th:"ช่วย"},{w:"hero",th:"วีรบุรุษ"},{w:"courage",th:"ความกล้า"},{w:"love",th:"ความรัก"}]
      }
    ]
  },
  {
    theme: "time",
    themeIcon: "&#9200;",
    themeName: "เครื่องย้อนเวลา",
    themeNameEn: "The Time Machine",
    level: "B2",
    pages: [
      {
        illustration: "&#9200;&#128300;&#128161;&#9889;&#128104;&#8205;&#128300;",
        text: `Professor Chen <hl data-th="ค้นพบ">discover</hl>ed something <hl data-th="พิเศษ">extraordinary</hl>. After years of <hl data-th="วิจัย">research</hl>, she had <hl data-th="สร้าง">create</hl>d a <hl data-th="อุปกรณ์">device</hl> that could <hl data-th="ควบคุม">manipulate</hl> time. The <hl data-th="ชุมชนวิทยาศาสตร์">scientific community</hl> was <hl data-th="สงสัย">skeptical</hl>, but she was <hl data-th="มั่นใจ">confident</hl> in her <hl data-th="ทฤษฎี">theory</hl>.`,
        vocab: [{w:"discover",th:"ค้นพบ"},{w:"extraordinary",th:"พิเศษ"},{w:"research",th:"วิจัย"},{w:"create",th:"สร้าง"},{w:"device",th:"อุปกรณ์"},{w:"manipulate",th:"ควบคุม"},{w:"skeptical",th:"สงสัย"},{w:"confident",th:"มั่นใจ"},{w:"theory",th:"ทฤษฎี"}]
      },
      {
        illustration: "&#127748;&#9200;&#128302;&#127961;&#65039;&#10024;",
        text: `She <hl data-th="ตัดสินใจ">decide</hl>d to <hl data-th="ทดสอบ">test</hl> the machine herself. She <hl data-th="เดินทาง">travel</hl>led 100 years into the <hl data-th="อนาคต">future</hl>. The world had <hl data-th="เปลี่ยนแปลง">change</hl>d <hl data-th="อย่างมาก">dramatically</hl>. <hl data-th="อาคาร">Building</hl>s touched the clouds. Cars could <hl data-th="บิน">fly</hl>. People <hl data-th="สื่อสาร">communicate</hl>d through <hl data-th="ความคิด">thought</hl> alone.`,
        vocab: [{w:"decide",th:"ตัดสินใจ"},{w:"test",th:"ทดสอบ"},{w:"travel",th:"เดินทาง"},{w:"future",th:"อนาคต"},{w:"change",th:"เปลี่ยนแปลง"},{w:"dramatically",th:"อย่างมาก"},{w:"building",th:"อาคาร"},{w:"fly",th:"บิน"},{w:"communicate",th:"สื่อสาร"},{w:"thought",th:"ความคิด"}]
      },
      {
        illustration: "&#128218;&#127775;&#128161;&#10024;&#127760;",
        text: `Professor Chen <hl data-th="กลับ">return</hl>ed with a powerful <hl data-th="ข้อความ">message</hl>: the future <hl data-th="ขึ้นอยู่กับ">depend</hl>s on the <hl data-th="ทางเลือก">choice</hl>s we make today. She <hl data-th="ตีพิมพ์">publish</hl>ed her <hl data-th="การค้นพบ">finding</hl>s, <hl data-th="เน้น">emphasize</hl>ing the <hl data-th="ความสำคัญ">importance</hl> of <hl data-th="ความรับผิดชอบ">responsibility</hl>. Her <hl data-th="มรดก">legacy</hl> <hl data-th="สร้างแรงบันดาลใจ">inspire</hl>d generations.`,
        vocab: [{w:"return",th:"กลับ"},{w:"message",th:"ข้อความ"},{w:"depend",th:"ขึ้นอยู่กับ"},{w:"choice",th:"ทางเลือก"},{w:"publish",th:"ตีพิมพ์"},{w:"finding",th:"การค้นพบ"},{w:"emphasize",th:"เน้น"},{w:"importance",th:"ความสำคัญ"},{w:"responsibility",th:"ความรับผิดชอบ"},{w:"inspire",th:"สร้างแรงบันดาลใจ"}]
      }
    ]
  }
];

// ============ CHARACTER VOICE PROFILES ============
const CHARACTERS = {
  narrator: { name: 'ผู้บรรยาย', emoji: '📖', pitch: 0.85, rate: 0.82, volume: 0.9, voiceIdx: 0 },
  girl: { name: 'เด็กหญิง', emoji: '👧', pitch: 1.5, rate: 1.0, volume: 1.0, voiceIdx: 1 },
  boy: { name: 'เด็กชาย', emoji: '👦', pitch: 1.3, rate: 0.95, volume: 1.0, voiceIdx: 0 },
  woman: { name: 'ผู้หญิง', emoji: '👩', pitch: 1.25, rate: 0.9, volume: 1.0, voiceIdx: 1 },
  man: { name: 'ผู้ชาย', emoji: '👨', pitch: 0.75, rate: 0.88, volume: 1.0, voiceIdx: 0 },
  old: { name: 'คนแก่', emoji: '🧓', pitch: 0.65, rate: 0.7, volume: 0.85, voiceIdx: 0 },
  child: { name: 'เด็ก', emoji: '🧒', pitch: 1.6, rate: 1.05, volume: 1.0, voiceIdx: 1 },
  animal: { name: 'สัตว์', emoji: '🐾', pitch: 1.8, rate: 1.1, volume: 0.9, voiceIdx: 0 },
  teacher: { name: 'ครู', emoji: '👩‍🏫', pitch: 1.1, rate: 0.85, volume: 1.0, voiceIdx: 1 },
  doctor: { name: 'หมอ', emoji: '👨‍⚕️', pitch: 0.9, rate: 0.85, volume: 1.0, voiceIdx: 0 },
  robot: { name: 'หุ่นยนต์', emoji: '🤖', pitch: 0.5, rate: 0.8, volume: 0.9, voiceIdx: 0 },
  king: { name: 'กษัตริย์', emoji: '🤴', pitch: 0.7, rate: 0.78, volume: 1.0, voiceIdx: 0 },
};

// ============ STORY GENERATOR ============
// Stories with character dialogues: [char]...[/char] tags mark who speaks
const GENERATED_STORIES = [
  {
    theme: "school_life", themeIcon: "🏫", themeName: "ชีวิตในโรงเรียน", themeNameEn: "School Life", level: "A1",
    sceneTheme: "forest", // reuse scene type
    chars: ['girl','teacher','boy'],
    pages: [
      {
        text: '[narrator]It was the first [hl=วัน]day[/hl] of [hl=โรงเรียน]school[/hl]. A [hl=เด็กหญิง]girl[/hl] named Emma walked into her new [hl=ห้องเรียน]classroom[/hl].[/narrator] [girl]"Hello! My [hl=ชื่อ]name[/hl] is Emma. I am a new [hl=นักเรียน]student[/hl],"[/girl] she said. [teacher]"[hl=ยินดีต้อนรับ]Welcome[/hl] to our [hl=ชั้นเรียน]class[/hl], Emma! Please [hl=นั่ง]sit[/hl] down,"[/teacher] the [hl=ครู]teacher[/hl] said with a warm [hl=รอยยิ้ม]smile[/hl]. [boy]"Hi Emma! I am Tom. Do you [hl=ชอบ]like[/hl] to [hl=อ่าน]read[/hl] [hl=หนังสือ]book[/hl]s?"[/boy] [girl]"Yes! I [hl=รัก]love[/hl] reading! It is my [hl=ที่ชอบ]favourite[/hl] thing to do."[/girl]',
        vocab: [{w:'day',th:'วัน'},{w:'school',th:'โรงเรียน'},{w:'girl',th:'เด็กหญิง'},{w:'classroom',th:'ห้องเรียน'},{w:'name',th:'ชื่อ'},{w:'student',th:'นักเรียน'},{w:'welcome',th:'ยินดีต้อนรับ'},{w:'class',th:'ชั้นเรียน'},{w:'sit',th:'นั่ง'},{w:'teacher',th:'ครู'},{w:'smile',th:'รอยยิ้ม'},{w:'like',th:'ชอบ'},{w:'read',th:'อ่าน'},{w:'book',th:'หนังสือ'},{w:'love',th:'รัก'},{w:'favourite',th:'ที่ชอบ'}]
      },
      {
        text: '[narrator]In [hl=วิชา]class[/hl], the [hl=ครู]teacher[/hl] asked a [hl=คำถาม]question[/hl].[/narrator] [teacher]"Can anyone [hl=บอก]tell[/hl] me what is two plus [hl=สาม]three[/hl]?"[/teacher] [girl]"I [hl=คิด]think[/hl] the [hl=คำตอบ]answer[/hl] is [hl=ห้า]five[/hl]!"[/girl] Emma said. [teacher]"[hl=ถูกต้อง]Correct[/hl]! Very [hl=ดี]good[/hl], Emma!"[/teacher] [boy]"Wow, you are really [hl=เก่ง]smart[/hl]! Can you [hl=ช่วย]help[/hl] me with my [hl=การบ้าน]homework[/hl] [hl=หลังจาก]after[/hl] school?"[/boy] [girl]"Of [hl=แน่นอน]course[/hl]! We can [hl=เรียนรู้]learn[/hl] [hl=ด้วยกัน]together[/hl]."[/girl]',
        vocab: [{w:'class',th:'วิชา'},{w:'teacher',th:'ครู'},{w:'question',th:'คำถาม'},{w:'tell',th:'บอก'},{w:'three',th:'สาม'},{w:'think',th:'คิด'},{w:'answer',th:'คำตอบ'},{w:'five',th:'ห้า'},{w:'correct',th:'ถูกต้อง'},{w:'good',th:'ดี'},{w:'smart',th:'เก่ง'},{w:'help',th:'ช่วย'},{w:'homework',th:'การบ้าน'},{w:'after',th:'หลังจาก'},{w:'course',th:'แน่นอน'},{w:'learn',th:'เรียนรู้'},{w:'together',th:'ด้วยกัน'}]
      },
      {
        text: '[narrator]After school, Emma and Tom went to the [hl=ห้องสมุด]library[/hl].[/narrator] [boy]"[hl=ดู]Look[/hl] at all these [hl=หนังสือ]book[/hl]s! Which [hl=วิชา]subject[/hl] do you [hl=ชอบ]like[/hl] best?"[/boy] [girl]"I like [hl=วิทยาศาสตร์]science[/hl] and [hl=ศิลปะ]art[/hl]. What about you?"[/girl] [boy]"I [hl=ชอบ]enjoy[/hl] [hl=ดนตรี]music[/hl] and [hl=กีฬา]sport[/hl]. Maybe we can [hl=สอน]teach[/hl] each [hl=อื่น]other[/hl]!"[/boy] [narrator]From that day, Emma and Tom became [hl=ดีที่สุด]best[/hl] [hl=เพื่อน]friend[/hl]s. They [hl=เรียนรู้]learn[/hl]ed that sharing [hl=ความรู้]knowledge[/hl] is the [hl=ดีที่สุด]best[/hl] way to [hl=เติบโต]grow[/hl].[/narrator]',
        vocab: [{w:'library',th:'ห้องสมุด'},{w:'look',th:'ดู'},{w:'book',th:'หนังสือ'},{w:'subject',th:'วิชา'},{w:'like',th:'ชอบ'},{w:'science',th:'วิทยาศาสตร์'},{w:'art',th:'ศิลปะ'},{w:'enjoy',th:'ชอบ'},{w:'music',th:'ดนตรี'},{w:'sport',th:'กีฬา'},{w:'teach',th:'สอน'},{w:'other',th:'อื่น'},{w:'best',th:'ดีที่สุด'},{w:'friend',th:'เพื่อน'},{w:'learn',th:'เรียนรู้'},{w:'knowledge',th:'ความรู้'},{w:'grow',th:'เติบโต'}]
      }
    ]
  },
  {
    theme: "food_adventure", themeIcon: "🍳", themeName: "การผจญภัยในครัว", themeNameEn: "Kitchen Adventure", level: "A1",
    sceneTheme: "city",
    chars: ['boy','woman','girl'],
    pages: [
      {
        text: '[narrator]One [hl=เช้า]morning[/hl], Tom wanted to [hl=ทำอาหาร]cook[/hl] [hl=อาหารเช้า]breakfast[/hl] for his [hl=แม่]mother[/hl].[/narrator] [boy]"Mom, can I [hl=ทำ]make[/hl] [hl=อาหาร]food[/hl] for you [hl=วันนี้]today[/hl]?"[/boy] [woman]"That is so [hl=ใจดี]kind[/hl] of you, Tom! What will you [hl=ทำอาหาร]cook[/hl]?"[/woman] [boy]"I will make [hl=ไข่]egg[/hl]s and [hl=ขนมปัง]bread[/hl] with [hl=เนย]butter[/hl] and [hl=ชีส]cheese[/hl]!"[/boy] [woman]"That sounds [hl=อร่อย]delicious[/hl]! Do you [hl=ต้องการ]need[/hl] [hl=ความช่วยเหลือ]help[/hl]?"[/woman] [boy]"No, I can do it! Just [hl=นั่ง]sit[/hl] and [hl=รอ]wait[/hl]."[/boy]',
        vocab: [{w:'morning',th:'เช้า'},{w:'cook',th:'ทำอาหาร'},{w:'breakfast',th:'อาหารเช้า'},{w:'mother',th:'แม่'},{w:'make',th:'ทำ'},{w:'food',th:'อาหาร'},{w:'today',th:'วันนี้'},{w:'kind',th:'ใจดี'},{w:'egg',th:'ไข่'},{w:'bread',th:'ขนมปัง'},{w:'butter',th:'เนย'},{w:'cheese',th:'ชีส'},{w:'delicious',th:'อร่อย'},{w:'need',th:'ต้องการ'},{w:'help',th:'ความช่วยเหลือ'},{w:'sit',th:'นั่ง'},{w:'wait',th:'รอ'}]
      },
      {
        text: '[narrator]Tom went to the [hl=ครัว]kitchen[/hl]. He [hl=เปิด]open[/hl]ed the [hl=ตู้เย็น]fridge[/hl] and took out the [hl=ส่วนผสม]ingredient[/hl]s.[/narrator] [boy]"First, I need to [hl=ตัด]cut[/hl] the [hl=ผัก]vegetable[/hl]s. Then I will [hl=ทอด]fry[/hl] the eggs in a [hl=กระทะ]pan[/hl]."[/boy] [narrator]But [hl=โอ๊ย]oh[/hl] no! The [hl=ไข่]egg[/hl] fell on the [hl=พื้น]floor[/hl]![/narrator] [boy]"Oops! I [hl=ทำหก]spill[/hl]ed it! This is [hl=ยาก]difficult[/hl]!"[/boy] [girl]"Let me [hl=ช่วย]help[/hl] you, brother! I know how to [hl=ทำอาหาร]cook[/hl] eggs!"[/girl] [boy]"[hl=ขอบคุณ]Thank[/hl] you, sister!"[/boy]',
        vocab: [{w:'kitchen',th:'ครัว'},{w:'open',th:'เปิด'},{w:'fridge',th:'ตู้เย็น'},{w:'ingredient',th:'ส่วนผสม'},{w:'cut',th:'ตัด'},{w:'vegetable',th:'ผัก'},{w:'fry',th:'ทอด'},{w:'pan',th:'กระทะ'},{w:'oh',th:'โอ๊ย'},{w:'egg',th:'ไข่'},{w:'floor',th:'พื้น'},{w:'spill',th:'ทำหก'},{w:'difficult',th:'ยาก'},{w:'help',th:'ช่วย'},{w:'cook',th:'ทำอาหาร'},{w:'thank',th:'ขอบคุณ'}]
      },
      {
        text: '[narrator]Together, Tom and his [hl=พี่สาว]sister[/hl] [hl=เตรียม]prepare[/hl]d a [hl=สวยงาม]beautiful[/hl] breakfast.[/narrator] [woman]"This [hl=อาหาร]meal[/hl] looks [hl=ยอดเยี่ยม]wonderful[/hl]! You are both [hl=เก่ง]great[/hl] [hl=พ่อครัว]cook[/hl]s!"[/woman] [boy]"We [hl=ทำ]made[/hl] it [hl=ด้วยกัน]together[/hl]!"[/boy] [girl]"[hl=ด้วยความรัก]With love[/hl], everything [hl=มีรสชาติ]taste[/hl]s [hl=ดีกว่า]better[/hl]!"[/girl] [narrator]They all [hl=นั่ง]sat[/hl] down and [hl=กิน]ate[/hl] together. It was the most [hl=อร่อย]delicious[/hl] [hl=อาหารเช้า]breakfast[/hl] they ever had. Tom [hl=เรียนรู้]learn[/hl]ed that [hl=ทีม]team[/hl]work makes everything [hl=ดีกว่า]better[/hl].[/narrator]',
        vocab: [{w:'sister',th:'พี่สาว'},{w:'prepare',th:'เตรียม'},{w:'beautiful',th:'สวยงาม'},{w:'meal',th:'อาหาร'},{w:'wonderful',th:'ยอดเยี่ยม'},{w:'great',th:'เก่ง'},{w:'cook',th:'พ่อครัว'},{w:'made',th:'ทำ'},{w:'together',th:'ด้วยกัน'},{w:'taste',th:'มีรสชาติ'},{w:'better',th:'ดีกว่า'},{w:'sat',th:'นั่ง'},{w:'ate',th:'กิน'},{w:'delicious',th:'อร่อย'},{w:'breakfast',th:'อาหารเช้า'},{w:'learn',th:'เรียนรู้'},{w:'team',th:'ทีม'}]
      }
    ]
  },
  {
    theme: "pet_friend", themeIcon: "🐕", themeName: "เพื่อนสี่ขา", themeNameEn: "My Pet Friend", level: "A1",
    sceneTheme: "forest",
    chars: ['boy','woman','man'],
    pages: [
      {
        text: '[narrator]Sam [hl=อยากได้]want[/hl]ed a [hl=สัตว์เลี้ยง]pet[/hl] very much. He asked his [hl=พ่อแม่]parent[/hl]s every [hl=วัน]day[/hl].[/narrator] [boy]"[hl=พ่อ]Dad[/hl], [hl=แม่]Mom[/hl], can we [hl=ได้]get[/hl] a [hl=สุนัข]dog[/hl]? I will [hl=ดูแล]take care[/hl] of it, I [hl=สัญญา]promise[/hl]!"[/boy] [man]"A dog is a big [hl=ความรับผิดชอบ]responsibility[/hl], Sam. You must [hl=ให้อาหาร]feed[/hl] it, [hl=เดิน]walk[/hl] it, and [hl=รัก]love[/hl] it every day."[/man] [woman]"Your father is [hl=ถูก]right[/hl]. Are you [hl=พร้อม]ready[/hl] for that?"[/woman] [boy]"Yes! I am [hl=พร้อม]ready[/hl]! Please!"[/boy]',
        vocab: [{w:'want',th:'อยากได้'},{w:'pet',th:'สัตว์เลี้ยง'},{w:'parent',th:'พ่อแม่'},{w:'day',th:'วัน'},{w:'dad',th:'พ่อ'},{w:'mom',th:'แม่'},{w:'get',th:'ได้'},{w:'dog',th:'สุนัข'},{w:'promise',th:'สัญญา'},{w:'responsibility',th:'ความรับผิดชอบ'},{w:'feed',th:'ให้อาหาร'},{w:'walk',th:'เดิน'},{w:'love',th:'รัก'},{w:'right',th:'ถูก'},{w:'ready',th:'พร้อม'}]
      },
      {
        text: '[narrator]The [hl=ครอบครัว]family[/hl] went to the [hl=ที่พักพิง]shelter[/hl]. There were many [hl=สัตว์]animal[/hl]s [hl=ที่นั่น]there[/hl].[/narrator] [boy]"[hl=ดู]Look[/hl] at that [hl=เล็ก]small[/hl] [hl=สีน้ำตาล]brown[/hl] dog! He looks so [hl=เศร้า]sad[/hl]."[/boy] [woman]"He is very [hl=น่ารัก]cute[/hl]. I [hl=คิด]think[/hl] he [hl=ต้องการ]need[/hl]s a [hl=บ้าน]home[/hl]."[/woman] [man]"What will you [hl=เรียก]call[/hl] him?"[/man] [boy]"I will call him Buddy! [hl=มา]Come[/hl] here, Buddy! You are my [hl=เพื่อน]friend[/hl] now!"[/boy] [narrator]Buddy [hl=กระดิกหาง]wagged[/hl] his tail and [hl=เลีย]lick[/hl]ed Sam\'s [hl=หน้า]face[/hl]. It was [hl=รัก]love[/hl] at first sight.[/narrator]',
        vocab: [{w:'family',th:'ครอบครัว'},{w:'shelter',th:'ที่พักพิง'},{w:'animal',th:'สัตว์'},{w:'there',th:'ที่นั่น'},{w:'look',th:'ดู'},{w:'small',th:'เล็ก'},{w:'brown',th:'สีน้ำตาล'},{w:'sad',th:'เศร้า'},{w:'cute',th:'น่ารัก'},{w:'think',th:'คิด'},{w:'need',th:'ต้องการ'},{w:'home',th:'บ้าน'},{w:'call',th:'เรียก'},{w:'come',th:'มา'},{w:'friend',th:'เพื่อน'},{w:'face',th:'หน้า'},{w:'love',th:'รัก'}]
      },
      {
        text: '[narrator]Every [hl=เช้า]morning[/hl], Sam and Buddy went to the [hl=สวน]park[/hl] [hl=ด้วยกัน]together[/hl].[/narrator] [boy]"[hl=วิ่ง]Run[/hl], Buddy, [hl=วิ่ง]run[/hl]! [hl=จับ]Catch[/hl] the [hl=ลูกบอล]ball[/hl]!"[/boy] [narrator]Buddy was very [hl=เร็ว]fast[/hl] and always [hl=นำกลับ]brought[/hl] the ball [hl=กลับ]back[/hl].[/narrator] [boy]"[hl=เก่ง]Good[/hl] boy, Buddy! You are the [hl=ดีที่สุด]best[/hl] dog in the [hl=โลก]world[/hl]!"[/boy] [narrator]Sam [hl=เรียนรู้]learn[/hl]ed that [hl=การดูแล]caring[/hl] for [hl=คนอื่น]other[/hl]s brings the most [hl=ความสุข]happiness[/hl]. Buddy was not just a pet — he was [hl=ครอบครัว]family[/hl].[/narrator]',
        vocab: [{w:'morning',th:'เช้า'},{w:'park',th:'สวน'},{w:'together',th:'ด้วยกัน'},{w:'run',th:'วิ่ง'},{w:'catch',th:'จับ'},{w:'ball',th:'ลูกบอล'},{w:'fast',th:'เร็ว'},{w:'brought',th:'นำกลับ'},{w:'back',th:'กลับ'},{w:'good',th:'เก่ง'},{w:'best',th:'ดีที่สุด'},{w:'world',th:'โลก'},{w:'learn',th:'เรียนรู้'},{w:'caring',th:'การดูแล'},{w:'other',th:'คนอื่น'},{w:'happiness',th:'ความสุข'},{w:'family',th:'ครอบครัว'}]
      }
    ]
  },
  {
    theme: "market_day", themeIcon: "🛒", themeName: "วันไปตลาด", themeNameEn: "Market Day", level: "A2",
    sceneTheme: "city",
    chars: ['girl','woman','man'],
    pages: [
      {
        text: '[narrator]On [hl=เสาร์]Saturday[/hl], Mia and her [hl=แม่]mother[/hl] went to the [hl=ตลาด]market[/hl] to [hl=ซื้อ]buy[/hl] [hl=อาหาร]food[/hl] for the [hl=สัปดาห์]week[/hl].[/narrator] [girl]"Mom, can we [hl=ซื้อ]buy[/hl] some [hl=สตรอเบอร์รี่]strawberr[/hl]ies? They look so [hl=สด]fresh[/hl]!"[/girl] [woman]"[hl=แน่นอน]Sure[/hl]! Let me [hl=ถาม]ask[/hl] the [hl=ราคา]price[/hl] first."[/woman] [man]"[hl=สวัสดี]Hello[/hl]! These strawberries are two [hl=ดอลลาร์]dollar[/hl]s per [hl=กิโลกรัม]kilo[/hl]. Very [hl=ถูก]cheap[/hl] [hl=วันนี้]today[/hl]!"[/man] [woman]"We will [hl=เอา]take[/hl] one kilo, [hl=กรุณา]please[/hl]."[/woman]',
        vocab: [{w:'Saturday',th:'เสาร์'},{w:'mother',th:'แม่'},{w:'market',th:'ตลาด'},{w:'buy',th:'ซื้อ'},{w:'food',th:'อาหาร'},{w:'week',th:'สัปดาห์'},{w:'fresh',th:'สด'},{w:'sure',th:'แน่นอน'},{w:'ask',th:'ถาม'},{w:'price',th:'ราคา'},{w:'hello',th:'สวัสดี'},{w:'dollar',th:'ดอลลาร์'},{w:'cheap',th:'ถูก'},{w:'today',th:'วันนี้'},{w:'take',th:'เอา'},{w:'please',th:'กรุณา'}]
      },
      {
        text: '[narrator]They walked to the [hl=ร้าน]shop[/hl] that [hl=ขาย]sell[/hl]s [hl=ผัก]vegetable[/hl]s.[/narrator] [woman]"We [hl=ต้องการ]need[/hl] [hl=มันฝรั่ง]potato[/hl]es, [hl=มะเขือเทศ]tomato[/hl]es, and [hl=หัวหอม]onion[/hl]s for [hl=มื้อเย็น]dinner[/hl]."[/woman] [girl]"Can we also [hl=ซื้อ]get[/hl] some [hl=ช็อกโกแลต]chocolate[/hl]? It is my [hl=ที่ชอบ]favourite[/hl] [hl=ขนม]snack[/hl]!"[/girl] [woman]"Only if you [hl=สัญญา]promise[/hl] to eat your vegetables first!"[/woman] [girl]"I [hl=สัญญา]promise[/hl]! Thank you, Mom!"[/girl] [narrator]Mia [hl=ช่วย]help[/hl]ed her mother [hl=ถือ]carry[/hl] the [hl=ถุง]bag[/hl]s. She was a [hl=ดี]good[/hl] [hl=ลูก]daughter[/hl].[/narrator]',
        vocab: [{w:'shop',th:'ร้าน'},{w:'sell',th:'ขาย'},{w:'vegetable',th:'ผัก'},{w:'need',th:'ต้องการ'},{w:'potato',th:'มันฝรั่ง'},{w:'tomato',th:'มะเขือเทศ'},{w:'onion',th:'หัวหอม'},{w:'dinner',th:'มื้อเย็น'},{w:'get',th:'ซื้อ'},{w:'chocolate',th:'ช็อกโกแลต'},{w:'favourite',th:'ที่ชอบ'},{w:'snack',th:'ขนม'},{w:'promise',th:'สัญญา'},{w:'help',th:'ช่วย'},{w:'carry',th:'ถือ'},{w:'bag',th:'ถุง'},{w:'good',th:'ดี'},{w:'daughter',th:'ลูก'}]
      },
      {
        text: '[narrator]At [hl=บ้าน]home[/hl], they [hl=เตรียม]prepare[/hl]d a [hl=มื้ออาหาร]meal[/hl] for the whole [hl=ครอบครัว]family[/hl].[/narrator] [girl]"[hl=พ่อ]Dad[/hl], [hl=ลองชิม]taste[/hl] this [hl=ซุป]soup[/hl]! I [hl=ช่วย]help[/hl]ed Mom [hl=ทำอาหาร]cook[/hl] it!"[/girl] [man]"This is [hl=อร่อย]delicious[/hl]! You are [hl=ทั้งสอง]both[/hl] [hl=ยอดเยี่ยม]amazing[/hl] cooks!"[/man] [woman]"Mia was my [hl=ผู้ช่วย]assistant[/hl] today. She [hl=เรียนรู้]learn[/hl]ed very [hl=เร็ว]fast[/hl]!"[/woman] [narrator]The [hl=ครอบครัว]family[/hl] [hl=กิน]ate[/hl] [hl=ด้วยกัน]together[/hl] and [hl=พูดคุย]talk[/hl]ed about their [hl=วัน]day[/hl]. It was a [hl=สมบูรณ์แบบ]perfect[/hl] [hl=ตอนเย็น]evening[/hl].[/narrator]',
        vocab: [{w:'home',th:'บ้าน'},{w:'prepare',th:'เตรียม'},{w:'meal',th:'มื้ออาหาร'},{w:'family',th:'ครอบครัว'},{w:'dad',th:'พ่อ'},{w:'taste',th:'ลองชิม'},{w:'soup',th:'ซุป'},{w:'help',th:'ช่วย'},{w:'cook',th:'ทำอาหาร'},{w:'delicious',th:'อร่อย'},{w:'both',th:'ทั้งสอง'},{w:'amazing',th:'ยอดเยี่ยม'},{w:'assistant',th:'ผู้ช่วย'},{w:'learn',th:'เรียนรู้'},{w:'fast',th:'เร็ว'},{w:'ate',th:'กิน'},{w:'together',th:'ด้วยกัน'},{w:'talk',th:'พูดคุย'},{w:'day',th:'วัน'},{w:'perfect',th:'สมบูรณ์แบบ'},{w:'evening',th:'ตอนเย็น'}]
      }
    ]
  },
  {
    theme: "doctor_visit", themeIcon: "🏥", themeName: "ไปหาหมอ", themeNameEn: "Going to the Doctor", level: "A2",
    sceneTheme: "city",
    chars: ['boy','woman','doctor'],
    pages: [
      {
        text: '[narrator]Tom did not [hl=รู้สึก]feel[/hl] [hl=ดี]well[/hl] this [hl=เช้า]morning[/hl]. His [hl=ท้อง]stomach[/hl] [hl=ปวด]hurt[/hl] and he had a [hl=ไข้]fever[/hl].[/narrator] [boy]"Mom, I [hl=รู้สึก]feel[/hl] [hl=ป่วย]sick[/hl]. My [hl=หัว]head[/hl] is very [hl=ร้อน]hot[/hl]."[/boy] [woman]"Oh no! Let me [hl=ตรวจ]check[/hl] your [hl=อุณหภูมิ]temperature[/hl]... It is [hl=สูง]high[/hl]. We [hl=ต้อง]must[/hl] go to the [hl=หมอ]doctor[/hl]."[/woman] [boy]"I am [hl=กลัว]afraid[/hl] of [hl=โรงพยาบาล]hospital[/hl]s."[/boy] [woman]"Do not [hl=กังวล]worry[/hl], I will be [hl=กับ]with[/hl] you."[/woman]',
        vocab: [{w:'feel',th:'รู้สึก'},{w:'well',th:'ดี'},{w:'morning',th:'เช้า'},{w:'stomach',th:'ท้อง'},{w:'hurt',th:'ปวด'},{w:'fever',th:'ไข้'},{w:'sick',th:'ป่วย'},{w:'head',th:'หัว'},{w:'hot',th:'ร้อน'},{w:'check',th:'ตรวจ'},{w:'temperature',th:'อุณหภูมิ'},{w:'high',th:'สูง'},{w:'must',th:'ต้อง'},{w:'doctor',th:'หมอ'},{w:'afraid',th:'กลัว'},{w:'hospital',th:'โรงพยาบาล'},{w:'worry',th:'กังวล'},{w:'with',th:'กับ'}]
      },
      {
        text: '[narrator]At the [hl=คลินิก]clinic[/hl], the [hl=หมอ]doctor[/hl] [hl=ตรวจ]examine[/hl]d Tom [hl=อย่างระมัดระวัง]carefully[/hl].[/narrator] [doctor]"[hl=เปิด]Open[/hl] your [hl=ปาก]mouth[/hl] and say ahhh. Now let me [hl=ฟัง]listen[/hl] to your [hl=หัวใจ]heart[/hl]."[/doctor] [boy]"Is it [hl=ร้ายแรง]serious[/hl], doctor?"[/boy] [doctor]"No, do not [hl=กังวล]worry[/hl]! You just have a [hl=เล็กน้อย]small[/hl] [hl=หวัด]cold[/hl]. You need to [hl=พักผ่อน]rest[/hl], [hl=ดื่ม]drink[/hl] lots of [hl=น้ำ]water[/hl], and take this [hl=ยา]medicine[/hl]."[/doctor] [woman]"[hl=ขอบคุณ]Thank[/hl] you, doctor."[/woman]',
        vocab: [{w:'clinic',th:'คลินิก'},{w:'doctor',th:'หมอ'},{w:'examine',th:'ตรวจ'},{w:'carefully',th:'อย่างระมัดระวัง'},{w:'open',th:'เปิด'},{w:'mouth',th:'ปาก'},{w:'listen',th:'ฟัง'},{w:'heart',th:'หัวใจ'},{w:'serious',th:'ร้ายแรง'},{w:'worry',th:'กังวล'},{w:'small',th:'เล็กน้อย'},{w:'cold',th:'หวัด'},{w:'rest',th:'พักผ่อน'},{w:'drink',th:'ดื่ม'},{w:'water',th:'น้ำ'},{w:'medicine',th:'ยา'},{w:'thank',th:'ขอบคุณ'}]
      },
      {
        text: '[narrator]After a few [hl=วัน]day[/hl]s, Tom felt much [hl=ดีขึ้น]better[/hl].[/narrator] [boy]"I feel [hl=แข็งแรง]strong[/hl] again! Can I go [hl=ข้างนอก]outside[/hl] and [hl=เล่น]play[/hl]?"[/boy] [woman]"Yes, but [hl=จำไว้]remember[/hl] to [hl=ล้าง]wash[/hl] your [hl=มือ]hand[/hl]s and eat [hl=อาหารสุขภาพ]healthy[/hl] [hl=อาหาร]food[/hl]."[/woman] [boy]"I will! I do not want to be [hl=ป่วย]sick[/hl] again."[/boy] [narrator]Tom [hl=เรียนรู้]learn[/hl]ed that [hl=สุขภาพ]health[/hl] is very [hl=สำคัญ]important[/hl]. He started [hl=กิน]eat[/hl]ing more [hl=ผลไม้]fruit[/hl] and [hl=ออกกำลัง]exercise[/hl] every day.[/narrator]',
        vocab: [{w:'day',th:'วัน'},{w:'better',th:'ดีขึ้น'},{w:'strong',th:'แข็งแรง'},{w:'outside',th:'ข้างนอก'},{w:'play',th:'เล่น'},{w:'remember',th:'จำไว้'},{w:'wash',th:'ล้าง'},{w:'hand',th:'มือ'},{w:'healthy',th:'อาหารสุขภาพ'},{w:'food',th:'อาหาร'},{w:'sick',th:'ป่วย'},{w:'learn',th:'เรียนรู้'},{w:'health',th:'สุขภาพ'},{w:'important',th:'สำคัญ'},{w:'eat',th:'กิน'},{w:'fruit',th:'ผลไม้'},{w:'exercise',th:'ออกกำลัง'}]
      }
    ]
  },
  {
    theme: "magic_garden", themeIcon: "🌺", themeName: "สวนวิเศษ", themeNameEn: "The Magic Garden", level: "A2",
    sceneTheme: "forest",
    chars: ['girl','old','animal'],
    pages: [
      {
        text: '[narrator]Behind the [hl=เก่า]old[/hl] [hl=บ้าน]house[/hl], there was a [hl=ลับ]secret[/hl] [hl=สวน]garden[/hl]. One [hl=วัน]day[/hl], a [hl=เด็กหญิง]girl[/hl] named Rose [hl=ค้นพบ]discover[/hl]ed it.[/narrator] [girl]"Oh! What a [hl=สวยงาม]beautiful[/hl] [hl=สถานที่]place[/hl]! I have [hl=ไม่เคย]never[/hl] [hl=เห็น]seen[/hl] [hl=ดอกไม้]flower[/hl]s like these [hl=ก่อน]before[/hl]!"[/girl] [narrator]A [hl=ฉลาด]wise[/hl] old [hl=เต่า]turtle[/hl] [hl=ปรากฏตัว]appear[/hl]ed from behind a [hl=พุ่มไม้]bush[/hl].[/narrator] [old]"Welcome, [hl=เด็ก]child[/hl]. This garden is [hl=วิเศษ]magic[/hl]. Every [hl=ต้นไม้]plant[/hl] here can [hl=พูด]talk[/hl]."[/old]',
        vocab: [{w:'old',th:'เก่า'},{w:'house',th:'บ้าน'},{w:'secret',th:'ลับ'},{w:'garden',th:'สวน'},{w:'day',th:'วัน'},{w:'girl',th:'เด็กหญิง'},{w:'discover',th:'ค้นพบ'},{w:'beautiful',th:'สวยงาม'},{w:'place',th:'สถานที่'},{w:'never',th:'ไม่เคย'},{w:'seen',th:'เห็น'},{w:'flower',th:'ดอกไม้'},{w:'before',th:'ก่อน'},{w:'wise',th:'ฉลาด'},{w:'appear',th:'ปรากฏตัว'},{w:'child',th:'เด็ก'},{w:'magic',th:'วิเศษ'},{w:'plant',th:'ต้นไม้'},{w:'talk',th:'พูด'}]
      },
      {
        text: '[girl]"The plants can [hl=พูด]talk[/hl]?! That is [hl=เหลือเชื่อ]amazing[/hl]!"[/girl] [animal]"Of course we can! I am Rosie the [hl=กุหลาบ]Rose[/hl]. I can [hl=ร้องเพลง]sing[/hl] too!"[/animal] [narrator]The [hl=ดอกไม้]flower[/hl] began to [hl=ร้องเพลง]sing[/hl] a [hl=สวยงาม]beautiful[/hl] [hl=เพลง]song[/hl]. [hl=ผีเสื้อ]Butterfl[/hl]ies came and [hl=เต้นรำ]dance[/hl]d in the [hl=อากาศ]air[/hl].[/narrator] [old]"If you [hl=ดูแล]care[/hl] for this garden, it will [hl=ดูแล]care[/hl] for you. Every [hl=สิ่งมีชีวิต]living[/hl] thing [hl=ต้องการ]need[/hl]s [hl=ความรัก]love[/hl] and [hl=น้ำ]water[/hl]."[/old] [girl]"I will come [hl=ทุกวัน]every day[/hl] to [hl=ดูแล]care[/hl] for you all!"[/girl]',
        vocab: [{w:'talk',th:'พูด'},{w:'amazing',th:'เหลือเชื่อ'},{w:'rose',th:'กุหลาบ'},{w:'sing',th:'ร้องเพลง'},{w:'flower',th:'ดอกไม้'},{w:'song',th:'เพลง'},{w:'butterfly',th:'ผีเสื้อ'},{w:'dance',th:'เต้นรำ'},{w:'air',th:'อากาศ'},{w:'care',th:'ดูแล'},{w:'living',th:'สิ่งมีชีวิต'},{w:'need',th:'ต้องการ'},{w:'love',th:'ความรัก'},{w:'water',th:'น้ำ'}]
      },
      {
        text: '[narrator]Rose came to the [hl=สวน]garden[/hl] every day. She gave [hl=น้ำ]water[/hl] to the [hl=ต้นไม้]plant[/hl]s and [hl=พูดคุย]talk[/hl]ed to them.[/narrator] [animal]"[hl=ขอบคุณ]Thank[/hl] you, Rose! [hl=เพราะ]Because[/hl] of you, we [hl=เติบโต]grow[/hl] [hl=แข็งแรง]strong[/hl] and [hl=สูง]tall[/hl]!"[/animal] [old]"You have a [hl=ใจ]heart[/hl] of [hl=ทอง]gold[/hl], child. The garden has a [hl=ของขวัญ]gift[/hl] for you."[/old] [narrator]A [hl=ต้นไม้]tree[/hl] [hl=ให้]gave[/hl] Rose a [hl=เมล็ด]seed[/hl].[/narrator] [old]"[hl=ปลูก]Plant[/hl] this [hl=ที่ไหนก็ได้]anywhere[/hl], and a new [hl=สวน]garden[/hl] will [hl=เติบโต]grow[/hl]. [hl=แบ่งปัน]Share[/hl] the [hl=ความมหัศจรรย์]magic[/hl] with the [hl=โลก]world[/hl]."[/old]',
        vocab: [{w:'garden',th:'สวน'},{w:'water',th:'น้ำ'},{w:'plant',th:'ต้นไม้'},{w:'talk',th:'พูดคุย'},{w:'thank',th:'ขอบคุณ'},{w:'because',th:'เพราะ'},{w:'grow',th:'เติบโต'},{w:'strong',th:'แข็งแรง'},{w:'tall',th:'สูง'},{w:'heart',th:'ใจ'},{w:'gold',th:'ทอง'},{w:'gift',th:'ของขวัญ'},{w:'tree',th:'ต้นไม้'},{w:'gave',th:'ให้'},{w:'seed',th:'เมล็ด'},{w:'anywhere',th:'ที่ไหนก็ได้'},{w:'share',th:'แบ่งปัน'},{w:'magic',th:'ความมหัศจรรย์'},{w:'world',th:'โลก'}]
      }
    ]
  },
  {
    theme: "sports_day", themeIcon: "⚽", themeName: "วันกีฬา", themeNameEn: "Sports Day", level: "B1",
    sceneTheme: "forest",
    chars: ['boy','girl','man'],
    pages: [
      {
        text: '[narrator]The [hl=โรงเรียน]school[/hl] [hl=ประกาศ]announce[/hl]d a [hl=กีฬา]sport[/hl]s [hl=วัน]day[/hl] [hl=การแข่งขัน]competition[/hl]. Every [hl=นักเรียน]student[/hl] could [hl=เข้าร่วม]join[/hl] a [hl=ทีม]team[/hl].[/narrator] [boy]"I want to [hl=แข่งขัน]compete[/hl] in the [hl=วิ่ง]running[/hl] [hl=การแข่ง]race[/hl]! I have been [hl=ฝึก]train[/hl]ing every [hl=เช้า]morning[/hl]."[/boy] [girl]"I will do the [hl=กระโดด]jump[/hl]ing [hl=เหตุการณ์]event[/hl]. My [hl=โค้ช]coach[/hl] says I have real [hl=พรสวรรค์]talent[/hl]."[/girl] [man]"[hl=จำไว้]Remember[/hl], it is not just about [hl=ชนะ]win[/hl]ning. The most [hl=สำคัญ]important[/hl] thing is to [hl=พยายาม]try[/hl] your [hl=ดีที่สุด]best[/hl]."[/man]',
        vocab: [{w:'school',th:'โรงเรียน'},{w:'announce',th:'ประกาศ'},{w:'sport',th:'กีฬา'},{w:'day',th:'วัน'},{w:'competition',th:'การแข่งขัน'},{w:'student',th:'นักเรียน'},{w:'join',th:'เข้าร่วม'},{w:'team',th:'ทีม'},{w:'compete',th:'แข่งขัน'},{w:'running',th:'วิ่ง'},{w:'race',th:'การแข่ง'},{w:'train',th:'ฝึก'},{w:'morning',th:'เช้า'},{w:'jump',th:'กระโดด'},{w:'event',th:'เหตุการณ์'},{w:'coach',th:'โค้ช'},{w:'talent',th:'พรสวรรค์'},{w:'remember',th:'จำไว้'},{w:'win',th:'ชนะ'},{w:'important',th:'สำคัญ'},{w:'try',th:'พยายาม'},{w:'best',th:'ดีที่สุด'}]
      },
      {
        text: '[narrator]The [hl=วัน]day[/hl] of the [hl=การแข่งขัน]competition[/hl] came. The [hl=อากาศ]weather[/hl] was [hl=สมบูรณ์แบบ]perfect[/hl].[/narrator] [narrator]Jake ran as [hl=เร็ว]fast[/hl] as he could. He was in second [hl=ตำแหน่ง]place[/hl]![/narrator] [boy]"I [hl=ต้อง]must[/hl] run [hl=เร็วกว่า]faster[/hl]! I can do this!"[/boy] [narrator]He pushed [hl=ข้างหน้า]forward[/hl] with all his [hl=พลัง]energy[/hl] and [hl=ข้าม]cross[/hl]ed the [hl=เส้นชัย]finish[/hl] line — in first place![/narrator] [girl]"You did it, Jake! You [hl=ชนะ]won[/hl] the [hl=เหรียญ]medal[/hl]!"[/girl] [boy]"I [hl=ไม่]cannot[/hl] [hl=เชื่อ]believe[/hl] it! All that [hl=การฝึก]practice[/hl] [hl=ช่วย]help[/hl]ed!"[/boy]',
        vocab: [{w:'day',th:'วัน'},{w:'competition',th:'การแข่งขัน'},{w:'weather',th:'อากาศ'},{w:'perfect',th:'สมบูรณ์แบบ'},{w:'fast',th:'เร็ว'},{w:'place',th:'ตำแหน่ง'},{w:'must',th:'ต้อง'},{w:'faster',th:'เร็วกว่า'},{w:'forward',th:'ข้างหน้า'},{w:'energy',th:'พลัง'},{w:'cross',th:'ข้าม'},{w:'finish',th:'เส้นชัย'},{w:'won',th:'ชนะ'},{w:'medal',th:'เหรียญ'},{w:'cannot',th:'ไม่'},{w:'believe',th:'เชื่อ'},{w:'practice',th:'การฝึก'},{w:'help',th:'ช่วย'}]
      },
      {
        text: '[narrator]The [hl=พิธี]ceremony[/hl] was [hl=สุดท้าย]final[/hl]ly here.[/narrator] [man]"I am so [hl=ภูมิใจ]proud[/hl] of all of you. Every [hl=นักกีฬา]athlete[/hl] [hl=แสดง]show[/hl]ed great [hl=จิตวิญญาณ]spirit[/hl] today."[/man] [girl]"Even though I did not [hl=ชนะ]win[/hl], I [hl=สนุก]enjoy[/hl]ed every [hl=ช่วงเวลา]moment[/hl]."[/girl] [boy]"That is what [hl=กีฬา]sport[/hl] is about — [hl=มิตรภาพ]friendship[/hl] and [hl=ความสนุก]fun[/hl]!"[/boy] [narrator]They all [hl=เฉลิมฉลอง]celebrate[/hl]d [hl=ด้วยกัน]together[/hl], [hl=ผู้ชนะ]winner[/hl]s and [hl=ผู้เข้าร่วม]participant[/hl]s alike. The [hl=จริง]true[/hl] [hl=รางวัล]prize[/hl] was the [hl=ทรงจำ]memor[/hl]ies they made.[/narrator]',
        vocab: [{w:'ceremony',th:'พิธี'},{w:'finally',th:'สุดท้าย'},{w:'proud',th:'ภูมิใจ'},{w:'athlete',th:'นักกีฬา'},{w:'show',th:'แสดง'},{w:'spirit',th:'จิตวิญญาณ'},{w:'win',th:'ชนะ'},{w:'enjoy',th:'สนุก'},{w:'moment',th:'ช่วงเวลา'},{w:'sport',th:'กีฬา'},{w:'friendship',th:'มิตรภาพ'},{w:'fun',th:'ความสนุก'},{w:'celebrate',th:'เฉลิมฉลอง'},{w:'together',th:'ด้วยกัน'},{w:'winner',th:'ผู้ชนะ'},{w:'true',th:'จริง'},{w:'prize',th:'รางวัล'},{w:'memory',th:'ทรงจำ'}]
      }
    ]
  },
  {
    theme: "robot_friend", themeIcon: "🤖", themeName: "เพื่อนหุ่นยนต์", themeNameEn: "Robot Friend", level: "B1",
    sceneTheme: "time",
    chars: ['boy','robot','teacher'],
    pages: [
      {
        text: '[narrator]In the year 2050, every [hl=เด็ก]child[/hl] had a [hl=หุ่นยนต์]robot[/hl] [hl=ผู้ช่วย]assistant[/hl]. Alex got his first robot on his [hl=วันเกิด]birthday[/hl].[/narrator] [boy]"Hello, robot! What is your [hl=ชื่อ]name[/hl]?"[/boy] [robot]"My [hl=ชื่อ]name[/hl] is Zeta. I am [hl=โปรแกรม]program[/hl]med to [hl=ช่วย]help[/hl] you [hl=เรียนรู้]learn[/hl] and [hl=เติบโต]grow[/hl]. What would you like to [hl=ศึกษา]study[/hl]?"[/boy] [boy]"Can you [hl=สอน]teach[/hl] me about [hl=อวกาศ]space[/hl] and the [hl=ดาว]star[/hl]s?"[/boy] [robot]"[hl=แน่นอน]Certainly[/hl]! Let us [hl=เริ่ม]begin[/hl] our [hl=การเดินทาง]journey[/hl] through the [hl=จักรวาล]universe[/hl]."[/robot]',
        vocab: [{w:'child',th:'เด็ก'},{w:'robot',th:'หุ่นยนต์'},{w:'assistant',th:'ผู้ช่วย'},{w:'birthday',th:'วันเกิด'},{w:'name',th:'ชื่อ'},{w:'program',th:'โปรแกรม'},{w:'help',th:'ช่วย'},{w:'learn',th:'เรียนรู้'},{w:'grow',th:'เติบโต'},{w:'study',th:'ศึกษา'},{w:'teach',th:'สอน'},{w:'space',th:'อวกาศ'},{w:'star',th:'ดาว'},{w:'certainly',th:'แน่นอน'},{w:'begin',th:'เริ่ม'},{w:'journey',th:'การเดินทาง'},{w:'universe',th:'จักรวาล'}]
      },
      {
        text: '[narrator]Zeta [hl=สร้าง]create[/hl]d a [hl=เสมือนจริง]virtual[/hl] [hl=ห้อง]room[/hl] that looked like [hl=อวกาศ]space[/hl].[/narrator] [robot]"This is the [hl=ดวงอาทิตย์]Sun[/hl]. It [hl=ให้]give[/hl]s us [hl=แสง]light[/hl] and [hl=พลังงาน]energy[/hl]. Without it, there would be no [hl=สิ่งมีชีวิต]life[/hl] on [hl=โลก]Earth[/hl]."[/robot] [boy]"[hl=น่าทึ่ง]Amazing[/hl]! How [hl=ไกล]far[/hl] [hl=อยู่]away[/hl] is it?"[/boy] [robot]"About 150 [hl=ล้าน]million[/hl] [hl=กิโลเมตร]kilometre[/hl]s. [hl=แสง]Light[/hl] takes eight [hl=นาที]minute[/hl]s to [hl=เดินทาง]travel[/hl] from there to here."[/robot] [boy]"The [hl=จักรวาล]universe[/hl] is so [hl=ใหญ่]big[/hl]! I want to [hl=เรียนรู้]learn[/hl] [hl=ทุกอย่าง]everything[/hl]!"[/boy]',
        vocab: [{w:'create',th:'สร้าง'},{w:'virtual',th:'เสมือนจริง'},{w:'room',th:'ห้อง'},{w:'space',th:'อวกาศ'},{w:'sun',th:'ดวงอาทิตย์'},{w:'give',th:'ให้'},{w:'light',th:'แสง'},{w:'energy',th:'พลังงาน'},{w:'life',th:'สิ่งมีชีวิต'},{w:'earth',th:'โลก'},{w:'amazing',th:'น่าทึ่ง'},{w:'far',th:'ไกล'},{w:'away',th:'อยู่'},{w:'million',th:'ล้าน'},{w:'minute',th:'นาที'},{w:'travel',th:'เดินทาง'},{w:'universe',th:'จักรวาล'},{w:'big',th:'ใหญ่'},{w:'learn',th:'เรียนรู้'},{w:'everything',th:'ทุกอย่าง'}]
      },
      {
        text: '[narrator]One day at [hl=โรงเรียน]school[/hl], the [hl=ครู]teacher[/hl] asked a [hl=ยาก]difficult[/hl] [hl=คำถาม]question[/hl].[/narrator] [teacher]"Who can [hl=อธิบาย]explain[/hl] how [hl=แรงโน้มถ่วง]gravity[/hl] works?"[/teacher] [narrator]No one [hl=ยกมือ]raised[/hl] their hand. But Alex [hl=ยืน]stood[/hl] up.[/narrator] [boy]"Gravity is the [hl=แรง]force[/hl] that [hl=ดึง]pull[/hl]s [hl=วัตถุ]object[/hl]s toward each other. The [hl=โลก]Earth[/hl]\'s gravity keeps us on the [hl=พื้นดิน]ground[/hl]."[/boy] [teacher]"[hl=ยอดเยี่ยม]Excellent[/hl], Alex! Where did you [hl=เรียนรู้]learn[/hl] that?"[/teacher] [boy]"My [hl=เพื่อน]friend[/hl] Zeta [hl=สอน]taught[/hl] me. But I [hl=เข้าใจ]understand[/hl] now that the best [hl=ครู]teacher[/hl] is [hl=ความอยากรู้]curiosity[/hl] itself."[/boy]',
        vocab: [{w:'school',th:'โรงเรียน'},{w:'teacher',th:'ครู'},{w:'difficult',th:'ยาก'},{w:'question',th:'คำถาม'},{w:'explain',th:'อธิบาย'},{w:'gravity',th:'แรงโน้มถ่วง'},{w:'stood',th:'ยืน'},{w:'force',th:'แรง'},{w:'pull',th:'ดึง'},{w:'object',th:'วัตถุ'},{w:'earth',th:'โลก'},{w:'ground',th:'พื้นดิน'},{w:'excellent',th:'ยอดเยี่ยม'},{w:'learn',th:'เรียนรู้'},{w:'friend',th:'เพื่อน'},{w:'taught',th:'สอน'},{w:'understand',th:'เข้าใจ'},{w:'teacher',th:'ครู'},{w:'curiosity',th:'ความอยากรู้'}]
      }
    ]
  },
  {
    theme: "world_travel", themeIcon: "✈️", themeName: "เที่ยวรอบโลก", themeNameEn: "Around the World", level: "B1",
    sceneTheme: "space",
    chars: ['girl','man','woman'],
    pages: [
      {
        text: '[narrator]The [hl=ครอบครัว]family[/hl] was going on their first [hl=วันหยุด]holiday[/hl] [hl=ต่างประเทศ]abroad[/hl]. They would [hl=เดินทาง]travel[/hl] to three [hl=ประเทศ]countr[/hl]ies in two [hl=สัปดาห์]week[/hl]s.[/narrator] [girl]"I am so [hl=ตื่นเต้น]excited[/hl]! I have my [hl=หนังสือเดินทาง]passport[/hl] and my [hl=กระเป๋า]suitcase[/hl] is packed!"[/girl] [man]"Did you [hl=จำ]remember[/hl] your [hl=ตั๋ว]ticket[/hl] and [hl=แผนที่]map[/hl]?"[/man] [girl]"Yes, [hl=พ่อ]Dad[/hl]! And I also [hl=นำ]brought[/hl] my [hl=กล้อง]camera[/hl] to take [hl=ภาพถ่าย]photo[/hl]s!"[/girl] [woman]"Let us go to the [hl=สนามบิน]airport[/hl]. Our [hl=เที่ยวบิน]flight[/hl] [hl=ออก]leave[/hl]s in two [hl=ชั่วโมง]hour[/hl]s."[/woman]',
        vocab: [{w:'family',th:'ครอบครัว'},{w:'holiday',th:'วันหยุด'},{w:'abroad',th:'ต่างประเทศ'},{w:'travel',th:'เดินทาง'},{w:'country',th:'ประเทศ'},{w:'week',th:'สัปดาห์'},{w:'excited',th:'ตื่นเต้น'},{w:'passport',th:'หนังสือเดินทาง'},{w:'suitcase',th:'กระเป๋า'},{w:'remember',th:'จำ'},{w:'ticket',th:'ตั๋ว'},{w:'map',th:'แผนที่'},{w:'dad',th:'พ่อ'},{w:'brought',th:'นำ'},{w:'camera',th:'กล้อง'},{w:'photo',th:'ภาพถ่าย'},{w:'airport',th:'สนามบิน'},{w:'flight',th:'เที่ยวบิน'},{w:'leave',th:'ออก'},{w:'hour',th:'ชั่วโมง'}]
      },
      {
        text: '[narrator]They [hl=เยี่ยมชม]visit[/hl]ed [hl=ญี่ปุ่น]Japan[/hl] first. The [hl=วัฒนธรรม]culture[/hl] was [hl=น่าสนใจ]fascinating[/hl].[/narrator] [girl]"The [hl=อาหาร]food[/hl] here is [hl=อร่อย]delicious[/hl]! I [hl=ชอบ]love[/hl] sushi!"[/girl] [man]"And the [hl=ผู้คน]people[/hl] are so [hl=สุภาพ]polite[/hl] and [hl=เป็นมิตร]friendly[/hl]."[/man] [woman]"Let us [hl=เยี่ยมชม]visit[/hl] the [hl=วัด]temple[/hl]. It is over 500 [hl=ปี]year[/hl]s [hl=เก่า]old[/hl]!"[/woman] [girl]"[hl=การเดินทาง]Travel[/hl]ling [hl=สอน]teach[/hl]es you so much more than any [hl=หนังสือ]book[/hl]. Every [hl=ประเทศ]country[/hl] has its own [hl=เรื่องราว]story[/hl]."[/girl]',
        vocab: [{w:'visit',th:'เยี่ยมชม'},{w:'culture',th:'วัฒนธรรม'},{w:'fascinating',th:'น่าสนใจ'},{w:'food',th:'อาหาร'},{w:'delicious',th:'อร่อย'},{w:'love',th:'ชอบ'},{w:'people',th:'ผู้คน'},{w:'polite',th:'สุภาพ'},{w:'friendly',th:'เป็นมิตร'},{w:'temple',th:'วัด'},{w:'year',th:'ปี'},{w:'old',th:'เก่า'},{w:'travel',th:'การเดินทาง'},{w:'teach',th:'สอน'},{w:'book',th:'หนังสือ'},{w:'country',th:'ประเทศ'},{w:'story',th:'เรื่องราว'}]
      },
      {
        text: '[narrator]On the [hl=เที่ยวบิน]flight[/hl] home, the family [hl=คุย]talk[/hl]ed about their [hl=ที่ชอบ]favourite[/hl] [hl=ความทรงจำ]memor[/hl]ies.[/narrator] [man]"I loved the [hl=ภูเขา]mountain[/hl]s in [hl=สวิตเซอร์แลนด์]Switzerland[/hl]. The [hl=วิว]view[/hl] was [hl=น่าทึ่ง]breathtaking[/hl]."[/man] [woman]"For me, it was the [hl=ชายหาด]beach[/hl] in Greece. The [hl=น้ำ]water[/hl] was so [hl=สีน้ำเงิน]blue[/hl]!"[/woman] [girl]"I [hl=เรียนรู้]learn[/hl]ed that the [hl=โลก]world[/hl] is full of [hl=ความงาม]beauty[/hl] and [hl=ความใจดี]kindness[/hl]. I [hl=ไม่อยาก]cannot wait[/hl] for our next [hl=การผจญภัย]adventure[/hl]!"[/girl] [narrator]And so, the family [hl=วางแผน]plan[/hl]ned their next [hl=การเดินทาง]trip[/hl] before they even [hl=ถึง]arrive[/hl]d [hl=บ้าน]home[/hl].[/narrator]',
        vocab: [{w:'flight',th:'เที่ยวบิน'},{w:'talk',th:'คุย'},{w:'favourite',th:'ที่ชอบ'},{w:'memory',th:'ความทรงจำ'},{w:'mountain',th:'ภูเขา'},{w:'view',th:'วิว'},{w:'breathtaking',th:'น่าทึ่ง'},{w:'beach',th:'ชายหาด'},{w:'water',th:'น้ำ'},{w:'blue',th:'สีน้ำเงิน'},{w:'learn',th:'เรียนรู้'},{w:'world',th:'โลก'},{w:'beauty',th:'ความงาม'},{w:'kindness',th:'ความใจดี'},{w:'adventure',th:'การผจญภัย'},{w:'plan',th:'วางแผน'},{w:'trip',th:'การเดินทาง'},{w:'arrive',th:'ถึง'},{w:'home',th:'บ้าน'}]
      }
    ]
  },
];

// Combine all stories
const ALL_STORIES = [...STORIES, ...GENERATED_STORIES];

// Count total vocab covered
function getStoryCoverage() {
  const covered = new Set();
  ALL_STORIES.forEach(s => s.pages.forEach(p => p.vocab.forEach(v => covered.add(v.w.toLowerCase()))));
  return covered;
}
