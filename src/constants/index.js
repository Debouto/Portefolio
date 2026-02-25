import { m } from "framer-motion";
import {
  mobile,
  backend,
  creator,
  web,
  graphic,
  msql,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  docker,
  meta,
  starbucks,
  tesla,
  shopify,
  carrent,
  jobit,
  tripguide,
  threejs,
  tcs,
  intelligence,
  sun,
  payment,
  intelligence2,
  rental,
  bootstrap,
  php,
  github,
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "A propos",
  },
  {
    id: "work",
    title: "Projets",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Développeur Web",
    icon: web,
  },
  {
    title: "Développeur React Native",
    icon: mobile,
  },
  {
    title: "Développeur Backend",
    icon: backend,
  },
  {
    title: "Créateur de contenu",
    icon: graphic,
  },
];

const technologies = [
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "PHP",
    icon: php,
  },
  {
    name: "Bootstrap",
    icon: bootstrap,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "MySQL",
    icon: msql,
  },
  // {
  //   name: "Three JS",
  //   icon: threejs,
  // },
  {
    name: "git",
    icon: git,
  },
  // {
  //   name: "figma",
  //   icon: figma,
  // },
  // {
  //   name: "docker",
  //   icon: docker,
  // },
];

const experiences = [
  {
    title: "Développeur Logiciel",
    company_name: "YOB",
    icon: tcs,
    iconBg: "#383E56",
    date: "Septembre 2025 -  Présent",
    points: [
      // "Developing and maintaining web applications using React.js, Next.js, Express.js and other related technologies.",
      "Participation au développement d’une application web de localisation de restaurants à proximité, avec des interfaces conviviales.",

      "Contribution au front-end en utilisant ReactJS et Tailwind CSS pour créer des composants interactifs et agréables pour l’utilisateur.",
      "Collaboration avec l’équipe de développeurs et designers pour assurer une application fonctionnelle et intuitive.",
      // "Implementing responsive design and ensuring cross-browser compatibility.",
      "Participation aux tests et améliorations pour garantir la qualité et la fiabilité de l’application.",
    ],
  },
  {
    title: "Projet Personnel - Interface d’accueil Facebook",
    company_name: "Projet Personnel (disponible sur GitHub)",
    icon: github,
    iconBg: "#000000",
    date: "March 2023",
    points: [
      "Création d’une interface web inspirée de l’accueil de Facebook en utilisant ReactJS, Tailwind CSS, HTML5 et CSS3.",
      "Développement de composants interactifs et responsive pour offrir une expérience utilisateur réaliste.",
      "Renforcement des compétences en front-end moderne et design d’interface.",
      "Projet disponible sur GitHub pour consultation et démonstration du code.",
    ],
  },
  {
    title: "Formation / Compétence Photoshop & PAO",
    // company_name: "IntElligence Tech Solutions",
    icon: graphic,
    iconBg: "#F1F1F1",
    date: "July 2022 - Present",
    points: [
      "Acquisition de compétences avancées en Photoshop et PAO pour la création de logos, affiches et supports graphiques.",
    "Réalisation de projets concrets combinant design esthétique et impact visuel, adaptés aux besoins des clients.",
    "Développement d’une approche créative et efficace pour produire des visuels professionnels et attractifs.",
    "Application des bonnes pratiques de design graphique et mise en page pour améliorer la qualité et l’efficacité des supports visuels."
    ],
  },
  
  // {
  //   title: "Full stack Developer",
  //   company_name: "Meta",
  //   icon: meta,
  //   iconBg: "#E6DEDD",
  //   date: "Jan 2023 - Present",
  //   points: [
  //     "Developing and maintaining web applications using React.js and other related technologies.",
  //     "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
  //     "Implementing responsive design and ensuring cross-browser compatibility.",
  //     "Participating in code reviews and providing constructive feedback to other developers.",
  //   ],
  // },
];

const testimonials = [
  {
    testimonial:
      "I thought it was impossible to make a website as beautiful as our product, but Jaser proved me wrong.",
    name: "Sara Lee",
    designation: "CFO",
    company: "Acme Co",
    image: "https://randomuser.me/api/portraits/women/4.jpg",
  },
  {
    testimonial:
      "I've never met a web developer who truly cares about their clients' success like Jaser does.",
    name: "Chris Brown",
    designation: "COO",
    company: "DEF Corp",
    image: "https://randomuser.me/api/portraits/men/5.jpg",
  },
  {
    testimonial:
      "After Jaser optimized our website, our traffic increased by 50%. We can't thank them enough!",
    name: "Lisa Wang",
    designation: "CTO",
    company: "456 Enterprises",
    image: "https://randomuser.me/api/portraits/women/6.jpg",
  },
];

const projects = [
  {
    name: "Payment App",
    description:
      // "Web-based platform that allows users to search, book, and manage car rentals from various providers, providing a convenient and efficient solution for transportation needs.",
      "A full-featured web application developed using the MERN stack, designed to simulate the functionality of PayTM. This app supports user registration, authentication, and secure banking transactions. Built with modern tools and technologies such as React with Vite, Tailwind CSS for styling.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "express.js",
        color: "pink-text-gradient",
      },
      {
        name: "mongodb",
        color: "green-text-gradient",
      },
      {
        name: "tailwind",
        color: "pink-text-gradient",
      },
    ],
    image: payment,
    source_code_link: "https://github.com/syedahmedullah14/PayTM-Project",
  },
  {
    name: "Company Portfolio",
    description:
      "Built a responsive portfolio using ReactJS, leveraging components and state management for a seamless user experience across devices. Developed a feature for dynamic theme changes, enhancing user engagement by allowing personalization of background and foreground colors through efficient state management.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "bootsrap5",
        color: "green-text-gradient",
      },
      {
        name: "css",
        color: "pink-text-gradient",
      },
    ],
    image: intelligence2,
    source_code_link: "https://int-elligence.co.uk/",
  },
  {
    name: "Rental Management System",
    description:
      "Developed a robust system for a construction equipment company to manage customer records, including transaction history, products, suppliers, and rental records, ensuring secure and efficient data storage and retrieval. Integrated a billing and invoicing system, allowing for accurate and streamlined financial transactions.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "express.js",
        color: "green-text-gradient",
      },
      {
        name: "mongodb",
        color: "pink-text-gradient",
      },
      {
        name: "aws",
        color: "green-text-gradient",
      },
    ],
    image: rental,
    source_code_link: "https://github.com/syedahmedullah14",
  },
];

export { services, technologies, experiences, testimonials, projects };
