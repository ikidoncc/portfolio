import type { Project } from '@core/domain/entities/project';

export const projectsData: Project[] = [
  {
    id: 'spawn-of-wraeclast',
    slug: 'spawn-of-wraeclast',
    title: 'SpawnOfWraeclast',
    tagline: 'Idle RPG inspired by Path of Exile built with C# and .NET',
    description:
      'An idle RPG exploring deep character progression, item rarity tiers, randomized modifiers, and deterministic loot tables inspired by Path of Exile mechanics.',
    categories: ['Game Development', 'Backend Development'],
    technologies: ['C#', '.NET', 'Object-Oriented Design', 'CLI'],
    status: 'In Progress',
    repositoryUrl: 'https://github.com/ikidoncc/SpawnOfWraeclast',
    featured: true,
    problemStatement:
      'Designing an extensible, mathematical loot generation engine with complex affix weighting, randomized roll intervals, and efficient inventory states without unnecessary memory allocations.',
    architectureDetails:
      'Structured with distinct domain models for Items, Affixes, Modifiers, and Character Progression. Employs factory patterns for procedural loot generation and decoupled event-driven stat calculations.',
    challenges: [
      'Balancing exponential stat scaling and drop weighting algorithms.',
      'Maintaining zero allocations during frequent combat simulation loops.',
      'Isolating character state mutations to maintain deterministic testability.',
    ],
  },
  {
    id: 'titan',
    slug: 'titan',
    title: 'Titan',
    tagline: 'C-based game development and engine experiments with SDL3',
    description:
      'A low-level game engine exploration in C utilizing the modern SDL3 library, focusing on memory efficiency, fixed-timestep game loops, and direct hardware rendering.',
    categories: ['Systems Programming', 'Game Development', 'Open Source'],
    technologies: ['C', 'SDL3', 'Linux', 'Make'],
    status: 'In Progress',
    repositoryUrl: 'https://github.com/ikidoncc/Titan',
    featured: true,
    problemStatement:
      'Understanding low-level hardware interactions, frame pacing, manual dynamic memory management, and input polling from the ground up without relying on heavy commercial game engines.',
    architectureDetails:
      'Modular architecture in pure C with isolated subsystems for Windowing, Event Dispatching, Renderer Abstraction, and Entity State. Adheres to strict memory tracking and zero memory leaks under Valgrind.',
    challenges: [
      'Implementing smooth fixed-timestep game physics interpolation with variable display refresh rates.',
      'Navigating the new SDL3 API abstractions and Linux Wayland/X11 surface rendering.',
      'Avoiding pointer vulnerabilities and managing deterministic asset loading lifecycles.',
    ],
  },
  {
    id: 'cerium',
    slug: 'cerium',
    title: 'Cerium',
    tagline: 'High-performance desktop application built with Tauri, Rust and TypeScript',
    description:
      'Cross-platform desktop application leveraging Rust on the backend for memory safety and native system integration, combined with a lightweight TypeScript frontend.',
    categories: ['Systems Programming', 'Web Development', 'Open Source'],
    technologies: ['Tauri', 'Rust', 'TypeScript', 'Tailwind CSS'],
    status: 'In Progress',
    repositoryUrl: 'https://github.com/ikidoncc/Cerium',
    featured: true,
    problemStatement:
      'Building desktop software with minimal runtime overhead, replacing resource-heavy Chromium-based containers with native OS webviews and a secure Rust core.',
    architectureDetails:
      'Bidirectional IPC communication between the TypeScript user interface and the Rust backend. Safe system calls, isolated process permissions, and concurrent worker threads in Rust.',
    challenges: [
      'Establishing typed IPC command bridges between TypeScript definitions and Rust Serde structs.',
      'Handling cross-platform file system permissions and asynchronous background tasks.',
    ],
  },
  {
    id: 'discord-party-manager',
    slug: 'discord-party-manager',
    title: 'Discord Party Manager',
    tagline: 'Discord bot for organizing League of Legends Flex and competitive parties',
    description:
      'A Discord automation bot written in TypeScript and Discord.js featuring slash commands, real-time party queue lobbies, and automated slot reservation.',
    categories: ['Automation', 'Backend Development', 'Open Source'],
    technologies: ['TypeScript', 'Node.js', 'Discord.js', 'REST APIs'],
    status: 'Maintained',
    repositoryUrl: 'https://github.com/ikidoncc/DiscordPartyManager',
    featured: false,
    problemStatement:
      'Eliminating friction when coordinating multiplayer teams across timezones by automating lobby creation, role reservations (Top, Jg, Mid, Adc, Sup), and ready-checks.',
    architectureDetails:
      'Command-pattern architecture with decoupled handlers for Discord interaction payloads. State machine managing party lifetimes, timeout intervals, and thread notification updates.',
    challenges: [
      'Managing asynchronous concurrent user reactions and button clicks without race conditions in party rosters.',
      'Graceful error recovery and rate-limit compliance with Discord API gateways.',
    ],
  },
  {
    id: 'quizgen',
    slug: 'quizgen',
    title: 'QuizGen',
    tagline: 'Interactive quiz generation and evaluation application',
    description:
      'A responsive web application focused on interactive question flows, client-side score computation, and clean UI architecture using modern React and Tailwind CSS.',
    categories: ['Web Development', 'Open Source'],
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    status: 'Completed',
    repositoryUrl: 'https://github.com/ikidoncc/QuizGen',
    featured: false,
    problemStatement:
      'Creating an engaging, accessible, and responsive user experience for quiz generation, immediate feedback loops, and question navigation across all device viewports.',
    architectureDetails:
      'Component-driven frontend structure with typed question schemas, custom hooks for state progression, and responsive design tokens matching WCAG standards.',
    challenges: [
      'Ensuring complete keyboard navigability and high-contrast accessibility.',
      'Managing dynamic question branching and scoring state transitions.',
    ],
  },
];
