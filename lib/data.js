/* All editable content lives here: marquees, experience, studio, projects, skills, roles. */

export const stack = ['React.js', 'Next.js', 'Node.js', 'Express', 'TypeScript', 'Python', 'Laravel', 'MySQL', 'MongoDB', 'OpenAI API', 'Gemini API', 'Docker', 'TensorFlow', 'Tailwind CSS', 'Redis', 'Azure Blob'];
export const vibes = ['Full Stack', 'AI & ML', 'REST APIs', 'RBAC dashboards', 'Booking systems', 'Automation', 'Generative AI', 'Build · Solve · Grow'];

export const jobs = [
  {
    w: 'Founder', t: 'Founder / Software Developer', c: 'WantoSolve · Software Engineering & Digital Solutions', now: true,
    b: ['Turn real-world business requirements into working software — custom apps, business systems and AI-driven tools.', 'Design scalable REST API architectures and database solutions.', 'Build responsive, user-centric interfaces with a focus on usability and performance.', 'Handle third-party integrations, workflow automation, version control and deployment.'],
    k: ['React.js', 'Next.js', 'Node.js', 'Laravel', 'MongoDB', 'MySQL', 'Docker'],
  },
  {
    w: 'Apr 2026 – Nov 2026', t: 'Full Stack Developer', c: 'Zepcruit · AI-powered recruitment',
    b: ['Developed an AI-powered recruitment platform using React.js, Next.js (SSR), Node.js, Express.js and MySQL.', 'Built recruiter dashboards, candidate pipelines, analytics and intelligent candidate search.', 'Developed the Human Interview workflow: scheduling, waiting room, real-time interview management and recruiter experience.', 'Integrated Google Calendar sync, slot booking and interview automation.', 'Designed REST APIs with JWT auth, role-based access control (RBAC) and a secure backend architecture.', 'Integrated AI-powered recruitment features using OpenAI APIs; designed optimized MySQL schemas and improved database performance.', 'Contributed to Azure Blob Storage migration planning, deployment architecture and cloud-ready infrastructure.'],
    k: ['Next.js SSR', 'Express', 'MySQL', 'OpenAI', 'JWT', 'Azure', 'Docker'],
  },
  {
    w: 'Jun 2025 – Sep 2025', t: 'Web Developer Intern', c: 'BM Solutions',
    b: ['Developed BiteRush, a scalable food delivery platform, using Laravel and MySQL.', 'Implemented authentication, authorization and admin modules.', 'Designed REST APIs, optimized backend workflows and integrated the Razorpay payment gateway.', 'Collaborated with cross-functional teams following agile methodologies.'],
    k: ['Laravel', 'PHP', 'MySQL', 'Razorpay'],
  },
];

export const responsibilities = ['Develop full-stack web apps with modern frontend and backend tech', 'Design scalable REST APIs and database solutions', 'Build responsive, user-centric interfaces', 'Explore and integrate AI/ML into practical software', 'Integrate third-party APIs and automate business workflows', 'Manage dev workflows, version control and deployment', 'Translate real business requirements into technical solutions'];
export const wsTags = ['React.js', 'Next.js', 'Node.js', 'Express.js', 'Python', 'PHP', 'Laravel', 'MongoDB', 'MySQL', 'Tailwind CSS', 'Git', 'Docker'];

/*
 * Projects. `art` names a drawing in components/ProjectArt.jsx: [bg, fg, accent, label, shape].
 * A project with a `url` shows a Live badge; without one it shows "Cooking 🍳"
 * and appears under the "Still cooking" filter.
 */
const rawProjects = [
  { n: 'WantoSolve', d: 'My problem-first software studio — custom software, business systems, workflow automation and AI solutions for real businesses.', t: ['React', 'Next.js', 'Node', 'AI'], f: ['live', 'ai', 'biz'], url: 'https://wantosolve.site', lbl: 'wantosolve.site', big: true, art: ['#d6ff3d', '#111', '#d6ff3d', '', 'wts'] },
  { n: 'Silver Star Hall', d: 'Hall booking system with role-based access, booking management, cancellation workflows, invoice numbering and receipt generation.', t: ['React', 'Vite', 'Tailwind', 'Node', 'Express', 'MongoDB Atlas', 'Mongoose'], f: ['live', 'biz'], url: 'https://silverstarhall.in', lbl: 'silverstarhall.in', big: true, img: '/assets/img/sshall.png', contain: true, bg: '#fff' },
  { n: 'Zepcruit — AI Recruitment', d: 'Recruiter dashboards, candidate search, job posting, candidate pipelines, analytics and AI-enabled hiring workflows.', t: ['React', 'Next.js SSR', 'Node', 'Express', 'MySQL'], f: ['ai', 'biz'], art: ['#ff3b2f', '#111', '#d6ff3d', 'Zepcruit', 'dash'] },
  { n: 'AI Human Interview Platform', d: 'Scheduling, waiting room, real-time interview management, Google Calendar sync and separate recruiter / candidate experiences.', t: ['React', 'Node', 'Express', 'MySQL', 'Google Calendar API'], f: ['ai', 'biz'], art: ['#111010', '#f5f2ec', '#d6ff3d', 'Interviews', 'video'] },
  { n: 'Healix — Mental Health', d: 'Therapist booking, slot-based scheduling, assessments, authentication, email notifications and chatbot integration.', t: ['React', 'Node', 'Express', 'MySQL', 'Brevo / SMTP'], f: ['live', 'ai'], url: 'https://ciweb-s1ud.vercel.app/', lbl: 'Live demo', art: ['#f5f2ec', '#111', '#ff3b2f', 'Healix', 'heart'] },
  { n: 'TriMega ERP', d: 'ERP dashboard for quotations, purchase orders, invoices and proforma invoices, with role-based access and inventory workflows.', t: ['React', 'TypeScript', 'MongoDB', 'Node / Express'], f: ['biz'], art: ['#d6ff3d', '#111', '#ff3b2f', 'TriMega', 'erp'] },
  { n: 'BiteRush — Food Delivery', d: 'Full-stack food delivery app with authentication, admin modules, order management, REST APIs and Razorpay payments.', t: ['Laravel', 'PHP', 'MySQL', 'Razorpay'], f: ['biz'], img: '/assets/img/biterush.jpg' },
  { n: 'GitHub Profile Data Pipeline', d: 'Python Playwright pipeline that collects, transforms and stores GitHub profile data for analytics.', t: ['Python', 'Playwright', 'Supabase'], f: ['data'], art: ['#111010', '#f5f2ec', '#ff3b2f', 'Pipeline', 'pipe'] },
];
export const projects = rawProjects.map(p => (p.url ? p : { ...p, f: [...p.f, 'cook'] }));

export const filters = [
  ['all', 'All'],
  ['live', 'Live sites'],
  ['ai', 'AI-powered'],
  ['biz', 'Business systems'],
  ['data', 'Data & automation'],
  ['cook', 'Still cooking 🍳'],
];

export const skills = [
  ['Frontend', ['React.js', 'Next.js (SSR)', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap', 'Vite']],
  ['Backend', ['Node.js', 'Express.js', 'TypeScript', 'Laravel', 'PHP', 'Python', 'REST APIs', 'JWT', 'RBAC']],
  ['Databases', ['MySQL', 'MongoDB Atlas', 'Mongoose', 'SQL', 'Database Design', 'Query Optimization']],
  ['AI & LLM', ['OpenAI API', 'Google Gemini API', 'Generative AI', 'Prompt Engineering', 'LLM Integration', 'AI Chatbots']],
  ['ML & Deep Learning', ['Scikit-Learn', 'TensorFlow', 'Keras', 'Regression', 'Classification', 'Clustering', 'Feature Engineering', 'CNN', 'Neural Networks', 'NLP']],
  ['Automation & Data', ['Pandas', 'Matplotlib', 'Seaborn', 'Playwright', 'Selenium', 'OpenCV', 'MediaPipe', 'Web Scraping', 'EDA']],
  ['Cloud & DevOps', ['Docker', 'Redis', 'Render', 'Vercel', 'Google Cloud Platform', 'Azure Blob Storage']],
  ['Integrations', ['Google Calendar API', 'Razorpay', 'Brevo', 'SMTP', 'TheMealDB API', 'OpenAI API', 'Gemini API']],
  ['Tools', ['Git', 'GitHub', 'Postman', 'VS Code', 'Vite', 'MongoDB Compass', 'MySQL Workbench']],
];

export const roles = ['full stack developer', 'AI & ML engineer', 'founder @ WantoSolve', 'API architect', 'problem solver'];
