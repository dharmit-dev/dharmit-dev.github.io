/**
 * Developer Studio content for Dharmit Monani.
 * Each item becomes an interactive monitor in The Studio.
 */

const svgDataUri = (svg) => `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
const escapeXml = (value) => String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

const cardTexture = ({ title, kicker, lines, accent = '#6d5dfc', painted = false }) => {
    const bg = painted ? '#fbf5d7' : '#fcf3c6';
    const ink = painted ? '#1b1530' : '#311059';
    const muted = painted ? '#4f4766' : '#5e4f83';
    const fill = painted ? accent : 'transparent';
    const lineItems = lines.slice(0, 5).map((line, i) => `
        <text x="82" y="${284 + i * 48}" font-family="Cabin Sketch, Comic Sans MS, cursive" font-size="29" font-weight="700" fill="${muted}">${escapeXml(line)}</text>
        <path d="M50 ${274 + i * 48} q12 -10 25 0 q-12 11 -25 0" fill="${painted ? accent : 'none'}" stroke="${ink}" stroke-width="4" stroke-linecap="round"/>
    `).join('');

    return svgDataUri(`
        <svg xmlns="http://www.w3.org/2000/svg" width="1024" height="640" viewBox="0 0 1024 640">
            <rect width="1024" height="640" fill="${bg}"/>
            <path d="M31 33 C118 18 193 41 287 27 C404 10 493 33 612 26 C747 17 844 39 993 28" fill="none" stroke="${ink}" stroke-width="7" stroke-linecap="round" opacity="0.85"/>
            <path d="M33 604 C140 622 235 596 340 612 C486 633 587 596 725 611 C833 622 901 601 990 613" fill="none" stroke="${ink}" stroke-width="7" stroke-linecap="round" opacity="0.75"/>
            <path d="M37 56 C28 175 46 283 31 411 C22 493 39 548 33 601" fill="none" stroke="${ink}" stroke-width="6" stroke-linecap="round" opacity="0.75"/>
            <path d="M989 38 C1004 139 979 242 995 346 C1010 453 984 536 992 605" fill="none" stroke="${ink}" stroke-width="6" stroke-linecap="round" opacity="0.75"/>
            <rect x="57" y="66" width="910" height="508" rx="28" fill="${painted ? 'rgba(255,255,255,0.42)' : 'rgba(255,255,255,0.18)'}" stroke="${ink}" stroke-width="4" stroke-dasharray="12 10"/>
            <circle cx="868" cy="126" r="48" fill="${fill}" stroke="${ink}" stroke-width="6" opacity="${painted ? '0.8' : '1'}"/>
            <path d="M849 126 h38 M868 107 v38" stroke="${painted ? '#ffffff' : ink}" stroke-width="7" stroke-linecap="round" opacity="0.9"/>
            <text x="70" y="125" font-family="Cabin Sketch, Comic Sans MS, cursive" font-size="32" font-weight="700" letter-spacing="2" fill="${muted}">${escapeXml(kicker)}</text>
            <text x="68" y="205" font-family="Rubik Scribble, Cabin Sketch, Comic Sans MS, cursive" font-size="58" font-weight="900" fill="${ink}">${escapeXml(title)}</text>
            ${lineItems}
            <path d="M690 509 q70 -52 155 -12 q42 21 96 0" fill="none" stroke="${painted ? accent : ink}" stroke-width="9" stroke-linecap="round" opacity="0.7"/>
        </svg>
    `);
};

export const PLATFORM_CONFIG = {
    project: {
        color: '#6d5dfc',
        accentColor: '#4f46e5',
        icon: '</>',
        label: 'Featured Project',
        shape: 'monitor',
    },
    internship: {
        color: '#0ea5e9',
        accentColor: '#0369a1',
        icon: 'ID',
        label: 'Internship',
        shape: 'monitor',
    },
    journey: {
        color: '#22c55e',
        accentColor: '#15803d',
        icon: '{}',
        label: 'Learning Journey',
        shape: 'monitor',
    },
    achievement: {
        color: '#f59e0b',
        accentColor: '#b45309',
        icon: '*',
        label: 'Achievements',
        shape: 'monitor',
    },
    tech: {
        color: '#14b8a6',
        accentColor: '#0f766e',
        icon: '#',
        label: 'Tech Wall',
        shape: 'monitor',
    },
};

const studioItems = [
    {
        id: 'featured-smart-document-ai',
        platform: 'project',
        title: 'Smart Document AI',
        description: 'Light Mode RAG document Q&A workspace (Python, FastAPI, Streamlit, Gemini gemini-3.5-flash-lite & gemini-embedding-001, ChromaDB) with PDF/DOCX/TXT/MD ingestion, hybrid BM25 + cosine vector search (RRF), Hinglish query rewriting, and a Retrieval Debugger.',
        url: 'https://github.com/dharmit-dev',
        date: 'Featured Project',
        readTime: 'Python | FastAPI | Streamlit | Gemini | ChromaDB',
        lines: ['Hybrid BM25 + Vector', 'RRF + Query Rewrite', 'Hinglish follow-ups', 'Retrieval Debugger'],
        accent: '#6d5dfc',
    },
    {
        id: 'featured-saferoute',
        platform: 'project',
        title: 'SafeRoute',
        description: 'Expo mobile app paired with a web live location tracker offering real-time map tracking, destination markers, and device battery reporting.',
        url: 'https://github.com/dharmit-dev',
        date: 'Featured Project',
        readTime: 'Expo | React Native | Web | Live Maps',
        lines: ['Live map tracking', 'Destination markers', 'Battery reporting', 'Mobile + Web sync'],
        accent: '#14b8a6',
    },
    {
        id: 'featured-docuflow',
        platform: 'project',
        title: 'DocuFlow',
        description: 'Document conversion and scanning app with aligned upload file-size limits and long-press image/PDF preview.',
        url: 'https://github.com/dharmit-dev',
        date: 'Featured Project',
        readTime: 'React Native | Expo | PDF | Scanning',
        lines: ['Doc scan & convert', 'Aligned size limits', 'Long-press preview', 'Image + PDF support'],
        accent: '#f59e0b',
    },
    {
        id: 'featured-campus-remote',
        platform: 'project',
        title: 'Campus Remote',
        description: 'Android IR blaster remote app tested on a physical Daikin AC with power, modes, Chill/Comfort/Night presets, sleep timer, and haptics.',
        url: 'https://github.com/dharmit-dev',
        date: 'Featured Project',
        readTime: 'Android | IR Blaster | Daikin AC',
        lines: ['Physical Daikin AC', 'Chill/Comfort/Night', 'Sleep timer', 'Haptic feedback'],
        accent: '#0ea5e9',
    },
    {
        id: 'featured-cybersentinel',
        platform: 'project',
        title: 'CyberSentinel',
        description: 'AI-powered cybersecurity monitoring and threat detection platform with real-time traffic monitoring, anomaly detection, incident logs, and live threat visualization.',
        url: 'https://github.com/dharmit-dev',
        date: 'Featured Project',
        readTime: 'Python | Flask | Socket.IO | Scikit-learn',
        lines: ['AI threat detection', 'Real-time monitoring', 'Anomaly logs', 'Live dashboard'],
        accent: '#6d5dfc',
    },
    {
        id: 'featured-ai-study-planner',
        platform: 'project',
        title: 'AI Study Planner',
        description: 'MERN application that generates personalized study schedules from syllabus, exam dates, target scores, and available study hours using Google Gemini AI.',
        url: 'https://github.com/dharmit-dev',
        date: 'Featured Project',
        readTime: 'React | Node | Express | MongoDB | Gemini API',
        lines: ['Gemini schedules', 'MERN workflow', 'Exam planning', 'Student focused'],
        accent: '#8b5cf6',
    },
    {
        id: 'featured-food-donation',
        platform: 'project',
        title: 'Food Donation',
        description: 'Smart Food Donation and Distribution System connecting donors, NGOs, volunteers, and administrators through secure MERN role-based workflows.',
        url: 'https://github.com/dharmit-dev',
        date: 'Featured Project',
        readTime: 'React | Node | Express | MongoDB | JWT',
        lines: ['Donor to NGO flow', 'Role dashboards', 'JWT security', 'Social impact'],
        accent: '#22c55e',
    },
    {
        id: 'featured-contrack-crm',
        platform: 'project',
        title: 'Contrack CRM',
        description: 'Construction project and CRM management platform developed during internship, using React, Vite, Express, MongoDB, Tailwind CSS, JWT, Render, and Vercel.',
        url: 'https://github.com/dharmit-dev',
        date: 'Featured Project',
        readTime: 'React | Vite | Express | MongoDB | Tailwind',
        lines: ['Construction CRM', 'Internship build', 'Auth + APIs', 'Render + Vercel'],
        accent: '#0ea5e9',
    },
    {
        id: 'featured-portfolio',
        platform: 'project',
        title: 'Portfolio',
        description: 'Interactive portfolio presenting projects, skills, experience, and developer identity through a hand-drawn 3D experience.',
        url: 'https://github.com/dharmit-dev',
        date: 'Featured Project',
        readTime: 'React | Vite | Three.js',
        lines: ['3D portfolio', 'Sketch style UI', 'Project gallery', 'Recruiter ready'],
        accent: '#ec4899',
    },
    {
        id: 'internship-dz-infotech',
        platform: 'internship',
        title: 'DZ Infotech',
        description: 'Mobile App Developer Intern (July 2026) contributing to Contrack, a construction management platform across mobile and full-stack workflows.',
        url: 'https://www.linkedin.com/in/dharmitmonani',
        date: 'July 2026',
        readTime: 'Mobile App Developer Intern',
        lines: ['July 2026', 'Contrack platform', 'Construction mgmt', 'Mobile + APIs'],
        accent: '#0ea5e9',
    },
    {
        id: 'internship-oasis-infobyte',
        platform: 'internship',
        title: 'Oasis Infobyte',
        description: 'Web Development & Design Intern (OIB-SIP) focused on responsive layouts, clean UI design, and practical frontend development.',
        url: 'https://www.linkedin.com/in/dharmitmonani',
        date: 'Internship',
        readTime: 'Web Dev & Design Intern (OIB-SIP)',
        lines: ['OIB-SIP program', 'Web development', 'UI & design', 'Responsive layouts'],
        accent: '#0284c7',
    },
    {
        id: 'internship-alfido-tech',
        platform: 'internship',
        title: 'Alfido Tech',
        description: 'MERN Stack Developer Intern (project-based) building full-stack web apps with React, Node.js, Express, and MongoDB.',
        url: 'https://www.linkedin.com/in/dharmitmonani',
        date: 'Internship',
        readTime: 'MERN Stack Developer Intern',
        lines: ['Project-based', 'React + Node.js', 'Express + MongoDB', 'REST APIs'],
        accent: '#38bdf8',
    },
    {
        id: 'learning-journey',
        platform: 'journey',
        title: 'Learning Path',
        description: 'A practical learning path from HTML, CSS, and JavaScript into React, Node.js, Express, MongoDB, AI integrations, and machine learning fundamentals.',
        url: 'https://github.com/dharmit-dev',
        date: 'Learning Journey',
        readTime: 'HTML | CSS | JS | MERN | AI | ML',
        lines: ['HTML CSS JS', 'React frontend', 'Node Express APIs', 'MongoDB + AI ML'],
        accent: '#22c55e',
    },
    {
        id: 'achievements',
        platform: 'achievement',
        title: 'Achievements',
        description: 'Milestones include internship experience, active GitHub project work, continuous learning, and certifications that support full stack development growth.',
        url: 'https://github.com/dharmit-dev',
        date: 'Achievements',
        readTime: 'Internship | GitHub | Certifications',
        lines: ['Internship milestone', 'GitHub projects', 'Certifications', 'Consistent learning'],
        accent: '#f59e0b',
    },
    {
        id: 'tech-wall',
        platform: 'tech',
        title: 'Tech Wall',
        description: 'Core stack: React, Node.js, Next.js, Vite, Java (DSA & backend), Python / AI (FastAPI, Streamlit, Gemini, ChromaDB), Mobile (Expo / React Native), Linux, and introductory Cybersecurity/CTF.',
        url: 'https://github.com/dharmit-dev',
        date: 'Tech Wall',
        readTime: 'React | Next | Node | Java | Python AI | Expo | Linux',
        lines: ['React Next Node Vite', 'Java DSA & backend', 'Python AI & RAG', 'Expo Linux CTF'],
        accent: '#14b8a6',
    },
];

export const CONTENT_DATA = studioItems.map((item) => ({
    ...item,
    device: 'monitor',
    frontTexture: cardTexture({
        title: item.title,
        kicker: PLATFORM_CONFIG[item.platform].label,
        lines: item.lines,
        accent: item.accent,
        painted: false,
    }),
    paintedFrontTexture: cardTexture({
        title: item.title,
        kicker: PLATFORM_CONFIG[item.platform].label,
        lines: item.lines,
        accent: item.accent,
        painted: true,
    }),
}));

export const getContentByPlatform = (platform) => {
    if (platform === 'all') return CONTENT_DATA;
    return CONTENT_DATA.filter(item => item.platform === platform);
};

export const getLatestContent = () => {
    return [...CONTENT_DATA].sort((a, b) => new Date(b.date) - new Date(a.date))[0];
};
