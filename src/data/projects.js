export const projects = [
  {
    id: "smart-document-ai",
    title: "Smart Document AI",
    category: "RAG Document Q&A Workspace",
    shortDescription: "Light Mode RAG workspace for PDF/DOCX/TXT/MD Q&A with hybrid BM25 + cosine search, RRF, and Hinglish query rewriting.",
    tags: ["Python", "FastAPI", "Streamlit", "Gemini API", "ChromaDB"],
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80",
    github: "https://github.com/dharmit-dev",
    caseStudy: {
      overview: "Smart Document AI (smart-document-ai) is a Light Mode Retrieval-Augmented Generation (RAG) document Q&A workspace built with Python, FastAPI, Streamlit, ChromaDB, and Google Gemini (gemini-3.5-flash-lite & gemini-embedding-001).",
      challenge: "Pure vector search often misses exact keyword matches, and conversational follow-ups or Hinglish queries degrade retrieval quality across mixed document formats.",
      approach: "Engineered a multi-format ingestion pipeline (PDF, DOCX, TXT, MD) paired with hybrid BM25 + cosine vector search merged via Reciprocal Rank Fusion (RRF), plus Hinglish and follow-up query rewriting.",
      solution: "Delivered a clean Light Mode workspace featuring a built-in Retrieval Debugger to inspect ranked chunks, fusion scores, and rewritten queries in real time.",
      technologies: ["Python", "FastAPI", "Streamlit", "Gemini (gemini-3.5-flash-lite)", "gemini-embedding-001", "ChromaDB", "BM25", "Reciprocal Rank Fusion"],
      outcome: "Built an explainable, placement-ready RAG assistant capable of grounded Q&A across diverse documents and conversational Hinglish queries."
    }
  },
  {
    id: "saferoute",
    title: "SafeRoute",
    category: "Mobile & Web Live Tracking Platform",
    shortDescription: "Expo mobile app and web live location tracker with real-time map tracking, destination markers, and battery reporting.",
    tags: ["React Native", "Expo", "Web", "Live Maps", "Location Tracking"],
    image: "https://images.unsplash.com/photo-1524661135-423995f2220b?auto=format&fit=crop&w=800&q=80",
    github: "https://github.com/dharmit-dev",
    caseStudy: {
      overview: "SafeRoute (SafeRoute-Full-Project) pairs an Expo React Native mobile app with a web live location tracker for real-time safety and journey monitoring.",
      challenge: "Keeping live coordinates, destination state, and device health visible across mobile and web requires reliable updates without unnecessary UI clutter.",
      approach: "Built a synchronized mobile-to-web tracking workflow featuring live map markers, destination pinning, and periodic device battery level reporting.",
      solution: "Created a cross-platform Expo mobile companion and browser-based tracking dashboard so viewers can monitor active routes and battery status in real time.",
      technologies: ["Expo", "React Native", "JavaScript", "Web Tracker", "Real-Time Maps", "Geolocation API"],
      outcome: "Delivered a practical end-to-end safety tracking system demonstrating cross-platform mobile and web coordination."
    }
  },
  {
    id: "docuflow",
    title: "DocuFlow",
    category: "Document Conversion & Scanning App",
    shortDescription: "Document conversion and scanning app with aligned upload file-size limits and long-press image/PDF preview.",
    tags: ["React Native", "Expo", "PDF", "Mobile UI"],
    image: "https://images.unsplash.com/photo-1568667256549-094345857637?auto=format&fit=crop&w=800&q=80",
    github: "https://github.com/dharmit-dev",
    caseStudy: {
      overview: "DocuFlow is a mobile document conversion and scanning application focused on smooth file handling and clear pre-conversion previews.",
      challenge: "Mismatched client/server upload limits and blind file selection cause failed conversions and frustrating mobile UX.",
      approach: "Aligned upload file-size validation limits end to end and added tactile long-press preview interactions for both images and PDFs.",
      solution: "Shipped a reliable document scanning and conversion workflow where users can quickly inspect files before processing and avoid oversized upload errors.",
      technologies: ["React Native", "Expo", "JavaScript", "PDF Handling", "File Upload Validation"],
      outcome: "Improved usability and reliability across the document conversion pipeline with clearer feedback and instant previews."
    }
  },
  {
    id: "campus-remote",
    title: "Campus Remote",
    category: "Android IR Blaster App",
    shortDescription: "Android IR blaster AC remote tested on a physical Daikin AC with presets, sleep timer, and haptic feedback.",
    tags: ["Android", "IR Blaster", "Kotlin", "Mobile"],
    image: "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=800&q=80",
    github: "https://github.com/dharmit-dev",
    caseStudy: {
      overview: "Campus Remote is an Android IR blaster remote control app designed and tested on a physical Daikin air conditioner.",
      challenge: "Controlling physical AC hardware reliably requires accurate IR timing/protocol encoding and responsive tactile feedback for everyday use.",
      approach: "Implemented power and operating mode controls alongside practical one-tap presets (Chill, Comfort, Night), a sleep timer, and haptic button feedback.",
      solution: "Delivered a focused, hardware-verified Android remote app replacing misplaced physical AC remotes in campus/hostel settings.",
      technologies: ["Android", "IR Blaster API", "Hardware Testing (Daikin AC)", "Haptic Feedback"],
      outcome: "Successfully validated on a physical Daikin AC unit with responsive controls, presets, and sleep timer support."
    }
  },
  {
    id: "cybersentinel",
    title: "CyberSentinel",
    category: "AI-Powered Cybersecurity Platform",
    shortDescription: "Real-time cybersecurity monitoring and threat detection platform using machine learning.",
    tags: ["Python", "Flask", "Socket.IO", "Scikit-learn"],
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80",
    caseStudy: {
      overview: "CyberSentinel monitors network traffic in real time, detects anomalies, logs incidents, and provides live threat visualization.",
      challenge: "Security data needs fast processing and clear visualization so anomalies can be identified before they become larger incidents.",
      approach: "Combined Flask, Socket.IO, and machine learning workflows to stream events and classify unusual activity patterns.",
      solution: "Built live monitoring screens, anomaly detection flows, and incident logging for easier investigation.",
      technologies: ["Python", "Flask", "Socket.IO", "Scikit-learn", "HTML", "CSS", "JavaScript"],
      outcome: "Created an AI-assisted cybersecurity dashboard suitable for real-time monitoring and learning threat detection concepts."
    }
  },
  {
    id: "ai-study-planner",
    title: "AI Study Planner",
    category: "AI Web Application",
    shortDescription: "Personalized study schedules generated from syllabus, exam dates, goals, and available study hours.",
    tags: ["React", "Node.js", "Express", "MongoDB", "Gemini API"],
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=80",
    caseStudy: {
      overview: "AI Study Planner uses Google Gemini AI to turn academic inputs into structured study plans.",
      challenge: "Students need plans that adapt to target scores, weak areas, exam timelines, and realistic daily availability.",
      approach: "Built a MERN workflow that stores study data, calls Gemini for schedule generation, and presents clear daily plans.",
      solution: "Created a responsive planner interface with backend APIs and MongoDB persistence.",
      technologies: ["React", "Node.js", "Express", "MongoDB", "Gemini API"],
      outcome: "Delivered an AI-powered productivity tool that helps students plan revision with practical time allocation."
    }
  },
  {
    id: "food-donation-system",
    title: "Smart Food Donation & Distribution System",
    category: "MERN Social Impact Platform",
    shortDescription: "A web app connecting donors, NGOs, volunteers, and admins to reduce food waste.",
    tags: ["React", "Node.js", "Express", "MongoDB", "JWT"],
    image: "https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=800&q=80",
    caseStudy: {
      overview: "A MERN platform built to coordinate food donation and distribution among multiple user roles.",
      challenge: "Donation workflows require role-based access, reliable tracking, and easy coordination between stakeholders.",
      approach: "Designed authenticated flows for donors, NGOs, volunteers, and administrators using JWT and REST APIs.",
      solution: "Built dashboards and backend routes to manage donations, requests, and distribution status.",
      technologies: ["React", "Node.js", "Express", "MongoDB", "JWT Authentication"],
      outcome: "Created a practical social-impact application focused on reducing food waste through better coordination."
    }
  },
  {
    id: "contrack-crm",
    title: "Contrack CRM",
    category: "Construction Project & CRM Management",
    shortDescription: "Construction project and CRM management platform contributed to during Mobile App Developer internship at DZ Infotech.",
    tags: ["React", "Vite", "Express", "MongoDB", "Tailwind CSS"],
    image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=80",
    caseStudy: {
      overview: "Contrack is a construction management and CRM platform worked on during a Mobile App Developer Internship at DZ Infotech (July 2026).",
      challenge: "Construction teams need organized customer, project, and task workflows that stay usable across mobile and web devices.",
      approach: "Worked with modern web and mobile workflows across React, Vite, Tailwind CSS, Express, MongoDB, JWT, Render, and Vercel deployment pipelines.",
      solution: "Implemented responsive screens, API integrations, authentication flows, and deployment-ready features supporting field and office teams.",
      technologies: ["React", "Vite", "Express", "MongoDB", "Tailwind CSS", "JWT", "Render", "Vercel"],
      outcome: "Gained real-world internship experience contributing to a production-style construction management platform."
    }
  },
  {
    id: "portfolio-website",
    title: "Portfolio Website",
    category: "Personal Portfolio",
    shortDescription: "Responsive portfolio website showcasing projects, skills, achievements, and experience.",
    tags: ["React", "Vite", "Tailwind CSS"],
    image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=800&q=80",
    caseStudy: {
      overview: "A personal portfolio designed to present Dharmit Monani's projects, skills, education, and experience.",
      challenge: "The site needs to communicate technical ability clearly while staying responsive and visually memorable.",
      approach: "Used React and Vite to create a polished frontend experience with structured project content.",
      solution: "Built reusable content sections, responsive layouts, and project storytelling for recruiters and collaborators.",
      technologies: ["React", "Vite", "Tailwind CSS"],
      outcome: "Created a central place to showcase full stack, MERN, and AI-focused work."
    }
  }
];
