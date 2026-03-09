require('dotenv').config();
const express = require('express');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { v4: uuidv4 } = require('uuid');
const nodemailer = require('nodemailer');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'aziz_portfolio_secret_2025';
const ADMIN_USER = process.env.ADMIN_USER || 'azizullah';
const ADMIN_PASS = process.env.ADMIN_PASS || 'Admin@2025!';

app.use(express.json());
app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:3000', methods: ['GET','POST','PUT','DELETE'], allowedHeaders: ['Content-Type','Authorization'] }));
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// Ensure uploads dir exists
if (!fs.existsSync(path.join(__dirname, '../uploads'))) {
  fs.mkdirSync(path.join(__dirname, '../uploads'), { recursive: true });
}

// ── In-memory data store (replace with DB in production) ──────────────────────
let skillsData = {
  ai: [
    { name: 'Python', icon: 'https://img.icons8.com/color/48/python--v1.png' },
    { name: 'TensorFlow', icon: 'https://img.icons8.com/color/48/tensorflow.png' },
    { name: 'PyTorch', icon: 'https://img.icons8.com/color/48/pytorch.png' },
    { name: 'Scikit-learn', icon: 'https://img.icons8.com/color/48/scikit-learn.png' },
    { name: 'OpenCV', icon: 'https://img.icons8.com/color/48/opencv.png' },
    { name: 'NLP', icon: 'https://img.icons8.com/color/48/natural-language.png' },
    { name: 'Deep Learning', icon: 'https://img.icons8.com/color/48/neural.png' },
    { name: 'Data Science', icon: 'https://img.icons8.com/color/48/data-configuration.png' },
  ],
  automation: [
    { name: 'n8n', icon: 'https://img.icons8.com/color/48/automation.png' },
    { name: 'REST APIs', icon: 'https://img.icons8.com/color/48/api-settings.png' },
    { name: 'Webhooks', icon: 'https://img.icons8.com/color/48/webhook.png' },
    { name: 'Docker', icon: 'https://img.icons8.com/color/48/docker.png' },
    { name: 'OAuth 2.0', icon: 'https://img.icons8.com/color/48/key.png' },
    { name: 'Zapier', icon: 'https://img.icons8.com/color/48/zapier.png' },
    { name: 'GHL', icon: 'https://img.icons8.com/color/48/crm.png' },
    { name: 'SAAS', icon: 'https://img.icons8.com/color/48/cloud-computing.png' },
    { name: 'CRM', icon: 'https://img.icons8.com/color/48/customer-relationship-management.png' },
  ],
  development: [
    { name: 'React', icon: 'https://img.icons8.com/external-tal-revivo-color-tal-revivo/48/external-react-a-javascript-library-for-building-user-interfaces-logo-color-tal-revivo.png' },
    { name: 'Node.js', icon: 'https://img.icons8.com/color/48/nodejs.png' },
    { name: 'JavaScript', icon: 'https://img.icons8.com/color/48/javascript--v1.png' },
    { name: 'Django', icon: 'https://img.icons8.com/color/48/django.png' },
    { name: 'Flask', icon: 'https://img.icons8.com/ios/48/ffffff/flask.png' },
    { name: 'PHP', icon: 'https://img.icons8.com/offices/48/php-logo.png' },
    { name: 'HTML5', icon: 'https://img.icons8.com/color/48/html-5--v1.png' },
    { name: 'CSS3', icon: 'https://img.icons8.com/color/48/css3.png' },
  ],
  tools: [
    { name: 'MongoDB', icon: 'https://img.icons8.com/color/48/mongodb.png' },
    { name: 'PostgreSQL', icon: 'https://img.icons8.com/color/48/postgreesql.png' },
    { name: 'MySQL', icon: 'https://img.icons8.com/color/48/mysql-logo.png' },
    { name: 'Git', icon: 'https://img.icons8.com/color/48/git.png' },
    { name: 'AWS', icon: 'https://img.icons8.com/color/48/amazon-web-services.png' },
    { name: 'Firebase', icon: 'https://img.icons8.com/color/48/firebase.png' },
    { name: 'Docker', icon: 'https://img.icons8.com/color/48/docker.png' },
    { name: 'Flutter', icon: 'https://img.icons8.com/color/48/flutter.png' },
  ],
};

let projects = [
  { id: uuidv4(), number: '01', tag: 'Automation', color: '#00d4ff', featured: true,
    title: 'Social Media Automation', description: 'Production-ready n8n workflow automating multi-platform social media management with OAuth 2.0 authentication, processing 10K+ events daily.',
    tech: ['n8n','REST APIs','Webhooks','PostgreSQL','Docker','OAuth 2.0'],
    links: { code: 'https://github.com/azizullah12/Social-Media-Automation-Production-Ready', demo: '', video: '' }, thumbnail: '', createdAt: new Date().toISOString() },
  { id: uuidv4(), number: '02', tag: 'AI/ML', color: '#7b2cbf', featured: true,
    title: 'Kidney Disease Detection', description: 'Deep learning model for kidney disease classification using CNN with Streamlit web interface for real-time predictions and analysis.',
    tech: ['Python','TensorFlow','Streamlit','CNN','OpenCV'],
    links: { code: 'https://github.com/azizullah12/Kindney_Disease_detection_model_with_Streamlit_webapp', demo: '', video: '' }, thumbnail: '', createdAt: new Date().toISOString() },
  { id: uuidv4(), number: '03', tag: 'Computer Vision', color: '#ff006e', featured: true,
    title: 'Skin Disease Detection', description: 'Advanced computer vision system for dermatological diagnosis using deep learning, achieving high accuracy in multi-class disease classification.',
    tech: ['TensorFlow','PyTorch','Computer Vision','Deep Learning'],
    links: { code: '', demo: 'https://colab.research.google.com/drive/1XbFjgJp0baes33-OoOID3UrVggk1JQv6?usp=sharing', video: '' }, thumbnail: '', createdAt: new Date().toISOString() },
  { id: uuidv4(), number: '04', tag: 'Medical AI', color: '#06d6a0', featured: true,
    title: 'Diabetic Retinopathy Detection', description: 'Medical imaging AI for early detection of diabetic retinopathy using CNN and advanced image processing techniques.',
    tech: ['PyTorch','Medical Imaging','CNN','Image Processing'],
    links: { code: '', demo: 'https://colab.research.google.com/drive/1MCZWBIExz6ywCoybrVI0iZUSuTJm3Vf1?usp=sharing', video: '' }, thumbnail: '', createdAt: new Date().toISOString() },
  { id: uuidv4(), number: '05', tag: 'Research', color: '#ffd166', featured: false,
    title: 'Food Classification System', description: 'Research project implementing CNN-based food recognition and classification with comprehensive data analysis pipeline.',
    tech: ['CNN','Data Science','Python','Pandas','NumPy'],
    links: { code: '', demo: 'https://colab.research.google.com/drive/1EEaT2EFlg-jtdluW_mu-MdW8Tru_M9uK?usp=sharing', video: '' }, thumbnail: '', createdAt: new Date().toISOString() },
];

// ── Multer setup ───────────────────────────────────────────────────────────────
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(__dirname, '../uploads')),
  filename: (req, file, cb) => cb(null, `${Date.now()}-${file.originalname.replace(/\s/g,'_')}`),
});
const upload = multer({ storage, limits: { fileSize: 5 * 1024 * 1024 }, fileFilter: (req, file, cb) => {
  const allowed = ['image/jpeg','image/png','image/webp','image/gif'];
  cb(null, allowed.includes(file.mimetype));
}});

// ── Auth Middleware ────────────────────────────────────────────────────────────
const auth = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Unauthorized' });
  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch { res.status(401).json({ error: 'Invalid token' }); }
};

// ── Rate limiters ──────────────────────────────────────────────────────────────
const loginLimit = rateLimit({ windowMs: 15*60*1000, max: 10, message: { error: 'Too many login attempts' } });
const contactLimit = rateLimit({ windowMs: 15*60*1000, max: 5, message: { error: 'Too many requests' } });

// ══════════════════════════════════════════════════════════════════════════════
// PUBLIC ROUTES
// ══════════════════════════════════════════════════════════════════════════════

app.get('/api/health', (req, res) => res.json({ status: 'OK', ts: Date.now() }));

// Projects (public - featured or all)
app.get('/api/projects', (req, res) => {
  const { all } = req.query;
  res.json(all ? projects : projects.filter(p => p.featured !== false));
});

// Skills
app.get('/api/skills', (req, res) => res.json(skillsData));

// Experience
app.get('/api/experience', (req, res) => res.json({
  experience: [
    { id: 1, company: 'Freelance', role: 'AI & Automation Engineer', period: '2022 – Present', details: 'Designed and delivered intelligent AI-driven automation solutions. Architected n8n workflows integrating 15+ APIs, processing 10K+ events daily.' },
    { id: 2, company: 'Various Projects', role: 'ML/AI Developer & Researcher', period: '2022 – Present', details: 'Developed production-ready ML models for disease detection, churn prediction, and image classification. Integrated with Flask APIs.' },
    { id: 3, company: 'Web Development', role: 'Full-Stack Developer', period: '2022 – Present', details: 'Built dynamic web platforms using Django, Flask, and PHP. Delivered management systems with user-friendly interfaces.' },
  ],
  education: [
    { id: 1, institution: 'Capital University of Science & Technology', degree: 'Bachelor in Software Engineering', period: '2021 – 2025', details: 'Comprehensive study in software development, algorithms, data structures, and modern programming paradigms with focus on AI and ML.' },
    { id: 2, institution: 'Punjab College', degree: 'Intermediate Computer Science', period: '2019 – 2021', details: 'Foundation in mathematics, physics, and computer science fundamentals.' },
  ],
}));

// Contact
app.post('/api/contact', contactLimit, async (req, res) => {
  const { name, email, subject, message } = req.body;
  if (!name || !email || !subject || !message) return res.status(400).json({ error: 'All fields required' });
  try {
    if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
      const transporter = nodemailer.createTransport({ service: 'gmail', auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS } });
      await transporter.sendMail({ from: `"${name}" <${process.env.EMAIL_USER}>`, to: process.env.EMAIL_USER, replyTo: email, subject: `Portfolio: ${subject}`, html: `<h3>From: ${name} (${email})</h3><p>${message}</p>` });
    }
    res.json({ success: true, message: 'Message sent successfully!' });
  } catch { res.json({ success: true, message: 'Message received!' }); }
});

// ── Admin Login ────────────────────────────────────────────────────────────────
app.post('/api/admin/login', loginLimit, async (req, res) => {
  const { username, password } = req.body;
  if (username !== ADMIN_USER || password !== ADMIN_PASS) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  const token = jwt.sign({ username, role: 'admin' }, JWT_SECRET, { expiresIn: '24h' });
  res.json({ success: true, token, username });
});

app.get('/api/admin/verify', auth, (req, res) => res.json({ valid: true, user: req.user }));

// ══════════════════════════════════════════════════════════════════════════════
// ADMIN PROTECTED ROUTES
// ══════════════════════════════════════════════════════════════════════════════

// Get ALL projects (admin)
app.get('/api/admin/projects', auth, (req, res) => res.json(projects));

// Create project
app.post('/api/admin/projects', auth, upload.single('thumbnail'), (req, res) => {
  const { title, description, tag, color, tech, codeLink, demoLink, videoLink, featured } = req.body;
  if (!title) return res.status(400).json({ error: 'Title is required' });
  const newProject = {
    id: uuidv4(),
    number: String(projects.length + 1).padStart(2, '0'),
    tag: tag || 'Project',
    color: color || '#00d4ff',
    featured: featured === 'true' || featured === true,
    title,
    description: description || '',
    tech: tech ? (Array.isArray(tech) ? tech : tech.split(',').map(t => t.trim()).filter(Boolean)) : [],
    links: { code: codeLink || '', demo: demoLink || '', video: videoLink || '' },
    thumbnail: req.file ? `/uploads/${req.file.filename}` : '',
    createdAt: new Date().toISOString(),
  };
  projects.push(newProject);
  res.status(201).json(newProject);
});

// Update project
app.put('/api/admin/projects/:id', auth, upload.single('thumbnail'), (req, res) => {
  const idx = projects.findIndex(p => p.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Not found' });
  const { title, description, tag, color, tech, codeLink, demoLink, videoLink, featured } = req.body;
  const old = projects[idx];
  projects[idx] = {
    ...old,
    title: title || old.title,
    description: description !== undefined ? description : old.description,
    tag: tag || old.tag,
    color: color || old.color,
    featured: featured !== undefined ? (featured === 'true' || featured === true) : old.featured,
    tech: tech ? (Array.isArray(tech) ? tech : tech.split(',').map(t => t.trim()).filter(Boolean)) : old.tech,
    links: { code: codeLink !== undefined ? codeLink : old.links.code, demo: demoLink !== undefined ? demoLink : old.links.demo, video: videoLink !== undefined ? videoLink : old.links.video },
    thumbnail: req.file ? `/uploads/${req.file.filename}` : old.thumbnail,
    updatedAt: new Date().toISOString(),
  };
  res.json(projects[idx]);
});

// Delete project
app.delete('/api/admin/projects/:id', auth, (req, res) => {
  const idx = projects.findIndex(p => p.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Not found' });
  projects.splice(idx, 1);
  // Re-number
  projects = projects.map((p, i) => ({ ...p, number: String(i + 1).padStart(2, '0') }));
  res.json({ success: true });
});

// Toggle featured
app.patch('/api/admin/projects/:id/featured', auth, (req, res) => {
  const p = projects.find(p => p.id === req.params.id);
  if (!p) return res.status(404).json({ error: 'Not found' });
  p.featured = !p.featured;
  res.json(p);
});

// ── Admin Skills Routes ────────────────────────────────────────────────────────

// Get skills (admin)
app.get('/api/admin/skills', auth, (req, res) => res.json(skillsData));

// Add skill to category
app.post('/api/admin/skills/:category', auth, (req, res) => {
  const { category } = req.params;
  const { name, icon } = req.body;
  if (!name) return res.status(400).json({ error: 'Skill name is required' });
  if (!skillsData[category]) return res.status(400).json({ error: 'Invalid category' });
  if (skillsData[category].find(s => s.name.toLowerCase() === name.toLowerCase())) {
    return res.status(409).json({ error: 'Skill already exists in this category' });
  }
  const newSkill = { name: name.trim(), icon: icon || '' };
  skillsData[category].push(newSkill);
  res.status(201).json(newSkill);
});

// Delete skill from category
app.delete('/api/admin/skills/:category/:skillName', auth, (req, res) => {
  const { category, skillName } = req.params;
  if (!skillsData[category]) return res.status(400).json({ error: 'Invalid category' });
  const before = skillsData[category].length;
  skillsData[category] = skillsData[category].filter(s => s.name !== decodeURIComponent(skillName));
  if (skillsData[category].length === before) return res.status(404).json({ error: 'Skill not found' });
  res.json({ success: true });
});

// Reorder skills in category
app.put('/api/admin/skills/:category', auth, (req, res) => {
  const { category } = req.params;
  const { skills } = req.body;
  if (!skillsData[category]) return res.status(400).json({ error: 'Invalid category' });
  if (!Array.isArray(skills)) return res.status(400).json({ error: 'Skills must be an array' });
  skillsData[category] = skills;
  res.json(skillsData[category]);
});

app.listen(PORT, () => console.log(`✅ Server: http://localhost:${PORT}`));
