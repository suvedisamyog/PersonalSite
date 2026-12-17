// Single source of truth for all site content.

export const TABS = [
  { id: 'home', label: 'Home' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills & Edu' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export const PROFILE = {
  name: 'Samyog Subedi',
  roles: ['WordPress Developer', 'PHP Developer', 'Full-Stack Web Developer'],
  availability:
    'Open to full-time software engineering / full-stack roles and freelance work.',
  locations: ['Remote / Global', 'On-site in Kathmandu, Nepal'],
  photo: 'assets/profile1.jpg',
  photoLight: 'assets/profile.png',
  photoAlt: 'Portrait of Samyog Subedi ',
  domain: 'samyogsubedi.com.np',
};

export const LINKS = {
  github: 'https://github.com/suvedisamyog',
  githubHandle: 'suvedisamyog',
  linkedin: 'https://www.linkedin.com/in/subedi-samyog',
  linkedinHandle: 'subedi-samyog',
  email: 'officialsamyogsubedi@gmail.com',
  whatsapp: 'https://wa.me/@suvedi.samyog',
  whatsappUsername: '@suvedi.samyog',
  profile: 'https://samyogsubedi.com.np',
  resume: 'assets/subedi-samyog-resume.pdf',
};

export const EXPERIENCE = [
  {
    company: 'ThemeGrill',
    product: 'User Registration (Free & Pro)',
    productUrl: 'https://wordpress.org/plugins/user-registration/',
    role: 'WordPress / PHP Developer',
    summary:
      'Core developer on the User Registration WordPress plugin (Free & Pro), focused on shipping core features, resolving production issues, and building third-party integrations, payment workflows, and WooCommerce compatibility.',
    points: [
      {
        lead: 'Core Plugin Development (Free & Pro):',
        text: ' Designed, built, and shipped new features and continuous enhancements across both the Free and Pro editions of User Registration.',
      },
      {
        lead: 'Bug Fixes & User-Reported Issues:',
        text: ' Investigated and resolved complex bugs, edge cases, and customer-reported issues across diverse WordPress environments to keep the plugin stable and dependable.',
      },
      {
        lead: 'Salesforce Integration:',
        text: ' Solely architected and built a real-time CRM integration that creates and updates Salesforce leads and contacts directly on user registration.',
      },
      {
        lead: 'Twilio Integration:',
        text: ' Built an SMS integration from scratch to power OTP verification during registration and automated alerts for account activity.',
      },
      {
        lead: 'Brevo (Sendinblue) Integration:',
        text: ' Developed a marketing automation integration that syncs new registrations to targeted lists and triggers event-driven email campaigns.',
      },
      {
        lead: 'Google Sheets Integration:',
        text: ' Created a live data-push integration that streams user registration submissions straight into Google Sheets for instant reporting without manual exports.',
      },
      {
        lead: 'Stripe & PayPal Payment Workflows:',
        text: ' Implemented Stripe and PayPal integrations supporting one-time payments and recurring subscriptions, along with subscription lifecycle handling (active, cancelled, expired) and automated user role upgrades and downgrades.',
      },
      {
        lead: 'WooCommerce Blocks Integration:',
        text: ' Built and maintained integration support for WooCommerce’s modern block-based checkout so User Registration fields embed seamlessly into checkout flows.',
      },
      {
        lead: 'Multi-Theme & Page Builder Compatibility:',
        text: ' Engineered adaptive CSS and JavaScript to keep registration forms and profiles consistent and responsive across popular themes and page builders including Elementor, Divi, and Beaver Builder.',
      },
    ],
  },
];

// Add `github` and/or `demo` URLs to show action buttons on a project card.
export const PROJECTS = [
  {
    id: 'tour-travel',
    title: 'Tour & Travel Management System',
    description:
      'A travel booking and management platform built with Object-Oriented PHP and MySQL. Uses a Cosine Similarity algorithm to compare package attributes and recommend similar travel packages to visitors.',
    tools: ['PHP (OOP)', 'MySQL', 'Cosine Similarity', 'HTML / CSS', 'JavaScript'],
    links: { github: '', demo: '' },
  },
  {
    id: 'job-portal',
    title: 'Job Application Portal',
    description:
      'A mobile application for job seekers to browse open listings and submit applications directly from their phone.',
    tools: ['Mobile App', 'REST API', 'Job Listings'],
    links: { github: '', demo: '' },
  },
  {
    id: 'react-multitool',
    title: 'React Multi-Tool SPA',
    description:
      'A single-page React application bundling multiple everyday developer and user utilities, running entirely client-side in the browser with no backend.',
    tools: ['React.js', 'JavaScript (ES6)', 'CSS3', 'Client-Side SPA'],
    links: { github: '', demo: '' },
  },
];

export const SKILLS = [
  {
    group: 'WordPress',
    items: [
      'Plugin Architecture & Integration',
      'WooCommerce (block-based)',
      'Page Builder Compatibility',
      'Gutenberg',
      'WP-CLI',
      'WPML',
    ],
  },
  {
    group: 'Back-End & Databases',
    items: ['PHP (OOP)', 'MySQL', 'RESTful APIs'],
    basic: ['Python'],
  },
  {
    group: 'Front-End & Web',
    items: ['HTML5', 'CSS3 (Bootstrap)', 'JavaScript (ES6)', 'AJAX', 'jQuery', 'React.js'],
  },
  {
    group: 'Tools & Workflow',
    items: ['Git', 'Jira', 'Webpack', 'PHPCS', 'npm', 'Grunt'],
    basic: ['Docker'],
  },
];

export const EDUCATION = [
  {
    degree: 'Bachelor of Computer Application (BCA)',
    school: 'Kathmandu College of Technology',
    score: 'CGPA 3.4 / 4.0',
  },
];

export const CONTACT_TOPICS = [
  'Full-time role',
  'Freelance project',
  'WordPress / plugin work',
  'Collaboration',
  'Just saying hi',
];
