/**
 * Sample club events.
 * Dates use ISO format with the Egypt time zone offset (+02:00).
 * An event is "upcoming" or "past" depending on today's date (see lib/events.js).
 */
const events = [
  {
    id: "git-github-essentials",
    category: "workshop",
    image: "/images/code-laptop.webp",
    start: "2026-12-19T11:00:00+02:00",
    end: "2026-12-19T14:00:00+02:00",
    capacity: 40,
    registered: 31,
    title: "Git & GitHub Essentials",
    location: "Lab 204, IT Building",
    summary: "Version control from zero: commits, branches, pull requests and teamwork on GitHub.",
    description:
      "Every software team uses Git. In this hands-on workshop you will create your first repository, learn how to commit and branch safely, resolve a merge conflict and open a pull request on GitHub. Bring your laptop with Git installed — we'll help you set it up if needed.",
    speaker: {
      name: "Eng. Youssef Hamdy",
      role: "Software Engineer & club alumnus",
    },
    agenda: [
      {
        time: "11:00",
        title: "Why version control?",
      },
      {
        time: "11:30",
        title: "Commits, branches and merges",
      },
      {
        time: "12:30",
        title: "Break",
      },
      {
        time: "12:45",
        title: "GitHub, pull requests and code review",
      },
      {
        time: "13:30",
        title: "Team challenge",
      },
    ],
  },
  {
    id: "web-dev-bootcamp",
    category: "workshop",
    image: "/images/laptop-desk.webp",
    start: "2027-01-16T10:00:00+02:00",
    end: "2027-01-16T15:00:00+02:00",
    capacity: 50,
    registered: 38,
    title: "Web Development Bootcamp: HTML to React",
    location: "Lab 204, IT Building",
    summary: "A full-day bootcamp where you build and publish a responsive website.",
    description:
      "Start with semantic HTML and modern CSS (Flexbox, Grid, media queries), add interactivity with JavaScript, then rebuild the same page as React components. By the end of the day you will have a responsive portfolio page online.",
    speaker: {
      name: "Eng. Mariam Adel",
      role: "Front-end Developer",
    },
    agenda: [
      {
        time: "10:00",
        title: "HTML structure & accessibility",
      },
      {
        time: "11:00",
        title: "Responsive layouts with CSS",
      },
      {
        time: "12:30",
        title: "Lunch break",
      },
      {
        time: "13:00",
        title: "JavaScript & the DOM",
      },
      {
        time: "14:00",
        title: "Your first React app",
      },
    ],
  },
  {
    id: "ai-hackathon-2027",
    category: "competition",
    image: "/images/hackathon-hall.webp",
    start: "2027-02-12T09:00:00+02:00",
    end: "2027-02-13T18:00:00+02:00",
    capacity: 120,
    registered: 87,
    title: "BATU AI Hackathon 2027",
    location: "Main Hall, Administration Building",
    summary: "36 hours to build an AI solution for a real problem in industry or energy.",
    description:
      "Form a team of 3–5 students and pick a challenge from our industry partners: predictive maintenance, energy consumption forecasting or smart quality inspection. Mentors will support you throughout the event, and the top three teams win prizes and internship interviews.",
    speaker: {
      name: "Judging panel of industry experts",
      role: "Partners & faculty",
    },
    agenda: [
      {
        time: "Day 1 · 09:00",
        title: "Opening & challenge reveal",
      },
      {
        time: "Day 1 · 11:00",
        title: "Hacking starts",
      },
      {
        time: "Day 1 · 20:00",
        title: "Mentor check-in",
      },
      {
        time: "Day 2 · 14:00",
        title: "Final submissions",
      },
      {
        time: "Day 2 · 16:00",
        title: "Demos & awards",
      },
    ],
  },
  {
    id: "cyber-ctf",
    category: "competition",
    image: "/images/pcb-glow.webp",
    start: "2027-02-27T12:00:00+02:00",
    end: "2027-02-27T18:00:00+02:00",
    capacity: 60,
    registered: 22,
    title: "Capture The Flag: Cybersecurity Challenge",
    location: "Networks Lab, IT Building",
    summary: "Solve web, cryptography and forensics puzzles to capture flags and climb the scoreboard.",
    description:
      "A beginner-friendly jeopardy-style CTF. Challenges range from easy to hard, so first-year students and experienced players can both enjoy it. A short warm-up session explains the basic tools before the clock starts.",
    speaker: {
      name: "Cybersecurity Committee",
      role: "Organizers",
    },
    agenda: [
      {
        time: "12:00",
        title: "Warm-up: tools & rules",
      },
      {
        time: "12:45",
        title: "CTF begins",
      },
      {
        time: "17:00",
        title: "Scoreboard freeze",
      },
      {
        time: "17:30",
        title: "Write-ups & winners",
      },
    ],
  },
  {
    id: "iot-esp32-workshop",
    category: "workshop",
    image: "/images/circuit-board.webp",
    start: "2027-03-06T11:00:00+02:00",
    end: "2027-03-06T15:00:00+02:00",
    capacity: 30,
    registered: 27,
    title: "IoT with ESP32",
    location: "Embedded Systems Lab",
    summary: "Connect sensors to the cloud and build a live energy-monitoring dashboard.",
    description:
      "Program an ESP32 microcontroller, read temperature and current sensors, and send the data over Wi-Fi to a web dashboard. Kits are provided by the club for the duration of the workshop.",
    speaker: {
      name: "Dr. Hany Samir",
      role: "Embedded Systems Lecturer",
    },
    agenda: [
      {
        time: "11:00",
        title: "ESP32 basics",
      },
      {
        time: "12:00",
        title: "Reading sensors",
      },
      {
        time: "13:00",
        title: "Break",
      },
      {
        time: "13:15",
        title: "Sending data to the cloud",
      },
      {
        time: "14:15",
        title: "Live dashboard demo",
      },
    ],
  },
  {
    id: "student-to-engineer",
    category: "talk",
    image: "/images/conference-stage.webp",
    start: "2027-03-20T13:00:00+02:00",
    end: "2027-03-20T15:00:00+02:00",
    capacity: 200,
    registered: 64,
    title: "From Student to Software Engineer",
    location: "Conference Hall",
    summary: "Alumni share how they landed their first tech jobs — CVs, interviews and internships.",
    description:
      "A panel of BATU alumni now working at software companies talk honestly about the path from university to industry: what to learn, how to build a portfolio, how to prepare for technical interviews, and the mistakes they wish they had avoided. Open Q&A at the end.",
    speaker: {
      name: "BATU alumni panel",
      role: "Engineers in the tech industry",
    },
    agenda: [
      {
        time: "13:00",
        title: "Welcome",
      },
      {
        time: "13:15",
        title: "Panel discussion",
      },
      {
        time: "14:15",
        title: "Open Q&A",
      },
      {
        time: "14:45",
        title: "Networking",
      },
    ],
  },
  {
    id: "smart-village-trip",
    category: "trip",
    image: "/images/startup-office.webp",
    start: "2027-04-10T08:00:00+02:00",
    end: "2027-04-10T17:00:00+02:00",
    capacity: 45,
    registered: 45,
    title: "Field Visit: Tech Companies in Cairo",
    location: "Departs from the main gate",
    summary: "Visit two software companies, tour their offices and meet their engineering teams.",
    description:
      "A one-day trip to see how real software teams work. Includes transportation and lunch. Seats are limited and given in order of registration.",
    speaker: {
      name: "Public Relations Committee",
      role: "Organizers",
    },
    agenda: [
      {
        time: "08:00",
        title: "Bus departs",
      },
      {
        time: "11:00",
        title: "First company visit",
      },
      {
        time: "13:00",
        title: "Lunch",
      },
      {
        time: "14:00",
        title: "Second company visit",
      },
      {
        time: "17:00",
        title: "Return",
      },
    ],
  },
  {
    id: "ui-ux-talk",
    category: "talk",
    image: "/images/workshop-talk.webp",
    start: "2026-11-21T13:00:00+02:00",
    end: "2026-11-21T15:00:00+02:00",
    capacity: 80,
    registered: 76,
    title: "Designing for Humans: UI/UX Basics",
    location: "Conference Hall",
    summary: "What makes an interface easy to use, and how to test your designs with real users.",
    description:
      "An introduction to user-centred design: user research, wireframes, visual hierarchy, accessibility and usability testing, illustrated with real before/after redesigns.",
    speaker: {
      name: "Eng. Nour El-Din Fathy",
      role: "Product Designer",
    },
    agenda: [
      {
        time: "13:00",
        title: "Principles of good design",
      },
      {
        time: "14:00",
        title: "Live redesign",
      },
      {
        time: "14:40",
        title: "Q&A",
      },
    ],
  },
  {
    id: "python-basics",
    category: "workshop",
    image: "/images/pair-coding.webp",
    start: "2026-11-05T11:00:00+02:00",
    end: "2026-11-05T14:00:00+02:00",
    capacity: 40,
    registered: 40,
    title: "Python for Absolute Beginners",
    location: "Lab 101, IT Building",
    summary: "Variables, loops, functions and your first small program in Python.",
    description:
      "The first workshop of the semester for students who have never programmed before. We covered the fundamentals step by step and finished with a mini project: a grade calculator.",
    speaker: {
      name: "AI & Data Committee",
      role: "Instructors",
    },
    agenda: [
      {
        time: "11:00",
        title: "Setting up Python",
      },
      {
        time: "11:30",
        title: "Core concepts",
      },
      {
        time: "13:00",
        title: "Mini project",
      },
    ],
  },
  {
    id: "welcome-day-2026",
    category: "social",
    image: "/images/audience.webp",
    start: "2026-10-08T12:00:00+02:00",
    end: "2026-10-08T15:00:00+02:00",
    capacity: 250,
    registered: 230,
    title: "Welcome Day 2026",
    location: "University Theatre",
    summary: "Meet the club, discover the committees and win prizes in the tech quiz.",
    description:
      "Our yearly kickoff for new and returning students: an introduction to the club, committee booths, a live tech quiz and plenty of time to meet the team.",
    speaker: {
      name: "Club board",
      role: "Hosts",
    },
    agenda: [
      {
        time: "12:00",
        title: "Opening",
      },
      {
        time: "12:30",
        title: "Committee booths",
      },
      {
        time: "14:00",
        title: "Tech quiz",
      },
    ],
  },
];

export default events;
