/* ==========================================================================
   SITE CONTENT — Ginger Mesias
   Edit this one file to change the words, projects, videos, tools and testimonials.
   Anything marked  sample: true  shows a small "SAMPLE" tag on the site.
   Replace it with your real work, then delete the  sample: true  line.
   ========================================================================== */

window.SITE = {
  name: "Ginger Mesias",
  initials: "GM",

  // Hero headline: one short phrase per line
  role: ["Marketer &", "Engineer"],

  availability: "Available for remote work",
  intro:
    "Digital marketing virtual assistant with 5+ years in content, social media and customer support, and a Computer Engineering degree behind the websites, funnels, code and circuits I build.",
  quote: "I listen first, then build what actually fits the client.",

  // Your photo for the hero. Put the file in /assets and write its path, e.g. "assets/me.jpg"
  photo: "assets/ginger.webp",

  // Your resume (PDF in /assets). Every "View resume" button opens this file. Leave "" to hide the buttons.
  resume: "assets/Ginger-Mesias-Resume.pdf",

  // Shown in the contact section. Leave "" to hide.
  email: "gingermesias0827@gmail.com",
  location: "Davao City, Philippines",

  // Social links. icon: email, linkedin, facebook, onlinejobs, tiktok or whatsapp.
  // handle is the small text under the name in the contact section. Leave a url "" to hide that link.
  socials: [
    { label: "Email", icon: "email", url: "mailto:gingermesias0827@gmail.com", handle: "gingermesias0827@gmail.com" },
    { label: "LinkedIn", icon: "linkedin", url: "https://www.linkedin.com/in/ginger-mesias-234562322", handle: "in/ginger-mesias" },
    { label: "Facebook", icon: "facebook", url: "https://www.facebook.com/ginger.mesias.16", handle: "ginger.mesias.16" },
    { label: "OnlineJobs.ph", icon: "onlinejobs", url: "https://www.onlinejobs.ph/jobseekers/info/3812888", handle: "Jobseeker profile" },
    { label: "TikTok", icon: "tiktok", url: "https://www.tiktok.com/@agerval", handle: "@agerval" },
    { label: "WhatsApp", icon: "whatsapp", url: "https://wa.me/639192908335", handle: "0919 290 8335" }
  ],

  // Hero numbers
  yearsExperience: "5+",

  // Set to false once every sample is replaced
  showSampleBadges: true,

  /* ---------- TOOLS (scrolls left to right) — from the CV ---------- */
  tools: [
    "Google Workspace", "Microsoft 365", "GoHighLevel", "ClickFunnels", "ActiveCampaign",
    "Kajabi", "Zendesk", "Flex", "Stripe", "Skipjack", "Slack", "Sprout Social",
    "Basecamp", "Monday.com", "Calendly", "Paperbell", "Hootsuite",
    "Pexels", "iStock", "Linktree", "unDraw", "Vimeo", "VEED", "CapCut", "Canva",
    "PBNify", "Semrush", "Later", "Clipchamp", "OpusClip", "Loom", "Zoom",
    "YouTube Studio", "TikTok Business Suite",
    "Gemini", "Sora", "ChatGPT", "Visual Studio", "Trae", "Eagle", "Tinkercad",
    "AutoCAD", "PyCharm", "Python", "CircuitLab", "EveryCircuit", "ManyChat", "Fathom"
  ],

  /* ---------- SERVICES ---------- */
  services: [
    {
      icon: "web",
      title: "Websites & Funnels",
      text: "Landing pages, funnels and course sites built in GoHighLevel, ClickFunnels and Kajabi, with payments and booking connected.",
      items: ["Websites", "Funnels", "SEO", "Stripe & Calendly"]
    },
    {
      icon: "content",
      title: "Content & Social Media",
      text: "Short-form videos, graphics and content calendars that keep a brand posting consistently and on message.",
      items: ["Short-form video", "Graphic design", "Copywriting", "Scheduling"]
    },
    {
      icon: "mail",
      title: "Email & Client Support",
      text: "Email campaigns and newsletters people open, plus chat and email support that keeps customers happy.",
      items: ["Newsletters", "Email marketing", "Chat support", "Client interviews"]
    },
    {
      icon: "chip",
      title: "Code & Engineering",
      text: "Computer Engineering training put to work: Python scripts, CAD models, logic circuits and circuit board designs.",
      items: ["Python", "CAD", "Logic circuits", "PCB design"]
    }
  ],

  /* ---------- PROJECT CATEGORIES (filter tabs, in this order) ---------- */
  categories: [
    { key: "websites", label: "Websites" },
    { key: "newsletters", label: "Newsletters" },
    { key: "videos", label: "Short-form video" },
    { key: "funnels", label: "Funnels" },
    { key: "interviews", label: "Client interviews" },
    { key: "code", label: "Coding & programming" },
    { key: "hardware", label: "Hardware & software" },
    { key: "cad", label: "CAD" },
    { key: "logic", label: "Logic circuits" },
    { key: "pcb", label: "PCB design" }
  ],

  /* ---------- PROJECTS ----------
     category: one of the keys above
     image:    optional screenshot, e.g. "assets/projects/site.jpg" (leave "" to use the drawn artwork)
     link:     optional live link or file (leave "" to hide the button)  */
  projects: [
    {
      category: "websites",
      title: "Service business website",
      year: "2025",
      summary: "A mobile-first site with service pages, reviews and an online booking form.",
      details:
        "Planned the pages around the questions customers ask before they book, wrote the copy, designed the graphics in Canva and built the site in GoHighLevel with Calendly booking.",
      tools: ["GoHighLevel", "Canva", "Calendly"],
      image: "assets/Screenshot 2026-12-04 002311.png",
      link: ""
    },
    {
      category: "newsletters",
      title: "Email newsletter template",
      year: "2025",
      summary: "A reusable email layout for customer outreach, aimed at people who engaged on the website.",
      details:
        "Designed the template, wrote the first issues and set up the audience segment and automation so each issue reaches the right list.",
      tools: ["ActiveCampaign", "Canva"],
      image: "assets/LinkedIn Newsletter Social Graphics.png",
      link: ""
    },
    {
      category: "videos",
      title: "Short-form video series",
      year: "2026",
      summary: "Vertical clips cut from long-form sessions, with captions and a strong hook in the first seconds.",
      details:
        "Pulled the strongest moments from recorded sessions, reframed them to 9:16, added captions and titles, and exported versions for Reels, TikTok and YouTube Shorts.",
      tools: ["CapCut", "OpusClip", "Clipchamp"],
      image: "assets/Title (1).png",
      link: ""
    },
    {
      category: "funnels",
      title: "Lead magnet funnel",
      year: "2025",
      summary: "Opt-in page, thank-you page and a follow-up email sequence connected to the CRM.",
      details:
        "Mapped the funnel from first click to booked call, built each page, connected the form to the CRM and payments, and wrote the follow-up emails.",
      tools: ["ClickFunnels", "GoHighLevel", "Stripe"],
      image: "assets/Screenshot 2026-12-04 003132.png",
      link: ""
    },
    {
      category: "interviews",
      title: "Client interview series",
      year: "2026",
      summary: "Recorded interviews turned into testimonials, short clips and case-study notes.",
      details:
        "Scheduled and ran the interviews, recorded them, then turned the best answers into quotes, short videos and written summaries.",
      tools: ["Zoom", "Calendly", "Loom"],
      image: "",
      link: ""
    },
    {
      category: "code",
      title: "Python automation scripts",
      year: "2026",
      summary: "Scripts that clean messy spreadsheet exports and produce a tidy summary file.",
      details:
        "Wrote Python scripts that merge exports, fix formatting and flag missing values, so a manual weekly task runs in seconds.",
      tools: ["Python", "PyCharm", "Trae"],
      image: "assets/Prog code 1st day.png",
      link: ""
    },
    {
      category: "hardware",
      title: "Microcontroller project",
      year: "2024",
      summary: "A small circuit with a microcontroller, simulated first and then programmed.",
      details:
        "Designed and tested the circuit in a simulator, wrote the program, and documented the wiring and parts list.",
      tools: ["Tinkercad", "Visual Studio"],
      image: "assets/1.jpg",
      link: ""
    },
    {
      category: "cad",
      title: "Technical drawing set",
      year: "2024",
      summary: "2D drawings and a 3D model with dimensions, ready for review or printing.",
      details:
        "Drafted the plans in AutoCAD with full dimensions, then modelled the part in 3D to check fit and proportions.",
      tools: ["AutoCAD", "Tinkercad"],
      image: "assets/FINALS_EXAM_GingerVMesias.png",
      link: ""
    },
    {
      category: "logic",
      title: "4-bit adder",
      year: "2024",
      summary: "Combinational logic built from basic gates, simulated and checked against a truth table.",
      details:
        "Designed a full adder from AND, OR and XOR gates, chained four of them, and verified every input combination in simulation.",
      tools: ["CircuitLab", "EveryCircuit"],
      image: "assets/Title.png",
      link: ""
    },
    {
      category: "pcb",
      title: "Circuit board layout",
      year: "2024",
      summary: "Schematic and board layout for a small circuit, with traces routed and parts placed.",
      details:
        "Drew the schematic, simulated it, placed the components and routed the traces for a clean, compact board.",
      tools: ["CircuitLab", "Tinkercad"],
      image: "assets/Ginger Mesias - Midterm Exam (Schematic).png",
      link: ""
    }
  ],

  /* ---------- SHORT-FORM VIDEOS (shown inside phone frames) ----------
     Option A (best): put an .mp4 in /assets/videos and set  src: "assets/videos/clip-1.mp4"
     Option B: a YouTube Short — set  youtube: "VIDEO_ID"  (the letters after /shorts/ in the link)
     poster: optional cover image shown before the video loads, e.g. "assets/videos/clip-1.jpg"
     Add or remove { ... } blocks to change how many phones show. */
  videos: [
    { title: "AI Avatar Intro", platform: "TikTok", src: "assets/videos/hf_20261130_150921_e84d689e-6a26-42b3-961a-a3d2ded26845.mp4", youtube: "", poster: "" },
    { title: "Avatar Creation", platform: "Instagram Reels", src: "assets/videos/Kai - Kevin AI Avatar.mp4", youtube: "", poster: "" },
    { title: "Summit Promotion", platform: "YouTube Shorts", src: "assets/videos/hf_20261124_204509_ae9f5139-9d21-4515-95eb-36ba23bc20e3.mp4", youtube: "", poster: "" },
    { title: "Agency Reels", platform: "Facebook Reels", src: "assets/videos/Lino - Insurance Avatar.mp4", youtube: "", poster: "" }
  ],

  /* ---------- EXPERIENCE (newest first) ---------- */
  experience: [
    {
      role: "Social Media & Marketing Virtual Assistant",
      org: "KSMVP",
      place: "Remote",
      dates: "2026 – Present",
      points: [
        "Manage posting and community engagement across Facebook, Instagram, LinkedIn, YouTube, Reddit and WhatsApp.",
        "Publish the LinkedIn newsletter and schedule social campaigns, including announcement, reminder and day-of posts.",
        "Edit short-form videos and create graphics for campaigns and posts.",
        "Handle ManyChat, Linktree and Fathom, and support VA interviews."
      ]
    },
    {
      role: "Chat Support Virtual Assistant",
      org: "CloudPosse",
      place: "Remote",
      dates: "Jun 2025 – Dec 2025",
      points: [
        "Answered customer chats about payments, invoices and account management.",
        "Guided clients through the company website and kept clear records of every interaction."
      ]
    },
    {
      role: "Digital Marketing Virtual Assistant",
      org: "Outsourced Doers",
      place: "Lanang, Davao City",
      dates: "2023 – 2025",
      points: [
        "Created content and targeted campaigns that promoted client brands and drove traffic.",
        "Improved client websites' search rankings and designed email templates for outreach."
      ]
    },
    {
      role: "Chat and Email Support Specialist",
      org: "Lyft · Alorica Inc.",
      place: "Davao City",
      dates: "Jan 2021 – Jul 2023",
      points: [
        "Organized and secured company files, invoices and customer records.",
        "Built presentations and managed data in Microsoft 365 and Google Workspace."
      ]
    },
    {
      role: "Customer Support Representative",
      org: "Under Armour · Alorica Inc.",
      place: "Davao City",
      dates: "Jul 2020 – Jun 2021",
      points: [
        "Handled online bookings and helped customers by email and phone.",
        "Processed secure online payments and troubleshot product and website issues."
      ]
    }
  ],

  education: {
    degree: "Bachelor of Science in Computer Engineering",
    school: "Holy Cross of Davao College",
    note: "Graduate"
  },

  skills: [
    "Digital Marketing", "Social Media Management", "Video Editing", "Graphic Design",
    "Copywriting", "Email Marketing", "SEO", "SEM", "Content Calendars",
    "Website Content Writing", "Affiliate Marketing", "Performance Analysis", "Customer Support"
  ],

  /* ---------- TESTIMONIALS ---------- */
  testimonials: [
    // DRAFTS: send each person their quote to approve or edit, then delete the "sample: true" line.
    {
      quote:
        "Ginger keeps our social channels active and on brand every week. She's reliable, quick to learn new tools, and always follows through.",
      name: "Abraham Kevin Spann",
      role: "Founder, KSMVP",
      photo: "assets/2.png"
    },
    {
      quote:
        "Ginger is organized and dependable. When something needs to get done, she takes ownership and keeps the team updated along the way.",
      name: "Tanya S. Crawford",
      role: "Chief Operations Officer, KSMVP",
      photo: "assets/4.png"
    },
    {
      quote:
        "Working with Ginger is easy. She communicates clearly, takes feedback well, and her video edits and graphics are always ready on time.",
      name: "Jonathan Kim Sarong",
      role: "VA Director, KSMVP",
      photo: "assets/3.png"
    },
    {
      quote:
        "Ginger listened to what I needed and turned it into content that felt like me. She made the whole process simple.",
      name: "Chinonyelum Oduye",
      role: "Make That Move Enterprise Founder",
      photo: "assets/5.png"
    }
  ],

  /* ---------- CONTACT FORM topic chips ---------- */
  contactTopics: [
    "Social media", "Short-form video", "Website or funnel", "Email marketing",
    "Engineering project", "Something else"
  ]
};
